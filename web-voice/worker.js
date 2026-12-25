/* global MAPLE_WASM, MAPLE_MODEL, MAPLE_WEIGHTS */
import { KokoroTTS } from "kokoro-js";
import { env } from "@huggingface/transformers";
import { forKokoro } from "../server/pronunciation.js";
import { trimSilence } from "../src/speech/trim.js";
import { readCached, saveModel } from "../src/speech/voice-cache.js";

const base = new URL(".", self.location.href);
const [file, size, hash] = MAPLE_WEIGHTS;
env.allowLocalModels = false;
env.remoteHost = base.href;
env.remotePathTemplate = "{model}/";
const wasm = env.backends.onnx.wasm;
wasm.numThreads = 1;
wasm.proxy = false;
wasm.wasmPaths = { wasm: new URL(MAPLE_WASM, base).href };

async function downloadWeights(url) {
  const res = await fetch(url, { mode: "same-origin" });
  if (!res.ok) throw new Error("模型下载失败");
  // 静态站点不一定返回 Content-Length，按清单一次分配，避免反复复制整个模型。
  const bytes = new Uint8Array(size);
  const reader = res.body.getReader();
  let loaded = 0,
    percent = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes.set(value, loaded);
    loaded += value.length;
    const next = Math.floor((loaded * 100) / size);
    if (next !== percent) self.postMessage({ type: "progress", percent: next });
    percent = next;
  }
  if (loaded !== size) throw new Error("模型下载不完整");
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const actual = Array.from(digest, (n) => n.toString(16).padStart(2, "0")).join("");
  if (actual !== hash) throw new Error("模型校验失败");
  return bytes;
}

async function weights() {
  const cached = await readCached("models", "kokoro");
  if (cached?.hash === hash && cached.bytes?.length === size) return { bytes: cached.bytes, saved: true };
  const bytes = await downloadWeights(new URL(MAPLE_MODEL + "/" + file, base));
  const saved = await saveModel("kokoro", { hash, bytes });
  return { bytes, saved };
}

async function runtime() {
  const cached = await readCached("models", "runtime");
  if (cached?.name === MAPLE_WASM && cached.bytes?.length) return { bytes: cached.bytes, saved: true };
  const res = await fetch(wasm.wasmPaths.wasm);
  if (!res.ok) throw new Error("语音运行库下载失败");
  const bytes = new Uint8Array(await res.arrayBuffer());
  const saved = await saveModel("runtime", { name: MAPLE_WASM, bytes });
  return { bytes, saved };
}

async function load() {
  const [{ bytes: modelBytes, saved: modelSaved }, { bytes: runtimeBytes, saved: runtimeSaved }] =
    await Promise.all([weights(), runtime()]);
  wasm.wasmBinary = runtimeBytes;
  env.useCustomCache = true;
  env.customCache = {
    match: async (key) => (key.endsWith("/" + file) ? new Response(modelBytes) : undefined),
    put: async () => {},
  };
  const model = await KokoroTTS.from_pretrained(MAPLE_MODEL, { dtype: "q8", device: "wasm" });
  env.customCache = null;
  wasm.wasmBinary = undefined;
  self.postMessage({ type: "ready", cached: Boolean(modelSaved && runtimeSaved) });
  return model;
}

const ready = load();
ready.catch((error) => self.postMessage({ type: "failed", message: error.message }));
self.onmessage = async ({ data: { text, voice } }) => {
  try {
    const model = await ready;
    const audio = await model.generate(forKokoro(text), { voice });
    audio.audio = trimSilence(audio.audio, audio.sampling_rate);
    self.postMessage({ type: "audio", blob: audio.toBlob() });
  } catch (error) {
    self.postMessage({ type: "error", message: error.message });
  }
};

/* global MAPLE_RECOGNITION, MAPLE_WASM */
import { env } from "onnxruntime-web/wasm";
import { readCached, saveModel } from "../src/speech/voice-cache.js";
import { wordPlan } from "../src/features/shadow/word-plan.js";
import { createRecognizer } from "./recognition.js";
import { runtime } from "./runtime.js";

const wasm = env.wasm;
wasm.numThreads = 1;
wasm.proxy = false;
wasm.wasmPaths = { wasm: new URL(MAPLE_WASM, self.location.href).href };
const models = MAPLE_RECOGNITION;
const total = models.phones.size + models.asr.size;
let completed = 0,
  cached = true;
const progress = (message) => self.postMessage({ type: "progress", message });

async function valid(bytes, size, hash) {
  if (bytes?.length !== size) return false;
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(digest, (n) => n.toString(16).padStart(2, "0")).join("") === hash;
}

async function part(kind, i) {
  const [hash, size] = models[kind].parts[i];
  const key = "shadow:" + kind + ":" + i;
  const saved = await readCached("models", key);
  if (saved?.hash === hash && (await valid(saved.bytes, size, hash))) return saved.bytes;
  const url = new URL("./shadow/" + hash + ".bin", self.location.href);
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, {
        mode: "same-origin",
        redirect: "error",
        signal: AbortSignal.timeout(90000),
      });
      if (!response.ok) throw new Error("分段未下载");
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (!(await valid(bytes, size, hash))) throw new Error("分段校验失败");
      if (!(await saveModel(key, { hash, bytes }))) cached = false;
      return bytes;
    } catch {
      if (attempt) throw new Error("跟读模型下载中断。请检查网络后重试，已保存的部分会继续使用。");
    }
  }
}

async function loadModel(kind) {
  const { size, parts } = models[kind];
  const bytes = new Uint8Array(size);
  // 每次只暂存两个小分段。先启动大模型，再装载较小的英文识别模型。
  let offset = 0;
  for (let i = 0; i < parts.length; i += 2) {
    // 一个分段失败时，先让同时下载的另一个分段保存完毕，再结束这轮安装。
    const next = await Promise.allSettled(parts.slice(i, i + 2).map((_, j) => part(kind, i + j)));
    for (const result of next) {
      if (result.status === "rejected") throw result.reason;
      const block = result.value;
      bytes.set(block, offset);
      offset += block.length;
      completed += block.length;
    }
    progress("正在准备跟读模型 · " + Math.floor((completed * 100) / total) + "%");
  }
  progress(kind === "phones" ? "正在启动音素识别…" : "正在启动英文识别…");
  return createRecognizer(kind, bytes);
}

async function start() {
  const binary = await runtime();
  wasm.wasmBinary = binary.bytes;
  const phones = await loadModel("phones");
  wasm.wasmBinary = undefined;
  const transcribe = await loadModel("asr");
  self.postMessage({ type: "ready", cached: cached && Boolean(binary.saved) });
  // 一次处理一条。参考文本只用于将示范的音素映射回单词，不参与录音识别。
  self.onmessage = async ({ data: { id, samples, reference } }) => {
    try {
      const text = await transcribe(samples);
      const sounds = await phones(samples);
      const plan = reference
        ? await wordPlan(reference.text, reference.spoken, reference.british)
        : undefined;
      self.postMessage({ type: "result", id, result: { text, phones: sounds, plan } });
    } catch {
      self.postMessage({ type: "error", id, message: "暂时无法分析这段录音。请关闭其他标签页，再试一次。" });
    }
  };
}
start().catch((error) =>
  self.postMessage({
    type: "failed",
    message: /[\u4e00-\u9fff]/.test(error.message)
      ? error.message
      : "无法启动跟读模型。请关闭其他标签页，使用新版 Safari 或 Chrome 重试。",
  }),
);

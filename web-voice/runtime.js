/* global MAPLE_WASM */
import { readCached, saveModel } from "../src/speech/voice-cache.js";

export async function runtime() {
  const cached = await readCached("models", "runtime");
  if (cached?.name === MAPLE_WASM && cached.bytes?.length) return { bytes: cached.bytes, saved: true };
  const url = new URL(MAPLE_WASM, self.location.href);
  const res = await fetch(url, { mode: "same-origin" });
  if (!res.ok) throw new Error("语音运行库下载失败");
  const bytes = new Uint8Array(await res.arrayBuffer());
  const saved = await saveModel("runtime", { name: MAPLE_WASM, bytes });
  return { bytes, saved };
}

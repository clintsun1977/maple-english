/* global MAPLE_RECOGNITION */
import { readCached, saveModel } from "../src/speech/voice-cache.js";

const models = MAPLE_RECOGNITION;
const total = Object.values(models).reduce((sum, model) => sum + model.size, 0);
let completed = 0;
export let cached = true;
export const progress = (message) => self.postMessage({ type: "progress", message });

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
  const basic = kind === "phones" || kind === "asr";
  const url = new URL("./shadow/" + hash + ".bin", self.location.href);
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, {
        mode: "same-origin",
        priority: "low",
        redirect: "error",
        signal: AbortSignal.timeout(basic ? 90000 : 30000),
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

export async function loadBytes(kind) {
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
  return bytes;
}

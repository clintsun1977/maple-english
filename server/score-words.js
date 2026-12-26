import { Worker } from "node:worker_threads";
import { installed } from "./scorer-files.js";

let engine;
let sequence = 0;
const pending = new Map();

function start() {
  if (engine) return engine;
  const worker = new Worker(new URL("./score-worker.js", import.meta.url), { execArgv: [] });
  const stop = () => {
    if (engine !== worker) return;
    engine = undefined;
    for (const finish of pending.values()) finish();
  };
  worker.on("message", ({ id, ratings }) => pending.get(id)?.(ratings));
  worker.once("exit", stop);
  worker.once("error", () => {
    console.warn("逐词评分暂时不可用，仍可使用音素与节奏分析。");
    stop();
  });
  worker.unref();
  engine = worker;
  return engine;
}

// 本机网页检查服务时预热一次。加载失败不阻塞转写，评分请求可重新启动工作线程。
export function warmWordScorer() {
  try {
    if (installed()) start();
  } catch {
    console.warn("未能预热逐词评分，将在跟读时重试。");
  }
}

export async function scoreWords(samples, plan, signal) {
  signal.throwIfAborted();
  const worker = start();
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    function finish(ratings) {
      pending.delete(id);
      if (pending.size === 0) worker.unref();
      signal.removeEventListener("abort", cancel);
      resolve(ratings);
    }
    function cancel() {
      finish();
      // 中断时不在队列中保留录音，下一次评分按需重启。
      if (!pending.size && engine === worker) {
        engine = undefined;
        void worker.terminate();
      }
    }
    signal.addEventListener("abort", cancel, { once: true });
    pending.set(id, finish);
    worker.ref();
    try {
      worker.postMessage({ id, samples, plan }, [samples.buffer]);
    } catch (error) {
      reject(error);
      cancel();
    }
  });
}

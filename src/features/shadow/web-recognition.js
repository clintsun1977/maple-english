// 录音只移交给同源的后台线程。串行处理示范和用户录音，限制平板上的峰值内存。
let worker, ready, timer, pending, lastProgress, prewarm;
let initialized = false;
let scoring = false;
let sequence = 0;
let queue = Promise.resolve();
const observers = new Set();

function shutdown(error) {
  const wasReady = initialized;
  clearTimeout(timer);
  worker?.terminate();
  worker = ready = undefined;
  initialized = false;
  scoring = false;
  pending?.reject(error);
  pending = undefined;
  observers.clear();
  // 中途关闭录音会取消当前推理并销毁 Worker，前台自动重新准备下一句。
  // 首次下载失败不循环重试，保留手动重试入口。
  if (wasReady && !document.hidden) prewarm?.();
}

function arm(ms, message) {
  clearTimeout(timer);
  timer = setTimeout(() => shutdown(new Error(message)), ms);
}

function idle() {
  clearTimeout(timer);
  // 读词卡可能超过三分钟，只有长时间离开页面才回收空闲模型。
  if (document.hidden) timer = setTimeout(() => shutdown(), 180000);
}

export function keepRecognitionReady(prepare) {
  prewarm = prepare;
  const refresh = () => {
    if (initialized && !pending) idle();
    if (!document.hidden && !worker) prepare();
  };
  document.addEventListener("visibilitychange", refresh);
  refresh();
}

function boot() {
  const engine = new Worker(new URL("./web-voice/listen.js", document.baseURI), { type: "module" });
  worker = engine;
  lastProgress = "正在检查跟读模型…";
  return new Promise((resolve, reject) => {
    pending = { resolve, reject };
    arm(240000, "跟读模型下载超时。请联网后重试。");
    engine.onerror = () => {
      if (engine === worker) shutdown(new Error("无法加载跟读程序，请检查网络并刷新网页。"));
    };
    engine.onmessage = ({ data }) => {
      if (engine !== worker) return;
      if (data.type === "progress") {
        lastProgress = data.message;
        arm(240000, "跟读准备超时。请联网后重试。");
        for (const listener of observers) listener(data.message);
        return;
      }
      if (data.type === "failed") return shutdown(new Error(data.message));
      if (data.type === "ready") {
        initialized = true;
        scoring = data.scoring === true;
        lastProgress = "跟读模型已就绪";
        observers.clear();
        pending.resolve(data.cached);
      } else if (pending?.id === data.id) {
        if (data.type === "error") pending.reject(new Error(data.message));
        else pending.resolve(data.result);
      } else return;
      pending = undefined;
      idle();
    };
  });
}

// ready 是加载中的 Promise。只有两个识别器都完成初始化后，才允许开始录音。
export function recognitionReady() {
  return initialized;
}

export function scoringReady() {
  return scoring;
}

export async function prepareRecognition(onProgress) {
  ready ??= boot();
  if (onProgress) {
    onProgress(lastProgress);
    observers.add(onProgress);
  }
  try {
    return await ready;
  } finally {
    observers.delete(onProgress);
  }
}

export function recognizeRecording(samples, signal, { reference, scorePlan, transcript } = {}) {
  const task = queue.then(async () => {
    signal.throwIfAborted();
    await prepareRecognition();
    signal.throwIfAborted();
    const id = ++sequence;
    const cancel = () => shutdown(signal.reason);
    signal.addEventListener("abort", cancel, { once: true });
    try {
      return await new Promise((resolve, reject) => {
        pending = { id, resolve, reject };
        arm(120000, "跟读分析超时，请选择短一些的句子再试。");
        const pcm = samples.slice();
        worker.postMessage({ id, samples: pcm, reference, scorePlan, transcript }, [pcm.buffer]);
      });
    } finally {
      signal.removeEventListener("abort", cancel);
    }
  });
  queue = task.catch(() => {});
  return task;
}

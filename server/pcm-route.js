import { MAX_SAMPLES } from "./asr.js";
import { isLocalRequest, json } from "./http.js";

export const MAX_BYTES = MAX_SAMPLES * 2;

// 只处理单声道 16 kHz 的裸 PCM16LE，既不调用浏览器听写，也不将录音写入磁盘。
async function readBytes(req, signal, maxBytes) {
  const chunks = [];
  let length = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    signal.throwIfAborted();
    length += chunk.length;
    if (length > maxBytes) {
      req.resume();
      throw new RangeError();
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks, length);
}

export function decodePcm(pcm) {
  const length = pcm.length;
  if (length > MAX_BYTES) throw new RangeError();
  if (length === 0 || length % 2) throw new Error();
  const samples = new Float32Array(length / 2);
  for (let i = 0; i < samples.length; i++) samples[i] = pcm.readInt16LE(2 * i) / 32768;
  return samples;
}

export function pcmRoute({ path, available, status, parse = decodePcm, run, maxBytes = MAX_BYTES }) {
  const starts = [];
  let active = 0;
  return async function listen(req, res, next) {
    if (req.url.split("?")[0] !== path) return next();
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    const fail = (status, error) => json(res, status, { error });
    if (!isLocalRequest(req)) return fail(403, "仅允许本机同源访问跟读识别。");
    if (req.method === "GET") return json(res, 200, status(available()));
    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return fail(405, "不支持该请求方法。");
    }
    if (!available()) return fail(503, "本地识别模型不完整，请关闭启动窗口后重新双击启动，自动检查并补齐。");
    if (req.headers["content-type"]?.split(";")[0].trim().toLowerCase() !== "application/octet-stream")
      return fail(415, "请提交 16 kHz 单声道 PCM16 录音。");
    if (Number(req.headers["content-length"]) > maxBytes) return fail(413, "录音最长 20 秒。");
    const now = Date.now();
    while (starts.length && starts[0] <= now - 60_000) starts.shift();
    if (active >= 2 || starts.length >= 60) return fail(429, "跟读识别忙，请稍后再试。");
    starts.push(now);
    active++;
    const controller = new AbortController();
    const { signal } = controller;
    const cancel = () => controller.abort();
    const timer = setTimeout(cancel, 30_000);
    res.once("close", cancel);
    const stopped = new Promise((_, reject) => {
      signal.addEventListener("abort", () => reject(signal.reason), { once: true });
    });
    let input;
    try {
      const bytes = await Promise.race([readBytes(req, signal, maxBytes), stopped]);
      input = parse(bytes);
      const output = await run(input, signal, stopped);
      if (!res.destroyed) json(res, 200, output);
    } catch (error) {
      if (res.destroyed) return;
      if (signal.aborted) return fail(504, "本地识别超时，请重试。");
      if (input) return fail(500, "本地识别失败，请重新校验跟读模型。");
      if (error instanceof RangeError) return fail(413, "录音最长 20 秒。");
      return fail(400, "录音为空或格式有误，请重新录音。");
    } finally {
      clearTimeout(timer);
      res.off("close", cancel);
      active--;
    }
  };
}

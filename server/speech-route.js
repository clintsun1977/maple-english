import { isLocalRequest, json, readBody } from "./http.js";
import { recording } from "./recordings.js";
import { validSyllable } from "./syllable.js";
import { validWordIpa } from "./word-ipa.js";

const MAX_AUDIO = 8 * 1024 * 1024;
const TIMEOUT = 60_000;

async function synthesize(provider, input) {
  const response = await provider.request(input);
  input.signal.throwIfAborted();
  const mime = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  const type = mime === "application/octet-stream" ? "audio/mpeg" : mime;
  if (
    !response.ok ||
    !["audio/wav", "audio/mpeg"].includes(type) ||
    Number(response.headers.get("content-length")) > MAX_AUDIO
  ) {
    throw new Error("语音服务返回了无效响应。");
  }

  // 逐块检查实际大小，完整读取后再写入客户端，避免把截断的音频当作成功结果。
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.byteLength;
    if (size > MAX_AUDIO) throw new RangeError();
    chunks.push(chunk);
  }
  if (!size) throw new Error("语音服务返回了空音频。");
  return { type, data: Buffer.concat(chunks, size) };
}

export function speechRoute(provider, configError = "", local = provider) {
  const voices = provider?.voices.map(({ id, label }) => ({ id, label }));
  const starts = [];
  let active = 0;

  return async function speech(req, res, next) {
    if (req.url.split("?")[0] !== "/api/speech") return next();
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    const fail = (status, error) => json(res, status, { error });
    if (!isLocalRequest(req)) return fail(403, "仅允许本机同源访问语音服务。");
    if (req.method === "GET") {
      return json(
        res,
        200,
        provider ? { id: provider.id, label: provider.label, voices } : { id: null, error: configError },
      );
    }
    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return fail(405, "不支持该请求方法。");
    }
    if (!provider) return fail(503, configError || "未配置语音服务。");
    if (req.headers["content-type"]?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return fail(415, "请发送 JSON 格式的请求。");
    }
    let body;
    try {
      body = await readBody(req);
    } catch (error) {
      if (res.destroyed) return;
      if (error instanceof RangeError) return fail(413, "请求内容过大。");
      return fail(400, "无法读取 JSON 请求。");
    }
    const text = typeof body?.text === "string" ? body.text.trim() : "";
    const syllable = body?.syllable;
    const wordIpa = body?.wordIpa;
    const phonetic = wordIpa !== undefined || syllable !== undefined;
    if (wordIpa !== undefined) {
      if (!validWordIpa(wordIpa)) return fail(400, "请提供有效的整词音标。");
    } else if (syllable !== undefined) {
      if (!validSyllable(syllable)) return fail(400, "请提供一个有效音节。");
    } else if (!text || [...text].length > 500) return fail(400, "请输入 1 到 500 个字符。");
    if (Object.keys(body).length !== 2 || !voices.some((v) => v.id === body.voice)) {
      return fail(400, "请检查请求参数并使用已配置的音色。");
    }
    if (phonetic && local?.id !== "kokoro") return fail(503, "本地发音模型未就绪。");
    const target = phonetic ? local : provider;
    const voice = target === provider ? body.voice : target.voices[0].id;

    // 仅播放器主动请求 M4A 时复用示范。录音评分和旧客户端仍拿到原始 WAV。
    if (
      syllable === undefined &&
      provider.id === "kokoro" &&
      req.headers.accept?.split(",").some((v) => v.trim() === "audio/mp4")
    ) {
      const data = await recording(phonetic ? { wordIpa } : text, voice).catch(() => null);
      if (res.destroyed) return;
      if (data) {
        res.writeHead(200, { "Content-Type": "audio/mp4", "Content-Length": data.length });
        return res.end(data);
      }
    }
    const now = Date.now();
    while (starts.length && starts[0] <= now - 60_000) starts.shift();
    if (active >= 4 || starts.length >= 60) return fail(429, "朗读请求过于频繁，请稍后再试。");
    if (res.destroyed) return;
    starts.push(now);
    active++;
    const controller = new AbortController();
    const { signal } = controller;
    const cancel = () => controller.abort();
    const timer = setTimeout(cancel, TIMEOUT);
    res.once("close", cancel);
    try {
      // 本地推理可能只能在生成结束后检查 signal，超时或断开时先结束 HTTP 请求。
      const stopped = new Promise((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason), { once: true });
      });
      const input = phonetic ? { ...body, voice, signal } : { text, voice, signal };
      const { type, data } = await Promise.race([synthesize(target, input), stopped]);
      res.writeHead(200, { "Content-Type": type, "Content-Length": data.length });
      res.end(data);
    } catch {
      if (res.destroyed) return;
      if (signal.aborted) return fail(504, "语音服务超时，请稍后再试。");
      cancel();
      return fail(502, "语音合成失败，请检查服务配置或稍后再试。");
    } finally {
      active--;
      clearTimeout(timer);
      res.off("close", cancel);
    }
  };
}

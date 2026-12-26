import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { Readable } from "node:stream";
import test from "node:test";
import { asrRoute } from "../server/asr-route.js";
import { transcribe } from "../server/asr.js";
import { reframeSpeech } from "../server/asr-retry.js";

test("备用转写仅在短句返回空白时裁掉静音，保留原始录音供逐词定位和回放", async (t) => {
  const samples = new Float32Array(24000);
  samples.fill(0.25, 8000, 16000);
  const original = samples.slice();
  const first = t.mock.fn(async () => "heard");
  assert.equal(await reframeSpeech(samples, first), "heard");
  assert.equal(first.mock.callCount(), 1);
  const retry = t.mock.fn(async (frames) => (frames.length < samples.length ? "recovered" : ""));
  assert.equal(await reframeSpeech(samples, retry), "recovered");
  assert.equal(retry.mock.callCount(), 2);
  const trimmed = retry.mock.calls[1].arguments[0];
  assert.equal(trimmed.length, 8000 + 1040 + 1920);
  assert.deepEqual(trimmed.slice(1040, 9040), original.slice(8000, 16000));
  assert.deepEqual(samples, original);
  const silent = t.mock.fn(async () => "");
  assert.equal(await reframeSpeech(new Float32Array(16000), silent), "");
  assert.equal(silent.mock.callCount(), 1);
});

const available = () => true;
const pcm = Buffer.from([0x00, 0x80, 0x00, 0x40, 0xff, 0x7f]);
async function request(route, options = {}) {
  const req = Readable.from(options.chunks ?? [pcm]);
  req.url = options.url ?? "/api/listen";
  req.method = options.method ?? "POST";
  req.headers = {
    host: "localhost:8765",
    origin: "http://localhost:8765",
    "content-type": "application/octet-stream",
    ...options.headers,
  };
  req.socket = { remoteAddress: options.address ?? "::1" };
  const res = options.res ?? new EventEmitter();
  res.headers = new Headers();
  res.setHeader = (name, value) => res.headers.set(name, value);
  res.writeHead = (status) => {
    res.status = status;
  };
  res.end = (data) => {
    res.data = JSON.parse(data);
  };
  await route(req, res, () => {
    res.next = true;
  });
  return res;
}

test("跟读识别只接收本机同源访问，GET 只返回模型是否可用", async () => {
  const route = asrRoute({ available: () => false });
  assert.equal((await request(route, { url: "/api/listen-more" })).next, true);
  const result = await request(route, { method: "GET", headers: { origin: undefined } });
  assert.deepEqual(result.data, { enabled: false, phonemes: false });
  assert.equal(result.headers.get("cache-control"), "no-store");
  assert.equal((await request(route)).status, 503);
  assert.equal((await request(route, { method: "PUT" })).status, 405);
  for (const options of [
    { address: "192.168.0.1" },
    { headers: { origin: undefined } },
    { headers: { origin: "http://localhost:9999" } },
    { headers: { host: "foreign.example", origin: "http://foreign.example" } },
  ])
    assert.equal((await request(route, options)).status, 403);
});

test("按小端有符号 PCM 转浮点，接受分块与恰好 20 秒的音频，超限时不识别", async (t) => {
  const decode = t.mock.fn(async () => "keep going");
  const route = asrRoute({ available, decode, phonesAvailable: () => false });
  assert.deepEqual((await request(route, { method: "GET" })).data, { enabled: true, phonemes: false });
  const result = await request(route, { chunks: [pcm.subarray(0, 1), pcm.subarray(1)] });
  assert.equal(result.status, 200);
  assert.deepEqual(result.data, { text: "keep going", phones: null });
  const [samples, signal] = decode.mock.calls[0].arguments;
  assert.deepEqual(samples, Float32Array.of(-1, 0.5, 32767 / 32768));
  assert.ok(signal instanceof AbortSignal);
  const max = Buffer.alloc(20 * 16000 * 2);
  assert.equal((await request(route, { chunks: [max] })).status, 200);
  assert.equal((await request(route, { chunks: [max, pcm] })).status, 413);
  assert.equal((await request(route, { headers: { "content-length": max.length + 1 } })).status, 413);
  assert.equal((await request(route, { chunks: [] })).status, 400);
  assert.equal((await request(route, { chunks: [Buffer.alloc(3)] })).status, 400);
  assert.equal((await request(route, { headers: { "content-type": "audio/wav" } })).status, 415);
  assert.equal(decode.mock.callCount(), 2);
});

test("音素与文字识别读取同一段录音，模型失败或超时保留文字结果", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const phones = [
    { phone: "k", confidence: 0.93, time: 0.12, alternative: "ɡ", alternativeConfidence: 0.02 },
  ];
  const decode = t.mock.fn(async () => "keep going");
  const decodePhones = t.mock.fn(async () => phones);
  const options = { available, decode, phonesAvailable: available, decodePhones };
  const route = asrRoute(options);
  assert.deepEqual((await request(route, { method: "GET" })).data, { enabled: true, phonemes: true });
  assert.deepEqual((await request(route)).data, { text: "keep going", phones });
  assert.equal(decode.mock.calls[0].arguments[0], decodePhones.mock.calls[0].arguments[0]);
  const failed = asrRoute({
    ...options,
    decodePhones() {
      throw new Error("sensitive");
    },
  });
  assert.deepEqual((await request(failed)).data, { text: "keep going", phones: null });
  const pending = request(asrRoute({ ...options, decodePhones: () => new Promise(() => {}) }));
  await new Promise((resolve) => setImmediate(resolve));
  t.mock.timers.tick(30000);
  assert.deepEqual((await pending).data, { text: "keep going", phones: null });
});

test("无效、静音和已取消的录音均不进入模型，推理错误不回显录音与内部信息", async () => {
  const signal = new AbortController().signal;
  await assert.rejects(transcribe(new Float32Array(320001), signal), RangeError);
  await assert.rejects(transcribe(Float32Array.of(NaN), signal), RangeError);
  await assert.rejects(transcribe(new Float32Array(16000), AbortSignal.abort()), { name: "AbortError" });
  assert.equal(await transcribe(new Float32Array(16000), signal), "");
  const route = asrRoute({
    available,
    decode() {
      throw new Error("sensitive");
    },
  });
  const result = await request(route);
  assert.equal(result.status, 500);
  assert.doesNotMatch(result.data.error, /sensitive/);
});

test("限制并发，断开连接和 30 秒超时均终止等待，释放并发名额", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const signals = [];
  const route = asrRoute({
    available,
    decode(_, signal) {
      signals.push(signal);
      return new Promise(() => {});
    },
  });
  const res = new EventEmitter();
  const first = request(route, { res });
  const second = request(route);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal((await request(route)).status, 429);
  res.destroyed = true;
  res.emit("close");
  assert.equal((await first).data, undefined);
  assert.equal(signals[0].aborted, true);
  const third = request(route);
  await new Promise((resolve) => setImmediate(resolve));
  t.mock.timers.tick(30000);
  assert.equal((await second).status, 504);
  assert.equal((await third).status, 504);
  assert.ok(signals.every((signal) => signal.aborted));
});

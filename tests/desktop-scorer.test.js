import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { Readable } from "node:stream";
import test from "node:test";
import { scoreRoute } from "../server/score-route.js";
import { encodePCM, hear } from "../src/features/shadow/audio.js";

const plan = [{ word: "three", ipa: "θɹiː", primary: 1 }];
const samples = new Float32Array(16000);
samples.fill(0.5, 4800, 8800);
const raw = Buffer.from(encodePCM(samples));
const available = () => true;

async function call(route, body, origin = "http://localhost:8765") {
  const req = Readable.from(body);
  req.url = "/api/score-words";
  req.method = "POST";
  req.socket = { remoteAddress: "::1" };
  req.headers = { host: "localhost:8765", origin, "content-type": "application/octet-stream" };
  const res = new EventEmitter();
  res.setHeader = () => {};
  res.writeHead = (status) => (res.status = status);
  res.end = (data) => (res.data = JSON.parse(data));
  await route(req, res);
  return res;
}

const header = (value) => Buffer.from(JSON.stringify(value) + "\n");
test("逐词复核仅接受同源请求、限长词典与 16 kHz 小端音频，异常不回显原文", async (t) => {
  const score = t.mock.fn(async () => [{ text: "three" }]);
  const route = scoreRoute({ available, score });
  const line = header(plan);
  const ok = await call(route, [line.subarray(0, 6), line.subarray(6), raw]);
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.data.ratings, [{ text: "three" }]);
  const [pcm, target] = score.mock.calls[0].arguments;
  assert.deepEqual(target, plan);
  assert.deepEqual(pcm, samples);
  assert.equal((await call(route, [line, raw], "https://example.org")).status, 403);
  assert.equal((await call(route, [line, Buffer.alloc(640002)])).status, 413);
  assert.equal((await call(route, [line, raw.subarray(1)])).status, 400);
  for (const invalid of [
    [],
    Array(121).fill(plan[0]),
    [{ word: "three", ipa: {} }],
    [{ ...plan[0], primary: -1 }],
  ])
    assert.equal((await call(route, [header(invalid), raw])).status, 400);
  assert.equal(score.mock.callCount(), 1);
  const absent = await call(scoreRoute({ available: () => false }), [line, raw]);
  assert.equal(absent.status, 503);
  assert.doesNotMatch(JSON.stringify(absent.data), /three/);
});

test("桌面识别先发裸音频，独立评分等待词典，裁剪后复原逐词及音素时间", async (t) => {
  const packet = t.mock.method(globalThis, "fetch", async (path) => {
    if (path === "/api/listen") return Response.json({ text: "tree", phones: [{ time: 0.075 }] });
    return Response.json({
      ratings: [{ text: "three", start: 0.065, end: 0.315, phones: [{ start: 0.065 }] }],
    });
  });
  const target = Promise.withResolvers();
  const recording = hear(samples, new AbortController().signal, target.promise);
  assert.equal(packet.mock.callCount(), 1);
  const [url, request] = packet.mock.calls[0].arguments;
  assert.equal(url, "/api/listen");
  const trimmed = raw.subarray((4800 - 1040) * 2, (8800 + 1920) * 2);
  assert.deepEqual(Buffer.from(request.body), trimmed);
  target.resolve(plan);
  const result = await recording;
  assert.equal(packet.mock.callCount(), 2);
  const [endpoint, score] = packet.mock.calls[1].arguments;
  assert.equal(endpoint, "/api/score-words");
  const expected = Buffer.concat([header(plan), trimmed]);
  assert.deepEqual(Buffer.from(await score.body.arrayBuffer()), expected);
  assert.deepEqual(result.phones, [{ time: 0.31 }]);
  assert.equal(result.ratings[0].phones[0].start, 0.3);
  assert.equal(result.ratings[0].start, 0.3);
  assert.equal(result.ratings[0].end, 0.55);
});

test("增强评分失败时保留独立转写与音素，下次可重试", async (t) => {
  const packet = t.mock.method(globalThis, "fetch", async (path) =>
    path === "/api/listen"
      ? Response.json({ text: "TREE", phones: [{ phone: "t" }] })
      : Response.json({ error: "缺少增强模型" }, { status: 503 }),
  );
  const result = await hear(samples, new AbortController().signal, plan);
  assert.equal(result.text, "tree");
  assert.deepEqual(result.phones, [{ phone: "t" }]);
  assert.equal(result.ratings, undefined);
  assert.equal(packet.mock.callCount(), 2);
});

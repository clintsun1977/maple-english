import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { Readable } from "node:stream";
import test from "node:test";
import { speechRoute } from "../server/speech-route.js";

const key = "secret-never-returned";
const audio = Buffer.from("ID3mock");
const input = { text: "Hello!", voice: "clara" };
const headers = {
  host: "localhost:8765",
  origin: "http://localhost:8765",
  "content-type": "application/json; charset=utf-8",
};
function provider(request) {
  return { id: "test", label: "测试", key, voices: [{ id: "clara", label: "Clara", key }], request };
}
function response(type = "audio/mpeg", data = audio) {
  return new Response(data, { headers: { "Content-Type": type, "X-Private": key } });
}

// 直接运行 Connect 中间件，不启动服务器，也不访问外部语音服务。
async function call(route, options = {}) {
  const req = Readable.from(options.chunks ?? [Buffer.from(JSON.stringify(options.body ?? input))]);
  req.method = options.method ?? "POST";
  req.url = options.url ?? "/api/speech";
  req.headers = { ...headers, ...options.headers };
  req.socket = { remoteAddress: options.address ?? "127.0.0.1" };
  const res = options.res ?? new EventEmitter();
  res.headers = new Headers();
  res.setHeader = (name, value) => res.headers.set(name, value);
  res.writeHead = (status, values) => {
    res.status = status;
    for (const [name, value] of Object.entries(values)) res.setHeader(name, value);
  };
  res.end = (data) => {
    res.data = typeof data === "string" ? JSON.parse(data) : data;
  };
  await route(req, res, () => {
    res.next = true;
  });
  if (res.status >= 400) {
    assert.deepEqual(Object.keys(res.data), ["error"]);
    assert.match(res.data.error, /\p{Script=Han}/u);
    assert.ok(!res.data.error.includes(key));
  }
  return res;
}

test("只处理朗读接口，GET 仅返回音色与服务展示信息", async () => {
  const route = speechRoute(provider());
  assert.equal((await call(route, { url: "/api/speech-other" })).next, true);
  const result = await call(route, { method: "GET", url: "/api/speech?v=1", headers: { origin: undefined } });
  assert.equal(result.status, 200);
  assert.deepEqual(result.data, { id: "test", label: "测试", voices: [{ id: "clara", label: "Clara" }] });
  assert.equal((await call(route, { method: "DELETE" })).status, 405);
  const disabled = speechRoute(null, "未选择音色。");
  assert.deepEqual((await call(disabled, { method: "GET" })).data, { id: null, error: "未选择音色。" });
  assert.equal((await call(disabled)).status, 503);
});

test("阻止外部主机、非本机客户端、跨站请求和无 Origin 的 POST", async () => {
  let count = 0;
  const route = speechRoute(
    provider(() => {
      count++;
      return response();
    }),
  );
  for (const options of [
    { address: "192.168.1.10" },
    { headers: { host: "localhost.fake", origin: "http://localhost.fake" } },
    { headers: { origin: "http://localhost:8764" } },
    { method: "GET", headers: { origin: "https://other.example" } },
    { headers: { origin: undefined } },
    { headers: { origin: "null" } },
    { headers: { origin: "https://localhost:8765" } },
  ])
    assert.equal((await call(route, options)).status, 403);
  assert.equal(count, 0);
  for (const host of ["localhost", "[::1]:5173", "127.0.0.1:8765"]) {
    const result = await call(route, { headers: { host, origin: "http://" + host } });
    assert.equal(result.status, 200);
  }
});

test("格式、长度和音色通过校验后才调用语音服务", async () => {
  let count = 0;
  const route = speechRoute(
    provider(() => {
      count++;
      return response();
    }),
  );
  assert.equal((await call(route, { headers: { "content-type": "text/plain" } })).status, 415);
  assert.equal((await call(route, { chunks: [Buffer.from("{")] })).status, 400);
  assert.equal((await call(route, { chunks: [Buffer.alloc(8100), Buffer.alloc(100)] })).status, 413);
  for (const body of [
    {},
    [],
    { text: "hi" },
    { ...input, text: [] },
    { ...input, text: "   " },
    { ...input, text: "a".repeat(501) },
    { ...input, voice: "wrong" },
    { ...input, endpoint: key },
  ])
    assert.equal((await call(route, { body })).status, 400);
  assert.equal(count, 0);
  assert.equal((await call(route, { body: { ...input, text: "🎧".repeat(500) } })).status, 200);
});

test("只返回允许的音频类型和内容，不转发上游响应头", async () => {
  for (const [mime, expected] of [
    ["audio/wav", "audio/wav"],
    ["audio/mpeg; charset=binary", "audio/mpeg"],
    ["application/octet-stream", "audio/mpeg"],
  ]) {
    const route = speechRoute(
      provider(({ text, voice, signal }) => {
        assert.equal(text, input.text);
        assert.equal(voice, input.voice);
        assert.ok(signal instanceof AbortSignal);
        return response(mime);
      }),
    );
    const result = await call(route);
    assert.equal(result.status, 200);
    assert.deepEqual(result.data, audio);
    assert.equal(result.headers.get("content-type"), expected);
    assert.equal(result.headers.get("cache-control"), "no-store");
    assert.equal(result.headers.get("x-private"), null);
  }
});

test("只有选择本机 Kokoro 的播放器复用同音色示范，评分和新句子仍合成", async () => {
  let calls = 0;
  const local = {
    id: "kokoro",
    voices: [{ id: "af_bella" }, { id: "bm_george" }],
    request: () => {
      calls++;
      return response("audio/wav");
    },
  };
  const route = speechRoute(local);
  const body = { text: "walk me through", voice: "af_bella" };
  const player = { accept: "audio/mp4, audio/wav" };
  const bella = await call(route, { body, headers: player });
  const george = await call(route, { body: { ...body, voice: "bm_george" }, headers: player });
  assert.equal(bella.headers.get("content-type"), "audio/mp4");
  assert.equal(bella.data.toString("ascii", 4, 8), "ftyp");
  assert.equal(george.headers.get("content-type"), "audio/mp4");
  assert.ok(!george.data.equals(bella.data));
  assert.equal(calls, 0);
  for (const request of [
    { body },
    { body, headers: { accept: "audio/wav" } },
    { body: { ...body, text: "My own new example." }, headers: player },
  ])
    assert.deepEqual((await call(route, request)).data, audio);
  const external = speechRoute({ ...local, id: "compatible" });
  assert.deepEqual((await call(external, { body, headers: player })).data, audio);
  assert.equal(calls, 4);
});

test("音节点读只使用本地模型，区分单音节和整词，严格校验输入", async () => {
  const calls = [];
  const local = {
    id: "kokoro",
    voices: [{ id: "af_bella" }, { id: "bm_george" }],
    request: ({ voice, syllable, text }) => {
      calls.push({ voice, syllable, text });
      return response("audio/wav");
    },
  };
  const route = speechRoute(local);
  const part = { voice: "bm_george", syllable: "ˈsti" };
  assert.equal((await call(route, { body: part })).status, 200);
  for (const body of [
    { ...part, text: "Steven" },
    { ...part, syllable: null },
    { ...part, voice: "unknown" },
    { ...part, syllable: "ˈstivən" },
    { ...part, syllable: "STEE" },
  ])
    assert.equal((await call(route, { body })).status, 400);
  const remote = provider(() => assert.fail("音节不能传给外部服务"));
  const body = { ...part, voice: "clara" };
  assert.equal((await call(speechRoute(remote), { body })).status, 503);
  assert.equal((await call(speechRoute(remote, "", local), { body })).status, 200);
  assert.deepEqual(calls, [
    { ...part, text: undefined },
    { ...part, text: undefined, voice: "af_bella" },
  ]);
});

test("屏蔽上游错误，拒绝空音频、伪装为成功的 JSON 及超限数据", async () => {
  for (const request of [
    () => {
      throw new Error(key);
    },
    () => new Response(key, { status: 401, headers: { "content-type": "audio/mpeg" } }),
    () => response("application/json", key),
    () => response("audio/mpeg", ""),
    () => response("audio/wav", Buffer.alloc(8 * 1024 * 1024 + 1)),
  ])
    assert.equal((await call(speechRoute(provider(request)))).status, 502);
});

test("每分钟限额在窗口到期后恢复", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_000 });
  const route = speechRoute(provider(() => response()));
  for (let i = 0; i < 60; i++) assert.equal((await call(route)).status, 200);
  assert.equal((await call(route)).status, 429);
  t.mock.timers.tick(60_000);
  assert.equal((await call(route)).status, 200);
});

test("浏览器断开时终止上游请求，60 秒超时后释放并发名额", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const signals = [];
  const route = speechRoute(
    provider(({ signal }) => {
      signals.push(signal);
      return new Promise(() => {});
    }),
  );
  const client = new EventEmitter();
  const first = call(route, { res: client });
  const others = Array.from({ length: 3 }, () => call(route));
  assert.equal((await call(route)).status, 429);
  client.destroyed = true;
  client.emit("close");
  assert.equal((await first).status, undefined);
  assert.ok(signals[0].aborted);
  const pending = call(route);
  assert.equal((await call(route)).status, 429);
  t.mock.timers.tick(60_000);
  for (const result of await Promise.all([...others, pending])) assert.equal(result.status, 504);
  assert.ok(signals.every((s) => s.aborted));
});

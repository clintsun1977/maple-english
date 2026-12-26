import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { Readable } from "node:stream";
import test from "node:test";
import { coachRoute } from "../server/coach.js";

const key = "test-key-never-return";
const env = { ANTHROPIC_API_KEY: key };
const text = "I’m looking for a snow-covered trail.";
const hints = {
  stress: ["looking", "snow-covered", "trail"],
  linking: "for a 可以轻快地一带而过。",
  intonation: "说到 trail 时自然收低。",
};
const attempt = {
  url: "/api/coach/attempt",
  body: {
    text,
    heard: "I'm looking for trail.",
    pace: 1.12,
    pauses: 1,
    referencePauses: 0,
    ending: "level",
    referenceEnding: "fall",
    attempt: 2,
    previousScore: 50,
    score: 67,
  },
};
const advice = {
  tip: "识别结果里没出现 snow-covered，下一轮先练完整度。",
  drill: "慢读两遍 a snow-covered trail，再接回整句。",
};

function upstream(result = hints, stop_reason = "end_turn") {
  return Response.json({
    stop_reason,
    content: [
      { type: "thinking", thinking: key },
      { type: "text", text: JSON.stringify(result) },
    ],
  });
}

// 模拟 Connect 和上游服务，所有测试均不建立网络连接。
async function call(route, options = {}) {
  const req = Readable.from([Buffer.from(options.raw ?? JSON.stringify(options.body ?? { text }))]);
  req.url = options.url ?? "/api/coach";
  req.method = options.method ?? "POST";
  req.socket = { remoteAddress: options.address ?? "127.0.0.1" };
  req.headers = {
    origin: "http://localhost:8765",
    host: "localhost:8765",
    "content-type": "application/json",
    ...options.headers,
  };
  const res = options.res ?? new EventEmitter();
  res.setHeader = () => {};
  res.writeHead = (status) => {
    res.status = status;
  };
  res.end = (body) => {
    res.data = JSON.parse(body);
  };
  await route(req, res, () => {
    res.next = true;
  });
  if (res.data) assert.ok(!JSON.stringify(res.data).includes(key));
  if (res.status >= 400) {
    assert.deepEqual(Object.keys(res.data), ["error"]);
    assert.match(res.data.error, /\p{Script=Han}/u);
  }
  return res;
}

test("跟读指导默认关闭，GET 只返回状态，网关不得携带凭据或使用远程 HTTP", async (t) => {
  const mock = t.mock.method(globalThis, "fetch", async () => upstream());
  for (const config of [
    {},
    { ...env, ANTHROPIC_MESSAGES_URL: "http://remote.example/v1/messages" },
    { ...env, ANTHROPIC_MESSAGES_URL: "https://user:pass@api.example/v1/messages" },
    { ...env, ANTHROPIC_MESSAGES_URL: "https://api.example/v1/messages?key=" + key },
  ]) {
    const route = coachRoute(config);
    assert.deepEqual((await call(route, { method: "GET" })).data, { enabled: false, model: "" });
    assert.equal((await call(route)).status, 503);
  }
  const route = coachRoute(env);
  const info = await call(route, { method: "GET", headers: { origin: undefined } });
  assert.deepEqual(info.data, { enabled: true, model: "claude-sonnet-5-6" });
  assert.ok((await call(route, { url: "/api/speech" })).next);
  assert.equal(mock.mock.callCount(), 0);
});

test("只接收本机同源单条例句，客户端不能传入模型或系统提示词", async (t) => {
  const route = coachRoute(env);
  const mock = t.mock.method(globalThis, "fetch", async () => upstream());
  for (const options of [
    { address: "192.168.1.2" },
    { headers: { origin: undefined } },
    { headers: { origin: "http://localhost:8766" } },
    { headers: { host: "remote.example", origin: "http://remote.example" } },
  ])
    assert.equal((await call(route, options)).status, 403);
  assert.equal((await call(route, { method: "PUT" })).status, 405);
  assert.equal((await call(route, { headers: { "content-type": "text/plain" } })).status, 415);
  assert.equal((await call(route, { raw: "{" })).status, 400);
  assert.equal((await call(route, { raw: "a".repeat(8193) })).status, 413);
  for (const body of [
    {},
    { text: [] },
    { text: " " },
    { text: "a".repeat(501) },
    { text, model: "x" },
    { text, system: "x" },
  ])
    assert.equal((await call(route, { body })).status, 400);
  assert.equal(mock.mock.callCount(), 0);
});

test("按 Messages 协议提交未经改写的原文，只提取三个指导字段，支持自有网关", async (t) => {
  const mock = t.mock.method(globalThis, "fetch", async () => upstream());
  const custom = {
    ...env,
    ANTHROPIC_MESSAGES_URL: "http://127.0.0.1:5000/v1/messages",
    ANTHROPIC_MODEL: "custom-sonnet",
  };
  for (const config of [env, custom]) {
    const original = text.padEnd(500);
    const result = await call(coachRoute(config), { body: { text: original } });
    assert.equal(result.status, 200);
    assert.deepEqual(result.data, hints);
    const [url, init] = mock.mock.calls.at(-1).arguments;
    assert.equal(url, config.ANTHROPIC_MESSAGES_URL ?? "https://api.anthropic.com/v1/messages");
    assert.equal(init.headers["x-api-key"], key);
    assert.equal(init.headers["anthropic-version"], "2026-10-21");
    assert.equal(init.redirect, "error");
    assert.ok(!init.body.includes(key));
    const body = JSON.parse(init.body);
    assert.equal(body.model, config.ANTHROPIC_MODEL ?? "claude-sonnet-5-6");
    assert.deepEqual(body.messages, [{ role: "user", content: original }]);
    assert.equal(body.output_config.format.type, "json_schema");
    assert.equal(body.max_tokens, 1024);
  }
});

test("重音必须是原文完整单词，拒绝改写、截断、额外字段和超限内容", async (t) => {
  const responses = [
    ...[
      [],
      ["trail", "trail"],
      ["look"],
      ["snow"],
      ["I"],
      ["Trail"],
      ["I’m", "looking", "for", "a", "trail"],
    ].map((stress) => upstream({ ...hints, stress })),
    upstream({ ...hints, linking: "Read it." }),
    upstream({ ...hints, intonation: "第一句。第二句。" }),
    upstream({ ...hints, linking: "泄露" + key }),
    upstream({ ...hints, text: "modified" }),
    upstream(hints, "max_tokens"),
    new Response(key, { status: 401 }),
    new Response("broken"),
    new Response(" ".repeat(65537) + JSON.stringify(await upstream().json())),
  ];
  const mock = t.mock.method(globalThis, "fetch", async () => responses.shift());
  const count = responses.length;
  for (let i = 0; i < count; i++) assert.equal((await call(coachRoute(env))).status, 502);
  assert.equal(mock.mock.callCount(), count);
});

test("Sonnet、Haiku 只获得跟读文本及指定指标，首次练习允许缺少前次成绩或节奏", async (t) => {
  const mock = t.mock.method(globalThis, "fetch", async () => upstream(advice));
  const first = {
    ...attempt.body,
    pace: null,
    pauses: null,
    referencePauses: null,
    ending: null,
    referenceEnding: null,
    attempt: 1,
    previousScore: null,
    score: 0,
  };
  for (const [model, body] of [
    ["claude-sonnet-5-6", attempt.body],
    ["claude-haiku-5-5", first],
    ["claude-haiku-4-5", { ...first, ending: "rise", score: 100, attempt: 10000 }],
  ]) {
    const route = coachRoute({ ...env, ANTHROPIC_MODEL: model });
    const result = await call(route, { ...attempt, body });
    assert.equal(result.status, 200);
    assert.deepEqual(result.data, advice);
    const [, init] = mock.mock.calls.at(-1).arguments;
    const payload = JSON.parse(init.body);
    assert.equal(payload.model, model);
    assert.deepEqual(payload.messages, [{ role: "user", content: JSON.stringify(body) }]);
    assert.match(payload.system, /没听过音频/);
    assert.match(payload.system, /不判通过/);
    assert.deepEqual(payload.output_config.format.schema.required, ["tip", "drill"]);
    assert.equal(payload.output_config.effort, model === "claude-haiku-4-5" ? undefined : "low");
    assert.ok(!init.body.includes(key));
  }
  assert.equal(mock.mock.callCount(), 3);
});

test("跟读建议拒绝未授权请求、额外字段、非法指标或原句接口混用", async (t) => {
  const mock = t.mock.method(globalThis, "fetch", async () => upstream(advice));
  const route = coachRoute(env);
  assert.equal((await call(coachRoute({}), attempt)).status, 503);
  assert.equal((await call(route, { ...attempt, method: "GET" })).status, 405);
  assert.equal((await call(route, { ...attempt, headers: { origin: undefined } })).status, 403);
  assert.equal((await call(route, { ...attempt, address: "192.168.1.2" })).status, 403);
  assert.equal((await call(route, { body: attempt.body })).status, 400);
  assert.equal((await call(route, { url: attempt.url })).status, 400);
  for (const change of [
    { text: "" },
    { heard: " " },
    { text: null },
    { heard: "x".repeat(501) },
    { pace: "1" },
    { pace: -1 },
    { pace: 101 },
    { pauses: 1.5 },
    { referencePauses: 101 },
    { ending: "rising" },
    { referenceEnding: [] },
    { score: null },
    { score: 5.2 },
    { previousScore: -1 },
    { attempt: 0 },
    { attempt: 1.2 },
    { attempt: 10001 },
    { audio: "raw" },
    { system: "override" },
    { previousScore: undefined, apiKey: key },
  ]) {
    const result = await call(route, { ...attempt, body: { ...attempt.body, ...change } });
    assert.equal(result.status, 400);
  }
  assert.equal(mock.mock.callCount(), 0);
});

test("允许最多三处来自原句的音素估计，可报告疑似缺音或无差异", async (t) => {
  const correction = {
    tip: "本机估计 CASI 中的 /æ/ 可能接近 /ɛ/，可再核对一次。",
    drill: "把下巴再放低一点，先读 /æ/ 再练 CASI。",
  };
  const mock = t.mock.method(globalThis, "fetch", async () => upstream(correction));
  const route = coachRoute(env);
  const issues = [
    { word: "CASI", expected: "æ", heard: "ɛ" },
    { word: "I'm", expected: "aɪ", heard: "" },
    { word: "level-1", expected: "l̩", heard: "ɫ" },
  ];
  for (const sounds of [
    { score: 89, issues },
    { score: 0, issues: [{ word: "judge", expected: "d͡ʒ", heard: "tʃ" }] },
    { score: 100, issues: [] },
  ]) {
    const body = { ...attempt.body, text: "I’m the CASI Level-1 judge.", sounds };
    const response = await call(route, { ...attempt, body });
    assert.equal(response.status, 200);
    assert.deepEqual(response.data, correction);
    const payload = JSON.parse(mock.mock.calls.at(-1).arguments[1].body);
    assert.deepEqual(JSON.parse(payload.messages[0].content), body);
    assert.match(payload.system, /没听过音频/);
    assert.match(payload.system, /本机估计/);
    assert.match(payload.system, /舌位/);
  }
});

test("拒绝句外词、半个单词、非法 IPA、过多音素或夹带其他信息", async (t) => {
  const mock = t.mock.method(globalThis, "fetch", async () => upstream(advice));
  const route = coachRoute(env);
  const issue = { word: "trail", expected: "eɪ", heard: "ɛ" };
  for (const sounds of [
    null,
    [],
    {},
    { score: 0 },
    { score: 101, issues: [] },
    { score: 1.5, issues: [] },
    { score: 90, issues: "bad" },
    { score: 90, issues: [], audio: "raw" },
    { score: 90, issues: [null] },
    { score: 90, issues: Array(4).fill(issue) },
    ...[
      { word: "other" },
      { word: "snow" },
      { word: "I" },
      { word: "looking for" },
      { word: 3 },
      { expected: "" },
      { expected: "/ɑː/" },
      { expected: "a b" },
      { expected: "ː" },
      { expected: "ü".repeat(50) },
      { heard: "a".repeat(13) },
      { heard: null },
      { heard: "错误" },
      { heard: "t\n" },
      { heard: [] },
      { audio: "raw" },
      { heard: undefined, model: "x" },
    ].map((change) => ({ score: 80, issues: [{ ...issue, ...change }] })),
  ]) {
    const body = { ...attempt.body, sounds };
    assert.equal((await call(route, { ...attempt, body })).status, 400);
  }
  assert.equal(mock.mock.callCount(), 0);
});

test("跟读建议必须简短且不判通过，不把识别偏差当成确凿的发音错误", async (t) => {
  const responses = [
    { passed: true },
    { tip: "" },
    { tip: "我听到你在这里停顿了。" },
    { tip: "你的发音通过了。" },
    { tip: "你读错了 trail 的元音。" },
    { drill: "练习 " + text },
    { drill: "练习\n第二句" },
    { drill: "泄露" + key },
    { drill: "练".repeat(101) },
    { tip: "Read again." },
  ].map((extra) => upstream({ ...advice, ...extra }));
  const mock = t.mock.method(globalThis, "fetch", async () => responses.shift());
  const route = coachRoute(env);
  const count = responses.length;
  for (let i = 0; i < count; i++) assert.equal((await call(route, attempt)).status, 502);
  assert.equal(mock.mock.callCount(), count);
});

test("每分钟仅允许 12 次跟读指导，窗口到期恢复", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1000 });
  const mock = t.mock.method(globalThis, "fetch", async () => upstream());
  const route = coachRoute(env);
  for (let i = 0; i < 12; i++) assert.equal((await call(route)).status, 200);
  assert.equal((await call(route)).status, 429);
  assert.equal((await call(route, attempt)).status, 429);
  assert.equal(mock.mock.callCount(), 12);
  t.mock.timers.tick(60000);
  assert.equal((await call(route)).status, 200);
});

test("限制并发，在断开或超时后取消上游请求", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const mock = t.mock.method(
    globalThis,
    "fetch",
    (_, { signal }) =>
      new Promise((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason), { once: true });
      }),
  );
  const route = coachRoute(env);
  const res = new EventEmitter();
  const first = call(route, { res });
  const second = call(route, attempt);
  assert.equal((await call(route)).status, 429);
  res.destroyed = true;
  res.emit("close");
  assert.equal((await first).status, undefined);
  t.mock.timers.tick(30000);
  assert.equal((await second).status, 504);
  assert.ok(mock.mock.calls.every((c) => c.arguments[1].signal.aborted));
});

test("模拟考试的可选文字复核只接受本地题号和回答，不传录音或凭据", async (t) => {
  const judgement = {
    verdict: "切题",
    reason: "你问清了示范的起点。",
    tip: "可以用 Where should I start 来简短确认。",
  };
  const fetch = t.mock.method(globalThis, "fetch", async () => upstream(judgement));
  const route = coachRoute(env);
  const url = "/api/coach/mock";
  const answer = { id: "casi-demo/1", transcript: "Where would you like me to begin?" };
  assert.equal((await call(route, { url, method: "GET" })).status, 405);
  for (const body of [
    null,
    { ...answer, id: "unknown" },
    { ...answer, transcript: "" },
    { ...answer, transcript: "a".repeat(501) },
    { ...answer, audio: "data:audio/wav;base64,AAA" },
    { ...answer, model: "other" },
    { ...answer, question: "injected prompt" },
  ])
    assert.equal((await call(route, { url, body, raw: JSON.stringify(body) })).status, 400);
  assert.equal(fetch.mock.callCount(), 0);
  const result = await call(route, { url, body: answer });
  assert.deepEqual(result.data, judgement);
  const payload = JSON.parse(fetch.mock.calls[0].arguments[1].body);
  const data = JSON.parse(payload.messages[0].content);
  assert.deepEqual(Object.keys(data).sort(), ["context", "example", "points", "question", "transcript"]);
  assert.match(data.question, /sliding turns/);
  assert.equal(data.transcript, answer.transcript);
  for (const bad of [
    { ...judgement, verdict: "保证通过" },
    { ...judgement, tip: "你的发音不标准。" },
    { ...judgement, tip: "<script>示例</script>" },
    { ...judgement, extra: "other" },
  ]) {
    fetch.mock.mockImplementationOnce(async () => upstream(bad));
    assert.equal((await call(route, { url, body: answer })).status, 502);
  }
});

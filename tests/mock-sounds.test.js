import assert from "node:assert/strict";
import test from "node:test";
import { checkSounds } from "../src/features/mock/sounds.js";
import { plannedWord, units } from "../src/features/shadow/phone-units.js";

// 录音包含 300 ms 前导静音。独立识别使用原始时间轴，逐词接口返回裁剪后的时间。
const samples = new Float32Array(16000).fill(0.5, 4800, 14000);
const offset = 0.3 - 0.065;
const time = (i) => 0.31 + i * 0.08;
const three = plannedWord("three", "θɹˈiː");
const phones = (value) => units(value).map((phone, i) => ({ phone, time: time(i), confidence: 0.97 }));
const empty = { checked: 0, issues: [] };

function fixture(t, entry = three) {
  const rating = {
    text: entry.word,
    present_prob: 0.99,
    sounds_prob: 0.99,
    score: 9.8,
    start: time(0) - offset,
    end: time(units(entry.ipa).length) - offset,
    phones: units(entry.ipa).map((ipa, i) => ({
      ipa,
      score: 1.9,
      start: time(i) - offset,
      end: time(i) + 0.04 - offset,
    })),
  };
  const request = t.mock.method(globalThis, "fetch", async (path) => {
    if (path === "/api/phonetics") return Response.json([entry]);
    if (path === "/api/score-words") return Response.json({ ratings: [rating] });
    throw new Error("unexpected request");
  });
  const controller = new AbortController();
  const analysis = { text: "tree", phones: phones(entry.ipa) };
  const check = () => checkSounds(samples, analysis, entry.word, "bf_emma", controller.signal);
  return { rating, request, controller, analysis, check };
}

test("模拟口试按本人校对后的回答复核，不重跑转写或合成录音，片段时间回到原录音", async (t) => {
  const { analysis, check, rating, request } = fixture(t);
  analysis.phones = phones("tɹi");
  rating.phones[0].score = 0.7;
  rating.score = 7;
  const { checked, issues } = await check();
  assert.deepEqual(
    request.mock.calls.map((call) => call.arguments[0]),
    ["/api/phonetics", "/api/score-words"],
  );
  const options = request.mock.calls[0].arguments[1];
  assert.equal(options.mode, "same-origin");
  assert.deepEqual(JSON.parse(options.body), { text: "three", spoken: "three", british: true });
  assert.equal(checked, 1);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].word, "three");
  assert.match(issues[0].tip, /θ.*t.*舌尖/);
  assert.ok(Math.abs(issues[0].start - (time(0) - 0.08)) < 0.00001);
  assert.ok(Math.abs(issues[0].end - (time(3) + 0.12)) < 0.00001);
  assert.deepEqual(analysis.phones, phones("tɹi"));
});

test("只有同一位置、同一时段的两路证据才能提示发音偏差", async (t) => {
  const { analysis, check, rating } = fixture(t);
  assert.deepEqual(await check(), { checked: 1, issues: [] });
  analysis.phones = phones("tɹi");
  assert.deepEqual((await check()).issues, []);
  rating.phones[1].score = 0.7;
  assert.deepEqual((await check()).issues, []);
  rating.phones[0].score = 0.7;
  analysis.phones[0].alternativeConfidence = 0.17;
  assert.deepEqual((await check()).issues, []);
  analysis.phones[0].alternativeConfidence = 0.01;
  analysis.phones[0].time -= 0.18;
  assert.deepEqual((await check()).issues, []);
  analysis.phones = phones("kæt");
  assert.deepEqual(await check(), empty);
  analysis.phones = phones("θɹi");
  rating.omitted = true;
  assert.deepEqual(await check(), empty);
});

test("词尾漏音与重音建议需要可靠的相邻音或元音定位", async (t) => {
  const cats = fixture(t, plannedWord("cats", "kˈæts"));
  cats.analysis.phones = phones("kæt");
  assert.deepEqual((await cats.check()).issues, []);
  cats.rating.phones[3].score = 0.7;
  cats.rating.sounds_prob = 0.1;
  assert.match((await cats.check()).issues[0].tip, /词尾.*s/);
  cats.request.mock.restore();
  const beginner = fixture(t, plannedWord("beginner", "bɪɡˈɪnɚ"));
  beginner.rating.stress_prob = 0.12;
  assert.match((await beginner.check()).issues[0].tip, /重音.*第 2 个元音/);
  beginner.analysis.phones[1].confidence = 0.21;
  assert.deepEqual((await beginner.check()).issues, []);
});

test("缺少音素、评分模型中断和切题取消都不产生虚假成绩", async (t) => {
  const { analysis, check, controller, request } = fixture(t);
  analysis.phones = [];
  assert.deepEqual(await check(), empty);
  assert.equal(request.mock.callCount(), 0);
  analysis.phones = phones(three.ipa);
  request.mock.mockImplementation(async () => Response.json({}, { status: 503 }));
  assert.deepEqual(await check(), empty);
  request.mock.mockImplementation(async () => {
    controller.abort();
    throw controller.signal.reason;
  });
  await assert.rejects(check(), { name: "AbortError" });
  await assert.rejects(check(), { name: "AbortError" });
  assert.equal(request.mock.callCount(), 2);
});

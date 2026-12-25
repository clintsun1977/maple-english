import assert from "node:assert/strict";
import test from "node:test";
import { assess, coachInput, matchWords, updateHistory } from "../src/features/shadow/assessment.js";
import { encodePCM } from "../src/features/shadow/audio.js";

const text = "When did you get back?";
const phones = ["w", "ɛ", "n", "d", "ɪ", "d", "j", "uː", "ɡ", "ɛ", "t", "b", "æ", "k"].map((phone) => ({
  phone,
  confidence: 0.95,
}));
const reference = { phones, valid: true, duration: 2, pauses: 0, ending: "fall" };
const base = { text, spoken: text, heard: text, reference, recording: reference };

test("同句先补词，再练节奏，通过后保留最佳成绩和累计次数", () => {
  const missing = assess({ ...base, heard: "when you get back" });
  assert.equal(missing.chunk, "When did you");
  assert.equal(missing.passed, false);
  const slow = assess({ ...base, recording: { ...reference, duration: 3 } });
  assert.equal(slow.score, 100);
  assert.equal(slow.passed, false);
  assert.match(slow.tip, /用时/);
  const second = updateHistory(updateHistory(null, missing), slow);
  assert.deepEqual(second, { attempts: 2, best: 100, last: 100, lastSounds: 100, passed: false });
  const third = updateHistory(second, assess(base));
  assert.deepEqual(third, { attempts: 3, best: 100, last: 100, lastSounds: 100, passed: true });
  assert.deepEqual(updateHistory(third, missing), {
    attempts: 4,
    best: 100,
    last: 80,
    lastSounds: 100,
    passed: true,
  });
});

test("相同用时但长停顿增加，或缺少有效示范时不能通过", () => {
  const paused = assess({ ...base, recording: { ...reference, pauses: 1 } });
  assert.equal(paused.passed, false);
  assert.match(paused.tip, /长停顿/);
  const wordsOnly = assess({ ...base, reference: null });
  assert.equal(wordsOnly.score, 100);
  assert.equal(wordsOnly.passed, false);
  assert.match(wordsOnly.tip, /示范/);
});

test("多读会降低分数，完全不同的句子即使节奏一致也不能通过", () => {
  const extra = assess({ ...base, heard: "when did you get back home" });
  assert.equal(extra.passed, false);
  assert.deepEqual(extra.extra, ["home"]);
  assert.equal(extra.chunk, "");
  const wrong = assess({ ...base, heard: "here comes the bus" });
  assert.equal(wrong.score, 0);
  assert.equal(wrong.passed, false);
});

test("接受 CASI 同音转写、数字读法和教材指定的拼读", () => {
  const line = "I'm taking the CASI Level 1 course this winter.";
  const spoken = line.replace("CASI", "Cassie");
  for (const name of ["casi", "cassie", "kassy"]) {
    const heard = `i am taking the ${name} level one course this winter`;
    assert.equal(matchWords(line, spoken, heard).score, 100);
  }
  assert.equal(matchWords("LOL, that's funny.", "L O L, that's funny.", "l o l that's funny").score, 100);
});

test("使用示范转写校准同音拼写，漏词或偏离过大的示范不能抬高分数", () => {
  const line = "Take the blue trail down.";
  const same = "take the blew trail down";
  assert.equal(matchWords(line, line, same).score, 80);
  const calibrated = matchWords(line, line, same, same);
  assert.equal(calibrated.score, 100);
  assert.equal(calibrated.calibrated, true);
  const shortened = "take blue trail down";
  assert.equal(matchWords(line, line, shortened, shortened).score, 80);
  const different = "take the red trail down";
  assert.equal(matchWords(line, line, different, different).score, 80);
  const unrelated = "here comes the bus";
  assert.equal(matchWords(line, line, unrelated, unrelated).calibrated, false);
});

test("Claude 点评只得到例句、转写与练习指标，不传用户名、录音或示范转写", () => {
  const result = assess(base);
  const previous = { attempts: 1, last: 80, lastSounds: 100, best: 80, passed: false };
  const input = coachInput({
    ...base,
    recording: { ...reference, samples: new Float32Array([0.1]) },
    reference: { ...reference, transcript: "demo only" },
    username: "private",
    previous,
    history: updateHistory(previous, result),
    result,
  });
  assert.deepEqual(input, {
    text,
    heard: text,
    pace: 1,
    pauses: 0,
    referencePauses: 0,
    ending: "fall",
    referenceEnding: "fall",
    attempt: 2,
    previousScore: 80,
    score: 100,
    sounds: { score: 100, issues: [] },
  });
});

test("编码为有符号小端 PCM16，正负峰值正确并裁剪越界样本", () => {
  const bytes = encodePCM(Float32Array.of(-2, -1, -0.5, 0, 0.5, 1, 2));
  assert.deepEqual([...new Uint8Array(bytes)], [0, 128, 0, 128, 0, 192, 0, 0, 0, 64, 255, 127, 255, 127]);
});

import assert from "node:assert/strict";
import test from "node:test";
import { assess, matchWords, updateHistory } from "../src/features/shadow/assessment.js";
import { wordPlan } from "../server/phonetics.js";

const text = "The federal government announced new funding for housing.";
const imperfect = "the feteral government nos newfump";
const sounds = (line) => line.split(" ").map((phone) => ({ phone, confidence: 0.95 }));
const sample = "ð ə f ɛ d ɹ əl ɡ ʌ v ɚ n m ə n t ɐ n aʊ n s t n uː f ʌ n d ɪ ŋ f ɜː h aʊ z ɪ ŋ";
const reference = {
  valid: true,
  duration: 3,
  pauses: 0,
  phones: sounds(sample),
  plan: await wordPlan(text, text),
  transcript: text.toLowerCase().replace(".", ""),
};
function attempt(heard, line = sample, ref = reference) {
  const recording = { valid: true, duration: 3.7, pauses: 0, phones: sounds(line) };
  return assess({ text, spoken: text, heard, recording, reference: ref });
}

test("误拼、连写和截断转写不把完整的录音误判为只读了两个词", () => {
  assert.equal(matchWords(text, text, imperfect).score, 25);
  const result = attempt(imperfect);
  assert.ok(result.score >= 90);
  assert.ok(result.passed);
  assert.deepEqual(result.recovered, ["federal", "announced", "new", "funding", "for", "housing"]);
  assert.deepEqual(result.extra, []);
  assert.equal(result.chunk, "");
  const split = attempt("the fed eral government announced newfunding for housing");
  assert.ok(split.passed);
  assert.deepEqual(split.extra, []);
});

test("复核词句不掩盖单个关键音，音素和节奏仍分别判断", () => {
  const result = attempt(imperfect, sample.replace("f ʌ n d", "f ʌ ŋ d"));
  assert.ok(result.score >= 90 && result.sounds.score >= 85);
  assert.deepEqual(result.sounds.issues, [{ word: "funding", expected: "n", heard: "ŋ" }]);
  assert.equal(result.passed, false);
  assert.match(result.tip, /标出的音/);
  assert.equal(attempt(imperfect, sample, { ...reference, duration: 2 }).passed, false);
});

test("漏掉或多读短词，即使整句音素高度相似仍需重试", () => {
  const skip = attempt(text.replace(" new", ""), sample.replace(" n uː", ""));
  assert.ok(skip.sounds.score >= 85);
  assert.equal(skip.passed, false);
  assert.equal(skip.chunk, "announced new funding");
  const repeat = attempt(text.replace(" new", " new new"), sample.replace(" n uː", " n uː n uː"));
  assert.ok(repeat.sounds.score >= 85);
  assert.equal(repeat.passed, false);
  assert.deepEqual(repeat.extra, ["new"]);
});

test("同形词不重复计分，长句中的明确遗漏不能被平均值掩盖", () => {
  const line = "They had had time to go to the park today.";
  const evidence = line
    .replace(".", "")
    .split(" ")
    .map((word, i) => ({ word, credit: i === 1 ? 0 : 1 }));
  const missed = matchWords(line, line, line.replace(" had", ""), null, evidence);
  assert.equal(missed.score, 90);
  assert.equal(missed.incomplete, true);
  assert.deepEqual(missed.recovered, []);
  assert.equal(matchWords(line, line, line + " today", null, evidence).incomplete, true);
});

test("重度冲突且无可靠定位时不猜词、不记低分，不把无关转写改成正确答案", () => {
  for (const result of [
    attempt(imperfect, sample, { ...reference, plan: [] }),
    attempt("when did you get back"),
  ]) {
    assert.equal(result.review, true);
    assert.equal(result.passed, false);
    assert.equal(result.chunk, "");
    assert.deepEqual(result.recovered, []);
    const next = updateHistory({ attempts: 2, last: 75, best: 85 }, result);
    assert.equal(next.last, null);
    assert.equal(next.best, 85);
    assert.equal(next.attempts, 3);
  }
});

test("词典缺词或顺序不符时，不把发音映射到错误的位置", () => {
  const result = attempt(imperfect, sample, { ...reference, plan: reference.plan.slice(1) });
  assert.deepEqual(result.recovered, []);
  assert.equal(result.passed, false);
  const unknown = attempt(imperfect, sample, { ...reference, phones: [] });
  assert.equal(unknown.passed, false);
  assert.equal(unknown.sounds, null);
});

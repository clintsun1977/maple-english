import assert from "node:assert/strict";
import test from "node:test";
import { wordPlan } from "../server/phonetics.js";
import { assess } from "../src/features/shadow/assessment.js";
import { comparePhones } from "../src/features/shadow/phones.js";

const text = "I saw three ships.";
const phones = (line) => line.split(" ").map((phone) => ({ phone, confidence: 0.95 }));
const target = phones("aɪ s ɑː θ ɹ iː ʃ ɪ p s");
const plan = await wordPlan(text, text);
const reference = { valid: true, duration: 1.5, pauses: 0, ending: null, phones: target, plan };

test("字词、时长和停顿完全相同，three 的 /θ/ 读成 /t/ 仍不通过", () => {
  const sample = { text, spoken: text, heard: text, reference };
  const recording = { ...reference, phones: phones("aɪ s ɑː t ɹ iː ʃ ɪ p s") };
  const result = assess({ ...sample, recording });
  assert.equal(result.score, 100);
  assert.ok(result.rhythm.similar);
  assert.equal(result.sounds.score, 90);
  assert.deepEqual(result.sounds.issues, [{ word: "three", expected: "θ", heard: "t" }]);
  assert.equal(result.passed, false);
  assert.ok(assess({ ...sample, recording: reference }).passed);
  assert.equal(assess({ ...sample, recording: { ...reference, phones: null } }).passed, false);
});

test("对齐元音、词首辅音、词中漏音，弱读和闪音不触发关键音警告", () => {
  const vowel = comparePhones(target, phones("aɪ s ɑː θ ɹ iː ʃ iː p s"), plan);
  assert.deepEqual(vowel.issues, [{ word: "ships", expected: "ɪ", heard: "iː" }]);
  const consonant = comparePhones(phones("θ ɪ ŋ k"), phones("s ɪ ŋ k"), [{ word: "think", ipa: "θɪŋk" }]);
  assert.deepEqual(consonant.issues, [{ word: "think", expected: "θ", heard: "s" }]);
  const dropped = comparePhones(target, phones("aɪ s ɑː ɹ iː ʃ ɪ p s"), plan);
  assert.deepEqual(dropped.issues, [{ word: "three", expected: "θ", heard: "" }]);
  assert.ok(comparePhones(phones("k ʌ n ɡ ɛ t"), phones("k ə n ɡ ɛ ɾ")).passed);
});

test("低把握音素不作明确归因，没有录音或音素不足时不打分", () => {
  const ambiguous = structuredClone(target);
  Object.assign(ambiguous[3], { confidence: 0.58, alternative: "s", alternativeConfidence: 0.34 });
  const result = comparePhones(target, ambiguous, plan);
  assert.equal(result.issues.length, 0);
  assert.equal(result.warning.word, "three");
  assert.equal(comparePhones(target, []), null);
  assert.equal(
    comparePhones(
      target,
      target.map((p) => ({ ...p, confidence: 0.3 })),
    ),
    null,
  );
});

test("教材单词定位兼容专名、多字母缩写和数字", async () => {
  const example = "I'm taking the CASI Level 1 course this winter.";
  const words = await wordPlan(example, example.replace("CASI", "Cassie"));
  assert.equal(words[3].word, "CASI");
  assert.match(words[3].ipa, /kæsi/);
  assert.equal(words[5].word, "1");
  const lol = await wordPlan("LOL, really?", "L O L, really?");
  assert.equal(lol[0].word, "LOL");
  assert.equal(lol[1].word, "really");
});

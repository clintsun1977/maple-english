import test from "node:test";
import assert from "node:assert/strict";
import { assess, matchWords } from "../src/features/shadow/assessment.js";
import { comparePhones } from "../src/features/shadow/phones.js";
import { dictionary, plannedWord } from "../src/features/shadow/phone-units.js";
import { reviewWords } from "../src/features/shadow/word-review.js";
import { scoreTarget } from "../web-voice/score-target.js";

const phones = (line) =>
  line.split(" ").map((phone, i) => ({
    phone,
    confidence: 0.97,
    time: 0.15 + 0.08 * i,
  }));
const beginner = plannedWord("beginner", "bɪɡˈɪnɚ");
const rating = {
  text: "beginner",
  sounds_prob: 0.99,
  present_prob: 1,
  stress_prob: 0.99,
  score: 9.8,
  phones: ["b", "ɪ", "g", "ɪ", "n", "ɜ˞"].map((ipa) => ({ ipa, score: 1.99 })),
};

test("从带重音的词典建立评分目标，复合元音只占一个元音核，无效音不强行定位", () => {
  const plan = [beginner, plannedWord("outside", "aʊtsˈaɪd")];
  const target = scoreTarget(plan);
  assert.deepEqual(
    target.words.map((w) => w.syllables.map((s) => s.stress)),
    [
      [0, 1, 0],
      [0, 1],
    ],
  );
  assert.ok(
    target.words.every((w) => w.syllables.every((s) => s.phones.filter((p) => p.nucleus).length === 1)),
  );
  assert.equal(target.words[0].syllables[2].phones.at(-1).ipa, "ɜ˞");
  assert.equal(dictionary(plan).filter((p) => p.nucleus === p.primary && p.primary).length, 2);
  assert.equal(scoreTarget([beginner, { word: "x", ipa: "?" }]), null);
  assert.equal(scoreTarget([]), null);
  assert.equal(plannedWord("US", "jˈuːˈɛs").primary, undefined);
});

test("相同元音的候选记法可合并，不把真实的 /ɛ/ 和 /ɪ/ 差异抹掉", () => {
  const ref = phones("ɹ ɛ dʒ ɪ s t ɚ"),
    user = structuredClone(ref);
  Object.assign(user[1], { phone: "ᵻ", confidence: 0.39, alternative: "ɪ", alternativeConfidence: 0.35 });
  const result = comparePhones(ref, user, [plannedWord("register", "ɹˈɛdʒɪstɚ")]);
  assert.deepEqual(result.issues, [{ word: "register", expected: "ɛ", heard: "ɪ" }]);
  assert.ok(!result.passed);
  assert.equal(user[1].phone, "ᵻ");
  assert.ok(!result.alignment.some((a) => a.nucleus === 1));
  assert.equal(result.alignment.find((a) => a.nucleus === 2).userTime, user[3].time);
});

test("逐词模型须与实测音素互相支持，错位、低基准和弱读漏判不下结论", () => {
  const low = structuredClone(rating);
  low.score = 5;
  low.sounds_prob = 0.1;
  low.phones[1].score = 0.4;
  const check = (credit, demo, user) =>
    reviewWords([{ word: "beginner", credit }], [beginner], [demo], [user], false);
  assert.deepEqual(check(0.5, rating, low).focus, [
    { index: 0, word: "beginner", phones: ["ɪ"], clear: true },
  ]);
  assert.deepEqual(check(1, rating, low).focus, []);
  assert.deepEqual(check(0.5, low, low).focus, []);
  assert.deepEqual(check(0.5, rating, { ...low, omitted: true }).focus, []);
  assert.equal(check(1, rating, { ...rating, text: "something" }), undefined);
});

test("词内重音变化提供模仿建议，不独自决定是否通过", () => {
  const reference = {
    valid: true,
    duration: 1,
    pauses: 0,
    phones: phones("b ɪ g ɪ n ɚ"),
    plan: [beginner],
    ratings: [rating],
  };
  const recording = { ...reference, ratings: [{ ...rating, stress_prob: 0.09 }] };
  const result = assess({ text: "beginner", spoken: "beginner", heard: "beginner", reference, recording });
  assert.ok(result.passed);
  assert.equal(result.rhythm.stress.nucleus, 2);
  assert.equal(result.rhythm.stress.similar, false);
  const same = assess({
    text: "beginner",
    spoken: "beginner",
    heard: "beginner",
    reference,
    recording: reference,
  });
  assert.match(same.rhythm.stress.tip, /beginner.*第 2 个元音/);
  const uncertain = assess({
    text: "beginner",
    spoken: "beginner",
    heard: "beginner",
    reference,
    recording: { ...reference, ratings: [{ ...rating, stress_prob: 0.55 }] },
  });
  assert.equal(uncertain.rhythm.stress, null);
});

test("两个模型支持同一个词时，拆错的转写不算多读，重复、真插词仍然要重试", () => {
  const line = "Can I get a refund";
  const check = (heard, verified) =>
    matchWords(
      line,
      line,
      "can i get a " + heard,
      null,
      line.split(" ").map((word) => ({ word, credit: 1, verified })),
    );
  assert.equal(check("reef und", true).incomplete, false);
  assert.equal(check("reef und", false).incomplete, true);
  assert.equal(check("refund refund", true).incomplete, true);
  assert.equal(check("full refund", true).incomplete, true);
});

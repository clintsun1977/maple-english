import assert from "node:assert/strict";
import test from "node:test";
import { articulationTip } from "../src/features/shadow/articulation.js";
import { assess, coachInput } from "../src/features/shadow/assessment.js";
import { units } from "../src/features/shadow/phone-units.js";
import { comparePhones } from "../src/features/shadow/phones.js";
import { comparisonWords } from "../src/features/shadow/word-compare.js";

const text = "I see two cats.";
const plan = [
  { word: "I", ipa: "aɪ" },
  { word: "see", ipa: "siː" },
  { word: "two", ipa: "tuː" },
  { word: "cats", ipa: "kæts" },
];
const quality = (list) =>
  list.map(({ word, ipa }) => ({
    text: word,
    present_prob: 0.99,
    sounds_prob: 0.98,
    score: 9.9,
    phones: units(ipa).map((ipa) => ({ ipa, score: 1.97 })),
  }));
function phones(ipa) {
  return units(ipa).map((phone, i) => ({ phone, confidence: 0.97, time: 0.2 + i * 0.08 }));
}
const target = plan.map((p) => p.ipa).join("");
const reference = {
  valid: true,
  duration: 1,
  pauses: 0,
  phones: phones(target),
  plan,
  ratings: quality(plan),
  samples: new Float32Array(20000),
};
function check(recording, heard = text, ref = reference) {
  return assess({ text, spoken: text, heard, reference: ref, recording });
}

test("词尾漏 /s/ 即使词均分高也要指出，逐音素、红词索引和录音片段对应同一个词", () => {
  const recording = { ...reference, phones: phones(target.slice(0, -1)), ratings: quality(plan) };
  const cats = recording.ratings.at(-1);
  cats.score = 8.3;
  cats.phones.at(-1).score = 0.98;
  const result = check(recording);
  assert.equal(result.score, 100);
  assert.equal(result.passed, false);
  const { sounds } = result;
  assert.deepEqual(sounds.problemIndices, [3]);
  assert.deepEqual(sounds.issues, [{ word: "cats", expected: "s", heard: "" }]);
  assert.deepEqual(sounds.words[3], {
    index: 3,
    word: "cats",
    phones: [
      { expected: "k", heard: "k", state: "match" },
      { expected: "æ", heard: "æ", state: "match" },
      { expected: "t", heard: "t", state: "match" },
      { expected: "s", heard: "", state: "issue" },
    ],
  });
  assert.ok(comparisonWords({ text, result, recording, reference })[0].pair);
  // 逐词声学评分反而支持 /s/ 时，暂不判为漏音。
  cats.phones.at(-1).score = 1.98;
  assert.deepEqual(check(recording).sounds.problemIndices, []);
});

test("多读清晰尾音会提示收音，过弱的换气或相距较远的杂音不算词尾", () => {
  const recording = { ...reference, phones: phones(target + "ə") };
  const result = check(recording);
  assert.equal(result.passed, false);
  assert.deepEqual(result.sounds.issues, [{ word: "cats", expected: "", heard: "ə" }]);
  assert.equal(result.sounds.words[3].phones.at(-1).state, "issue");
  assert.match(articulationTip("", "ə"), /辅音/);
  const input = coachInput({ text, heard: text, recording, reference, result, history: { attempts: 1 } });
  assert.deepEqual(input.sounds.issues, []);
  recording.phones.at(-1).confidence = 0.41;
  assert.equal(check(recording).passed, true);
  Object.assign(recording.phones.at(-1), { confidence: 0.95, time: 1.7 });
  assert.equal(check(recording).passed, true);
});

test("清晰的词首漏音可定位。过去式仅在末尾实测与逐词模型都提示漏音时标红", () => {
  const think = [{ word: "think", ipa: "θɪŋk" }];
  const loss = comparePhones(phones("θɪŋk"), phones("ɪŋk"), think);
  assert.deepEqual(loss.issues, [{ word: "think", expected: "θ", heard: "" }]);
  const walked = [{ word: "walked", ipa: "wɔːkt" }],
    reference = phones("wɔːkt"),
    user = phones("wɔːk");
  assert.deepEqual(comparePhones(reference, user, walked).issues, []);
  const weak = quality(walked);
  weak[0].phones.at(-1).score = 0.78;
  assert.deepEqual(comparePhones(reference, user, walked, quality(walked), weak).issues, [
    { word: "walked", expected: "t", heard: "" },
  ]);
});

test("短词同音、示范与跟读被相同地误拼都可用完整的声音证据复核", () => {
  const same = { ...reference, transcript: "i tek too cat" };
  const result = check(reference, same.transcript, same);
  assert.equal(result.score, 100);
  assert.equal(result.passed, true);
  assert.equal(check(reference, "here is a bus", same).review, true);
  const short = {
    ...reference,
    plan: [{ word: "right", ipa: "ɹaɪt" }],
    phones: phones("ɹaɪt"),
    ratings: undefined,
  };
  const read = (heard) =>
    assess({ text: "right", spoken: "right", heard, reference: short, recording: short });
  assert.equal(read("rite").passed, true);
  assert.equal(read("rite rite").passed, false);
});

test("两个模型一起确认漏词时，即使转写按照上下文补齐也不能通过", () => {
  const recording = { ...reference, phones: phones("aɪsiːkæts"), ratings: quality(plan) };
  Object.assign(recording.ratings[2], { omitted: true, present_prob: 0.02, score: 0 });
  const result = check(recording);
  assert.equal(result.passed, false);
  assert.equal(result.chunk, "see two cats.");
  assert.equal(result.sounds.words[2].phones[0].state, "uncertain");
});

test("同词多次出现按实际发生位置标示，置信度不足的替换不计为读错", () => {
  const plan = [
    { word: "three", ipa: "θɹiː" },
    { word: "three", ipa: "θɹiː" },
  ];
  const reference = phones("θɹiːθɹiː"),
    user = phones("tɹiːtɹiː");
  user[0].confidence = 0.5;
  const result = comparePhones(reference, user, plan);
  assert.deepEqual(result.problemIndices, [1]);
  assert.equal(result.words[0].phones[0].state, "uncertain");
  assert.equal(result.words[1].phones[0].state, "issue");
});

test("示范和学习者相邻词共用辅音时，剩余音素与两边逐词评分一起复核，任一方无证据就保持未定", () => {
  const line = "I like this song.";
  const plan = [
    { word: "I", ipa: "aɪ" },
    { word: "like", ipa: "laɪk" },
    { word: "this", ipa: "ðɪs" },
    { word: "song", ipa: "sɔŋ" },
  ];
  const shared = phones("aɪlaɪkðɛsɔŋ");
  shared[5].confidence = 0.45;
  const baseline = { ...reference, phones: shared, plan, ratings: quality(plan) };
  const recording = { ...baseline, ratings: quality(plan) };
  function score() {
    return assess({ text: line, spoken: line, heard: "i like tha song", reference: baseline, recording });
  }
  assert.equal(score().passed, true);
  recording.ratings[2].phones[1].score = 0.3;
  assert.equal(score().passed, false);
  recording.ratings = quality(plan);
  recording.ratings[2].text = "those";
  assert.equal(score().passed, false);
});

test("示范中不可靠的替换仅在录音、词典及逐词模型相符时减轻，不能覆盖真实错误", () => {
  const plan = [
    { word: "the", ipa: "ðə" },
    { word: "book", ipa: "bʊk" },
  ];
  const demo = phones("ðəpʊk"),
    user = phones("ðəbʊk");
  demo[2].confidence = 0.6;
  const base = comparePhones(demo, user, plan);
  const score = comparePhones(demo, user, plan, quality(plan), quality(plan));
  assert.equal(base.score, 80);
  assert.equal(score.score, 90);
  assert.equal(score.words[1].phones[0].state, "match");
  const bad = quality(plan);
  bad[1].phones[0].score = 0.3;
  assert.equal(comparePhones(demo, user, plan, quality(plan), bad).score, base.score);
  const different = phones("ðəfʊk");
  assert.equal(comparePhones(demo, different, plan, quality(plan), quality(plan)).score, base.score);
});

test("易混词转写须有同一元音的独立声学证据，示范也听错或仅拼错不标红", () => {
  const plan = [
    { word: "so", ipa: "soʊ" },
    { word: "bad", ipa: "bæd" },
  ];
  const demo = phones("soʊbæd");
  const mine = phones("soʊbæd");
  const baseline = quality(plan),
    recording = quality(plan);
  const transcripts = { heard: "so bed", demo: "so bad" };
  const run = () => comparePhones(demo, mine, plan, baseline, recording, transcripts);
  assert.equal(run().passed, true);
  Object.assign(baseline[1].phones[1], { prob: 0.99 });
  Object.assign(recording[1].phones[1], { prob: 0.32, score: 1.5 });
  assert.equal(run().passed, true);
  Object.assign(mine[3], { alternative: "ɛ", alternativeConfidence: 0.1, confidence: 0.85 });
  const result = run();
  assert.equal(result.passed, false);
  assert.ok(result.score < 100);
  assert.deepEqual(result.issues, [{ word: "bad", expected: "æ", heard: "ɛ" }]);
  transcripts.demo = "so bed";
  assert.equal(run().passed, true);
  transcripts.heard = "some bed";
  assert.equal(run().passed, true);
});

test("词中辅音或句末弱辅音须与转写互证，参考和录音一致时不凭转写扣分", () => {
  const plan = [
    { word: "We", ipa: "wiː" },
    { word: "walked", ipa: "wɔːkt" },
    { word: "home", ipa: "hoʊm" },
  ];
  const demo = phones("wiːwɔːkthoʊm"),
    mine = phones("wiːwɔːkhoʊm");
  const recording = quality(plan);
  recording[1].phones.at(-1).score = 1.78;
  const transcripts = { heard: "we walk home", demo: "we walked home" };
  const run = (audio) => comparePhones(demo, audio, plan, quality(plan), recording, transcripts);
  assert.equal(run(demo).passed, true);
  assert.deepEqual(run(mine).issues, [{ word: "walked", expected: "t", heard: "" }]);
  transcripts.heard = "we went home";
  assert.deepEqual(run(mine).issues, []);
});

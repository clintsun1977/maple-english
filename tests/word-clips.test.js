import test from "node:test";
import assert from "node:assert/strict";
import { wordClips } from "../src/features/shadow/word-clips.js";
import { comparePhones } from "../src/features/shadow/phones.js";

const samples = new Float32Array(32000);
const plan = [
  { word: "I", ipa: "aɪ" },
  { word: "saw", ipa: "sɔː" },
  { word: "three", ipa: "θɹiː" },
  { word: "ships", ipa: "ʃɪps" },
];
function spoken(line, delay = 0) {
  const phones = line
    .split(" ")
    .map((phone, i) => ({ phone, confidence: 0.96, time: delay + 0.02 + 0.1 * i }));
  return { phones, samples };
}
const demo = { ...spoken("aɪ s ɔː θ ɹ iː ʃ ɪ p s"), plan };
const mine = spoken("aɪ s ɔː t ɹ iː ʃ ɪ p s", 0.5);
const comparison = comparePhones(demo.phones, mine.phones, plan);

test("无逐词模型时截出 three 的整个发音，包含替换的 /t/，两段音频分别定位", () => {
  const clips = wordClips(demo, mine, comparison);
  assert.deepEqual(comparison.issueIndices, [2]);
  assert.equal(clips[0].demo[0], 0);
  const pair = clips[2];
  assert.ok(pair.demo[0] > 0.2 && pair.demo[0] < 0.3 && pair.demo[1] > 0.5 && pair.demo[1] < 0.6);
  assert.ok(pair.mine[0] > 0.7 && pair.mine[0] < 0.8 && pair.mine[1] > 1 && pair.mine[1] < 1.1);
  assert.ok(clips[1].mine[1] <= pair.mine[0] && pair.mine[1] <= clips[3].mine[0]);
});

test("网页用逐词起止点并保留两侧余量，明确漏读的词不能播放相邻单词", () => {
  const ratings = plan.map(({ word }, i) => ({
    text: word,
    present_prob: 0.99,
    start: [0, 0.04, 0.28, 0.62][i],
    end: [0.04, 0.24, 0.58, 1.1][i],
  }));
  const ref = { ...demo, ratings };
  const user = { ...mine, ratings: ratings.map((r) => ({ ...r, start: r.start + 0.5, end: r.end + 0.5 })) };
  const clips = wordClips(ref, user, comparison);
  assert.equal(clips[2].demo[0], 0.26);
  assert.equal(clips[2].demo[1], 0.6);
  assert.equal(clips[2].mine[0], 0.76);
  user.ratings[2].omitted = true;
  assert.equal(wordClips(ref, user, comparison)[2], null);
});

test("每个同形词按出现位置绑定，超过三处明显错误仍能定位", () => {
  const repeated = Array(4).fill(plan[2]);
  const ref = { ...spoken("θ ɹ iː θ ɹ iː θ ɹ iː θ ɹ iː"), plan: repeated };
  const user = spoken("t ɹ iː t ɹ iː t ɹ iː t ɹ iː");
  const sounds = comparePhones(ref.phones, user.phones, repeated);
  assert.deepEqual(sounds.issueIndices, [0, 1, 2]);
  assert.deepEqual(sounds.problemIndices, [0, 1, 2, 3]);
  const clips = wordClips(ref, user, sounds);
  assert.ok(clips[3].mine[0] >= clips[2].mine[1]);
  const once = spoken("θ ɹ iː t ɹ iː θ ɹ iː θ ɹ iː");
  assert.deepEqual(comparePhones(ref.phones, once.phones, repeated).issueIndices, [1]);
});

test("漏词、无锚点、越界和超长静音不生成误导性的对照片段", () => {
  const skipped = spoken("aɪ s ɔː ʃ ɪ p s");
  const sounds = comparePhones(demo.phones, skipped.phones, plan);
  assert.equal(wordClips(demo, skipped, sounds)[2], null);
  assert.deepEqual(wordClips(undefined, mine, null), []);
  assert.ok(wordClips(demo, mine, null).every((p) => p === null));
  assert.ok(
    wordClips(demo, { ...mine, samples: new Float32Array(100) }, comparison).every((p) => p === null),
  );
  const long = structuredClone(comparison);
  long.wordTimes[2].mine = [0.75, 1.5];
  long.wordTimes[3].mine = [1.6, 1.8];
  const user = { ...mine, contour: { gaps: [{ start: 0.81, end: 1.41, duration: 0.6 }] } };
  assert.equal(wordClips(demo, user, long)[2], null);
});

test("清辅音前仍有前一词的元音尾音时，收紧起点但保留清辅音", () => {
  const ref = { ...demo, samples: samples.slice(), phones: demo.phones.map((p) => ({ ...p })) };
  ref.phones[3].time = 0.38;
  const sounds = comparePhones(ref.phones, mine.phones, plan);
  const start = () => wordClips(ref, mine, sounds)[2].demo[0];
  assert.equal(start(), 0.3);
  ref.samples.fill(0.2, 0.3 * 16000, 0.33 * 16000);
  ref.samples.fill(0.02, 0.33 * 16000, 0.38 * 16000);
  assert.ok(start() >= 0.325 && start() <= 0.335);
});

import assert from "node:assert/strict";
import test from "node:test";
import { assess } from "../src/features/shadow/assessment.js";
import { analyzeSpeech, compareProsody } from "../src/features/shadow/prosody.js";

// 用可复现的 16 kHz 波形控制各元音的基频、强度和持续时间。
// 时间戳按原始音频计算，可让两条录音的开头静音、语速和声线各不相同。
function read(parts, delay = 0) {
  const samples = Array(delay * 16000).fill(0);
  const times = [];
  for (const [hz, volume, seconds = 0.18, gap = 0.06] of parts) {
    times.push(samples.length / 16000 + seconds / 2);
    for (let i = 0; i < seconds * 16000; i++) samples.push(volume * Math.sin((2 * Math.PI * hz * i) / 16000));
    samples.push(...Array(gap * 16000).fill(0));
  }
  return { ...analyzeSpeech(Float32Array.from(samples)), times };
}

function compare(reference, recording, text = "funding", words = ["funding", "funding"]) {
  const alignment = words.map((word, i) => ({
    index: words.indexOf(word),
    word,
    phone: i === 0 ? "ʌ" : "ɪ",
    primary: 1,
    nucleus: i - words.indexOf(word) + 1,
    nuclei: words.filter((w) => w === word).length,
    refTime: reference.times[i],
    userTime: recording.times[i],
  }));
  return compareProsody(reference, recording, alignment, text);
}

const reference = read([
  [240, 0.24],
  [190, 0.1],
]);
const reversed = read(
  [
    [100, 0.04],
    [130, 0.08],
  ],
  0.42,
);

test("在时长和停顿相同的录音中定位词内重音差异，建议不改变通过结果", () => {
  const rhythm = compare(reference, reversed);
  assert.equal(rhythm.pace, 1);
  assert.equal(rhythm.similar, true);
  assert.equal(rhythm.stress.similar, false);
  assert.equal(rhythm.stress.chunk, "funding");
  assert.equal(rhythm.stress.nucleus, 1);
  assert.match(rhythm.stress.tip, /第 2 个元音.*第 1 个元音.*ʌ/);
  assert.equal(rhythm.phrasing, null);
});

test("同一个词重复出现相同元音，通过词典主重音与两段实测音频定位到第二个元音", () => {
  const text = "begin";
  const phones = ({ times: [first, last] }) =>
    ["b", "ɪ", "ɡ", "ɪ", "n"].map((phone, i) => ({
      phone,
      confidence: 0.95,
      time: [first - 0.06, first, first + 0.12, last, last + 0.06][i],
    }));
  const sample = {
    text,
    spoken: text,
    heard: text,
    reference: { ...reversed, phones: phones(reversed), plan: [{ word: text, ipa: "bɪɡɪn", primary: 2 }] },
    recording: { ...reference, phones: phones(reference) },
  };
  const result = assess(sample);
  assert.equal(result.rhythm.stress.nucleus, 2);
  assert.equal(result.rhythm.stress.similar, false);
  assert.equal(result.passed, true);
  sample.recording.phones[3].confidence = 0.1;
  assert.equal(assess(sample).rhythm.stress, null);
});

test("声线和整体音量不同，保留相对重音；音高平稳时也能结合持续时间比较", () => {
  const same = read(
    [
      [130, 0.08],
      [100, 0.04],
    ],
    0.44,
  );
  assert.equal(compare(reference, same).stress.similar, true);
  const length = read([
    [135, 0.04, 0.12],
    [135, 0.08, 0.24],
  ]);
  assert.equal(compare(reference, length).stress.similar, false);
});

test("指出相邻词之间的轻重差异；缺音、极速短音或单靠音量变化不作判断", () => {
  const result = compare(reference, reversed, "Come in.", ["Come", "in"]);
  assert.equal(result.stress.similar, false);
  assert.equal(result.stress.chunk, "Come in");
  assert.equal(result.stress.word, "Come");
  assert.equal(compare(reference, reversed, "Come, in.", ["Come", "in"]).stress, null);
  assert.equal(
    compare(
      reference,
      read([
        [120, 0.1],
        [120, 0.3],
      ]),
    ).stress,
    null,
  );
  assert.equal(
    compare(
      reference,
      read([
        [120, 0.1],
        [160, 0.3, 0.04],
      ]),
    ).stress,
    null,
  );
  assert.equal(compare(reference, read([[120, 0.1]])).stress, null);
  assert.equal(compareProsody(reference, reversed).stress, null);
});

test("长停顿数相同但位置偏移时，反馈具体词界；首尾等待不算停顿", () => {
  const text = "Stop, then go.";
  const words = ["Stop", "then", "go"];
  const line = (first, second) =>
    read(
      [
        [130, 0.1, 0.18, first],
        [130, 0.1, 0.18, second],
        [130, 0.1],
      ],
      0.68,
    );
  const demo = line(0.52, 0.04);
  const user = line(0.04, 0.52);
  const shifted = compare(demo, user, text, words);
  assert.equal(shifted.pace, 1);
  assert.equal(demo.pauses, user.pauses);
  assert.equal(shifted.phrasing.similar, false);
  assert.equal(shifted.phrasing.chunk, "then go");
  assert.match(shifted.phrasing.tip, /then.*go.*0\.5 秒/);
  assert.equal(compare(demo, demo, text, words).phrasing.similar, true);
  const missing = compare(demo, line(0.06, 0.04), text, words);
  assert.equal(missing.phrasing.similar, false);
  assert.equal(missing.phrasing.chunk, "Stop, then");
});

test("同一词内、可选标点、短静音或文本不对齐时，不误报断句位置", () => {
  const gap = read([
    [160, 0.1, 0.18, 0.42],
    [160, 0.1],
  ]);
  const short = read([
    [160, 0.1, 0.18, 0.16],
    [160, 0.1],
  ]);
  assert.equal(compare(reference, gap).phrasing, null);
  assert.equal(compare(reference, gap, "Come, in.", ["Come", "in"]).phrasing, null);
  assert.equal(compare(reference, gap, "Come to me.", ["Come", "me"]).phrasing, null);
  assert.equal(compare(reference, short, "Come in.", ["Come", "in"]).phrasing, null);
});

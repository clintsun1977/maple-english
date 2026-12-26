import test from "node:test";
import assert from "node:assert/strict";
import { restoreOffsets } from "../src/features/shadow/audio.js";
import { comparisonAudio } from "../src/features/shadow/compare-audio.js";
import { comparisonWords } from "../src/features/shadow/word-compare.js";

test("网页还原录音开头的等待时间，音素和逐词边界使用同一原始时间轴", () => {
  const heard = {
    phones: [{ time: 0.25 }],
    ratings: [
      { start: 0, end: 0.5, phones: [{ start: 0.125, end: 0.25 }] },
      { start: null, end: null, omitted: true },
    ],
  };
  const adjusted = restoreOffsets(heard, 1.5);
  assert.equal(adjusted.phones[0].time, 1.75);
  assert.deepEqual(adjusted.ratings[0], { start: 1.5, end: 2, phones: [{ start: 1.625, end: 1.75 }] });
  assert.equal(adjusted.ratings[1].start, null);
});

test("原句按字符位置标记两种可靠差异，重复词、缩写、标点不影响定位", () => {
  const text = "Don’t re-read ‘three’…  three, please!";
  const plan = ["Don’t", "re-read", "three", "three", "please"].map((word) => ({ word }));
  const audio = {
    samples: new Float32Array(32000),
    ratings: plan.map(({ word }, i) => ({ text: word, start: 0.25 * i, end: 0.25 * i + 0.2 })),
  };
  const sounds = {
    problemIndices: [3],
    warning: { index: 2 },
    review: {
      focus: [
        { index: 0, clear: false },
        { index: 1, clear: true },
        { index: 3, clear: true },
      ],
    },
  };
  const data = { text, recording: audio, reference: { ...audio, plan }, result: { sounds } };
  const words = comparisonWords(data);
  assert.deepEqual(
    words.map(({ index, word, from }) => [index, word, from]),
    [
      [1, "re-read", text.indexOf("re-read")],
      [3, "three", text.lastIndexOf("three")],
    ],
  );
  assert.ok(words.every(({ pair }) => pair));
  assert.deepEqual(comparisonWords({ ...data, text: "three" }), []);
  assert.deepEqual(comparisonWords({ ...data, result: { sounds, review: true } }), []);
});

test("单次播放的是原录音、360 毫秒空白、示范，音量处理不改原采样和两段时长", async () => {
  const mine = new Float32Array(16000).fill(-0.25, 4000, 8000);
  const demo = new Float32Array(16000).fill(0.1, 8000);
  const pair = { mine: [0.25, 0.5], demo: [0.5, 1] };
  const { blob, demoStart } = comparisonAudio(mine, demo, pair);
  assert.equal(blob.type, "audio/wav");
  assert.equal(demoStart, 0.61);
  const bytes = await blob.arrayBuffer();
  const view = new DataView(bytes);
  assert.equal(view.getUint32(24, true), 16000);
  assert.equal(view.getUint32(40, true), bytes.byteLength - 44);
  const pcm = new Int16Array(bytes, 44);
  assert.equal(pcm.length, 4000 + 5760 + 8000);
  assert.ok(pcm[2000] < 0 && pcm.at(-2000) > 0);
  assert.ok(pcm.slice(4000, 9760).every((v) => v === 0));
  assert.equal(pcm[0], 0);
  assert.equal(pcm.at(-1), 0);
  assert.equal(mine[4000], -0.25);
  assert.equal(comparisonAudio(mine, demo, { ...pair, mine: [-1, 0.25] }), undefined);
  assert.equal(comparisonAudio(mine, demo, { ...pair, demo: [0, 0.25] }), undefined);
});

import assert from "node:assert/strict";
import test from "node:test";
import { analyzeSpeech, compareProsody } from "../src/features/shadow/prosody.js";
import { renderRhythm } from "../src/features/shadow/rhythm-view.js";
import { pitchPlot } from "../src/features/shadow/pitch-plot.js";
import { pitchPanel } from "../src/features/shadow/pitch-view.js";
const pitchPath = (contour) => pitchPlot({ recording: { contour } })?.mine?.d || "";

// 每个元音有独立的起音、响度、基频和时长，前后留白不参与计算。
function phrase(parts, delay = 0.2) {
  const samples = Array(Math.round(16000 * delay)).fill(0);
  const times = [];
  for (const [hz, volume, seconds, gap = 0.08] of parts) {
    times.push(samples.length / 16000 + seconds / 2);
    for (let i = 0; i < 16000 * seconds; i++) samples.push(volume * Math.sin((2 * Math.PI * hz * i) / 16000));
    samples.push(...Array(Math.round(16000 * gap)).fill(0));
  }
  return { ...analyzeSpeech(Float32Array.from(samples)), times };
}
function align(demo, mine, words) {
  return words.map((word, i) => ({
    index: words.indexOf(word),
    word,
    refTime: demo.times[i],
    userTime: mine.times[i],
    primary: 1,
    nucleus: i + 1 - words.indexOf(word),
    nuclei: words.filter((w) => w === word).length,
    phone: ["ʌ", "ɚ", "ə"][i],
  }));
}

const text = "government";
const plan = [{ word: text, ipa: "ɡʌvɚnmənt", primary: 1 }];
const repeat = Array(3).fill(text);
const reference = {
  ...phrase([
    [238, 0.28, 0.24],
    [194, 0.09, 0.12],
    [198, 0.09, 0.1],
  ]),
  plan,
};
const shifted = phrase([
  [120, 0.07, 0.12],
  [151, 0.17, 0.22],
  [119, 0.06, 0.12],
]);

test("government 的三个元音跨声线、响度、语速比较；次重音不一定是主重音", () => {
  const slower = phrase(
    [
      [133, 0.1, 0.38],
      [107, 0.04, 0.2],
      [106, 0.04, 0.2],
    ],
    0.8,
  );
  const same = compareProsody(reference, slower, align(reference, slower, repeat), text);
  assert.ok(same.pace > 1.35);
  assert.ok(same.similar);
  assert.equal(same.stress.spokenNucleus, 1);
  assert.deepEqual(same.practice.stress, { total: 1, issues: 0 });
  const ambiguous = phrase([
    [118, 0.04, 0.1],
    [140, 0.22, 0.2],
    [140, 0.23, 0.2],
  ]);
  assert.equal(compareProsody(reference, ambiguous, align(reference, ambiguous, repeat), text).stress, null);
});

test("重音换到第二个音节时，单词按钮及对照行指向本次录音的词序，模型冲突时不写趋势", () => {
  const anchors = align(reference, shifted, repeat);
  const rhythm = compareProsody(reference, shifted, anchors, text);
  assert.equal(rhythm.stress.spokenNucleus, 2);
  assert.deepEqual(rhythm.practice.stress, { total: 1, issues: 1 });
  assert.ok(rhythm.similar);
  const output = renderRhythm({ text, result: { rhythm }, reference, recording: shifted });
  assert.match(output, /data-rhythm-index="0"/);
  assert.match(output, /<b>GOV<\/b>[\s\S]*<b>ERN<\/b>/);
  assert.match(output, /data-phrase="government"/);
  const data = { reference, recording: shifted, result: { rhythm } };
  assert.match(pitchPanel(data, pitchPlot(data)), /<svg[^>]*role="img"/);
  const review = { examples: [{ word: text, index: 0, nucleus: 1 }] };
  const conflict = compareProsody(reference, shifted, anchors, text, review);
  assert.equal(conflict.stress, null);
  assert.deepEqual(conflict.practice.stress, { total: 0, issues: 0 });
});

function comparePauses(text, gaps) {
  const read = (a, b) =>
    phrase([
      [110, 0.07, 0.2, a],
      [145, 0.2, 0.2, b],
      [129, 0.1, 0.2],
    ]);
  const demo = read(0.06, 0.04),
    mine = read(...gaps);
  const alignment = align(demo, mine, text.match(/[a-z]+/gi));
  return compareProsody(demo, mine, alignment, text);
}
test("短暂换气、逗号、从句边界不拦截，非意群处明显卡顿才需要再练", () => {
  assert.ok(comparePauses("Show me how.", [0.58, 0.04]).similar);
  assert.ok(comparePauses("Go, then stop.", [1.3, 0.04]).similar);
  assert.ok(comparePauses("Stop before turning.", [1.3, 0.04]).similar);
  const phrase = comparePauses("Show me how.", [0.7, 1.24]);
  assert.equal(phrase.similar, false);
  assert.equal(phrase.phrasing.chunk, "me how");
  assert.deepEqual(phrase.practice.phrasing, { total: 2, issues: 2 });
  assert.equal(comparePauses("Show me how.", [0.7, 0.7]).similar, false);
  assert.equal(comparePauses("Show me how.", [0.06, 1.24]).similar, false);
});

test("对照句保留标点、词序与每处实测停顿，特殊字符转义，待复测不画误导性曲线", () => {
  const text = "Show me how.";
  const rhythm = comparePauses(text, [0.68, 0.04]);
  const output = renderRhythm({ text, result: { rhythm } });
  assert.match(output, /│0\.7 秒/);
  assert.match(output, /<b>me<\/b>/);
  const unsafe = renderRhythm({ text: "Show <b> how.", result: { rhythm } });
  assert.match(unsafe, /&lt;/);
  assert.match(unsafe, /&gt;/);
  assert.equal(renderRhythm({ text, result: { rhythm, review: true } }), "");
});

test("音高曲线按个人音域与口语时长归一，清音、无声和跳频处留空", () => {
  const hz = [100, 104, 105, 109, null, 111, 109, 105, 100];
  const path = pitchPath({ hz });
  assert.equal(path, pitchPath({ hz: [null, ...hz.map((h) => h && h * 2), null], start: 1, end: hz.length }));
  assert.equal(path.match(/M/g).length, 2);
  assert.doesNotMatch(path, /Infinity|NaN/);
  assert.equal(pitchPath({ hz: [100, 100, NaN, NaN, null] }), "");
  assert.equal(pitchPath({ hz: [100, 100, 100, 100, 200, 200, 200, 200] }).match(/M/g).length, 2);
});

test("两个人速度不同，标记和播放头用相同单词的同一元音定位，重复词不串位", () => {
  const contour = { hz: Array.from({ length: 51 }, (_, i) => 120 + i), perSecond: 50 };
  const data = {
    reference: { contour, plan: [{ word: "go" }, { word: "go" }] },
    recording: { contour },
    result: {
      sounds: {
        score: 92,
        alignment: [
          { index: 0, word: "go", refTime: 0.15, userTime: 0.1 },
          { index: 0, word: "go", refTime: 0.3, userTime: 0.2, nucleus: 1, primary: 1 },
          { index: 1, word: "go", refTime: 0.72, userTime: 0.82, nucleus: 1 },
        ],
      },
    },
  };
  const plot = pitchPlot(data);
  assert.equal(plot.anchors.length, 2);
  assert.equal(plot.demo.position(0.3), plot.mine.position(0.2));
  assert.equal(plot.demo.position(0.72), plot.mine.position(0.82));
  assert.equal(plot.demo.position(-1), 0);
  assert.equal(plot.mine.position(2), 1);
  assert.equal(plot.mine.position(0.2), 0.25);
  assert.match(plot.demo.d, /Q/);
  assert.match(pitchPanel(data, plot), /按单词对齐/);
  data.result.review = true;
  assert.deepEqual(pitchPlot(data).anchors, []);
  const raw = pitchPanel(data, pitchPlot(data));
  assert.match(raw, /按朗读进度/);
  assert.doesNotMatch(raw, /details|按单词对齐/);
});

test("没有足够音高时不造线，单边有数据时明确提示", () => {
  assert.equal(pitchPlot({}), undefined);
  const data = { reference, recording: { contour: { hz: Array(10).fill(null) } } };
  const plot = pitchPlot(data);
  const output = pitchPanel(data, plot);
  assert.equal(output.match(/<path/g).length, 1);
  assert.match(output, /我的录音未测到稳定音高/);
  assert.doesNotMatch(output, /data-track="mine"/);
});

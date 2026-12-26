import { readingCues } from "../src/features/shadow/reading-cues.js";
import assert from "node:assert/strict";
import test from "node:test";
import { pitchPlot } from "../src/features/shadow/pitch-plot.js";
import { pitchPanel } from "../src/features/shadow/pitch-view.js";
import { placeLabels } from "../src/features/shadow/pitch-labels.js";
import { compareProsody } from "../src/features/shadow/prosody.js";

// 每一列对应一个元音。示范、跟读有不同基频、留白和语速。
function setup(demo, mine, words = ["Go", "go", "now"]) {
  const audio = (notes, hz, lead, size) => {
    const contour = { hz: Array(lead).fill(null), energy: Array(lead).fill(0), perSecond: 50, gaps: [] };
    const ratings = [];
    for (const [i, [first, last, power = 1]] of notes.entries()) {
      const start = contour.hz.length / 50;
      for (let k = 0; k < size; k++) {
        const tone = first + ((last - first) * k) / (size - 1);
        contour.hz.push(hz * 2 ** (tone / 12));
        contour.energy.push(power);
      }
      ratings.push({ text: words[i], present_prob: 1, start, end: contour.hz.length / 50 });
      contour.hz.push(null, null);
      contour.energy.push(0, 0);
    }
    return { contour, ratings };
  };
  const reference = audio(demo, 213, 3, 14),
    recording = audio(mine, 110, 24, 18);
  reference.plan = words.map((word) => ({ word, primary: 1 }));
  const mid = (rating) => (rating.end + rating.start) / 2;
  const alignment = words.map((word, index) => ({
    index,
    word,
    primary: 1,
    nucleus: 1,
    nuclei: 1,
    refTime: mid(reference.ratings[index]),
    userTime: mid(recording.ratings[index]),
  }));
  const text = words.join(" ") + ".";
  const rhythm = compareProsody(reference, recording, alignment, text);
  return { text, reference, recording, result: { sounds: { score: 97, alignment }, rhythm } };
}
const up = [-3, 3],
  down = [3, -3],
  even = [0, 0];
const issues = (data) => pitchPlot(data).words.filter((w) => w.difference);
test("相同的升降走势跨音域、速度与前导静音不标红", () => {
  const shape = [up, down, even];
  const data = setup(shape, shape);
  assert.deepEqual(issues(data), []);
  assert.deepEqual(
    pitchPlot(data).words.map((w) => w.tone),
    ["rise", "fall", undefined],
  );
  assert.doesNotMatch(pitchPanel(data, pitchPlot(data)), /data-pitch-region/);
});
test("重复的词只标出反向或明显读平的那一次，区间跟随该词的实测时间", () => {
  for (const mistake of [up, even]) {
    const data = setup([up, down, even], [up, mistake, even], ["go", "go", "now"]);
    const plot = pitchPlot(data);
    const [word] = issues(data);
    assert.equal(issues(data).length, 1);
    assert.equal(word.index, 1);
    assert.equal(word.tone, "fall");
    assert.equal(word.difference, mistake === up ? "rise" : "level");
    const { start, end } = data.recording.ratings[1];
    assert.deepEqual(word.highlight, [plot.mine.position(start), plot.mine.position(end)]);
    const html = pitchPanel(data, plot);
    assert.match(html, /data-pitch-region="1"/);
    assert.match(html, /再练[\s\S]*go.*降调/);
    assert.doesNotMatch(html, /data-pitch-region="[02]"/);
  }
});
test("弱证据、漏词、待复测、掉帧和八度跳变不标错，不能借前一个词尾音", () => {
  const bad = [
    (d) => (d.result.review = true),
    (d) => (d.result.sounds.score = 52),
    (d) => (d.result.sounds.evidence = [{}, {}, { focus: true }]),
    (d) => d.result.sounds.alignment.pop(),
    (d) => (d.recording.ratings[2].omitted = true),
    (d) => (d.recording.ratings[2].present_prob = 0.45),
    (d) => d.recording.contour.hz.fill(null, -20, -2),
    (d) => d.recording.contour.hz.fill(220, -20, -2),
  ];
  for (const corrupt of bad) {
    const data = setup([even, even, up], [even, even, down]);
    corrupt(data);
    assert.deepEqual(issues(data), [], String(corrupt));
  }
  const data = setup([even, even, up], [even, even, down]);
  data.reference.ending = "rise";
  data.recording.ending = "fall";
  data.recording.contour.hz.fill(null, -20, -2);
  assert.deepEqual(issues(data), []);
});
test("示范保留清晰的重读词，跟读平淡时也提示；相邻词音高反向时高亮", () => {
  const data = setup(
    [
      [0, 0],
      [5, 5, 4],
      [0, 0],
    ],
    [even, even, even],
    ["the", "big", "one"],
  );
  const plot = pitchPlot(data);
  assert.equal(plot.words[1].stress, true);
  assert.match(pitchPanel(data, plot), /重读<\/strong><b lang="en">big/);
  assert.equal(plot.words[1].tone, "rise");
  assert.equal(plot.words[1].difference, "level");
  assert.equal(plot.words[2].tone, "fall");
  data.text = "the, big one.";
  assert.equal(pitchPlot(data).words[1].tone, undefined);
});
test("词内重音不当与句中强调分开显示，同一词的左右比较不重复提示", () => {
  const data = setup([even, even, even], [even, even, even], ["new", "funding", "today"]);
  data.result.rhythm.lexical = [{ index: 1, word: "funding", nucleus: 1, similar: false }];
  data.result.rhythm.prominence = [{ index: 1 }, { index: 1 }];
  const html = pitchPanel(data, pitchPlot(data));
  assert.match(html, /词内重音.*funding.*重读第 1 个元音/);
  assert.doesNotMatch(html, /funding<\/b>、<b lang="en">funding/);
  assert.deepEqual(issues(data), []);
});
test("持续的相对音高差异给出抬高或压低建议，少量起伏不标红", () => {
  const data = setup([even, [3, 3], even], [even, [-3, -3], even]);
  data.text = "Go, go, now.";
  assert.equal(issues(data)[0].difference, "low");
  assert.match(pitchPanel(data, pitchPlot(data)), /抬高一点/);
  const small = setup([even, [1, 1], even], [even, [-1, -1], even]);
  assert.deepEqual(issues(small), []);
});
test("单行标注，宽屏同一行保留全部实词，窄屏和相邻短词不能挤掉差异词", () => {
  const marks = [0, 2, 9, 1, 7, 2, 6].map((priority, index) => ({
    index,
    priority,
    x: (index + 0.5) / 7,
    size: priority < 2 ? 44 : 80,
  }));
  const wide = placeLabels(marks, 680, true);
  assert.equal(wide.positions.size, 7);
  const phone = placeLabels(marks, 258, false);
  assert.equal(phone.width, 258);
  assert.ok(phone.positions.has(2) && phone.positions.has(4));
  const dense = placeLabels(marks, 270, true);
  for (const m of marks.filter((m) => m.priority >= 2)) assert.ok(dense.positions.has(m.index));
  for (const { positions, width } of [wide, phone, dense]) {
    let end = 0;
    for (const m of marks) {
      if (!positions.has(m.index)) continue;
      const left = positions.get(m.index);
      assert.ok(left >= end);
      end = left + m.size;
      assert.ok(end <= width);
    }
  }
});

test("进入跟读就有预读标注，区分是非、特殊疑问与陈述，单词不强加句调", () => {
  assert.equal(readingCues("Can you show me a few turns?").at(-1).tone, "rise");
  assert.equal(readingCues("What do you check first?").at(-1).tone, "fall");
  const cues = readingCues("Don't re-read the last line.");
  assert.deepEqual(
    cues.map((w) => w.word),
    ["Don't", "re-read", "the", "last", "line"],
  );
  assert.equal(cues.at(-1).tone, "fall");
  assert.ok(cues.some((w) => w.stress));
  assert.equal(readingCues("yes?")[0].tone, undefined);
});
test("实测示范不依赖学习者发音，能在录音完成前覆盖预读建议", () => {
  const { reference } = setup([even, [-3, 3, 4], down], [even, even, even], ["Can", "we", "go"]);
  reference.plan = reference.plan.map((p) => ({ ...p, ipa: "i" }));
  reference.phones = reference.ratings.map((w) => ({
    phone: "i",
    time: (w.start + w.end) / 2,
    confidence: 1,
  }));
  const cues = readingCues("Can we go?", reference);
  assert.equal(cues[1].tone, "rise");
  assert.equal(cues[2].tone, "fall");
});

test("sliding 中间短暂丢失基频时，两个元音方向相反仍可标出，只有一个可靠元音时不猜", () => {
  const data = setup([even, down, even], [even, up, even], ["Try", "sliding", "now"]);
  const {
    reference: r,
    recording: m,
    result: { sounds: s },
  } = data;
  const a = s.alignment[1];
  const at = (audio, offset) => audio.ratings[1].start + offset / 50;
  Object.assign(a, { refTime: at(r, 3), userTime: at(m, 4), nuclei: 2 });
  s.alignment.splice(2, 0, { ...a, refTime: at(r, 11), userTime: at(m, 14), nucleus: 2 });
  const start = Math.round(at(m, 0) * 50);
  m.contour.hz.fill(null, start + 5, start + 10);
  const [item] = issues(data);
  assert.equal(item.word, "sliding");
  assert.equal(item.difference, "rise");
  assert.equal(item.tone, "fall");
  m.contour.hz.fill(null, start + 10, start + 18);
  assert.deepEqual(issues(data), []);
});

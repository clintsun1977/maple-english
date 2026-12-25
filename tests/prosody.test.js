import test from "node:test";
import assert from "node:assert/strict";
import { analyzeSpeech, compareProsody } from "../src/features/shadow/prosody.js";

const silence = (seconds) => new Float32Array(seconds * 16000);
const join = (...parts) => Float32Array.from(parts.flatMap((part) => [...part]));

function tone(seconds, from, to = from, volume = 0.1) {
  let phase = 0;
  const length = seconds * 16000;
  return Float32Array.from({ length }, (_, i) => {
    phase += (2 * Math.PI * (from + ((to - from) * i) / length)) / 16000;
    return Math.sin(phase) * volume;
  });
}

function noise(seconds, volume) {
  let seed = 123;
  return Float32Array.from({ length: seconds * 16000 }, () => {
    seed = (seed * 16807) % 2147483647;
    return volume * (seed / 2147483647 - 0.5);
  });
}

test("剔除前后静音和碰麦声，保留句间时长并只计半秒以上的长停顿", () => {
  const word = tone(0.4, 150);
  const phrase = join(word, silence(0.2), word, silence(0.5), word, silence(1), word);
  const clip = join(silence(1.4), phrase, silence(1.4));
  clip[10] = 0.99;
  clip[clip.length - 1] = 0.99;
  const result = analyzeSpeech(clip);
  assert.ok(result.valid);
  assert.equal(result.duration, 3.3);
  assert.equal(result.pauses, 2);
  const delayed = analyzeSpeech(join(silence(9), word, silence(9)));
  assert.equal(delayed.duration, 0.4);
});

test("无声、噪声、极弱和异常波形不能获得有效节奏结果", () => {
  const invalid = [
    silence(0),
    silence(1),
    silence(1).fill(0.5),
    noise(2, 0.3),
    tone(1, 160, 180, 0.002),
    tone(0.06, 200),
    silence(1).fill(NaN),
  ];
  for (const clip of invalid) {
    const result = analyzeSpeech(clip);
    assert.equal(result.valid, false);
    assert.equal(result.ending, null);
    assert.equal(compareProsody(result, result).similar, false);
  }
});

test("不同音域以相对变化判断升降，短促或不可信的尾声不建议音调", () => {
  assert.equal(analyzeSpeech(tone(0.5, 110, 170)).ending, "rise");
  assert.equal(analyzeSpeech(tone(0.5, 290, 200)).ending, "fall");
  assert.equal(analyzeSpeech(tone(0.5, 210)).ending, "level");
  assert.equal(analyzeSpeech(join(tone(0.6, 120), silence(0.2), tone(0.1, 120))).ending, null);
});

test("通过取决于时长比例及额外停顿，不惩罚音色或句末音调差异", () => {
  const reference = analyzeSpeech(tone(1, 180, 290));
  const attempt = analyzeSpeech(tone(1, 120, 90));
  const result = compareProsody(reference, attempt);
  assert.equal(result.similar, true);
  assert.equal(result.pace, 1);
  assert.match(result.tip, /上扬/);
  assert.equal(compareProsody(reference, { ...attempt, ending: null }).similar, true);
  assert.equal(compareProsody(reference, { ...attempt, pauses: 1 }).similar, false);
  assert.equal(compareProsody(reference, { ...attempt, duration: 0.7 }).similar, false);
  assert.equal(compareProsody(reference, { ...attempt, duration: 1.4 }).similar, false);
  assert.equal(compareProsody(null, attempt).similar, false);
});

import assert from "node:assert/strict";
import test from "node:test";
import { partnerVoice, voices } from "../src/speech/voices.js";
import { shapeQuestion } from "../src/speech/intonation.js";
import { pitch } from "../src/speech/pitch.js";

test("自动搭配同一口音的不同性别，手动可混用口音，且不可与本人选成同一声音", () => {
  for (const { id } of voices) {
    const other = partnerVoice(id);
    assert.equal(other[0], id[0]);
    assert.notEqual(other[1], id[1]);
    assert.equal(partnerVoice(id, id), other);
  }
  assert.equal(partnerVoice("af_bella"), "am_michael");
  assert.equal(partnerVoice("af_bella", "bm_george"), "bm_george");
  assert.equal(partnerVoice("af_bella", "no-longer-offered"), "am_michael");
  assert.equal(partnerVoice("custom", null, [{ id: "custom" }]), "custom");
});

const rate = 24000;
function vowel(hz) {
  let phase = 0;
  const x = new Float32Array(rate);
  for (let i = rate * 0.08; i < rate * 0.88; i++) {
    phase += (2 * Math.PI * (typeof hz === "function" ? hz(i / rate) : hz)) / rate;
    x[i] = 0.16 * Math.sin(phase) + 0.09 * Math.sin(phase * 2);
  }
  return x;
}

test("问句升降真实改变音高，保留时长、中段波形和静音", () => {
  for (const hz of [110, 190]) {
    const x = vowel(hz);
    const original = x.slice();
    const up = shapeQuestion(x, "rise", "Is that right?");
    const down = shapeQuestion(x, "fall", "What do you see?");
    const at = (samples, t) => pitch(samples, Math.round(rate * t), 3);
    assert.ok(at(up, 0.811) > hz * 1.13);
    assert.ok(at(down, 0.696) > at(down, 0.811) * 1.06);
    assert.ok(at(down, 0.18) > hz * 1.035);
    for (const out of [up, down]) {
      assert.equal(out.length, x.length);
      assert.deepEqual(out.subarray(10000, 13000), original.subarray(10000, 13000));
      assert.deepEqual(out.subarray(21600), original.subarray(21600));
      assert.ok(out.every((v) => Number.isFinite(v) && Math.abs(v) < 0.26));
    }
    assert.deepEqual(x, original);
  }
});

test("陈述句、无可靠音高、过短的尾音和已有充分升调时沿用原声", () => {
  const silent = new Float32Array(rate);
  const short = vowel(180).slice(0, 2300);
  const statement = vowel(140);
  const rising = vowel((t) => 110 + Math.max(0, t - 0.6) * 450);
  assert.equal(shapeQuestion(silent, "rise"), silent);
  assert.equal(shapeQuestion(short, "fall"), short);
  assert.equal(shapeQuestion(statement, null), statement);
  assert.equal(shapeQuestion(rising, "rise"), rising);
});

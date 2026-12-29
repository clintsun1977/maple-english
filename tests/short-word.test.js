import test from "node:test";
import assert from "node:assert/strict";
import { analyzeSpeech } from "../src/features/shadow/prosody.js";
import { assess } from "../src/features/shadow/assessment.js";

const short = { shortUtterance: true };

function tone(ms, padded = true) {
  const samples = new Float32Array(padded ? 16000 * 6 : ms * 16);
  const start = padded ? 8000 : 0;
  for (let i = 0; i < ms * 16; i++) samples[start + i] = 0.2 * Math.sin((2 * Math.PI * 180 * i) / 16000);
  return samples;
}

test("短词跟读保留短元音，录音前后等待和示范裁剪不影响判断", () => {
  for (const ms of [120, 160, 180]) {
    for (const padded of [true, false]) {
      const clip = tone(ms, padded);
      assert.equal(analyzeSpeech(clip).valid, false);
      assert.equal(analyzeSpeech(clip, short).duration, ms / 1000);
    }
  }
  for (const ms of [0, 60, 80]) assert.equal(analyzeSpeech(tone(ms), short).valid, false);
  const tap = tone(0);
  tap[16000] = 1;
  assert.equal(analyzeSpeech(tap, short).valid, false);
});

test("单音素需要单词模式、两边与词典一致的清晰元音和词句证据", () => {
  const token = { phone: "aɪ", confidence: 0.96, time: 0.56 };
  const audio = { ...analyzeSpeech(tone(140), short), phones: [token] };
  const reference = { ...audio, transcript: "i", plan: [{ word: "I", ipa: "aɪ" }] };
  const input = { ...short, text: "I", spoken: "I", heard: "i", recording: audio, reference };
  assert.equal(assess(input).passed, true);
  for (const change of [
    { shortUtterance: false },
    { heard: "book" },
    { reference: { ...reference, plan: [] } },
    { reference: { ...reference, plan: [{ word: "I", ipa: "eɪ" }] } },
    { reference: { ...reference, plan: [{ word: "I", ipa: "aɪt" }] } },
    { reference: { ...reference, phones: [{ ...token, confidence: 0.6 }] } },
    { recording: { ...audio, phones: [{ ...token, confidence: 0.6 }] } },
    { recording: { ...audio, phones: [{ ...token, phone: "eɪ" }] } },
    { recording: { ...audio, phones: [token, token] } },
  ])
    assert.equal(assess({ ...input, ...change }).passed, false);
});

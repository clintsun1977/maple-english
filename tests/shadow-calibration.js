// npm run setup:all 后执行 node tests/shadow-calibration.js。
// 只用本机合成音频，观察不同错误对词句和音素两个分数的影响，不访问麦克风。
import assert from "node:assert/strict";
import { samples16k } from "./voice-sample.js";
import { transcribe } from "../server/asr.js";
import { localVoice } from "../server/local-voice.js";
import { wordPlan } from "../server/phonetics.js";
import { recognizePhones } from "../server/phones.js";
import { assess } from "../src/features/shadow/assessment.js";
import { encodePCM } from "../src/features/shadow/audio.js";
import { analyzeSpeech } from "../src/features/shadow/prosody.js";

const text = "The federal government announced new funding for housing.";
const signal = new AbortController().signal;

async function simulate(synth, sentence, voice) {
  const audio = await synth.request({ text: sentence, voice, signal });
  const samples = samples16k(Buffer.from(await audio.arrayBuffer()));
  const metrics = analyzeSpeech(samples);
  assert.ok(metrics.valid);
  // 模拟网页将 PCM16LE 传给本机识别服务的量化步骤。
  const pcm = new DataView(encodePCM(samples));
  const input = Float32Array.from(samples, (_, i) => pcm.getInt16(2 * i, true) / 32768);
  const transcript = await transcribe(input, signal);
  const phones = await recognizePhones(input, signal);
  assert.ok(phones.length, "未收到音素");
  return { ...metrics, transcript, phones };
}

function report(label, recording, reference, heard = recording.transcript) {
  const result = assess({ text, spoken: text, heard, reference, recording });
  console.log(
    label,
    "词句",
    result.score,
    "音素",
    result.sounds?.score,
    result.passed ? "通过" : "未通过",
    "时长",
    recording.duration,
    "转写",
    heard,
  );
  console.log("  ", recording.phones.map((p) => p.phone).join(" "));
  if (result.sounds?.issues.length) console.log("  ", result.sounds.issues);
  return result;
}

async function main() {
  const synth = localVoice();
  const reference = await simulate(synth, text, "af_bella");
  reference.plan = await wordPlan(text, text);
  assert.ok(reference.plan.length);
  console.log(text, reference.plan.map(({ word, ipa }) => word + "/" + ipa + "/").join(" "));
  report("原始示范", reference, reference);
  const voice = "am_fenrir";
  const full = await simulate(synth, text, voice);
  const clean = report("不同音色完整读", full, reference);
  const noisy = report("同一段音频，模拟转写偏差", full, reference, "the feteral government nos newfump");
  assert.ok(clean.passed && noisy.passed);
  assert.equal(noisy.sounds.score, clean.sounds.score);
  assert.ok(noisy.recovered.includes("federal"));
  assert.equal(noisy.chunk, "");
  for (const [label, sentence] of [
    ["漏末两个词", text.replace(" for housing", "")],
    ["漏 funding", text.replace(" funding", "")],
    // 漏读或重复短词时整句音素分可能依然很高。
    ["漏 new", text.replace(" new", "")],
    ["多一个 new", text.replace(" new", " new new")],
    ["funding 换成 plans", text.replace("funding", "plans")],
    ["无关句", "When did you get back?"],
  ]) {
    const result = report(label, await simulate(synth, sentence, voice), reference);
    assert.equal(result.passed, false, label);
    assert.ok(result.score < noisy.score, label);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

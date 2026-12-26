// node tests/word-sound-calibration.js 需已安装本地模型。仅用合成测试音频，不能据此估计真人准确率。
import assert from "node:assert/strict";
import { lessons } from "../src/content/pronunciation.js";
import { transcribe } from "../server/asr.js";
import { localVoice } from "../server/local-voice.js";
import { wordPlan } from "../server/phonetics.js";
import { recognizePhones } from "../server/phones.js";
import { scoreWords } from "../server/score-words.js";
import { assess } from "../src/features/shadow/assessment.js";
import { encodePCM } from "../src/features/shadow/audio.js";
import { analyzeSpeech } from "../src/features/shadow/prosody.js";
import { comparisonWords } from "../src/features/shadow/word-compare.js";
import { samples16k } from "./voice-sample.js";

const text = "I see two cats.";
const plan = await wordPlan(text, text);
const signal = new AbortController().signal;
const voiceEngine = localVoice();

async function analyze(sentence, voice, plan) {
  const audio = await voiceEngine.request({ text: sentence, voice, signal });
  const pcm = encodePCM(samples16k(Buffer.from(await audio.arrayBuffer())));
  const samples = Float32Array.from(new Int16Array(pcm), (x) => x / 32768);
  // 只给逐词复核传入目标词典。转写和音素识别独立运行，不能提前获得答案。
  const transcript = await transcribe(samples, signal);
  const phones = await recognizePhones(samples, signal);
  const ratings = await scoreWords(samples.slice(), plan, signal);
  assert.equal(ratings?.length, plan.length);
  return { ...analyzeSpeech(samples), samples, transcript, phones, ratings, plan };
}

const reference = await analyze(text, "af_bella", plan);
for (const voice of ["af_bella", "am_fenrir", "af_heart"]) {
  for (const sentence of [text, "I see two cat."]) {
    const recording = await analyze(sentence, voice, plan);
    const result = assess({ text, spoken: text, heard: recording.transcript, reference, recording });
    const flagged = comparisonWords({ text, result, recording, reference });
    console.log(
      voice,
      sentence,
      "转写",
      recording.transcript,
      "词句",
      result.score,
      "音素",
      result.sounds?.score,
      "问题词",
      flagged.map((item) => item.word),
    );
    assert.equal(result.passed, sentence === text);
    if (sentence === text) assert.equal(flagged.length, 0);
    else {
      assert.deepEqual(result.sounds.issues, [{ word: "cats", expected: "s", heard: "" }]);
      assert.ok(flagged.length === 1 && flagged[0].index === 3 && flagged[0].pair);
    }
  }
}

// --all 时逐句合成整套专项，检查正确跟读，并报告只换掉一个易混词时的检出情况。
// 第二音色可通过命令行更换，便于在未经调校的声音上复测。仅输出汇总，不落盘录音。
if (process.argv[2] === "--all") {
  const voice = process.argv[3] || "am_fenrir";
  let positives = 0,
    accepted = 0,
    negatives = 0,
    located = 0;
  for (const lesson of lessons) {
    for (const [i, { word, line }] of lesson.items.entries()) {
      const dictionary = await wordPlan(line, line);
      const reference = await analyze(line, "af_bella", dictionary);
      const score = (recording) =>
        assess({ text: line, spoken: line, heard: recording.transcript, reference, recording });
      for (const audio of [reference, await analyze(line, voice, dictionary)]) {
        positives++;
        if (score(audio).passed) accepted++;
        else console.log("正确音轨需复核", line, audio === reference ? "af_bella" : voice);
      }
      if (lesson.kind !== "易混音" && !["plural", "past"].includes(lesson.id)) continue;
      const wrong = line.replace(new RegExp("\\b" + word + "\\b", "i"), lesson.items[1 - i].word);
      assert.notEqual(line, wrong);
      const index = dictionary.findIndex((token) => token.word.toLowerCase() === word);
      assert.ok(index >= 0);
      const result = score(await analyze(wrong, voice, dictionary));
      negatives++;
      if (!result.passed && result.sounds?.problemIndices.includes(index)) located++;
      else console.log("未定位", word, wrong);
    }
  }
  console.log(voice, "正确示范通过", accepted, "/", positives, "换词定位", located, "/", negatives);
}

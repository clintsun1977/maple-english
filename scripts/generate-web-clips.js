// 维护网页和电脑版共用的课程示范音频（macOS）。先运行 npm run setup:voice。
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { localVoice } from "../server/local-voice.js";
import { revision } from "../server/model-files.js";
import { forKokoro } from "../server/pronunciation.js";
import { wordLines } from "../server/word-lines.js";
import { ipaByKey, partIpa } from "../src/content/senses/sounds.js";
import { sensesFor } from "../src/content/senses/index.js";
import { DICTATION, SCENARIOS, VOCAB_TOPICS } from "../src/content/index.js";
import {
  ALL_WORDS,
  computeBase,
  examCards,
  IDIOM_LIST,
  pronunciation,
  VOCAB_SPLIT,
} from "../src/features/vocabulary/catalog.js";
import { sample, clipKey, voices, partnerVoice } from "../src/speech/voices.js";
import { isExam } from "../src/content/topics.js";
import { trimSilence } from "../src/speech/trim.js";

function trimWav(wav) {
  if (
    wav.readUInt16LE(20) !== 3 ||
    wav.readUInt16LE(22) !== 1 ||
    wav.readUInt16LE(34) !== 32 ||
    wav.toString("ascii", 36, 40) !== "data"
  ) {
    throw new Error("预期 Kokoro 单声道浮点 WAV 音频");
  }
  const samples = new Float32Array(wav.buffer, wav.byteOffset + 44, (wav.length - 44) / 4);
  const trimmed = trimSilence(samples, wav.readUInt32LE(24));
  const data = Buffer.from(trimmed.buffer, trimmed.byteOffset, trimmed.byteLength);
  wav.writeUInt32LE(36 + data.length, 4);
  wav.writeUInt32LE(data.length, 40);
  return Buffer.concat([wav.subarray(0, 44), data]);
}

const texts = new Set([sample]);
function addCards(cards, target = texts) {
  for (const card of cards) {
    const word = pronunciation(card);
    target.add(word);
    // 以 speak() 接收的实际文本为索引，保留词库的缩写读法。
    if (card.ex) target.add(card.ex.replace(card.w, word));
  }
}
for (const focus of ["balanced", "life", "news"]) addCards(computeBase(focus).slice(0, 15));
for (const tag of Object.keys(VOCAB_TOPICS)) {
  const cards = VOCAB_SPLIT.groups[tag];
  addCards(tag === "chat" || tag === "slang" ? cards : cards.slice(0, 5));
}
// 考试练习会连续播放整句，即使设备还在准备模型也能跟上。
for (const tag of ["firearms", "casi"]) {
  addCards(VOCAB_SPLIT.groups[tag].filter((word) => word.section));
  for (const scene of SCENARIOS.filter((scene) => scene.cat === tag)) {
    for (const line of scene.lines) texts.add(line.en);
  }
}
addCards(IDIOM_LIST.slice(0, 5));
for (const level of [1, 2, 3]) {
  for (const line of DICTATION.filter((d) => d.lv === level).slice(0, 5)) texts.add(line.en);
}
for (const line of SCENARIOS[0].lines) texts.add(line.en);
const previews = new Set([sample]);
addCards([computeBase("balanced")[0], examCards("firearms")[0], examCards("casi")[0]], previews);
// 默认配音覆盖完整考场对话和生活场景开头两句。按角色选声，允许同一人接着说。
const primary = voices[0].id;
const partner = partnerVoice(primary);
const targets = new Map(voices.map(({ id }) => [id, id === primary ? texts : new Set(previews)]));
for (const scene of SCENARIOS) {
  const lines = isExam(scene.cat) || scene === SCENARIOS[0] ? scene.lines : scene.lines.slice(0, 2);
  for (const line of lines) targets.get(line.who === "them" ? partner : primary).add(line.en);
}

const root = resolve(import.meta.dirname, "..");
// 同音同音色只生成一次。默认声线覆盖全部变音词，常用对照词额外覆盖所有声线。
const variants = new Map();
for (const card of ALL_WORDS) {
  if (!partIpa(card)) continue;
  const preview = ["present", "record", "live"].includes(card.w);
  for (const { pos, ex } of sensesFor(card)) {
    const ipa = partIpa(card, pos);
    if (!variants.has(ipa)) variants.set(ipa, { wordIpa: ipa });
    for (const [voice, lines] of targets) {
      if (voice === primary || preview) lines.add(variants.get(ipa));
    }
    if (preview) texts.add(ex);
  }
}
for (const line of wordLines.keys()) texts.add(line);
const temp = resolve(root, ".packaging/web-clips");
const output = resolve(root, "server/recordings");
mkdirSync(temp, { recursive: true });
mkdirSync(output, { recursive: true });
const tts = localVoice();
const signal = new AbortController().signal;
const clips = {};
for (const [voice, sentences] of targets) {
  for (const text of sentences) {
    const correction = wordLines.get(text);
    const source = typeof text === "string" ? forKokoro(text) : text;
    const key = JSON.stringify(
      correction
        ? [revision, voice, source, ipaByKey(correction.key, correction.pos), correction.suffix]
        : [revision, voice, source],
    );
    const filename = createHash("sha256").update(key).digest("hex").slice(0, 16) + ".m4a";
    clips[clipKey(voice, text)] = filename;
    const path = resolve(output, filename);
    if (existsSync(path) && !process.argv.includes("--force")) continue;
    const input = typeof text === "string" ? { text } : text;
    const response = await tts.request({ ...input, voice, signal });
    const wav = resolve(temp, "clip.wav");
    const aac = resolve(temp, filename);
    writeFileSync(wav, trimWav(Buffer.from(await response.arrayBuffer())));
    execFileSync("afconvert", ["-f", "m4af", "-d", "aac", "-b", "64000", wav, aac]);
    renameSync(aac, path);
  }
}
writeFileSync(resolve(root, "server/recordings.json"), JSON.stringify(clips, null, 2) + "\n");
console.log(`已准备 ${texts.size} 条 Bella 示范，其他音色 ${Object.keys(clips).length - texts.size} 条。`);

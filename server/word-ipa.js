import { voices } from "../src/speech/voices.js";
import { forKokoro } from "./pronunciation.js";
import { generateSyllable } from "./syllable.js";
import { ipaByKey } from "../src/content/senses/sounds.js";
import { wordLines } from "./word-lines.js";

// 词卡把重音放在音节前，Kokoro 的英语前端把它放在元音核前。
// 先识别双元音，避免把 /oʊ/、/ɔɪ/ 等拆开或给其中一半加长音。
const nucleus = /eɪ|aɪ|ɔɪ|oʊ|aʊ|[iuɑɔɜɝ]ː?|[ɪɛæəʌʊɚ]/gu;
const consonants = /^[bdfɡhjklmnpɹstvwzθðŋʃʒɾ]{0,6}$/u;

function wordPhones(ipa) {
  if (typeof ipa !== "string" || ipa.length > 64) return;
  const word = ipa.replaceAll("g", "ɡ").replaceAll("r", "ɹ");
  const vowels = [...word.matchAll(nucleus)];
  if (!vowels.length || vowels.length > 12) return;
  let cursor = 0;
  let primary = 0;
  let phones = "";
  for (const { 0: vowel, index } of vowels) {
    const before = word.slice(cursor, index);
    const stress = before.match(/[ˈˌ]/u)?.[0] || (vowels.length === 1 ? "ˈ" : "");
    const onset = before.replace(stress, "");
    if (!consonants.test(onset)) return;
    if (stress === "ˈ") primary++;
    const long = /^[uɑɔɜɝ]$/u.test(vowel) || (stress && vowel === "i");
    phones += onset + stress + vowel.replace("ɝ", "ɜ") + (long ? "ː" : "");
    cursor = index + vowel.length;
  }
  const end = word.slice(cursor);
  if (primary !== 1 || !consonants.test(end)) return;
  // 模型没有 ɝ，重读卷舌元音用 ɜː。弱读的 ɚ 和下一音节的起始 ɹ 需区分。
  return (phones + end)
    .replaceAll("ɜːɹ", "ɜː")
    .replaceAll("ɔːɹ", "oːɹ")
    .replace(/əɹ(?![ˈˌaeiouɑɔɜɚɪɛæəʌʊ])/gu, "ɚ");
}

export function validWordIpa(ipa) {
  return Boolean(wordPhones(ipa));
}

export async function generateWordIpa(model, ipa, voice) {
  const phones = wordPhones(ipa);
  if (!phones) throw new TypeError("请提供有效的整词音标。");
  if (!voices.some((v) => v.id === voice)) throw new TypeError("请选择有效音色。");
  // 整词只推理一次，保留自然的音节连接、弱读和重音。
  const { input_ids } = model.tokenizer(phones);
  return model.generate_from_ids(input_ids, { voice, speed: 1 });
}

// 桌面端和网页端共用同一套分发逻辑。词性点读跳过按拼写自动猜读音的步骤。
export async function generateSpeech(model, { text, syllable, wordIpa, voice }) {
  if ([text, syllable, wordIpa].filter((value) => value !== undefined).length !== 1)
    throw new TypeError("请选择一种朗读方式。");
  if (wordIpa !== undefined) return generateWordIpa(model, wordIpa, voice);
  if (syllable !== undefined) return generateSyllable(model, syllable, voice);
  const line = wordLines.get(text);
  if (!line) return model.generate(forKokoro(text), { voice });

  // 复用现有权重，给本次请求单独的分词函数。只改目标词，整句仍然一次合成。
  const target = wordPhones(ipaByKey(line.key, line.pos)) + line.suffix;
  const source = voice.startsWith("b") ? line.gb : line.us;
  const KokoroTTS = model.constructor;
  const reader = new KokoroTTS(model.model, (phones, options) =>
    model.tokenizer(phones.replace(source, target), options),
  );
  return reader.generate(forKokoro(text), { voice });
}

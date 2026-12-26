import { forKokoro } from "../../../server/pronunciation.js";
import { plannedWord } from "./phone-units.js";

const words = (text) => text.match(/[\p{Script=Latin}0-9]+(?:['’.-][\p{Script=Latin}0-9]+)*/gu) || [];

// eSpeak 提供单词位置和词典主重音。最终对比的两条音素序列都来自音频。
export async function wordPlan(text, spoken, british = false) {
  const { phonemize } = await import("phonemizer");
  const language = british ? "en-gb" : "en-us";
  const original = words(text);
  if (!original.length || original.length > 120) return [];
  const line = forKokoro(spoken);
  const ipa = (await phonemize(line, language)).join(" ").trim().split(/\s+/);
  if (ipa.length === original.length) return original.map((word, i) => plannedWord(word, ipa[i]));

  // 数字、缩写或连字符让整句分词错位时，分别查询每个词的读音。
  const parts = words(line);
  let from = 0,
    suffix = 0;
  while (from < original.length && original[from] === parts[from]) from++;
  while (suffix < original.length - from && original.at(-1 - suffix) === parts.at(-1 - suffix)) suffix++;
  const result = [];
  for (const [i, word] of original.entries()) {
    const actual =
      i === from && from + suffix + 1 === original.length
        ? parts.slice(from, parts.length - suffix).join(" ")
        : word;
    const value = (await phonemize(actual || word, language)).join("");
    result.push(plannedWord(word, value));
  }
  return result;
}

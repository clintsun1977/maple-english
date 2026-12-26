import { lessons } from "../../content/pronunciation.js";
import { units, wordSpans } from "./phone-units.js";
import { key } from "./phone-alignment.js";

// 直接从专项词对生成双向对照。ship 可同时与 sheep、sip、chip 对比。
const alternatives = new Map();
for (const { kind, items } of lessons) {
  if (kind !== "易混音") continue;
  for (const [i, { word, ipa }] of items.entries()) {
    const other = items[1 - i];
    const a = units(ipa),
      b = units(other.ipa);
    const differences = a.flatMap((phone, j) => (key(phone) === key(b[j]) ? [] : [j]));
    if (a.length !== b.length || differences.length !== 1) continue;
    const pos = differences[0];
    const choices = alternatives.get(word) || [];
    choices.push({ word: other.word, pos, from: a[pos], to: b[pos] });
    alternatives.set(word, choices);
  }
}

// 转写器从不接收目标文本。只在整句上下文一致、恰好有一个词换成易混词时，
// 才用这条独立线索复核模棱两可的音。示范也被听成同一个词时跳过。
export function contrastInContext(plan, heard, demo) {
  if (!heard || !demo || plan.length < 2) return;
  const compact = (s) =>
    wordSpans(s.toLowerCase())
      .map(([word]) => word)
      .join("");
  const line = compact(heard);
  if (line === compact(demo)) return;
  const words = plan.map(({ word }) => word.toLowerCase());
  if (line === words.join("")) return;
  for (const [index, word] of words.entries()) {
    const choices = [...(alternatives.get(word) || [])];
    if (/^[a-z]{2,}ed$/.test(word)) choices.push({ word: word.slice(0, -2), ending: "past" });
    if (/^[a-z]{2,}$/.test(word)) choices.push({ word: word + "s", ending: "plural" });
    for (const choice of choices) {
      if (line === words.slice(0, index).join("") + choice.word + words.slice(index + 1).join(""))
        return { index, ...choice };
    }
  }
}

// 转写不能单独判错。还要有实测音素支持，或逐词模型在相同位置发现明显差异。
// 对竞争音较弱的情况，要求两项证据同时出现。
export function confirmedContrast(choice, label, pos, ref, user, demoRating, rating) {
  if (choice?.index !== label.index || choice.pos !== pos || !user || key(label.phone) !== key(choice.from))
    return false;
  const a = demoRating?.phones?.[pos],
    b = rating?.phones?.[pos];
  const candidate = key(choice.to);
  const clearDemo =
    ref.confidence >= 0.55 || (key(a?.ipa) === key(label.phone) && a.prob >= 0.95 && a.score >= 1.9);
  if (!clearDemo) return false;
  if (key(user.phone) === candidate && user.confidence >= 0.6) return true;
  if (key(user.alternative) !== candidate || !(user.alternativeConfidence >= 0.05)) return false;
  if (
    a?.ipa !== b?.ipa ||
    key(a?.ipa) !== key(label.phone) ||
    !(a?.prob >= 0.9 && a.score >= 1.8) ||
    !(rating?.present_prob >= 0.8 && demoRating?.present_prob >= 0.8)
  )
    return false;
  return (
    (b.prob < 0.5 && b.score < 1.8) || (user.alternativeConfidence >= 0.18 && b.prob < 0.85 && b.score < 1.9)
  );
}

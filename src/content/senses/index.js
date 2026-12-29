import { vocabKey } from "../topics.js";
import { partCode, parts } from "../pos/index.js";
import first from "./core-ak.js";
import last from "./core-lz.js";
import general from "./general.js";
import topics from "./topics.js";

// 键 | 补充词性 | 中文 | 英文例句 | 译文 | 原例句对应的中文（原卡混有多种词性时填写）。
// 保留原卡首句和记录键，补充例句不生成新的复习卡。
const entries = new Map();
for (const data of [first, last, general, topics]) {
  for (const row of data.trim().split("\n")) {
    if (!row) continue;
    const [key, pos, zh, ex, exZh, primaryZh] = row.split("|");
    if (!entries.has(key)) entries.set(key, { more: [] });
    const entry = entries.get(key);
    if (primaryZh) entry.primaryZh = primaryZh;
    entry.more.push({ pos, zh, ex, exZh });
  }
}

// 导入旧备份时，生词可能未选择词性或未填写第二种用法。
function customSenses(card) {
  if (!partCode(card) || !Array.isArray(card.senses)) return [];
  const seen = new Set([card.pos]);
  return card.senses.filter((item) => {
    if (!item || typeof item.pos !== "string" || !Object.hasOwn(parts, item.pos) || seen.has(item.pos))
      return false;
    if (typeof item.zh !== "string" || !item.zh.trim()) return false;
    // 补充词典中的第二种词性可能只有释义，不能为了复习给它套上第一种用法的例句。
    if (typeof item.ex !== "string" || (!card.fromDictionary && !item.ex.trim())) return false;
    seen.add(item.pos);
    return true;
  });
}

export function otherSenses(card) {
  if (card.idiom) return [];
  if (card.tag === "mine") return customSenses(card);
  return entries.get(vocabKey(card))?.more || [];
}

export function primaryMeaning(card) {
  if (card.idiom || card.tag === "mine") return card.zh;
  return entries.get(vocabKey(card))?.primaryZh || card.zh;
}

export function sensesFor(card, extra = {}) {
  const primary = {
    pos: partCode(card),
    zh: primaryMeaning(card),
    ex: card.ex,
    exZh: card.tag === "mine" ? card.exZh : extra.exZh,
  };
  return [primary, ...otherSenses(card)];
}

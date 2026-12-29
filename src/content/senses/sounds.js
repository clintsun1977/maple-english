import { vocabKey } from "../topics.js";
import { partCode } from "../pos/index.js";
import first from "./sounds-am.js";
import last from "./sounds-nz.js";

// 只为实际有读音区别的词指定音标。按词库键区分普通词和专题里的同形词。
const variants = new Map();
for (const table of [first, last]) {
  for (const row of table.trim().split("\n")) {
    if (!row) continue;
    const [key, ...entries] = row.split("|");
    variants.set(key, new Map(entries.map((entry) => entry.split("="))));
  }
}

export const ipaByKey = (key, pos) => variants.get(key)?.get(pos);

export function partIpa(card, pos = partCode(card)) {
  if (card.idiom || card.tag === "mine") return;
  return ipaByKey(vocabKey(card), pos);
}

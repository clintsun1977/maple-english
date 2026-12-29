import { vocabKey } from "../topics.js";
import { partCode } from "../pos/index.js";
import first from "./sounds-am.js";
import last from "./sounds-nz.js";

// 只为实际有读音区别的词指定音标。按词库键区分普通词和专题里的同形词。
const variants = new Map();
// 查词时和存入个人生词后都按相同的词性朗读。音标只来自内置表。
const personal = `
mine:address|n=ˈædrɛs|v=əˈdrɛs
mine:house|n=haʊs|v=haʊz
mine:use|n=juːs|v=juːz
`;
for (const table of [first, last, personal]) {
  for (const row of table.trim().split("\n")) {
    if (!row) continue;
    const [key, ...entries] = row.split("|");
    variants.set(key, new Map(entries.map((entry) => entry.split("="))));
  }
}

export const ipaByKey = (key, pos) => variants.get(key)?.get(pos);

export function partIpa(card, pos = partCode(card)) {
  if (card.idiom) return;
  if (card.tag === "mine") {
    const key = card.w.toLowerCase();
    return ipaByKey("mine:" + key, pos) || (card.fromDictionary ? ipaByKey(key, pos) : undefined);
  }
  return ipaByKey(vocabKey(card), pos);
}

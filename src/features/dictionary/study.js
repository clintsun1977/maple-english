import { parts } from "../../content/pos/index.js";

// 原词典混用 vt.、vi.、v. 等标记。同一词性合并展示，避免产生重复的朗读或跟读记录。
const codes = new Map(
  Object.entries({
    vt: "v",
    vi: "v",
    vbl: "v",
    a: "adj",
    ad: "adv",
    pl: "n",
    art: "det",
    int: "interj",
    abbr: "abbr",
  }),
);

export function dictionarySenses(zh) {
  const groups = new Map();
  let pos;
  for (let line of zh.split("；")) {
    const marker = line.match(/^([a-z]+)\.\s+/i);
    if (marker) {
      const code = marker[1].toLowerCase();
      const part = codes.get(code) || code;
      if (Object.hasOwn(parts, part)) {
        pos = part;
        line = line.slice(marker[0].length);
      }
    }
    if (!line.trim()) continue;
    if (!groups.has(pos)) groups.set(pos, new Set());
    groups.get(pos).add(line.trim());
  }
  const senses = Array.from(groups, ([pos, values]) => ({ pos, zh: [...values].join("；"), ex: "" }));
  if (senses.length > 1 && !senses[0].pos) {
    const other = senses.shift();
    senses[0].zh += "；" + other.zh;
  }
  return senses;
}

let examples;
async function loadExamples() {
  const { default: data } = await import("../../content/dictionary/usage.js");
  const records = new Map();
  for (const row of data.split("\n")) {
    const [word, ex, exZh, source] = row.split("\t");
    records.set(word, { ex, exZh, source });
  }
  return records;
}

// 没有语料的词也能练整句。明确标注为练习句，不拿固定句型解释某个词义。
export function practiceLine(word) {
  return { ex: "How do you pronounce " + word + "?", exZh: "“" + word + "”怎么读？", practiceLine: true };
}

export async function usageFor(word) {
  try {
    examples ??= loadExamples();
    return (await examples).get(word.toLowerCase()) || practiceLine(word);
  } catch {
    examples = undefined;
    return null;
  }
}

export function studyCard(item, senses) {
  if (item.card) {
    // 旧收藏没有独立的词性字段。只增强查阅视图，保留个人原文。
    if (senses !== item.senses) return { ...item.card, pos: senses[0].pos, fromDictionary: true };
    return { ...item.card };
  }
  const [first, ...more] = senses;
  return { w: item.word, tag: "mine", fromDictionary: true, ...first, senses: more };
}

export function lookupSenses(item) {
  if (!item.senses) return dictionarySenses(item.zh);
  if (item.card?.tag === "mine" && !item.card.ex && !item.card.pos && item.zh) {
    const parsed = dictionarySenses(item.zh);
    if (parsed[0]?.pos) return parsed;
  }
  return item.senses;
}

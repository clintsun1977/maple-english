import { vocabKey } from "../topics.js";
import groups from "./groups.js";
import contexts from "./contexts.js";
import dictionary from "./dictionary.js";
import foundation from "./foundation.js";
import phrasal from "./phrasal.js";
import verbs from "./verbs.js";
import chat from "./chat.js";
import slang from "./slang.js";
import life from "./life.js";

let index;
const key = (w) => w.trim().toLowerCase().replaceAll("’", "'").replace(/\s+/g, " ");
const empty = () => ({ synonyms: [], antonyms: [] });

function buildIndex() {
  const entries = new Map();
  function add(w, type, word, zh) {
    const id = key(w);
    if (id === key(word)) return;
    if (!entries.has(id)) entries.set(id, empty());
    const row = entries.get(id);
    if ([...row.synonyms, ...row.antonyms].some((item) => key(item.word) === key(word))) return;
    row[type].push({ word, zh });
  }
  for (const line of groups.trim().split("\n")) {
    const sides = line.split("|").map((part) => {
      const cut = part.lastIndexOf(" ");
      return { words: part.slice(0, cut).split(","), zh: part.slice(cut + 1) };
    });
    for (const side of sides) {
      for (const w of side.words) {
        for (const target of sides) {
          for (const word of target.words)
            add(w, target === side ? "synonyms" : "antonyms", word, target.zh);
        }
      }
    }
  }
  // 例句义项比一般词典优先，按主题区分同形词，不把普通释义套到习语或缩写上。
  const sources = [
    [verbs, false],
    [dictionary, false],
    [life, true],
    [foundation, true],
    [phrasal, true],
    [chat, true],
    [slang, true],
    [contexts, true],
  ];
  for (const [rows, replace] of sources) {
    for (const line of rows.trim().split("\n")) {
      if (!line) continue;
      const [w, same, opposite] = line.split("|");
      if (replace) entries.delete(key(w));
      for (const [type, values] of [["synonyms", same], ["antonyms", opposite]]) {
        if (!values) continue;
        for (const pair of values.split(";")) {
          const cut = pair.lastIndexOf(" ");
          add(w, type, pair.slice(0, cut), pair.slice(cut + 1));
        }
      }
    }
  }
  return entries;
}

export async function relationsFor(card) {
  if (typeof card?.w !== "string" || !card.w.trim() || card.idiom) return empty();
  index ??= buildIndex();
  const row = index.get(vocabKey({ w: key(card.w), tag: card.tag }));
  if (!row) return empty();
  return { synonyms: row.synonyms.slice(0, 4), antonyms: row.antonyms.slice(0, 4) };
}

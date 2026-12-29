import { vocabKey } from "../topics.js";
import general from "./general.js";
import core from "./core.js";
import expressions from "./expressions.js";

// 按本卡的释义和例句标注。同形的专题词与普通词沿用各自的学习记录键。
export const parts = {
  n: ["n.", "名词"],
  v: ["v.", "动词"],
  adj: ["adj.", "形容词"],
  adv: ["adv.", "副词"],
  pron: ["pron.", "代词"],
  prep: ["prep.", "介词"],
  conj: ["conj.", "连词"],
  det: ["det.", "限定词"],
  num: ["num.", "数词"],
  interj: ["interj.", "感叹词"],
  modal: ["modal", "情态动词"],
  aux: ["aux.", "助动词"],
  abbr: ["abbr.", "缩写"],
  np: ["NP", "名词短语"],
  vp: ["VP", "动词短语"],
  adjp: ["AdjP", "形容词短语"],
  advp: ["AdvP", "副词短语"],
  prepP: ["PP", "介词短语"],
  phrase: ["phr.", "短语"],
  expr: ["expr.", "常用表达"],
};

const byKey = new Map();
function register(groups, tag) {
  for (const [part, words] of Object.entries(groups)) {
    for (const w of words) byKey.set(vocabKey({ w, tag }), part);
  }
}
register(general);
register(core);
for (const [tag, groups] of Object.entries(expressions)) register(groups, tag);

export function partCode(card) {
  if (card.idiom) return;
  const code = card.tag === "mine" ? card.pos : byKey.get(vocabKey(card));
  return typeof code === "string" && Object.hasOwn(parts, code) ? code : undefined;
}

export function partOfSpeech(card) {
  return parts[partCode(card)];
}

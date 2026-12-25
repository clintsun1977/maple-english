// 专题中有与通用词同形的不同词义（如 PAL / pal），释义和学习进度都按专题隔离。
export const VOCAB_TOPICS = {
  firearms: "加拿大枪牌 · PAL", casi: "单板滑雪 · CASI", slang: "网络流行语", chat: "网络缩写",
};
export function vocabKey({ w, tag }) {
  return (Object.hasOwn(VOCAB_TOPICS, tag) ? tag + ":" : "") + w.toLowerCase();
}

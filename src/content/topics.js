// 专题中有与通用词同形的不同词义（如 PAL / pal），释义和学习进度都按专题隔离。
export const VOCAB_TOPICS = {
  firearms: "加拿大枪牌 · PAL", casi: "单板滑雪 · CASI", slang: "网络流行语", chat: "网络缩写",
};
export const EXAMS = {
  firearms: {
    title: "枪牌考场英语",
    sections: {
      instructions: "考官口令",
      identify: "部件辨认",
      safety: "安全判断",
      situations: "保管与运输",
      clarify: "确认与复述",
      briefing: "考前说明",
      comparison: "看图比较",
      hazards: "风险辨识",
      reasoning: "解释依据",
    },
  },
  casi: {
    title: "CASI 单板考核",
    sections: {
      demo: "示范指令",
      riding: "转弯细节",
      teaching: "初学者试讲",
      group: "地形与带队",
      feedback: "观察纠错",
      equipment: "装备调整",
      lift: "缆车动线",
      balance: "平衡示范",
      adaptation: "因材施教",
    },
  },
};
export const isExam = (tag) => Object.hasOwn(EXAMS, tag);
export function vocabKey({ w, tag }) {
  return (Object.hasOwn(VOCAB_TOPICS, tag) ? tag + ":" : "") + w.toLowerCase();
}

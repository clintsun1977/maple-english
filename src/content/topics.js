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
      wording: "笔试审题",
      notices: "标识与公告",
      range: "靶场沟通",
      paperwork: "证件核对",
      reporting: "事件陈述",
      station: "实操站听题",
      protection: "护具检查",
      illustration: "看图辨风险",
      responsibility: "保管责任",
      interruption: "听漏与应变",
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
      onefoot: "单脚滑行",
      transition: "换刃时机",
      analysis: "雪痕分析",
      delivery: "试讲组织",
      debrief: "课后复盘",
      intake: "学员摸底",
      sideslip: "横滑降试讲",
      pendulum: "落叶飘试讲",
      linked: "连弯观察",
      reteach: "追问与重教",
    },
  },
};
export const isExam = (tag) => Object.hasOwn(EXAMS, tag);
export function vocabKey({ w, tag }) {
  return (Object.hasOwn(VOCAB_TOPICS, tag) ? tag + ":" : "") + w.toLowerCase();
}

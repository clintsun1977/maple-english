import { DICTATION, SCENARIOS } from "../content/index.js";
import { EXAMS, isExam } from "../content/topics.js";
import { extraOf, keyOf, VOCAB_SPLIT } from "./vocabulary/catalog.js";

// 旧版「生活对话」按场景顺序取至少五个词的句子，以英文去重。
// 先还原它的行号，确保重新穿插后，过去的跟读成绩和听写进度仍指向原句。
const legacyLife = new Map();
const exams = { casi: [], firearms: [] };
for (const scene of SCENARIOS) {
  const exam = isExam(scene.cat);
  for (const [index, line] of scene.lines.entries()) {
    const entry = { ...line, key: "scene:" + scene.id + ":" + index };
    if (line.en.split(/\s+/).length >= 5 && !legacyLife.has(line.en)) {
      entry.key = "dict:life2:" + legacyLife.size;
      legacyLife.set(line.en, entry);
    }
    if (exam) {
      entry.source = scene.cat;
      entry.section = scene.id.slice(scene.cat.length + 1);
      exams[scene.cat].push(entry);
    }
  }
}

function examSets(source) {
  const lines = exams[source];
  const paired = new Map(lines.map((line) => [line.en, line]));
  const cards = VOCAB_SPLIT.groups[source].map((card) => {
    // 口试词卡和考场对话有相同的台词，保留它们的角色、译文及跟读进度。
    if (paired.has(card.ex)) return paired.get(card.ex);
    const { say, exZh } = extraOf(card);
    return {
      source,
      section: card.section,
      key: "card:" + keyOf(card),
      en: card.ex,
      zh: exZh,
      pronounce: say ? (text) => text.replace(card.w, say) : undefined,
    };
  });
  const sets = [
    { section: "", title: "全部考场对话", lines },
    { section: "cards", title: "词卡例句", lines: cards },
    ...Object.entries(EXAMS[source].sections).map(([section, title]) => ({
      section,
      title,
      lines: lines.filter((line) => line.section === section),
    })),
  ];
  return sets.map((set) => ({ ...set, key: source + (set.section ? ":" + set.section : "") }));
}
export const examListening = { casi: examSets("casi"), firearms: examSets("firearms") };

function pairs(lines) {
  const rounds = [];
  for (let i = 0; i < lines.length; i += 2) rounds.push(lines.slice(i, i + 2));
  return rounds;
}

// 按问答总长度分三级，保留考官提问与学员回答的前后关系。
const lengthOf = ([q, a]) => (q.en + " " + a.en).split(/\s+/).length;
function selectPairs(lines, level) {
  const rounds = pairs(lines);
  if (level === "life2") return rounds;
  rounds.sort((a, b) => lengthOf(a) - lengthOf(b));
  const split = (n) => Math.round((n * rounds.length) / 3);
  return rounds.slice(split(level - 1), split(level));
}

function mix(level) {
  const legacy =
    level === "life2"
      ? [...legacyLife.values()]
      : DICTATION.filter((d) => d.lv === level).map((d, index) => ({
          ...d,
          key: "dict:" + level + ":" + index,
        }));
  const base = legacy.filter((line) => !line.source);
  const snow = selectPairs(exams.casi, level);
  const licence = selectPairs(exams.firearms, level);
  const rounds = [];
  for (let i = 0; i < Math.max(snow.length, licence.length); i++) {
    if (snow[i]) rounds.push(snow[i]);
    if (licence[i]) rounds.push(licence[i]);
  }
  // 保留每级原有开头，在前十句各安排一组问答，余下轮次均匀穿插。
  const lines = [];
  let from = 0;
  for (const [i, round] of rounds.entries()) {
    const until = i === 0 ? 3 : 6 + Math.floor(((i - 1) * (base.length - 6)) / (rounds.length - 1));
    lines.push(...base.slice(from, until), ...round);
    from = until;
  }
  lines.push(...base.slice(from));
  return { key: "mix:" + level, lines, legacyKey: String(level), legacy };
}

const daily = mix(1),
  news = mix(2),
  long = mix(3),
  life = mix("life2");
const regular = [
  { ...daily, title: "L1 日常" },
  { ...news, title: "L2 新闻短句" },
  { ...long, title: "L3 新闻长句" },
];
const conversation = [
  { ...daily, title: "L1 日常短句" },
  { ...life, title: "L2 生活对话" },
  { ...news, title: "L3 新闻短句" },
];
export const normalListening = (focus) => (focus === "life" ? conversation : regular);

export function listeningIndex(set, positions) {
  const pos = positions[set.key];
  if (Number.isSafeInteger(pos) && pos >= 0) return pos % set.lines.length;
  if (set.legacy) {
    const old = positions[set.legacyKey];
    if (Number.isSafeInteger(old) && old > 0) return set.lines.indexOf(set.legacy[old % set.legacy.length]);
  }
  return 0;
}

export function listeningAudio(line) {
  return { en: line.pronounce ? line.pronounce(line.en) : line.en, who: line.who };
}

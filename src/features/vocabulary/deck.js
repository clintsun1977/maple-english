import { IDIOM_CATS, VOCAB_TOPICS } from "../../content/index.js";
import { isExam } from "../../content/topics.js";
import { progress, today } from "../../core/store.js";
import { computeBase, examCards, IDIOM_LIST, TAGS, VOCAB_SPLIT } from "./catalog.js";
let baseWords = [];
let vocabDeck = "words";
let studySection = "all";
const isIdiom = () => vocabDeck === "idioms";
const wordDeck = () => (progress.custom.length ? [...baseWords, ...progress.custom] : baseWords);
const deck = () =>
  isIdiom() ? IDIOM_LIST : isExam(vocabDeck) ? examCards(vocabDeck, studySection) : wordDeck();
const tagsFor = () => (isIdiom() ? IDIOM_CATS : TAGS);
const perDay = () => (isIdiom() ? progress.settings.idiomPerDay : progress.settings.newPerDay);
const newToday = () => (isIdiom() ? today().nwI || 0 : today().nw);
// 专题只限定当前练习，仍共用每日目标和复习记录。词库列表可单独筛选。
let studyTopic = "all";
const studyDeck = () => (studyTopic === "all" || isExam(vocabDeck) ? deck() : VOCAB_SPLIT.groups[studyTopic]);

const topics = Object.entries(VOCAB_TOPICS).filter(([tag]) => VOCAB_SPLIT.groups[tag]?.length);
let deckFilter = "all";

export function setFocus(focus) {
  baseWords = computeBase(focus);
}
export function changeDeck(value, section = "all") {
  vocabDeck = value;
  studySection = section;
}
export function changeTopic(tag) {
  studyTopic = deckFilter = tag;
}
export function filterDeck(tag) {
  deckFilter = tag;
}

export {
  vocabDeck,
  isIdiom,
  wordDeck,
  deck,
  tagsFor,
  perDay,
  newToday,
  studyTopic,
  studySection,
  studyDeck,
  topics,
  deckFilter,
};

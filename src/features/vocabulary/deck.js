import { IDIOM_CATS, VOCAB_TOPICS } from "../../content/index.js";
import { isExam } from "../../content/topics.js";
import { progress, today } from "../../core/store.js";
import { ALL_WORDS, computeBase, examCards, IDIOM_LIST, TAGS, VOCAB_SPLIT } from "./catalog.js";
let baseWords = [];
let vocabDeck = "words";
let studySection = "all";
const isIdiom = () => vocabDeck === "idioms";
const wordDeck = () => (progress.custom.length ? [...baseWords, ...progress.custom] : baseWords);
// 自由复习和查重需要包含所有专题，综合队列只使用普通词和自添词。
const allWords = () => (progress.custom.length ? [...ALL_WORDS, ...progress.custom] : ALL_WORDS);
const tagsFor = () => (isIdiom() ? IDIOM_CATS : TAGS);
const perDay = () => (isIdiom() ? progress.settings.idiomPerDay : progress.settings.newPerDay);
const newToday = () => (isIdiom() ? today().nwI || 0 : today().nw);
// 列表、复习和新词共用同一范围，避免切换或加练时混入其他专题。
let studyTopic = "all";
let studyGroup = "";
function studyDeck() {
  if (isIdiom()) return IDIOM_LIST;
  if (isExam(vocabDeck)) return examCards(vocabDeck, studySection);
  if (studyTopic === "all") return wordDeck();
  const words = VOCAB_SPLIT.groups[studyTopic];
  return studyGroup ? words.filter((word) => word.group === studyGroup) : words;
}

const wordFilters = Object.entries(TAGS).filter(([tag]) => !Object.hasOwn(VOCAB_TOPICS, tag));
const filtersFor = () => (isIdiom() ? Object.entries(IDIOM_CATS) : wordFilters);
let deckFilter = "all";

export function setFocus(focus) {
  baseWords = computeBase(focus);
}
export function changeDeck(value, section = "all") {
  vocabDeck = value;
  studySection = section;
}
export function changeTopic(tag, group = "") {
  studyTopic = tag;
  deckFilter = "all";
  studyGroup = group;
}
export function filterDeck(tag) {
  deckFilter = tag;
}

export {
  vocabDeck,
  isIdiom,
  wordDeck,
  allWords,
  tagsFor,
  filtersFor,
  perDay,
  newToday,
  studyTopic,
  studyGroup,
  studySection,
  studyDeck,
  deckFilter,
};

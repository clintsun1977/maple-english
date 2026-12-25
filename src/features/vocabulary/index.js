import { examCards, VOCAB_SPLIT } from "./catalog.js";
import { EXAMS, isExam } from "../../content/topics.js";
import { $, $$ } from "../../core/dom.js";
import { initLibrary, renderDeck } from "./library.js";
import { buildQueue, renderFlash, initPractice } from "./practice.js";
import {
  changeDeck,
  changeTopic,
  topics,
  studyTopic,
  studySection,
  isIdiom,
  vocabDeck,
  setFocus,
} from "./deck.js";

export function renderVocabulary() {
  renderFlash();
  renderDeck();
}

export function resetVocabulary(focus) {
  setFocus(focus);
  changeDeck("words");
  configureDeck();
  selectTopic("all");
}

export function selectTopic(tag) {
  changeTopic(tag);
  $("#deckSearch").value = "";
  $$("#studyTopics button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.topic === tag));
  buildQueue();
}
function configureDeck() {
  const exam = EXAMS[vocabDeck];
  $("#examHeader").hidden = !exam;
  $("#deckSwitch").hidden = $("#btnAddWord").hidden = $("#deckFilters").hidden = !!exam;
  $("#studyTopics").hidden = isIdiom() || !!exam;
  $('#vocabMode [data-mode="listen"]').textContent = exam ? "听整句" : "听词";
  $("#deckSearch").placeholder = exam ? "搜索单词、中文或例句里的表达……" : "搜索英文、中文或缩写全称……";
  $("#deckTitle").textContent = exam ? "本组词句" : isIdiom() ? "📚 俗语库" : "📚 我的词库";
  $$("#deckSwitch button").forEach((b) => b.classList.toggle("active", b.dataset.deck === vocabDeck));
  if (!exam) return;
  $("#examTitle").textContent = exam.title;
  $("#examSections").innerHTML = [["all", "全部场景"], ...Object.entries(exam.sections)]
    .map(
      ([key, title]) =>
        `<button data-section="${key}" aria-pressed="${studySection === key}">${title}</button>`,
    )
    .join("");
}
function setDeck(d, section = "all") {
  if (vocabDeck === d && studySection === section) return;
  changeDeck(d, section);
  configureDeck();
  selectTopic(isExam(d) ? d : "all");
  $("#vocab details").open = false;
}
export function initVocabulary(showTab) {
  initPractice();
  initLibrary(() => {
    buildQueue();
    if (document.body.dataset.tab === "vocab") renderVocabulary();
  });
  const topicBar = $("#studyTopics");
  topicBar.innerHTML = [["all", "综合练习"], ...topics]
    .map(([tag, name]) => {
      const size = isExam(tag) ? examCards(tag).length : VOCAB_SPLIT.groups[tag]?.length;
      return `<button data-topic="${tag}">${EXAMS[tag]?.title || name}${size ? ` <small>${size}</small>` : ""}</button>`;
    })
    .join("");
  topicBar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-topic]");
    if (!b || b.dataset.topic === studyTopic) return;
    if (isExam(b.dataset.topic)) return showTab(b.dataset.topic);
    if (isExam(vocabDeck)) return showTab("vocab");
    selectTopic(b.dataset.topic);
    renderVocabulary();
  });
  $("#examSections").onclick = (e) => {
    const section = e.target.closest("[data-section]")?.dataset.section;
    if (section && section !== studySection) showTab(vocabDeck, section);
  };
  $("#examDialog").onclick = () => {
    const group = studySection === "all" ? $("#examDialog").dataset.section : studySection;
    showTab("speak", vocabDeck + "-" + (group || Object.keys(EXAMS[vocabDeck].sections)[0]));
  };
  $("#deckSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("[data-deck]");
    if (b) showTab(b.dataset.deck === "idioms" ? "idioms" : "vocab");
  });
}

export { setDeck };

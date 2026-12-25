import { VOCAB_SPLIT } from "./catalog.js";
import { $, $$ } from "../../core/dom.js";
import { initLibrary, renderDeck } from "./library.js";
import { buildQueue, renderFlash, initPractice } from "./practice.js";
import { changeDeck, changeTopic, topics, studyTopic, isIdiom, vocabDeck, setFocus } from "./deck.js";

export function renderVocabulary() {
  renderFlash();
  renderDeck();
}

export function resetVocabulary(focus) {
  setFocus(focus);
  selectTopic("all");
}

export function selectTopic(tag) {
  changeTopic(tag);
  $("#deckSearch").value = "";
  $$("#studyTopics button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.topic === tag));
  buildQueue();
}
function setDeck(d) {
  if (vocabDeck === d) return;
  changeDeck(d);
  $("#studyTopics").hidden = isIdiom();
  selectTopic("all");
  $$("#deckSwitch button").forEach((b) => b.classList.toggle("active", b.dataset.deck === d));
  $("#deckTitle").textContent = d === "idioms" ? "📚 俗语库" : "📚 我的词库";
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
      const count = tag === "all" ? "" : ` <small>${VOCAB_SPLIT.groups[tag].length}</small>`;
      return `<button data-topic="${tag}">${name}${count}</button>`;
    })
    .join("");
  topicBar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-topic]");
    if (!b || b.dataset.topic === studyTopic) return;
    selectTopic(b.dataset.topic);
    renderVocabulary();
  });
  $("#deckSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("[data-deck]");
    if (b) showTab(b.dataset.deck === "idioms" ? "idioms" : "vocab");
  });
}

export { setDeck };

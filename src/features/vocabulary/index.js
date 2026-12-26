import { VOCAB_SPLIT } from "./catalog.js";
import { EXAMS, isExam } from "../../content/topics.js";
import { oralScenes } from "../../content/vocabulary/topics/oral.js";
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

export function selectTopic(tag, group = "") {
  changeTopic(tag, group);
  $("#deckSearch").value = "";
  $("#deckSearch").placeholder = isExam(tag)
    ? "搜索单词、中文或例句里的表达……"
    : "搜索英文、中文、网络例句或缩写全称……";
  $$("#studyTopics button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.topic === tag));
  const menu = $("#topicGroup");
  const words = VOCAB_SPLIT.groups[tag] || [];
  const counts = new Map();
  for (const word of words) {
    if (word.group) counts.set(word.group, (counts.get(word.group) || 0) + 1);
  }
  menu.hidden = !counts.size;
  menu.replaceChildren(new Option(`全部分组（${words.length}）`, ""));
  for (const [name, count] of counts) menu.add(new Option(`${name}（${count}）`, name));
  menu.value = group;
  buildQueue();
}
function configureDeck() {
  const exam = EXAMS[vocabDeck];
  $("#examHeader").hidden = !exam;
  $("#deckSwitch").hidden = $("#btnAddWord").hidden = $("#deckFilters").hidden = !!exam;
  $("#studyTopics").hidden = isIdiom() || !!exam;
  $('#vocabMode [data-mode="listen"]').textContent = exam ? "听整句" : "听词";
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
// 允许直接打开网络专题，单词页的网址只接受这里实际提供的练习范围。
export function openWordTopic(tag) {
  setDeck("words");
  const topic = topics.some(([id]) => id === tag) ? tag : "all";
  if (topic !== studyTopic) selectTopic(topic);
  return topic === "all" ? "" : topic;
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
      const size = VOCAB_SPLIT.groups[tag]?.length;
      return `<button data-topic="${tag}">${name}${size ? ` <small>${size}</small>` : ""}</button>`;
    })
    .join("");
  const menu = document.createElement("select");
  menu.id = "topicGroup";
  menu.hidden = true;
  menu.setAttribute("aria-label", "按分组练习");
  menu.onchange = () => {
    selectTopic(studyTopic, menu.value);
    renderVocabulary();
  };
  topicBar.append(menu);
  topicBar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-topic]");
    if (!b || b.dataset.topic === studyTopic) return;
    showTab("vocab", b.dataset.topic);
  });
  $("#examSections").onclick = (e) => {
    const section = e.target.closest("[data-section]")?.dataset.section;
    if (section && section !== studySection) showTab(vocabDeck, section);
  };
  $("#examMock").onclick = () => showTab(vocabDeck, "mock");
  $("#examDialog").onclick = () => {
    const group = studySection === "all" ? $("#examDialog").dataset.section : studySection;
    showTab("speak", vocabDeck + "-" + (group || Object.keys(EXAMS[vocabDeck].sections)[0]));
  };
  $("#examQA").onclick = () => {
    const round = $("#examQA").dataset.round;
    const section = round ? $("#examDialog").dataset.section : studySection;
    const scene =
      section === "all" ? oralScenes.find((s) => s.cat === vocabDeck).id : vocabDeck + "-" + section;
    showTab("speak", scene + "/qa" + (round ? "/" + round : ""));
  };
  $("#deckSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("[data-deck]");
    if (b) showTab(b.dataset.deck === "idioms" ? "idioms" : "vocab");
  });
}

export { setDeck };

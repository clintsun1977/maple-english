import { VOCAB_SPLIT, isInternetTopic, examCards } from "./catalog.js";
import { EXAMS, isExam } from "../../content/topics.js";
import { oralScenes } from "../../content/vocabulary/topics/oral.js";
import { $, $$ } from "../../core/dom.js";
import { initLibrary, renderDeck } from "./library.js";
import { bindTopics } from "./topics.js";
import { buildQueue, renderFlash, initPractice } from "./practice.js";
import { changeDeck, changeTopic, studyTopic, studySection, isIdiom, vocabDeck, setFocus } from "./deck.js";

export function renderVocabulary() {
  renderFlash();
  renderDeck();
}

export function resetVocabulary(focus) {
  setFocus(focus);
  changeDeck("words");
  selectTopic("all");
}

export function selectTopic(tag, group = "") {
  changeTopic(tag, group);
  configureDeck();
  $("#vocab details").open = false;
  $("#deckSearch").value = "";
  $("#deckSearch").placeholder = isExam(tag)
    ? "搜索单词、中文或例句里的表达……"
    : isInternetTopic(tag)
      ? "搜索英文、中文、网络例句或缩写全称……"
      : "搜索英文或中文……";
  const selectedTopic = isInternetTopic(tag) ? "internet" : tag;
  $$("#studyTopics button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.topic === selectedTopic));
  const menu = $("#topicGroup");
  const words = ["slang", "chat"].includes(tag) ? VOCAB_SPLIT.groups[tag] : [];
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
  const internet = isInternetTopic(studyTopic);
  $("#internetHeader").hidden = !internet;
  if (internet) {
    for (const button of $$("#internetKinds button")) {
      const selected = button.dataset.kind === studyTopic;
      button.setAttribute("aria-pressed", selected);
      button.classList.toggle("active", selected);
    }
  }
  $("#examHeader").hidden = !exam;
  $("#deckSwitch").hidden = $("#btnAddWord").hidden = !!exam || internet;
  $("#deckFilters").hidden = studyTopic !== "all";
  $("#studyTopics").hidden = isIdiom();
  $('#vocabMode [data-mode="listen"]').textContent = exam ? "听整句" : "听词";
  $("#deckTitle").textContent =
    exam || internet
      ? "本组词句"
      : isIdiom()
        ? "📚 俗语库"
        : studyTopic === "core"
          ? "📚 核心词"
          : "📚 我的词库";
  $$("#deckSwitch button").forEach((b) => b.classList.toggle("active", b.dataset.deck === vocabDeck));
  if (!exam) return;
  $("#examTitle").textContent = exam.title;
  $("#examBasics").textContent = `基础词 ${examCards(vocabDeck, "basics").length}`;
  $("#examBasics").setAttribute("aria-pressed", studySection === "basics");
  $("#examSections").innerHTML = [["all", "全部场景"], ...Object.entries(exam.sections)]
    .map(
      ([key, title]) =>
        `<button data-section="${key}" aria-pressed="${studySection === key}">${title}</button>`,
    )
    .join("");
}
function setDeck(d, section = "all", tag = isExam(d) ? d : "all") {
  if (vocabDeck === d && studySection === section && studyTopic === tag) return;
  changeDeck(d, section);
  selectTopic(tag);
}
// 保留已收藏的网络词库网址。
export function openWordTopic(tag) {
  const topic = tag === "core" || isInternetTopic(tag) ? tag : "all";
  setDeck("words", "all", topic);
  return topic === "all" ? "" : topic;
}
export function initVocabulary(showTab) {
  initPractice();
  initLibrary(() => {
    buildQueue();
    if (document.body.dataset.tab === "vocab") renderVocabulary();
  });
  bindTopics(showTab);
  const menu = $("#topicGroup");
  menu.onchange = () => {
    selectTopic(studyTopic, menu.value);
    renderVocabulary();
  };
  $("#examBasics").onclick = () => showTab(vocabDeck, studySection === "basics" ? "" : "basics");
  $("#examSections").onclick = (e) => {
    const section = e.target.closest("[data-section]")?.dataset.section;
    if (section && section !== studySection) showTab(vocabDeck, section);
  };
  $("#examMock").onclick = () => showTab(vocabDeck, "mock");
  $("#examDialog").onclick = () => {
    const group = Object.hasOwn(EXAMS[vocabDeck].sections, studySection)
      ? studySection
      : $("#examDialog").dataset.section;
    showTab("speak", vocabDeck + "-" + (group || Object.keys(EXAMS[vocabDeck].sections)[0]));
  };
  $("#examQA").onclick = () => {
    const round = $("#examQA").dataset.round;
    const section = round ? $("#examDialog").dataset.section : studySection;
    const scene =
      section === "all" || section === "basics"
        ? oralScenes.find((s) => s.cat === vocabDeck).id
        : vocabDeck + "-" + section;
    showTab("speak", scene + "/qa" + (round ? "/" + round : ""));
  };
  $("#deckSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("[data-deck]");
    if (b) showTab(b.dataset.deck === "idioms" ? "idioms" : "vocab");
  });
}

export { setDeck };

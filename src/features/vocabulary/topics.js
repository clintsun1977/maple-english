import { $ } from "../../core/dom.js";
import { progress } from "../../core/store.js";
import { keyOf, topicCards } from "./catalog.js";

const categories = [
  ["internet", "网络语", "网络流行语和缩写，涵盖聊天、评论和短视频"],
  ["firearms", "枪牌", "加拿大枪牌课程、考官口令和问答"],
  ["casi", "CASI", "单板教练考核、示范和教学对话"],
];

export function renderTopics() {
  $("#topicChoices").innerHTML = categories
    .map(([tag, title, description]) => {
      const cards = topicCards(tag);
      const learned = cards.filter((w) => progress.cards[keyOf(w)]).length;
      return `<button class="card topic-choice" data-category="${tag}">
      <span class="topic-name">${title}<span aria-hidden="true">›</span></span>
      <span class="muted">${description}</span>
      <progress max="${cards.length}" value="${learned}" aria-label="${title}学习进度"></progress>
      <span class="small muted">已学 ${learned} / ${cards.length} 词</span>
    </button>`;
    })
    .join("");
}

export function bindTopics(showTab) {
  const open = (tag) => {
    if (tag === "casi" || tag === "firearms") showTab(tag);
    else showTab("vocab", tag === "all" ? "" : tag);
  };
  $("#topicChoices").onclick = (event) => {
    const choice = event.target.closest("[data-category]");
    if (choice) open(choice.dataset.category);
  };
  $("#backToTopics").onclick = () => showTab("topics");
  $("#internetKinds").onclick = (event) => {
    const button = event.target.closest("[data-kind]");
    if (button && button.getAttribute("aria-pressed") !== "true") open(button.dataset.kind);
  };
  $("#studyTopics").onclick = (event) => {
    const button = event.target.closest("[data-topic]");
    if (button && (button.dataset.topic === "internet" || button.getAttribute("aria-pressed") !== "true"))
      open(button.dataset.topic);
  };
}

import { $, $$, toast } from "../../core/dom.js";
import { layout } from "../../core/layout.js";
import { dateKey } from "../../core/dates.js";
import { EXAMS } from "../../content/topics.js";
import { progress, today, save } from "../../core/store.js";
import { prefetchCard, prefetchSpeech, speak, stopSpeech } from "../../speech/index.js";
import { TAGS, keyOf, pronunciation } from "./catalog.js";
import { isIdiom, tagsFor, studyDeck, studyTopic, perDay, newToday, vocabDeck } from "./deck.js";
import { nextState, ivLabel, recordStudy, remainingReviews, reviewLimit, reviewQueue } from "./review.js";
import { renderDeck } from "./library.js";
import { wordHTML, answerHTML, showCardTop } from "./card.js";
import { bindReading, stopReading } from "./pronunciation-guide.js";
import { bindRelations, wordTools } from "./relations.js";
import {
  bindExample,
  cardAudio,
  exampleLine,
  exampleSpeaker,
  followingAudio,
  speakExample,
  sentenceHTML,
} from "./example.js";
let queue = [],
  queuePlan = "",
  qPos = 0,
  revealed = false,
  vocabMode = "read";
// 从设置切回原词卡或页面停留到隔天时，旧队列不再适用。
const currentPlan = () => [dateKey(), perDay(), reviewLimit(progress.settings)].join("/");

function buildQueue() {
  queuePlan = currentPlan();
  const remaining = isIdiom() ? Infinity : remainingReviews(progress.settings, today());
  queue = reviewQueue(studyDeck(), progress.cards, perDay() - newToday(), remaining);
  qPos = 0;
  revealed = false;
}
function renderFlash() {
  if (qPos >= queue.length || queuePlan !== currentPlan()) buildQueue();
  const el = $("#flash");
  stopReading(el);
  const nNew = queue.slice(qPos).filter((w) => !progress.cards[keyOf(w)]).length;
  $("#vocabQueueInfo").textContent =
    queue.length > qPos ? `剩余 ${queue.length - qPos} 张（新词 ${nNew}）` : "";
  const dock = $("#vocabDock");
  const exam = EXAMS[vocabDeck];
  if (exam) {
    const cards = studyDeck();
    const seen = cards.filter((w) => progress.cards[keyOf(w)]).length;
    $("#examProgress").textContent = `已学 ${seen} / ${cards.length}`;
    $("#examDialog").dataset.section = queue[qPos]?.section || "";
    const line = queue[qPos]?.line;
    $("#examQA").dataset.round = line != null ? Math.floor(line / 2) + 1 : "";
  }
  if (qPos >= queue.length) {
    stopSpeech();
    const capped = !isIdiom() && !remainingReviews(progress.settings, today());
    const notice = capped ? "今天的复习已达上限，剩余的词会按到期顺序分天安排。" : "";
    if (studyTopic !== "all") {
      const left = studyDeck().filter((w) => !progress.cards[keyOf(w)]).length;
      const n = Math.min(5, left);
      const title = studyTopic === "internet" ? "网络语" : exam?.title || TAGS[studyTopic];
      el.innerHTML = `<h2>${title}</h2><p class="muted">${
        left ? `今日新词目标已完成，本组还有 ${left} 个新词可加练。` : "本组单词已全部学过。"
      }${notice || "可切回综合练习查看其他待复习的词。"}</p>`;
      dock.innerHTML = n
        ? `<button class="primary" id="moreNew">再学 ${n} 个新词</button>`
        : `<button id="resumeAll">返回综合练习</button>`;
      dock.classList.remove("pre");
      if (n) $("#moreNew").onclick = () => extraNew(n);
      else $("#resumeAll").onclick = () => $('[data-topic="all"]').click();
      return;
    }
    const what = isIdiom() ? "俗语" : "单词";
    el.innerHTML = `<div style="font-size:48px">🎉</div><h2>今天的${what}完成了！</h2>
      <p class="muted">${notice || "明天再来复习。"}${isIdiom() ? "也可以切换到单词，或去练听写和口语。" : "也可以去练听写和口语，或者添加新闻里听到的生词。"}</p>`;
    dock.innerHTML = `<button class="primary" id="moreNew">再学 5 个新${what}</button>`;
    dock.classList.remove("pre");
    $("#moreNew").onclick = () => extraNew(5);
    return;
  }
  const w = queue[qPos],
    c = progress.cards[keyOf(w)];
  const speaker = exampleSpeaker(w);
  const role = !speaker ? "" : speaker === "you" ? " · 参考回答" : " · 考官提问";
  const tagName = exam ? (exam.sections[w.section] || "基础词") + role : tagsFor()[w.tag] || w.tag;
  const isNew = !c;
  const hearSentence = exam && vocabMode === "listen" && !revealed;
  const prefix = isNew ? (isIdiom() ? "🆕 新俗语 · " : "🆕 新词 · ") : "🔁 复习 · ";
  let html = wordTools(w, prefix + tagName, vocabMode !== "listen" || revealed);
  if (vocabMode === "listen" && !revealed) {
    html += hearSentence
      ? `<div class="word">🎧</div><p class="muted">听一遍考场原句，想想这句话是什么意思，再看答案。</p>`
      : `<div class="word">🎧</div><p class="muted">先听，在心里想它的意思${isIdiom() ? "" : "和拼写"}，再点「显示答案」。</p>`;
  } else {
    html += wordHTML(w);
    if (exam && !revealed) {
      html += `<button class="ex" id="examPreview" lang="en" title="听考场例句">🔈 ${sentenceHTML(w)}</button>`;
    }
  }
  // 主要按钮放在 dock 里（右手/左手布局时固定在屏幕边上，方便大拇指点）
  let dockHtml = `<button id="fPlay">🔊 ${hearSentence ? "重听整句" : "发音"}</button>`;
  if (revealed) {
    html += answerHTML(w, "fEx");
    // 只保留"记得 / 忘了"两档：记得=按记忆规律拉长间隔，忘了=几张后再出现
    const opts = [0, 2].map((q) => ivLabel(nextState(c, q)));
    dockHtml += w.ex
      ? `<button id="fExPlay">🔈 例句</button>`
      : `<button class="dock-spacer" tabindex="-1" aria-hidden="true">🔈</button>`;
    dockHtml += `
      <button class="rate-btn r3" data-q="2">记得<small>${opts[1]}</small></button>
      <button class="rate-btn r0" data-q="0">忘了<small>${opts[0]}</small></button>`;
  } else {
    dockHtml += `<button class="primary" id="fReveal">显示答案</button>`;
    // 隐形占位：让按钮区高度和显示答案后一样，"发音""显示答案"正好在"发音""例句"的位置
    dockHtml +=
      `<button class="rate-btn dock-spacer" tabindex="-1" aria-hidden="true">记得<small>-</small></button>`.repeat(
        2,
      );
  }
  el.innerHTML = html;
  bindReading(el, w);
  bindRelations(el, w);
  dock.innerHTML = dockHtml;
  dock.classList.toggle("pre", !revealed); // 显示答案前不画底板，避免占位处出现空白框
  const play = () => (hearSentence ? speakExample(w) : speak(pronunciation(w)));
  $("#fPlay").onclick = play;
  if ($("#examPreview")) $("#examPreview").onclick = () => speakExample(w);
  if ($("#fReveal")) $("#fReveal").onclick = reveal;
  bindExample(w, "fEx", cardAudio(queue[qPos + 1], exam && vocabMode === "listen"));
  $$("[data-q]", dock).forEach((b) => (b.onclick = () => rate(+b.dataset.q)));
  if (!revealed) {
    play();
    prefetchSpeech(w.ex && (hearSentence ? pronunciation(w) : exampleLine(w)), ...cardAudio(queue[qPos + 1]));
  }
}
function extraNew(n) {
  const fresh = studyDeck()
    .filter((w) => !progress.cards[keyOf(w)])
    .slice(0, n);
  if (!fresh.length) return toast(isIdiom() ? "俗语都学过了" : "词库里的词都学过了，添加些生词吧");
  queue = fresh;
  qPos = 0;
  revealed = false;
  renderFlash();
}
function reveal() {
  revealed = true;
  renderFlash();
  if (!revealed) return;
  // 手机底部的固定按钮会挡住长例句，翻卡时只滚动必要的距离。
  if (layout !== "top" && matchMedia("(max-width: 600px)").matches) {
    const card = $("#flash").getBoundingClientRect();
    const room = card.top - $(".topbar").getBoundingClientRect().bottom - 8;
    const overlap = card.bottom - $("#vocabDock").getBoundingClientRect().top + 8;
    if (overlap > 0 && room > 0) window.scrollBy(0, Math.min(room, overlap));
  }
  const w = queue[qPos];
  if (w && w.ex) speakExample(w);
  const next = queue[qPos + 1];
  if (w) {
    const listen = EXAMS[vocabDeck] && vocabMode === "listen";
    prefetchCard(...followingAudio(w, cardAudio(next, listen)));
  }
}
function rate(q) {
  const w = queue[qPos];
  recordStudy(w, progress.cards, today(), q);
  save();
  if (q === 0) queue.splice(Math.min(queue.length, qPos + 4), 0, w); // 忘了的词几张之后再出现
  qPos++;
  revealed = false;
  renderFlash();
  renderDeck();
  showCardTop($("#flash"));
}
export function initPractice() {
  $("#vocabMode").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    vocabMode = b.dataset.mode;
    $$("#vocabMode button").forEach((x) => x.classList.toggle("active", x === b));
    revealed = false;
    renderFlash();
  });
  document.addEventListener("keydown", (e) => {
    if (
      document.body.dataset.tab !== "vocab" ||
      !$("#login").hidden ||
      /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) ||
      document.querySelector("dialog[open]")
    )
      return;
    if (e.code === "Space" && !document.activeElement.closest(".flash button")) {
      e.preventDefault();
      if (!revealed && qPos < queue.length) reveal();
    }
    if (revealed && e.key === "1") rate(2); // 1 = 记得
    if (revealed && e.key === "2") rate(0); // 2 = 忘了
  });
}

export { renderFlash, buildQueue };

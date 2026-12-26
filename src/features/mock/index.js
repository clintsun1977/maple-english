import { $, esc } from "../../core/dom.js";
import { EXAMS } from "../../content/topics.js";
import { papers } from "../../content/mock/index.js";
import { studySection, vocabDeck } from "../vocabulary/deck.js";
import { drawQuestions, verdicts } from "./grading.js";
import { askQuestion } from "./round.js";

let session;
export function stopMock() {
  session?.abort();
  session = undefined;
}

export function openMock(category, showTab) {
  const root = $("#mock");
  const back = () => showTab(category, vocabDeck === category ? studySection : "");
  const title = category === "casi" ? "CASI" : "枪牌";
  const sections = EXAMS[category].sections;
  const section = (item) => sections[item.scene.slice(category.length + 1)];
  let questions = drawQuestions(papers[category]);
  let completed = [];
  let round;
  session = new AbortController();
  const { signal } = session;
  $("#backToExam").hidden = $("#scenes").hidden = $("#dialog").hidden = true;
  $("#dialog").replaceChildren();
  root.hidden = false;
  signal.addEventListener("abort", () => {
    round?.abort();
    root.replaceChildren();
    root.hidden = true;
    $("#dialog").hidden = false;
  });

  function header(label) {
    return `<div class="row mock-head">
      <h2>${title} 模拟考试</h2>
      <span class="muted">${label}</span>
      <button class="ghost" id="mockExit">退出考试</button>
    </div>`;
  }

  function start(items) {
    completed = [];
    questions = items;
    next();
  }

  function next() {
    round?.abort();
    window.scrollTo(0, 0);
    const index = completed.length;
    const item = questions[index];
    if (!item) return summary();
    round = new AbortController();
    root.innerHTML = `${header("第 " + (index + 1) + " / " + questions.length + " 题")}
      <div class="mock-progress" aria-hidden="true">${questions
        .map((_, i) => `<span class="${i === index ? "current" : completed[i]?.status || ""}"></span>`)
        .join("")}</div>
      <div class="mock-prompt">
        <div class="mock-tag">考官 · ${esc(section(item))}</div>
        ${item.context ? `<p class="mock-context">${esc(item.context)}</p>` : ""}
        <h3 lang="en" tabindex="-1" class="qa-line" id="mockQuestion">${esc(item.question.en)}</h3>
        <div class="row">
          <button id="mockPlay">▶ 重听问题</button>
          <button id="mockSlow">0.8× 慢听</button>
          <button id="mockTranslate" aria-controls="mockZh" aria-expanded="false">看中文</button>
        </div>
        <p id="mockZh" class="muted" hidden>${esc(item.question.zh)}</p>
      </div>
      <div id="mockWork"></div>
      <small class="muted">原创英语口试练习，结果仅供自测，不代表正式考试评定。</small>`;
    $("#mockExit").onclick = back;
    $("#mockTranslate").onclick = (event) => {
      const p = $("#mockZh");
      p.hidden = !p.hidden;
      event.currentTarget.textContent = p.hidden ? "看中文" : "收起中文";
      event.currentTarget.setAttribute("aria-expanded", !p.hidden);
    };
    $("#mockQuestion").focus({ preventScroll: true });
    askQuestion({
      item,
      upcoming: questions[index + 1],
      signal: round.signal,
      advance(result) {
        completed.push(result);
        next();
      },
    });
  }

  function summary() {
    const complete = completed.filter((r) => r.status === "complete").length;
    const retry = questions.filter(
      (_, i) => completed[i].status !== "complete" || completed[i].issues || !completed[i].checked,
    );
    root.innerHTML = `${header("本轮结束")}
      <div class="mock-summary">
        <h3 tabindex="-1">内容要点齐全 ${complete} / ${questions.length} 题</h3>
        <p class="muted small">按每题最后一次作答统计。发音单独反馈，不影响内容判断。</p>
        <ol>${questions
          .map((q, i) => {
            const { status, checked, issues } = completed[i];
            const sound = issues
              ? "留意 " + esc(issues)
              : checked
                ? "已检查 " + checked + " 个词"
                : "发音未评";
            return `<li><b>${i + 1}. ${section(q)}</b>
            <span class="mock-verdict ${status}">${verdicts[status]}</span>
            <span class="muted small">${sound}</span></li>`;
          })
          .join("")}</ol>
        <div class="row">
          ${retry.length ? `<button id="mockFix">重练这 ${retry.length} 题</button>` : ""}
          <button class="primary" id="mockAgain">再考一组</button>
        </div>
      </div>`;
    $("#mockExit").onclick = back;
    $("#mockAgain").onclick = () => start(drawQuestions(papers[category], questions));
    if (retry.length) $("#mockFix").onclick = () => start(retry);
    $(".mock-summary h3").focus({ preventScroll: true });
  }
  next();
}

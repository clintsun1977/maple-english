import { $, $$, esc } from "../../core/dom.js";
import { currentUser, progress } from "../../core/store.js";
import { lessons, lessonById } from "../../content/pronunciation.js";
import { prefetchCard, speak, stopSpeech } from "../../speech/index.js";
import { bindPractice } from "../shadow/practice.js";
import { dailyPlan } from "./history.js";
import { report } from "./report.js";

function catalogue(plan) {
  return ["易混音", "词尾", "重音与断句"]
    .map(
      (kind) =>
        `<div class="card drill-library"><h3>${kind}</h3><div>${lessons
          .filter((entry) => entry.kind === kind)
          .map(
            ({
              id,
              label,
              items,
            }) => `<button data-drill="${id}"><b>${esc(label)}${plan.done.includes(id) ? " ✓" : ""}</b>
      <span lang="en">${items.map((item) => esc(item.word)).join(" · ")}</span></button>`,
          )
          .join("")}</div></div>`,
    )
    .join("");
}

function planHeader(plan, selected) {
  const next = plan.ids.find((key) => !plan.done.includes(key));
  return `<div class="drill-progress"><b>今日专项 ${plan.done.length} / 3</b>
    <span class="muted">${!next ? "今天已完成，明天继续。" : "每组通过一句即可完成。"}</span></div>
    <div class="drill-queue">${plan.ids
      .map(
        (id, i) => `<button data-drill="${id}" aria-pressed="${id === selected}">
      <small>${plan.done.includes(id) ? "✓ 已完成" : "0" + (i + 1)}</small>${esc(lessonById.get(id).label)}</button>`,
      )
      .join("")}</div>`;
}

function renderLesson(content, lesson, plan, index = 0) {
  const { items, label, id, kind, cue } = lesson;
  const item = items[index];
  const next = plan.ids.find((value) => value !== id && !plan.done.includes(value));
  const daily = plan.ids.includes(id);
  const key = "sound:" + id + ":" + index;
  const pos = item.line.toLowerCase().indexOf(item.word.toLowerCase());
  const end = pos + item.word.length;
  const line =
    pos < 0
      ? esc(item.line)
      : esc(item.line.slice(0, pos)) +
        "<strong>" +
        esc(item.line.slice(pos, end)) +
        "</strong>" +
        esc(item.line.slice(end));
  content.innerHTML = `${daily ? planHeader(plan, id) : ""}
  <div class="card drill-card">
    <div class="drill-progress"><h3>${kind} · ${esc(label)}</h3><span class="muted">点词听音，切换例句</span></div>
    <div class="drill-samples">${items
      .map(
        (sample, i) => `<button data-sample="${i}" aria-pressed="${index === i}">
      <b lang="en">${esc(sample.word)}</b><span>/${esc(sample.ipa)}/</span><small>${esc(sample.meaning)}</small>
      </button>`,
      )
      .join("")}</div>
    <p class="drill-cue">${esc(cue)}</p>
    <p class="drill-line" lang="en">${line}</p>
    <div class="drill-controls">
      <button id="drillDemo">▶ 听例句</button>
      <button id="drillSlow">0.8× 慢听</button>
      <button class="primary" id="drillRecord" data-shadow>录音跟读</button>
    </div>
    <div class="drill-more">
      <button data-drill="profile">查看发音档案</button>
      ${daily && next ? `<button data-drill="${next}">下一组 ›</button>` : '<button data-drill="all">选择其他专项 ›</button>'}
    </div>
  </div>
  <p class="muted small">根据近 14 天的发音差异安排练习，记录不足时轮换推荐。词卡音标为美式，朗读使用你选的音色。</p>`;

  for (const button of $$("[data-sample]", content)) {
    const i = Number(button.dataset.sample);
    button.onclick = () => {
      if (index !== i) {
        renderLesson(content, lesson, plan, i);
        $(`[data-sample="${i}"]`, content).focus({ preventScroll: true });
      }
      speak(items[i].word, 1, { rate: 1 });
    };
  }
  $("#drillDemo").onclick = () => speak(item.line, 1, { rate: 1 });
  $("#drillSlow").onclick = () => speak(item.line, 1, { rate: 0.8 });
  bindPractice($("#drillRecord"), {
    text: item.line,
    key,
    lessonId: id,
    upcoming: [items[1 - index].line],
    onClose() {
      if (document.body.dataset.tab !== "pronounce") return;
      renderLesson(content, lesson, dailyPlan(progress.pronunciation), index);
      $("#drillRecord").focus({ preventScroll: true });
    },
  });
  prefetchCard(item.line, items[1 - index].line);
}

export function renderPronunciation(detail = "") {
  const content = $("#drillContent");
  const plan = dailyPlan(progress.pronunciation);
  const tab = ["profile", "all"].includes(detail)
    ? detail
    : !detail || plan.ids.includes(detail)
      ? ""
      : "all";
  for (const button of $$("#drillViews button")) {
    button.classList.toggle("active", button.dataset.drill === tab);
    button.setAttribute("aria-pressed", String(button.dataset.drill === tab));
  }
  if (detail === "profile") content.innerHTML = report(progress.pronunciation, currentUser.name);
  else if (detail === "all") content.innerHTML = catalogue(plan);
  else {
    const id = lessonById.has(detail) ? detail : plan.ids.find((i) => !plan.done.includes(i)) || plan.ids[0];
    renderLesson(content, lessonById.get(id), plan, ["plural", "past"].includes(id) ? 1 : 0);
  }
}

export function initPronunciation(showTab) {
  function go(event) {
    const target = event.target.closest("button[data-drill]");
    if (!target) return;
    if ($("#shadow").open) $("#shadowFinish").click();
    stopSpeech();
    showTab("pronounce", target.dataset.drill);
  }
  $("#pronounce").addEventListener("click", go);
  $("#shadowResult").addEventListener("click", go);
}

import { $, esc } from "../../core/dom.js";
import { coachEnabled } from "../vocabulary/coach.js";
import { articulationTip } from "./articulation.js";
import { coachInput } from "./assessment.js";

const endings = { rise: "上扬 ↗", fall: "下降 ↘", level: "平稳 →" };

function metrics(recording, reference) {
  const seconds = (n) => n.toFixed(1) + " 秒";
  const row = (label, a, b) => `<tr><th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`;
  return `<table class="shadow-metrics">
    <thead><tr><th scope="col">对比</th><th scope="col">我的录音</th><th scope="col">原速示范</th></tr></thead>
    <tbody>${row("时长", seconds(recording.duration), reference ? seconds(reference.duration) : "—")}
    ${row("长停顿", Number(recording.pauses) + " 次", reference ? Number(reference.pauses) + " 次" : "—")}
    ${recording.ending && reference?.ending ? row("句尾", endings[recording.ending], endings[reference.ending]) : ""}</tbody>
  </table>`;
}

function offerCoach(out, input, signal) {
  const box = document.createElement("div");
  box.className = "shadow-coach";
  box.innerHTML = `<button>请 Claude 点评</button><span class="small muted">发送原句、转写、匹配分、节奏和音素差异，按 API 用量计费。录音留在本机。</span>`;
  out.append(box);
  const button = $("button", box);
  button.onclick = async () => {
    button.disabled = true;
    button.textContent = "正在点评…";
    try {
      const res = await fetch("/api/coach/attempt", {
        method: "POST",
        mode: "same-origin",
        redirect: "error",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.any([signal, AbortSignal.timeout(35000)]),
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (signal.aborted) return;
      box.innerHTML = `<p><b>Claude 建议</b> ${esc(data.tip)}</p><p><b>下一遍</b> ${esc(data.drill)}</p>`;
    } catch (err) {
      if (signal.aborted) return;
      button.disabled = false;
      button.textContent = "重新点评";
      $("span", box).textContent = /[\u4e00-\u9fff]/.test(err.message)
        ? err.message
        : "暂时无法连接 Claude，请稍后再试。";
    }
  };
}

function soundFeedback(sounds, previous) {
  if (!sounds) return '<p class="small muted">未取得可靠的音素结果，本次不判通过。</p>';
  const prior = previous?.lastSounds != null ? ` · 上次 ${Number(previous.lastSounds)}%` : "";
  const concerns = sounds.issues.length ? sounds.issues : sounds.warning ? [sounds.warning] : [];
  const items = concerns.map(({ word, expected, heard }) => {
    const detail = !heard
      ? "没听清这个音"
      : sounds.issues.length
        ? `这次更像 /${heard}/`
        : `和 /${heard}/ 较难区分`;
    return `<div class="sound-detail">
      <button data-phone-word="${esc(word)}" lang="en">▶ ${esc(word)}</button>
      <b>/${esc(expected)}/</b> ${esc(detail)}
      <p>${esc(articulationTip(expected, heard))}</p>
    </div>`;
  });
  return `<div class="sound-feedback"><b>音素匹配 ${Number(sounds.score)}%</b><span class="small muted">${prior}</span>
    ${items.join("")}</div>`;
}

function verdict(result, reference) {
  if (result.review || !reference || !result.sounds) return "待复测";
  if (result.passed) return "✓ 跟读通过";
  if (!result.sounds.passed && result.score >= 60) return "再练发音";
  return result.incomplete ? "再练词句" : "再练节奏";
}

function transcript(result, heard) {
  const words = result.recovered || [];
  let note = "";
  if (!result.review && words.length) {
    const examples = words
      .slice(0, 3)
      .map((word) => `<b lang="en">${esc(word)}</b>`)
      .join("、");
    const more = words.length > 3 ? ` 等 ${words.length} 个词` : "";
    note = `已按发音复核，${examples}${more} 已计入词句分。`;
  } else if (!result.review && result.calibrated) {
    note = "本次词句匹配也参考了示范的转写。";
  }
  return `${note ? `<p class="shadow-evidence">${note}</p>` : ""}
    <details class="shadow-transcript">
      <summary>查看原始转写（可能有误）</summary>
      <p lang="en">${esc(heard)}</p>
    </details>`;
}

export function showResult(out, data, playChunk, signal) {
  const { result, recording, reference, history, previous, heard } = data;
  const change = previous?.last != null ? ` · 上次 ${Number(previous.last)}%` : "";
  const scores = result.review ? "" : ` · 词句最高 ${Number(history.best)}%${change}`;
  const chunk = !result.review && result.chunk;
  out.innerHTML = `<div class="shadow-verdict">
      <strong class="${result.passed ? "pass" : "retry"}">${verdict(result, reference)}</strong>
      <b>${result.review ? "词句暂不计分" : `词句匹配 ${Number(result.score)}%`}</b></div>
    <p class="small muted">第 ${Number(history.attempts)} 次${scores}</p>
    ${transcript(result, heard)}
    ${soundFeedback(result.sounds, previous)}
    ${metrics(recording, reference)}
    <div class="shadow-tip">${esc(result.tip)}
      ${chunk ? "<button data-chunk>▶ 慢听这一段</button>" : ""}
    </div>`;
  if (chunk) $("[data-chunk]", out).onclick = () => playChunk(chunk);
  const clips = [];
  for (const btn of out.querySelectorAll("[data-phone-word]")) {
    const word = btn.dataset.phoneWord;
    btn.onclick = () => playChunk(word);
    clips.push(word);
  }
  if (chunk) clips.push(chunk);
  if (!result.review && coachEnabled() && data.text.length <= 500 && heard.length <= 500)
    offerCoach(out, coachInput(data), signal);
  out.hidden = false;
  return clips;
}

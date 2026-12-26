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

function wordBreakdown(sounds, comparison) {
  if (!sounds.evidence.length) return "";
  const source = sounds.review ? "已用逐词模型复核" : "按示范音素对比";
  const words = sounds.evidence.map(({ word, credit, focus }, index) => {
    const [style, symbol, label] = focus
      ? ["attention", "↻", "建议回听"]
      : credit >= 0.8
        ? ["match", "✓", "接近示范"]
        : ["", "·", "暂不判断"];
    return `<button type="button" class="${style}" data-word-index="${index}" data-listen-word="${esc(word)}" aria-label="慢听 ${esc(word)}，${label}">${symbol} <span lang="en">${esc(word)}</span></button>`;
  });
  return `<details class="shadow-words">
    <summary>逐词发音 <span class="muted">${source}</span></summary>
    <p class="small muted">${comparison ? "点红词对比，点其他词慢听" : "点单词慢听"} &ensp; ✓ 接近示范 &ensp; ↻ 建议回听 &ensp; · 暂不判断</p>
    <div>${words.join("")}</div>
  </details>`;
}

function soundFeedback(sounds, previous, comparison) {
  if (!sounds) return '<p class="small muted">未取得可靠的音素结果，本次不判通过。</p>';
  const prior = previous?.lastSounds != null ? ` · 上次 ${Number(previous.lastSounds)}%` : "";
  const focus = sounds.review?.focus || [];
  const concerns = sounds.issues.length
    ? sounds.issues
    : sounds.warning && !focus.length
      ? [sounds.warning]
      : [];
  const indices = sounds.issues.length ? sounds.issueIndices : concerns.map((c) => c.index);
  const items = concerns.map(({ word, expected, heard }, i) => {
    const detail = !heard
      ? "没听清这个音"
      : sounds.issues.length
        ? `这次更像 /${heard}/`
        : `和 /${heard}/ 较难区分`;
    return `<div class="sound-detail">
      <button data-word-index="${indices[i]}" data-phone-word="${esc(word)}" lang="en">▶ ${esc(word)}</button>
      <b>/${esc(expected)}/</b> ${esc(detail)}
      <p>${esc(articulationTip(expected, heard))}</p>
    </div>`;
  });
  for (const { index, word, phones, clear } of focus) {
    if (items.length >= 3 || indices.includes(index)) continue;
    const targets = phones.map((p) => "/" + esc(p) + "/").join("、");
    items.push(`<div class="sound-detail"><button data-word-index="${index}" data-phone-word="${esc(word)}" lang="en">▶ ${esc(word)}</button>
      ${clear ? "和示范差异较大" : "建议回听"}<p>留意 ${targets}，再把这个词放回原句。</p></div>`);
  }
  return `<div class="sound-feedback"><b>音素匹配 ${Number(sounds.score)}%</b><span class="small muted">${prior}</span>
    ${items.join("")}${wordBreakdown(sounds, comparison)}</div>`;
}

function phrasingFeedback({ stress, phrasing }) {
  const line = (title, detail) => {
    if (!detail) return "";
    return `<div class="shadow-phrase">
      <b>${title}</b><span>${esc(detail.tip)}</span>
      <button type="button" data-phrase="${esc(detail.chunk)}" aria-label="慢听 ${esc(detail.chunk)}">▶ 慢听</button>
    </div>`;
  };
  return line("重音", stress) + line("断句", phrasing);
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

export function showResult(out, data, playChunk, signal, comparison) {
  const { result, recording, reference, history, previous, heard } = data;
  const change = previous?.last != null ? ` · 上次 ${Number(previous.last)}%` : "";
  const scores = result.review ? "" : ` · 词句最高 ${Number(history.best)}%${change}`;
  const chunk = !result.review && result.chunk;
  out.innerHTML = `<div class="shadow-verdict">
      <strong class="${result.passed ? "pass" : "retry"}">${verdict(result, reference)}</strong>
      <b>${result.review ? "词句暂不计分" : `词句匹配 ${Number(result.score)}%`}</b></div>
    <p class="small muted">第 ${Number(history.attempts)} 次${scores}</p>
    ${transcript(result, heard)}
    ${soundFeedback(result.sounds, previous, comparison)}
    ${phrasingFeedback(result.rhythm)}
    ${metrics(recording, reference)}
    <div class="shadow-tip">${esc(result.tip)}
      ${chunk ? "<button data-chunk>▶ 慢听这一段</button>" : ""}
    </div>`;
  if (chunk) $("[data-chunk]", out).onclick = () => playChunk(chunk);
  const list = $(".shadow-words", out);
  if (list)
    list.ontoggle = () => {
      if (list.open) list.scrollIntoView({ block: "nearest" });
    };
  const clips = [];
  for (const btn of out.querySelectorAll("[data-word-index]")) {
    if (comparison?.bind(btn, Number(btn.dataset.wordIndex))) continue;
    const { phoneWord, listenWord } = btn.dataset;
    btn.onclick = () => playChunk(phoneWord || listenWord);
    // 只预先合成可见的重点，展开逐词列表时不会把整句逐字塞进队列。
    if (phoneWord) clips.push(phoneWord);
  }
  if (chunk) clips.push(chunk);
  for (const btn of out.querySelectorAll("[data-phrase]")) {
    const phrase = btn.dataset.phrase;
    btn.onclick = () => playChunk(phrase);
    clips.push(phrase);
  }
  if (!result.review && coachEnabled() && data.text.length <= 500 && heard.length <= 500)
    offerCoach(out, coachInput(data), signal);
  out.hidden = false;
  return clips;
}

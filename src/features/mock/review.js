import { $, $$, esc, toast } from "../../core/dom.js";
import { selectedVoice } from "../../speech/index.js";
import { wavBlob } from "../../speech/wav.js";
import { gradeAnswer, verdicts } from "./grading.js";
import { checkSounds } from "./sounds.js";
import { bindReview } from "./second-opinion.js";

function soundFeedback({ checked, issues }, localVoice) {
  if (!checked) return "这次未能可靠判断发音。请核对转写和模型状态，或再答一次。";
  const summary = `已核对 ${checked} 个词`;
  if (!issues.length) return summary + "，这些词暂未发现明显的发音或重音问题。";
  return (
    summary +
    "，建议重点听下面的词。" +
    issues
      .map(({ word, tip, start }, i) => {
        const label = start != null ? (localVoice ? "对比" : "听我的") : "听示范";
        const action =
          start != null || localVoice
            ? `<button data-issue="${i}">▶ ${label} ${esc(word)}</button>`
            : `<b>${esc(word)}</b>`;
        return `<div class="mock-issue">${action}<span>${esc(tip)}</span></div>`;
      })
      .join("")
  );
}

export async function reviewReply({
  last,
  item,
  signal,
  samples,
  analysis,
  blob,
  work,
  advance,
  listen,
  replay,
  stop,
  retry,
}) {
  const { answer } = item;
  const localVoice = $("#speechSource").value === "kokoro";
  async function show(transcript, first) {
    const grade = gradeAnswer(item, transcript);
    const sounds = await checkSounds(samples, analysis, transcript, selectedVoice("you"), signal);
    signal.throwIfAborted();
    const corrected = transcript !== analysis.text;
    const points = grade.points
      .map(({ label, hit }) =>
        grade.status === "review"
          ? `<li>· ${esc(label)}</li>`
          : `<li class="${hit ? "matched" : "missing"}">${hit ? "✓" : "○"} ${esc(label)}</li>`,
      )
      .join("");
    work.innerHTML = `<div class="mock-review">
      <div class="row">
        <h3 id="mockVerdict" class="mock-verdict ${grade.status}" tabindex="-1">${verdicts[grade.status]}</h3>
        <button id="mockMine">▶ 听我的</button>
        <button id="mockEdit" aria-expanded="false" aria-controls="mockEditBox">校对转写</button>
      </div>
      <p id="mockHeard"><span class="muted small">${corrected ? "已校对" : "识别到"}</span> <span lang="en">${esc(transcript)}</span></p>
      <div id="mockEditBox" hidden>
        <label for="mockText">只改听错的词，发音会按原录音重新检查。</label>
        <textarea id="mockText" rows="2" maxlength="500" lang="en"></textarea>
        <button id="mockRecheck">重新评估</button>
      </div>
      <div class="mock-feedback">
        <h4>回答内容</h4>
        <div>
          <ul>${points}</ul>
          ${grade.reason ? `<p>${grade.reason}</p>` : ""}
          <small class="muted">按常见说法匹配要点，其他正确表达也可能漏判。</small>
          <div id="mockOpinion"></div>
        </div>
        <h4>发音与重音</h4>
        <div id="mockSounds">${soundFeedback(sounds, localVoice)}</div>
      </div>
      <div class="mock-example">
        <div class="row">
          <h3>参考回答</h3>
          <button id="mockModel">▶ 听示范</button>
          <button id="mockModelSlow">0.8× 慢听</button>
        </div>
        <p id="mockAnswer" lang="en">${esc(answer.en)}</p>
        <span class="muted">${esc(answer.zh)}</span>
      </div>
      <div class="row mock-nav">
        <button id="mockRetry">重答本题</button>
        <button id="mockNext" class="primary">${last ? "查看本轮结果" : "下一题 →"}</button>
      </div>
    </div>`;
    const next = $("#mockNext");
    next.onclick = () =>
      advance({
        status: grade.status,
        checked: sounds.checked,
        issues: sounds.issues.map((issue) => issue.word).join("、"),
      });
    $("#mockRetry").onclick = retry;
    $("#mockMine").onclick = (e) => replay(blob, e.currentTarget);
    $("#mockModel").onclick = () => listen(answer);
    $("#mockModelSlow").onclick = () => listen(answer, 0.8);
    $$("[data-issue]", work).forEach((button) => {
      const { word, start, end } = sounds.issues[button.dataset.issue];
      const playWord = () => listen({ en: word, who: "you" }, 0.85);
      button.onclick = () => {
        if (start == null) return playWord();
        const clip = samples.slice(Math.round(start * 16000), Math.round(end * 16000));
        replay(wavBlob(clip, 16000), button, localVoice ? playWord : undefined);
      };
    });
    const editor = $("#mockEditBox");
    const input = $("#mockText");
    const edit = $("#mockEdit");
    input.value = transcript;
    edit.onclick = () => {
      stop();
      editor.hidden = !editor.hidden;
      edit.setAttribute("aria-expanded", !editor.hidden);
      edit.textContent = editor.hidden ? "校对转写" : "收起校对";
      if (!editor.hidden) input.focus();
    };
    $("#mockRecheck").onclick = async (e) => {
      const text = input.value.trim();
      if (!/[a-z]{2}/i.test(text) || text.length > 500) return toast("请填写刚才说的英文，限 500 个字符。");
      const button = e.currentTarget;
      stop();
      input.disabled = button.disabled = next.disabled = edit.disabled = true;
      button.textContent = "正在重新评估…";
      try {
        await show(text, false);
      } catch {
        if (signal.aborted) return;
        input.disabled = button.disabled = next.disabled = edit.disabled = false;
        button.textContent = "重新评估";
        toast("复核失败，请重试。");
      }
    };
    bindReview($("#mockOpinion"), item.id, transcript, signal);
    $("#mockVerdict").focus({ preventScroll: true });
    const review = $(".mock-review");
    const header = $(".topbar").getBoundingClientRect();
    review.style.scrollMarginTop = Math.max(0, header.bottom) + 14 + "px";
    review.scrollIntoView({ block: "nearest" });
    // 窄屏上整张反馈卡可能比视口高。优先露出转写和答题判断。
    const hidden = review.getBoundingClientRect().top - header.bottom - 14;
    if (hidden < 0) window.scrollBy(0, hidden);
    if (first && !document.hidden) listen(answer);
  }
  await show(analysis.text, true);
}

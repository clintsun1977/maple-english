import { SCENARIOS } from "../../content/index.js";
import { answerHints } from "../../content/scenarios/answer-hints.js";
import { $, esc } from "../../core/dom.js";
import { progress, save } from "../../core/store.js";
import { dateKey } from "../../core/dates.js";
import { speak, prefetchSpeech } from "../../speech/index.js";
import { bindPractice } from "../shadow/practice.js";

// 用原对话的行号保存跟读成绩，两个入口可以接着练。问答不占每日新词额度。
export function renderInterview(scene, round, openScene) {
  const groups = SCENARIOS.filter((s) => s.cat === scene.cat).sort(
    (a, b) => Number(!!b.oral) - Number(!!a.oral),
  );
  const total = scene.lines.length / 2;
  const n = Number.isInteger(round) && round >= 1 && round <= total ? round : 1;
  const i = 2 * (n - 1);
  const [question, answer, followUp] = scene.lines.slice(i, i + 3);
  const next = groups[(groups.indexOf(scene) + 1) % groups.length];
  const hint = answerHints[scene.id]?.[n - 1];
  $("#dialog").innerHTML = `
    <div class="interview">
      <div class="row interview-head">
        <h2>考官问答</h2>
        <span id="qaRound" class="muted">第 ${n} / ${total} 问</span>
        <button id="qaScript">整段对话</button>
      </div>
      <select id="qaScene" aria-label="切换问答场景"></select>
      <progress aria-label="本组题号" value="${n}" max="${total}"></progress>
      <div class="qa-part">
        <h3>考官</h3>
        <div id="qaQuestion" class="qa-line" lang="en" tabindex="-1">${esc(question.en)}</div>
        <details><summary>查看中文</summary>${esc(question.zh)}</details>
        <div class="row">
          <button id="qaPlay">▶ 重听问题</button>
          <button id="qaSlow">0.8× 慢听</button>
        </div>
      </div>
      <div id="qaPrompt" class="qa-part">
        <h3>轮到你了</h3>
        <p>先用自己的话回答，再听一个参考说法。</p>
        ${hint ? `<details id="qaHint"><summary>答题提示</summary>${esc(hint)}</details>` : ""}
        <button class="primary" id="qaReveal" aria-controls="qaAnswer">听参考回答</button>
      </div>
      <div id="qaAnswer" class="qa-part" hidden>
        <h3>参考回答</h3>
        <div class="qa-line" lang="en" tabindex="-1">${esc(answer.en)}</div>
        <p class="muted">${esc(answer.zh)}</p>
        <div class="row">
          <button id="qaReplay">▶ 再听回答</button>
          <button id="qaSlowAnswer">0.8× 慢听</button>
          <button id="qaRecord" hidden>🎙 录音跟读</button>
        </div>
      </div>
      <div class="row qa-nav">
        <button id="qaPrev" ${n === 1 ? "disabled" : ""}>上一问</button>
        ${followUp ? "" : '<button id="qaAgain">重练本组</button>'}
        <button id="qaNext">${followUp ? "下一问" : "下一组"} →</button>
      </div>
      <small class="muted">原创模拟对话，回答仅供练习。</small>
    </div>`;
  const menu = $("#qaScene");
  for (const group of groups) {
    menu.add(new Option(group.title + "（" + group.lines.length / 2 + " 问）", group.id));
  }
  menu.value = scene.id;
  menu.onchange = () => openScene(menu.value + "/qa");
  $("#qaScript").onclick = () => {
    openScene(scene.id);
    $("#dialog").scrollIntoView({ block: "start" });
  };
  const play = (line, rate = 1) => speak(line.en, 1, { rate, who: line.who });
  $("#qaPlay").onclick = () => play(question);
  $("#qaSlow").onclick = () => play(question, 0.8);
  $("#qaReveal").onclick = () => {
    $("#qaPrompt").hidden = true;
    $("#qaAnswer").hidden = false;
    $("#qaAnswer .qa-line").focus({ preventScroll: true });
    play(answer);
    if (followUp) prefetchSpeech(followUp);
    $("#qaAnswer").scrollIntoView({ block: "nearest" });
  };
  $("#qaReplay").onclick = () => play(answer);
  $("#qaSlowAnswer").onclick = () => play(answer, 0.8);
  bindPractice($("#qaRecord"), {
    key: "scene:" + scene.id + ":" + (i + 1),
    text: answer.en,
    who: answer.who,
    upcoming: scene.lines.slice(i + 2, i + 4),
    onPass() {
      progress.sceneDone[scene.id] = dateKey();
      save();
    },
  });
  $("#qaPrev").onclick = () => openScene(scene.id + "/qa/" + (n - 1));
  $("#qaNext").onclick = () => openScene(followUp ? scene.id + "/qa/" + (n + 1) : next.id + "/qa");
  if (!followUp) $("#qaAgain").onclick = () => openScene(scene.id + "/qa");
  $("#qaQuestion").focus({ preventScroll: true });
  play(question);
  prefetchSpeech(answer, followUp);
}

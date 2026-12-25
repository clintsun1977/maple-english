import { $, $$, esc } from "../core/dom.js";
import { localServer } from "../core/device.js";
import { progress, today, save } from "../core/store.js";
import { rememberExample } from "../core/examples.js";
import { prefetchSpeech, speak, stopSpeech } from "../speech/index.js";
import { DICTATION, SCENARIOS } from "../content/index.js";
import { bindPractice } from "./shadow/practice.js";
// ---------- 听写 ----------
let dictLv = 1,
  dictPlays = 0,
  dictChecked = false;
// 听写三级随学习方向变化：生活为主时换成 日常短句 / 生活对话（情景台词）/ 新闻短句
const SCENE_LINES = (() => {
  const seen = new Set(),
    out = [];
  SCENARIOS.forEach((sc) =>
    sc.lines.forEach((l) => {
      if (l.en.split(/\s+/).length < 5 || seen.has(l.en)) return;
      seen.add(l.en);
      out.push({ en: l.en, zh: l.zh });
    }),
  );
  return out;
})();
function dictSets() {
  const L = (lv) => DICTATION.filter((d) => d.lv === lv);
  return progress.settings.focus === "life"
    ? [
        ["L1 日常短句", L(1), "1"],
        ["L2 生活对话", SCENE_LINES, "life2"],
        ["L3 新闻短句", L(2), "2"],
      ]
    : [
        ["L1 日常", L(1), "1"],
        ["L2 新闻短句", L(2), "2"],
        ["L3 新闻长句", L(3), "3"],
      ];
}
const dictKey = () => dictSets()[dictLv - 1][2];
const dictPos = () => progress.dictIdx[dictKey()] || 0;
const dictList = () => dictSets()[dictLv - 1][1];
const curDict = () => {
  const l = dictList();
  return l[dictPos() % l.length];
};
function renderDict() {
  const l = dictList();
  $("#dictProgress").textContent =
    `第 ${(dictPos() % l.length) + 1} / ${l.length} 句 · 今日 ${today().dict} 句`;
  const sets = dictSets();
  $$("#dictLevel button").forEach((b) => {
    b.textContent = sets[+b.dataset.lv - 1][0];
  });
  $("#dictPlays").textContent = `已听 ${dictPlays} 次`;
}
function dictPlay(mul) {
  dictPlays++;
  renderDict();
  speak(curDict().en, mul);
}
// 右侧按钮区：检查前后按钮数量相同、位置一一对应（播放↔再听，慢速↔慢速，检查↔跟读，空位↔错词，下一句不变）
let dictResultMode = false;
function renderDictDock() {
  // 显示答案前后都是 4 个位置：播放/再听、慢速、显示答案/空位、下一句，位置一一对应
  const dock = $("#dictDock"),
    d = curDict();
  const spacer = `<button class="dock-spacer" tabindex="-1" aria-hidden="true">＋</button>`;
  if (!dictResultMode) {
    dock.innerHTML = `<button class="big" id="dictPlay">▶ 播放</button><button id="dictSlow">🐢 慢速</button>
      <button class="primary" id="dictShow">显示答案</button><button id="dictNext">下一句 →</button>`;
    $("#dictPlay").onclick = () => dictPlay(1);
    $("#dictSlow").onclick = () => dictPlay(0.7);
    $("#dictShow").onclick = showDictResult;
  } else {
    dock.innerHTML = `<button class="big" id="dRe">🔊 再听</button><button id="dReSlow">🐢 慢速</button>
      ${spacer}<button id="dictNext">下一句 →</button>`;
    $("#dRe").onclick = () => speak(d.en);
    $("#dReSlow").onclick = () => speak(d.en, 0.7);
  }
  $("#dictNext").onclick = () => {
    progress.dictIdx[dictKey()] = dictPos() + 1;
    save();
    resetDict();
    dictPlay(1);
  };
}
function resetDict() {
  dictPlays = 0;
  dictChecked = false;
  dictResultMode = false;
  $("#dictResult").innerHTML =
    `<div class="dict-hint muted">点「播放」听句子，听清楚后点「显示答案」核对</div>`;
  renderDict();
  renderDictDock();
}
function showDictResult() {
  const d = curDict();
  dictResultMode = true;
  rememberExample(d.en);
  if (!dictChecked) {
    today().dict++;
    save();
    dictChecked = true;
  }
  $("#dictResult").innerHTML = `<div class="dict-answer">
    <div class="dict-en" title="点击再听">${esc(d.en)}</div>
    <div class="dict-zh">${esc(d.zh)}</div>
    <button data-shadow hidden>🎙 录音跟读</button></div>`;
  const next = dictList()[(dictPos() + 1) % dictList().length].en;
  bindPractice($("#dictResult [data-shadow]"), {
    key: "dict:" + dictKey() + ":" + (dictPos() % dictList().length),
    text: d.en,
    upcoming: [next],
  });
  $("#dictResult .dict-en").onclick = () => speak(d.en);
  if (!localServer) prefetchSpeech(next);
  renderDict();
  renderDictDock();
}

export function setDictFocus(focus) {
  dictLv = focus === "balanced" ? 1 : 2;
  $$("#dictLevel button").forEach((b) => b.classList.toggle("active", +b.dataset.lv === dictLv));
  resetDict();
}
export function initDict() {
  $("#dictLevel").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    dictLv = +b.dataset.lv;
    $$("#dictLevel button").forEach((x) => x.classList.toggle("active", x === b));
    stopSpeech();
    resetDict();
  });
}

export { renderDict };

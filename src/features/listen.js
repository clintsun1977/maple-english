import { $, $$, esc } from "../core/dom.js";
import { progress, today, save } from "../core/store.js";
import { rememberExample } from "../core/examples.js";
import { EXAMS, VOCAB_TOPICS, isExam } from "../content/topics.js";
import { prefetchSpeech, speak, stopSpeech } from "../speech/index.js";
import { bindPractice } from "./shadow/practice.js";
import { extraOf } from "./vocabulary/catalog.js";
import { sentenceHTML } from "./vocabulary/example.js";
import { examListening, listeningAudio, listeningIndex, normalListening } from "./listening-sets.js";

let source = "all";
let level = 1;
let set, position;
let dictPlays = 0;
let revealed = false;

const current = () => set.lines[position];
const next = () => set.lines[(position + 1) % set.lines.length];

function markActive(selector, test) {
  for (const b of $$(selector)) {
    const active = test(b);
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", active);
  }
}

function selectSet() {
  const exam = isExam(source);
  const selector = $("#dictScene");
  markActive("#dictSources button", (b) => b.dataset.source === source);
  selector.hidden = !exam;
  $("#dictLevel").hidden = exam;
  if (exam) {
    const options = examListening[source];
    set = options.find((s) => s.section === progress.dictSection?.[source]) || options[0];
    selector.replaceChildren(
      ...options.map((s) => new Option(s.title + "（" + s.lines.length + " 句）", s.section)),
    );
    selector.value = set.section;
  } else {
    const sets = normalListening(progress.settings.focus);
    set = sets[level - 1];
    markActive("#dictLevel button", (b) => {
      b.textContent = sets[+b.dataset.lv - 1].title;
      return +b.dataset.lv === level;
    });
  }
  position = listeningIndex(set, progress.dictIdx);
  resetDict();
}

function updateProgress() {
  $("#dictProgress").textContent = `第 ${position + 1} / ${set.lines.length} 句 · 今日 ${today().dict} 句`;
  $("#dictPlays").textContent = `已听 ${dictPlays} 次`;
}

// 刚切到听写时只读取已有录音，等用户点播后再安排下一句的合成。
function prepareClips() {
  prefetchSpeech(null, listeningAudio(current()), listeningAudio(next()));
}

function dictPlay(mul = 1) {
  dictPlays++;
  updateProgress();
  const { en, who } = listeningAudio(current());
  speak(en, mul, { who });
  prefetchSpeech(listeningAudio(next()));
}

function resetDict() {
  dictPlays = 0;
  revealed = false;
  const line = current();
  const context = $("#dictContext");
  context.hidden = !line.source;
  if (isExam(line.source)) {
    const title = line.source === "casi" ? "CASI" : "枪牌";
    const section = EXAMS[line.source].sections[line.section];
    const role = line.who === "them" ? "考官" : line.who === "you" ? "回答" : "词卡例句";
    context.textContent = [title, section, role].filter(Boolean).join(" · ");
  } else if (line.term) {
    context.textContent = VOCAB_TOPICS[line.source] + " · " + line.term.group;
  } else context.textContent = "";
  $("#dictResult").innerHTML =
    '<div class="dict-hint muted">点「播放」听句子，听清楚后点「显示答案」核对</div>';
  updateProgress();
  renderDictDock();
}

// 显示答案前后保持四个按钮的位置，方便固定位置点按。
function renderDictDock() {
  const dock = $("#dictDock");
  const play = revealed ? "dRe" : "dictPlay";
  const slow = revealed ? "dReSlow" : "dictSlow";
  const spacer = '<button class="dock-spacer" tabindex="-1" aria-hidden="true">＋</button>';
  dock.innerHTML = `<button class="big" id="${play}">${revealed ? "🔊 再听" : "▶ 播放"}</button>
    <button id="${slow}">🐢 慢速</button>
    ${revealed ? spacer : '<button class="primary" id="dictShow">显示答案</button>'}
    <button id="dictNext">下一句 →</button>`;
  $("#" + play).onclick = () => dictPlay();
  $("#" + slow).onclick = () => dictPlay(0.7);
  if (!revealed) $("#dictShow").onclick = showDictResult;
  $("#dictNext").onclick = () => {
    position = (position + 1) % set.lines.length;
    progress.dictIdx[set.key] = position;
    save();
    resetDict();
    dictPlay();
  };
}

function showDictResult() {
  const line = current();
  const word = line.term;
  const expansion = word?.tag === "chat" ? " · " + esc(extraOf(word).en) : "";
  revealed = true;
  rememberExample(line.en);
  today().dict++;
  save();
  $("#dictResult").innerHTML = `<div class="dict-answer">
    <div class="dict-en" lang="en" title="点击再听">${word ? sentenceHTML(word) : esc(line.en)}</div>
    <div class="dict-zh">${esc(line.zh)}</div>
    ${word ? `<div class="dict-term"><b lang="en">${esc(word.w)}</b>${expansion} · ${esc(word.zh)}</div>` : ""}
    <button data-shadow hidden>🎙 录音跟读</button></div>`;
  const upcoming = listeningAudio(next());
  bindPractice($("#dictResult [data-shadow]"), {
    key: line.key,
    text: line.en,
    who: line.who,
    pronounce: line.pronounce,
    upcoming: [upcoming],
  });
  $("#dictResult .dict-en").onclick = () => dictPlay();
  prefetchSpeech(upcoming);
  updateProgress();
  renderDictDock();
  if (matchMedia("(max-width: 600px)").matches) $("#dictResult").scrollIntoView({ block: "nearest" });
}

export function setDictFocus(focus) {
  source = "all";
  level = focus === "balanced" ? 1 : 2;
  selectSet();
}

export function renderDict(detail = "") {
  // 从别的页面返回时保留本题。切换用户或学习方向时 setDictFocus 会先重置。
  const requested = detail === "" ? source : isExam(detail) ? detail : "all";
  if (source !== requested || !set) {
    source = requested;
    selectSet();
  } else {
    if (revealed) rememberExample(current().en);
    updateProgress();
  }
  prepareClips();
  return source === "all" ? "" : source;
}

export function initDict() {
  $("#dictSources").onclick = (event) => {
    const button = event.target.closest("[data-source]");
    if (!button || button.dataset.source === source) return;
    stopSpeech();
    const route = renderDict(button.dataset.source);
    history.replaceState(null, "", route ? "#listen/" + route : "#listen");
  };
  $("#dictScene").onchange = (event) => {
    stopSpeech();
    progress.dictSection = { ...progress.dictSection, [source]: event.target.value };
    save();
    selectSet();
    prepareClips();
  };
  $("#dictLevel").onclick = (event) => {
    const button = event.target.closest("[data-lv]");
    if (!button || level === +button.dataset.lv) return;
    stopSpeech();
    level = +button.dataset.lv;
    selectSet();
    prepareClips();
  };
}

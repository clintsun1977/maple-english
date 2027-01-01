import { $, $$, esc } from "../../core/dom.js";
import { progress } from "../../core/store.js";
import { isExam } from "../../content/topics.js";
import { sensesFor } from "../../content/senses/index.js";
import { partCode, parts } from "../../content/pos/index.js";
import { rememberExample } from "../../core/examples.js";
import { prefetchCard, speak, stopSpeech } from "../../speech/index.js";
import { extraOf, keyOf, wordAudio } from "./catalog.js";
import { bindWordSounds } from "./word-sound.js";
import { bindPractice } from "../shadow/practice.js";

export function sentenceHTML(w, highlight = false) {
  if (!(w.section || w.group || highlight) || !w.w) return esc(w.ex);
  const text = w.ex.toLowerCase();
  const word = w.w.toLowerCase();
  let start = text.indexOf(word);
  while (
    highlight &&
    start >= 0 &&
    (/[a-z]/.test(text.charAt(start - 1)) || /[a-z]/.test(text.charAt(start + word.length)))
  ) {
    start = text.indexOf(word, start + 1);
  }
  if (start < 0) return esc(w.ex);
  const end = start + w.w.length;
  return (
    esc(w.ex.slice(0, start)) + "<mark>" + esc(w.ex.slice(start, end)) + "</mark>" + esc(w.ex.slice(end))
  );
}

export function playableSentenceHTML(w, highlight = false) {
  return `<span class="example-play" aria-hidden="true"></span> <span class="example-text">${sentenceHTML(w, highlight)}</span>`;
}

export function exampleHTML(w, id, exZh, highlight = false) {
  const origin = w.practiceLine
    ? '<div class="example-origin">发音练习句 · 练习把单词连起来读</div>'
    : w.source
      ? '<div class="example-origin">语料例句</div>'
      : "";
  const source =
    typeof w.source === "string" && w.source
      ? `<small class="example-credit">Tatoeba · ${esc(w.source)} ${w.source.startsWith("CC0") ? "" : ' · <a href="https://creativecommons.org/licenses/by/2.0/fr/" target="_blank" rel="noopener noreferrer">CC BY 2.0 FR</a>'}${w.exZh ? " · ManyThings.org/anki" : ""}</small>`
      : "";
  return `${origin}<button class="ex" id="${id}" lang="en" title="点击朗读例句">${playableSentenceHTML(w, highlight)}</button>
    ${exZh ? `<div class="ex-zh">${esc(exZh)}</div>` : ""}
    <div class="example-actions" id="${id}Actions">
      <button data-slow>0.8× 慢听</button>
      <button data-repeat aria-pressed="false" aria-live="polite" title="听一遍，停下来跟读，再听一遍。再次点击停止。">留白跟读</button>
      <button data-shadow hidden>🎙 录音跟读</button>
    </div>${source}`;
}

function pronounce(w, text) {
  const say = extraOf(w).say;
  return say ? text.replace(w.w, say) : text;
}

// 只有成对编排的口试词卡带原始行号。按行号选角色，避免乱序复习时问答串音。
export function exampleSpeaker(w) {
  if (!Number.isInteger(w.line) || !isExam(w.tag)) return;
  return w.line % 2 ? "you" : "them";
}

export function exampleLine(w) {
  return { en: pronounce(w, w.ex), who: exampleSpeaker(w) };
}

export function speakExample(w, rate = progress.settings.naturalExamples ? 1 : undefined, onPhase) {
  const { en, who } = exampleLine(w);
  return speak(en, { rate, onPhase, who });
}

const phases = { listen: "先听一遍", repeat: "轮到你读", again: "再听一遍" };

export function cardAudio(card, sentenceFirst = false) {
  if (!card) return [];
  const word = wordAudio(card);
  if (!card.ex) return [word];
  const sentence = exampleLine(card);
  return sentenceFirst ? [sentence, word] : [word, sentence];
}

// 词典收藏有时只有整词的共享语料，不重复标成几种不同用法。
function examplesFor(w) {
  return sensesFor(w).filter(({ ex }) => ex?.trim());
}

export function exampleButtons(w, id) {
  const examples = examplesFor(w);
  if (!examples.length) return '<button class="dock-spacer" tabindex="-1" aria-hidden="true">🔈</button>';
  if (examples.length === 1) return `<button type="button" id="${id}Play">🔈 例句</button>`;
  const buttons = examples.map(({ pos }) => {
    const [short, name] = parts[pos];
    return `<button type="button" data-example-pos="${pos}" aria-label="播放${name}例句" title="${name}例句">
      <span>${name.length > 3 ? short : name}</span><small>例句</small>
    </button>`;
  });
  return `<div class="example-choices" id="${id}Play" role="group" aria-label="按词性听例句">${buttons.join("")}</div>`;
}

// 固定操作栏不随页面移动。只滚动遮住例句的那一段距离，保留按钮位置。
function showExample(sentence, dock) {
  if (getComputedStyle(dock).position !== "fixed") return;
  const mobile = matchMedia("(max-width: 600px)").matches;
  const section = sentence.closest(".word-sense");
  if (!section && !(mobile && dock.closest(".layout-right"))) return;
  const top = $(".topbar").getBoundingClientRect().bottom + 8;
  const bottom = (mobile ? dock.getBoundingClientRect().top : innerHeight) - 8;
  let target = (section || sentence.closest(".flash")).getBoundingClientRect();
  if (target.height > bottom - top) {
    // 长卡片优先露出正在播放的句子和它下方的慢听、跟读按钮。
    const line = sentence.getBoundingClientRect();
    const actions = $("#" + sentence.id + "Actions").getBoundingClientRect();
    target = { top: line.top, bottom: Math.min(actions.bottom, line.top + bottom - top) };
  }
  if (target.top < top) window.scrollBy(0, target.top - top);
  else if (target.bottom > bottom) window.scrollBy(0, target.bottom - bottom);
}

// 翻卡、点例句原文和点操作栏里的词性共用同一组示范。词性切换本身只更新选中态。
export function bindCardAudio(el, w, id, upcoming, initial) {
  const control = $("#" + id + "Play");
  const buttons = control ? $$("[data-example-pos]", control) : [];
  const reading = bindWordSounds(el, w, initial, (pos) => {
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(button.dataset.examplePos === pos));
  });
  if (!$(".example-actions", el)) return { reading };
  const examples = examplesFor(w);
  if (!examples.length) return { reading };
  const more = examples.slice(1).map(({ ex }) => ({ en: pronounce(w, ex), defer: true }));
  const lines = [...more, ...upcoming];
  const selected = examples.find(({ pos }) => pos === reading.pos) || examples[0];
  let playExample;
  for (const [i, { pos, ex }] of examples.entries()) {
    // 其它词性的例句是独立示范，不继承考场对话中的角色。
    const primary = pos === partCode(w);
    const card = primary ? w : { ...w, ex, line: undefined };
    const key = primary ? "card:" + keyOf(w) : "sense:" + keyOf(w) + ":" + pos;
    const sentenceId = primary ? id : id + "-" + pos;
    const play = bindSentence(card, sentenceId, lines.slice(i), key, () => {
      if (examples.length > 1) reading.select(pos);
      rememberExample(ex);
    });
    function playFromDock() {
      play();
      if (control) showExample($("#" + sentenceId), control.closest(".dock"));
    }
    if (buttons[i]) buttons[i].onclick = playFromDock;
    if (selected.pos === pos) playExample = playFromDock;
  }
  rememberExample(selected.ex);
  if (!control) prefetchCard(exampleLine(w), ...lines);
  else if (!buttons.length) control.onclick = playExample;
  return { reading, playExample };
}

export function bindSentence(w, id, upcoming, key, select) {
  const actions = $("#" + id + "Actions");
  if (!actions) return;
  function play(rate, onPhase) {
    const result = speakExample(w, rate, onPhase);
    if (upcoming.length) prefetchCard(...upcoming);
    return result;
  }
  function playSelected() {
    select();
    play();
  }
  $("#" + id).onclick = playSelected;
  actions.addEventListener("click", select, true);
  $("[data-slow]", actions).onclick = () => play(0.8);
  const repeat = $("[data-repeat]", actions);
  repeat.onclick = async () => {
    if (repeat.getAttribute("aria-pressed") === "true") return stopSpeech();
    repeat.setAttribute("aria-pressed", "true");
    try {
      await play(undefined, (phase) => {
        repeat.textContent = "■ " + phases[phase];
      });
    } finally {
      repeat.textContent = "留白跟读";
      repeat.setAttribute("aria-pressed", "false");
    }
  };
  bindPractice($("[data-shadow]", actions), {
    key,
    text: w.ex,
    who: exampleSpeaker(w),
    upcoming,
    pronounce: (text) => pronounce(w, text),
  });
  return playSelected;
}

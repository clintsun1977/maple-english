import { $, esc } from "../../core/dom.js";
import { progress } from "../../core/store.js";
import { isExam } from "../../content/topics.js";
import { otherSenses } from "../../content/senses/index.js";
import { partCode } from "../../content/pos/index.js";
import { rememberExample } from "../../core/examples.js";
import { prefetchCard, speak, stopSpeech } from "../../speech/index.js";
import { extraOf, keyOf, wordAudio } from "./catalog.js";
import { bindPractice } from "../shadow/practice.js";
import { bindCoach } from "./coach.js";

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
  return `${origin}<button class="ex" id="${id}" lang="en" title="点击朗读例句">🔈 ${sentenceHTML(w, highlight)}</button>
    ${exZh ? `<div class="ex-zh">${esc(exZh)}</div>` : ""}
    <div class="example-actions" id="${id}Actions">
      <button data-slow>0.8× 慢听</button>
      <button data-repeat aria-pressed="false" aria-live="polite" title="听一遍，停下来跟读，再听一遍。再次点击停止。">留白跟读</button>
      <button data-shadow hidden>🎙 录音跟读</button>
      <button data-tip aria-expanded="false" aria-controls="${id}Tip">发音提示</button>
    </div>
    <div class="pronunciation-tip" id="${id}Tip" aria-live="polite" hidden></div>${source}`;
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

// 显示答案后依次准备其余用法和下一张卡。网页一次只合成一句，点播时优先播放所选的例句。
function followingAudio(w, upcoming) {
  const more = otherSenses(w)
    .filter(({ ex }) => ex)
    .map(({ ex }) => ({ en: pronounce(w, ex), defer: true }));
  return [...more, ...upcoming];
}

export function bindExample(w, id, upcoming, reading) {
  if (!$("#" + id + "Actions")) return;
  const dock = $("#" + id + "Play");
  const lines = followingAudio(w, upcoming);
  if (!dock) prefetchCard(exampleLine(w), ...lines);
  const examples = new Map();
  function add(card, pos, buttonId, next, key) {
    const play = bindSentence(card, buttonId, next, key, () => {
      reading.select(pos);
      rememberExample(card.ex);
    });
    examples.set(pos, { card, play });
  }
  add(w, partCode(w), id, lines, "card:" + keyOf(w));
  for (const [index, { pos, ex }] of otherSenses(w)
    .filter(({ ex }) => ex)
    .entries()) {
    // 其它词性的例句是独立示范，不继承考场对话中的角色。
    const example = { ...w, ex, line: undefined };
    add(example, pos, id + "-" + pos, lines.slice(index + 1), "sense:" + keyOf(w) + ":" + pos);
  }
  const current = () => examples.get(reading.pos) || examples.get(partCode(w));
  rememberExample(current().card.ex);
  if (dock)
    dock.onclick = () => {
      const { card, play } = current();
      rememberExample(card.ex);
      play();
    };
}

export function bindSentence(w, id, upcoming, key, select) {
  const actions = $("#" + id + "Actions");
  if (!actions) return;
  function play(rate, onPhase) {
    const result = speakExample(w, rate, onPhase);
    if (upcoming.length) prefetchCard(...upcoming);
    return result;
  }
  const button = $("#" + id);
  button.onclick = () => {
    select();
    play();
  };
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
  bindCoach($("[data-tip]", actions), $("#" + id + "Tip"), w.ex);
  bindPractice($("[data-shadow]", actions), {
    key,
    text: w.ex,
    who: exampleSpeaker(w),
    upcoming,
    pronounce: (text) => pronounce(w, text),
  });
  return play;
}

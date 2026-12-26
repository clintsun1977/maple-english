import { $, esc } from "../../core/dom.js";
import { progress } from "../../core/store.js";
import { speak, stopSpeech } from "../../speech/index.js";
import { extraOf, keyOf, pronunciation } from "./catalog.js";
import { bindPractice } from "../shadow/practice.js";
import { bindCoach } from "./coach.js";

export function sentenceHTML(w) {
  const start = w.section || w.group ? w.ex.toLowerCase().indexOf(w.w.toLowerCase()) : -1;
  if (start < 0) return esc(w.ex);
  const end = start + w.w.length;
  return (
    esc(w.ex.slice(0, start)) + "<mark>" + esc(w.ex.slice(start, end)) + "</mark>" + esc(w.ex.slice(end))
  );
}

export function exampleHTML(w, id) {
  const { exZh } = extraOf(w);
  return `<button class="ex" id="${id}" lang="en" title="点击朗读例句">🔈 ${sentenceHTML(w)}</button>
    ${exZh ? `<div class="ex-zh">${esc(exZh)}</div>` : ""}
    <div class="example-actions" id="${id}Actions">
      <button data-slow>0.8× 慢听</button>
      <button data-repeat aria-pressed="false" aria-live="polite" title="听一遍，停下来跟读，再听一遍。再次点击停止。">留白跟读</button>
      <button data-shadow hidden>🎙 录音跟读</button>
      <button data-tip aria-expanded="false" aria-controls="${id}Tip">发音提示</button>
    </div>
    <div class="pronunciation-tip" id="${id}Tip" aria-live="polite" hidden></div>`;
}

function pronounce(w, text) {
  const say = extraOf(w).say;
  return say ? text.replace(w.w, say) : text;
}

export function exampleText(w) {
  return pronounce(w, w.ex);
}

export function speakExample(w, rate = progress.settings.naturalExamples ? 1 : undefined, onPhase) {
  return speak(exampleText(w), 1, { rate, onPhase });
}

const phases = { listen: "先听一遍", repeat: "轮到你读", again: "再听一遍" };

export function cardAudio(card, sentenceFirst = false) {
  if (!card) return [];
  const word = pronunciation(card);
  if (!card.ex) return [word];
  const sentence = exampleText(card);
  return sentenceFirst ? [sentence, word] : [word, sentence];
}

export function bindExample(w, id, upcoming) {
  const actions = $("#" + id + "Actions");
  if (!actions) return;
  $("#" + id).onclick = $("#" + id + "Play").onclick = () => speakExample(w);
  $("[data-slow]", actions).onclick = () => speakExample(w, 0.8);
  const repeat = $("[data-repeat]", actions);
  repeat.onclick = async () => {
    if (repeat.getAttribute("aria-pressed") === "true") return stopSpeech();
    repeat.setAttribute("aria-pressed", "true");
    try {
      await speakExample(w, 1, (phase) => {
        repeat.textContent = "■ " + phases[phase];
      });
    } finally {
      repeat.textContent = "留白跟读";
      repeat.setAttribute("aria-pressed", "false");
    }
  };
  bindCoach($("[data-tip]", actions), $("#" + id + "Tip"), w.ex);
  bindPractice($("[data-shadow]", actions), {
    key: "card:" + keyOf(w),
    text: w.ex,
    upcoming,
    pronounce: (text) => pronounce(w, text),
  });
}

import { $, $$, esc } from "../../core/dom.js";
import { partCode, parts } from "../../content/pos/index.js";
import { partIpa } from "../../content/senses/sounds.js";
import { speak } from "../../speech/index.js";
import { pronunciation, wordAudio } from "./catalog.js";
import { bindReading, readingHTML, stopReading } from "./pronunciation-guide.js";
import { respell } from "./respell.js";

// 列表使用事件委托。保留原来的文本朗读入口，变音词另外携带指定的整词音标。
export function soundAttributes(w, pos) {
  const ipa = partIpa(w, pos);
  return `data-say="${esc(pronunciation(w))}"` + (ipa ? ` data-word-ipa="${esc(ipa)}"` : "");
}

export function playListWord(button, options) {
  const { wordIpa, say } = button.dataset;
  return speak(wordIpa ? { wordIpa } : say, options);
}

export function partButton(w, pos, compact = false) {
  if (!parts[pos]) return "";
  const [short, name] = parts[pos];
  const ipa = partIpa(w, pos);
  const label = `听${esc(w.w)}的${name}读音`;
  const text = `<span class="pos-name"><span lang="en">${short}</span>${compact ? "" : " " + name}</span>`;
  const phonetic = ipa ? `<span class="pos-ipa">/${esc(ipa)}/</span>` : "";
  return `<button type="button" class="word-pos" title="${label}" aria-label="${label}" data-read-pos="${pos}" ${soundAttributes(w, pos)}>${text}${phonetic}</button>`;
}

export function stressHTML(w, pos) {
  const ipa = partIpa(w, pos);
  if (!ipa) return "";
  const sounds = respell(ipa).flat();
  const index = sounds.findIndex((s) => s.strong);
  const spelling = sounds
    .map(({ text, strong }) => (strong ? `<strong>${esc(text)}</strong>` : esc(text)))
    .join("·");
  const hint = sounds.length > 1 && index >= 0 ? `<span>重读第 ${index + 1} 音节</span>` : "";
  return `<div class="sense-stress"><span lang="en">${spelling}</span>${hint}</div>`;
}

export function selectedPart(el) {
  return $('.word-line [data-read-pos][aria-pressed="true"]', el)?.dataset.readPos;
}

// 选择只属于当前词卡。翻面保留，换卡、切用户或打开查词弹窗不串用上一次的读音。
export function bindWordSounds(el, w, initial) {
  const buttons = $$("[data-read-pos]", el);
  let current = partCode(w);
  function select(pos) {
    const guide = $(".pronunciation-guide", el);
    if (guide && partIpa(w, current) !== partIpa(w, pos)) {
      stopReading(el);
      guide.outerHTML = readingHTML(w, pos);
      bindReading(el, w, pos);
    }
    current = pos;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.readPos === pos));
    }
  }
  function play() {
    return speak(wordAudio(w, current));
  }
  bindReading(el, w);
  if (buttons.length) select(buttons.some((b) => b.dataset.readPos === initial) ? initial : current);
  for (const button of buttons) {
    button.onclick = () => {
      select(button.dataset.readPos);
      play();
    };
  }
  return {
    get pos() {
      return current;
    },
    select,
    play,
  };
}

import { esc } from "../../core/dom.js";
import { speak, stopSpeech } from "../../speech/index.js";
import { wordAudio, extraOf } from "./catalog.js";
import { partIpa } from "../../content/senses/sounds.js";
import { customReading, respell } from "./respell.js";

function guideHTML(w, groups) {
  if (!groups.length) return "";
  const all = groups.flat();
  const stress = all.length > 1 && all.some((s) => s.strong);
  let index = 0;
  const pieces = groups
    .map((group) => {
      const syllables = group.map(({ text, strong, ipa }) => {
        const label = "第 " + ++index + " 个音节 " + text + (strong ? "，重读" : "");
        return `<button type="button" class="syllable" data-ipa="${esc(ipa)}" aria-label="${esc(label)}"><span lang="en">${strong ? `<strong>${esc(text)}</strong>` : esc(text)}</span></button>`;
      });
      return `<span class="pronunciation-part">${syllables.join('<span class="syllable-dot" aria-hidden="true">·</span>')}</span>`;
    })
    .join(" ");
  return `<div class="pronunciation-guide" role="group" aria-label="${esc(w.w)} 拆读">
    <div class="pronunciation-sounds">${pieces}</div>
    <div class="pronunciation-note" role="status">点音节听发音${stress ? " · 大写重读" : ""}</div>
    <div class="pronunciation-actions">
      <button type="button" class="pronunciation-sequence" aria-pressed="false" title="逐个慢读音节，再原速读一遍整词">▶ 逐音节读</button>
      <button type="button" class="pronunciation-slow" aria-label="0.7 倍速慢听整词">0.7× 慢听整词</button>
    </div>
  </div>`;
}

export function readingHTML(w, pos) {
  if (w.idiom) return "";
  const ipa = partIpa(w, pos) || extraOf(w).ipa;
  if (ipa) return guideHTML(w, respell(ipa));
  return w.tag === "mine" ? '<span class="pending-reading" hidden></span>' : "";
}

export function stopReading(el) {
  if (el.querySelector(".pronunciation-guide.is-active")) stopSpeech();
}

function bindGuide(guide, word) {
  const buttons = [...guide.querySelectorAll(".syllable")];
  const parts = buttons.map((b) => b.dataset.ipa);
  const sequence = guide.querySelector(".pronunciation-sequence");
  const slow = guide.querySelector(".pronunciation-slow");
  const note = guide.querySelector(".pronunciation-note");
  const hint = note.textContent;
  const label = sequence.textContent;
  let active;
  async function play(button) {
    if (button === sequence && sequence.getAttribute("aria-pressed") === "true") return stopSpeech();
    stopReading(guide.parentElement);
    const single = button.classList.contains("syllable") ? buttons.indexOf(button) : undefined;
    const timer = setTimeout(() => {
      note.textContent = "正在准备发音…";
    }, 350);
    const highlight = (index) => {
      clearTimeout(timer);
      const whole = index === parts.length;
      buttons.forEach((b, i) => b.classList.toggle("is-playing", whole || i === index));
      if (index === null) return;
      note.textContent = whole
        ? button === slow
          ? "慢听整词"
          : "原速读整词"
        : `第 ${index + 1} / ${parts.length} 个音节`;
    };
    // 用户可能连点不同的音节。过期的播放任务只能清理自己的状态。
    const reset = () => {
      if (active !== reset) return;
      active = null;
      highlight(null);
      note.textContent = hint;
      guide.classList.remove("is-active");
      sequence.setAttribute("aria-pressed", "false");
      sequence.textContent = label;
    };
    active = reset;
    guide.classList.add("is-active");
    if (button === sequence) {
      sequence.setAttribute("aria-pressed", "true");
      sequence.textContent = "■ 停止";
    }
    const options =
      button === slow
        ? { rate: 0.7, onPlayback: () => highlight(parts.length) }
        : { reading: { parts, single, onStep: highlight } };
    try {
      await speak(word, { ...options, onCancel: reset });
    } finally {
      reset();
    }
  }
  guide.onclick = (event) => {
    const button = event.target.closest("button");
    if (button) play(button);
  };
}

export function bindReading(el, w, pos) {
  const bind = () => {
    const guide = el.querySelector(".pronunciation-guide");
    if (guide) bindGuide(guide, wordAudio(w, pos));
  };
  const pending = el.querySelector(".pending-reading");
  if (!pending) return bind();
  // 计算期间可能已经翻卡、切到听词或改了输入，不能把上一个词的提示写回当前卡。
  customReading(w.w)
    .then((groups) => {
      if (!el.contains(pending)) return;
      const ipa = groups.map((word) => word.map((s) => s.ipa).join("")).join(" ");
      const note = ipa
        ? `<div class="ipa generated-ipa">/${esc(ipa)}/ <small>美式参考音标</small></div>`
        : "";
      pending.outerHTML = note + guideHTML(w, groups);
      bind();
    })
    .catch(() => pending.remove());
}

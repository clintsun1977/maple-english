import { esc } from "../../core/dom.js";
import { speak } from "../../speech/index.js";
import { pronunciation, extraOf } from "./catalog.js";
import { customReading, respell } from "./respell.js";

function guideHTML(w, groups) {
  if (!groups.length) return "";
  const all = groups.flat();
  const stress = all.length > 1 && all.some((s) => s.strong);
  const pieces = groups
    .map((group) => {
      const syllables = group.map(({ text, strong }) =>
        strong ? `<strong>${esc(text)}</strong>` : `<span>${esc(text)}</span>`,
      );
      return `<span class="pronunciation-part">${syllables.join('<span class="syllable-dot">·</span>')}</span>`;
    })
    .join(" ");
  const label = stress ? "大写重读" : all.length === 1 ? "单音节" : "分组读";
  return `<button type="button" class="pronunciation-guide" aria-label="${esc(w.w)}，${label}，0.7 倍速慢听完整发音">
    <span class="pronunciation-sounds" lang="en">${pieces}</span>
    <span class="pronunciation-note">${label}<span>▶ 0.7× 慢听</span></span>
  </button>`;
}

export function readingHTML(w) {
  if (w.idiom) return "";
  const ipa = extraOf(w).ipa;
  if (ipa) return guideHTML(w, respell(ipa));
  return w.tag === "mine" ? '<span class="pending-reading" hidden></span>' : "";
}

export function bindReading(el, w) {
  const bind = () => {
    const button = el.querySelector(".pronunciation-guide");
    if (button) button.onclick = () => speak(pronunciation(w), 1, { rate: 0.7 });
  };
  const pending = el.querySelector(".pending-reading");
  if (!pending) return bind();
  // 计算期间可能已经翻卡、切到听词或改了输入，不能把上一个词的提示写回当前卡。
  customReading(w.w)
    .then((groups) => {
      if (!el.contains(pending)) return;
      pending.outerHTML = guideHTML(w, groups);
      bind();
    })
    .catch(() => pending.remove());
}

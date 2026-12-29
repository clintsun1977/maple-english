import { esc } from "../../core/dom.js";
import { rememberExample } from "../../core/examples.js";
import { exampleHTML } from "./example.js";
import { ORIGINS } from "../../content/index.js";
import { partOfSpeech } from "../../content/pos/index.js";
import { extraOf, pronunciation } from "./catalog.js";
import { readingHTML } from "./pronunciation-guide.js";
// 俗语来源（中文介绍），显示在答案下方
const originHtml = (w) => {
  const o = w.idiom ? ORIGINS[w.w.toLowerCase()] : "";
  return o ? `<div class="origin"><span class="origin-h">📜 来源</span>${esc(o)}</div>` : "";
};
export function partHTML(w, compact = false) {
  const part = partOfSpeech(w);
  if (!part) return "";
  const [abbreviation, name] = part;
  return `<span class="word-pos" title="${name}"><span lang="en">${abbreviation}</span>${compact ? "" : " " + name}</span>`;
}

function listWord(w) {
  const x = extraOf(w);
  const ipa = x.ipa ? `<span class="muted small ipa-sm">${esc(x.ipa)}</span>` : "";
  const full = x.say ? `<small class="full-form">${esc(x.en)}</small>` : "";
  return `<span class="list-term"><b lang="en" data-say="${esc(pronunciation(w))}">${esc(w.w)}</b>${partHTML(w, true)}</span>${ipa}<span class="muted">${esc(w.zh)}${full}</span>`;
}

export function wordHTML(w) {
  const x = extraOf(w);
  let html = `<div class="word-line"><span lang="en" class="word${w.idiom ? " idiom" : ""}">${esc(w.w)}</span>${partHTML(w)}</div>`;
  if (x.ipa) html += `<div class="ipa">${esc(x.ipa)}</div>`;

  return html + readingHTML(w);
}
export function answerHTML(w, id) {
  const x = extraOf(w);
  let html = "";
  html += `<div class="zh">${esc(w.zh || "（未填写释义）")}</div>`;
  if (x.en) html += `<div class="en-def"><span class="tagpill">EN</span> ${esc(x.en)}</div>`;
  if (w.ex) html += exampleHTML(w, id);
  html += originHtml(w);
  if (w.ex) rememberExample(w.ex);

  return html;
}

export { listWord };

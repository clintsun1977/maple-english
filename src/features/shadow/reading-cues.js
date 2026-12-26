import { questionTone } from "../../speech/question.js";
import { wordSpans } from "./phone-units.js";
import { referenceGuide } from "./pitch-guide.js";

// 冷启动首屏给出可模仿的读法，示范的实测重音、走向一到就优先采用。预读提示不参与评分。
const light =
  /^(a|an|the|of|for|to|as|in|at|on|from|with|or|and|but|I|you|he|she|they|we|it|me|my|your|his|her|our|their|this|that|by|be|is|am|are|was|were|do|does|did|can|could|shall|should|would|will|have|has|how|what|who|when|where|why|which|please)$/i;

export function readingCues(text, reference) {
  const items = wordSpans(text).map(([word], index) => ({ index, word }));
  if (items.length < 2) return items;
  const measured = referenceGuide(text, reference);
  const cues = measured.length ? measured : items;
  if (!cues.some((w) => w.stress)) {
    const content = cues.filter((w) => !light.test(w.word));
    if (content.length > 2) content[0].stress = true;
    if (content.length) content.at(-1).stress = true;
  }
  if (!cues.at(-1).tone) {
    const ending = questionTone(text) || (/[.!]["”')]*$/.test(text.trim()) ? "fall" : null);
    if (ending) cues.at(-1).tone = ending;
  }
  return cues;
}

// 箭头是视觉标注，不改变原句、复制的文本、分词或跟读模型收到的内容。
export function renderReading(target, text, cues, buttons = new Map()) {
  let offset = 0;
  target.replaceChildren();
  for (const [i, span] of wordSpans(text).entries()) {
    const cue = cues?.[i];
    const tone = cue?.tone;
    const arrow = tone === "rise" || tone === "fall";
    if (!buttons.has(i) && !cue?.stress && !arrow) continue;
    const node = buttons.get(i) || document.createElement("span");
    node.textContent = span[0];
    node.classList.add("reading-word");
    if (cue?.stress) node.classList.add("reading-stress");
    if (cue?.difference) node.classList.add("reading-difference");
    if (arrow) node.dataset.tone = tone;
    const tips = [cue?.stress && "重读", arrow && (tone === "rise" ? "升调" : "降调")].filter(Boolean);
    if (tips.length) {
      node.title = tips.join("、");
      if (buttons.has(i))
        node.setAttribute("aria-label", node.getAttribute("aria-label") + "，" + node.title);
    }
    target.append(text.slice(offset, span.index), node);
    offset = span.index + span[0].length;
  }
  target.append(text.slice(offset));
}

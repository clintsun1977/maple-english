import { esc } from "../../core/dom.js";
import { dictionary, wordSpans } from "./phone-units.js";

// 教材中常练的音节。仅在实测目标的元音核数量相同时使用拼写分组，其他词用音标。
const syllables = new Map(
  [
    "gov·ern·ment",
    "fed·er·al",
    "an·nounced",
    "fund·ing",
    "hous·ing",
    "be·gin·ner",
    "walk·ing",
    "be·fore",
    "read·y",
    "be·tween",
    "stop·ping",
    "ap·point·ment",
    "re·ceipt",
    "de·ci·sion",
    "ex·am·in·er",
    "safe·ty",
    "li·cence",
    "li·cense",
    "pos·ses·sion",
    "am·mu·ni·tion",
    "snow·board",
    "in·struc·tor",
    "les·son",
    "con·trol",
    "bal·ance",
    "pres·sure",
  ].map((word) => [word.replaceAll("·", ""), word.split("·")]),
);
const endings = { rise: "句尾上扬 ↗", fall: "句尾下降 ↘", level: "句尾平稳 →" };

function hint(title, detail) {
  if (!detail?.tip || !detail.chunk) return "";
  return `<div class="shadow-phrase">
    <b>${title}</b><span>${esc(detail.tip)}</span>
    <button type="button" data-phrase="${esc(detail.chunk)}" aria-label="慢听 ${esc(detail.chunk)}">▶ 慢听</button>
  </div>`;
}

function row(mine, content) {
  return `<div class="rhythm-row${mine ? " mine" : ""}"><span>${mine ? "我的" : "示范"}</span><div lang="en">${content}</div></div>`;
}

function wordRows(plan, { lexical, stress }) {
  const entries = new Map();
  if (stress?.nucleus) entries.set(stress.index, stress);
  for (const item of lexical || []) if (!entries.has(item.index)) entries.set(item.index, item);
  const rows = [];
  for (const [index, item] of entries) {
    const word = plan?.[index];
    if (!Number.isInteger(index) || word?.word !== item.word || !word.ipa) continue;
    const vowels = dictionary([word]).filter((p) => p.nucleus);
    if (vowels.length < 2 || !vowels[item.nucleus - 1]) continue;
    const spelling = syllables.get(item.word.toLowerCase());
    const useSpelling = spelling?.length === vowels.length;
    const parts = useSpelling ? spelling : vowels.map((v) => "/" + v.phone + "/");
    const marks = (nucleus) =>
      parts
        .map((part, i) =>
          i + 1 === nucleus
            ? `<b>${esc(useSpelling ? part.toUpperCase() : part)}</b>`
            : `<span>${esc(part)}</span>`,
        )
        .join(" ");
    const mine = item.spokenNucleus ?? (item.similar ? item.nucleus : null);
    rows.push(`<div class="rhythm-lexical">
      <button type="button" data-rhythm-index="${index}" aria-label="对比 ${esc(item.word)} 的重音">▶ <span lang="en">${esc(item.word)}</span></button>
      <div>${row(false, marks(item.nucleus))}${row(true, mine ? marks(mine) : '<span lang="zh">重音位置不确定</span>')}</div>
    </div>`);
  }
  return rows.length
    ? `<section><h4>单词重音</h4><p class="rhythm-note">下划线标出重读音节或元音。点词先听自己，再听示范。</p>${rows.join("")}</section>`
    : "";
}

function sentenceRows(text, { prominence = [], boundaries = [] }) {
  if (!prominence.length && !boundaries.some((b) => b.demo >= 0.16 || b.pause >= 0.16)) return "";
  const spans = wordSpans(text);
  if (!spans.length) return "";
  const line = (mine) => {
    const marked = new Set(prominence.map((p) => (mine ? p.learnerIndex : p.index)));
    const pauses = new Map(boundaries.map((p) => [p.index, mine ? p.pause : p.demo]));
    let content = esc(text.slice(0, spans[0].index));
    for (const [i, span] of spans.entries()) {
      const word = esc(span[0]);
      content += marked.has(i) ? "<b>" + word + "</b>" : word;
      const separator = text.slice(span.index + span[0].length, spans[i + 1]?.index);
      const pause = pauses.get(i);
      if (pause >= 0.16)
        content +=
          esc(separator.trimEnd()) + `<span class="rhythm-break" lang="zh">│${pause.toFixed(1)} 秒</span> `;
      else content += esc(separator);
    }
    return row(mine, content);
  };
  return `<section><h4>句子轻重与停顿</h4>${line(false)}${line(true)}
    <p class="rhythm-note">下划线表示相邻词中更突出的词，竖线标记能定位的停顿。意思不同，重读位置也可以变。</p></section>`;
}

// 两条曲线独立去掉首尾等待，使用共同的半音刻度。无声、清辅音、跳频处断开。
export function pitchPath(contour) {
  if (!contour?.hz?.length) return "";
  const { hz, start = 0, end = hz.length - 1 } = contour;
  const points = hz.slice(start, end + 1);
  const valid = (v) => Number.isFinite(v) && v > 0;
  const sorted = points.filter(valid).sort((a, b) => a - b);
  if (sorted.length < 7) return "";
  const center = sorted[Math.floor(sorted.length / 2)];
  let run = [],
    path = "";
  const flush = () => {
    if (run.length >= 2) path += "M" + run.join("L");
    run = [];
  };
  for (const [i, value] of points.entries()) {
    if (!valid(value)) {
      flush();
      continue;
    }
    if (run.length && Math.abs(Math.log2(value / points[i - 1])) > 0.4) flush();
    const x = 6 + (388 * i) / (points.length - 1);
    const semitones = 12 * Math.log2(value / center);
    const y = 50 - 4.5 * Math.min(10, Math.max(-10, semitones));
    run.push(x.toFixed(1) + " " + y.toFixed(1));
  }
  flush();
  return path;
}

function pitchPanel(reference, recording) {
  const demo = pitchPath(reference?.contour);
  const mine = pitchPath(recording?.contour);
  if (!demo || !mine) return "";
  return `<section class="rhythm-contour"><h4>语调曲线</h4>
    <div class="rhythm-legend"><span>示范 ${endings[reference.ending] ?? ""}</span><span class="mine">我的 ${endings[recording.ending] ?? ""}</span></div>
    <svg viewBox="0 0 400 100" preserveAspectRatio="none" role="img" aria-label="从句首到句尾的相对音高。实线为示范，虚线为我的录音。">
      <line x1="0" x2="400" y1="50" y2="50" />
      <path d="${demo}" /><path class="mine" d="${mine}" />
    </svg>
    <p class="rhythm-note">从左到右是各自的朗读进度。看音高起伏，测不到音高处留空。</p>
  </section>`;
}

export function renderRhythm({ text, result, reference, recording }) {
  const { rhythm } = result;
  if (!rhythm || result.review || result.sounds?.score < 50) return "";
  const notices = hint("重音", rhythm.stress) + hint("断句", rhythm.phrasing);
  const words = wordRows(reference?.plan, rhythm);
  const sentence = sentenceRows(text, rhythm);
  const pitch = pitchPanel(reference, recording);
  const labels = [words && "重音", sentence && "断句", pitch && "语调曲线"].filter(Boolean);
  if (!labels.length) return notices;
  return (
    notices +
    `<details class="shadow-rhythm"><summary>查看${labels.join("、")}</summary>
    ${sentence}${pitch}${words}</details>`
  );
}

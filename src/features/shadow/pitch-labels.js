import { $ } from "../../core/dom.js";

const weak =
  /^(a|an|and|or|at|the|to|in|on|of|for|by|with|is|are|it|its|i|we|my|you|your|he|she|his|her|they|their|do|does|can|me|this|that|as|be|am|was|were)$/i;
const gap = 3;
const needed = (marks) => marks.reduce((sum, m) => sum + m.size + gap, -gap);

// 给每个词留出触摸宽度后，把挤在一起的词作为一组，整体靠近各自的实测时间。
function arrange(selected, width) {
  const used = needed(selected);
  const groups = [];
  let offset = 0;
  for (const mark of selected.sort((a, b) => a.index - b.index)) {
    const center = mark.x * width - offset - mark.size / 2;
    let group = { mean: center, items: [{ mark, offset }] };
    while (groups.length && groups.at(-1).mean > group.mean) {
      const prev = groups.pop();
      const n = prev.items.length,
        k = group.items.length;
      group = { mean: (prev.mean * n + group.mean * k) / (n + k), items: [...prev.items, ...group.items] };
    }
    groups.push(group);
    offset += mark.size + gap;
  }
  const positions = new Map();
  for (const { mean, items } of groups) {
    const shift = Math.max(0, Math.min(width - used, mean));
    for (const { mark, offset } of items) positions.set(mark.index, Math.round(shift + offset));
  }
  return positions;
}

// 窄屏保留原来的单行精选。宽屏先放实词，标注过密时先去掉会挤偏其它词的小词。
export function placeLabels(marks, available, wide) {
  const selected = wide ? marks.filter((m) => m.priority >= 2) : [];
  const width = Math.max(available, needed(selected));
  let positions = arrange(selected, width);
  const candidates = marks.filter((m) => !selected.includes(m)).sort((a, b) => b.priority - a.priority);
  for (const mark of candidates) {
    const trial = [...selected, mark];
    if (needed(trial) > width) continue;
    const next = arrange(trial, width);
    const displaced = trial.some((m) => {
      const x = m.x * width - m.size / 2;
      const change = Math.abs(next.get(m.index) - x);
      const prior = positions.has(m.index) ? Math.abs(positions.get(m.index) - x) : 0;
      return change > Math.max(prior + 1, m.size / 2 + 1);
    });
    if (displaced && mark.priority < 8) continue;
    positions = next;
    selected.push(mark);
  }
  return { width, positions };
}

function rank(item, flagged, last) {
  if (item.difference) return 9;
  if (flagged || item.adjustStress) return 8;
  if (item.stress) return 7;
  if (item.index === last) return 6;
  if (weak.test(item.word)) return item.tone ? 1 : 0;
  return item.tone ? 5 : 2;
}

const arrows = { rise: "↗", fall: "↘", level: "→" };
const tones = { rise: "升调", fall: "降调", level: "平调" };
export function labelWords(panel, plot, comparison, playChunk) {
  if (!plot.words.length) return;
  const labels = $(".pitch-labels", panel);
  const field = $(".pitch-field", panel);
  const scroll = $(".pitch-scroll", panel);
  const chart = $(".pitch-chart", panel);
  const marks = [];
  for (const item of plot.words) {
    const { index, word, tone, stress, difference } = item;
    const pair = comparison?.pair(index);
    const anchor = plot.anchors.find((a) => a.index === index);
    // 没有共用的音素峰值时，只用已验证的实际片段中点放置回听按钮，不判语调。
    const midpoint = (side) => pair && plot[side]?.position((pair[side][0] + pair[side][1]) / 2);
    const x = anchor?.x ?? item.demoX ?? midpoint("demo") ?? midpoint("mine");
    if (!Number.isFinite(x)) continue;
    const button = document.createElement("button");
    if (!comparison?.bind(button, index, true)) {
      if (!playChunk) continue;
      button.className = "pitch-demo-only";
      button.onclick = () => playChunk(word);
    }
    const flagged = button.hasAttribute("data-compare-word");
    // 原句的红色标记发音问题，这一行的红色只表示语调差异。
    delete button.dataset.compareWord;
    button.type = "button";
    button.lang = "en";
    button.textContent = word;
    button.dataset.pitchIndex = index;
    if (tone) button.dataset.arrow = arrows[tone];
    if (stress) button.classList.add("pitch-strong");
    if (difference) button.classList.add("pitch-difference");
    const note = [
      word,
      stress && "重读",
      tones[tone],
      difference && "与示范差异较大",
      pair ? "先听我的录音，再听示范" : "只慢听示范",
    ]
      .filter(Boolean)
      .join("，");
    button.setAttribute("aria-label", note);
    labels.append(button);
    const rule = document.createElement("i");
    rule.className = "pitch-mark";
    rule.style.left = x * 100 + "%";
    field.append(rule);
    marks.push({ index, x, button, rule, pair, priority: rank(item, flagged, plot.words.length - 1) });
  }
  if (!marks.length) return;
  labels.classList.add("interactive");
  function layout() {
    const available = scroll.clientWidth - (chart.clientWidth - labels.clientWidth);
    if (available <= 0) return;
    for (const m of marks) m.size = Math.min(available, Math.ceil(m.button.getBoundingClientRect().width));
    const { width, positions } = placeLabels(marks, available, scroll.clientWidth >= 480);
    chart.style.width = "calc(100% + " + (width - available) + "px)";
    panel.classList.toggle("pitch-pan", width > available);
    for (const { index, button, rule } of marks) {
      const left = positions.get(index);
      button.style.left = (left ?? 0) + "px";
      button.style.visibility = left == null ? "hidden" : "visible";
      rule.hidden = left == null;
    }
    const demoOnly = marks.some((m) => !m.pair && positions.has(m.index));
    $(".pitch-tap", panel).textContent = demoOnly
      ? "点词对比发音，点线下划的词只慢听示范。"
      : "点词对比发音。";
  }
  layout();
  const observer = new ResizeObserver(layout);
  observer.observe(scroll);
  let active;
  function follow(side, time, x) {
    const next = side && marks.find((m) => m.pair && time >= m.pair[side][0] && time <= m.pair[side][1]);
    if (next !== active) {
      active?.button.removeAttribute("aria-current");
      active = next;
      if (active) active.button.setAttribute("aria-current", "true");
    }
    if (side && panel.classList.contains("pitch-pan")) {
      const cursor = field.offsetLeft + x * field.clientWidth;
      if (cursor < scroll.scrollLeft || cursor > scroll.scrollLeft + scroll.clientWidth - 12)
        scroll.scrollLeft = Math.max(0, cursor - 0.22 * scroll.clientWidth);
    }
  }
  return { follow, disconnect: () => observer.disconnect() };
}

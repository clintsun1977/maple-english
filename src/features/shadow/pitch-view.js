import { $, esc } from "../../core/dom.js";
import { labelWords } from "./pitch-labels.js";

const endings = { rise: "句尾上扬 ↗", fall: "句尾下降 ↘", level: "句尾平稳 →" };

const toneNames = { rise: "升调 ↗", fall: "降调 ↘", level: "平调 →" };
const readings = { rise: "上扬了", fall: "下降了", level: "读平了" };

function coaching(words) {
  const tips = [];
  const names = (list) => list.map((w) => `<b lang="en">${esc(w.word)}</b>`).join("、");
  const stressed = words.filter((w) => w.stress);
  if (stressed.length) tips.push(`<div><strong>重读</strong>${names(stressed)}</div>`);
  const focus = !stressed.length && !words.some((w) => w.adjustStress) && words.find((w) => w.nucleus);
  for (const item of words) {
    if (item.adjustStress || item === focus)
      tips.push(`<div><strong>词内重音</strong>${names([item])} 重读第 ${item.nucleus} 个元音</div>`);
    if (item.difference) {
      const tip = item.height
        ? item.height > 0
          ? "读得偏低，试着抬高一点"
          : "读得偏高，试着压低一点"
        : `这次${readings[item.difference]}，${item.entering ? "进入这个词时" : "试试"}${toneNames[item.tone]}`;
      tips.push(`<div class="pitch-difference"><strong>再练</strong>${names([item])} ${tip}</div>`);
    }
  }
  for (const dir of ["rise", "fall"]) {
    const group = words.filter((w) => w.tone === dir && !w.difference);
    if (group.length) tips.push(`<div><strong>${toneNames[dir]}</strong>${names(group)}</div>`);
  }
  return tips.length ? `<div class="pitch-tips">${tips.join("")}</div>` : "";
}

function highlighted(plot) {
  if (!plot.mine) return "";
  const areas = plot.words
    .filter((w) => w.highlight)
    .map(
      ({ index, highlight: [left, right] }) =>
        `<rect data-pitch-region="${index}" x="${400 * left}" y="0" width="${400 * (right - left)}" height="100"/>`,
    )
    .join("");
  if (!areas) return "";
  return `<defs><clipPath id="pitchDiff">${areas}</clipPath></defs>
    <g clip-path="url(#pitchDiff)" class="pitch-difference">
    <rect width="400" height="100" fill="currentColor" opacity="0.10"/>
    <use href="#pitchMine"/></g>`;
}

export function pitchPanel({ reference, recording }, plot) {
  if (!plot) return '<p class="small muted">这次没测到稳定的音高，暂时无法画出语调曲线。</p>';
  const { demo, mine, anchors } = plot;
  const legend = (side, title, audio) =>
    plot[side]
      ? `<button type="button" class="pitch-key ${side}" data-track="${side}" aria-pressed="false" aria-label="播放${title}并查看语调">
      <span>${title}</span> ${endings[audio.ending] || (Number.isFinite(audio.duration) ? audio.duration.toFixed(1) + " 秒" : "")}</button>`
      : "";
  const shape = (track, side) =>
    track ? `<path class="${side}" ${side === "mine" ? 'id="pitchMine"' : ""} d="${track.d}"/>` : "";
  const dot = (track, side) =>
    track ? `<i class="pitch-end ${side}" style="left:${track.last.x / 4}%;top:${track.last.y}%"></i>` : "";
  const label = demo && mine ? "蓝色实线为示范，橙色虚线为我的录音" : demo ? "示范" : "我的录音";
  const note =
    !demo || !mine
      ? (demo ? "我的录音" : "示范") + "未测到稳定音高，仅显示一条线。"
      : "中线代表各自这句话的中间音高，测不到音高处留空。";
  return `<section class="rhythm-contour">
    <div class="pitch-title"><h4>语调曲线</h4><span>${anchors.length ? "按单词对齐" : "按朗读进度"} · 相对音高</span></div>
    <div class="pitch-keys">${legend("demo", "示范", reference)}${legend("mine", "我的", recording)}</div>
    <div class="pitch-scroll"><div class="pitch-chart">
      <div class="pitch-axis" aria-hidden="true"><span>高</span><span>中</span><span>低</span></div>
      <div class="pitch-field">
        <svg viewBox="0 0 400 100" preserveAspectRatio="none" role="img" aria-label="从开头到结尾的音高起伏，${label}。">
          <line x1="0" x2="400" y1="15" y2="15"/>
          <line x1="0" x2="400" y1="50" y2="50"/>
          <line x1="0" x2="400" y1="85" y2="85"/>
          ${shape(demo, "demo")}<g class="mine">${shape(mine, "mine")}</g>${highlighted(plot)}
        </svg>
        ${dot(demo, "demo")}${dot(mine, "mine")}
        <div class="pitch-cursor" hidden></div>
      </div>
      <div class="pitch-labels"><span>开头</span><span>中间</span><span>结尾</span></div>
    </div></div>
    ${coaching(plot.words)}
    <p class="pitch-caption"><span class="pitch-swipe">左右滑动看全句。</span><span class="pitch-tap">点词对比发音。</span>${plot.words.some((w) => w.difference) ? "红色表示语调差异较大。" : ""}${note}</p>
  </section>`;
}

// 播放头和绘图使用同一个时间映射。读取实际媒体时间，变速、开头静音、暂停都不会令它走快。
export function bindPitch(out, plot, comparison, signal, stopPlayback, playChunk) {
  const panel = $(".rhythm-contour", out);
  if (!panel) return;
  const labels = labelWords(panel, plot, comparison, playChunk);
  const cursor = $(".pitch-cursor", panel);
  let frame;
  function stop() {
    cancelAnimationFrame(frame);
    cursor.hidden = true;
    labels?.follow();
    panel.removeAttribute("data-playing");
    for (const button of panel.querySelectorAll("[data-track]")) button.setAttribute("aria-pressed", "false");
  }
  signal.addEventListener(
    "abort",
    () => {
      labels?.disconnect();
      stop();
    },
    { once: true },
  );
  for (const button of panel.querySelectorAll("[data-track]")) {
    const side = button.dataset.track;
    button.onclick = () => {
      if (panel.dataset.playing === side) stopPlayback();
      else $(side === "demo" ? "#shadowDemo" : "#shadowMine").click();
    };
  }
  function follow(side, audio) {
    if (signal.aborted || !plot[side]) return;
    stop();
    panel.dataset.playing = side;
    $(`[data-track="${side}"]`, panel).setAttribute("aria-pressed", "true");
    cursor.hidden = false;
    function update() {
      if (signal.aborted || audio.ended || audio.paused) return stop();
      const position = plot[side].position(audio.currentTime);
      cursor.style.left = 100 * position + "%";
      labels?.follow(side, audio.currentTime, position);
      frame = requestAnimationFrame(update);
    }
    update();
  }
  return { stop, follow };
}

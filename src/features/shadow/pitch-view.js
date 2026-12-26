import { $ } from "../../core/dom.js";

const endings = { rise: "句尾上扬 ↗", fall: "句尾下降 ↘", level: "句尾平稳 →" };

export function pitchPanel({ reference, recording }, plot) {
  if (!plot) return '<p class="small muted">这次没测到稳定的音高，暂时无法画出语调曲线。</p>';
  const { demo, mine, anchors } = plot;
  const legend = (side, title, audio) =>
    plot[side]
      ? `<button type="button" class="pitch-key ${side}" data-track="${side}" aria-pressed="false" aria-label="播放${title}并查看语调">
      <span>${title}</span> ${endings[audio.ending] || (Number.isFinite(audio.duration) ? audio.duration.toFixed(1) + " 秒" : "")}</button>`
      : "";
  const shape = (track, side) => (track ? `<path class="${side}" d="${track.d}"/>` : "");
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
    <div class="pitch-chart">
      <div class="pitch-axis" aria-hidden="true"><span>高</span><span>中</span><span>低</span></div>
      <div class="pitch-field">
        <svg viewBox="0 0 400 100" preserveAspectRatio="none" role="img" aria-label="从开头到结尾的音高起伏，${label}。">
          <line x1="0" x2="400" y1="15" y2="15"/>
          <line x1="0" x2="400" y1="50" y2="50"/>
          <line x1="0" x2="400" y1="85" y2="85"/>
          ${shape(demo, "demo")}${shape(mine, "mine")}
        </svg>
        ${dot(demo, "demo")}${dot(mine, "mine")}
        <div class="pitch-cursor" hidden></div>
      </div>
      <div class="pitch-labels"><span>开头</span><span>中间</span><span>结尾</span></div>
    </div>
    <p class="pitch-caption">${note}</p>
  </section>`;
}

// 词在图上的位置取自两条曲线共用的音素时间。按实际文字宽度稀疏取样，避免手机上相互覆盖。
function labelWords(panel, anchors, comparison) {
  if (!anchors.length || !comparison) return;
  const labels = $(".pitch-labels", panel);
  const field = $(".pitch-field", panel);
  const marks = [];
  for (const { index, word, x } of anchors) {
    const button = document.createElement("button");
    if (!comparison.bind(button, index, true)) continue;
    button.type = "button";
    button.lang = "en";
    button.textContent = word;
    button.dataset.pitchIndex = index;
    button.setAttribute("aria-label", "对比 " + word + "，先听我的录音，再听示范");
    labels.append(button);
    const rule = document.createElement("i");
    rule.className = "pitch-mark";
    rule.style.left = x * 100 + "%";
    field.append(rule);
    const weak =
      /^(a|an|and|or|at|the|to|in|on|of|for|by|with|is|are|it|its|i|we|my|you|your|he|she|his|her|they|their)$/i.test(
        word,
      );
    marks.push({ x, button, rule, weak });
  }
  if (!marks.length) return;
  labels.classList.add("interactive");
  $(".pitch-caption", panel).textContent = "点词对比发音。中线是各自的中间音高，空白处未测到音高。";
  function layout() {
    const width = labels.clientWidth;
    if (!width) return;
    const used = [];
    // 优先标出读音需复核的词，再选句尾和句首的实词，余下空间补短词。
    const candidates = marks
      .slice()
      .reverse()
      .sort((a, b) => Number(a.weak) - Number(b.weak));
    const head = candidates.findLastIndex((m) => !m.weak);
    if (head > 1) candidates.splice(1, 0, candidates.splice(head, 1)[0]);
    candidates.sort(
      (a, b) =>
        Number(b.button.hasAttribute("data-compare-word")) -
        Number(a.button.hasAttribute("data-compare-word")),
    );
    for (const { button, rule, x } of candidates) {
      const size = button.offsetWidth;
      const left = Math.min(width - size, Math.max(0, x * width - size / 2));
      const right = left + size;
      const skip = used.some(([lo, hi]) => right + 6 > lo && left < hi + 6);
      button.style.left = left + "px";
      button.style.visibility = skip ? "hidden" : "visible";
      rule.hidden = skip;
      if (!skip) used.push([left, right]);
    }
  }
  layout();
  const observer = new ResizeObserver(layout);
  observer.observe(labels);
  return observer;
}

// 播放头和绘图使用同一个时间映射。读取实际媒体时间，变速、开头静音、暂停都不会令它走快。
export function bindPitch(out, plot, comparison, signal, stopPlayback) {
  const panel = $(".rhythm-contour", out);
  if (!panel) return;
  const observer = labelWords(panel, plot.anchors, comparison);
  const cursor = $(".pitch-cursor", panel);
  let frame;
  function stop() {
    cancelAnimationFrame(frame);
    cursor.hidden = true;
    panel.removeAttribute("data-playing");
    for (const button of panel.querySelectorAll("[data-track]")) button.setAttribute("aria-pressed", "false");
  }
  signal.addEventListener(
    "abort",
    () => {
      observer?.disconnect();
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
      cursor.style.left = 100 * plot[side].position(audio.currentTime) + "%";
      frame = requestAnimationFrame(update);
    }
    update();
  }
  return { stop, follow };
}

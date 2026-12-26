import { pitchGuide } from "./pitch-guide.js";

// 以各自的中位音高为零点，纵轴用同一套半音刻度。无声区和超过 4.8 半音的跳变单独断开。
function trace(contour) {
  if (!contour?.hz?.length) return;
  const { hz, start = 0, end = hz.length - 1, perSecond = 50 } = contour;
  const values = hz.slice(start, end + 1);
  const valid = (v) => Number.isFinite(v) && v > 0;
  const ordered = values.filter(valid).sort((a, b) => a - b);
  if (ordered.length < 7 || !(perSecond > 0)) return;
  const middle = ordered[Math.floor(ordered.length / 2)];
  const runs = [];
  let run = [];
  for (const [i, value] of values.entries()) {
    if (!valid(value)) {
      run = [];
      continue;
    }
    const pitch = 12 * Math.log2(value / middle);
    if (!run.length || Math.abs(pitch - run.at(-1).pitch) > 4.8) {
      run = [];
      runs.push(run);
    }
    run.push({ t: i / (values.length - 1), pitch });
  }
  // 三点低通平滑只在连续有声音段内生效，保留端点和停顿。
  const segments = runs
    .filter((group) => group.length >= 2)
    .map((group) =>
      group.map(({ t, pitch }, i) => ({
        t,
        pitch:
          i === 0 || i === group.length - 1
            ? pitch
            : (group[i - 1].pitch + 2 * pitch + group[i + 1].pitch) / 4,
      })),
    );
  if (!segments.length) return;
  return { segments, middle, fraction: (seconds) => (seconds * perSecond - start) / (values.length - 1) };
}

// 仅用双方匹配到的同一个音素标记词的位置。优先选重读元音，重复出现的词按原句序号区分。
function landmarks({ result, reference }, demo, mine) {
  const sounds = result?.sounds;
  if (!demo || !mine || result?.review || !(sounds?.score >= 65)) return [];
  const best = new Map();
  for (const { index, word, nucleus, primary, refTime, userTime } of sounds?.alignment || []) {
    if (!Number.isInteger(index) || reference.plan?.[index]?.word !== word) continue;
    const a = demo.fraction(refTime);
    const b = mine.fraction(userTime);
    if (!(a > 0 && a < 1 && b > 0 && b < 1) || Math.abs(a - b) > 0.25) continue;
    const priority = !nucleus ? 0 : nucleus === primary ? 2 : 1;
    if (!best.has(index) || priority > best.get(index).priority)
      best.set(index, { index, word, priority, demo: a, mine: b, x: (a + b) / 2 });
  }
  const anchors = [];
  for (const p of best.values()) {
    const last = anchors.at(-1);
    if (last && (p.index <= last.index || p.demo <= last.demo || p.mine <= last.mine)) continue;
    anchors.push(p);
  }
  return anchors.length >= 2 ? anchors : [];
}

function mapTime(anchors, side) {
  const knots = [{ [side]: 0, x: 0 }, ...anchors, { [side]: 1, x: 1 }];
  return (t) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    const next = knots.findIndex((point) => point[side] >= t);
    const a = knots[next - 1],
      b = knots[next];
    return a.x + ((b.x - a.x) * (t - a[side])) / (b[side] - a[side]);
  };
}

const point = (x, y) => x.toFixed(2) + " " + y.toFixed(2);
function line(track, scale, anchors, side) {
  if (!track) return;
  const position = mapTime(anchors, side);
  let d = "",
    last;
  for (const group of track.segments) {
    const coords = group.map(({ t, pitch }) => ({
      x: 400 * position(t),
      y: 50 - 44 * Math.max(-1, Math.min(1, pitch / scale)),
    }));
    d += "M" + point(coords[0].x, coords[0].y);
    for (let i = 1; i < coords.length - 1; i++) {
      const a = coords[i],
        b = coords[i + 1];
      d += "Q" + point(a.x, a.y) + " " + point((a.x + b.x) / 2, (a.y + b.y) / 2);
    }
    last = coords.at(-1);
    d += "L" + point(last.x, last.y);
  }
  return { d, last, middle: track.middle, position: (seconds) => position(track.fraction(seconds)) };
}

export function pitchPlot(data) {
  const demo = trace(data.reference?.contour);
  const mine = trace(data.recording?.contour);
  if (!demo && !mine) return;
  const anchors = landmarks(data, demo, mine);
  // 为轻微起伏保留可见空间，单个不可靠的极端峰值不压扁其余曲线。
  const levels = [demo, mine]
    .flatMap((track) => track?.segments.flatMap((group) => group.map((p) => Math.abs(p.pitch))) || [])
    .sort((a, b) => a - b);
  const scale = Math.min(12, Math.max(4, Math.ceil(levels[Math.floor(levels.length * 0.98)] + 0.5)));
  const plot = {
    anchors,
    scale,
    demo: line(demo, scale, anchors, "demo"),
    mine: line(mine, scale, anchors, "mine"),
  };
  plot.words = pitchGuide(data, plot);
  return plot;
}

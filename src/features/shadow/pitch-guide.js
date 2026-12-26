import { dictionary, wordSpans } from "./phone-units.js";
import { align, distance } from "./phone-alignment.js";
import { compareAccents } from "./accents.js";

const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const direction = (delta) => (delta >= 2 ? "rise" : delta <= -2 ? "fall" : "level");

// 坐标始终来自这一侧的原始音频。取词级模型的边界，缺失时由同词的音素峰值定界。
function interval(audio, item, times, peaks) {
  const rating = audio.ratings?.[item.index];
  if (rating && (rating.text !== item.word || rating.omitted || rating.present_prob < 0.8)) return;
  if (times && !times.length) return;
  const start = rating?.start ?? (times?.[0] ?? peaks[0]) - 0.08;
  const end = rating?.end ?? (times?.at(-1) ?? peaks.at(-1)) + 0.12;
  if (!(end > start && end - start <= 3) || peaks.some((t) => t < start - 0.06 || t > end + 0.06)) return;
  if (audio.contour.gaps?.some((g) => g.duration >= 0.35 && g.start >= start && g.end <= end)) return;
  return [Math.max(0, start), end];
}

// 同一个元音附近取连续有声帧。清辅音、停顿、八度误检两侧不能相连。
function measure(audio, track, range, time) {
  const { hz, perSecond = 50 } = audio.contour;
  const center = Math.floor(time * perSecond);
  const left = Math.max(0, Math.floor(range[0] * perSecond), center - 7);
  const right = Math.min(hz.length, Math.ceil(range[1] * perSecond), center + 12);
  const tones = [];
  let run = [];
  for (let i = left; i < right; i++) {
    const value = 12 * Math.log2(hz[i] / track.middle);
    if (!Number.isFinite(value) || Math.abs(value) > 10) {
      run = [];
      continue;
    }
    if (!run.length || Math.abs(value - run.at(-1).value) > 4.8) {
      run = [];
      tones.push(run);
    }
    run.push({ value, i });
  }
  const group = tones.find((s) => s.length >= 3 && s[0].i <= center + 2 && s.at(-1).i >= center - 2);
  if (!group) return;
  const values = group.map((p) => p.value);
  const near = group.filter((p) => Math.abs(p.i - center) <= 3).map((p) => p.value);
  if (near.length < 3) return;
  const level = median(near);
  const delta = median(values.slice(-3)) - median(values.slice(0, 3));
  // 低于 120 ms 的元音只用来比较相邻词的落差。
  const steady = near.length >= 5 && Math.max(...near) - Math.min(...near) < 3;
  return { level, steady, delta: group.length >= 6 && Math.abs(delta) <= 9 ? delta : null };
}

// 同一个词有两个以上对齐的元音时，可分别观察首尾元音。
// 中间的清辅音会使连续音高断开，不跨空白插值，也不拿相邻词的音做比较。
function vowelChange(audio, track, range, first, last) {
  if (last - first < 0.1 || last - first > 0.65) return;
  const { hz, perSecond = 50 } = audio.contour;
  const start = Math.max(0, Math.floor(Math.max(range[0], first - 0.12) * perSecond));
  const end = Math.min(hz.length, Math.ceil(Math.min(range[1], last + 0.12) * perSecond));
  const groups = [];
  for (let i = start; i + 2 < end; i++) {
    const values = hz.slice(i, i + 3).map((h) => 12 * Math.log2(h / track.middle));
    if (
      values.every((v) => Number.isFinite(v) && Math.abs(v) <= 8) &&
      Math.max(...values) - Math.min(...values) <= 2
    )
      groups.push({ time: (i + 1) / perSecond, level: median(values) });
  }
  const head = groups[0],
    tail = groups.at(-1);
  if (!head || head.time > first + 0.04 || tail.time < last - 0.04 || tail.time - head.time < 0.1) return;
  const change = tail.level - head.level;
  if (Math.abs(change) <= 8) return change;
}

function observeSide(audio, track, item, times, key, vowels) {
  const range = interval(
    audio,
    item,
    times,
    vowels.map((v) => v[key]),
  );
  if (!range) return;
  const vowel = vowels.find((p) => p.nucleus === p.primary) ?? vowels[0];
  const at = vowel[key];
  const change =
    vowels.length > 1 ? vowelChange(audio, track, range, vowels[0][key], vowels.at(-1)[key]) : undefined;
  return { range, at, change, primary: vowel.nucleus === vowel.primary, ...measure(audio, track, range, at) };
}

function transition(previous, current, audio) {
  if (!previous || current.at - previous.at > 0.6 || current.at <= previous.at) return;
  if (audio.contour.gaps?.some((g) => g.duration >= 0.16 && g.start > previous.at && g.end < current.at))
    return;
  const jump = current.level - previous.level;
  if (Math.abs(jump) <= 8) return jump;
}

// 明显反向，或应有起伏却几乎读平。整体声音高低、音量和语速不参与判断。
function compareMotion(item, demo, mine, threshold, entering = false) {
  if (!Number.isFinite(demo) || Math.abs(demo) < threshold) return false;
  item.tone = direction(demo);
  item.entering = entering;
  if (
    Number.isFinite(mine) &&
    Math.abs(demo - mine) >= 3.5 &&
    (Math.abs(mine) <= 1 || (direction(mine) !== "level" && demo * mine < 0))
  ) {
    item.difference = direction(mine);
  }
  return true;
}

function guideTone(item, previous, data, last) {
  const { demo, mine } = item;
  const { reference, recording } = data;
  // 句尾读法只归给确实读出的最后一个词，不能把前一个词的尾音挪给漏读的词。
  const endsHere = (audio, side) => {
    const { hz, perSecond = 50 } = audio.contour;
    const end = hz.findLastIndex(Boolean) / perSecond;
    return end >= side.range[0] + 0.08 && end <= side.range[1] + 0.08;
  };
  if (last && reference.ending && endsHere(reference, demo)) {
    item.tone = reference.ending;
    if (
      recording?.ending &&
      endsHere(recording, mine) &&
      recording.ending !== item.tone &&
      ((item.tone !== "level" && recording.ending !== "level") ||
        (Math.abs(demo.delta) >= 3.5 && recording.ending === "level") ||
        (Math.abs(mine.delta) >= 3.5 && item.tone === "level"))
    )
      item.difference = recording.ending;
    return;
  }
  // 当重读元音中间断开，要求双方都有首尾元音证据，并且示范的两种测法不能相反。
  const compatible = (side) =>
    side.delta == null || Math.abs(side.delta) < 2 || Math.sign(side.delta) === Math.sign(side.change);
  if ((demo.delta == null || (mine && mine.delta == null)) && compatible(demo)) {
    // 断开的元音只判断明显的反向，不能据此断言对方读平了。
    const change = mine && compatible(mine) && Math.abs(mine.change) >= 2 ? mine.change : undefined;
    if (compareMotion(item, demo.change, change, 3)) return;
  }
  if (compareMotion(item, demo.delta, mine?.delta, 2)) return;
  if (previous?.demo) {
    compareMotion(
      item,
      transition(previous.demo, demo, reference),
      mine && transition(previous.mine, mine, recording),
      3,
      true,
    );
  }
}

// 首次录音只看示范，按声学模型给出的时间定位。无需等待学习者的转写，也无需再跑推理。
export function referenceGuide(text, reference) {
  if (!reference?.phones?.length || !reference.plan?.length || !reference.contour) return [];
  const spans = wordSpans(text);
  if (reference.plan.length !== spans.length || spans.some(([w], i) => w !== reference.plan[i].word))
    return [];
  const { map, score } = align(reference.phones, dictionary(reference.plan));
  if (score < 60) return [];
  const vowels = [];
  for (const [i, phone] of reference.phones.entries()) {
    const label = map[i];
    if (
      label?.nucleus &&
      phone.confidence >= 0.55 &&
      Number.isFinite(phone.time) &&
      distance(phone, label) <= 0.2
    )
      vowels.push({ ...label, refTime: phone.time });
  }
  const { demoStress = [] } = compareAccents(reference.contour, null, vowels, text);
  const track = { middle: median(reference.contour.hz.filter((v) => v > 0)) };
  const words = spans.map(([word], index) => ({ index, word, stress: demoStress.includes(index) }));
  for (const item of words) {
    const group = vowels.filter((v) => v.index === item.index);
    if (!group.length) continue;
    item.demo = observeSide(reference, track, item, null, "refTime", group);
    if (!item.demo) continue;
    const prev = spans[item.index - 1];
    const connected = prev && !text.slice(prev.index + prev[0].length, spans[item.index].index).trim();
    guideTone(item, connected && words[item.index - 1], { reference }, item.index === words.length - 1);
  }
  if (!demoStress.length) markProminentWord(words, reference.contour);
  return words;
}

export function pitchGuide(data, plot) {
  const { text = "", reference, recording, result } = data;
  const spans = wordSpans(text);
  const words = spans.map(([word], index) => ({ word, index }));
  const { sounds, rhythm } = result || {};
  if (
    !plot.demo ||
    !plot.mine ||
    result?.review ||
    !(sounds?.score >= 65) ||
    reference.plan?.length !== words.length ||
    words.some((w, i) => w.word !== reference.plan[i].word)
  )
    return words;
  const stress = new Set([...(rhythm?.demoStress || []), ...(rhythm?.prominence || []).map((p) => p.index)]);
  const vowels = (sounds.alignment || []).filter(
    (p) =>
      p.nucleus &&
      p.word === words[p.index]?.word &&
      Number.isFinite(p.refTime) &&
      Number.isFinite(p.userTime),
  );
  for (const item of words) {
    const { index, word } = item;
    const rating = reference.ratings?.[index];
    if (
      rating?.text === word &&
      !rating.omitted &&
      rating.present_prob >= 0.8 &&
      Number.isFinite(rating.start) &&
      Number.isFinite(rating.end) &&
      rating.end > rating.start
    )
      item.demoX = plot.demo.position((rating.start + rating.end) / 2);
    const evidence = sounds.evidence?.[index];
    if (evidence?.omitted || evidence?.focus || sounds.problemIndices?.includes(index)) continue;
    item.stress = stress.has(index);
    const lexical = rhythm?.lexical?.find((p) => p.index === index && p.word === word);
    if (lexical) item.nucleus = lexical.nucleus;
    if (lexical?.similar === false) item.adjustStress = true;
    const group = vowels.filter((v) => v.index === index);
    if (!group.length || (words.length > 1 && !plot.anchors.some((a) => a.index === index))) continue;
    const times = sounds.wordTimes?.[index];
    const demo = observeSide(reference, plot.demo, item, times?.demo, "refTime", group);
    const mine = observeSide(recording, plot.mine, item, times?.mine, "userTime", group);
    if (!demo || !mine) continue;
    item.demo = demo;
    item.mine = mine;
    const prev = spans[index - 1];
    const connected = prev && !text.slice(prev.index + prev[0].length, spans[index].index).trim();
    guideTone(item, connected && words[index - 1], data, index === words.length - 1);
    // 两方都有持续的稳定音高，且相对各自中线的落差很大，才提示整体抬高或压低。
    if (
      !item.difference &&
      demo.steady &&
      mine.steady &&
      Math.abs(demo.level - mine.level) >= 4.5 &&
      Math.abs(demo.level) <= 8 &&
      Math.abs(mine.level) <= 8 &&
      words.length >= 3
    ) {
      item.height = demo.level - mine.level;
      item.difference = item.height > 0 ? "low" : "high";
    }
    if (item.difference) {
      const [a, b] = mine.range.map(plot.mine.position);
      if (b > a) item.highlight = [a, b];
    }
  }
  if (!words.some((w) => w.stress)) markProminentWord(words, reference.contour);
  return words;
}

// 缺少相邻的可比元音时，只标出示范里音高和能量都明显突出的实词。
function markProminentWord(words, { energy, hz, perSecond = 50 }) {
  if (!energy || words.length < 2) return;
  const typical = median(energy.filter((v, i) => hz[i]));
  let best,
    highest = 0;
  for (const item of words) {
    const { demo, word } = item;
    if (
      !demo?.primary ||
      !(demo.level >= 1.5) ||
      /^(a|an|the|of|to|for|at|and|or|in|on|is|are|was|were)$/i.test(word)
    )
      continue;
    const mid = Math.floor(demo.at * perSecond);
    const samples = energy.filter(
      (v, i) =>
        hz[i] &&
        Math.abs(i - mid) <= 3 &&
        i >= Math.floor(demo.range[0] * perSecond) &&
        i <= demo.range[1] * perSecond,
    );
    if (samples.length < 3) continue;
    const db = 20 * Math.log10(median(samples) / typical);
    if (db >= 2 && db + demo.level > highest) {
      best = item;
      highest = db + demo.level;
    }
  }
  if (best) best.stress = true;
}

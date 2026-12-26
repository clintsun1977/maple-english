import { wordSpans } from "./phone-units.js";

// 只根据示范与录音中能可靠对齐的音素定位。词典重音用于筛选，不能替代声学证据。
function observe({ energy, hz, perSecond }, time, before, after) {
  const center = Math.floor(time * perSecond);
  // CTC 峰值是近似定位。允许小幅偏移，采样范围最多到相邻元音的中点。
  const left = Math.max(0, center - 6, Math.ceil(((before + time) * perSecond) / 2));
  const right = Math.min(hz.length, center + 7, Math.ceil(((after + time) * perSecond) / 2));
  let peak = -1;
  for (let i = Math.max(left, center - 2); i < Math.min(right, center + 3); i++) {
    if (hz[i] && (peak < 0 || energy[i] > energy[peak])) peak = i;
  }
  if (peak < 0) return null;
  // 取峰值附近连续、有基频的主体部分，忽略弱尾音和瞬时响声。
  const sustained = (i) => hz[i] && energy[i] >= energy[peak] * 0.5;
  let start = peak,
    end = peak + 1;
  while (start > left && sustained(start - 1)) start--;
  while (end < right && sustained(end)) end++;
  if (end - start < 3) return null;
  const pitches = hz.slice(start, end).sort((a, b) => a - b);
  const level = energy.slice(start, end).sort((a, b) => b - a)[1];
  return { level, pitch: pitches[Math.floor(pitches.length / 2)], frames: end - start };
}

// 在同一个人的元音之间看相对响度、音高、持续时间。至少两项支持才建议模仿。
// 绝对音高、麦克风音量和整体语速的差别不直接决定轻重。
function contrast(a, b) {
  if (!a || !b) return 0;
  const db = 20 * Math.log10(a.level / b.level);
  const semitones = 12 * Math.log2(a.pitch / b.pitch);
  // 各信号的相对差异限幅，防止一个异常值主导比较。时长会混入鼻音等，权重较低。
  const limit = (v) => Math.max(-1, Math.min(1, v));
  const loud = limit(db / 4);
  const pitch = Math.abs(semitones) > 8 ? 0 : limit(semitones / 2.5);
  const sustained = limit(Math.log2(a.frames / b.frames) / 0.6);
  const total = loud + pitch + 0.55 * sustained;
  return Math.abs(total) >= 1.35 ? Math.sign(total) : 0;
}

// 先在词内比较所有元音，再选择最突出的元音。多音节词中，某个次重音
// 比另一个弱音响亮不等于它就是主重音；缺失音节或多个候选互相冲突时留空。
function wordStress(group, strong) {
  const { index, word, nucleus, phone, nuclei } = strong;
  if (nuclei < 2 || group.length !== nuclei || group.some((v) => !v.ref || !v.user)) return;
  const others = group.filter((v) => v !== strong);
  const contrasts = others.map((v) => contrast(strong.ref, v.ref));
  if (!contrasts.includes(1) || contrasts.includes(-1)) return;
  const readings = others.map((v) => contrast(strong.user, v.user));
  const candidates = others.filter((_, i) => readings[i] === -1 && contrasts[i] === 1);
  if (candidates.length > 1 || readings.filter((v) => v === -1).length !== candidates.length) return;
  if (!candidates.length && !readings.some((v, i) => v === 1 && contrasts[i] === 1)) return;
  const spokenNucleus = candidates[0]?.nucleus ?? nucleus;
  const similar = spokenNucleus === nucleus;
  const tip = similar
    ? `和示范一样，你重读了「${word}」的第 ${nucleus} 个元音 /${phone}/。`
    : `这次「${word}」的第 ${spokenNucleus} 个元音更突出。试着把它读轻，重读第 ${nucleus} 个元音 /${phone}/。`;
  return { index, word, nucleus, spokenNucleus, chunk: word, similar, tip };
}

function emphasis(vowels, ref, user, between) {
  const words = new Map();
  for (const [i, v] of vowels.entries()) {
    const read = (source, key) =>
      observe(source, v[key], vowels[i - 1]?.[key] ?? -Infinity, vowels[i + 1]?.[key] ?? Infinity);
    if (!words.has(v.index)) words.set(v.index, []);
    words.get(v.index).push({ ...v, ref: read(ref, "refTime"), user: user && read(user, "userTime") });
  }
  const lexical = [],
    peaks = [],
    demoStress = new Set(),
    prominence = [];
  for (const group of words.values()) {
    const strong = group.find((v) => v.nucleus === v.primary || v.nuclei === 1);
    if (!strong) continue;
    peaks.push(strong);
    const detail = user && wordStress(group, strong);
    if (detail) lexical.push(detail);
  }
  for (let i = 1; i < peaks.length; i++) {
    const a = peaks[i - 1],
      b = peaks[i];
    if (a.word === b.word || between(a, b)?.trim() !== "") continue;
    if (a.refTime + 0.65 < b.refTime) continue;
    if (ref.gaps.some((g) => g.start > a.refTime && g.end < b.refTime && g.duration >= 0.16)) continue;
    const demo = contrast(a.ref, b.ref);
    if (!demo) continue;
    const target = demo > 0 ? a : b;
    // 不把偶然响亮的冠词、介词等弱读词当成必须突出的词。
    if (!target.primary || /^(a|an|the|of|to|for|at|and|or|in|on|is|are|was|were)$/i.test(target.word))
      continue;
    // 即使跟读的两个词一样重，仍可标出示范突出的词。只有双方都能测出反差才比较。
    demoStress.add(target.index);
    if (!user || a.userTime + 0.8 < b.userTime) continue;
    if (user.gaps.some((g) => g.start > a.userTime && g.end < b.userTime && g.duration >= 0.16)) continue;
    const reading = contrast(a.user, b.user);
    if (!reading) continue;
    const chunk = a.word + " " + b.word;
    const learner = reading > 0 ? a : b;
    const word = target.word;
    const similar = demo === reading;
    const tip = similar
      ? `读「${chunk}」时，你和示范都突出了「${word}」。`
      : `你突出了「${learner.word}」。模仿示范时，试着突出「${word}」，另一个词轻一些。`;
    prominence.push({ chunk, word, similar, tip, index: target.index, learnerIndex: learner.index });
  }
  return { lexical, prominence, demoStress: [...demoStress] };
}

// 逐词模型复核每个位置，且重读元音须得到独立识别器支持。同一个词两种
// 判断明显冲突时保持中立，不在重音图和个人趋势中写入矛盾或猜测的数据。
function combineStress({ lexical, prominence }, vowels, { review, evidence, baseline, recording }) {
  const words = new Map();
  for (const item of lexical) {
    const { index, word } = item;
    const demo = baseline?.[index],
      mine = recording?.[index];
    if (evidence?.[index]?.focus) continue;
    if (demo?.text === word && mine?.text === word) {
      if (demo.omitted || mine.omitted || demo.present_prob < 0.8 || mine.present_prob < 0.8) continue;
      if (Number.isFinite(demo.stress_prob) && demo.stress_prob <= 0.2) continue;
    }
    words.set(index, item);
  }
  for (const item of [...(review?.stresses || []), ...(review?.examples || [])]) {
    const { index, word, nucleus } = item;
    const vowel = vowels.find((v) => v.index === index && v.word === word && v.nucleus === nucleus);
    if (!vowel || evidence?.[index]?.focus) continue;
    const measured = words.get(index);
    if (measured) {
      if (measured.similar !== (item.similar !== false)) words.delete(index);
      continue;
    }
    words.set(
      index,
      item.similar === false
        ? item
        : {
            ...item,
            similar: true,
            spokenNucleus: nucleus,
            tip: `「${word}」的重音接近示范。留意第 ${nucleus} 个元音 /${vowel.phone}/。`,
          },
    );
  }
  const ordered = [...words.values()].sort((a, b) => a.index - b.index);
  const stress =
    ordered.find((s) => !s.similar) ??
    prominence.find((s) => !s.similar) ??
    ordered[0] ??
    prominence[0] ??
    null;
  return { stress, lexical: ordered, prominence };
}

// 只把停顿归给夹住这段静音的两个相邻词，缺词、词中断开或定位不清时不猜。
function gapBetween(gaps, left, right) {
  if (left >= right) return null;
  const between = gaps.filter((g) => left <= g.start + 0.04 && g.end <= right + 0.04);
  if (!between.length) return right - left > 0.5 ? null : 0;
  const [gap] = between;
  if (between.length > 1 || gap.start - left > 0.26 || right - gap.end > 0.26) return null;
  return gap.duration;
}

function phrasing(anchors, ref, user, between) {
  const boundaries = [];
  for (let i = 1; i < anchors.length; i++) {
    const a = anchors[i - 1],
      b = anchors[i];
    const separator = between(a, b);
    if (separator == null) continue;
    const demo = gapBetween(ref.gaps, a.refTime, b.refTime);
    const pause = gapBetween(user.gaps, a.userTime, b.userTime);
    if (demo == null || pause == null) continue;
    const punctuation = /[,;:.!?…–—]/.test(separator);
    const clause =
      /^(if|as|when|while|after|before|because|so|then|though|although|and|but|or|unless|until|where|which)$/i.test(
        b.word,
      );
    const optional = punctuation || clause;
    const where = `「${a.word}」和「${b.word}」之间`;
    let similar = null,
      tip;
    if (!optional && demo < 0.14 && pause >= 0.34) {
      similar = false;
      tip = `你在${where}停了 ${pause.toFixed(1)} 秒。试着像示范一样连起来读。`;
    } else if (punctuation && demo >= 0.3 && !pause) {
      similar = false;
      tip = `示范在${where}稍停。试着在这里停一下，再读下一个意群。`;
    } else if (demo >= 0.22 && pause >= 0.16) {
      similar = true;
      tip = `你和示范都在${where}稍停。`;
    } else if (!optional && demo < 0.14 && pause < 0.16) {
      similar = true;
    }
    boundaries.push({
      index: a.index,
      chunk: a.word + separator + b.word,
      demo,
      pause,
      optional,
      similar,
      tip,
    });
  }
  // 最长的非意群断开优先，避免一处轻微停顿盖过后面明显的卡顿。
  const extras = boundaries.filter((b) => b.similar === false && !b.optional);
  const focus =
    extras.sort((a, b) => b.pause - a.pause)[0] ??
    boundaries.find((b) => b.similar === false) ??
    boundaries.find((b) => b.tip);
  return { phrasing: focus ?? null, boundaries };
}

export function compareAccents(ref, user, alignment, text = "", options = {}) {
  if (!alignment?.length) return { stress: null, phrasing: null };
  const words = wordSpans(text);
  const anchors = alignment.filter(
    (a) =>
      Number.isFinite(a.refTime) && (!user || Number.isFinite(a.userTime)) && words[a.index]?.[0] === a.word,
  );
  const between = (a, b) => {
    if (a.index + 1 !== b.index) return null;
    return text.slice(words[a.index].index + a.word.length, words[b.index].index);
  };
  const vowels = anchors.filter((a) => a.nucleus > 0);
  const covered = new Set(anchors.map((p) => p.index)).size;
  const measured = ref ? emphasis(vowels, ref, user, between) : { lexical: [], prominence: [] };
  return {
    aligned: Boolean(ref && user && vowels.length && covered >= Math.ceil(words.length * 0.65)),
    demoStress: measured.demoStress || [],
    ...combineStress(measured, vowels, options),
    ...(ref && user ? phrasing(anchors, ref, user, between) : { phrasing: null }),
  };
}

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

function emphasis(vowels, ref, user, between) {
  const observed = vowels.map((v, i) => {
    const read = (source, key) =>
      observe(source, v[key], vowels[i - 1]?.[key] ?? -Infinity, vowels[i + 1]?.[key] ?? Infinity);
    return { ...v, ref: read(ref, "refTime"), user: read(user, "userTime") };
  });
  const words = new Map();
  for (const vowel of observed) {
    if (!words.has(vowel.index)) words.set(vowel.index, []);
    words.get(vowel.index).push(vowel);
  }
  let lexical, sentence;
  const peaks = [];
  for (const group of words.values()) {
    const strong = group.find((v) => v.nucleus === v.primary || v.nuclei === 1);
    if (!strong) continue;
    peaks.push(strong);
    const { word, nucleus, phone } = strong;
    for (const weak of group) {
      if (weak === strong || contrast(strong.ref, weak.ref) !== 1) continue;
      const reading = contrast(strong.user, weak.user);
      if (!reading) continue;
      const tip =
        reading > 0
          ? `和示范一样，你重读了「${word}」的第 ${nucleus} 个元音 /${phone}/。`
          : `这次「${word}」的第 ${weak.nucleus} 个元音更突出。试着把它读轻，重读第 ${nucleus} 个元音 /${phone}/。`;
      const result = { word, nucleus, chunk: word, similar: reading > 0, tip };
      if (reading < 0) return result;
      lexical ??= result;
    }
  }
  for (let i = 1; i < peaks.length; i++) {
    const a = peaks[i - 1],
      b = peaks[i];
    if (a.word === b.word || between(a, b)?.trim() !== "") continue;
    if (a.refTime + 0.65 < b.refTime || a.userTime + 0.8 < b.userTime) continue;
    if (ref.gaps.some((g) => g.start > a.refTime && g.end < b.refTime && g.duration >= 0.16)) continue;
    if (user.gaps.some((g) => g.start > a.userTime && g.end < b.userTime && g.duration >= 0.16)) continue;
    const demo = contrast(a.ref, b.ref);
    const reading = contrast(a.user, b.user);
    if (!demo || !reading) continue;
    const chunk = a.word + " " + b.word;
    const target = demo > 0 ? a : b;
    // 不把偶然响亮的冠词、介词等弱读词当成必须突出的词。
    if (!target.primary || /^(a|an|the|of|to|for)$/i.test(target.word)) continue;
    const word = target.word;
    const similar = demo === reading;
    const tip = similar
      ? `读「${chunk}」时，你和示范都突出了「${word}」。`
      : `你突出了「${reading > 0 ? a.word : b.word}」。模仿示范时，试着突出「${word}」，另一个词轻一些。`;
    const result = { chunk, word, similar, tip };
    if (!similar) return result;
    sentence ??= result;
  }
  return lexical ?? sentence ?? null;
}

// 只把停顿归给夹住这段静音的两个相邻词，缺词、词中断开或定位不清时不猜。
function gapBetween(gaps, left, right) {
  return (
    gaps.find(
      (g) =>
        left <= g.start + 0.04 && g.end <= right + 0.04 && g.start - left <= 0.26 && right - g.end <= 0.26,
    )?.duration ?? 0
  );
}

function phrasing(anchors, ref, user, between) {
  let missing, matched;
  for (let i = 1; i < anchors.length; i++) {
    const a = anchors[i - 1],
      b = anchors[i];
    const separator = between(a, b);
    if (separator == null) continue;
    const punctuation = /[,;:.!?…–—]/.test(separator);
    const chunk = a.word + separator + b.word;
    const demo = gapBetween(ref.gaps, a.refTime, b.refTime);
    const pause = gapBetween(user.gaps, a.userTime, b.userTime);
    const where = `「${a.word}」和「${b.word}」之间`;
    if (!punctuation && demo < 0.14 && pause >= 0.34)
      return {
        similar: false,
        chunk,
        tip: `你在${where}停了 ${pause.toFixed(1)} 秒。试着像示范一样连起来读。`,
      };
    if (demo >= 0.3 && !pause && punctuation)
      missing ??= { similar: false, chunk, tip: `示范在${where}稍停。试着在这里停一下，再读下一个意群。` };
    if (demo >= 0.22 && pause >= 0.16)
      matched ??= { similar: true, chunk, tip: `你和示范都在${where}稍停。` };
  }
  return missing ?? matched ?? null;
}

export function compareAccents(ref, user, alignment, text = "") {
  if (!ref || !user || !alignment?.length) return { stress: null, phrasing: null };
  const words = [...text.matchAll(/[\p{Script=Latin}0-9]+(?:['’.-][\p{Script=Latin}0-9]+)*/gu)];
  const between = (a, b) => {
    const first = words[a.index],
      second = words[b.index];
    if (a.index + 1 !== b.index || first?.[0] !== a.word || second?.[0] !== b.word) return null;
    return text.slice(first.index + a.word.length, second.index);
  };
  const anchors = alignment.filter((a) => Number.isFinite(a.refTime) && Number.isFinite(a.userTime));
  const vowels = anchors.filter((a) => a.nucleus > 0);
  return {
    stress: emphasis(vowels, ref, user, between),
    phrasing: phrasing(anchors, ref, user, between),
  };
}

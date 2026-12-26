export function corroborated(word, demo, user) {
  const clear = (rating) =>
    rating?.text === word &&
    !rating.omitted &&
    rating.present_prob >= 0.95 &&
    rating.score >= 9 &&
    rating.phones?.length >= 2 &&
    rating.phones.every((p) => p.score >= 1.7);
  return (
    clear(demo) &&
    clear(user) &&
    demo.phones.length === user.phones.length &&
    demo.phones.every((p, j) => p.ipa === user.phones[j].ipa)
  );
}

// 逐词模型接收了目标句，不能据此补全漏词。只有独立音素对齐也支持时才复核。
export function reviewWords(evidence, plan, baseline, recording, insertions) {
  if (!evidence.length || baseline?.length !== plan.length || recording?.length !== plan.length) return;
  if (plan.some(({ word }, i) => baseline[i]?.text !== word || recording[i]?.text !== word)) return;
  const focus = [],
    stresses = [],
    examples = [];
  for (const [i, item] of evidence.entries()) {
    const demo = baseline[i],
      user = recording[i];
    const { word, primary } = plan[i];
    if (demo.omitted || !(demo.present_prob >= 0.8 && demo.score >= 8.5)) continue;
    // 自由转写有时按上下文猜回了漏词。必须由逐词模型和独立音素对齐同时确认。
    if (user.omitted && user.present_prob < 0.3 && item.credit === 0) item.omitted = true;
    if (user.omitted || !(user.present_prob >= 0.8) || item.credit == null) continue;
    // 在逐词定位和示范都可信时，允许复核被转写器拆碎的词。
    if (user.score >= 8.5 && item.credit >= 0.7 && !insertions) item.verified = true;
    if (!(demo.phones?.length >= 3) || demo.phones.length !== user.phones?.length) continue;
    if (demo.phones.some((p, j) => p.ipa !== user.phones[j].ipa)) continue;
    // 只标记两边都看得到的差异。弱读、模型不确定和示范本身不典型时不直接扣分。
    if (item.credit < 0.8 && user.score < 8 && user.sounds_prob < 0.25 && demo.sounds_prob >= 0.6) {
      const weak = user.phones.filter((p, j) => p.score < 1.3 && demo.phones[j].score >= 1.8);
      if (weak.length) {
        item.focus = true;
        focus.push({
          index: i,
          word,
          phones: weak.slice(0, 2).map((p) => p.ipa),
          clear: item.credit < 0.6 && user.score < 7 && weak.some((p) => p.score < 0.8),
        });
      }
    }
    if (
      primary &&
      demo.stress_prob >= 0.9 &&
      Number.isFinite(user.stress_prob) &&
      user.score >= 8 &&
      item.credit >= 0.7 &&
      demo.phones.filter((p) => /^[aeiouæɑɔəɛɜɪʊ]/u.test(p.ipa)).length > 1
    ) {
      const target = { word, nucleus: primary, chunk: word, index: i };
      if (user.stress_prob <= 0.2) {
        stresses.push({
          ...target,
          similar: false,
          tip: `「${word}」的重音和示范可能不同。慢听一遍，试着突出第 ${primary} 个元音。`,
        });
      } else if (user.stress_prob >= 0.9 && item.credit >= 0.85) {
        examples.push(target);
      }
    }
  }
  return { focus, stresses, examples, stress: stresses[0], example: examples[0] };
}

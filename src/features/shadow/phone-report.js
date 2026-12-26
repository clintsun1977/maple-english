import { distance, key, pairs } from "./phone-alignment.js";
import { confirmedContrast } from "./contrast-review.js";

const contrasts = pairs("θ/s θ/f θ/t ð/d ð/z ð/v s/ʃ ʃ/tʃ ɹ/l l/n v/w v/f z/s ɪ/i ʊ/u ɛ/æ ɪ/ɛ æ/ʌ n/ŋ");
const lexeme = /^[\p{Script=Latin}0-9]+(?:['’-][\p{Script=Latin}0-9]+)*$/u;
const singlePhone = /^[a-zæðøœŋθ\u0250-\u02afː]+$/u;
const durable = /^(θ|ð|s|ʃ|v|f|z|l|ŋ|ʒ|tʃ|dʒ)$/;

// 按音素在词内的位置复核同一音，不能只看词均分，也不能拿同一个词里的另一个 /s/ 补分。
function phoneRating(demo, user, label, position, threshold = 1.8) {
  if (!demo || !user || demo.omitted || user.omitted || demo.present_prob < 0.8 || user.present_prob < 0.65)
    return;
  if (demo.phones?.length !== label.length || user.phones?.length !== label.length) return;
  const a = demo.phones[position],
    b = user.phones[position];
  if (a.ipa === b.ipa && key(a.ipa) === key(label.phone) && a.score >= threshold) return b.score;
}

// 句首句尾只有一个相邻音。要求同词内的锚点及清晰的示范。连续相同辅音会合并，
// 词尾闭塞音也可能自然不释放，缺乏另一个模型的支持时不判为漏音。
function omission({ label, previous, next, ref, adjacent, rating, first, last }) {
  if (rating >= 1.8) return false;
  const expected = key(label.phone);
  if (previous && next && durable.test(expected)) return true;
  if (!(first || last) || !adjacent || ref.confidence < 0.82 || label.length < 3) return false;
  if (durable.test(expected)) return rating == null || rating < 1.6;
  return last && /ed$/i.test(label.word) && /^[td]$/.test(expected) && rating < 1.65;
}

function endingExtra(data, words) {
  const { extra, attempt, map, labels, wordTimes } = data;
  if (extra.length !== 1 || extra[0] !== attempt.at(-1) || !map.at(-1)) return;
  const label = labels.map.at(-1),
    row = words.at(-1),
    tail = extra[0];
  if (!label || label.index !== row.index || !lexeme.test(row.word)) return;
  const plural =
    data.contrast?.index === label.index && data.contrast.ending === "plural" && /^[sz]$/.test(tail.phone);
  if (
    tail.confidence < (plural ? 0.65 : 0.8) ||
    tail.alternativeConfidence > 0.15 ||
    row.phones.at(-1)?.state !== "match"
  )
    return;
  if (tail.time - map.at(-1).time > 0.3) return;
  const before = key(label.phone),
    heard = key(tail.phone);
  // 仅在明显的词尾延长、复数或过去式尾音处反馈。避免把尾部换气或同音重复帧当成加音。
  if (
    before === heard ||
    !(
      /^[sz]$/.test(heard) ||
      (heard === "ə" && /^[ptkbdɡmnŋsfzʃθv]$/.test(before)) ||
      (heard === "d" && /^[mnŋl]$/.test(before))
    )
  )
    return;
  row.phones.push({ expected: "", heard: tail.phone, state: "issue" });
  if (Number.isFinite(tail.time)) {
    wordTimes[label.index].mine.push(tail.time);
    wordTimes[label.index].extraEnd = tail.time;
  }
}

export function reportPhones(data) {
  const { score, reference, targets, labels, map, plan, baseline, recording, review, evidence } = data;
  const words = plan.map(({ word }, index) => ({ word, index, phones: [] }));
  const cells = new Map();
  for (const label of targets) {
    const cell = { expected: label.phone, heard: "", state: "uncertain" };
    const position = words[label.index].phones.push(cell) - 1;
    cells.set(label, { cell, position });
  }
  let warning,
    uncertainCost = 0;
  const close = (i) => map[i] && distance(reference[i], map[i]) < 0.4;
  if (score >= 50 && labels.score >= 55) {
    for (const [i, ref] of reference.entries()) {
      const label = labels.map[i],
        user = map[i];
      if (!label) continue;
      const { cell, position } = cells.get(label);
      const { word, phone: expected, index } = label;
      if (user && singlePhone.test(user.phone)) cell.heard = user.phone;
      const neighbor = close(i - 1) || close(i + 1);
      if (close(i) && distance(ref, label) < 0.4 && ref.confidence >= 0.55 && user.confidence >= 0.55)
        cell.state = "match";
      // 示范被自由识别器误听时，若录音的独立识别反而更清晰、与词典一致，
      // 且逐词模型也确认这个音，则将这一次替换的代价减半。漏音、多音和关键音错误不减。
      if (
        review &&
        user &&
        ref.confidence < 0.65 &&
        user.confidence >= 0.5 &&
        user.confidence > ref.confidence &&
        distance(ref, user) >= 0.4 &&
        key(expected) === key(user.phone) &&
        phoneRating(baseline[index], recording[index], label, position, 1.3) >= 1.8
      ) {
        uncertainCost += distance(ref, user) / 2;
        cell.state = "match";
      }
      if (!lexeme.test(word) || !neighbor) continue;
      if (
        key(expected) === key(ref.phone) &&
        confirmedContrast(data.contrast, label, position, ref, user, baseline?.[index], recording?.[index])
      ) {
        cell.heard = data.contrast.to;
        cell.state = "issue";
        // 若独立识别的第二候选被两路证据确认，换用该音的代价，避免仍显示 100%。
        uncertainCost += distance(ref, user) - distance(ref, { phone: cell.heard });
        continue;
      }
      if (ref.confidence < 0.7) continue;
      const rating = review && phoneRating(baseline[index], recording[index], label, position);
      if (key(label.phone) !== key(ref.phone)) {
        if (user && key(user.phone) === key(expected) && user.confidence >= 0.7 && rating >= 1.8)
          cell.state = "match";
        else if (
          user &&
          close(i) &&
          user.confidence >= 0.75 &&
          contrasts.has(key(expected) + "/" + key(user.phone)) &&
          rating < 1.3
        )
          cell.state = "issue";
        continue;
      }
      if (!user) {
        if (key(reference[i - 1]?.phone) === key(expected) || key(reference[i + 1]?.phone) === key(expected))
          continue;
        const neighborIndex = i ? i - 1 : i + 1;
        const adjacent = labels.map[neighborIndex]?.index === index && map[neighborIndex]?.confidence >= 0.65;
        // 短语中的 -ed 可能自然失去爆破。只有转写也变成原形、实测缺少尾音且两侧对齐才提示。
        if (
          data.contrast?.index === index &&
          data.contrast.ending === "past" &&
          position === label.length - 1 &&
          /^[td]$/.test(expected) &&
          adjacent &&
          close(i + 1) &&
          rating < 1.85
        )
          cell.state = "issue";
        if (
          omission({
            label,
            ref,
            previous: close(i - 1),
            next: close(i + 1),
            rating,
            adjacent,
            first: i === 0,
            last: i === reference.length - 1,
          })
        )
          cell.state = "issue";
        continue;
      }
      if (close(i)) {
        if (
          key(expected) === key(user.phone) &&
          user.alternativeConfidence >= 0.25 &&
          ref.confidence >= 0.85 &&
          contrasts.has(key(expected) + "/" + key(user.alternative))
        ) {
          warning ??= { word, expected, heard: user.alternative, index };
          cell.state = "uncertain";
        }
        continue;
      }
      if (!cell.heard || user.confidence < 0.72 || user.alternativeConfidence > 0.15) continue;
      const confirmed = rating < 0.8 && review?.focus.some((x) => x.index === index && x.clear);
      if (contrasts.has(key(expected) + "/" + key(user.phone)) || confirmed) cell.state = "issue";
      else warning ??= { word, expected, heard: user.phone, index };
    }
    if (words.length) endingExtra(data, words);
  }

  const issues = [],
    issueIndices = [],
    problemIndices = [];
  for (const { word, index, phones } of words) {
    const concerns = phones.filter((p) => p.state === "issue");
    if (!concerns.length) {
      // 逐词模型的疑点若与实测音素位置不同，仅建议回听，不能标出相互矛盾的红词。
      const focus = review?.focus.find((item) => item.index === index);
      if (focus) focus.clear = false;
      continue;
    }
    problemIndices.push(index);
    if (evidence[index]) evidence[index].focus = true;
    for (const { expected, heard } of concerns) {
      if (issues.length >= 3) break;
      issues.push({ word, expected, heard });
      issueIndices.push(index);
    }
  }
  const scoreAdjustment = Math.round((100 * uncertainCost) / Math.max(data.attempt.length, reference.length));
  return { words, issues, issueIndices, problemIndices, warning, scoreAdjustment };
}

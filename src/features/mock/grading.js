const tokens = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .match(/[a-z0-9]+/g) || [];
const negation =
  /^(?:not|never|no|dont|wont|cannot|cant|isnt|arent|wasnt|werent|didnt|wouldnt|shouldnt|couldnt|doesnt|mustnt|havent|hasnt)$/;
const filler = /^(?:uh|um|er|like|the|a|an|is|it|i|im|yes|yeah|ok|okay|well|just|sure|so)$/;

// 教材里的竖线分隔同义说法，后缀星号仅表示单词的不同词尾。无需执行动态正则。
function matches(words, alternatives, covered) {
  let found = false;
  for (const part of alternatives.split("|")) {
    const phrase = part.trim().split(/\s+/);
    for (let start = 0; start <= words.length - phrase.length; start++) {
      if (
        !phrase.every((term, i) =>
          term.endsWith("*") ? words[start + i]?.startsWith(term.slice(0, -1)) : words[start + i] === term,
        )
      )
        continue;
      found = true;
      for (let i = 0; i < phrase.length; i++) if (negation.test(phrase[i])) covered?.add(start + i);
    }
  }
  return found;
}

export const verdicts = {
  complete: "要点齐全",
  partial: "还需补充",
  missed: "未听到要点",
  review: "需要核对",
  skipped: "未作答",
};

export function gradeAnswer(item, transcript, question = item.question?.en || "") {
  const words = tokens(transcript);
  const covered = new Set();
  const points = item.points.map(([label, alternatives]) => ({
    label,
    hit: matches(words, alternatives, covered),
  }));
  const hits = points.filter((p) => p.hit).length;
  const result = (status, reason) => ({ status, points, reason });
  const prompt = tokens(question).join(" ");
  const response = words.join(" ");
  if (!words.length) return result("review", "没听清回答。请核对转写或再答一次。");
  if (
    response === prompt ||
    (prompt.length > 12 && response.includes(prompt) && response.length - prompt.length < 12)
  )
    return result("review", "听起来像在重复题目。试着直接回答考官。");
  if (item.reject && matches(words, item.reject))
    return result("review", "有些表述可能与题意相反。请核对转写，再对照示范。");
  if (!hits) return result("missed", "请核对转写，或换个说法再答一次。");
  if (points.length > 1 && new Set(words.filter((w) => !filler.test(w))).size < 2)
    return result("review", "只听到一个关键说法，请用一句话讲清楚。");
  // 允许题目明确支持的否定短语。即使示范本身用了否定，也不能放行另一处含义相反的否定。
  if (item.negatives) matches(words, item.negatives, covered);
  if (
    words.some(
      (word, i) =>
        negation.test(word) && !covered.has(i) && !(word === "no" && (i === 0 || words[i + 1] === "problem")),
    ) &&
    hits === points.length
  )
    return result("review", "听到了否定表达，请核对意思和转写。");
  if (hits < points.length) return result("partial", "再说说下面缺少的部分。");
  return result("complete", "");
}

// 同一轮从不同的场景抽题，下一轮优先避开刚练过的题目。
export function drawQuestions(pool, previous = [], count = 5) {
  const options = pool.filter((item) => !previous.includes(item));
  const remaining = options.length >= count ? options : pool.slice();
  const selected = [];
  while (remaining.length && selected.length < count) {
    const fresh = remaining.filter((q) => !selected.some((other) => q.scene === other.scene));
    const choices = fresh.length ? fresh : remaining;
    const question = choices[Math.floor(Math.random() * choices.length)];
    selected.push(question);
    remaining.splice(remaining.indexOf(question), 1);
  }
  return selected;
}

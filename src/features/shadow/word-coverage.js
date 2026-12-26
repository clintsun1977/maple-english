// 词句比对会合并 do not、拆开数字和连字符，词典的切分不一定一样。
// 用原文中的字母位置对齐。只复核边界一致的词，避免其后的词整体错位。
function locate(tokens, evidence) {
  const letters = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const byOffset = new Map();
  let line = "";
  for (const { word, credit, verified, omitted } of evidence) {
    const key = letters(word);
    if (!key) continue;
    byOffset.set(line.length, { key, credit, verified, omitted });
    line += key;
  }
  if (!line || tokens.map((t) => letters(t.raw)).join("") !== line) return [];
  let offset = 0;
  return tokens.map(({ raw }, index) => {
    const span = byOffset.get(offset);
    const key = letters(raw);
    offset += key.length;
    // 多词读法的数字只有第一个 token 保留原文，不能把整段发音算在第一个词上。
    if (!raw || tokens[index + 1]?.raw === "") return null;
    return span?.key === key ? span : null;
  });
}

// 相邻两个已对上的词之间，替换或连写的转写片段不能再算一次多读。
// 只有确实多出来的词才增加分母。纯分词差异须有对应录音佐证。
function surplus({ T, U, tOk, uOk }, credit, local) {
  const extra = [];
  const join = (tokens) => tokens.map((t) => t.norm).join("");
  let i = 0,
    j = 0;
  while (i < T.length || j < U.length) {
    const start = i,
      from = j;
    while (i < T.length && !tOk[i]) i++;
    while (j < U.length && !uOk[j]) j++;
    const unmatched = U.slice(from, j);
    if (unmatched.length > i - start) {
      const exact =
        join(unmatched) === join(T.slice(start, i)) && credit.slice(start, i).every((n) => n >= 0.5);
      // 转写可能把 refund 写成 reef und。只有音素没有多读、两个模型都能定位
      // 这段原词且没有重复词时，才将多出来的一个短片段视为分词偏差。
      const split =
        i > start &&
        unmatched.length === i - start + 1 &&
        local.length &&
        local.slice(start, i).every((item) => item?.verified) &&
        new Set(unmatched.map((t) => t.norm)).size === unmatched.length &&
        unmatched.some((t) => t.norm.length <= 3) &&
        join(unmatched).length <= join(T.slice(start, i)).length + 2;
      if (!exact && !split) extra.push(...unmatched.slice(i - start).map((t) => t.raw));
    }
    i++;
    j++;
  }
  return extra;
}

// 严重冲突时不拿参考句补齐整段。连写或误拼时，检查相邻字母对的重合度。
// 这一步只决定是否有足够的文字线索复核，不按拼写相似度给词加分。
function related({ T, U, score }) {
  if (score >= 50) return true;
  const compact = (tokens) => tokens.map((t) => t.norm).join("");
  const target = compact(T),
    heard = compact(U);
  if (target.length < 2 || heard.length < 2) return false;
  const pairs = new Map();
  for (let i = 1; i < target.length; i++) {
    const pair = target.slice(i - 1, i + 1);
    pairs.set(pair, (pairs.get(pair) || 0) + 1);
  }
  let shared = 0;
  for (let i = 1; i < heard.length; i++) {
    const pair = heard.slice(i - 1, i + 1);
    if (pairs.get(pair)) {
      pairs.set(pair, pairs.get(pair) - 1);
      shared++;
    }
  }
  return (2 * shared) / (target.length + heard.length - 2) >= 0.35;
}

export function checkCoverage(diff, evidence, allowAudio = false) {
  const { T, tOk } = diff;
  const local = evidence.length && (allowAudio || related(diff)) ? locate(T, evidence) : [];
  const credit = tOk.map((hit, i) => {
    const item = local[i];
    if (item?.omitted) return 0;
    if (hit || (allowAudio && item?.verified)) return 1;
    return item?.credit ?? 0;
  });
  // 两个相同的词只念一次，文字和声音有时会分别对到第一个、第二个位置。
  // 先给已识别的词保留所需次数，剩下的独立发音才可为同形词补分。
  const reserved = new Map();
  for (const [i, { norm }] of T.entries()) {
    if (tOk[i] && !local[i]?.credit) reserved.set(norm, (reserved.get(norm) || 0) + 1);
  }
  for (const [i, { norm }] of T.entries()) {
    if (!tOk[i] && credit[i] && reserved.get(norm)) {
      reserved.set(norm, reserved.get(norm) - 1);
      credit[i] = 0;
    }
  }
  const recovered = T.filter((_, i) => !tOk[i] && credit[i] > 0).map((t) =>
    t.raw.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, ""),
  );
  const extra = surplus(diff, credit, local);
  const total = credit.reduce((sum, value) => sum + value, 0);
  const score = Math.round((100 * total) / Math.max(1, T.length + extra.length));
  // 声音能定位而且两种识别都缺这个词时，长句中也不能让平均值掩盖它。
  const missing = tOk.findIndex(
    (hit, i) => local[i]?.omitted || (!hit && local[i]?.credit != null && !credit[i]),
  );
  const incomplete = score < 90 || missing >= 0 || extra.length > 0;
  const first = missing >= 0 ? missing : credit.findIndex((n) => n < 1);
  const chunk =
    !incomplete || first < 0
      ? ""
      : T.slice(Math.max(0, first - 1), first + 2)
          .map((t) => t.raw)
          .filter(Boolean)
          .join(" ");
  return { score, recovered, extra, chunk, incomplete, missing: missing >= 0 };
}

// ---------- 句子比对 ----------
const ONES =
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(
    " ",
  );
const TENS = ",,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety".split(",");
function numWords(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
  if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : "");
  if (n < 10000)
    return numWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + numWords(n % 1000) : "");
  return String(n);
}
const PAIRS = {
  "i am": "im",
  "you are": "youre",
  "they are": "theyre",
  "it is": "its",
  "that is": "thats",
  "there is": "theres",
  "what is": "whats",
  "do not": "dont",
  "does not": "doesnt",
  "did not": "didnt",
  "is not": "isnt",
  "are not": "arent",
  "can not": "cant",
  "will not": "wont",
  "i will": "ill",
  "you will": "youll",
  "i would": "id",
  "i have": "ive",
  "let us": "lets",
  "we have": "weve",
  "it will": "itll",
  "that will": "thatll",
};
const SINGLE = { cannot: "cant", okay: "ok", "o.k.": "ok", mister: "mr", doctor: "dr" };
// 返回 [{raw, norm}]，norm 可能是合并后的缩写形式
function tokenize(text) {
  const raw = String(text)
    .replace(/[’‘]/g, "'")
    .replace(/%/g, " percent")
    .replace(/\$/g, "")
    .split(/\s+/)
    .flatMap((w) => w.replace(/-(?=[A-Za-z])/g, "- ").split(" "))
    .filter(Boolean);
  let toks = [];
  for (const r of raw) {
    let n = r
      .toLowerCase()
      .replace(/[^a-z0-9'.]/g, "")
      .replace(/\.(?=\s|$)/g, "")
      .replace(/\.$/, "");
    if (/^\d+$/.test(n)) {
      numWords(+n)
        .split(" ")
        .forEach((p, i) => toks.push({ raw: i ? "" : r, norm: p }));
      continue;
    }
    n = n.replace(/[.']/g, "");
    if (SINGLE[n]) n = SINGLE[n];
    if (n) toks.push({ raw: r, norm: n });
  }
  // 合并 "do not" -> "dont" 等，让缩写与完整形式都算对
  const out = [];
  for (let i = 0; i < toks.length; i++) {
    const pair = toks[i + 1] && PAIRS[toks[i].norm + " " + toks[i + 1].norm];
    if (pair) {
      out.push({ raw: toks[i].raw + " " + toks[i + 1].raw, norm: pair });
      i++;
    } else out.push(toks[i]);
  }
  return out;
}
function compare(target, said) {
  const T = tokenize(target),
    U = tokenize(said);
  const m = T.length,
    n = U.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--)
      dp[i][j] = T[i].norm === U[j].norm ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const tOk = new Array(m).fill(false),
    uOk = new Array(n).fill(false);
  for (let i = 0, j = 0; i < m && j < n;) {
    if (T[i].norm === U[j].norm) {
      tOk[i] = uOk[j] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const hit = tOk.filter(Boolean).length;
  return {
    T,
    U,
    tOk,
    uOk,
    score: m ? Math.round((hit / m) * 100) : 0,
    missed: T.filter((t, i) => !tOk[i]).map((t) => t.raw),
  };
}
function bestOf(target, alts) {
  let best = null;
  for (const a of alts) {
    const c = compare(target, a);
    if (!best || c.score > best.score) best = c;
  }
  return best;
}

export { compare, bestOf, tokenize };

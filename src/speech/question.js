// 只判断末句的建议走向，保留正文、问号和模型本身的重音。
const wh =
  /^(?:(?:at|in|on|from|to|for|by|with|under|of|about|around)\s+)?(?:what|which|whose|who|whom|where|when|why|how)\b/;
const auxiliary =
  /^(?:am|is|are|was|were|do|does|did|can|could|will|would|shall|should|may|might|must|have|has|had|won't|can't)(?:n't)?\b/;

export function questionTone(text) {
  if (typeof text !== "string") return null;
  const end = text
    .trim()
    .toLowerCase()
    .replaceAll("’", "'")
    .replace(/[”"')\]»\s]+$/, "");
  if (!/[?？][!！]*$/.test(end)) return null;
  // U.S. / S.A.F.E. 等词内的句点不切句，最后一句之前的陈述或其他问题不决定尾调。
  const sentence = end
    .replace(/[?？!！]+$/, "")
    .replace(/\b(?:[a-z]\.){2,}|\b(?:dr|mr|mrs|ms|prof)\./g, (s) => s.replaceAll(".", ""))
    .split(/(?:[.!?:;]+(?!\d)|[。？！：；…—]+)[”"']*\s*/)
    .at(-1)
    .trim();
  if (!/[a-z0-9]/.test(sentence)) return null;
  if (/,\s*(?:right|correct|eh|okay|ok|yeah|yes|no)$/.test(sentence)) return "rise";

  // 区分 "If …, what would …?" 与 "Can you tell me what …?"，也允许句尾的 please。
  const parts = sentence
    .split(/[,，]\s*/)
    .map((part) => part.replace(/^[“‘"'\s]+/, "").replace(/^(?:and|so|but|then|now|well)\s+/, ""));
  const main = parts.findLastIndex((part) => wh.test(part) || auxiliary.test(part));
  const question = parts.slice(Math.max(0, main)).join(", ");
  if (/^(?:how|what) about\b/.test(question)) return "rise";
  if (wh.test(question)) return "fall";

  // 二选一通常在最后一个选项落下。询问是否有任一项、是否能出示证件等仍是是非问句。
  if (/\sor\s+\w/.test(question)) {
    const inclusive = /^(?:(?:do|does|did) \w+ have\b|(?:can|may|could) i see\b)|\b(?:any|anything|either)\b/;
    if (!inclusive.test(question)) return "fall";
  }
  return "rise";
}

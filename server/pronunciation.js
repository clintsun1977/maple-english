// 只用于本地朗读。保留原文供词卡显示、搜索和听写评分。
const units = { cm: "centimetre", km: "kilometre", GB: "gigabyte" };

function spokenUnit(_, count, unit) {
  const plural = count === "1" ? "" : "s";
  return `${count} ${units[unit]}${plural}`;
}

function dottedInitials(abbreviation, offset, text) {
  // U.S. trade 中的最后一个点属于缩写，in B.C. 中的点兼作句号。
  const rest = text.slice(offset + abbreviation.length);
  const period = /^\s+[a-z]|^[,;:!?'’]/.test(rest) ? "" : ".";
  return abbreviation[0] + " " + abbreviation[2] + period;
}

export function forKokoro(text) {
  return (
    text
      // Kokoro 会先把 $10 转成 ten dollars。金额带量级时需先调整词序。
      .replace(/\$(\d+(?:\.\d+)?) (million|billion)(?=[.,!?;:]|$| in\b)/g, "$1 $2 dollars")
      .replace(/\b(\d+(?:,\d{3})*(?:\.\d+)?) (cm|km|GB)\b(?!\/)/g, spokenUnit)
      .replace(/(?<!\S)-40\b(?!\.\d)/g, "minus forty")
      .replace(/\b(call|dial) 911\b/gi, "$1 nine one one")
      .replace(/\b(call|dial) 811\b/gi, "$1 eight one one")
      .replace(/^911(?=, what's your emergency)/i, "nine one one")
      .replace(/\bHighway 401\b/g, "Highway four oh one")
      .replace(/\bYonge Street\b/g, "Young Street")
      .replace(/\b([Tt]he) 6ix\b/g, "$1 Six")
      .replace(/\bG7\b/g, "G seven")
      .replace(/\b(?:U\.S|B\.C)\.(?!\w)/g, dottedInitials)
      // 只拼读明确逐字母念的缩写，保留 NATO、PAL 等按单词念的形式。
      .replace(/\b(?:CRA|NDP|TFSA|RRSP|RCMP|GST|EI|IT(?= support\b))\b/g, (word) => word.split("").join(" "))
  );
}

import { isLocalRequest, json, readBody } from "./http.js";
import { forKokoro } from "./pronunciation.js";

const words = (text) => text.match(/[\p{Script=Latin}0-9]+(?:['’.-][\p{Script=Latin}0-9]+)*/gu) || [];
const clean = (s) => s.replace(/[ˈˌ\u200d]/gu, "");

// eSpeak 只负责把原文映射到单词位置。最终对比的两条音素序列都来自音频。
export async function wordPlan(text, spoken, british = false) {
  const { phonemize } = await import("phonemizer");
  const language = british ? "en-gb" : "en-us";
  const original = words(text);
  if (!original.length || original.length > 120) return [];
  const line = forKokoro(spoken);
  const ipa = clean((await phonemize(line, language)).join(" "))
    .trim()
    .split(/\s+/);
  if (ipa.length === original.length) return original.map((word, i) => ({ word, ipa: ipa[i] }));

  // 数字、缩写或连字符让整句分词错位时，分别查询每个词的读音。
  const parts = words(line);
  let from = 0,
    suffix = 0;
  while (from < original.length && original[from] === parts[from]) from++;
  while (suffix < original.length - from && original.at(-1 - suffix) === parts.at(-1 - suffix)) suffix++;
  const result = [];
  for (const [i, word] of original.entries()) {
    const actual =
      i === from && from + suffix + 1 === original.length
        ? parts.slice(from, parts.length - suffix).join(" ")
        : word;
    const value = (await phonemize(actual || word, language)).join("");
    result.push({ word, ipa: clean(value).replace(/\s+/g, "") });
  }
  return result;
}

export async function phoneticsRoute(req, res, next) {
  if (req.url.split("?")[0] !== "/api/phonetics") return next();
  res.setHeader("Cache-Control", "no-store");
  if (!isLocalRequest(req)) return json(res, 403, { error: "仅限本机访问。" });
  if (req.method !== "POST") return json(res, 405, { error: "仅支持 POST。" });
  if (req.headers["content-type"]?.split(";")[0] !== "application/json")
    return json(res, 415, { error: "请发送 JSON。" });
  try {
    const { text, spoken, british } = await readBody(req);
    if (
      ![text, spoken].every((s) => typeof s === "string" && s.length <= 500 && s.trim()) ||
      typeof british !== "boolean"
    )
      return json(res, 400, { error: "请提供一条英文例句。" });
    return json(res, 200, await wordPlan(text, spoken, british));
  } catch {
    if (!res.destroyed) json(res, 400, { error: "无法定位例句读音。" });
  }
}

import { isLocalRequest, json, readBody } from "./http.js";
import { wordPlan } from "../src/features/shadow/word-plan.js";

export { wordPlan };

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

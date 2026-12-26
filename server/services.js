import { asrRoute } from "./asr-route.js";
import { coachRoute } from "./coach.js";
import { isLocalRequest, json } from "./http.js";
import { localVoice } from "./local-voice.js";
import { installed } from "./model-files.js";
import { phoneticsRoute } from "./phonetics.js";
import { createProvider } from "./providers.js";
import { scoreRoute } from "./score-route.js";
import { warmWordScorer } from "./score-words.js";
import { speechRoute } from "./speech-route.js";

function health(req, res, next) {
  if (req.url.split("?")[0] !== "/api/health") return next();
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!isLocalRequest(req)) return json(res, 403, { error: "仅限本机访问。" });
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return json(res, 405, { error: "仅支持 GET。" });
  }
  return json(res, 200, { app: "maple-english" });
}

function speech(env) {
  const provider = env.TTS_PROVIDER?.trim().toLowerCase() || "kokoro";
  try {
    const service = ["kokoro", "browser"].includes(provider) ? localVoice() : createProvider(env);
    // 外部接口只读原文。单音节始终用设备上的 Kokoro，避免把音标直接发给文字朗读接口。
    const syllables = service.id === "kokoro" ? service : installed() ? localVoice() : null;
    return speechRoute(service, "", syllables);
  } catch (error) {
    return speechRoute(null, error.message);
  }
}

// 每个服务实例共享模型队列与限流状态，开发和本机发行版使用同一组接口。
export function createServices(env = process.env) {
  const routes = [
    health,
    coachRoute(env),
    asrRoute({ warm: warmWordScorer }),
    scoreRoute(),
    phoneticsRoute,
    speech(env),
  ];
  return async function services(req, res, next) {
    let index = 0;
    const dispatch = () => {
      const route = routes[index++];
      return route ? route(req, res, dispatch) : next();
    };
    try {
      await dispatch();
    } catch {
      if (res.destroyed || res.writableEnded) return;
      if (res.headersSent) return res.destroy();
      json(res, 500, { error: "本机服务暂时不可用，请稍后再试。" });
    }
  };
}

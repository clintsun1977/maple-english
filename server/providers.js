// 密钥和上游地址只存在于服务端的闭包中。路由负责限制文本长度及核对音色。
function required(env, name) {
  const value = env[name]?.trim();
  if (!value) throw new Error("请设置 " + name + "。");
  return value;
}

function apiKey(env, name) {
  const key = required(env, name);
  if (!/^[\x21-\x7e]+$/.test(key)) throw new Error("请检查 " + name + " 的格式。");
  return key;
}

function speechModel(model) {
  if (/haiku|claude|sonnet/i.test(model))
    throw new Error("Claude 文本模型无法直接生成音频。要开启发音讲解，请配置 ANTHROPIC_API_KEY。");
  return model;
}

function post(url, headers, body, signal) {
  return fetch(url, { method: "POST", redirect: "error", headers, body, signal });
}

const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const escapeXml = (text) => text.replace(/[&<>"']/g, (char) => entities[char]);

function azure(env) {
  const region = required(env, "AZURE_SPEECH_REGION").toLowerCase();
  if (!/^[a-z][a-z0-9]*$/.test(region)) throw new Error("请检查 Azure 语音区域代码。");
  const key = apiKey(env, "AZURE_SPEECH_KEY");
  const endpoint = "https://" + region + ".tts.speech.microsoft.com/cognitiveservices/v1";
  return {
    id: "azure",
    label: "Azure 语音",
    voices: [
      { id: "en-CA-ClaraNeural", label: "Clara · 加拿大英语（女声）" },
      { id: "en-CA-LiamNeural", label: "Liam · 加拿大英语（男声）" },
    ],
    request({ text, voice, signal }) {
      const ssml =
        '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-CA">' +
        '<voice name="' +
        escapeXml(voice) +
        '">' +
        escapeXml(text) +
        "</voice></speak>";
      return post(
        endpoint,
        {
          "Ocp-Apim-Subscription-Key": key,
          "User-Agent": "MapleEnglish",
          "Content-Type": "application/ssml+xml",
          "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3",
        },
        ssml,
        signal,
      );
    },
  };
}

function elevenLabs(env) {
  const key = apiKey(env, "ELEVENLABS_API_KEY");
  const voiceId = required(env, "ELEVENLABS_VOICE_ID");
  if (!/^[a-zA-Z0-9_-]+$/.test(voiceId)) throw new Error("请检查 ElevenLabs 音色 ID。");
  const model = speechModel(env.ELEVENLABS_MODEL?.trim() || "eleven_multilingual_v2");
  const endpoint = "https://api.elevenlabs.io/v1/text-to-speech/" + voiceId + "?output_format=mp3_44100_128";
  return {
    id: "elevenlabs",
    label: "ElevenLabs",
    voices: [{ id: voiceId, label: "ElevenLabs 已配置音色" }],
    request({ text, signal }) {
      return post(
        endpoint,
        {
          "xi-api-key": key,
          "Content-Type": "application/json",
        },
        JSON.stringify({ text, model_id: model }),
        signal,
      );
    },
  };
}

function speechEndpoint(raw) {
  if (!/^https?:\/\//i.test(raw) || !URL.canParse(raw)) throw new Error("请填写完整的 TTS_ENDPOINT 地址。");
  const url = new URL(raw);
  const local = ["localhost", "[::1]"].includes(url.hostname) || /^127\.\d+\.\d+\.\d+$/.test(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) {
    throw new Error("语音接口必须使用 HTTPS，仅本机回环地址允许 HTTP。");
  }
  if (
    url.username ||
    url.password ||
    url.hash ||
    [...url.searchParams.keys()].some((k) =>
      /(?:^|[-_])(key|token|secret|signature|auth|password|authorization|apikey|accesstoken)$/i.test(k),
    )
  ) {
    throw new Error("语音接口地址不能含凭据或片段，请将密钥设在 TTS_API_KEY。");
  }
  if (/(^|\.)anthropic\.com\.?$/i.test(url.hostname) || /\/messages\/?$/i.test(url.pathname)) {
    throw new Error("Anthropic Messages 只返回文本，请填写能返回 MP3 的语音合成接口。");
  }
  return url.href;
}

function compatible(env) {
  const endpoint = speechEndpoint(required(env, "TTS_ENDPOINT"));
  const model = speechModel(required(env, "TTS_MODEL"));
  const voiceId = required(env, "TTS_VOICE");
  const headers = { "Content-Type": "application/json" };
  if (env.TTS_API_KEY?.trim()) headers.Authorization = "Bearer " + apiKey(env, "TTS_API_KEY");
  return {
    id: "compatible",
    label: "自定义语音接口",
    voices: [{ id: voiceId, label: voiceId }],
    request({ text, signal }) {
      return post(
        endpoint,
        headers,
        JSON.stringify({
          model,
          input: text,
          voice: voiceId,
          response_format: "mp3",
        }),
        signal,
      );
    },
  };
}

export function createProvider(env) {
  switch (env.TTS_PROVIDER?.trim().toLowerCase()) {
    case undefined:
    case "":
      return null;
    case "azure":
      return azure(env);
    case "elevenlabs":
      return elevenLabs(env);
    case "compatible":
      return compatible(env);
    default:
      throw new Error("TTS_PROVIDER 只支持 azure、elevenlabs 或 compatible。");
  }
}

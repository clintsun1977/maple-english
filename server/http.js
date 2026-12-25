const MAX_BODY = 8 * 1024;
const LOOPBACK = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

export function isLocalRequest(req) {
  if (!LOOPBACK.has(req.socket.remoteAddress)) return false;
  const { host, origin } = req.headers;
  if (!/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/i.test(host)) return false;
  const address = (req.socket.encrypted ? "https://" : "http://") + host;
  // 同源 GET 通常不带 Origin。会触发计费的 POST 必须来自同源页面。
  if (!origin) return req.method === "GET" && origin === undefined;
  return URL.canParse(address) && origin === new URL(address).origin;
}

export function json(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

export async function readBody(req) {
  const chunks = [];
  let size = 0;
  // 提前退出时保留连接，让客户端能收到 413。
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > MAX_BODY) {
      req.resume();
      throw new RangeError();
    }
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

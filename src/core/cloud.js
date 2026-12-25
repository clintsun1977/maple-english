import { inArtifact } from "./device.js";
import { parseState } from "./profile.js";
const withTimeout = (p, ms) =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej({ code: "timeout" }), ms))]);

// 云端：claude.ai 账号下的私有空间 data/users/<id>/<用户名>
const cloud = { db: null, uid: null };
cloud.ready = (async () => {
  if (!inArtifact) return false;
  try {
    const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    if (!db || !user) return false;
    const uid = await user.id();
    if (!uid) return false;
    cloud.db = db;
    cloud.uid = uid;
    return true;
  } catch {
    return false;
  }
})();
const profileRef = (slug) => cloud.db.collection("data/users/" + cloud.uid).doc(slug);
async function pack(obj) {
  const json = JSON.stringify(obj);
  if (typeof CompressionStream === "undefined") return { fmt: "json", body: json };
  const stream = new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"));
  const buf = new Uint8Array(await new Response(stream).arrayBuffer());
  let bin = "";
  for (let i = 0; i < buf.length; i += 0x8000)
    bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return { fmt: "gz64", body: btoa(bin) };
}
async function unpack(d) {
  if (!d) return null;
  if (d.fmt === "json") return parseState(d.body);
  const buf = Uint8Array.from(atob(d.body), (c) => c.charCodeAt(0));
  const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
  return parseState(await new Response(stream).text());
}

// 连续学习时合并写入，每次写入捕获对应用户名，切换用户时不混写。
let timer;
let pending;
let writing = Promise.resolve();
export function cloudSave(user, state) {
  if (!cloud.db) return;
  setSync("saving");
  pending = { user, state };
  clearTimeout(timer);
  timer = setTimeout(cloudFlush, 2500);
}
export function cloudFlush() {
  clearTimeout(timer);
  if (!pending) return writing;
  const { user, state } = pending;
  pending = null;
  writing = writing.then(async () => {
    try {
      const updatedAt = state.updatedAt;
      const data = await pack(state);
      await profileRef(user.slug).set({ name: user.name, updatedAt, ...data });
      if (!pending) setSync("synced");
    } catch (error) {
      setSync(error?.code === "quota_exceeded" ? "full" : "error");
    }
  });
  return writing;
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) cloudFlush();
});
function setSync(state) {
  const el = document.getElementById("syncBadge");
  if (!el) return;
  const m = {
    synced: ["☁️ 已同步", "进度已保存到你的 claude.ai 账号，换设备也能继续"],
    saving: ["☁️ 保存中…", ""],
    local: ["💾 本机保存", "进度保存在这个浏览器里"],
    error: ["⚠️ 云端未保存", "云端保存失败，进度已存在本机，稍后会再试"],
    full: ["⚠️ 云端已满", "云端空间已满，进度只保存在本机"],
  }[state] || ["", ""];
  el.textContent = m[0];
  el.title = m[1];
}

export { cloud, profileRef, withTimeout, unpack, setSync };

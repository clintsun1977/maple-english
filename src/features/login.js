import { $, esc, toast } from "../core/dom.js";
import { inArtifact, isTouch, lsGet } from "../core/device.js";
import { LAST_KEY } from "../core/profile.js";
import { currentUser, loadUser, knownProfiles } from "../core/store.js";
import { cloudFlush } from "../core/cloud.js";
import { stopScene } from "./speaking/index.js";
async function showLogin() {
  $("#login").hidden = false;
  $("#loginName").value = currentUser ? "" : lsGet(LAST_KEY) || "";
  if (!isTouch) $("#loginName").focus();
  $("#loginNote").textContent = inArtifact
    ? "进度会保存到你的 claude.ai 账号里，电脑和手机打开都能接着学。"
    : "进度保存在这个浏览器里。";
  const box = $("#knownUsers");
  box.innerHTML = "";
  const names = await knownProfiles();
  box.innerHTML = names.length
    ? `<span class="muted small">之前用过：</span>` +
      names
        .map((n) => `<button type="button" class="ghost" data-user="${esc(n)}">👤 ${esc(n)}</button>`)
        .join("")
    : "";
}
export function initLogin(onLogin) {
  $("#knownUsers").addEventListener("click", (e) => {
    const b = e.target.closest("[data-user]");
    if (b) login(b.dataset.user);
  });
  $("#loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    login($("#loginName").value);
  });
  $("#btnSwitchUser").onclick = async () => {
    stopScene();
    await cloudFlush();
    showLogin();
  };
  async function login(name) {
    name = String(name || "")
      .trim()
      .slice(0, 30);
    if (!name) return toast("请输入名字");
    const btn = $("#loginForm button");
    btn.disabled = true;
    btn.textContent = "载入中…";

    await loadUser(name);
    $("#userName").textContent = name;
    btn.disabled = false;
    btn.textContent = "开始";
    $("#login").hidden = true;

    onLogin();
    toast(`你好，${name}！`);
  }
  const last = lsGet(LAST_KEY);
  if (last) login(last);
  else showLogin();
}

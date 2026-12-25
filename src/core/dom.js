const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
let toastT;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 2200);
}
// ---------- 页面内确认框（网页版不支持 confirm 弹窗） ----------
function askConfirm(msg) {
  return new Promise((res) => {
    const dlg = $("#confirmDlg");
    $("#confirmMsg").textContent = msg;
    dlg.onclose = () => res(dlg.returnValue === "ok");
    dlg.returnValue = "";
    dlg.showModal();
  });
}

export { $, $$, esc, toast, askConfirm };

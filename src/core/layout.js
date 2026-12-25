import { $, $$ } from "./dom.js";
import { lsGet, lsSet } from "./device.js";
const LAYOUT_KEY = "maple-en-layout";
let layout = lsGet(LAYOUT_KEY) || "right"; // 所有设备默认右手布局，电脑和 iPad 横屏界面一致
function applyLayout() {
  document.body.classList.remove("layout-right", "layout-left", "layout-top");
  document.body.classList.add("layout-" + layout);
  $$("#setLayout button").forEach((b) => b.classList.toggle("active", b.dataset.l === layout));
}
export function initLayout() {
  applyLayout();
  $("#setLayout").addEventListener("click", (e) => {
    const b = e.target.closest("[data-l]");
    if (!b) return;
    layout = b.dataset.l;
    lsSet(LAYOUT_KEY, layout);
    applyLayout();
  });
  // iPad 弹出键盘时，把固定在底部的按钮抬到键盘上方
  if (window.visualViewport) {
    const updKb = () => {
      const kb = Math.max(0, window.innerHeight - visualViewport.height - visualViewport.offsetTop);
      document.documentElement.style.setProperty("--kb", (kb > 80 ? kb : 0) + "px");
    };
    visualViewport.addEventListener("resize", updKb);
    visualViewport.addEventListener("scroll", updKb);
  }
}

export { layout };

import { $, toast, askConfirm } from "../core/dom.js";
import { inArtifact } from "../core/device.js";
import { progress, currentUser, save, replaceState } from "../core/store.js";
import { DEFAULT, parseState } from "../core/profile.js";
import { dateKey } from "../core/dates.js";
function bindSettings() {
  const st = progress.settings;
  $("#setRate").value = st.rate;
  $("#exampleRate").value = st.naturalExamples ? "natural" : "global";
  $("#rateVal").textContent = st.rate + "x";
  $("#setNewPerDay").value = st.newPerDay;
  $("#setDictGoal").value = st.dictGoal;
  $("#setSpeakGoal").value = st.speakGoal;
  $("#setIdiomPerDay").value = st.idiomPerDay;
}
export function initSettings(onRestore) {
  $("#exampleRate").onchange = (e) => {
    progress.settings.naturalExamples = e.target.value === "natural";
    save();
  };
  $("#setRate").oninput = (e) => {
    progress.settings.rate = +e.target.value;
    $("#rateVal").textContent = progress.settings.rate + "x";
    save();
  };
  const numSet = (id, k) =>
    ($(id).onchange = (e) => {
      const v = Math.max(1, Math.min(50, parseInt(e.target.value) || DEFAULT.settings[k]));
      progress.settings[k] = v;
      e.target.value = v;
      save();
    });
  numSet("#setNewPerDay", "newPerDay");
  numSet("#setDictGoal", "dictGoal");
  numSet("#setSpeakGoal", "speakGoal");
  numSet("#setIdiomPerDay", "idiomPerDay");
  $("#btnExport").onclick = async () => {
    const filename = `maple-english-${currentUser ? currentUser.slug : "backup"}-${dateKey()}.json`,
      json = JSON.stringify(progress, null, 1);
    const dl = inArtifact ? await window.claude.use("downloads").catch(() => null) : null;
    if (dl) {
      try {
        await dl.save({ filename, data: json });
        toast("已导出");
      } catch {
        toast("没有导出");
      }
      return;
    }
    if (inArtifact) return toast("这里不能导出文件");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("#btnImport").onclick = () => $("#importFile").click();
  $("#importFile").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data.cards || !data.settings) throw new Error("bad");

      const restored = parseState(data);
      if (!restored) throw new Error("bad");
      replaceState(restored);
      onRestore();
      toast("导入成功");
    } catch {
      toast("文件格式不正确");
    }
    e.target.value = "";
  };
  $("#btnReset").onclick = async () => {
    if (
      !(await askConfirm(
        `确定清空「${currentUser ? currentUser.name : ""}」的所有学习进度？此操作不能撤销（建议先导出备份）。`,
      ))
    )
      return;

    replaceState({ ...structuredClone(DEFAULT), settings: progress.settings });
    onRestore();
    toast("已清空");
  };
}

export { bindSettings };

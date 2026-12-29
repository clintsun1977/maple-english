import { $, $$, toast } from "../core/dom.js";
import { localServer } from "../core/device.js";
import { progress, save, today } from "../core/store.js";
import { DAY, dateKey, startOfToday } from "../core/dates.js";
import { IDIOM_LIST, FOCUS, FOCUS_NOTE } from "./vocabulary/catalog.js";
import { wordDeck } from "./vocabulary/deck.js";
import { dueCards, remainingReviews } from "./vocabulary/review.js";
import { resetVocabulary } from "./vocabulary/index.js";
import { setDictFocus } from "./listen.js";
import { canPractice } from "./shadow/practice.js";
import { dailyPlan } from "./pronunciation/history.js";
import { lessonById } from "../content/pronunciation.js";
const TIPS = [
  "听不懂的时候，大胆说：<b>Sorry, could you say that again?</b> 加拿大人非常习惯这句话。",
  "CBC 新闻的开头一句就是摘要，先抓住它：<b>谁、发生了什么、在哪里</b>。",
  "跟读时模仿的是<b>语调和节奏</b>，不只是单词。把自己的录音和原音对比，进步最快。",
  "每天 30 分钟，比周末一次 3 小时有效得多。关键是连续天数。",
  '听力差往往不是单词不认识，而是<b>连读</b>没听出来，比如 "want to" 会读成 "wanna"。听写最能暴露这个问题。',
  "在超市、Tim Hortons 主动多说一句，比如 <b>How's your day going?</b> 就是免费的口语课。",
  "新闻里听到的生词，直接在「单词」页点「添加生词」，把原句粘贴进去当例句。",
  '<b>eh</b> 是加拿大口头禅，放在句尾表示 "对吧？"：<i>Nice day, eh?</i>',
];
function streak() {
  const active = (k) => {
    const d = progress.days[k];
    return d && d.nw + d.rv + d.dict + d.speak + (d.nwI || 0) + (d.rvI || 0) > 0;
  };
  let n = 0,
    d = new Date();
  if (!active(dateKey(d))) d.setDate(d.getDate() - 1);
  while (active(dateKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
function renderHome() {
  const t = today(),
    st = progress.settings;
  const due = dueCards(wordDeck(), progress.cards, Date.now(), remainingReviews(st, t)).length;
  const reviewed = t.rv || 0;
  const vocabDone = t.nw >= st.newPerDay && due === 0;
  const dueI = dueCards(IDIOM_LIST, progress.cards).length,
    nwI = t.nwI || 0;
  const goals = [
    {
      tab: "vocab",
      title: "📖 单词",
      num: `${t.nw}/${st.newPerDay}`,
      sub: `新词 · 已复习 ${reviewed} · 今日待复习 ${due}`,
      p: (Math.min(t.nw, st.newPerDay) + reviewed) / (st.newPerDay + reviewed + due),
      done: vocabDone,
    },
    {
      tab: "idioms",
      title: "💬 俗语",
      num: `${nwI}/${st.idiomPerDay}`,
      sub: `新俗语 · 待复习 ${dueI}`,
      p: Math.min(1, nwI / st.idiomPerDay) * (dueI ? 0.9 : 1),
      done: nwI >= st.idiomPerDay && dueI === 0,
    },
    {
      tab: "listen",
      title: "🎧 听写",
      num: `${t.dict}/${st.dictGoal}`,
      sub: "句",
      p: Math.min(1, t.dict / st.dictGoal),
      done: t.dict >= st.dictGoal,
    },
    {
      tab: "speak",
      title: "🎤 口语",
      num: `${t.speak}/${st.speakGoal}`,
      sub: "句跟读",
      p: Math.min(1, t.speak / st.speakGoal),
      done: t.speak >= st.speakGoal,
    },
  ];
  $("#goals").innerHTML = goals
    .filter((g) => canPractice || g.tab !== "speak")
    .map(
      (g) => `
    <div class="card goal ${g.done ? "done" : ""}" data-go="${g.tab}">
      <h4>${g.title} ${g.done ? "✅" : ""}</h4>
      <div><span class="num">${g.num}</span> <span class="muted small">${g.sub}</span></div>
      <div class="bar"><i style="width:${Math.round(g.p * 100)}%"></i></div>
    </div>`,
    )
    .join("");
  $("#streakNum").textContent = streak();
  if (canPractice) {
    const plan = dailyPlan(progress.pronunciation);
    $("#soundTopics").textContent = plan.ids.map((id) => lessonById.get(id).label).join(" · ");
    $("#soundCount").textContent = plan.done.length + " / 3　›";
  }
  const entries = Object.entries(progress.cards);
  const cards = entries.filter(([k]) => !k.startsWith("i:")).map(([, c]) => c);
  const idiomCards = entries.filter(([k]) => k.startsWith("i:")).length;
  const avg = (s) => (s.n ? Math.round(s.sum / s.n) : "–");
  const stats = [
    ["已学单词", cards.length],
    ["已掌握（间隔≥21天）", cards.filter((c) => c.iv >= 21).length],
    ["已学俗语", idiomCards],
  ];
  if (localServer) {
    stats.push(["听写总句数", progress.dictStats.n], ["听写平均分", avg(progress.dictStats)]);
  } else {
    const count = Object.values(progress.days).reduce((n, d) => n + (Number(d?.dict) || 0), 0);
    stats.push(["听写总句数", count]);
  }
  if (canPractice)
    stats.push(["口语总句数", progress.speakStats.n], ["口语平均分", avg(progress.speakStats)]);
  $("#stats").innerHTML = stats
    .map(([k, v]) => `<div class="stat"><b>${v}</b><span class="muted small">${k}</span></div>`)
    .join("");
  const dayNum = Math.floor(startOfToday() / DAY);
  $("#dailyTip").innerHTML = "💡 " + TIPS[dayNum % TIPS.length];
}

export function applyFocus() {
  const f = Object.hasOwn(FOCUS, progress.settings.focus) ? progress.settings.focus : "balanced";
  resetVocabulary(f);
  setDictFocus(f);
  $$("#focusSeg button").forEach((b) => b.classList.toggle("active", b.dataset.focus === f));
  $("#focusNote").textContent = FOCUS_NOTE[f];
}
export function initHome(showTab) {
  $("#soundGoal").onclick = () => showTab("pronounce");
  $("#goals").addEventListener("click", (e) => {
    const g = e.target.closest("[data-go]");
    if (!g) return;
    showTab(g.dataset.go);
  });
  $("#focusSeg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-focus]");
    if (!b || b.dataset.focus === progress.settings.focus) return;
    progress.settings.focus = b.dataset.focus;
    save();
    applyFocus();
    renderHome();
    toast(`学习方向：${FOCUS[b.dataset.focus]}。之后的新词和听写会按这个方向安排`);
  });
}

export { renderHome };

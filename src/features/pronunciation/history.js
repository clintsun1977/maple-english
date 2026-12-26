import { dateKey } from "../../core/dates.js";
import { lessonById, lessons } from "../../content/pronunciation.js";

const targets = new Map(lessons.flatMap(({ id, sounds = [] }) => sounds.map((ipa) => [ipa, id])));
// 同一个音会出现在多组对比中。明确听到替换时，推荐包含两个音的那一组。
const contrasts = new Map([
  ["s:θ", "th"],
  ["d:ð", "th-voice"],
  ["ʃ:tʃ", "ch"],
  ["v:f", "fv"],
  ["s:z", "sz"],
  ["æ:ʌ", "cup"],
]);
const count = (x) => (Number.isSafeInteger(x) && x > 0 ? Math.min(x, 1e9) : 0);
function add(totals, id, total, issues) {
  if (!lessonById.has(id) || !count(total)) return;
  const prior = totals[id] || {};
  totals[id] = {
    total: count(prior.total) + count(total),
    issues: Math.min(count(prior.total), count(prior.issues)) + Math.min(count(total), count(issues)),
  };
}

function focusFor(word, phone, last) {
  const { expected, heard } = phone;
  const contrast = contrasts.get(expected + ":" + heard);
  if (phone.state === "issue" && contrast) return contrast;
  if (last) {
    if (
      /[a-rt-z]s$/i.test(word) &&
      /^(s|z)$/.test(expected) &&
      !/^(as|bus|does|has|his|is|its|news|this|thus|us|was|yes|always)$/i.test(word)
    )
      return "plural";
    if (
      /[a-z]{2}ed$/i.test(word) &&
      /^(t|d)$/.test(expected) &&
      !/^(need|speed|feed|seed|indeed|breed|bleed)$/i.test(word)
    )
      return "past";
    if (!expected || (!heard && phone.state === "issue") || /^(b|d|k|p|t|ɡ|g)$/.test(expected)) return "coda";
  }
  return targets.get(expected);
}

// 计数只来自有把握的音，不把转写失败、没听清或跳过的音算成用户的错误。
export function observations(result) {
  const totals = {};
  const { sounds, rhythm } = result;
  if (!sounds || result.review || result.score < 45 || sounds.score < 50) return totals;
  for (const { word, phones } of sounds.words || []) {
    for (const [i, phone] of phones.entries()) {
      if (phone.state !== "match" && phone.state !== "issue") continue;
      const id = focusFor(word, phone, i === phones.length - 1);
      add(totals, id, 1, Number(phone.state === "issue"));
    }
  }
  if (!result.incomplete && result.score >= 80) {
    for (const id of ["stress", "phrasing"]) {
      const stat = rhythm?.practice?.[id];
      if (stat) add(totals, id, stat.total, stat.issues);
    }
  }
  return totals;
}

function shift(date, days) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function combine(totals, source) {
  for (const [id, entry] of Object.entries(source || {})) add(totals, id, entry?.total, entry?.issues);
  return totals;
}

function windowTotals(history, first, days) {
  const totals = {};
  for (let d = 0; d < days; d++) combine(totals, history?.days?.[dateKey(shift(first, d))]);
  return totals;
}

export function weekly(history, now = new Date()) {
  const monday = shift(now, -((now.getDay() + 6) % 7));
  return {
    current: windowTotals(history, monday, 7),
    previous: windowTotals(history, shift(monday, -7), 7),
    lifetime: combine({}, history?.lifetime),
  };
}

function priorities(stats) {
  // 一次偶发失误的影响低于反复出现的问题。只对出现过明确差异的项目排序。
  const weight = ({ total, issues }) => (issues * Math.log2(issues + 1)) / (total + 3);
  return Object.keys(stats)
    .filter((id) => stats[id].issues)
    .sort((a, b) => weight(stats[b]) - weight(stats[a]));
}

export function recommendedTopic(result) {
  return priorities(observations(result))[0];
}

export function dailyPlan(history, now = new Date()) {
  const last = history?.plan;
  if (
    last?.date === dateKey(now) &&
    Array.isArray(last.ids) &&
    last.ids.length === 3 &&
    new Set(last.ids).size === 3 &&
    last.ids.every((id) => lessonById.has(id))
  ) {
    return {
      date: last.date,
      ids: [...last.ids],
      done: last.ids.filter((id) => Array.isArray(last.done) && last.done.includes(id)),
    };
  }
  const recent = windowTotals(history, shift(now, -13), 14);
  const ids = priorities(recent).slice(0, 3);
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  for (const kind of ["易混音", "词尾", "重音与断句"]) {
    if (ids.length === 3) break;
    const pool = lessons.filter((item) => item.kind === kind && !ids.includes(item.id));
    if (pool.length) ids.push(pool[day % pool.length].id);
  }
  return { date: dateKey(now), ids, done: [] };
}

// 只保存固定分类的计数和当天的任务编号。最近 12 周保留逐日计数，其余只留累计值。
export function recordAttempt(history, result, lessonId, now = new Date()) {
  const plan = dailyPlan(history, now);
  const observed = observations(result);
  const days = { ...history?.days };
  const since = dateKey(shift(now, -83));
  for (const key of Object.keys(days)) if (key < since || key > plan.date) delete days[key];
  const lifetime = combine(combine({}, history?.lifetime), observed);
  if (Object.keys(observed).length) days[plan.date] = combine(combine({}, days[plan.date]), observed);
  if (result.passed && plan.ids.includes(lessonId) && !plan.done.includes(lessonId)) plan.done.push(lessonId);
  const next = { days, lifetime };
  if (lessonId || history?.plan?.date === plan.date) next.plan = plan;
  return next;
}

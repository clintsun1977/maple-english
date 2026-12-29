import { DAY, startOfToday } from "../../core/dates.js";
import { keyOf } from "./catalog.js";

export function reviewLimit({ newPerDay, reviewPerDay }) {
  return Number.isSafeInteger(reviewPerDay) && reviewPerDay >= 0 ? reviewPerDay : 3 * newPerDay;
}

// 只扣当天已经复习的词。错过的日期不增加预算，也不修改原来的到期时间。
export function remainingReviews(settings, today) {
  return Math.max(0, reviewLimit(settings) - (today.rv || 0));
}

// 旧备份只有首次学习时间 t0。当天新学后再练的词也不占复习名额。
const studiedSince = (card, start) => (card.lastStudy ?? card.t0) >= start;

function dueCards(list, cards, now = Date.now(), remaining = Infinity) {
  const due = list
    .filter((w) => {
      const c = cards[keyOf(w)];
      return c && c.due <= now;
    })
    .sort((a, b) => cards[keyOf(a)].due - cards[keyOf(b)].due);
  if (due.length <= remaining) return due;
  const start = startOfToday(now);
  let count = 0;
  return due.filter((word) => studiedSince(cards[keyOf(word)], start) || count++ < remaining);
}
function nextState(c, q) {
  c = c ? { ...c } : { ef: 2.5, iv: 0, reps: 0, lapses: 0 };
  if (q === 0) {
    c.reps = 0;
    c.iv = 0;
    c.lapses++;
    c.ef = Math.max(1.3, c.ef - 0.2);
  } else if (q === 1) {
    c.iv = c.reps === 0 ? 1 : Math.max(1, Math.round(c.iv * 1.2));
    c.ef = Math.max(1.3, c.ef - 0.15);
    c.reps++;
  } else if (q === 2) {
    c.iv = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.iv * c.ef);
    c.reps++;
  } else {
    c.iv = c.reps === 0 ? 4 : Math.round(Math.max(c.iv, 1) * c.ef * 1.3);
    c.ef += 0.15;
    c.reps++;
  }
  c.due = q === 0 ? Date.now() + 60000 : startOfToday() + c.iv * DAY + 4 * 3600000;
  return c;
}
const ivLabel = (c) => (c.iv === 0 ? "1分钟" : c.iv < 30 ? `${c.iv}天` : `${Math.round(c.iv / 30)}个月`);

export function recordStudy(word, cards, today, quality) {
  const key = keyOf(word);
  const previous = cards[key];
  const card = nextState(previous, quality);
  const now = Date.now();
  if (!previous) card.t0 = now;
  if (word.idiom) {
    const field = previous ? "rvI" : "nwI";
    today[field] = (today[field] || 0) + 1;
  } else {
    if (!previous) today.nw = (today.nw || 0) + 1;
    else if (!studiedSince(previous, startOfToday(now))) today.rv = (today.rv || 0) + 1;
    card.lastStudy = now;
  }
  cards[key] = card;
}

export function reviewQueue(list, cards, remaining, reviewRemaining = Infinity) {
  const due = dueCards(list, cards, Date.now(), reviewRemaining);
  const fresh = list.filter((w) => !cards[keyOf(w)]).slice(0, Math.max(0, remaining));
  const queue = [];
  // 复习词和新词交替，避免一口气全是新词
  let i = 0,
    j = 0;
  while (i < due.length || j < fresh.length) {
    if (i < due.length) queue.push(due[i++]);
    if (i < due.length) queue.push(due[i++]);
    if (j < fresh.length) queue.push(fresh[j++]);
  }

  return queue;
}

export { dueCards, nextState, ivLabel };

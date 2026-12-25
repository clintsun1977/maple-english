import { DAY, startOfToday } from "../../core/dates.js";
import { keyOf } from "./catalog.js";
function dueCards(list, cards, now = Date.now()) {
  return list
    .filter((w) => {
      const c = cards[keyOf(w)];
      return c && c.due <= now;
    })
    .sort((a, b) => cards[keyOf(a)].due - cards[keyOf(b)].due);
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

export function reviewQueue(list, cards, remaining) {
  const due = dueCards(list, cards);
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

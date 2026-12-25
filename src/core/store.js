import { dateKey } from "./dates.js";
import { lsGet, lsSet } from "./device.js";
import { KEY_OLD, USERS_KEY, LAST_KEY, DEFAULT, userKey, slugOf, parseState } from "./profile.js";
import { cloud, cloudSave, cloudFlush, profileRef, withTimeout, unpack, setSync } from "./cloud.js";
let progress = structuredClone(DEFAULT);
let currentUser = null; // {name, slug}
function knownLocalUsers() {
  try {
    return JSON.parse(lsGet(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}
function save() {
  progress.updatedAt = Date.now();
  if (!currentUser) return;
  lsSet(userKey(currentUser.slug), JSON.stringify(progress));
  cloudSave(currentUser, progress);
}
function today() {
  return (progress.days[dateKey()] ||= { nw: 0, rv: 0, dict: 0, speak: 0 });
}
async function knownProfiles() {
  const names = new Map();
  knownLocalUsers().forEach((n) => names.set(slugOf(n), n));
  if (await cloud.ready) {
    try {
      const snap = await withTimeout(cloud.db.collection("data/users/" + cloud.uid).get(), 8000);
      snap.docs.forEach((d) => {
        const n = d.data() && d.data().name;
        if (n) names.set(d.id, n);
      });
    } catch {
      /* 云端读不到就只显示本机的 */
    }
  }
  return [...names.values()];
}

export async function loadUser(name) {
  const slug = slugOf(name);
  let local = parseState(lsGet(userKey(slug)));
  if (!local && !knownLocalUsers().length) local = parseState(lsGet(KEY_OLD)); // 第一版留下的进度交给第一个用户
  let remote = null;
  if (await cloud.ready) {
    try {
      const snap = await withTimeout(profileRef(slug).get(), 10000);
      if (snap.exists) remote = await unpack(snap.data());
    } catch {
      /* 读不到云端就用本机的 */
    }
  }
  currentUser = { name, slug };
  progress =
    remote && (!local || remote.updatedAt >= local.updatedAt) ? remote : local || structuredClone(DEFAULT);
  const users = knownLocalUsers().filter((n) => slugOf(n) !== slug);
  users.unshift(name);
  lsSet(USERS_KEY, JSON.stringify(users.slice(0, 20)));
  lsSet(LAST_KEY, name);
  lsSet(userKey(slug), JSON.stringify(progress));
  if (cloud.db) {
    if (progress !== remote) {
      cloudSave(currentUser, progress);
      cloudFlush();
    } else setSync("synced");
  } else setSync("local");
}

export function replaceState(state) {
  progress = state;
  save();
}

export { progress, currentUser, save, today, knownProfiles };

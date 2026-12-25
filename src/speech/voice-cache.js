// 部分 Safari 环境的 Worker 不能跨页面复用 CacheStorage。模型和音频可以独立淘汰。
let database;
function openCache() {
  return (database ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("maple-kokoro", 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("models");
      request.result.createObjectStore("sounds").createIndex("created", "created");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = request.onblocked = () => reject(request.error);
  }));
}

async function transaction(name, write, action) {
  try {
    const db = await openCache();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(name, write ? "readwrite" : "readonly");
      const request = action(tx.objectStore(name));
      tx.oncomplete = () => resolve(request?.result);
      tx.onabort = () => reject(tx.error);
    });
  } catch {
    // 禁用存储或容量不足不应中断学习。
    return undefined;
  }
}

export const readCached = (name, key) => transaction(name, false, (store) => store.get(key));
export const saveModel = (name, data) => transaction("models", true, (store) => store.put(data, name));
export async function saveSound(key, blob) {
  if (blob.size > 1024 * 1024) return;
  const bytes = await blob.arrayBuffer();
  await transaction("sounds", true, (store) => {
    store.put({ created: Date.now(), bytes, type: blob.type }, key);
    const entries = store.index("created").getAllKeys();
    entries.onsuccess = () => {
      for (const old of entries.result.slice(0, -80)) store.delete(old);
    };
  });
}

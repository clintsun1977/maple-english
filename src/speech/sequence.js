// 取消时连同间隔和下一段一起停止。每段结束后移除监听，长词也只保留当前定时器。
export function pauseForLearner(ms, signal) {
  signal.throwIfAborted();
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    };
    const timer = setTimeout(finish, ms);
    signal.addEventListener("abort", finish, { once: true });
  });
}

// 点击单个音节只读该段。连续示范按顺序逐个慢读，最后一次用原词和原速。
export async function playSyllables(word, { parts, single, onStep }, { play, preload, signal }) {
  const solo = Number.isInteger(single);
  const steps = solo ? [{ syllable: parts[single] }] : [...parts.map((syllable) => ({ syllable })), word];
  for (let i = 0; i < steps.length; i++) {
    signal.throwIfAborted();
    const next = steps[i + 1];
    let warming;
    await play(steps[i], typeof steps[i] === "string" ? 1 : 0.7, () => {
      onStep?.(solo ? single : i);
      // 只预备下一段，当前段播放时即可并行合成。失败时交由正常播放重试。
      if (next) warming = preload(next).catch(() => {});
    });
    if (!next) break;
    onStep?.(null);
    await Promise.all([pauseForLearner(typeof next === "string" ? 540 : 300, signal), warming]);
  }
}

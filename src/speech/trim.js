// Kokoro 在首尾常留近半秒静音。只裁剪两端，留 65 ms 起音和 120 ms 尾音。
export function trimSilence(samples, sampleRate) {
  const threshold = 0.002;
  let start = 0;
  let end = samples.length;
  while (start < end && Math.abs(samples[start]) <= threshold) start++;
  while (end > start && Math.abs(samples[end - 1]) <= threshold) end--;
  if (start === end) throw new Error("没有可播放的语音");
  return samples.subarray(
    Math.max(0, start - Math.ceil(sampleRate * 0.065)),
    end + Math.ceil(sampleRate * 0.12),
  );
}

// 支持 16 kHz 跟读和 24 kHz 示范。取 40 ms 窗口，stride 是原始采样率与 8 kHz 之比。
// 降采样至 8 kHz 后做归一化自相关。选接近最强峰的第一个峰，降低倍频误判。
export function pitch(samples, start, stride = 2) {
  const frame = 320;
  const x = new Float32Array(frame);
  let mean = 0;
  for (let i = 0; i < frame; i++) {
    const idx = start + i * stride;
    let sum = 0;
    for (let j = 0; j < stride; j++) sum += samples[idx + j];
    x[i] = sum / stride;
    mean += x[i] / frame;
  }
  for (let i = 0; i < frame; i++) x[i] -= mean;
  const corr = new Float32Array(126);
  let peak = 0;
  for (let lag = 18; lag < corr.length; lag++) {
    let ab = 0,
      aa = 0,
      bb = 0;
    for (let j = lag; j < frame; j++) {
      const a = x[j],
        b = x[j - lag];
      ab += a * b;
      aa += a * a;
      bb += b * b;
    }
    corr[lag] = ab / Math.sqrt(aa * bb || 1);
    peak = Math.max(peak, corr[lag]);
  }
  for (let i = 19; i < corr.length - 1; i++) {
    if (corr[i] >= Math.max(0.65, peak * 0.9) && corr[i] > corr[i - 1] && corr[i] >= corr[i + 1]) {
      // 用峰顶邻点内插周期，减小高声线在相邻整数采样之间跳动产生的台阶。
      const step = (corr[i - 1] - corr[i + 1]) / (2 * (corr[i - 1] - 2 * corr[i] + corr[i + 1]));
      return 8000 / (i + step);
    }
  }
  return null;
}

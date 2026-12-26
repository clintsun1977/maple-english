// Wav2Vec2 英文识别输入。音素模型自带标准化，要使用原始信号。
export function normalizeSpeech(samples) {
  const mean = samples.reduce((sum, value) => sum + value, 0) / samples.length;
  const variance = samples.reduce((sum, value) => sum + (value - mean) ** 2, 0) / samples.length;
  const scale = Math.sqrt(variance + 1e-7);
  return samples.map((value) => (value - mean) / scale);
}

export function labelsFor(vocab) {
  const labels = [];
  for (const [symbol, id] of Object.entries(vocab)) labels[id] = symbol;
  return labels;
}

function strongest(row) {
  let best = 0;
  for (let k = 0; k < row.length; k++) {
    if (!Number.isFinite(row[k])) throw new Error("无效的语音模型输出。");
    if (row[k] > row[best]) best = k;
  }
  return best;
}

// 先折叠重复帧，再跳过空白。例如 e、空白、e 必须保留为 ee。
export function decodeTranscript({ data, dims }, labels) {
  const [batch, frames, width] = dims;
  if (batch !== 1 || width !== labels.length || frames * width !== data.length)
    throw new Error("英文模型和词表不匹配。");
  let text = "",
    previous = -1;
  for (let i = 0; i < frames; i++) {
    const best = strongest(data.subarray(i * width, (i + 1) * width));
    if (best !== previous && best >= 4) text += labels[best] === "|" ? " " : labels[best];
    previous = best;
  }
  return text.trim().toLowerCase();
}

// 0 为 CTC 空白，1–3 是特殊标记。相邻重复标签折叠，空白隔开的重复音保留。
// 置信度取同一段内最强一帧的 softmax，第二候选保留该帧的原始概率。
export function decodePhones({ data, dims }, labels) {
  const [batch, frames, width] = dims;
  if (batch !== 1 || width !== labels.length || frames * width !== data.length)
    throw new Error("音素模型和词表不匹配。");
  const result = [];
  let previous = -1;
  for (let i = 0; i < frames; i++) {
    const row = data.subarray(i * width, (i + 1) * width);
    const best = strongest(row);
    const repeated = previous === best;
    previous = best;
    if (best < 4) continue;

    let denominator = 0;
    let second = -1;
    for (let k = 0; k < width; k++) {
      denominator += Math.exp(row[k] - row[best]);
      if (k >= 4 && k !== best && (second < 0 || row[k] > row[second])) second = k;
    }
    if (second < 0) throw new Error("音素词表没有其他候选。");
    const confidence = 1 / denominator;
    if (repeated && result.at(-1).confidence >= confidence) continue;
    // 卷积感受野 400 个采样点，步幅 320，以峰值帧的中心作为近似定位。
    const time = (320 * i + 200) / 16000;
    const token = {
      phone: labels[best],
      confidence,
      time,
      alternative: labels[second],
      alternativeConfidence: Math.exp(row[second] - row[best]) / denominator,
    };
    if (repeated) result[result.length - 1] = token;
    else result.push(token);
  }
  return result;
}

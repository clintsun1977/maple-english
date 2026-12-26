// 开头各安排一条，之后在整套练习中均匀交替。两个位置按穿插前的基础练习计数。
export function mixInternet(base, slang, chat, first, second) {
  const examples = [];
  for (let i = 0; i < Math.max(slang.length, chat.length); i++) {
    if (slang[i]) examples.push(slang[i]);
    if (chat[i]) examples.push(chat[i]);
  }
  const result = [];
  let start = 0;
  for (const [i, example] of examples.entries()) {
    const end =
      i === 0 ? first : second + Math.floor(((i - 1) * (base.length - second)) / (examples.length - 1));
    result.push(...base.slice(start, end), example);
    start = end;
  }
  return result.concat(base.slice(start));
}

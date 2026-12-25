// 听写和词卡共用的「填入刚才的例句」，不写入学习档案。
export let lastEx = "";
export function rememberExample(text) {
  lastEx = text;
}

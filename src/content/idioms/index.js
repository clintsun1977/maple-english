import daily from "./daily.js";
import people from "./people.js";
import work from "./work.js";
import sports from "./sports.js";
import proverbs from "./proverbs.js";
import expressions from "./expressions.js";
import workplace from "./workplace.js";
import news from "./news.js";
import slang from "./slang.js";
import food from "./food.js";
import weather from "./weather.js";
import moreDaily from "./more-daily.js";
import part01 from "./origins/part01.js";
import part02 from "./origins/part02.js";
import part03 from "./origins/part03.js";
import part04 from "./origins/part04.js";
import part05 from "./origins/part05.js";
import part06 from "./origins/part06.js";
import part07 from "./origins/part07.js";
import part08 from "./origins/part08.js";

export const IDIOM_CATS = {
  daily: "日常常用", people: "人际与情绪", work: "工作与做事", money: "金钱与时间",
  sports: "体育与比赛", food: "食物与动物", body: "身体部位", proverb: "谚语格言", slang: "俚语与加拿大说法",
};

export const IDIOMS = [
  daily, people, work, sports, proverbs, expressions, workplace, news, slang, food,
  weather, moreDaily,
].flat();

export const ORIGINS = Object.assign({},
  part01, part02, part03, part04, part05, part06, part07, part08,
);

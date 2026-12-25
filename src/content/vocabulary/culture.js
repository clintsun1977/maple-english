import { parseWords } from "../parse.js";

// 生活补充：职业、食材、节日文化
export default parseWords("life", `
occupation|职业|What's your occupation?
accountant|会计|She's an accountant at a big firm.
architect|建筑师|The architect designed our house.
baker|面包师|The baker starts work at four a.m.
barber|理发师|I go to the barber once a month.
hairdresser|美发师|My hairdresser is from Italy.
carpenter|木匠|We hired a carpenter to build a deck.
cleaner|清洁工|The office cleaner comes at night.
caregiver|护工；看护人|She works as a caregiver for seniors.
personal support worker|个人护理员（PSW）|Personal support workers are in high demand.
cook|厨师|He's a cook at a restaurant.
chef|主厨|The chef came out to say hello.
dishwasher|洗碗工|My first job was as a dishwasher.
courier|快递员|The courier left the package at the door.
delivery driver|送货司机|He works as a delivery driver.
truck driver|卡车司机|Canada needs more truck drivers.
taxi driver|出租车司机|The taxi driver knew a shortcut.
bus driver|公交司机|Say thank you to the bus driver.
farmer|农民|My uncle is a farmer in Saskatchewan.
firefighter|消防员|Firefighters saved the family.
police officer|警察|A police officer helped me find my way.
security guard|保安|The security guard checked my bag.
soldier|士兵|My grandfather was a soldier.
pilot|飞行员|She wants to be a pilot.
flight attendant|空乘|The flight attendant brought us water.
lawyer|律师|We need a lawyer.
paralegal|律师助理|She works as a paralegal.
judge|法官|The judge was fair.
doctor|医生|The doctor will see you now.
nurse|护士|Nurses work long shifts.
dental hygienist|牙科卫生员|The dental hygienist cleaned my teeth.
pharmacist|药剂师|Ask the pharmacist.
veterinarian|兽医|The veterinarian checked our dog.
engineer|工程师|He's a software engineer.
software developer|软件开发员|Software developers are well paid.
programmer|程序员|She's a programmer at a startup.
IT support|IT支持|Call IT support.
electrician|电工|Electricians earn good money.
welder|焊工|Welders are needed in Alberta.
mechanic|机修工|The mechanic fixed my brakes.
plumber|水管工|The plumber charges by the hour.
painter|油漆工|We hired a painter.
construction worker|建筑工人|Construction workers start early.
labourer|体力劳动者|He works as a general labourer.
factory worker|工厂工人|She's a factory worker.
warehouse worker|仓库工人|Warehouse workers are busy at Christmas.
cashier|收银员|I worked as a cashier.
sales associate|店员|A sales associate helped me.
salesperson|销售员|The salesperson was pushy.
receptionist|前台接待|The receptionist answered the phone.
administrative assistant|行政助理|She's an administrative assistant.
bookkeeper|簿记员|The bookkeeper handles the accounts.
real estate agent|房产经纪人|Our real estate agent was great.
banker|银行家|He's a banker downtown.
teacher|老师|My wife is a teacher.
early childhood educator|幼儿教育工作者|Early childhood educators work at daycares.
professor|教授|She's a professor at McGill.
librarian|图书管理员|The librarian helped me find a book.
social worker|社工|A social worker visited the family.
journalist|记者|The journalist asked tough questions.
photographer|摄影师|We hired a photographer for the wedding.
designer|设计师|She's a graphic designer.
artist|艺术家|He's an artist.
musician|音乐家|The musician played in the subway.
actor|演员|He's an actor in Vancouver.
translator|翻译|She works as a translator.
gardener|园丁|The gardener cuts the grass.
landscaper|景观园艺工|Landscapers are busy in spring.
janitor|看门人；清洁工|The janitor locked the building.
butcher|屠夫|The butcher cut the meat for us.
tailor|裁缝|The tailor shortened my pants.
entrepreneur|企业家|She's an entrepreneur.
retiree|退休人员|Many retirees move to B.C.
apple|苹果|Ontario apples are great in the fall.
banana|香蕉|Bananas are cheap.
orange|橙子|I'll have an orange.
grapes|葡萄|Seedless grapes, please.
strawberry|草莓|Strawberry picking is fun in June.
blueberry|蓝莓|Wild blueberries grow in the Maritimes.
raspberry|树莓|Raspberries are expensive.
cranberry|蔓越莓|Cranberry sauce goes with turkey.
cherry|樱桃|B.C. cherries are delicious.
peach|桃子|The peaches from Niagara are sweet.
pear|梨|This pear is very juicy.
plum|李子|The plums are ripe.
watermelon|西瓜|Watermelon is perfect in summer.
pineapple|菠萝|Do you like pineapple on pizza?
mango|芒果|Mangoes are on sale.
lemon|柠檬|Add some lemon juice.
lime|青柠|Squeeze some lime on top.
avocado|牛油果|Avocados are expensive this week.
potato|土豆|PEI is famous for potatoes.
sweet potato|红薯|Roast the sweet potatoes.
carrot|胡萝卜|Kids like baby carrots.
onion|洋葱|Chop the onion.
garlic|大蒜|Add two cloves of garlic.
ginger|姜|Ginger tea helps a sore throat.
tomato|西红柿|Slice the tomatoes.
cucumber|黄瓜|Cucumbers are great in salad.
lettuce|生菜|Wash the lettuce.
spinach|菠菜|Spinach is very healthy.
cabbage|卷心菜|Cabbage is cheap in winter.
broccoli|西兰花|My kids hate broccoli.
cauliflower|花椰菜|Cauliflower prices went up.
celery|芹菜|Celery is good for soup.
pepper|辣椒；胡椒|Red peppers are sweet.
mushroom|蘑菇|Add some mushrooms.
corn|玉米|Corn on the cob is a summer treat.
peas|豌豆|Frozen peas are handy.
beans|豆子|Baked beans for breakfast.
pumpkin|南瓜|We carved a pumpkin for Halloween.
zucchini|西葫芦|Our garden is full of zucchini.
eggplant|茄子|Eggplant is great on the grill.
nuts|坚果|The school is nut-free.
peanut butter|花生酱|Peanut butter is not allowed at school.
jam|果酱|Toast with jam.
honey|蜂蜜|Honey with tea.
pancake|煎饼|Pancakes with maple syrup.
waffle|华夫饼|I'll have a waffle.
bacon|培根|Bacon and eggs for breakfast.
sausage|香肠|Grilled sausages.
ham|火腿|A ham sandwich, please.
turkey|火鸡|We eat turkey at Thanksgiving.
tofu|豆腐|Tofu is a good source of protein.
dumplings|饺子|We made dumplings for New Year.
sushi|寿司|Let's get sushi.
pizza|披萨|Let's order a pizza.
steak|牛排|How would you like your steak?
cookie|饼干|The kids baked cookies.
cake|蛋糕|Birthday cake for everyone!
pie|馅饼|Apple pie is my favourite.
ice cream|冰淇淋|Let's get ice cream.
chocolate|巧克力|Hot chocolate on a cold day.
candy|糖果|Too much candy is bad for your teeth.
tea|茶|Would you like some tea?
holiday season|节日季|Stores are busy during the holiday season.
Christmas|圣诞节|Merry Christmas!
Christmas Eve|平安夜|We open one gift on Christmas Eve.
Boxing Day|节礼日（圣诞后大促）|Boxing Day sales are huge.
New Year's Eve|除夕（跨年夜）|We watched fireworks on New Year's Eve.
New Year's Day|元旦|Stores are closed on New Year's Day.
Lunar New Year|农历新年|We celebrate Lunar New Year with family.
Family Day|家庭日|Family Day is in February.
Valentine's Day|情人节|I bought flowers for Valentine's Day.
St. Patrick's Day|圣帕特里克节|Everyone wears green on St. Patrick's Day.
Easter|复活节|The kids had an Easter egg hunt.
Good Friday|耶稣受难日|Good Friday is a holiday.
Mother's Day|母亲节|We took Mom out for Mother's Day.
Father's Day|父亲节|What did you get your dad for Father's Day?
Victoria Day|维多利亚日|Victoria Day marks the start of summer.
Canada Day|加拿大日|We celebrate Canada Day on July first.
Civic Holiday|公民假日（八月）|The Civic Holiday is in August.
Labour Day|劳动节|School starts after Labour Day.
Thanksgiving|感恩节|Canadian Thanksgiving is in October.
Halloween|万圣节|Kids go trick-or-treating on Halloween.
trick-or-treat|不给糖就捣蛋|The kids went trick-or-treating.
Remembrance Day|国殇纪念日|We wear poppies for Remembrance Day.
poppy|罂粟花（纪念章）|He's wearing a poppy.
veteran|退伍军人|We thank our veterans.
Diwali|排灯节|Our neighbours celebrate Diwali.
Ramadan|斋月|My coworker is fasting for Ramadan.
Hanukkah|光明节|Happy Hanukkah!
tradition|传统|It's a family tradition.
celebrate|庆祝|How do you celebrate?
gift exchange|交换礼物|We do a gift exchange at work.
Secret Santa|神秘圣诞老人（交换礼物）|I got my boss in Secret Santa.
decorations|装饰|Put up the decorations.
fireworks|烟花|The fireworks were amazing.
long weekend|长周末|Are you going away for the long weekend?
multicultural|多元文化的|Canada is a multicultural country.
bilingual|双语的|Canada is officially bilingual.
francophone|讲法语的人|Many francophones live in New Brunswick.
anglophone|讲英语的人|She's an anglophone from Montreal.
heritage|传统；遗产|We're proud of our heritage.
Indigenous Peoples Day|原住民日|National Indigenous Peoples Day is June twenty-first.
`);

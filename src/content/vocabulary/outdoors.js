import { parseCards } from "../parse.js";

// 扩充：生活（食物、餐厅、户外与冬季运动）
export default parseCards("life", `
rotisserie chicken|烤全鸡|/roʊˈtɪsəri ˈtʃɪkən/|a whole chicken roasted on a turning spit, sold ready to eat|We grabbed a rotisserie chicken for dinner.|我们买了只烤鸡当晚饭。
pork chop|猪排|/pɔrk tʃɑp/|a slice of pork with a bone|I'll grill some pork chops tonight.|我今晚烤几块猪排。
salmon fillet|三文鱼片|/ˈsæmən fɪˈleɪ/|a boneless piece of salmon|Bake the salmon fillet for 15 minutes.|三文鱼片烤15分钟。
deli meat|熟食冷切肉|/ˈdɛli mit/|sliced cooked meat for sandwiches|Can I get 200 grams of deli meat?|能给我200克冷切肉吗？
cheddar|切达奶酪|/ˈtʃɛdər/|a firm yellow cheese|Old cheddar has a strong taste.|陈年切达奶酪味道很浓。
cream cheese|奶油奶酪|/krim tʃiz/|a soft white cheese spread on bagels|A toasted bagel with cream cheese, please.|请给我一个烤贝果加奶油奶酪。
sour cream|酸奶油|/ˈsaʊər krim/|thick sour cream used as a topping|Do you want sour cream on your potato?|你的土豆要加酸奶油吗？
whipping cream|淡奶油（打发用）|/ˈwɪpɪŋ krim/|cream that can be beaten until thick|Whip the whipping cream for the cake.|把淡奶油打发了用来做蛋糕。
granola bar|燕麦棒|/ɡrəˈnoʊlə bɑr/|a snack bar made of oats and nuts|I packed a granola bar for a snack.|我带了根燕麦棒当零食。
crackers|饼干（咸）|/ˈkrækərz/|thin dry biscuits, often eaten with cheese|We had cheese and crackers.|我们吃了奶酪配饼干。
salsa|莎莎酱|/ˈsɑlsə/|a spicy tomato sauce for chips|Pass the chips and salsa.|把薯片和莎莎酱递过来。
hummus|鹰嘴豆泥|/ˈhʊməs/|a dip made from chickpeas|Hummus is great with carrots.|鹰嘴豆泥配胡萝卜很好吃。
frozen pizza|冷冻披萨|/ˈfroʊzən ˈpitsə/|pizza sold frozen to bake at home|We had frozen pizza on movie night.|电影之夜我们吃了冷冻披萨。
instant noodles|方便面|/ˈɪnstənt ˈnudəlz/|noodles you cook quickly with hot water|Students live on instant noodles.|学生靠方便面过日子。
canned soup|罐头汤|/kænd sup/|soup sold in a can|Canned soup is easy when you're sick.|生病时喝罐头汤很方便。
pasta sauce|意面酱|/ˈpɑstə sɔs/|tomato sauce for pasta|Heat the pasta sauce in a pot.|在锅里热一下意面酱。
rice cooker|电饭煲|/raɪs ˈkʊkər/|a machine for cooking rice|Every Chinese family has a rice cooker.|每个中国家庭都有电饭煲。
romaine lettuce|罗马生菜|/roʊˈmeɪn ˈlɛtɪs/|long green lettuce used in Caesar salad|Romaine lettuce was recalled again.|罗马生菜又被召回了。
bell pepper|甜椒|/bɛl ˈpɛpər/|a large sweet pepper|Cut the bell pepper into strips.|把甜椒切成条。
blueberries|蓝莓|/ˈbluˌbɛriz/|small dark blue berries|Wild blueberries are cheap in August.|八月野生蓝莓很便宜。
strawberries|草莓|/ˈstrɔˌbɛriz/|red berries with seeds on the outside|We picked strawberries at a farm.|我们在农场摘了草莓。
cantaloupe|哈密瓜（香瓜）|/ˈkæntəˌloʊp/|a melon with orange flesh|Cantaloupe is sweet in summer.|夏天的香瓜很甜。
bananas|香蕉|/bəˈnænəz/|long yellow fruit|Bananas are on sale this week.|香蕉这周打折。
clementine|小柑橘|/ˈklɛmənˌtin/|a small sweet orange easy to peel|We buy a box of clementines every Christmas.|每年圣诞节我们都买一箱小柑橘。
apple cider|苹果汁（热饮）|/ˈæpəl ˈsaɪdər/|a drink made from pressed apples, often served hot|Hot apple cider is perfect in the fall.|秋天喝热苹果汁最合适。
orange juice|橙汁|/ˈɔrɪndʒ dʒus/|juice from oranges|I'd like a glass of orange juice.|我要一杯橙汁。
sparkling water|气泡水|/ˈspɑrklɪŋ ˈwɔtər/|water with bubbles|Still or sparkling water?|要普通水还是气泡水？
iced tea|冰茶|/aɪst ti/|cold sweet tea|A large iced tea, please.|请来一杯大杯冰茶。
beer store|啤酒店|/bɪr stɔr/|a store that sells beer, especially in Ontario|Return your empty bottles to the Beer Store.|把空瓶退到啤酒店。
LCBO|安省酒类专卖店|/ˌɛl si bi ˈoʊ/|the government liquor store in Ontario|I picked up a bottle of wine at the LCBO.|我在安省酒类专卖店买了瓶葡萄酒。
craft beer|精酿啤酒|/kræft bɪr/|beer made by a small brewery|This brewery makes great craft beer.|这家酒厂的精酿啤酒很棒。
ice cream cone|甜筒|/aɪs krim koʊn/|ice cream served in a crisp cone|The kids each got an ice cream cone.|孩子们每人一个甜筒。
milkshake|奶昔|/ˈmɪlkˌʃeɪk/|a thick cold drink of milk and ice cream|A chocolate milkshake, please.|请来一杯巧克力奶昔。
sundae|圣代|/ˈsʌndeɪ/|ice cream with sauce and toppings|I'll have a hot fudge sundae.|我要一份热巧克力圣代。
popsicle|冰棍|/ˈpɑpsɪkəl/|frozen juice on a stick|The kids love popsicles in summer.|孩子们夏天爱吃冰棍。
cupcake|纸杯蛋糕|/ˈkʌpˌkeɪk/|a small cake baked in a paper cup|She brought cupcakes for her class.|她给全班带了纸杯蛋糕。
croissant|牛角面包|/krəˈsɑnt/|a flaky French pastry|A coffee and a croissant, please.|请来一杯咖啡和一个牛角包。
cinnamon roll|肉桂卷|/ˈsɪnəmən roʊl/|a sweet roll with cinnamon and icing|The bakery's cinnamon rolls sell out early.|那家面包店的肉桂卷很早就卖光。
pancakes|松饼|/ˈpænˌkeɪks/|flat round cakes cooked in a pan|We had pancakes with maple syrup.|我们吃了淋枫糖浆的松饼。
waffles|华夫饼|/ˈwɑfəlz/|crispy cakes with a square pattern|The kids want waffles for breakfast.|孩子们早餐想吃华夫饼。
French toast|法式吐司|/frɛntʃ toʊst/|bread dipped in egg and fried|French toast is my favourite brunch.|法式吐司是我最爱的早午餐。
scrambled eggs|炒蛋|/ˈskræmbəld ɛɡz/|eggs mixed and cooked in a pan|I'll have scrambled eggs and toast.|我要炒蛋和吐司。
over easy|单面煎后翻面轻煎（蛋）|/ˈoʊvər ˈizi/|eggs fried on both sides with a runny yolk|Two eggs over easy, please.|两个蛋，两面轻煎，蛋黄要嫩。
sunny side up|单面煎（荷包蛋）|/ˈsʌni saɪd ʌp/|eggs fried on one side only|How do you like your eggs? — Sunny side up.|蛋要怎么做？——单面煎。
hash browns|薯饼|/hæʃ braʊnz/|fried grated potatoes|Breakfast comes with hash browns.|早餐配薯饼。
breakfast sandwich|早餐三明治|/ˈbrɛkfəst ˈsænwɪtʃ/|a sandwich with egg, cheese and meat|I grab a breakfast sandwich on the way to work.|我上班路上买个早餐三明治。
club sandwich|总汇三明治|/klʌb ˈsænwɪtʃ/|a three-layer sandwich with chicken and bacon|I'll have the club sandwich with fries.|我要总汇三明治配薯条。
onion rings|洋葱圈|/ˈʌnjən rɪŋz/|fried rings of onion|Can I swap the fries for onion rings?|薯条能换成洋葱圈吗？
chicken wings|鸡翅|/ˈtʃɪkən wɪŋz/|fried chicken wings with sauce|Wing night is Tuesday.|周二是鸡翅之夜。
nachos|玉米片（配奶酪）|/ˈnɑtʃoʊz/|tortilla chips with melted cheese|Let's share a plate of nachos.|我们分一盘玉米片吧。
pho|越南河粉|/fʌ/|Vietnamese noodle soup|There's a great pho place near my work.|我公司附近有家很棒的河粉店。
shawarma|沙威玛|/ʃəˈwɑrmə/|Middle Eastern meat wrap|Ottawa is famous for its shawarma.|渥太华的沙威玛很有名。
ramen|拉面|/ˈrɑmən/|Japanese noodle soup|Let's get ramen for lunch.|午饭去吃拉面吧。
dim sum|点心（早茶）|/ˈdɪm ˈsʌm/|small Chinese dishes served with tea|We go for dim sum every Sunday.|我们每周日去喝早茶。
all-you-can-eat|自助（随便吃）|/ˌɔljuˌkænˈit/|a meal where you pay one price and eat as much as you want|We went to an all-you-can-eat sushi place.|我们去了一家寿司自助。
combo|套餐|/ˈkɑmboʊ/|a meal of a main item, side and drink|I'll get the number three combo.|我要三号套餐。
upsize|加大|/ˈʌpˌsaɪz/|to make a meal or drink bigger|Do you want to upsize your drink?|饮料要加大吗？
relish|甜酸酱|/ˈrɛlɪʃ/|a sauce of chopped pickles for hot dogs|Ketchup, mustard and relish, please.|请加番茄酱、芥末和甜酸酱。
mayo|蛋黄酱|/ˈmeɪoʊ/|mayonnaise, a creamy white sauce|No mayo on my sandwich, please.|我的三明治别加蛋黄酱。
hot sauce|辣酱|/hɑt sɔs/|a spicy sauce|Do you have any hot sauce?|有辣酱吗？
gravy|肉汁|/ˈɡreɪvi/|a brown sauce made from meat juice|Poutine is fries with cheese curds and gravy.|肉汁奶酪薯条就是薯条配奶酪粒和肉汁。
campfire|篝火|/ˈkæmpˌfaɪər/|an outdoor fire at a campsite|We roasted marshmallows over the campfire.|我们在篝火上烤棉花糖。
s'mores|烤棉花糖夹心饼|/smɔrz/|a campfire treat of marshmallow and chocolate between crackers|The kids made s'mores at the campsite.|孩子们在营地做了烤棉花糖夹心饼。
paddle|桨；划桨|/ˈpædəl/|a short oar for a canoe, or to row with one|We paddled across the lake.|我们划桨横渡了湖面。
life jacket|救生衣|/laɪf ˈdʒækɪt/|a jacket that keeps you floating in water|Everyone must wear a life jacket in the canoe.|划独木舟每个人都必须穿救生衣。
hiking trail|徒步小径|/ˈhaɪkɪŋ treɪl/|a path for walking in nature|The hiking trail goes to a waterfall.|这条徒步小径通往一个瀑布。
trailhead|步道起点|/ˈtreɪlˌhɛd/|the place where a trail begins|Park at the trailhead.|把车停在步道起点。
tent|帐篷|/tɛnt/|a shelter made of cloth for camping|Help me put up the tent.|帮我搭帐篷。
sleeping bag|睡袋|/ˈslipɪŋ bæɡ/|a warm bag for sleeping in outdoors|Bring a warm sleeping bag, nights are cold.|带个暖和的睡袋，晚上很冷。
cooler|冷藏箱|/ˈkulər/|an insulated box to keep food and drinks cold|Put the drinks in the cooler.|把饮料放进冷藏箱。
picnic table|野餐桌|/ˈpɪknɪk ˈteɪbəl/|an outdoor table with benches|We had lunch at a picnic table by the lake.|我们在湖边的野餐桌吃了午饭。
bear spray|防熊喷雾|/bɛr spreɪ/|a strong pepper spray used to stop bear attacks|Always carry bear spray in the Rockies.|在落基山脉一定要带防熊喷雾。
Canada goose|加拿大鹅|/ˈkænədə ɡus/|a large brown goose with a black neck|Canada geese fly south in the fall.|加拿大鹅秋天飞往南方。
deer crossing|鹿出没路段|/dɪr ˈkrɔsɪŋ/|a road sign warning that deer may cross|Slow down, there's a deer crossing sign.|慢点，这里有鹿出没的标志。
fishing rod|钓鱼竿|/ˈfɪʃɪŋ rɑd/|a long stick with a line for catching fish|I bought a fishing rod for the cottage.|我给度假屋买了根钓鱼竿。
ice fishing|冰钓|/aɪs ˈfɪʃɪŋ/|fishing through a hole in a frozen lake|We went ice fishing on Lake Simcoe.|我们去锡姆科湖冰钓了。
snowshoe|雪鞋；穿雪鞋走|/ˈsnoʊˌʃu/|a wide frame worn on boots to walk on snow|We went snowshoeing in the park.|我们在公园穿雪鞋徒步。
cross-country skiing|越野滑雪|/ˌkrɔsˈkʌntri ˈskiɪŋ/|skiing across flat land rather than downhill|Cross-country skiing is great exercise.|越野滑雪是很好的锻炼。
downhill skiing|高山滑雪|/ˈdaʊnˌhɪl ˈskiɪŋ/|skiing down mountains|Downhill skiing is expensive but fun.|高山滑雪贵但很好玩。
ski lift|滑雪缆车|/ski lɪft/|a machine that carries skiers up a hill|The line for the ski lift was long.|排队坐滑雪缆车的人很多。
lift ticket|缆车票|/lɪft ˈtɪkɪt/|a pass to use ski lifts for a day|A day lift ticket costs over $100.|一日缆车票要一百多元。
toboggan|平底雪橇|/təˈbɑɡən/|a long flat sled for sliding down hills|The kids rode the toboggan down the hill.|孩子们坐着平底雪橇冲下山坡。
sled|雪橇|/slɛd/|a small vehicle for sliding on snow|Grab your sled, it's a snow day!|拿上雪橇，今天下雪停课！
skating|滑冰|/ˈskeɪtɪŋ/|moving on ice with skates|We go skating at the Rideau Canal.|我们去丽都运河滑冰。
outdoor rink|室外冰场|/ˈaʊtˌdɔr rɪŋk/|an ice surface outside for skating|The city floods an outdoor rink in the park.|市政府在公园浇了个室外冰场。
hockey stick|冰球杆|/ˈhɑki stɪk/|a long stick used to hit the puck|He broke his hockey stick.|他把冰球杆弄断了。
puck|冰球（饼）|/pʌk/|the hard rubber disc used in hockey|He shot the puck into the net.|他把冰球射进了球门。
skates|冰鞋|/skeɪts/|boots with blades for moving on ice|My son needs new skates every year.|我儿子每年都要换新冰鞋。
skate sharpening|磨冰刀|/skeɪt ˈʃɑrpənɪŋ/|making skate blades sharp again|Skate sharpening costs $8 at the sports store.|体育用品店磨冰刀要8元。
minor hockey|青少年冰球|/ˈmaɪnər ˈhɑki/|organized hockey for children and teens|Minor hockey fees are getting expensive.|青少年冰球的费用越来越贵。
road hockey|街头冰球|/roʊd ˈhɑki/|hockey played on the street with a ball|The kids play road hockey after school.|孩子们放学后在街上打冰球。
`);

import { parseWords } from "../parse.js";

// 核心词补充：自然动物、地理、电脑手机、时间数量
export default parseWords("core", `
nature|大自然|Canada has beautiful nature.
wilderness|荒野|We camped in the wilderness.
forest|森林|The forest is full of wildlife.
woods|树林|Let's walk in the woods.
mountain|山|The mountains are covered in snow.
hill|小山|The kids are sledding down the hill.
river|河|The river is frozen.
creek|小溪|There's a creek behind our house.
waterfall|瀑布|Niagara is the most famous waterfall.
ocean|海洋|Canada touches three oceans.
shore|岸边|We walked along the shore.
island|岛|Prince Edward Island is beautiful.
bay|海湾|The ship sailed into the bay.
glacier|冰川|The glacier is melting.
iceberg|冰山|You can see icebergs in Newfoundland.
prairie|大草原|The prairie goes on forever.
field|田野|The cows are in the field.
meadow|草地|Wildflowers grow in the meadow.
cliff|悬崖|Don't go near the cliff.
cave|洞穴|We explored a cave.
rock|岩石|Sit on the rock.
sand|沙子|The kids played in the sand.
mud|泥|My boots are covered in mud.
tree|树|We planted a tree.
maple tree|枫树|Maple trees turn red in fall.
pine tree|松树|Pine trees stay green all year.
branch|树枝|A branch fell on the car.
leaves|叶子|The leaves are falling.
grass|草|Don't walk on the grass.
flower|花|She planted flowers in the yard.
seed|种子|Plant the seeds in spring.
wildflower|野花|The wildflowers are blooming.
weed|杂草|I pulled the weeds in the garden.
animal|动物|Canada has many wild animals.
wild animal|野生动物|Don't feed wild animals.
moose|驼鹿|We saw a moose on the highway.
deer|鹿|A deer ran across the road.
elk|麋鹿|Elk live in the Rockies.
caribou|北美驯鹿|Caribou are on the quarter coin.
bear|熊|Be careful of bears when hiking.
black bear|黑熊|A black bear came into the yard.
grizzly bear|灰熊|Grizzly bears live in the West.
polar bear|北极熊|Polar bears live in Churchill.
wolf|狼|You can hear wolves at night.
coyote|郊狼|A coyote was seen in the park.
fox|狐狸|A fox ran across our yard.
beaver|河狸|The beaver is a symbol of Canada.
raccoon|浣熊|Raccoons got into our garbage.
skunk|臭鼬|A skunk sprayed our dog.
squirrel|松鼠|The squirrels eat from the bird feeder.
chipmunk|花栗鼠|A chipmunk lives under our deck.
rabbit|兔子|There are rabbits in the park.
goose|鹅|Canada geese fly south in the fall.
duck|鸭子|The kids fed the ducks.
loon|潜鸟|The loon is on the one-dollar coin.
eagle|鹰|We saw a bald eagle.
owl|猫头鹰|An owl hooted all night.
seagull|海鸥|The seagulls stole our fries.
whale|鲸鱼|We went whale watching.
seal|海豹|Seals live along the coast.
fish|鱼|We caught three fish.
mosquito|蚊子|The mosquitoes are terrible in June.
black fly|黑蝇|Black flies are worst in spring.
tick|蜱虫|Check for ticks after hiking.
bee|蜜蜂|I got stung by a bee.
wasp|黄蜂|There's a wasp nest under the roof.
spider|蜘蛛|There's a spider in the bathroom.
ant|蚂蚁|Ants are in the kitchen.
pet|宠物|Pets are allowed in the building.
puppy|小狗|We got a new puppy.
kitten|小猫|The kitten is so cute.
leash|狗绳|Keep your dog on a leash.
vet|兽医|Take the cat to the vet.
dog park|狗公园|We go to the dog park every day.
geography|地理|Canadian geography is fascinating.
north|北方|They live up north.
south|南方|We drove south to the States.
east coast|东海岸|My cousin lives on the east coast.
west coast|西海岸|Vancouver is on the west coast.
northern|北部的|Northern Canada is very cold.
southern|南部的|Southern Ontario is warmer.
territory|领地|Nunavut is a territory.
capital city|首都；首府|Victoria is the capital city of B.C.
countryside|乡村|We drove through the countryside.
village|村庄|It's a small fishing village.
town|镇|I grew up in a small town.
city|城市|Montreal is a big city.
population|人口|The population is growing.
map|地图|Look at the map.
direction|方向|Can you give me directions?
compass|指南针|Bring a compass when hiking.
computer|电脑|My computer is slow.
laptop|笔记本电脑|I bought a new laptop.
tablet|平板电脑|The kids use a tablet.
keyboard|键盘|The keyboard is broken.
mouse|鼠标|Click with the mouse.
screen|屏幕|My phone screen is cracked.
printer|打印机|The printer is out of ink.
charger|充电器|Can I borrow your charger?
battery|电池|My phone battery is low.
charge|充电|I need to charge my phone.
cell phone|手机|Turn off your cell phone.
phone plan|手机套餐|My phone plan is expensive.
data plan|流量套餐|I need a bigger data plan.
text message|短信|I sent you a text message.
voicemail|语音信箱|Leave a voicemail.
call back|回电|Please call me back.
missed call|未接来电|I have a missed call from the school.
ringtone|铃声|Change your ringtone.
app|应用程序|Download the app.
download|下载|Download the form from the website.
upload|上传|Upload your documents.
install|安装|Install the latest update.
update|更新|Your phone needs an update.
website|网站|Visit our website.
link|链接|Click this link.
email address|邮箱地址|What's your email address?
inbox|收件箱|Check your inbox.
spam|垃圾邮件|It went to my spam folder.
username|用户名|Enter your username.
log out|退出登录|Don't forget to log out.
account|账户|Create an account.
online form|在线表格|Fill out the online form.
search engine|搜索引擎|Use a search engine to find it.
browser|浏览器|Open your browser.
video call|视频通话|I have a video call with my parents.
screenshot|截图|Take a screenshot.
file|文件|Save the file.
folder|文件夹|Put it in the folder.
delete|删除|Delete the old photos.
back up|备份|Back up your photos.
virus|病毒|My computer has a virus.
hacker|黑客|A hacker stole my password.
two-step verification|两步验证|Turn on two-step verification.
time|时间|What time is it?
moment|时刻|Wait a moment.
second|秒|Give me a second.
minute|分钟|I'll be there in five minutes.
hour|小时|It takes an hour.
fortnight|两周|I'll be back in a fortnight.
weekend|周末|What are you doing this weekend?
weekday|工作日|The store is open on weekdays.
midday|正午|We'll meet at midday.
noon|中午|Let's have lunch at noon.
dawn|黎明|We left at dawn.
dusk|黄昏|Deer come out at dusk.
sunrise|日出|Sunrise is late in winter.
sunset|日落|The sunset was beautiful.
nowadays|现在|Nowadays everyone has a phone.
recently|最近|I recently started a new job.
soon|很快|See you soon.
early|早|I wake up early.
on time|准时|Be on time.
in advance|提前|Book in advance.
ago|以前|I came here two years ago.
since|自从|I've lived here since 2020.
until|直到|Wait until I come back.
during|在……期间|Don't talk during the movie.
meanwhile|同时|Meanwhile, I'll start dinner.
afterwards|后来|We'll talk afterwards.
eventually|最终|Eventually I got used to the cold.
temporary|暂时的|It's only temporary.
permanent|永久的|It's a permanent job.
frequently|经常|I frequently take the bus.
occasionally|偶尔|We occasionally eat out.
rarely|很少|It rarely snows in Vancouver.
amount|量|A small amount of salt.
number|数字|What's your phone number?
quantity|数量|The quantity is limited.
dozen|一打|A dozen eggs.
pair|一双|A pair of gloves.
couple|一对；几个|A couple of days.
several|几个|I've been there several times.
plenty|大量|We have plenty of food.
whole|全部的|The whole family came.
half|一半|Half an hour.
quarter|四分之一|A quarter of the class.
double|两倍|The price has doubled.
triple|三倍|Sales tripled.
majority|大多数|The majority of Canadians live near the border.
minority|少数|Only a minority agreed.
average|平均|The average age is forty.
maximum|最大|The maximum is ten people.
minimum|最小|The minimum order is twenty dollars.
total|总数|The total is one hundred dollars.
extra|额外的|Extra cheese costs a dollar.
spare|多余的|Do you have a spare pen?
enough|足够的|Is that enough?
measure|测量|Measure twice, cut once.
kilometre|公里|It's ten kilometres away.
metre|米|The pool is twenty-five metres long.
centimetre|厘米|We got thirty centimetres of snow.
kilogram|公斤|It weighs about five kilograms.
pound|磅|The baby weighs eight pounds.
litre|升|A litre of milk.
inch|英寸|The screen is fifteen inches.
foot|英尺|He's six feet tall.
size|大小|What size is it?
weight|重量|What's the weight of the package?
length|长度|What's the length of the table?
width|宽度|Measure the width of the window.
`);

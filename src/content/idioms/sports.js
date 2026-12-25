import { parseIdioms } from "../parse.js";

// 俗语：体育与比赛、食物与动物、身体部位
export default [
  ...parseIdioms("sports", `
step up to the plate|挺身而出|to take responsibility for something|Someone needs to step up to the plate.|需要有人站出来承担责任。
out of left field|出乎意料|unexpected and strange|His question came out of left field.|他的问题来得很突然。
throw someone a curveball|给人出难题|to surprise someone with something difficult|The interviewer threw me a curveball.|面试官给我出了个难题。
hit a home run|大获成功|to be very successful|Your presentation hit a home run.|你的演讲大获成功。
knock it out of the park|表现出色|to do something extremely well|She knocked it out of the park.|她表现得非常出色。
strike out|失败|to fail|I tried to get tickets but struck out.|我想买票但没买到。
three strikes and you're out|事不过三|you get only three chances|With this landlord, it's three strikes and you're out.|这个房东只给三次机会。
cover all the bases|面面俱到|to deal with every possibility|We covered all the bases before the trip.|出行前我们考虑得面面俱到。
off base|完全错误|wrong|Your guess is way off base.|你猜得完全不对。
play hardball|采取强硬手段|to be tough and aggressive in negotiations|The union is playing hardball.|工会态度强硬。
a whole new ball game|完全不同的情况|a completely different situation|Living in Canada is a whole new ball game.|在加拿大生活完全是另一回事。
right off the bat|立刻|immediately|He asked for a discount right off the bat.|他一开口就要折扣。
go to bat for|为……出头|to support or defend someone|My manager went to bat for me.|我的经理为我说话了。
a hat trick|帽子戏法；连中三元|three successes in a row|He scored a hat trick in the hockey game.|他在冰球赛中上演了帽子戏法。
drop the gloves|准备开打|to get ready to fight|The players dropped the gloves.|球员们扔下手套准备开打。
keep your stick on the ice|保持专注；小心行事|stay ready and careful (Canadian saying)|Keep your stick on the ice, buddy.|伙计，保持专注。
a game plan|行动计划|a strategy|What's our game plan for the move?|我们搬家的计划是什么？
the ball is in your court|该你行动了|it's your turn to decide|I sent my resume. The ball is in their court.|我已经投了简历，现在看他们的了。
drop the ball|失误|to make a mistake|The airline really dropped the ball.|航空公司真是掉链子了。
keep your eye on the ball|专注于目标|to stay focused|Keep your eye on the ball and finish your studies.|专注目标，完成学业。
on the ball|反应敏捷|alert and efficient|The new nurse is really on the ball.|新来的护士很能干。
par for the course|意料之中|normal or expected|Delays are par for the course in winter.|冬天延误是常事。
below the belt|不公平的；卑鄙的|unfair or cruel|That comment was below the belt.|那句话太不厚道了。
throw in the towel|认输|to give up|Don't throw in the towel yet.|先别认输。
saved by the bell|及时得救|rescued at the last moment|The phone rang and I was saved by the bell.|电话响了，我得救了。
down for the count|被击倒；病倒|defeated or unable to continue|The flu has me down for the count.|流感把我放倒了。
on the ropes|岌岌可危|close to failing|The company is on the ropes.|公司岌岌可危。
roll with the punches|随遇而安；灵活应对|to adapt to difficulties|Newcomers learn to roll with the punches.|新移民学会了灵活应对。
take it on the chin|勇敢接受|to accept a problem bravely|He lost the job but took it on the chin.|他丢了工作但坦然接受了。
the gloves are off|撕破脸|people are going to fight hard|The gloves are off in the election.|选举中双方已撕破脸。
a level playing field|公平竞争的环境|a fair situation for everyone|We want a level playing field.|我们希望公平竞争。
move the goalposts|改变规则|to change the rules unfairly|They keep moving the goalposts.|他们总是改变规则。
score points|博取好感|to try to impress someone|He's trying to score points with the boss.|他想在老板面前表现。
the home stretch|最后阶段|the final part|We're in the home stretch now.|我们已进入最后阶段。
neck and neck|不相上下|very close in a competition|The two candidates are neck and neck.|两位候选人不相上下。
front-runner|领先者|the person most likely to win|She's the front-runner in the race.|她在竞选中领先。
a dark horse|黑马|an unexpected winner|He was the dark horse of the election.|他是这次选举的黑马。
hands down|轻而易举地；毫无疑问|easily; without doubt|This is hands down the best poutine.|这毫无疑问是最好吃的肉汁奶酪薯条。
the ball's in play|事情已经开始|the process has started|Now the ball's in play, we wait.|事情已经开始了，我们等着吧。
get a head start|抢先一步|to start before others|Get a head start on your taxes.|提早着手报税。
jump the gun|操之过急|to do something too early|Don't jump the gun, wait for the results.|别操之过急，等结果出来。
across the finish line|完成|to the end of a task|We got the project across the finish line.|我们完成了项目。
go the distance|坚持到底|to continue until the end|Do you think he'll go the distance?|你觉得他能坚持到底吗？
a team player|有团队精神的人|someone who works well with others|We're looking for a team player.|我们在找有团队精神的人。
call the shots|说了算|to make the decisions|Who calls the shots here?|这里谁说了算？
the name of the game|关键所在|the most important thing|Patience is the name of the game.|耐心是关键。
game over|完了|it's finished; failure|If we miss this bus, it's game over.|要是错过这班车就完了。
a good sport|输得起的人|someone who accepts losing well|Be a good sport and congratulate them.|大方一点，祝贺他们。
a sore loser|输不起的人|someone who gets upset when losing|Don't be a sore loser.|别输不起。
sit on the sidelines|旁观|to watch without taking part|Don't just sit on the sidelines.|别光在旁边看着。
in the driver's seat|掌控局面|in control|Now you're in the driver's seat.|现在由你掌控了。
take the wheel|掌控；接手|to take control|My wife took the wheel on our finances.|我妻子接管了家里的财务。
`),
  ...parseIdioms("food", `
spill the tea|说八卦|to share gossip|Come on, spill the tea!|快说说八卦！
bread and butter|主要收入来源；基本|main source of income; basic|Tourism is the town's bread and butter.|旅游业是这个镇的主要收入。
the best thing since sliced bread|极好的新事物|an excellent new thing|This app is the best thing since sliced bread.|这个应用太好用了。
bring home the bacon|挣钱养家|to earn money for the family|Who brings home the bacon in your family?|你家谁挣钱养家？
cool as a cucumber|非常冷静|very calm|She was cool as a cucumber during the interview.|面试时她镇定自若。
couch potato|电视迷；懒人|a lazy person who watches a lot of TV|Don't be a couch potato, go outside.|别整天窝在沙发上，出去走走。
hot potato|烫手山芋|a difficult, controversial issue|Immigration is a political hot potato.|移民是个政治烫手山芋。
small potatoes|微不足道的事|something unimportant|Compared to rent, parking is small potatoes.|跟房租比，停车费只是小钱。
in a nutshell|简而言之|briefly|In a nutshell, it's too expensive.|简而言之，太贵了。
a tough nut to crack|难以对付的人或问题|a difficult person or problem|This math problem is a tough nut to crack.|这道数学题很难解。
go nuts|发疯；激动|to become very excited or angry|The fans went nuts when they scored.|进球时球迷都疯了。
nuts about|着迷于|very enthusiastic about|My son is nuts about hockey.|我儿子迷上了冰球。
bad apple|害群之马|one bad person in a group|One bad apple spoiled the whole team.|一个害群之马坏了整个团队。
compare apples and oranges|不可相提并论|to compare two different things|Comparing rent here and in China is apples and oranges.|这里和中国的房租没法比。
a lemon|次品；破车|a car or product that doesn't work well|The used car turned out to be a lemon.|那辆二手车原来是个破车。
when life gives you lemons, make lemonade|化不利为有利|make the best of a bad situation|I lost my job, so I started a business. When life gives you lemons, make lemonade.|我丢了工作就去创业，化逆境为机遇。
cherry on top|锦上添花|an extra good thing|The free dessert was the cherry on top.|免费甜点更是锦上添花。
cherry-pick|挑三拣四；只挑好的|to choose only the best things|Don't cherry-pick the easy tasks.|别只挑简单的活干。
peachy|很好|fine; good|Everything is just peachy.|一切都很好。
go bananas|发疯|to become very excited or angry|The kids went bananas over the snow.|孩子们看到雪都乐疯了。
top banana|头号人物|the most important person|He's the top banana at the company.|他是公司的头号人物。
full of beans|精力充沛|full of energy|The kids are full of beans this morning.|孩子们今早精力旺盛。
not worth a hill of beans|一文不值|worthless|His promise isn't worth a hill of beans.|他的承诺一文不值。
a piece of cake|小菜一碟|very easy|The quiz was a piece of cake.|小测验很简单。
have your cake and eat it too|鱼与熊掌兼得|to want two things that can't both happen|You can't have your cake and eat it too.|鱼与熊掌不可兼得。
icing on the cake|锦上添花|an extra good thing|The sunny weather was icing on the cake.|晴天更是锦上添花。
sell like hotcakes|热卖|to sell very quickly|The new phones are selling like hotcakes.|新手机卖得很火。
easy as pie|非常简单|very easy|Making pancakes is easy as pie.|做煎饼非常简单。
pie in the sky|空中楼阁|an unrealistic hope|Buying a house this year is pie in the sky.|今年买房只是空想。
a slice of the pie|分一杯羹|a share of something|Every company wants a slice of the pie.|每家公司都想分一杯羹。
eat humble pie|认错道歉|to admit you were wrong|He had to eat humble pie.|他只好低头认错。
cry over spilled milk|为无法挽回的事懊恼|to be upset about something that can't be changed|Don't cry over spilled milk.|覆水难收，别难过了。
the cream of the crop|精华|the best|These apples are the cream of the crop.|这些苹果是最好的。
walk on eggshells|如履薄冰|to be very careful|I walk on eggshells around my boss.|在老板身边我小心翼翼。
don't put all your eggs in one basket|不要孤注一掷|don't risk everything on one thing|Apply to several jobs. Don't put all your eggs in one basket.|多投几份工作，别孤注一掷。
a hard-boiled egg|铁石心肠的人|a tough, unemotional person|The detective is a hard-boiled egg.|那个侦探是个硬汉。
egg on your face|丢脸|to look foolish|He ended up with egg on his face.|结果他丢了脸。
egg someone on|怂恿|to encourage someone to do something bad|His friends egged him on.|他朋友怂恿他。
a bad egg|坏人|a dishonest person|Stay away from him, he's a bad egg.|离他远点，他不是好人。
the big cheese|大老板|the boss|The big cheese wants to see you.|大老板要见你。
cheesy|俗气的|cheap and silly|That movie was so cheesy.|那部电影太俗了。
say cheese|笑一个（拍照）|smile for the photo|Everyone say cheese!|大家笑一个！
butter someone up|拍马屁|to flatter someone|She's buttering up her teacher.|她在讨好老师。
spice things up|增添趣味|to make something more interesting|Let's spice things up with a road trip.|我们来次自驾游增添点乐趣。
variety is the spice of life|多样化让生活有趣|different experiences make life interesting|Try a new food. Variety is the spice of life.|尝尝新菜，生活需要变化。
take with a pinch of salt|半信半疑|don't completely believe|Take his stories with a pinch of salt.|他的故事听听就好。
worth your salt|称职的|good at your job|Any teacher worth their salt knows this.|任何称职的老师都知道这一点。
rub salt in the wound|雪上加霜|to make a bad situation worse|Don't rub salt in the wound.|别雪上加霜了。
sugarcoat|粉饰|to make something sound better than it is|Don't sugarcoat it, tell me the truth.|别粉饰了，告诉我实话。
sweet tooth|爱吃甜食|a love of sweet food|I have a sweet tooth.|我爱吃甜食。
eye candy|养眼的东西|something attractive to look at|The new car is pure eye candy.|这辆新车很养眼。
a smart cookie|聪明人|a clever person|She's one smart cookie.|她非常聪明。
that's the way the cookie crumbles|事已至此|that's life; things happen|We lost, but that's the way the cookie crumbles.|我们输了，但世事如此。
caught with your hand in the cookie jar|当场被抓|caught doing something wrong|He was caught with his hand in the cookie jar.|他被当场抓住。
tough cookie|坚强的人|a strong person|My daughter is a tough cookie.|我女儿很坚强。
not my cup of tea|不合我口味|not something I like|Opera isn't my cup of tea.|歌剧不合我的口味。
a storm in a teacup|小题大做|a big fuss about something small|The argument was a storm in a teacup.|那次争吵是小题大做。
wake up and smell the coffee|面对现实|to realize the truth|Wake up and smell the coffee, rent is going up.|醒醒吧，房租要涨了。
bite off more than you can chew|贪多嚼不烂|to take on more than you can handle|Don't bite off more than you can chew.|别贪多嚼不烂。
food for thought|值得思考的事|something to think about|Your advice gave me food for thought.|你的建议值得我深思。
half-baked|不成熟的|not well planned|That's a half-baked idea.|那是个不成熟的想法。
have a lot on your plate|事情很多|to be very busy|I have a lot on my plate this week.|我这周事情很多。
on a silver platter|轻易得到|without effort|Nothing is handed to you on a silver platter.|天下没有白吃的午餐。
spill the beans|泄密|to reveal a secret|Who spilled the beans about the surprise?|谁泄露了惊喜的秘密？
eat like a bird|吃得很少|to eat very little|My daughter eats like a bird.|我女儿吃得很少。
eat like a horse|食量很大|to eat a lot|Teenage boys eat like a horse.|十几岁的男孩饭量很大。
in a jam|陷入困境|in a difficult situation|I'm in a jam, can you help?|我遇到麻烦了，你能帮忙吗？
a recipe for disaster|灾难的根源|something likely to go wrong|Driving in a blizzard is a recipe for disaster.|暴风雪中开车必出事。
too many cooks spoil the broth|人多手杂|too many people working on something ruins it|Let one person plan it. Too many cooks spoil the broth.|让一个人策划吧，人多反而坏事。
the proof is in the pudding|实践出真知|you judge something by trying it|The proof is in the pudding, let's taste it.|好不好尝了才知道。
packed like sardines|挤得像沙丁鱼罐头|very crowded|We were packed like sardines on the bus.|公交车上挤得像沙丁鱼罐头。
there's no such thing as a free lunch|天下没有免费的午餐|nothing is truly free|Read the fine print. There's no such thing as a free lunch.|看清条款，天下没有免费的午餐。
go cold turkey|突然戒掉|to quit something suddenly|He quit smoking cold turkey.|他一下子戒了烟。
talk turkey|开诚布公地谈|to talk seriously about business|Let's talk turkey about the price.|我们认真谈谈价格吧。
`),
  ...parseIdioms("food", `
let the cat out of the bag|泄露秘密|to reveal a secret|Don't let the cat out of the bag.|别说漏了嘴。
raining cats and dogs|倾盆大雨|raining very heavily|It's raining cats and dogs.|外面下着倾盆大雨。
curiosity killed the cat|好奇害死猫|being too curious can be dangerous|Don't open it. Curiosity killed the cat.|别打开，好奇害死猫。
cat got your tongue|怎么不说话了|why are you not speaking|What's wrong? Cat got your tongue?|怎么了？哑巴了？
like herding cats|难以管理|very difficult to organize|Getting the kids ready is like herding cats.|让孩子们准备好简直难如登天。
it's a dog-eat-dog world|弱肉强食|it's very competitive|Business is a dog-eat-dog world.|商界弱肉强食。
let sleeping dogs lie|别惹麻烦|don't bring up old problems|Don't mention it. Let sleeping dogs lie.|别提了，别没事找事。
barking up the wrong tree|找错对象|blaming or asking the wrong person|If you think I took it, you're barking up the wrong tree.|你要是以为是我拿的，那就找错人了。
in the doghouse|失宠；挨骂|in trouble with someone|I forgot our anniversary, I'm in the doghouse.|我忘了纪念日，现在惹老婆生气了。
dog tired|累得要命|extremely tired|I'm dog tired after work.|下班后我累坏了。
you can't teach an old dog new tricks|老人难学新东西|it's hard for older people to change|They say you can't teach an old dog new tricks, but I'm learning English.|都说老狗学不了新把戏，但我在学英语。
work like a dog|拼命工作|to work very hard|I worked like a dog this week.|我这周拼命工作。
sick as a dog|病得很重|very sick|I was sick as a dog last week.|我上周病得很厉害。
every dog has its day|人人都有得意时|everyone gets a chance to succeed|Don't give up. Every dog has its day.|别放弃，人人都有出头之日。
top dog|头号人物|the most important person|He wants to be top dog.|他想当老大。
underdog|弱者；不被看好的一方|the person expected to lose|Everyone loves an underdog.|人人都喜欢弱者逆袭。
hold your horses|别着急|wait|Hold your horses, we're not ready.|别急，我们还没准备好。
straight from the horse's mouth|来自可靠消息|directly from the source|I got it straight from the horse's mouth.|我是听当事人说的。
don't look a gift horse in the mouth|别对礼物挑三拣四|don't criticize something you get for free|It's free. Don't look a gift horse in the mouth.|免费的，就别挑剔了。
a one-horse town|小地方|a very small, quiet town|I grew up in a one-horse town.|我在一个小地方长大。
beat a dead horse|白费口舌|to keep talking about something already decided|Stop beating a dead horse.|别再白费口舌了。
get off your high horse|别摆架子|stop acting superior|Get off your high horse and help.|别摆架子了，来帮忙。
the elephant in the room|众人回避的问题|an obvious problem no one discusses|Let's talk about the elephant in the room.|我们来谈谈大家回避的问题吧。
a memory like an elephant|记性很好|a very good memory|My grandma has a memory like an elephant.|我奶奶记性特别好。
kill two birds with one stone|一箭双雕|to achieve two things with one action|I walk to work and kill two birds with one stone.|我走路上班，一举两得。
the early bird catches the worm|早起的鸟儿有虫吃|those who start early succeed|Go early. The early bird catches the worm.|早点去，早起的鸟儿有虫吃。
a little bird told me|有人偷偷告诉我|someone told me secretly|A little bird told me it's your birthday.|有人悄悄告诉我今天是你生日。
eat crow|认错|to admit you were wrong|He had to eat crow after losing.|输了之后他只好认错。
as the crow flies|直线距离|in a straight line|It's ten kilometres as the crow flies.|直线距离十公里。
a bird's-eye view|鸟瞰|a view from above|The CN Tower gives a bird's-eye view of Toronto.|CN塔可以鸟瞰多伦多。
free as a bird|自由自在|completely free|After exams, I'm free as a bird.|考完试我就自由了。
a sitting duck|容易被攻击的目标|an easy target|Parked cars are sitting ducks for thieves.|停着的车是小偷的目标。
like a duck to water|如鱼得水|naturally and easily|She took to skating like a duck to water.|她学滑冰如鱼得水。
water off a duck's back|毫不在意|criticism that has no effect|Criticism is like water off a duck's back to him.|批评对他毫无作用。
get your ducks in a row|把事情安排妥当|to get organized|Get your ducks in a row before you apply.|申请前先把事情安排好。
a wild goose chase|徒劳无功的追寻|a useless search|Finding parking downtown is a wild goose chase.|在市中心找车位简直白费力气。
a fish out of water|如鱼离水；不自在|uncomfortable in a new situation|I felt like a fish out of water at first.|我刚开始很不自在。
something fishy|可疑|suspicious|There's something fishy about this email.|这封邮件有点可疑。
a big fish in a small pond|小地方的大人物|important in a small group|He's a big fish in a small pond.|他在小圈子里算个人物。
have bigger fish to fry|有更重要的事|to have more important things to do|I have bigger fish to fry.|我有更重要的事要做。
drink like a fish|酗酒|to drink a lot of alcohol|He drinks like a fish.|他喝酒很凶。
the bee's knees|极好的东西|something excellent|This new phone is the bee's knees.|这款新手机好极了。
busy as a bee|非常忙碌|very busy|Mom is busy as a bee before Christmas.|圣诞前妈妈忙得团团转。
make a beeline for|径直走向|to go straight towards|The kids made a beeline for the candy.|孩子们直奔糖果而去。
butterflies in your stomach|心里发慌|nervousness|I had butterflies in my stomach before the test.|考试前我心里发慌。
ants in your pants|坐立不安|unable to sit still|The kids have ants in their pants.|孩子们坐不住了。
a can of worms|一团麻烦|a complicated problem|Asking about politics opens a can of worms.|问政治话题会惹出一堆麻烦。
the lion's share|大部分|the biggest part|He got the lion's share of the profit.|他拿了利润的大头。
monkey business|胡闹；不正当行为|silly or dishonest behaviour|No monkey business while I'm gone.|我不在的时候不许胡闹。
monkey see, monkey do|有样学样|people copy what others do|Kids copy you. Monkey see, monkey do.|孩子会模仿你，有样学样。
a guinea pig|试验品|someone used to test something|I was the guinea pig for her new recipe.|我成了她新菜谱的试验品。
smell a rat|觉得可疑|to suspect something is wrong|I smell a rat in this deal.|这笔交易我觉得有猫腻。
the rat race|激烈的竞争；忙碌的生活|the stressful competition of modern work|He left the rat race and moved to the country.|他逃离了激烈竞争搬到乡下。
quiet as a mouse|非常安静|very quiet|The baby was quiet as a mouse.|宝宝很安静。
stubborn as a mule|非常固执|very stubborn|My dad is stubborn as a mule.|我爸倔得像头驴。
a snake in the grass|阴险的人|a person who can't be trusted|Watch out, he's a snake in the grass.|小心，他是个阴险小人。
crocodile tears|假慈悲|fake tears|Those are just crocodile tears.|那只是鳄鱼的眼泪。
a dark horse|黑马|an unexpected winner|She's the dark horse in this race.|她是这场比赛的黑马。
hog the road|霸占道路|to take up too much of the road|That truck is hogging the road.|那辆卡车占了太多车道。
go whole hog|全力以赴；彻底|to do something completely|They went whole hog with the decorations.|他们把装饰搞得非常隆重。
when pigs fly|除非太阳从西边出来|never|He'll clean his room when pigs fly.|他会打扫房间？除非太阳从西边出来。
pig out|大吃大喝|to eat a lot|We pigged out on pizza.|我们大吃了一顿披萨。
a bull in a china shop|鲁莽的人|a clumsy or careless person|He's like a bull in a china shop.|他就像闯进瓷器店的公牛，笨手笨脚。
take the bull by the horns|勇敢面对难题|to deal with a problem directly|Take the bull by the horns and call him.|勇敢面对，给他打电话吧。
till the cows come home|很长时间|for a very long time|You can argue till the cows come home.|你可以一直争下去。
a cash cow|摇钱树|a reliable source of money|The parking lot is a cash cow.|停车场是棵摇钱树。
holy cow|天哪|an expression of surprise|Holy cow, look at all that snow!|天哪，看这雪！
have a cow|大发脾气|to get very upset|Don't have a cow, it's just a scratch.|别大惊小怪，只是个划痕。
a lone wolf|独行侠|someone who prefers to be alone|He's always been a lone wolf.|他一直独来独往。
cry wolf|狼来了；谎报|to raise a false alarm|Don't cry wolf or no one will believe you.|别谎报，否则没人会信你。
a wolf in sheep's clothing|披着羊皮的狼|a dangerous person who seems harmless|That salesman is a wolf in sheep's clothing.|那个推销员是披着羊皮的狼。
keep the wolf from the door|勉强糊口|to have enough money to survive|We work hard to keep the wolf from the door.|我们努力工作勉强糊口。
sly as a fox|狡猾|very clever and tricky|The negotiator is sly as a fox.|谈判者狡猾得很。
eager beaver|特别卖力的人|a very enthusiastic person|The new guy is an eager beaver.|新来的小伙子很卖力。
busy as a beaver|非常忙碌|very busy|I've been busy as a beaver all day.|我忙了一整天。
like a deer in headlights|吓呆了|frozen with fear or surprise|He looked like a deer in headlights.|他吓得呆住了。
hold your fire|别急着批评|wait before criticizing|Hold your fire until you hear the whole story.|听完整件事再批评。
`),
  ...parseIdioms("body", `
cost an arm and a leg|贵得离谱|to be very expensive|Car insurance costs an arm and a leg.|车险贵得离谱。
break a leg|祝好运|good luck|Break a leg tonight!|今晚祝你好运！
pull someone's leg|开玩笑|to joke|Are you pulling my leg?|你在跟我开玩笑吧？
not have a leg to stand on|站不住脚|to have no good argument|Without a receipt, you don't have a leg to stand on.|没有收据你就站不住脚。
on its last legs|快不行了|almost broken|My car is on its last legs.|我的车快报废了。
shake a leg|快点|hurry up|Shake a leg, we're late!|快点，我们要迟到了！
get cold feet|临阵退缩|to become too nervous|He got cold feet before the wedding.|他婚礼前打了退堂鼓。
put your foot down|坚决反对|to firmly refuse|I put my foot down about video games.|我坚决不让玩游戏。
put your foot in your mouth|说错话|to say something embarrassing|I put my foot in my mouth at dinner.|我在晚饭时说错了话。
get off on the wrong foot|开局不利|to start badly|We got off on the wrong foot.|我们一开始就闹得不愉快。
start off on the right foot|开个好头|to start well|Let's start off on the right foot.|让我们开个好头。
foot the bill|买单|to pay|My parents footed the bill.|我父母买的单。
stand on your own two feet|自立|to be independent|It's time to stand on your own two feet.|是时候自立了。
back on your feet|恢复|recovered|He's back on his feet after the surgery.|手术后他康复了。
drag your feet|拖拖拉拉|to do something slowly on purpose|Stop dragging your feet and decide.|别拖拉了，快决定。
have itchy feet|想去旅行|to want to travel|I have itchy feet, let's go somewhere.|我想出去走走了。
toe the line|守规矩|to follow the rules|Employees must toe the line.|员工必须守规矩。
on your toes|保持警惕|alert and ready|Stay on your toes in this job.|干这份工作要保持警觉。
step on someone's toes|得罪人|to offend someone|I don't want to step on your toes.|我不想冒犯你。
head over heels|神魂颠倒|deeply in love|They're head over heels in love.|他们爱得神魂颠倒。
dig your heels in|固执己见|to refuse to change|He dug his heels in and refused to move.|他固执地不肯搬。
an Achilles heel|致命弱点|a weakness|Chocolate is my Achilles heel.|巧克力是我的软肋。
weak at the knees|腿软|weak from emotion|I went weak at the knees when I saw the bill.|看到账单我腿都软了。
bring someone to their knees|使屈服|to defeat or weaken badly|The strike brought the city to its knees.|罢工让城市陷入瘫痪。
a pain in the neck|讨厌的人或事|annoying|Traffic is a pain in the neck.|堵车真烦人。
stick your neck out|冒险|to take a risk|She stuck her neck out for me.|她为我冒了风险。
up to your neck|深陷|very busy or in trouble|I'm up to my neck in work.|我工作忙得不可开交。
breathe down someone's neck|紧盯某人|to watch someone too closely|My boss is always breathing down my neck.|老板总是盯着我。
neck of the woods|一带；地方|area|What brings you to this neck of the woods?|什么风把你吹到这儿来了？
a chip on your shoulder|心怀怨恨|resentment|He has a chip on his shoulder.|他心怀不满。
give someone the cold shoulder|冷落|to ignore someone|She gave me the cold shoulder.|她冷落了我。
shoulder to shoulder|并肩|together|We worked shoulder to shoulder.|我们并肩工作。
rub shoulders with|与……交往|to meet and spend time with|He rubs shoulders with celebrities.|他和名人来往。
cry on someone's shoulder|向某人哭诉|to tell someone your problems|You can always cry on my shoulder.|你随时可以找我倾诉。
get something off your chest|一吐为快|to say what's bothering you|I need to get this off my chest.|我得一吐为快。
keep your cards close to your chest|守口如瓶|to keep plans secret|He keeps his cards close to his chest.|他对自己的计划守口如瓶。
have a heart|发发慈悲|be kind|Have a heart, give him another chance.|发发慈悲，再给他一次机会。
take heart|振作|to feel encouraged|Take heart, things will improve.|振作起来，情况会好转的。
lose heart|灰心|to become discouraged|Don't lose heart.|别灰心。
know by heart|熟记|to memorize|I know the dialogue by heart.|我把对话背熟了。
heart in your mouth|提心吊胆|very nervous|My heart was in my mouth during the landing.|飞机着陆时我提心吊胆。
a heart of gold|心地善良|very kind|She has a heart of gold.|她心地善良。
cross my heart|我发誓|I promise|Cross my heart, I didn't tell anyone.|我发誓我没告诉任何人。
have the stomach for|有胆量做|to have the courage for|I don't have the stomach for horror movies.|我没胆量看恐怖片。
a gut feeling|直觉|an instinct|I have a gut feeling it will snow.|我直觉要下雪了。
spill your guts|和盘托出|to tell everything|He spilled his guts to the police.|他向警方和盘托出。
bust a gut|拼命|to try very hard|I busted a gut to finish on time.|我拼命赶上了期限。
backbone|骨气|courage|You need some backbone to say no.|拒绝需要骨气。
turn your back on|背弃|to abandon|Don't turn your back on your friends.|别背弃你的朋友。
behind someone's back|背后|secretly|They complained behind his back.|他们背后抱怨他。
get off my back|别烦我|stop bothering me|Get off my back, I'll do it later.|别烦我，我待会儿做。
pat on the back|赞扬|praise|You deserve a pat on the back.|你值得表扬。
back to back|连续|one after another|I have meetings back to back.|我的会议一个接一个。
bend over backwards|竭尽全力|to try very hard|They bent over backwards to help.|他们竭尽全力帮忙。
twist someone's arm|硬逼某人|to persuade someone strongly|You twisted my arm, I'll come.|你非要我来，那我来吧。
keep at arm's length|保持距离|to avoid being too close|I keep him at arm's length.|我和他保持距离。
with open arms|热烈欢迎|warmly|They welcomed us with open arms.|他们热烈欢迎我们。
up in arms|愤怒抗议|very angry|Residents are up in arms about the tax.|居民对这项税愤怒不已。
elbow grease|苦干；力气|hard physical work|It took some elbow grease to clean the oven.|清理烤箱费了不少力气。
elbow room|活动空间|space|We need more elbow room.|我们需要更多空间。
give someone a hand|帮忙|to help|Give me a hand with dinner.|帮我做晚饭。
hands down|毫无疑问|easily|She's hands down the best player.|她毫无疑问是最好的球员。
hands are tied|无能为力|unable to help|Sorry, my hands are tied.|抱歉，我无能为力。
lend a hand|帮忙|to help|Can you lend a hand?|能帮个忙吗？
get out of hand|失控|to become uncontrollable|The party got out of hand.|聚会失控了。
on the other hand|另一方面|however|On the other hand, it's cheaper.|另一方面，它更便宜。
hand in hand|手拉手；密切相关|together; closely connected|Health and happiness go hand in hand.|健康和快乐密不可分。
have your hands full|忙得不可开交|very busy|With twins, she has her hands full.|有双胞胎，她忙得不可开交。
a hand-me-down|旧衣服；传下来的东西|used clothes given to a younger person|My son wears hand-me-downs.|我儿子穿哥哥的旧衣服。
caught red-handed|当场被抓|caught doing something wrong|He was caught red-handed stealing.|他偷东西时被当场抓住。
a green thumb|园艺好手|good at growing plants|My wife has a green thumb.|我妻子很会种花。
all thumbs|笨手笨脚|clumsy|I'm all thumbs with tools.|我用工具笨手笨脚。
rule of thumb|经验法则|a practical rule|As a rule of thumb, dress in layers.|一般原则是多穿几层。
thumbs up|赞同|approval|The boss gave the plan a thumbs up.|老板对计划点头了。
under someone's thumb|受某人控制|controlled by someone|He's under his wife's thumb.|他被妻子管得死死的。
keep your fingers crossed|祈祷好运|to hope for good luck|Keep your fingers crossed for me.|为我祈祷吧。
point the finger|指责|to blame|Don't point the finger at me.|别指责我。
lift a finger|动一下手指（帮忙）|to make an effort|He didn't lift a finger to help.|他一点忙都不帮。
put your finger on|准确指出|to identify exactly|I can't put my finger on what's wrong.|我说不清哪里不对。
sticky fingers|爱偷东西|a tendency to steal|Watch him, he has sticky fingers.|小心他，他手脚不干净。
work your fingers to the bone|拼命干活|to work very hard|She worked her fingers to the bone.|她拼命干活。
at your fingertips|唾手可得|easily available|All the information is at your fingertips.|所有信息唾手可得。
nail-biting|扣人心弦的|very exciting and tense|It was a nail-biting finish.|结局扣人心弦。
face the music|承担后果|to accept consequences|Time to face the music.|该承担后果了。
keep a straight face|板着脸|to not laugh|It was hard to keep a straight face.|很难忍住不笑。
save face|保全面子|to avoid embarrassment|He apologized to save face.|他道歉以挽回面子。
lose face|丢脸|to be embarrassed|He didn't want to lose face.|他不想丢脸。
a long face|愁眉苦脸|a sad expression|Why the long face?|为什么愁眉苦脸的？
in your face|直接挑衅|directly confrontational|His style is very in your face.|他的风格很咄咄逼人。
about face|彻底转变|a complete change of opinion|The government did an about face.|政府彻底改变了立场。
written all over your face|写在脸上|obvious from your expression|Guilt was written all over his face.|内疚都写在他脸上。
see eye to eye|看法一致|to agree|We don't see eye to eye on politics.|我们政治观点不一致。
turn a blind eye|视而不见|to ignore|The teacher turned a blind eye.|老师睁一只眼闭一只眼。
keep an eye out|留意|to watch for|Keep an eye out for deer on the road.|留意路上的鹿。
in the blink of an eye|一眨眼|very quickly|It happened in the blink of an eye.|一眨眼就发生了。
an eye for an eye|以牙还牙|revenge equal to the harm|An eye for an eye isn't the answer.|以牙还牙不是办法。
eye-opener|令人大开眼界的事|something surprising and educational|Living abroad was an eye-opener.|出国生活让我大开眼界。
bite your tongue|忍住不说|to stop yourself speaking|I had to bite my tongue.|我只好忍住不说。
tongue-tied|张口结舌|unable to speak from nervousness|I get tongue-tied in English.|说英语时我张口结舌。
a slip of the tongue|口误|a small mistake in speaking|Sorry, it was a slip of the tongue.|抱歉，是口误。
tongue in cheek|开玩笑地|not serious|His comment was tongue in cheek.|他那句话是开玩笑的。
by word of mouth|口口相传|through people talking|The restaurant grew by word of mouth.|这家餐厅靠口碑发展起来。
mouth-watering|令人垂涎的|delicious-looking|The cake looks mouth-watering.|蛋糕看起来让人垂涎欲滴。
down in the mouth|垂头丧气|sad|You look down in the mouth.|你看起来垂头丧气的。
keep your mouth shut|闭嘴|to not tell anyone|Keep your mouth shut about the surprise.|惊喜的事不要说出去。
grit your teeth|咬紧牙关|to face something difficult with determination|Grit your teeth and finish it.|咬紧牙关完成它。
armed to the teeth|全副武装|heavily armed|The police were armed to the teeth.|警察全副武装。
lie through your teeth|撒弥天大谎|to lie completely|He's lying through his teeth.|他在睁眼说瞎话。
sink your teeth into|投入地做|to start doing something with energy|I can't wait to sink my teeth into this project.|我迫不及待想投入这个项目。
long in the tooth|上了年纪|old|This car is getting long in the tooth.|这辆车有些年头了。
nose to the grindstone|埋头苦干|working hard|Keep your nose to the grindstone.|埋头苦干吧。
turn your nose up at|看不起|to refuse because you think it isn't good enough|He turns his nose up at fast food.|他看不上快餐。
right under your nose|就在眼皮底下|very close but not noticed|My keys were right under my nose.|钥匙就在我眼皮底下。
pay through the nose|付高价|to pay too much|We paid through the nose for the tickets.|我们买票花了冤枉钱。
keep your nose clean|洁身自好|to stay out of trouble|Keep your nose clean at school.|在学校别惹事。
poke your nose into|多管闲事|to interfere|Don't poke your nose into my business.|别管我的事。
nosy parker|好管闲事的人|a person who interferes|Our neighbour is a nosy parker.|我们邻居爱管闲事。
play by ear|见机行事|to decide as you go|Let's play it by ear tonight.|今晚见机行事吧。
all ears|洗耳恭听|listening eagerly|Go ahead, I'm all ears.|说吧，我洗耳恭听。
fall on deaf ears|被置若罔闻|to be ignored|My advice fell on deaf ears.|我的建议被当成了耳边风。
music to my ears|好消息|good news|That's music to my ears.|这真是个好消息。
up to your ears|深陷其中|very busy|I'm up to my ears in paperwork.|我被文书工作淹没了。
wet behind the ears|乳臭未干|young and inexperienced|The new guy is still wet behind the ears.|新来的家伙还很嫩。
use your head|动动脑子|think carefully|Use your head and plan ahead.|动动脑子，提前计划。
keep your head above water|勉强应付|to manage with difficulty|We're keeping our head above water.|我们在勉强维持。
head in the clouds|心不在焉；不切实际|daydreaming|He always has his head in the clouds.|他总是心不在焉。
off the top of your head|不假思索地|without thinking much|Off the top of my head, I'd say ten.|随口一说的话，大概十个。
bite someone's head off|对人发火|to speak angrily|Don't bite my head off.|别冲我发火。
head start|领先一步|an advantage at the beginning|Kids who read early get a head start.|早阅读的孩子领先一步。
can't make heads or tails of|摸不着头脑|unable to understand|I can't make heads or tails of this form.|这张表我完全看不懂。
over your head|超出理解|too difficult to understand|The lecture went over my head.|那堂课我完全听不懂。
lose your head|失去理智|to panic|Don't lose your head in an emergency.|紧急时别慌。
a hair's breadth|千钧一发|a very small distance|We missed the crash by a hair's breadth.|我们差一点就撞上了。
let your hair down|放松一下|to relax and have fun|Let your hair down this weekend.|这个周末放松一下。
split hairs|吹毛求疵|to argue about tiny details|Stop splitting hairs.|别吹毛求疵了。
skin and bones|骨瘦如柴|very thin|After the flu he was skin and bones.|流感后他瘦得皮包骨。
by the skin of your teeth|险些；勉强|barely|I passed by the skin of my teeth.|我勉强及格了。
thick-skinned|脸皮厚的；不敏感的|not easily upset|You need to be thick-skinned in sales.|做销售要脸皮厚。
under your skin|让人烦|annoying|That noise really gets under my skin.|那噪音真让人心烦。
make no bones about|直言不讳|to say clearly|She made no bones about her dislike.|她毫不掩饰她的厌恶。
a bone to pick|有账要算|a complaint to discuss|I have a bone to pick with you.|我有事要跟你理论。
bad blood|积怨|hatred between people|There's bad blood between the neighbours.|邻居之间有积怨。
in cold blood|冷酷无情地|cruelly and deliberately|The crime was committed in cold blood.|这是一起冷血犯罪。
sweat blood|呕心沥血|to work very hard|We sweated blood on this project.|我们为这个项目呕心沥血。
`),
];

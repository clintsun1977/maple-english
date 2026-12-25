import { parseIdioms } from "../parse.js";

// 俗语扩充（六）：谚语、情绪、健康、天气与出行
export default [
  ...parseIdioms("proverb", `
a burnt child dreads the fire|一朝被蛇咬，十年怕井绳|someone hurt before is careful|After the scam he checks everything. A burnt child dreads the fire.|上过当后他事事小心，一朝被蛇咬嘛。
a journey of a thousand miles begins with a single step|千里之行，始于足下|big goals start with small actions|Just start. A journey of a thousand miles begins with a single step.|开始做吧，千里之行始于足下。
a man is known by the company he keeps|观其友知其人|you are judged by your friends|Be careful who you hang out with; a man is known by the company he keeps.|交友要谨慎，观其友知其人。
a new broom sweeps clean|新官上任三把火|a new person in charge makes many changes|The new manager changed everything. A new broom sweeps clean.|新经理把一切都改了，新官上任三把火。
a problem shared is a problem halved|分担烦恼，烦恼减半|talking about a problem helps|Tell me what's wrong; a problem shared is a problem halved.|跟我说说吧，说出来就好受一半。
actions have consequences|做事要承担后果|what you do leads to results|You skipped class, and actions have consequences.|你逃了课，做事就要承担后果。
after the storm comes the calm|雨过天晴|good times follow bad times|Hang on, after the storm comes the calm.|坚持住，雨过天晴。
all is fair in love and war|情场如战场，不择手段|any behaviour is acceptable in some situations|He stole her date? All is fair in love and war.|他抢了她的约会对象？情场如战场嘛。
appearances can be deceiving|人不可貌相|things are not always what they seem|He looks tough but he's gentle. Appearances can be deceiving.|他看着凶其实很温和，人不可貌相。
as you make your bed, so you must lie in it|自作自受|you must accept the results of your actions|You chose this job, as you make your bed, so you must lie in it.|这份工作是你自己选的，自作自受。
barking dogs seldom bite|吠犬不咬人|people who threaten rarely act|Don't worry about his threats; barking dogs seldom bite.|别担心他的威胁，会叫的狗不咬人。
better the devil you know|熟悉的坏处胜过未知的风险|a known problem is better than an unknown one|I'll keep my old car. Better the devil you know.|我还是开旧车吧，知根知底。
calm seas never made a skilled sailor|平静的海面练不出好水手|difficulties make you stronger|This job is hard, but calm seas never made a skilled sailor.|这份工作很难，但磨难才能成才。
change is the only constant|唯一不变的是变化|things always change|In tech, change is the only constant.|在科技行业，唯一不变的是变化。
deeds, not words|行胜于言|actions matter more than talk|We want deeds, not words.|我们要的是行动，不是空话。
don't burn your bridges|别自断后路|don't destroy relationships you may need later|Leave the job politely; don't burn your bridges.|礼貌地离职，别自断后路。
don't count on it|别指望|don't expect it|Will the snow stop soon? Don't count on it.|雪很快会停吗？别指望了。
don't kill the messenger|别怪传话的人|don't blame the person who brings bad news|Don't kill the messenger, I'm just telling you.|别怪我，我只是传话。
don't sweat the small stuff|别为小事烦恼|don't worry about unimportant things|Relax, don't sweat the small stuff.|放轻松，别为小事烦恼。
easy come, easy go|来得容易去得快|money gained easily is lost easily|I won fifty and lost it. Easy come, easy go.|赢了五十又输了，来得容易去得快。
every little bit helps|积少成多|even a small amount is useful|Donate what you can; every little bit helps.|量力捐款，积少成多。
experience is the best teacher|经验是最好的老师|you learn most from doing|You'll learn on the job. Experience is the best teacher.|你会在工作中学会的，经验是最好的老师。
failing to plan is planning to fail|不做计划就是计划失败|preparation is essential|Write a budget. Failing to plan is planning to fail.|做个预算吧，不做计划就是在计划失败。
fake it till you make it|假装到成功为止|act confident until you become confident|Nervous about the new job? Fake it till you make it.|对新工作紧张？装着自信直到真的自信。
fight fire with fire|以牙还牙|to use the same methods as your opponent|They cut prices, so we fought fire with fire.|他们降价，我们以牙还牙。
first impressions last|第一印象很重要|the first impression is hard to change|Dress well for the interview; first impressions last.|面试穿好点，第一印象很重要。
good fences make good neighbours|好篱笆造就好邻居|clear boundaries keep relationships good|We built a fence. Good fences make good neighbours.|我们修了篱笆，界限清楚邻里和睦。
great oaks from little acorns grow|万丈高楼平地起|big things start small|His company started in a garage. Great oaks from little acorns grow.|他的公司起步于车库，万丈高楼平地起。
hindsight is twenty-twenty|事后诸葛亮|it's easy to understand after it happens|I should have sold earlier, but hindsight is twenty-twenty.|我应该早点卖，但事后谁都明白。
hope for the best, prepare for the worst|做最好的打算，做最坏的准备|be optimistic but ready for problems|Buy winter tires. Hope for the best, prepare for the worst.|买冬季轮胎吧，凡事做最坏打算。
if at first you don't succeed, try, try again|失败了就再试一次|keep trying after failure|You failed your road test? Try, try again.|路考没过？再考一次。
if the shoe fits, wear it|如果说的是你，那就认了吧|if a criticism is true, accept it|If the shoe fits, wear it.|说的是你你就认了吧。
it never rains but it pours|祸不单行|bad things happen together|First the car, now the furnace. It never rains but it pours.|先是车坏，现在暖气又坏，祸不单行。
it takes a village to raise a child|养育孩子需要全村之力|a community helps raise children|Grandparents help a lot. It takes a village to raise a child.|祖父母帮了很多忙，养孩子需要大家的力量。
it's not over till it's over|不到最后不算结束|don't give up until the end|We're down two goals, but it's not over till it's over.|我们落后两球，但不到最后不算完。
keep your friends close and your enemies closer|亲近朋友，更要亲近敌人|watch your enemies carefully|In politics, keep your friends close and your enemies closer.|政治中要更加提防对手。
knowledge is better than riches|知识胜过财富|learning is more valuable than money|Keep studying; knowledge is better than riches.|继续学习吧，知识胜过财富。
learn to walk before you run|先学走再学跑|master the basics first|Learn grammar first. Learn to walk before you run.|先学语法，循序渐进。
less is more|少即是多|simplicity is often better|For decorations, less is more.|装饰方面，少即是多。
life is what you make it|生活由你创造|your life depends on your choices|Life is what you make it.|生活掌握在自己手中。
measure twice, cut once|三思而后行|check carefully before acting|Measure twice, cut once when building shelves.|做架子要量两次再锯。
never say never|永远别说不可能|anything can happen|I'll never move back. — Never say never.|我永远不会搬回去。——别把话说死。
no one is above the law|法律面前人人平等|everyone must obey the law|Even the mayor was fined. No one is above the law.|连市长都被罚了，法律面前人人平等。
nothing lasts forever|没有什么是永恒的|everything ends|Enjoy summer, nothing lasts forever.|享受夏天吧，好景不长。
one step at a time|一步一步来|slowly, step by step|Learning English takes time, one step at a time.|学英语要一步一步来。
practice makes progress|熟能生巧|practice leads to improvement|Keep speaking; practice makes progress.|坚持说，熟能生巧。
pride comes before a fall|骄兵必败|too much pride leads to failure|He bragged and then lost. Pride comes before a fall.|他吹牛后就输了，骄兵必败。
safety first|安全第一|safety is most important|Wear your helmet. Safety first.|戴上头盔，安全第一。
seize the day|活在当下|enjoy the present|Seize the day, go see the world.|活在当下，去看看世界。
slow but sure|慢而稳|slowly but reliably|Slow but sure, I'm improving.|我在慢慢进步。
the best is yet to come|最好的还在后头|the future will be even better|Don't worry, the best is yet to come.|别担心，最好的还在后头。
the bigger the better|越大越好|larger is preferable|For TVs, he thinks the bigger the better.|对电视他觉得越大越好。
the left hand doesn't know what the right hand is doing|各部门之间缺乏沟通|parts of an organization don't communicate|At that office, the left hand doesn't know what the right hand is doing.|那个部门内部完全不沟通。
the pot calling the kettle black|五十步笑百步|criticizing someone for a fault you also have|You call me lazy? That's the pot calling the kettle black.|你说我懒？五十步笑百步。
the show must go on|演出必须继续|continue despite problems|The singer was sick, but the show must go on.|歌手病了，但演出必须继续。
there's no I in team|团队中没有“我”|teamwork is more important than individuals|Remember, there's no I in team.|记住，团队高于个人。
time and tide wait for no man|岁月不等人|time passes no matter what|Book it now. Time and tide wait for no man.|现在就订，时不我待。
time will tell|时间会证明一切|the truth will become clear later|Is it a good decision? Time will tell.|这是好决定吗？时间会证明。
trust but verify|信任但要核实|trust people, but check|Trust but verify, read the contract.|信任但要核实，读一下合同。
two's company, three's a crowd|两人成伴，三人不欢|a third person can spoil a couple's time|I'll leave you two alone; two's company, three's a crowd.|我不打扰你们了，三个人太挤。
what you see is what you get|所见即所得|there's nothing hidden|He's honest, what you see is what you get.|他很实在，表里如一。
when one door closes, another opens|天无绝人之路|a loss can lead to a new chance|You lost the job, but when one door closes, another opens.|丢了工作，但天无绝人之路。
where there's life, there's hope|留得青山在，不怕没柴烧|as long as you're alive, there's hope|He's very sick, but where there's life, there's hope.|他病得很重，但只要活着就有希望。
you can't win them all|不可能每次都赢|you won't always succeed|We lost, but you can't win them all.|我们输了，但不可能每次都赢。
you have to start somewhere|总得有个开始|every beginning is small|Your first job pays little, but you have to start somewhere.|第一份工作工资低，但总得有个开始。
you never know|世事难料|anything is possible|Buy a ticket, you never know!|买张彩票吧，说不定呢！
`),
  ...parseIdioms("daily", `
a bundle of nerves|非常紧张|very nervous|I was a bundle of nerves before the test.|考试前我紧张得要命。
a clean break|彻底了断|a complete separation|She made a clean break from her old job.|她和旧工作彻底告别了。
a cold snap|突然降温|a sudden short period of cold weather|A cold snap is coming this weekend.|这周末要突然降温。
a dark cloud hanging over|笼罩着阴影|a worry that won't go away|The layoffs are a dark cloud hanging over us.|裁员的阴影笼罩着我们。
a fender bender|小剐蹭事故|a minor car accident|I had a fender bender in the parking lot.|我在停车场发生了小剐蹭。
a hole in the wall|小店|a small, simple restaurant or shop|The best pho is at a hole in the wall downtown.|最好吃的河粉在市中心一家小店。
a lot on your mind|心事重重|many worries|Sorry, I have a lot on my mind.|抱歉，我心事很多。
a nervous wreck|紧张得要命的人|someone extremely anxious|I was a nervous wreck on my first day.|第一天上班我紧张得要命。
a ray of sunshine|一缕阳光（令人开心的人）|someone who makes others happy|Her baby is a ray of sunshine.|她的宝宝是一缕阳光。
a traffic jam|交通堵塞|cars stuck on the road|I was stuck in a traffic jam on the 401.|我在401公路上堵车了。
a white Christmas|白色圣诞|Christmas with snow|We always have a white Christmas here.|我们这里总是白色圣诞。
an accident waiting to happen|迟早出事|a dangerous situation|That icy step is an accident waiting to happen.|那个结冰的台阶迟早出事。
at a snail's pace|慢如蜗牛|very slowly|Traffic moved at a snail's pace.|车流像蜗牛一样慢。
at the wheel|开车；掌舵|driving or in control|Who was at the wheel?|当时谁在开车？
bad hair day|倒霉的一天|a day when everything goes wrong|I'm having a bad hair day.|我今天诸事不顺。
black ice|黑冰|thin, invisible ice on roads|Watch out for black ice this morning.|今天早上当心路面黑冰。
blow away|使惊叹|to impress greatly|The view blew me away.|景色让我惊叹。
bounce back|恢复|to recover quickly|Kids bounce back fast.|孩子恢复得快。
break a sweat|费力|to work hard|He didn't even break a sweat.|他毫不费力。
bumper to bumper|车挨车|very heavy traffic|It's bumper to bumper on the bridge.|桥上车挨着车。
catch a cold|感冒|to become sick with a cold|Wear a hat or you'll catch a cold.|戴上帽子，不然会感冒。
catch your breath|喘口气|to rest after exercise|Let me catch my breath.|让我喘口气。
chilled to the bone|冻透了|very cold|We were chilled to the bone after skating.|滑冰后我们冻透了。
clear as mud|一点也不清楚|very confusing|The instructions are clear as mud.|说明书一点也看不懂。
cold enough to freeze|冷得要命|extremely cold|It's cold enough to freeze your eyelashes.|冷得眼睫毛都要冻住了。
come down with|患上（病）|to become ill with|I'm coming down with the flu.|我得流感了。
down with the flu|得了流感|sick with influenza|Half the office is down with the flu.|办公室一半人得了流感。
dressed to the nines|盛装打扮|wearing very fancy clothes|Everyone was dressed to the nines.|大家都盛装打扮。
drop off|打瞌睡；送（人）|to fall asleep, or to deliver someone|I'll drop you off at school.|我送你去学校。
feel like a million bucks|感觉好极了|to feel great|After the massage, I feel like a million bucks.|按摩完我感觉好极了。
fresh as a daisy|精神饱满|full of energy|She woke up fresh as a daisy.|她醒来精神饱满。
get some fresh air|透透气|to go outside|Let's get some fresh air.|我们出去透透气。
go for a spin|兜风|to go for a short drive|Want to go for a spin in my new car?|要不要坐我的新车兜一圈？
hit the shower|去洗澡|to take a shower|I'm going to hit the shower.|我去洗个澡。
in the dead of night|深更半夜|in the middle of the night|The fire started in the dead of night.|火灾发生在深夜。
in tip-top shape|状态极佳|in excellent condition|The car is in tip-top shape.|车况极佳。
it's a scorcher|热死了|a very hot day|Wow, it's a scorcher today.|哇，今天热死了。
it's pouring|下大雨|raining heavily|Take an umbrella, it's pouring.|带把伞，雨下得很大。
it's freezing|冷死了|very cold|Close the door, it's freezing!|关门，冷死了！
jet lag|时差反应|tiredness after flying across time zones|I have terrible jet lag.|我时差很严重。
kick a habit|戒掉习惯|to stop a bad habit|He finally kicked the smoking habit.|他终于戒了烟。
lose your bearings|迷失方向|to become lost or confused|I lost my bearings in the snowstorm.|在暴风雪中我迷失了方向。
make a pit stop|中途停一下|to stop briefly on a trip|Let's make a pit stop for gas.|我们中途停下来加个油。
nod off|打瞌睡|to fall asleep briefly|I nodded off during the movie.|看电影时我打瞌睡了。
off the grid|离网生活；联系不上|living without public utilities, or unreachable|They live off the grid in BC.|他们在卑诗省过着离网生活。
out like a light|立刻睡着|asleep very quickly|The baby was out like a light.|宝宝一下就睡着了。
pack it in|停止；放弃|to stop doing something|It's late, let's pack it in.|太晚了，收工吧。
peace and quiet|安宁|calm, no noise|I just want some peace and quiet.|我只想清净一下。
pull over|靠边停车|to stop a car at the side of the road|The police told me to pull over.|警察让我靠边停车。
rush hour|高峰时段|the busiest time for traffic|Avoid the highway at rush hour.|高峰时段别走高速。
shovel the driveway|铲车道上的雪|to clear snow from the driveway|I have to shovel the driveway before work.|上班前我得铲车道的雪。
snowed in|被雪困住|unable to leave because of snow|We were snowed in for two days.|我们被雪困了两天。
splitting headache|头疼欲裂|a very bad headache|I have a splitting headache.|我头疼欲裂。
the sun is splitting the rocks|阳光灿烂|a very sunny day (Atlantic Canada)|The sun is splitting the rocks today!|今天阳光灿烂！
tired out|筋疲力尽|very tired|The kids are tired out.|孩子们累坏了。
turn in|上床睡觉|to go to bed|I think I'll turn in early.|我想早点睡。
under the knife|动手术|having surgery|He goes under the knife next week.|他下周动手术。
wide awake|完全清醒|fully awake|I'm wide awake at 3 a.m.|凌晨三点我完全睡不着。
wind chill|风寒指数|how cold it feels with the wind|With the wind chill, it's minus forty.|算上风寒，体感零下四十度。
worn out|疲惫不堪|very tired|I'm worn out from shopping.|逛街逛得我疲惫不堪。
`),
  ...parseIdioms("people", `
a gentle giant|温柔的大个子|a big but kind person|Our neighbour is a gentle giant.|我们邻居是个温柔的大个子。
a man of few words|寡言少语的人|someone who doesn't talk much|My grandpa was a man of few words.|我爷爷话很少。
a nosy neighbour|爱打听的邻居|a neighbour who wants to know everything|Our nosy neighbour saw everything.|我们那个爱打听的邻居全看到了。
a pillar of the community|社区栋梁|a respected, important member of a community|She's a pillar of the community.|她是社区的栋梁。
a rising star|新星|someone becoming successful|He's a rising star in the party.|他是党内的新星。
a role model|榜样|a person others admire and copy|Teachers should be role models.|老师应该是榜样。
a straight shooter|直爽的人|an honest, direct person|I like her, she's a straight shooter.|我喜欢她，她为人直爽。
a troublemaker|捣蛋鬼|someone who causes problems|He's always been a troublemaker.|他一直是个捣蛋鬼。
an early riser|早起的人|someone who gets up early|I'm an early riser.|我习惯早起。
an open-minded person|思想开明的人|someone willing to consider new ideas|She's very open-minded.|她思想很开明。
cool customer|沉着冷静的人|a calm person|He's a cool customer under pressure.|他在压力下很沉着。
eager to please|急于讨好|wanting to make others happy|The new intern is eager to please.|新来的实习生很想讨好大家。
get a life|找点正经事做|stop wasting time on unimportant things|Stop gaming all day, get a life!|别整天打游戏了，干点正事吧！
get your hopes up|抱太大希望|to become too hopeful|Don't get your hopes up.|别抱太大希望。
go your own way|走自己的路|to do what you want|She always goes her own way.|她总是我行我素。
have a word with|和…谈谈|to talk briefly and privately|Can I have a word with you?|我能和你谈谈吗？
hold a grudge|怀恨在心|to stay angry at someone|He still holds a grudge.|他仍然怀恨在心。
in good hands|被照顾得很好|well looked after|Your dog is in good hands.|你的狗会被照顾得很好。
keep someone company|陪伴某人|to stay with someone|I'll keep you company.|我陪着你。
keep to yourself|不与人交往|to stay private|Our neighbours keep to themselves.|我们邻居很少与人来往。
look up to|尊敬|to admire|I've always looked up to my older brother.|我一直很敬佩我哥哥。
look down on|看不起|to think you're better than someone|Don't look down on people.|别看不起别人。
make someone's day|让某人非常开心|to make someone very happy|Your call made my day.|你的电话让我开心了一整天。
on the same side|站在同一边|having the same goal|We're on the same side here.|我们是一边的。
play favourites|偏心|to treat some people better|Good teachers don't play favourites.|好老师不偏心。
see someone off|为某人送行|to go to say goodbye|We saw her off at the airport.|我们去机场为她送行。
set a good example|树立好榜样|to behave well for others to copy|Parents should set a good example.|父母应该树立好榜样。
speak the same language|有共同语言|to understand each other well|We speak the same language.|我们很有共同语言。
stay out of it|别插手|don't get involved|This is between us, stay out of it.|这是我们的事，你别插手。
take after|长得像（长辈）|to look or act like a parent|She takes after her mother.|她像她妈妈。
talk sense into|说服某人明智些|to persuade someone to be reasonable|Can you talk some sense into him?|你能劝劝他吗？
tell on someone|告状|to report someone's bad behaviour|My sister told on me.|我妹妹告了我的状。
the life of the party|派对的灵魂人物|the most fun person at a party|He's always the life of the party.|他总是派对的焦点。
the new kid on the block|新来的|a newcomer|I'm the new kid on the block at work.|我在单位是新来的。
treat someone like dirt|看不起某人|to treat someone very badly|They treated the staff like dirt.|他们把员工当草芥。
true colours|真面目|someone's real character|He showed his true colours.|他露出了真面目。
wrapped around someone's little finger|被某人玩弄于股掌|completely controlled by someone|His daughter has him wrapped around her little finger.|他对女儿言听计从。
`),
];

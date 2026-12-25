import { parseIdioms } from "../parse.js";

// 俗语：谚语格言 + 日常补充
export default [
  ...parseIdioms("proverb", `
actions speak louder than words|行胜于言|what you do matters more than what you say|Don't just promise. Actions speak louder than words.|别光承诺，行动胜于言语。
practice makes perfect|熟能生巧|doing something often makes you good at it|Keep speaking English. Practice makes perfect.|坚持说英语，熟能生巧。
better late than never|迟做总比不做好|it's better to do something late than not at all|You started learning at 45? Better late than never.|四十五岁开始学？晚做总比不做好。
better safe than sorry|小心为上|it's wiser to be careful|Bring a jacket. Better safe than sorry.|带件外套，有备无患。
easier said than done|说起来容易做起来难|harder to do than to talk about|Saving money is easier said than done.|存钱说起来容易做起来难。
no pain, no gain|不劳无获|you must work hard to succeed|Go to the gym. No pain, no gain.|去健身房吧，不吃苦就没收获。
time is money|时间就是金钱|time is valuable|Let's start the meeting. Time is money.|开会吧，时间就是金钱。
time flies|时光飞逝|time passes quickly|Time flies when you're having fun.|开心时时间过得飞快。
time heals all wounds|时间治愈一切|pain becomes less over time|It hurts now, but time heals all wounds.|现在很痛，但时间会抚平一切。
haste makes waste|欲速则不达|doing things too quickly causes mistakes|Check your form again. Haste makes waste.|再检查一遍表格，欲速则不达。
slow and steady wins the race|稳扎稳打才能赢|patience leads to success|Learn a few words every day. Slow and steady wins the race.|每天学几个词，稳扎稳打。
Rome wasn't built in a day|罗马不是一天建成的|important things take time|Your English will improve. Rome wasn't built in a day.|你的英语会进步的，罗马不是一天建成的。
when in Rome, do as the Romans do|入乡随俗|follow local customs|In Canada we tip. When in Rome, do as the Romans do.|在加拿大要给小费，入乡随俗。
all roads lead to Rome|条条大路通罗马|there are many ways to reach the same goal|You can learn by TV or books. All roads lead to Rome.|看电视或读书都能学，条条大路通罗马。
where there's a will, there's a way|有志者事竟成|if you really want something, you'll find a way|Where there's a will, there's a way.|有志者事竟成。
where there's smoke, there's fire|无风不起浪|rumours usually have some truth|Everyone says the store is closing. Where there's smoke, there's fire.|大家都说店要关了，无风不起浪。
two heads are better than one|三个臭皮匠顶个诸葛亮|two people working together do better|Let's solve it together. Two heads are better than one.|一起解决吧，人多智慧多。
many hands make light work|人多好办事|work is easier when many people help|Everyone helped clean up. Many hands make light work.|大家一起打扫，人多好办事。
honesty is the best policy|诚实为上策|it's always best to tell the truth|Tell the officer the truth. Honesty is the best policy.|对警官说实话，诚实为上。
knowledge is power|知识就是力量|knowing things gives you advantages|Learn your rights. Knowledge is power.|了解你的权利，知识就是力量。
an apple a day keeps the doctor away|一天一苹果，医生远离我|eating healthy keeps you well|Eat more fruit. An apple a day keeps the doctor away.|多吃水果，一天一苹果医生远离我。
early to bed, early to rise|早睡早起|going to bed early and waking early is healthy|Early to bed, early to rise makes a man healthy, wealthy and wise.|早睡早起使人健康、富有又聪明。
the pen is mightier than the sword|笔比剑更有力|writing has more influence than violence|A good letter can change things. The pen is mightier than the sword.|一封好信能改变事情，笔胜于剑。
beauty is in the eye of the beholder|情人眼里出西施|people have different ideas of beauty|I love this ugly sweater. Beauty is in the eye of the beholder.|我就喜欢这件丑毛衣，萝卜青菜各有所爱。
don't judge a book by its cover|不要以貌取人|don't judge by appearance|The restaurant looks old, but don't judge a book by its cover.|这餐厅看着旧，但别以貌取人。
birds of a feather flock together|物以类聚|similar people stay together|They both love fishing. Birds of a feather flock together.|他俩都爱钓鱼，物以类聚。
a friend in need is a friend indeed|患难见真情|a true friend helps when you need it|He drove me to the hospital. A friend in need is a friend indeed.|他开车送我去医院，患难见真情。
a picture is worth a thousand words|一图胜千言|an image explains better than words|Show me a photo. A picture is worth a thousand words.|给我看照片吧，一图胜千言。
absence makes the heart grow fonder|小别胜新婚|being apart makes people love each other more|They live in different cities. Absence makes the heart grow fonder.|他们异地生活，小别胜新婚。
out of sight, out of mind|眼不见心不想|you forget things you don't see|Put the cookies away. Out of sight, out of mind.|把饼干收起来，眼不见就不想了。
all good things must come to an end|天下没有不散的筵席|nice things don't last forever|The holiday is over. All good things must come to an end.|假期结束了，天下没有不散的筵席。
all that glitters is not gold|闪光的未必都是金子|attractive things aren't always valuable|That deal looks great, but all that glitters is not gold.|那笔交易看着诱人，但闪光的不一定是金子。
all's well that ends well|结果好就一切都好|a good ending makes up for problems|The flight was late, but all's well that ends well.|航班晚点了，但结局好就好。
an ounce of prevention is worth a pound of cure|预防胜于治疗|preventing problems is easier than fixing them|Get winter tires. An ounce of prevention is worth a pound of cure.|装上雪地胎，预防胜于治疗。
prevention is better than cure|预防胜于治疗|it's better to stop a problem early|Get a flu shot. Prevention is better than cure.|打流感疫苗，预防胜于治疗。
beggars can't be choosers|乞丐没有挑选的余地|if you need help, accept what you get|It's a small room, but beggars can't be choosers.|房间小，但没得挑了。
blood is thicker than water|血浓于水|family ties are strongest|He helped his brother first. Blood is thicker than water.|他先帮了他哥哥，血浓于水。
curiosity is the mother of invention|好奇是发明之母|being curious leads to new ideas|Kids ask why all day. Curiosity is the mother of invention.|孩子整天问为什么，好奇心带来创造。
necessity is the mother of invention|需要是发明之母|people invent things when they need them|We fixed the car with tape. Necessity is the mother of invention.|我们用胶带修好了车，需要是发明之母。
don't count your chickens before they hatch|别高兴得太早|don't plan on something before it happens|You haven't got the job yet. Don't count your chickens.|你还没拿到工作，别高兴得太早。
don't bite the hand that feeds you|别恩将仇报|don't hurt those who help you|Don't complain about your boss online. Don't bite the hand that feeds you.|别在网上抱怨老板，别恩将仇报。
don't put off until tomorrow what you can do today|今日事今日毕|do things now, not later|File your taxes now. Don't put off until tomorrow what you can do today.|现在就报税，今日事今日毕。
every cloud has a silver lining|黑暗中总有一线光明|every bad situation has something good|I lost my job but found a better one. Every cloud has a silver lining.|我丢了工作却找到更好的，塞翁失马。
fortune favours the bold|幸运眷顾勇者|brave people are more likely to succeed|Apply for the job. Fortune favours the bold.|去申请吧，幸运眷顾勇敢的人。
good things come to those who wait|耐心等待必有好结果|patience is rewarded|Your work permit will come. Good things come to those who wait.|工签会来的，耐心等待会有好结果。
great minds think alike|英雄所见略同|smart people have the same ideas|You ordered that too? Great minds think alike.|你也点了这个？英雄所见略同。
if it ain't broke, don't fix it|没坏就别修|don't change something that works|The old system works. If it ain't broke, don't fix it.|旧系统好用，没坏就别动。
it takes two to tango|一个巴掌拍不响|both people are responsible|Don't blame only him. It takes two to tango.|别只怪他，一个巴掌拍不响。
it's never too late to learn|活到老学到老|you can learn at any age|My dad started using a smartphone at 70. It's never too late to learn.|我爸七十岁开始用智能手机，活到老学到老。
laughter is the best medicine|笑是最好的良药|laughing makes you feel better|Watch a comedy. Laughter is the best medicine.|看部喜剧吧，笑是最好的良药。
let bygones be bygones|过去的就让它过去|forget past problems|Let's let bygones be bygones and be friends.|过去的就算了，我们做朋友吧。
look before you leap|三思而后行|think before you act|Read the lease carefully. Look before you leap.|仔细看租约，三思而后行。
money doesn't grow on trees|钱不是大风刮来的|money is not easy to get|Turn off the lights. Money doesn't grow on trees.|关灯，钱不是大风刮来的。
money talks|有钱能使鬼推磨|money has power|He got a good seat. Money talks.|他拿到了好座位，有钱好办事。
no news is good news|没有消息就是好消息|if you hear nothing, nothing bad happened|They haven't called. No news is good news.|他们没打电话，没消息就是好消息。
nothing ventured, nothing gained|不入虎穴焉得虎子|you can't succeed without taking risks|Ask for a raise. Nothing ventured, nothing gained.|去要求加薪，不冒险就没收获。
one man's trash is another man's treasure|甲之砒霜，乙之蜜糖|what one person doesn't want, another may value|I found a great chair at a garage sale. One man's trash is another man's treasure.|我在车库甩卖淘到一把好椅子，你不要的是我的宝。
opposites attract|异性相吸；性格互补|different people are often attracted to each other|She's quiet, he's loud. Opposites attract.|她安静他吵闹，性格互补。
practice what you preach|以身作则|do what you tell others to do|Tell kids to read, and practice what you preach.|让孩子读书，自己也要以身作则。
the customer is always right|顾客永远是对的|businesses should please customers|Give her a refund. The customer is always right.|给她退款，顾客永远是对的。
the grass is always greener on the other side|这山望着那山高|other people's situations always seem better|Don't envy them. The grass is always greener on the other side.|别羡慕他们，这山望着那山高。
the squeaky wheel gets the grease|会哭的孩子有奶吃|people who complain get attention|Call them again. The squeaky wheel gets the grease.|再打电话，会哭的孩子有奶吃。
there's no place like home|金窝银窝不如自己的狗窝|home is the best place|After the trip I thought, there's no place like home.|旅行回来我想，还是家里好。
there's no time like the present|就是现在|now is the best time to do it|Start studying. There's no time like the present.|开始学习吧，择日不如撞日。
there's always a first time|凡事总有第一次|everything happens for the first time eventually|I've never skied, but there's always a first time.|我没滑过雪，但凡事总有第一次。
think outside the box|跳出框框思考|to think creatively|We need to think outside the box.|我们需要创新思维。
to each their own|各有所好|everyone has different tastes|You like pineapple on pizza? To each their own.|你喜欢菠萝披萨？各有所好。
what goes around comes around|善恶终有报|how you treat others will come back to you|Be kind. What goes around comes around.|善待他人，善有善报。
you can't judge a man until you've walked a mile in his shoes|设身处地才能理解他人|understand someone's situation before judging|Don't judge newcomers. Walk a mile in their shoes first.|别评判新移民，先设身处地想想。
you reap what you sow|种瓜得瓜，种豆得豆|your actions have consequences|He never studied and failed. You reap what you sow.|他从不学习所以挂科了，种瓜得瓜。
you win some, you lose some|有得有失|you can't always succeed|We lost the game. You win some, you lose some.|我们输了，胜败乃兵家常事。
you only live once|人生只有一次|enjoy life now|Buy the ticket. You only live once!|买票吧，人生只有一次！
the more, the merrier|人越多越热闹|more people make it more fun|Bring your friends. The more, the merrier.|带上朋友吧，人越多越热闹。
the bigger they are, the harder they fall|爬得越高摔得越狠|powerful people suffer more when they fail|The CEO lost everything. The bigger they are, the harder they fall.|那个CEO失去了一切，爬得越高摔得越重。
the early bird gets the worm|早起的鸟儿有虫吃|those who arrive first get the advantage|Get to the sale early. The early bird gets the worm.|早点去打折，早起的鸟儿有虫吃。
the best things in life are free|生活中最美好的东西都是免费的|love, friendship and nature cost nothing|A walk in the park with family. The best things in life are free.|和家人公园散步，最好的东西都是免费的。
the truth will out|真相终将大白|the truth will eventually be known|Don't lie. The truth will out.|别撒谎，真相总会大白。
honesty pays|诚实有好报|being honest brings rewards|He returned the wallet and got a reward. Honesty pays.|他还了钱包得到奖励，诚实有好报。
misery loves company|同病相怜|unhappy people like others to be unhappy too|We complained about winter together. Misery loves company.|我们一起抱怨冬天，同病相怜。
old habits die hard|积习难改|it's hard to change habits|I still convert prices to yuan. Old habits die hard.|我还是会把价格换算成人民币，积习难改。
once bitten, twice shy|一朝被蛇咬，十年怕井绳|after a bad experience you are more careful|I got scammed once. Once bitten, twice shy.|我被骗过一次，一朝被蛇咬十年怕井绳。
patience is a virtue|耐心是美德|being patient is good|Wait your turn. Patience is a virtue.|排队等着，耐心是美德。
people who live in glass houses shouldn't throw stones|自己有缺点就别批评别人|don't criticize others for faults you have|You're late too! People in glass houses shouldn't throw stones.|你也迟到了！五十步别笑百步。
seeing is believing|眼见为实|you believe it when you see it|They say it's -40. Seeing is believing.|听说零下四十度，眼见为实。
strike while the iron is hot|趁热打铁|act while you have the chance|Prices are low. Strike while the iron is hot.|价格很低，趁热打铁。
the apple doesn't fall far from the tree|有其父必有其子|children are like their parents|He loves cooking like his mom. The apple doesn't fall far from the tree.|他像妈妈一样爱做饭，有其母必有其子。
like father, like son|有其父必有其子|sons are similar to their fathers|Both are engineers. Like father, like son.|两人都是工程师，有其父必有其子。
the devil is in the details|细节决定成败|small details can cause problems|Read the contract carefully. The devil is in the details.|仔细读合同，魔鬼在细节里。
the end justifies the means|为达目的不择手段|a good result excuses bad methods|I don't believe the end justifies the means.|我不认为目的能证明手段正当。
there's no smoke without fire|无风不起浪|rumours usually have some truth|There's no smoke without fire.|无风不起浪。
those who can't do, teach|能者做事，不能者教书|a joke about teachers|Some say those who can't do, teach. I disagree.|有人说不会做的人才去教书，我不同意。
tomorrow is another day|明天又是新的一天|you can try again tomorrow|Rest now. Tomorrow is another day.|休息吧，明天又是新的一天。
two wrongs don't make a right|以错还错不能变对|doing wrong back isn't justified|He was rude, but two wrongs don't make a right.|他无礼，但以牙还牙也不对。
united we stand, divided we fall|团结则存，分裂则亡|together we are strong|The neighbours fought the tax together. United we stand.|邻居们团结起来反对这项税。
waste not, want not|俭以防匮|don't waste and you won't lack|Eat the leftovers. Waste not, want not.|吃剩菜吧，不浪费就不会缺。
what doesn't kill you makes you stronger|杀不死你的会让你更强大|hard times make you stronger|The first winter was hard. What doesn't kill you makes you stronger.|第一个冬天很难熬，但困难使人坚强。
when it rains, it pours|祸不单行|bad things happen together|My car broke and I got sick. When it rains, it pours.|车坏了，我又病了，真是祸不单行。
you can lead a horse to water, but you can't make it drink|强扭的瓜不甜|you can offer help but can't force people|I gave him books, but you can lead a horse to water...|我给了他书，但强按牛头不喝水。
you can't make an omelette without breaking eggs|有得必有失|you can't achieve something without some loss|Moving is stressful. You can't make an omelette without breaking eggs.|搬家很累，有得必有失。
you can't please everyone|众口难调|someone will always be unhappy|Some guests hated the food. You can't please everyone.|有些客人不喜欢菜，众口难调。
you get what you pay for|一分钱一分货|cheap things are usually low quality|The cheap boots broke. You get what you pay for.|便宜的靴子坏了，一分钱一分货。
a penny saved is a penny earned|省一分就是赚一分|saving money is as good as earning it|Make coffee at home. A penny saved is a penny earned.|在家煮咖啡，省钱就是赚钱。
a fool and his money are soon parted|傻瓜存不住钱|foolish people waste money quickly|He bought lottery tickets every day. A fool and his money are soon parted.|他天天买彩票，傻瓜留不住钱。
a watched pot never boils|心急水不开|time seems slow when you wait|Stop checking your email. A watched pot never boils.|别老查邮件，心急水不开。
a bird in the hand is worth two in the bush|双鸟在林不如一鸟在手|what you have is better than what you might get|Take the job offer. A bird in the hand is worth two in the bush.|接受这份工作吧，一鸟在手胜过双鸟在林。
a chain is only as strong as its weakest link|链条的强度取决于最弱一环|a group is only as strong as its weakest member|Train everyone. A chain is only as strong as its weakest link.|培训每个人，短板决定水平。
a leopard can't change its spots|本性难移|people don't change their nature|He promised to change, but a leopard can't change its spots.|他保证会改，但本性难移。
a rolling stone gathers no moss|滚石不生苔|people who keep moving don't settle down|He changes jobs every year. A rolling stone gathers no moss.|他每年换工作，滚石不生苔。
a stitch in time saves nine|及时一针省九针|fix problems early to avoid bigger ones|Fix the leak now. A stitch in time saves nine.|现在修漏水，小洞不补大洞吃苦。
all work and no play makes Jack a dull boy|只工作不玩耍，聪明孩子也变傻|you need rest and fun|Take a day off. All work and no play makes Jack a dull boy.|休一天吧，光工作不玩耍人会变傻。
an idle brain is the devil's workshop|闲人生是非|people with nothing to do get into trouble|Keep the kids busy. An idle brain is the devil's workshop.|让孩子们忙起来，闲则生事。
ask and you shall receive|有求必应|if you ask, you may get it|Ask for a discount. Ask and you shall receive.|开口要折扣，问了才有。
bad news travels fast|坏事传千里|people quickly share bad news|Everyone knew about the layoffs. Bad news travels fast.|大家都知道裁员了，坏事传千里。
boys will be boys|男孩就是男孩|boys often behave badly; it's normal|They broke the window. Boys will be boys.|他们打破了窗户，男孩子就是调皮。
charity begins at home|仁爱始于家|take care of your family first|Help your parents first. Charity begins at home.|先照顾父母，仁爱始于家。
cleanliness is next to godliness|清洁近乎美德|being clean is very important|Wash your hands. Cleanliness is next to godliness.|洗手，清洁是美德。
don't cross the bridge until you come to it|船到桥头自然直|don't worry about problems before they happen|Don't worry about retirement yet. Cross that bridge when you come to it.|先别担心退休，船到桥头自然直。
don't throw the baby out with the bathwater|别因噎废食|don't discard good things with bad ones|The plan has problems, but don't throw the baby out with the bathwater.|计划有问题，但别全盘否定。
don't make a mountain out of a molehill|别小题大做|don't make small problems seem big|It's a small scratch. Don't make a mountain out of a molehill.|只是个小划痕，别小题大做。
every man for himself|各自顾各自|everyone looks after themselves|On Black Friday it's every man for himself.|黑色星期五大家各抢各的。
familiarity breeds contempt|亲不尊，熟生蔑|knowing someone too well can reduce respect|Roommates fight a lot. Familiarity breeds contempt.|室友常吵架，太熟了就不尊重了。
first come, first served|先到先得|those who arrive first are served first|The free tickets are first come, first served.|免费票先到先得。
forgive and forget|既往不咎|to stop being angry about the past|Let's forgive and forget.|我们既往不咎吧。
give credit where credit is due|该表扬就表扬|praise people who deserve it|Give credit where credit is due, she did great.|该表扬就表扬，她做得很好。
he who laughs last laughs best|谁笑到最后谁笑得最好|final success matters most|They mocked him, but he who laughs last laughs best.|他们嘲笑他，但笑到最后的才是赢家。
history repeats itself|历史总是重演|the same things happen again|Prices are rising again. History repeats itself.|物价又涨了，历史总在重演。
home is where the heart is|心在哪里家就在哪里|home is where the people you love are|Canada is home now. Home is where the heart is.|加拿大现在就是家，心安之处即是家。
if you can't beat them, join them|打不过就加入|join the winning side|Everyone uses the app. If you can't beat them, join them.|大家都用这个应用，打不过就加入。
ignorance is bliss|无知是福|not knowing can make you happier|I don't check the news. Ignorance is bliss.|我不看新闻，无知是福。
it's no use crying over spilled milk|覆水难收|don't worry about past mistakes|You missed the bus. It's no use crying over spilled milk.|错过公交了，后悔也没用。
it's the thought that counts|心意最重要|the intention matters more than the gift|It's a small gift, but it's the thought that counts.|礼物不大，心意最重要。
it's a small world|世界真小|you meet people you know in unexpected places|You know my cousin? It's a small world!|你认识我表哥？世界真小！
lightning never strikes twice|同样的倒霉事不会发生两次|the same bad luck won't happen again|Don't worry, lightning never strikes twice.|别担心，倒霉事不会重来。
live and learn|吃一堑长一智|you learn from experience|I forgot the winter tires. Live and learn.|我忘了换雪地胎，吃一堑长一智。
live and let live|自己活也让别人活|accept others' choices|Live and let live, it's their choice.|互不干涉，那是他们的选择。
love is blind|爱情是盲目的|people in love don't see faults|She thinks he's perfect. Love is blind.|她觉得他完美，爱情是盲目的。
make hay while the sun shines|趁热打铁；把握时机|use good opportunities while they last|Work overtime while it's busy. Make hay while the sun shines.|忙季多加班，把握时机。
mind over matter|精神胜于物质|willpower can overcome difficulties|Running in the cold is mind over matter.|寒风中跑步靠的是意志力。
no man is an island|没有人是孤岛|everyone needs other people|Ask for help. No man is an island.|求助吧，没有人能独自生活。
nobody's perfect|人无完人|everyone makes mistakes|I made a grammar mistake. Nobody's perfect.|我犯了语法错误，人无完人。
nothing is certain but death and taxes|唯有死亡和税收不可避免|some things can't be avoided|Tax season again. Nothing is certain but death and taxes.|又到报税季，唯有死亡和税逃不掉。
one good turn deserves another|投桃报李|if someone helps you, help them back|You helped me move, so I'll help you. One good turn deserves another.|你帮我搬家，我也帮你，投桃报李。
out of the frying pan into the fire|才出狼窝又入虎口|from a bad situation to a worse one|I left a bad job for a worse one. Out of the frying pan into the fire.|我离开烂工作却进了更烂的，才出狼窝又入虎口。
quality over quantity|质量重于数量|better to have fewer good things|Learn ten words well. Quality over quantity.|学好十个词，质比量重要。
rules are made to be broken|规则就是用来打破的|rules can sometimes be ignored|He said rules are made to be broken.|他说规则就是用来打破的。
silence is golden|沉默是金|sometimes it's best to say nothing|The baby is asleep. Silence is golden.|宝宝睡着了，安静是金。
speak of the devil|说曹操曹操到|said when someone you're talking about appears|Speak of the devil, here he comes.|说曹操曹操到，他来了。
the best defence is a good offence|最好的防守是进攻|attacking prevents being attacked|In hockey, the best defence is a good offence.|冰球中最好的防守是进攻。
the first step is always the hardest|万事开头难|starting is the most difficult part|Signing up for class was hard. The first step is always the hardest.|报名上课最难，万事开头难。
the night is darkest just before the dawn|黎明前最黑暗|things are worst just before they improve|Keep going. The night is darkest before the dawn.|坚持住，黎明前最黑暗。
the road to hell is paved with good intentions|好心办坏事|good intentions can lead to bad results|He tried to help but caused trouble. The road to hell is paved with good intentions.|他想帮忙却惹了麻烦，好心办坏事。
the sky's the limit|前途无量|there's no limit|With your skills, the sky's the limit.|凭你的本事前途无量。
there are plenty of fish in the sea|天涯何处无芳草|there are many other people to date|Don't be sad. There are plenty of fish in the sea.|别难过，天涯何处无芳草。
there's a first time for everything|凡事都有第一次|everything has to happen once|There's a first time for everything.|凡事都有第一次。
there's more than one way to skin a cat|办法不止一个|there are many ways to do something|Try another approach. There's more than one way to skin a cat.|换个方法吧，办法不止一个。
too little, too late|太少太迟|not enough and not in time|The apology was too little, too late.|那道歉来得太少也太迟了。
truth is stranger than fiction|事实比小说更离奇|real life can be more surprising than stories|You won't believe this story. Truth is stranger than fiction.|你不会相信的，现实比小说还离奇。
what's done is done|木已成舟|you can't change the past|What's done is done, let's move on.|木已成舟，往前看吧。
you can't have it both ways|不能两头都占|you must choose one option|You want a big house and low rent? You can't have it both ways.|又要大房子又要低租金？不能两头都占。
you are what you eat|吃什么就像什么|your food affects your health|Eat more vegetables. You are what you eat.|多吃蔬菜，吃什么就是什么。
you scratch my back, I'll scratch yours|互相帮助|if you help me, I'll help you|You scratch my back, I'll scratch yours.|你帮我，我帮你。
youth is wasted on the young|青春总被年轻人浪费|young people don't appreciate youth|I wish I'd studied more. Youth is wasted on the young.|真希望当年多学点，青春总被辜负。
`),
  ...parseIdioms("daily", `
no-brainer|不用想的事|an easy decision|Taking the free course is a no-brainer.|上免费课程是不用想的事。
my bad|我的错|sorry, my mistake|My bad, I forgot to call.|我的错，忘了打电话。
no biggie|没什么大不了|it's not a problem|You're late? No biggie.|你迟到了？没关系。
no worries|没事|it's okay|Thanks! — No worries.|谢谢！——不客气。
I'm down|我愿意参加|I want to do it|Hockey tonight? I'm down.|今晚打冰球？我去。
count me in|算我一个|include me|Pizza night? Count me in.|披萨之夜？算我一个。
count me out|别算我|don't include me|Skiing in -30? Count me out.|零下三十度滑雪？别算我。
it's a deal|成交|I agree|You cook, I'll clean. It's a deal.|你做饭我洗碗，成交。
fair enough|有道理|that's reasonable|You're tired? Fair enough, let's go home.|你累了？好吧，回家吧。
suit yourself|随你便|do what you want|You don't want to come? Suit yourself.|你不想来？随你便。
you bet|当然|certainly|Want some coffee? — You bet!|要咖啡吗？——当然！
for real|真的吗|really; seriously|You got the job? For real?|你拿到工作了？真的吗？
no way|不可能；不行|absolutely not; I can't believe it|No way! That's amazing.|不会吧！太棒了。
big deal|有什么了不起|it's not important|So he has a new car. Big deal.|他有新车，那又怎样。
same here|我也是|me too|I'm tired. — Same here.|我累了。——我也是。
you're telling me|还用你说|I already know that|It's cold! — You're telling me!|好冷！——还用你说！
tell me about it|可不是嘛|I completely agree|Traffic was terrible. — Tell me about it.|交通太糟了。——可不是嘛。
beats me|我不知道|I have no idea|Where's the remote? — Beats me.|遥控器在哪？——不知道。
search me|我怎么知道|I don't know|Why is the store closed? — Search me.|商店为什么关门？——我哪知道。
go figure|真是想不通|that's strange|It's sunny and snowing. Go figure.|又晴又下雪，真想不通。
I hear you|我理解你|I understand|I hear you, it's a tough situation.|我理解，处境确实难。
been there, done that|我也经历过|I've had that experience|Learning to drive in snow? Been there, done that.|雪地学开车？我经历过。
hang in there|坚持住|don't give up|Hang in there, it gets easier.|坚持住，会越来越容易的。
take your time|慢慢来|don't hurry|Take your time filling out the form.|慢慢填表。
the sooner, the better|越快越好|as soon as possible|Book the flight, the sooner the better.|订机票越早越好。
long time no see|好久不见|I haven't seen you for a long time|Long time no see! How are you?|好久不见！你好吗？
what's up|怎么了；你好|hello; what's happening|Hey, what's up?|嘿，最近怎样？
what's the catch|有什么陷阱|what's the hidden problem|Free phone? What's the catch?|免费手机？有什么陷阱？
keep me posted|随时告诉我|keep me informed|Keep me posted on the job interview.|面试情况随时告诉我。
I'll take a rain check|改天吧|maybe another time|I'm busy tonight, I'll take a rain check.|今晚忙，改天吧。
hit the sack|睡觉|to go to bed|I'm going to hit the sack.|我要去睡了。
catch some Z's|睡一会儿|to sleep|I need to catch some Z's.|我需要睡一会儿。
sleep on it|考虑一晚|to think about it overnight|Don't decide now, sleep on it.|别现在决定，考虑一晚。
grab a bite|随便吃点|to eat something quickly|Let's grab a bite before the movie.|看电影前随便吃点吧。
on the house|免费（店家请客）|free, paid by the business|The dessert is on the house.|甜点免费。
my treat|我请客|I'll pay|Lunch is my treat.|午饭我请。
go Dutch|各付各的|each person pays for themselves|Let's go Dutch.|我们AA吧。
split the bill|分摊账单|to share the cost|Should we split the bill?|我们分摊吧？
rip-off|敲竹杠|too expensive; a cheat|Ten dollars for coffee? What a rip-off!|一杯咖啡十块？太坑了！
a steal|非常划算|very cheap|This jacket was a steal at $20.|这件外套二十块，太划算了。
dirt cheap|非常便宜|extremely cheap|Vegetables are dirt cheap at that market.|那个市场的菜很便宜。
broke|身无分文|having no money|I'm broke until payday.|发工资前我没钱了。
make ends meet|收支相抵|to have enough money to live|It's hard to make ends meet in Vancouver.|在温哥华很难维持生计。
tighten your belt|勒紧裤腰带|to spend less money|We need to tighten our belts this year.|今年我们得省着点。
nest egg|储备金|savings for the future|We're building a nest egg for retirement.|我们在为退休攒钱。
a rainy day fund|应急钱|money saved for emergencies|Keep a rainy day fund.|存点应急钱。
in the red|亏损|losing money|The store is in the red.|这家店在亏钱。
in the black|盈利|making a profit|We're finally in the black.|我们终于盈利了。
cash in on|利用……赚钱|to profit from|Stores cash in on Christmas.|商店借圣诞节赚钱。
pay the price|付出代价|to suffer the consequences|If you don't study, you'll pay the price.|不学习就要付出代价。
on a shoestring|用很少的钱|with very little money|We travelled on a shoestring.|我们穷游。
penny-pincher|吝啬鬼|someone who hates spending money|My uncle is a real penny-pincher.|我叔叔是个吝啬鬼。
throw money at|花钱解决|to spend money to solve a problem|You can't just throw money at the problem.|不能光靠花钱解决问题。
a ballpark figure|大概数字|a rough estimate|Give me a ballpark figure for the repair.|给我个维修的大概价格。
around the clock|昼夜不停|all day and night|The hospital works around the clock.|医院昼夜运转。
in the nick of time|及时|just in time|We caught the train in the nick of time.|我们及时赶上了火车。
behind the times|过时|old-fashioned|My phone is behind the times.|我的手机过时了。
time's up|时间到了|the time is finished|Time's up, put your pens down.|时间到，放下笔。
kill time|消磨时间|to pass time|I read to kill time at the airport.|我在机场看书打发时间。
pressed for time|时间紧迫|in a hurry|Sorry, I'm pressed for time.|抱歉，我时间很紧。
better luck next time|下次好运|hope you succeed next time|You didn't win? Better luck next time.|没赢？下次好运。
from scratch|从零开始|from the beginning|I made the bread from scratch.|面包是我从头做的。
on the fence|犹豫不决|undecided|I'm on the fence about moving.|我对搬家还犹豫不决。
second thoughts|重新考虑|doubts about a decision|I'm having second thoughts about the car.|我对这辆车有点犹豫了。
up in the air|悬而未决|undecided|Our plans are still up in the air.|我们的计划还没定。
touch and go|没把握的|uncertain|It was touch and go at the hospital.|在医院时情况危急。
a close call|好险|a narrow escape|That car almost hit us. Close call!|那辆车差点撞到我们，好险！
cut it close|时间卡得很紧|to leave very little time|You're cutting it close with the flight.|你赶飞机时间太紧了。
out of the blue|突然|unexpectedly|He called me out of the blue.|他突然给我打电话。
once in a blue moon|千载难逢|very rarely|I eat fast food once in a blue moon.|我很少吃快餐。
every now and then|时不时|sometimes|Every now and then we go skating.|我们时不时去滑冰。
on and off|断断续续|not continuously|It snowed on and off all day.|雪断断续续下了一天。
sooner or later|迟早|eventually|Sooner or later you'll get used to winter.|你迟早会习惯冬天的。
all of a sudden|突然|suddenly|All of a sudden the power went out.|突然停电了。
for good|永久地|permanently|They moved to Canada for good.|他们永久移居加拿大。
here and there|到处|in various places|There's snow here and there.|到处都有雪。
`),
  ...parseIdioms("daily", `
call it a day|今天就到这|to stop working for the day|It's six o'clock, let's call it a day.|六点了，今天就到这吧。
call it a night|今晚就到这|to end the evening|I'm tired, let's call it a night.|我累了，今晚就到这吧。
get the hang of it|掌握窍门|to learn how to do something|Skating is hard, but you'll get the hang of it.|滑冰很难，但你会掌握窍门的。
learn the ropes|摸清门道|to learn how to do a job|It takes a month to learn the ropes.|摸清门道要一个月。
show someone the ropes|教人入门|to teach someone how to do a job|Can you show the new guy the ropes?|你能带带新人吗？
up and running|运转起来|working properly|The new system is up and running.|新系统已经运行了。
run-of-the-mill|普普通通|ordinary|It's a run-of-the-mill hotel.|那是家普通酒店。
nothing to write home about|没什么特别的|not very special|The food was nothing to write home about.|饭菜没什么特别的。
not rocket science|不难|not difficult|Using the bus app is not rocket science.|用公交应用并不难。
a far cry from|与……相去甚远|very different from|This apartment is a far cry from our old house.|这套公寓和我们的老房子差远了。
cut to the chase|直奔主题|to get to the point|Let's cut to the chase, how much is it?|直说吧，多少钱？
beat around the bush|拐弯抹角|to avoid saying something directly|Stop beating around the bush.|别拐弯抹角了。
in the same boat|处境相同|in the same situation|We're all new here, we're in the same boat.|我们都是新来的，处境一样。
rock the boat|捣乱；打破现状|to cause trouble|Don't rock the boat at your new job.|新工作别惹事。
miss the boat|错失良机|to miss an opportunity|I missed the boat on cheap housing.|我错过了低价买房的机会。
on cloud nine|欣喜若狂|extremely happy|She's on cloud nine after getting PR.|拿到枫叶卡后她欣喜若狂。
over the moon|非常高兴|very happy|We're over the moon about the baby.|宝宝的到来让我们高兴极了。
down in the dumps|情绪低落|sad|He's been down in the dumps since winter started.|入冬以来他一直情绪低落。
under the weather|身体不适|feeling sick|I'm a bit under the weather today.|我今天有点不舒服。
fit as a fiddle|非常健康|very healthy|Grandpa is fit as a fiddle.|爷爷身体硬朗。
right as rain|完全恢复|perfectly well again|After some rest, you'll be right as rain.|休息一下你就会好的。
on the mend|在康复中|getting better|My back is on the mend.|我的背在好转。
a clean bill of health|身体健康证明|a report that you're healthy|The doctor gave me a clean bill of health.|医生说我身体健康。
take it easy|放轻松|to relax|Take it easy this weekend.|这周末放松一下。
chill out|冷静；放松|to calm down|Chill out, it's not a big deal.|冷静点，没什么大不了。
blow off steam|发泄情绪|to release anger or stress|I go running to blow off steam.|我去跑步发泄一下。
`),
];

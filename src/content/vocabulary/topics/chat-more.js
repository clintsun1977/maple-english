import { parseGroup } from "../../parse.js";

export default [
  parseGroup("chat", "日常短信", `
WYD|在干嘛？（熟人聊天）|/ˌdʌbəljuː waɪ ˈdiː/|what are you doing?|WYD after class? Want to grab a bite?|下课后干嘛？要不要一起去吃点东西？|W Y D
WYA|你在哪儿呢？（很随意）|/ˌdʌbəljuː waɪ ˈeɪ/|where you at?|WYA? I'm by the ticket booth.|你在哪儿呢？我在售票亭旁边。|W Y A
WBU|你呢？（把问题问回去）|/ˌdʌbəljuː biː ˈjuː/|what about you?|I can make it on Saturday. WBU?|我周六能来。你呢？|W B U
NM|没干什么（回复近况）|/ˌɛn ˈɛm/|not much|NM, just waiting for the bus.|没干嘛，就等公交呢。|N M
IDC|我不在乎（可能显得冷淡）|/ˌaɪ diː ˈsiː/|I don't care|IDC what they think of my jacket.|他们怎么看我这件外套，我才不在乎。|I D C
TYSM|太感谢你了|/ˌtiː waɪ ɛs ˈɛm/|thank you so much|TYSM for picking me up in the snow!|太谢谢你冒着雪来接我了！|T Y S M
YW|不客气（回复感谢）|/ˌwaɪ ˈdʌbəljuː/|you're welcome|YW! I'm glad the link worked.|不客气！链接能用就好。|Y W
ILY|爱你（亲友间）|/ˌaɪ ɛl ˈwaɪ/|I love you|Have a great trip, Mom. ILY!|妈妈，旅途愉快。爱你！|I L Y
GN|晚安（结束聊天）|/ˌdʒiː ˈɛn/|good night|GN, everyone. See you at the hill tomorrow!|大家晚安，明天雪场见！|G N
GM|早安（群里打招呼）|/ˌdʒiː ˈɛm/|good morning|GM, crew! Who's up for coffee?|各位早啊！谁想喝咖啡？|G M
JK|开玩笑的（常放在玩笑之后）|/ˌdʒeɪ ˈkeɪ/|just kidding|I ate all the cookies. JK, I saved you two.|饼干都被我吃光了。开玩笑的，给你留了两块。|J K
DW|别担心；没事的|/ˌdiː ˈdʌbəljuː/|don't worry|DW, we haven't ordered yet.|别急，我们还没点餐呢。|D W
`),
  parseGroup("chat", "群聊与论坛", `
ROFL|笑得满地打滚（夸张）|/ˌɑr oʊ ɛf ˈɛl/|rolling on the floor laughing|ROFL, your cat just muted the whole meeting.|笑死我了，你家猫刚把整个会议都静音了。|R O F L
ISTG|我发誓；我可没夸张|/ˌaɪ ɛs tiː ˈdʒiː/|I swear to God|ISTG, the printer only breaks when I'm in a hurry.|我发誓，这台打印机就挑我赶时间的时候坏。|I S T G
OFC|当然啦（非正式回复）|/ˌoʊ ɛf ˈsiː/|of course|OFC you can bring a friend!|你当然可以带个朋友来！|O F C
TMI|细节太多了，我没必要知道（常用来打趣）|/ˌtiː ɛm ˈaɪ/|too much information|TMI! I didn't need a photo of your blister.|别说得这么细啊！我真不用看你脚上水泡的照片。|T M I
FWIW|供你参考；也许有点用|/ˌɛf dʌbəljuː aɪ ˈdʌbəljuː/|for what it's worth|FWIW, the same boots fit me better in a smaller size.|给你参考一下，同款雪鞋我穿小一号更合脚。|F W I W
OTOH|另一方面（补充不同角度）|/ˌoʊ tiː oʊ ˈeɪtʃ/|on the other hand|The train costs more. OTOH, we could sleep on the way.|火车贵一些。不过换个角度想，路上还能睡一觉。|O T O H
YMMV|因人而异；你的体验可能不同|/ˌwaɪ ɛm ɛm ˈviː/|your mileage may vary|The free version works fine for me, but YMMV.|免费版我用着挺好，你用起来可能就不一样了。|Y M M V
NBD|没什么大不了的|/ˌɛn biː ˈdiː/|no big deal|NBD if you're running late. I'll grab us a table.|晚点到也没事，我先去占张桌子。|N B D
ATM|这会儿；目前（聊天中）|/ˌeɪ tiː ˈɛm/|at the moment|I'm on a call ATM. Can I text you later?|我这会儿在打电话，晚点给你发消息行吗？|A T M
BFF|最要好的朋友；死党|/ˌbiː ɛf ˈɛf/|best friends forever|I met my BFF in a language exchange group.|我和我最好的朋友是在语言交换群认识的。|B F F
BBL|晚点回来（暂时下线）|/ˌbiː biː ˈɛl/|be back later|BBL, I have to walk the dog.|晚点回来，我得去遛狗。|B B L
FTFY|帮你改好了（论坛里常带调侃）|/ˌɛf tiː ɛf ˈwaɪ/|fixed that for you|You spelled my cat's name wrong again. FTFY.|你又把我家猫的名字拼错了，帮你改好了。|F T F Y
`),
  parseGroup("chat", "线上协作", `
FYI|供你了解；提醒一下|/ˌɛf waɪ ˈaɪ/|for your information|FYI, the meeting link has changed.|提醒一下，会议链接换了。|F Y I
ASAP|尽快（催办时语气较急）|/ˌeɪ ɛs eɪ ˈpiː/|as soon as possible|Could you send the updated address ASAP?|能尽快把新地址发过来吗？|A S A P
ETA|预计到达时间|/ˌiː tiː ˈeɪ/|estimated time of arrival|What's your ETA? I'll meet you outside.|你估计几点到？我去外面接你。|E T A
TBD|待定；还没敲定|/ˌtiː biː ˈdiː/|to be determined|The date is set, but the venue is still TBD.|日期定了，地点还没定。|T B D
OOO|不在办公室；休假中（工作状态）|/ˌoʊ oʊ ˈoʊ/|out of office|I'm OOO until Monday. Please message Ben if it's urgent.|我周一才回办公室，有急事请给本发消息。|O O O
WFH|居家办公|/ˌdʌbəljuː ɛf ˈeɪtʃ/|work from home|Can I WFH tomorrow while I wait for a delivery?|明天我能居家办公等快递吗？|W F H
EOD|今天下班前；工作日结束时|/ˌiː oʊ ˈdiː/|end of day|I'll share the draft by EOD.|我会在今天下班前把草稿发给大家。|E O D
FAQ|常见问题与解答|/ˌɛf eɪ ˈkjuː/|frequently asked questions|The refund policy is in the FAQ.|退款政策在常见问题里能查到。|F A Q
PSA|公益公告；网上也用于给大家提个醒|/ˌpiː ɛs ˈeɪ/|public service announcement|Quick PSA for the group: the parking lot closes at six.|在群里提醒一下，停车场六点关闭。|P S A
Q&A|问答环节|/ˌkjuː ən ˈeɪ/|questions and answers|Save your questions for the live Q&A after the demo.|有问题先记着，演示后有现场问答。|Q and A
CC|抄送；把某人加入抄送栏|/ˌsiː ˈsiː/|carbon copy|Please CC me when you email the rental shop.|给租赁店发邮件时请抄送我一份。|C C
BCC|密送；不向其他收件人显示地址|/ˌbiː siː ˈsiː/|blind carbon copy|I put the guests' addresses in the BCC field.|我把来宾的邮箱地址放在了密送栏。|B C C
`),
  parseGroup("chat", "社交媒体", `
OOTD|今日穿搭（晒搭配时用）|/ˌoʊ oʊ tiː ˈdiː/|outfit of the day|My OOTD is three layers and a giant scarf.|我今天的穿搭是三层衣服配一条超大的围巾。|O O T D
GRWM|跟我一起准备出门（视频标题常用）|/ˌdʒiː ɑr dʌbəljuː ˈɛm/|get ready with me|GRWM for my first day at a new job!|跟我一起为新工作的第一天做准备吧！|G R W M
BTS|幕后花絮（拍摄现场）|/ˌbiː tiː ˈɛs/|behind the scenes|The BTS clips were even funnier than the ad.|幕后花絮比广告正片还好笑。|B T S
TBT|周四怀旧帖（常配旧照片）|/ˌtiː biː ˈtiː/|Throwback Thursday|TBT to the winter we learned to snowboard.|周四翻翻旧照，回忆一下我们学滑单板的那个冬天。|T B T
OC|原创内容（论坛标记）|/ˌoʊ ˈsiː/|original content|If you drew this yourself, tag it as OC.|如果这是你自己画的，记得标上原创。|O C
OOTL|没跟上消息；不了解前情|/ˌoʊ oʊ tiː ˈɛl/|out of the loop|I'm OOTL. Why is everyone posting pictures of ducks?|我没跟上，怎么大家都在发鸭子的照片？|O O T L
TW|可能引起不适的内容预警|/ˌtiː ˈdʌbəljuː/|trigger warning|TW: This post discusses bullying at school.|内容预警，这篇帖子谈到了校园欺凌。|T W
CW|内容提示（提前说明敏感话题）|/ˌsiː ˈdʌbəljuː/|content warning|CW: There's a brief mention of grief in this episode.|内容提示，这一集会简短谈到丧亲之痛。|C W
PFP|社交账号头像|/ˌpiː ɛf ˈpiː/|profile picture|Is that your dog in your new PFP?|你新头像里那只是你家的狗吗？|P F P
ASMR|自发性知觉经络反应；也指轻声、细响类视频|/ˌeɪ ɛs ɛm ˈɑr/|autonomous sensory meridian response|My favourite ASMR video is just someone turning pages.|我最喜欢的轻声视频，就只是一个人在翻书。|A S M R
BGM|背景音乐（视频评论里常见）|/ˌbiː dʒiː ˈɛm/|background music|Does anyone know the name of the BGM in this clip?|有人知道这段视频的背景音乐叫什么吗？|B G M
DND|勿扰模式（聊天或设备状态）|/ˌdiː ɛn ˈdiː/|do not disturb|My phone was on DND, so I missed your call.|我手机开了勿扰模式，所以没接到你的电话。|D N D
`),
  parseGroup("chat", "游戏组队", `
GLHF|祝好运，玩得开心（开局问候）|/ˌdʒiː ɛl eɪtʃ ˈɛf/|good luck, have fun|GLHF, everyone! First match of the season!|各位好运，玩得开心！这是本赛季第一场！|G L H F
LFG|找队伍；求组队（游戏招募）|/ˌɛl ɛf ˈdʒiː/|looking for group|LFG for tonight's raid. I can heal.|求组队打今晚的团本，我能当治疗。|L F G
PvP|玩家对战模式|/ˌpiː viː ˈpiː/|player versus player|Do you prefer PvP or playing against the computer?|你更喜欢和玩家对战，还是和电脑打？|P V P
PvE|玩家对抗游戏环境或电脑对手|/ˌpiː viː ˈiː/|player versus environment|Our group mostly plays PvE on weekends.|我们这队周末主要一起打副本、刷怪。|P V E
NPC|非玩家角色（由游戏控制）|/ˌɛn piː ˈsiː/|non-player character|Talk to the NPC by the bridge to start the quest.|和桥边那个非玩家角色对话就能接任务。|N P C
FPS|每秒帧数（描述画面流畅度）|/ˌɛf piː ˈɛs/|frames per second|My game drops to thirty FPS in crowded areas.|人一多，我的游戏就掉到每秒三十帧。|F P S
DPS|每秒伤害；也指输出角色|/ˌdiː piː ˈɛs/|damage per second|This upgrade doubles my DPS.|这次升级让我每秒的伤害翻了一倍。|D P S
RNG|随机数生成器；玩家常用来指随机运气|/ˌɑr ɛn ˈdʒiː/|random number generator|Bad RNG again. I got the same item three times.|运气又这么差，同一件道具连续掉了三次。|R N G
MVP|最有价值的选手；全场最佳|/ˌɛm viː ˈpiː/|most valuable player|Our goalie was the MVP of that match.|那场比赛我们守门员是全场最佳。|M V P
XP|经验值（用于升级）|/ˌɛks ˈpiː/|experience points|You get double XP if you play this weekend.|这周末玩能拿双倍经验值。|X P
HP|生命值；血量|/ˌeɪtʃ ˈpiː/|hit points|We beat the boss with just one HP left.|我们只剩一点血，却打败了关底首领。|H P
DLC|可下载的游戏扩展内容|/ˌdiː ɛl ˈsiː/|downloadable content|Does the new DLC include any extra maps?|新出的扩展包里有额外的地图吗？|D L C
`),
];

import { parseGroup } from "../../parse.js";

export default [
  parseGroup("chat", "亲友邀约", `
HBD|生日快乐（短信或留言）|/ˌeɪtʃ biː ˈdiː/|happy birthday|HBD, Jess! Are we still on for dinner?|生日快乐，杰丝！晚上还照计划一起吃饭吗？|H B D
TGIF|总算到周五了（庆祝周末将至）|/ˌtiː dʒiː aɪ ˈɛf/|thank God it's Friday|TGIF! Who's up for a movie tonight?|总算到周五啦！今晚谁想去看电影？|T G I F
RSVP|请回复是否参加（活动邀请）|/ˌɑr ɛs viː ˈpiː/|répondez s'il vous plaît (please respond)|Please RSVP by Tuesday so I can book a table.|麻烦大家最晚周二告诉我来不来，我好订位。|R S V P
BYOB|酒水自带（聚会邀请）|/ˌbiː waɪ oʊ ˈbiː/|bring your own bottle|We're taking care of the food, but it's BYOB.|吃的我们来准备，酒水大家自带。|B Y O B
LYK|告诉你一声（常接在 I'll 后面）|/ˌɛl waɪ ˈkeɪ/|let you know|I'll LYK when I hear back from the others.|其他人一回复，我就告诉你。|L Y K
TMRW|明天（短信里省去部分字母）|/təˈmɑroʊ/|tomorrow|Can we do lunch TMRW instead?|咱们能改成明天一起吃午饭吗？|tomorrow
BRT|马上到（给正在等你的人发消息）|/ˌbiː ɑr ˈtiː/|be right there|BRT! Just looking for a parking spot.|马上到！正在找车位。|B R T
TYT|慢慢来，不用急（体谅对方）|/ˌtiː waɪ ˈtiː/|take your time|TYT, we're still waiting for our table.|不用急，我们还在等位。|T Y T
TTYT|明天再聊（聊天收尾）|/ˌtiː tiː waɪ ˈtiː/|talk to you tomorrow|My phone's about to die. TTYT!|手机快没电了，明天聊！|T T Y T
IMY|想你了（发给亲近的人）|/ˌaɪ ɛm ˈwaɪ/|I miss you|IMY! When are you coming back to Toronto?|想你了！你什么时候回多伦多？|I M Y
ILYSM|太爱你了（亲友间热情地表达感情）|/ˌaɪ ɛl waɪ ɛs ˈɛm/|I love you so much|You saved me the last slice? ILYSM!|你把最后一块留给我了？太爱你了！|I L Y S M
XOXO|抱抱亲亲（亲昵的落款）|/ˌɛks oʊ ɛks ˈoʊ/|hugs and kisses|Can't wait to see you both. XOXO, Mom.|等不及见你们俩了。亲亲抱抱，妈妈。|X O X O
`),
  parseGroup("chat", "论坛发帖", `
DAE|还有人也这样吗（发帖找共鸣）|/ˌdiː eɪ ˈiː/|does anyone else|DAE check the weather three times before leaving home?|还有人出门前也要看三遍天气预报吗？|D A E
TIA|先谢谢大家（求助帖结尾）|/ˌtiː aɪ ˈeɪ/|thanks in advance|Any tips for finding a good mechanic? TIA!|找靠谱的修车师傅有什么窍门吗？先谢过大家！|T I A
YSK|你应该知道（分享实用提醒）|/ˌwaɪ ɛs ˈkeɪ/|you should know|YSK that the last bus leaves earlier on Sundays.|提醒大家，周日的末班车走得早一些。|Y S K
LPT|生活小窍门（常放在帖子标题开头）|/ˌɛl piː ˈtiː/|life pro tip|LPT for movers. Pack a separate bag for your first night.|搬家小窍门。头一晚要用的东西单独装一包。|L P T
CMV|说服我改变看法（邀请反驳）|/ˌsiː ɛm ˈviː/|change my view|Morning flights are worth getting up early for. CMV.|为了坐早班机，早起很值得。欢迎来反驳。|C M V
TBF|说句公道话（补充另一面）|/ˌtiː biː ˈɛf/|to be fair|TBF, the listing did mention the noise.|说句公道话，房源介绍里确实提过有噪声。|T B F
IME|按我的经验（限定个人看法）|/ˌaɪ ɛm ˈiː/|in my experience|IME, you get a quicker reply if you call.|按我的经验，打电话能更快得到答复。|I M E
AFAICT|据我目前判断（保留余地）|/ˌeɪ ɛf eɪ aɪ siː ˈtiː/|as far as I can tell|AFAICT, the bug only affects older phones.|就我目前观察，这个故障只影响老款手机。|A F A I C T
FTR|澄清一下（纠正误会）|/ˌɛf tiː ˈɑr/|for the record|FTR, I never said the tickets were free.|澄清一下，我可没说过门票免费。|F T R
OOP|最初发帖的人（转帖讨论中）|/ˌoʊ oʊ ˈpiː/|original original poster|Did the OOP ever post an update about the lost dog?|最初发帖找狗的那个人后来有发新消息吗？|O O P
IYKWIM|你懂我意思吧（含蓄暗示）|/ˌaɪ waɪ keɪ dʌbəljuː aɪ ˈɛm/|if you know what I mean|That apartment is cozy, IYKWIM.|那公寓可真够“温馨”的，懂我意思吧。|I Y K W I M
FTW|最棒了（放在力挺的事物后面）|/ˌɛf tiː ˈdʌbəljuː/|for the win|No more cold hands on the lift. Heated gloves FTW!|坐缆车手再也不冻了。加热手套太赞了！|F T W
`),
  parseGroup("chat", "二手交易", `
ISO|求购；在找（社区群发帖）|/ˌaɪ ɛs ˈoʊ/|in search of|ISO a small desk that fits under a window.|想找一张能放在窗户下面的小书桌。|I S O
WTB|想买（交易帖标题）|/ˌdʌbəljuː tiː ˈbiː/|want to buy|WTB a used board bag with wheels.|求购一个带轮子的二手雪板包。|W T B
WTS|要出售（交易帖标题）|/ˌdʌbəljuː tiː ˈɛs/|want to sell|WTS two tickets for Friday's show.|转让两张周五的演出票。|W T S
WTT|想换物（用手头的东西交换）|/ˌdʌbəljuː tiː ˈtiː/|want to trade|WTT my blue jacket for the same one in black.|想用我的蓝色外套换一件同款黑色的。|W T T
OBO|或接受最合适的出价（价格可谈）|/ˌoʊ biː ˈoʊ/|or best offer|I'm asking eighty dollars OBO for the pair.|这双我开价八十加元，也可以看出价再谈。|O B O
NWT|全新带吊牌（服饰成色）|/ˌɛn dʌbəljuː ˈtiː/|new with tags|The jacket is NWT and still in the bag.|这件外套全新带吊牌，还装在袋子里。|N W T
NWOT|全新无吊牌（二手平台描述）|/ˌɛn dʌbəljuː oʊ ˈtiː/|new without tags|I listed it as NWOT because I took the tags off.|我把吊牌剪了，所以发布时标的是全新无吊牌。|N W O T
EUC|用过但成色很好（卖家描述）|/ˌiː juː ˈsiː/|excellent used condition|Both pairs of boots are in EUC.|两双靴子都穿过，但成色很好。|E U C
BNIB|全新带原盒（商品状态）|/ˌbiː ɛn aɪ ˈbiː/|brand new in box|These headphones are BNIB. They were a duplicate gift.|这副耳机全新带原盒，是别人送重了。|B N I B
MSRP|厂家建议零售价（比价参考）|/ˌɛm ɛs ɑr ˈpiː/|manufacturer's suggested retail price|Why is a used bike listed above MSRP?|怎么这辆二手自行车的标价比厂家建议零售价还高？|M S R P
FCFS|先到先得（通常不预留）|/ˌɛf siː ɛf ˈɛs/|first come, first served|Free moving boxes on the porch. FCFS!|门廊上有免费的搬家纸箱，先到先得！|F C F S
PM|私信（论坛或交易群）|/ˌpiː ˈɛm/|private message|Send me a PM to arrange a pickup time.|给我发条私信，约一下取货时间。|P M
`),
  parseGroup("chat", "影音与追剧", `
OST|原声带（影视或游戏配乐合集）|/ˌoʊ ɛs ˈtiː/|original soundtrack|I've had the OST on repeat since the finale.|大结局之后，我一直在循环播放原声带。|O S T
MV|音乐视频（歌迷讨论）|/ˌɛm ˈviː/|music video|Did you spot the cameo in her new MV?|她新歌的音乐视频里有个人客串，你发现了吗？|M V
AMV|动画混剪配乐视频（粉丝创作）|/ˌeɪ ɛm ˈviː/|anime music video|That AMV got me into the whole series.|看了那个动画配乐混剪，我就迷上了整部系列。|A M V
VOD|点播视频（直播平台上常指回放）|/vɑd/|video on demand|I missed the stream. Is the VOD up yet?|我没赶上直播，回放上传了吗？|vod
VFX|视觉特效（影视幕后讨论）|/ˌviː ɛf ˈɛks/|visual effects|The VFX team turned a parking lot into a whole city.|特效团队把一片停车场变成了一整座城市。|V F X
CGI|电脑生成影像（谈画面效果）|/ˌsiː dʒiː ˈaɪ/|computer-generated imagery|Was that bear real or was it CGI?|那只熊是真的，还是电脑做出来的？|C G I
SFX|音效（这里指声音效果）|/ˌɛs ɛf ˈɛks/|sound effects|I turned the SFX down so I could hear the dialogue.|我把音效调低了，这样就能听清对白。|S F X
VA|配音演员（动画或游戏讨论）|/ˌviː ˈeɪ/|voice actor|Does the fox have the same VA as the king?|狐狸和国王是同一个人配的音吗？|V A
MC|主角（动漫或小说讨论）|/ˌɛm ˈsiː/|main character|The MC barely speaks in the first episode.|主角第一集几乎没说话。|M C
AU|架空设定（同人创作）|/ˌeɪ ˈjuː/|alternate universe|In this AU, the two rivals run a bakery together.|在这个架空设定里，两个死对头一起开了家面包店。|A U
OOC|不符合角色设定（粉丝评价）|/ˌoʊ oʊ ˈsiː/|out of character|That speech felt a little OOC for her.|她说的那番话感觉有点不像她平时的作风。|O O C
OTP|最喜欢的一对角色（粉丝用语）|/ˌoʊ tiː ˈpiː/|one true pairing|Those two have been my OTP since season one.|从第一季起，我最喜欢的就是这一对。|O T P
`),
];

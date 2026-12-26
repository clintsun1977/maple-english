import { parseGroup } from "../../parse.js";

// 聊天、社交平台和论坛缩写。英文释义栏保留全称，末列用于朗读。
export default parseGroup("chat", "常用缩写", `
LOL|哈哈；笑死（也用于缓和语气）|/ˌɛl oʊ ˈɛl/|laughing out loud|LOL, I just waved at my own reflection.|哈哈，我刚才冲着自己的倒影挥手了。|L O L
LMAO|笑死我了（较粗俗）|/ˌɛl ɛm eɪ ˈoʊ/|laughing my ass off|LMAO, the cat turned off your camera again.|笑死我了，猫又把你摄像头关了。|L M A O
OMG|天哪；我的天|/ˌoʊ ɛm ˈdʒiː/|oh my God|OMG, you passed on your first try!|天哪，你第一次就考过了！|O M G
BTW|顺便说一下|/ˌbiː tiː ˈdʌbəljuː/|by the way|BTW, are we still meeting at eight?|对了，我们还是八点见吗？|B T W
TBH|说实话|/ˌtiː biː ˈeɪtʃ/|to be honest|TBH, I'd rather stay home tonight.|说实话，我今晚更想待在家。|T B H
NGL|不瞒你说；说真的|/ˌɛn dʒiː ˈɛl/|not gonna lie|NGL, that first run scared me.|不瞒你说，第一趟把我吓到了。|N G L
IDK|我不知道|/ˌaɪ diː ˈkeɪ/|I don't know|IDK if the lifts are open yet.|我不知道缆车开了没。|I D K
IKR|就是啊！我也这么觉得|/ˌaɪ keɪ ˈɑr/|I know, right?|IKR? That class went by so fast.|就是啊！那节课过得太快了。|I K R
IMO|我觉得；依我看|/ˌaɪ ɛm ˈoʊ/|in my opinion|IMO, the smaller hill is better for beginners.|我觉得小一点的雪坡更适合初学者。|I M O
IMHO|依我拙见（有时带反讽）|/ˌaɪ ɛm eɪtʃ ˈoʊ/|in my humble opinion|IMHO, the original was funnier.|依我拙见，原版更好笑。|I M H O
BRB|马上回来|/ˌbiː ɑr ˈbiː/|be right back|BRB, someone's at the door.|马上回来，有人敲门。|B R B
AFK|暂时离开键盘；人不在|/ˌeɪ ɛf ˈkeɪ/|away from keyboard|I'll be AFK for ten minutes.|我要离开电脑十分钟。|A F K
TTYL|回头聊|/ˌtiː tiː waɪ ˈɛl/|talk to you later|My bus is here. TTYL!|公交车到了，回头聊！|T T Y L
GTG|我得走了|/ˌdʒiː tiː ˈdʒiː/|got to go|GTG, my lesson starts in five minutes.|得走了，我的课还有五分钟就开始了。|G T G
OMW|在路上了|/ˌoʊ ɛm ˈdʌbəljuː/|on my way|OMW, save me a seat!|我在路上了，帮我留个座！|O M W
LMK|告诉我一声|/ˌɛl ɛm ˈkeɪ/|let me know|LMK when you get home.|到家了跟我说一声。|L M K
HMU|联系我；找我|/ˌeɪtʃ ɛm ˈjuː/|hit me up|HMU if you need a ride to the hill.|要搭车去雪场的话找我。|H M U
NVM|算了；不用了|/ˌɛn viː ˈɛm/|never mind|NVM, I found the link.|不用了，我找到链接了。|N V M
NP|没问题；不客气|/ˌɛn ˈpiː/|no problem|NP, happy to help!|不客气，能帮上忙我很高兴！|N P
TY|谢谢|/ˌtiː ˈwaɪ/|thank you|TY for sending the notes!|谢谢你把笔记发过来！|T Y
RN|现在；此刻|/ˌɑr ˈɛn/|right now|Can't talk RN. I'm in class.|现在没法聊，我在上课。|R N
FR|真的；确实|/ˌɛf ˈɑr/|for real|That was the longest line ever, FR.|那队排得也太长了，真的。|F R
SMH|摇头；真无语（表示失望或不赞同）|/ˌɛs ɛm ˈeɪtʃ/|shaking my head|Another fee just to print a ticket? SMH.|打张票还要另收费？真无语。|S M H
IYKYK|懂的都懂|/ˌaɪ waɪ keɪ waɪ ˈkeɪ/|if you know, you know|That little bakery behind the station. IYKYK.|车站背后那家小面包店，懂的都懂。|I Y K Y K
IRL|现实生活中；线下|/ˌaɪ ɑr ˈɛl/|in real life|We've chatted for years but never met IRL.|我们聊了好几年，却没在线下见过面。|I R L
DM|私信；发私信|/ˌdiː ˈɛm/|direct message|Send me a DM with the details.|把详情私信发给我。|D M
OP|楼主；原帖作者|/ˌoʊ ˈpiː/|original poster|Did the OP ever post an update?|楼主后来发过后续吗？|O P
POV|视角（短视频里常用来代入情境）|/ˌpiː oʊ ˈviː/|point of view|POV: It's your first day on a snowboard.|代入一下，这是你第一天滑单板。|P O V
FYP|个性化推荐页|/ˌɛf waɪ ˈpiː/|For You Page|My FYP is full of snowboard clips.|我的推荐页全是单板滑雪视频。|F Y P
TL;DR|太长没看；长文摘要|/ˌtiː ɛl diː ˈɑr/|too long, didn't read|TL;DR: The trip is still on, but we're leaving later.|简而言之，行程照旧，但我们晚点出发。|T L D R
AFAIK|据我所知|/ˌeɪ ɛf eɪ aɪ ˈkeɪ/|as far as I know|AFAIK, there's no fee to join.|据我所知，加入不用交费。|A F A I K
IIRC|如果我没记错的话|/ˌaɪ aɪ ɑr ˈsiː/|if I remember correctly|IIRC, you can rent a helmet there.|如果我没记错，那里可以租头盔。|I I R C
TIL|今天才知道（常用于分享新知识）|/ˌtiː aɪ ˈɛl/|today I learned|TIL that tomatoes are fruits.|今天才知道番茄是水果。|T I L
AMA|有问必答；随便问我|/ˌeɪ ɛm ˈeɪ/|ask me anything|I'm a snowboard instructor. AMA!|我是单板滑雪教练，随便问！|A M A
ELI5|请用大白话解释|/ˌiː ɛl aɪ ˈfaɪv/|explain like I'm five|ELI5: Why does my board slide sideways?|求通俗解释，为什么我的雪板会往侧面滑？|E L I five
FOMO|怕错过好事的焦虑感|/ˈfoʊmoʊ/|fear of missing out|Seeing everyone's ski photos gave me FOMO.|看到大家的滑雪照，我也好怕错过。|Fomo
GOAT|史上最强；历史最佳|/ɡoʊt/|greatest of all time|She's the GOAT of this sport.|她是这个项目有史以来最强的选手。|goat
GG|打得好（游戏结束时常用）|/ˌdʒiː ˈdʒiː/|good game|GG, that was close!|打得好，就差那么一点！|G G
NSFW|不宜在工作场合打开（内容警告）|/ˌɛn ɛs ɛf ˈdʌbəljuː/|not safe for work|The video was marked NSFW, so I didn't open it at the office.|视频标着不宜在工作场合观看，我就没在办公室点开。|N S F W
ICYMI|怕你错过了（转发提醒）|/ˌaɪ siː waɪ ɛm ˈaɪ/|in case you missed it|ICYMI, registration opens on Monday.|怕你错过，提醒一下，周一开始报名。|I C Y M I
`);

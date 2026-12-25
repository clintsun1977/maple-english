import { parseWords } from "../parse.js";

// 核心词补充：家庭关系、性格情绪、外貌衣着、身体
export default parseWords("core", `
husband|丈夫|My husband works nights.
wife|妻子|My wife is a nurse.
spouse|配偶|Bring your spouse to the party.
partner|伴侣|My partner and I moved here in 2019.
fiancé|未婚夫|Her fiancé is from Halifax.
ex-wife|前妻|He still talks to his ex-wife.
in-laws|姻亲|My in-laws are visiting next week.
mother-in-law|岳母；婆婆|My mother-in-law lives with us.
father-in-law|岳父；公公|My father-in-law is a retired teacher.
sibling|兄弟姐妹|Do you have any siblings?
nephew|侄子；外甥|My nephew is starting university.
niece|侄女；外甥女|My niece lives in Vancouver.
cousin|堂表兄弟姐妹|My cousin works at a bank.
grandchild|孙辈|They have five grandchildren.
grandparent|祖父母|Her grandparents still live in China.
stepfather|继父|My stepfather raised me.
only child|独生子女|I'm an only child.
twins|双胞胎|The twins are in grade two.
toddler|学步儿童|Toddlers need a lot of attention.
teen|青少年|The library has programs for teens.
relatives|亲戚|All our relatives are back home.
extended family|大家庭|My extended family is huge.
single parent|单亲|She's a single parent of two.
raise kids|养孩子|It's expensive to raise kids here.
babysitter|保姆（临时看孩子）|We need a babysitter for Saturday.
nanny|保姆|They hired a nanny.
family reunion|家庭团聚|We have a family reunion every summer.
get married|结婚|They got married in June.
engaged|订婚的|We just got engaged!
wedding anniversary|结婚纪念日|It's our tenth wedding anniversary.
divorced|离婚的|My parents are divorced.
widow|寡妇|She's been a widow for five years.
friendship|友谊|Our friendship started at work.
acquaintance|熟人|He's just an acquaintance.
best friend|最好的朋友|She's my best friend.
classmate|同学|My classmate helped me with homework.
date|约会|They went on a date.
boyfriend|男朋友|Her boyfriend is Canadian.
girlfriend|女朋友|His girlfriend is a doctor.
personality trait|性格特点|Patience is a good personality trait.
outgoing|外向的|She's very outgoing.
introverted|内向的|I'm a bit introverted.
easygoing|随和的|My boss is easygoing.
reserved|矜持的|He's quiet and reserved.
talkative|健谈的|My son is very talkative.
cheerful|开朗的|She's always cheerful.
optimistic|乐观的|I'm optimistic about the future.
pessimistic|悲观的|Don't be so pessimistic.
confident|自信的|He's confident in interviews.
insecure|没有安全感的|She feels insecure about her accent.
stubborn|固执的|My dad is very stubborn.
hard-working|勤奋的|Immigrants are often hard-working.
reliable|可靠的|He's a reliable employee.
responsible|负责任的|She's responsible and organized.
organized|有条理的|I need to be more organized.
disorganized|杂乱无章的|My desk is so disorganized.
punctual|守时的|Please be punctual.
patient|有耐心的|Teachers need to be patient.
impatient|不耐烦的|Don't be impatient.
kind-hearted|善良的|She's a kind-hearted woman.
selfish|自私的|That was a selfish thing to do.
generous|慷慨的|My neighbours are very generous.
mean|刻薄的|Don't be mean to your sister.
honest|诚实的|I'll be honest with you.
sincere|真诚的|He seems sincere.
modest|谦虚的|She's very modest about her success.
arrogant|傲慢的|He's a bit arrogant.
polite|有礼貌的|Kids should be polite.
rude|粗鲁的|The clerk was rude to me.
considerate|体贴的|Be considerate of your neighbours.
thoughtful|体贴的|What a thoughtful gift.
sensitive|敏感的|She's very sensitive.
mature|成熟的|He's mature for his age.
childish|幼稚的|Stop being childish.
curious|好奇的|Babies are curious about everything.
creative|有创造力的|My daughter is very creative.
funny|有趣的|He's really funny.
serious|严肃的|Why are you so serious?
strict|严格的|Her parents are very strict.
lazy|懒的|I feel lazy today.
clumsy|笨手笨脚的|I'm so clumsy, I dropped my phone again.
brave|勇敢的|That was very brave of you.
cautious|谨慎的|Be cautious on the roads.
happy|快乐的|I'm happy to help.
glad|高兴的|I'm glad you're here.
excited|兴奋的|I'm excited about the trip.
thrilled|激动的|We're thrilled with the news.
proud|自豪的|I'm proud of my kids.
relieved|松了一口气的|I'm relieved the test is over.
grateful|感激的|We're grateful for your help.
calm|平静的|Try to stay calm.
nervous|紧张的|I get nervous when I speak English.
worried|担心的|I'm worried about the roads.
scared|害怕的|My son is scared of the dark.
upset|难过的|Don't be upset.
sad|难过的|I feel sad today.
angry|生气的|He's angry about the delay.
annoyed|恼火的|I'm annoyed with the noise.
frustrated|沮丧的|I'm frustrated with my English.
disappointed|失望的|I was disappointed with the service.
jealous|嫉妒的|Don't be jealous.
lonely|孤独的|It's easy to feel lonely in winter.
bored|无聊的|I'm bored at home.
confused|困惑的|I'm confused by the instructions.
embarrassed|尴尬的|I felt embarrassed.
ashamed|羞愧的|There's nothing to be ashamed of.
shocked|震惊的|We were shocked by the news.
surprised|惊讶的|I was surprised by the price.
amazed|惊讶的|I'm amazed at how fast kids learn.
overwhelmed|不知所措的|I feel overwhelmed.
stressed|有压力的|I'm stressed about money.
tired|累的|You look tired.
sleepy|困的|I'm sleepy after lunch.
hopeful|充满希望的|We're hopeful about the future.
hopeless|无望的|Don't feel hopeless.
mood swing|情绪波动|Teenagers have mood swings.
appearance|外貌|Don't judge people by appearance.
tall|高的|My son is really tall.
short|矮的；短的|She's short with long hair.
slim|苗条的|She's slim and tall.
overweight|超重的|The doctor said I'm overweight.
muscular|肌肉发达的|He's very muscular.
bald|秃头的|My dad went bald early.
curly|卷曲的|She has curly hair.
straight hair|直发|She has long straight hair.
beard|胡须|He grew a beard for winter.
moustache|小胡子|He has a moustache.
wrinkle|皱纹|I'm getting wrinkles.
good-looking|好看的|He's a good-looking guy.
middle-aged|中年的|He's a middle-aged man.
in his thirties|三十多岁|The suspect is in his thirties.
clothes|衣服|I need new clothes.
outfit|一套服装|I like your outfit.
jacket|夹克|Take a jacket, it's chilly.
winter coat|冬季外套|You need a warm winter coat here.
parka|派克大衣|A good parka is expensive.
down jacket|羽绒服|My down jacket is very warm.
raincoat|雨衣|Bring a raincoat.
sweater|毛衣|I'm wearing two sweaters.
hoodie|连帽衫|He always wears a hoodie.
T-shirt|T恤|A T-shirt is fine in summer.
shirt|衬衫|Iron your shirt.
blouse|女式衬衫|She wore a white blouse.
pants|裤子|These pants are too long.
jeans|牛仔裤|Can I wear jeans to work?
shorts|短裤|It's warm enough for shorts.
skirt|裙子|She wore a long skirt.
dress|连衣裙|What a beautiful dress.
suit|西装|He wore a suit to the interview.
tie|领带|Do I need to wear a tie?
uniform|制服|Nurses wear a uniform.
underwear|内衣|Pack enough underwear.
socks|袜子|Wool socks keep your feet warm.
pyjamas|睡衣|The kids are in their pyjamas.
shoes|鞋子|Take off your shoes.
boots|靴子|You need waterproof boots.
winter boots|雪地靴|Buy good winter boots.
sneakers|运动鞋|Wear sneakers to the gym.
running shoes|跑鞋|My running shoes are worn out.
sandals|凉鞋|Sandals are for summer.
slippers|拖鞋|Wear slippers in the house.
mittens|连指手套|Mittens are warmer than gloves.
gloves|手套|Don't forget your gloves.
scarf|围巾|Wear a scarf, it's windy.
hat|帽子|Put on a hat.
cap|鸭舌帽|He wears a baseball cap.
sunglasses|太阳镜|Bring your sunglasses.
umbrella|雨伞|Take an umbrella.
backpack|背包|My backpack is heavy.
purse|手提包|I left my purse in the car.
wallet|钱包|I lost my wallet.
belt|腰带|I need a new belt.
watch|手表|What time is it on your watch?
necklace|项链|She wears a gold necklace.
earrings|耳环|Nice earrings!
waterproof|防水的|Is this jacket waterproof?
layers|多层（衣服）|Dress in layers.
zipper|拉链|My zipper is stuck.
button|纽扣；按钮|A button fell off my coat.
pocket|口袋|Put your phone in your pocket.
sleeve|袖子|Roll up your sleeves.
collar|衣领|The collar is too tight.
head|头|My head hurts.
face|脸|Wash your face.
forehead|额头|He has a cut on his forehead.
eyebrow|眉毛|She raised her eyebrows.
eyelid|眼皮|My eyelid is twitching.
cheek|脸颊|The baby has red cheeks.
chin|下巴|He has a cut on his chin.
jaw|下颌|My jaw hurts.
lip|嘴唇|My lips are dry.
tongue|舌头|Stick out your tongue.
tooth|牙齿|I broke a tooth.
gums|牙龈|My gums are bleeding.
neck|脖子|My neck is sore.
throat|喉咙|My throat hurts.
shoulder|肩膀|I hurt my shoulder.
chest|胸部|I have chest pain.
back|背|My back hurts.
lower back|腰部|I have lower back pain.
waist|腰|What's your waist size?
hip|臀部；髋|She broke her hip.
arm|手臂|I broke my arm.
elbow|肘|I hit my elbow.
wrist|手腕|I sprained my wrist.
palm|手掌|Show me your palm.
thumb|拇指|I cut my thumb.
finger|手指|My fingers are cold.
fingernail|指甲|My fingernail broke.
leg|腿|My legs are tired.
thigh|大腿|I pulled a muscle in my thigh.
knee|膝盖|My knee hurts when I walk.
ankle|脚踝|I twisted my ankle.
heel|脚后跟|I have a blister on my heel.
toe|脚趾|I stubbed my toe.
skin|皮肤|My skin is dry in winter.
bone|骨头|He broke a bone in his foot.
lung|肺|Smoking damages your lungs.
liver|肝|Alcohol damages your liver.
kidney|肾|She has a kidney infection.
brain|大脑|The brain needs sleep.
nerve|神经|It's a pinched nerve.
joint|关节|My joints ache in the cold.
blister|水泡|New shoes give me blisters.
`);

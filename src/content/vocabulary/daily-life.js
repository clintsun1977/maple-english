import { parseCards } from "../parse.js";

// 扩充：生活（看病、学校、孩子、家务、居家用品）
export default parseCards("life", `
physical exam|体检|/ˈfɪzɪkəl ɪɡˈzæm/|a check of your body by a doctor|I booked my yearly physical exam.|我预约了年度体检。
cleaning|洗牙；清洁|/ˈklinɪŋ/|a dental visit to clean your teeth|I have a dental cleaning every six months.|我每半年洗一次牙。
root canal|根管治疗|/rut kəˈnæl/|dental treatment to remove infected tissue inside a tooth|I needed a root canal on my back tooth.|我后牙需要做根管治疗。
braces|牙套|/ˈbreɪsɪz/|metal wires on teeth to straighten them|My daughter got braces last month.|我女儿上个月戴了牙套。
cough drops|润喉糖|/kɔf drɑps/|sweets that soothe a cough|Take some cough drops for your throat.|吃点润喉糖缓解一下喉咙。
chills|发冷|/tʃɪlz/|feeling cold and shaking, often with a fever|I have a fever and chills.|我发烧还打寒战。
vomiting|呕吐|/ˈvɑmɪtɪŋ/|bringing food up from the stomach|He's been vomiting since last night.|他从昨晚开始一直呕吐。
heartburn|胃灼热；烧心|/ˈhɑrtˌbɜrn/|a burning feeling in your chest after eating|Spicy food gives me heartburn.|吃辣的会让我烧心。
acetaminophen|对乙酰氨基酚（退烧止痛药）|/əˌsitəˈmɪnəfən/|a common pain and fever medicine|Give her acetaminophen for the fever.|给她吃点退烧药。
permission slip|家长同意书|/pərˈmɪʃən slɪp/|a form parents sign to let a child join an activity|Don't forget to sign the permission slip for the field trip.|别忘了签春游的同意书。
extracurricular|课外的|/ˌɛkstrəkəˈrɪkjələr/|activities outside regular classes|He does a lot of extracurricular activities.|他参加很多课外活动。
stroller|婴儿推车|/ˈstroʊlər/|a small chair on wheels for pushing a baby|The stroller fits in the trunk.|婴儿车放得进后备箱。
diaper|尿布|/ˈdaɪpər/|cloth or paper worn by babies to catch waste|Can you change the baby's diaper?|你能给宝宝换个尿布吗？
playground|游乐场|/ˈpleɪˌɡraʊnd/|an outdoor area with swings and slides|The kids are at the playground.|孩子们在游乐场。
splash pad|戏水池|/splæʃ pæd/|a park area with water sprays for kids|We cool off at the splash pad in summer.|夏天我们去戏水池消暑。
swimming lessons|游泳课|/ˈswɪmɪŋ ˈlɛsənz/|classes to learn how to swim|Registration for swimming lessons opens Monday.|游泳课周一开始报名。
hockey practice|冰球训练|/ˈhɑki ˈpræktɪs/|a training session for hockey|Hockey practice starts at 6 a.m.|冰球训练早上六点开始。
snowsuit|连体雪服|/ˈsnoʊˌsut/|a warm one-piece suit for children in winter|Put on your snowsuit before you go outside.|出去前穿上雪服。
snow boots|雪地靴|/snoʊ buts/|warm waterproof boots for snow|My snow boots are good to -40.|我的雪地靴能抵御零下四十度。
long johns|保暖秋裤|/lɔŋ dʒɑnz/|warm underwear for your legs|Wear long johns under your jeans today.|今天在牛仔裤里穿上秋裤。
snow brush|除雪刷|/snoʊ brʌʃ/|a brush to clear snow off a car|Keep a snow brush in your car.|车里放一把除雪刷。
ice scraper|刮冰器|/aɪs ˈskreɪpər/|a tool to scrape ice off car windows|I need an ice scraper for the windshield.|我需要一个刮挡风玻璃上冰的工具。
snowplow|铲雪车|/ˈsnoʊˌplaʊ/|a vehicle that pushes snow off roads|The snowplow blocked our driveway again.|铲雪车又把我们的车道堵上了。
salt truck|撒盐车|/sɔlt trʌk/|a truck that spreads salt on icy roads|Salt trucks were out all night.|撒盐车整晚都在作业。
fuse box|保险丝盒|/fjuz bɑks/|a box with switches that control a home's electricity|Check the fuse box if the lights go out.|灯灭了就检查一下保险丝盒。
handyman|杂工；修理工|/ˈhændiˌmæn/|a person who does small repairs|We hired a handyman to fix the door.|我们请了个修理工来修门。
leaky faucet|漏水的水龙头|/ˈliki ˈfɔsɪt/|a tap that drips water|The leaky faucet kept me up all night.|漏水的水龙头吵得我一夜没睡。
clogged drain|堵塞的下水道|/klɑɡd dreɪn/|a drain that water can't go through|We have a clogged drain in the bathroom.|我们浴室的下水道堵了。
plunger|马桶搋子|/ˈplʌndʒər/|a rubber tool to unblock toilets and drains|Do you have a plunger?|你有马桶搋子吗？
laundry detergent|洗衣液|/ˈlɔndri dɪˈtɜrdʒənt/|soap for washing clothes|We're out of laundry detergent.|洗衣液用完了。
fabric softener|衣物柔顺剂|/ˈfæbrɪk ˈsɔfənər/|liquid that makes clothes soft|Add fabric softener to the rinse.|漂洗时加柔顺剂。
dryer sheet|烘干机香片|/ˈdraɪər ʃit/|a sheet put in the dryer to soften clothes|A dryer sheet stops static.|烘干机香片能防静电。
laundromat|自助洗衣店|/ˈlɔndrəˌmæt/|a shop with coin-operated washing machines|Our building has no laundry, so I go to the laundromat.|我们楼里没有洗衣房，我去自助洗衣店。
recycling bin|回收桶|/riˈsaɪklɪŋ bɪn/|a container for things that can be recycled|Put the cans in the recycling bin.|把罐子放进回收桶。
blue box|蓝色回收箱|/blu bɑks/|the blue recycling container used in Ontario|Rinse the bottles before putting them in the blue box.|瓶子冲洗后再放进蓝色回收箱。
snow removal|除雪|/snoʊ rɪˈmuvəl/|clearing snow, often a paid service|Snow removal is included in the condo fees.|物业费里包含除雪服务。
utility bill|水电煤账单|/juˈtɪləti bɪl/|a bill for water, electricity or gas|Our utility bill doubled in January.|一月份我们的水电费翻倍了。
internet plan|网络套餐|/ˈɪntərˌnɛt plæn/|a monthly package for home internet|I switched to a cheaper internet plan.|我换了个更便宜的网络套餐。
cell plan|手机套餐|/sɛl plæn/|a monthly package for your mobile phone|My cell plan includes 50 GB of data.|我的手机套餐包含50G流量。
roaming|漫游|/ˈroʊmɪŋ/|using your phone in another country|Turn off roaming before your trip.|出行前关掉漫游。
prepaid|预付的|/ˌpriˈpeɪd/|paid for in advance|I bought a prepaid SIM card.|我买了一张预付费电话卡。
landline|座机|/ˈlændˌlaɪn/|a home phone connected by wire|Few young people have a landline now.|现在很少有年轻人装座机了。
group chat|群聊|/ɡrup tʃæt/|a messaging conversation with several people|I'll send the address in the group chat.|我会把地址发到群里。
two-factor authentication|双重验证|/ˌtuˈfæktər ɔˌθɛntɪˈkeɪʃən/|logging in with a password plus a code|Turn on two-factor authentication for your bank account.|给你的银行账户开启双重验证。
login|登录（名）|/ˈlɔɡˌɪn/|the details used to enter an account|I forgot my login for the CRA website.|我忘了税务局网站的登录信息。
account number|账号|/əˈkaʊnt ˈnʌmbər/|the number that identifies your bank account|You need your account number to set up direct deposit.|设置工资直存需要你的账号。
transit number|银行分行号|/ˈtrænzɪt ˈnʌmbər/|the five-digit number identifying a bank branch|The transit number is on your void cheque.|分行号印在作废支票上。
cash back|返现；提取现金|/kæʃ bæk/|getting cash with a purchase, or money returned on a card|Would you like cash back?|您需要顺便取现金吗？
clearance|清仓|/ˈklɪrəns/|a sale to get rid of old stock|Winter coats are on clearance.|冬季外套在清仓。
Black Friday|黑色星期五|/blæk ˈfraɪdeɪ/|a big shopping day with sales in late November|I bought a TV on Black Friday.|我在黑色星期五买了台电视。
loyalty card|会员卡|/ˈlɔɪəlti kɑrd/|a card that gives rewards for shopping at a store|Do you have a loyalty card with us?|您有我们的会员卡吗？
points|积分|/pɔɪnts/|rewards collected from shopping|I paid for groceries with my points.|我用积分付了买菜的钱。
warehouse store|仓储式超市|/ˈwɛrˌhaʊs stɔr/|a large store selling items in bulk|We buy toilet paper at the warehouse store.|我们在仓储超市买卫生纸。
frozen food|冷冻食品|/ˈfroʊzən fud/|food kept frozen|Frozen food is in aisle 9.|冷冻食品在第9通道。
canned goods|罐头食品|/kænd ɡʊdz/|food sold in metal cans|The food bank needs canned goods.|食物银行需要罐头食品。
bagger|装袋员|/ˈbæɡər/|a store worker who puts groceries in bags|The bagger put the eggs on top.|装袋员把鸡蛋放在最上面。
shopping cart|购物车|/ˈʃɑpɪŋ kɑrt/|a large wheeled basket used in stores|You need a quarter to get a shopping cart.|推购物车需要一个25分硬币。
waitlist|候补名单|/ˈweɪtˌlɪst/|a list of people waiting for something|The restaurant put us on the waitlist.|餐厅把我们列入了等位名单。
entrée|主菜|/ˈɑntreɪ/|the main dish of a meal in North America|All entrées come with salad or fries.|所有主菜都配沙拉或薯条。
side dish|配菜|/saɪd dɪʃ/|a small dish served with the main course|Mashed potatoes are a popular side dish.|土豆泥是很受欢迎的配菜。
coffee shop|咖啡店|/ˈkɔfi ʃɑp/|a small café selling coffee and snacks|Let's meet at the coffee shop on the corner.|我们在街角的咖啡店见吧。
ketchup chips|番茄酱味薯片|/ˈkɛtʃəp tʃɪps/|potato chips with ketchup flavour, popular in Canada|Ketchup chips are a Canadian favourite.|番茄酱味薯片是加拿大人的最爱。
smoothie|奶昔；冰沙|/ˈsmuði/|a thick drink made of blended fruit|I had a banana smoothie for breakfast.|我早餐喝了一杯香蕉奶昔。
iced coffee|冰咖啡|/aɪst ˈkɔfi/|cold coffee with ice|A large iced coffee, please.|请来一杯大杯冰咖啡。
oat milk|燕麦奶|/oʊt mɪlk/|a milk substitute made from oats|Can I get that with oat milk?|能换成燕麦奶吗？
bus pass|公交月票|/bʌs pæs/|a card for unlimited bus rides for a period|A monthly bus pass costs $156.|公交月票156元。
LRT|轻轨|/ˌɛl ɑr ˈti/|light rail transit, a type of city train|The new LRT line runs along Eglinton.|新轻轨线沿着埃格林顿大道运行。
construction zone|施工区|/kənˈstrʌkʃən zoʊn/|a road area where work is being done|Fines double in construction zones.|施工区罚款加倍。
speed bump|减速带|/spid bʌmp/|a raised strip on a road to slow cars|Slow down for the speed bump.|过减速带要减速。
cyclist|骑自行车的人|/ˈsaɪklɪst/|a person riding a bike|Watch for cyclists when you open your door.|开车门时注意骑车的人。
insurance premium|保险费|/ɪnˈʃʊrəns ˈprimiəm/|the regular amount you pay for insurance|My car insurance premium went up again.|我的车险保费又涨了。
car payment|车贷还款|/kɑr ˈpeɪmənt/|the monthly payment on a car loan or lease|My car payment is $450 a month.|我每月车贷还款450元。
car wash|洗车|/kɑr wɑʃ/|a place to clean your car|Take the car to the car wash to remove the salt.|把车开去洗车，把盐洗掉。
spare tire|备胎|/spɛr ˈtaɪər/|an extra tire kept in a car|The spare tire is under the trunk floor.|备胎在后备箱底板下面。
license plate|车牌|/ˈlaɪsəns pleɪt/|the metal sign with a car's number|Did you get the license plate number?|你记下车牌号了吗？
odometer|里程表|/oʊˈdɑmɪtər/|the meter showing how far a car has gone|The odometer shows 120,000 km.|里程表显示12万公里。
dashboard|仪表板|/ˈdæʃˌbɔrd/|the panel in front of the driver|A warning light came on on the dashboard.|仪表盘上亮起了警告灯。
wipers|雨刷|/ˈwaɪpərz/|blades that clear rain from the windshield|Replace your wipers before winter.|入冬前换雨刷。
rearview mirror|后视镜|/ˈrɪrˌvju ˈmɪrər/|the mirror inside a car to see behind|Check your rearview mirror before braking.|刹车前看一下后视镜。
blind spot|盲区|/blaɪnd spɑt/|an area a driver can't see|Always check your blind spot before changing lanes.|变道前一定要检查盲区。
apartment hunting|找房子|/əˈpɑrtmənt ˈhʌntɪŋ/|looking for an apartment to rent|Apartment hunting in Toronto is stressful.|在多伦多找房子很有压力。
rental listing|租房广告|/ˈrɛntəl ˈlɪstɪŋ/|an online ad for a place to rent|Be careful of fake rental listings.|当心虚假租房广告。
lease agreement|租约|/lis əˈɡrimənt/|a contract to rent a home|Read the lease agreement carefully before signing.|签字前仔细阅读租约。
security deposit|押金|/sɪˈkjʊrəti dɪˈpɑzɪt/|money held by a landlord in case of damage|In Ontario, landlords can't ask for a security deposit beyond last month's rent.|在安大略省，房东除了末月租金外不能收押金。
first and last month|首末月租金|/fɜrst ənd læst mʌnθ/|paying the first and last month's rent upfront|The landlord wants first and last month.|房东要求先付首月和末月租金。
utilities included|包水电|/juˈtɪlətiz ɪnˈkludɪd/|rent that covers water, heat and electricity|It's $1,800 a month, utilities included.|每月1800元，包水电。
laundry in suite|室内洗衣机|/ˈlɔndri ɪn swit/|a washer and dryer inside the apartment|The unit has laundry in suite.|这个单元有室内洗衣机。
pest control|灭虫服务|/pɛst kənˈtroʊl/|a service that removes insects and mice|The landlord called pest control.|房东叫了灭虫公司。
bed bugs|臭虫|/bɛd bʌɡz/|small insects that live in beds and bite|The building had a bed bug problem.|那栋楼有臭虫问题。
mouse trap|捕鼠器|/maʊs træp/|a device to catch mice|We set a mouse trap in the kitchen.|我们在厨房放了个捕鼠器。
move-in date|入住日期|/ˈmuv ɪn deɪt/|the day you start living in a new home|Our move-in date is September 1.|我们的入住日期是9月1日。
movers|搬家工人|/ˈmuvərz/|people paid to move your furniture|The movers arrive at 8 a.m.|搬家工人早上八点到。
packing tape|封箱胶带|/ˈpækɪŋ teɪp/|strong tape for closing boxes|We need more packing tape.|我们需要更多封箱胶带。
cardboard box|纸箱|/ˈkɑrdˌbɔrd bɑks/|a box made of thick paper|Ask the store for free cardboard boxes.|向商店要些免费纸箱。
change of address|地址变更|/tʃeɪndʒ əv əˈdrɛs/|telling organizations your new address|Submit a change of address to the CRA.|向税务局提交地址变更。
mail forwarding|邮件转寄|/meɪl ˈfɔrwərdɪŋ/|a service that sends your mail to a new address|Set up mail forwarding with Canada Post.|在加拿大邮政办理邮件转寄。
parcel|包裹|/ˈpɑrsəl/|a package sent by mail|A parcel arrived for you today.|今天有你的包裹。
signature required|需签收|/ˈsɪɡnətʃər rɪˈkwaɪərd/|a delivery that someone must sign for|The package was signature required, so they took it back.|包裹需要签收，所以被带回去了。
pick-up notice|取件通知|/ˈpɪkˌʌp ˈnoʊtɪs/|a card left when a package couldn't be delivered|I got a pick-up notice in my mailbox.|我的信箱里有张取件通知。
job interview|工作面试|/dʒɑb ˈɪntərˌvju/|a meeting to decide if you get a job|I have a job interview on Thursday.|我周四有个工作面试。
probation|试用期；缓刑|/proʊˈbeɪʃən/|a trial period at a new job, or a court sentence|There's a three-month probation period.|有三个月的试用期。
night shift|夜班|/naɪt ʃɪft/|working during the night|He works the night shift at the hospital.|他在医院上夜班。
vacation day|休假日|/veɪˈkeɪʃən deɪ/|a paid day off work|I have five vacation days left.|我还剩五天假。
deduction|扣除额|/dɪˈdʌkʃən/|an amount taken away, such as from pay or taxable income|Child care expenses are a tax deduction.|托儿费用可以抵税。
drugstore|药店|/ˈdrʌɡˌstɔr/|a shop selling medicine and everyday items|I'll pick up some shampoo at the drugstore.|我去药店顺便买瓶洗发水。
nasal spray|鼻喷剂|/ˈneɪzəl spreɪ/|medicine you spray into your nose|This nasal spray helps with allergies.|这种鼻喷剂可以缓解过敏。
eye drops|眼药水|/aɪ drɑps/|liquid medicine for your eyes|Use eye drops for dry eyes.|眼睛干就用眼药水。
sunscreen|防晒霜|/ˈsʌnˌskrin/|cream that protects skin from the sun|Put on sunscreen before you go to the beach.|去海滩前涂防晒霜。
bug spray|驱虫喷雾|/bʌɡ spreɪ/|spray that keeps insects away|Bring bug spray to the cottage.|去度假屋带上驱虫喷雾。
mosquito bites|蚊子包|/məˈskitoʊ baɪts/|itchy spots from mosquitoes|My legs are covered in mosquito bites.|我腿上全是蚊子包。
poison ivy|毒藤|/ˈpɔɪzən ˈaɪvi/|a plant that causes an itchy rash|Leaves of three, let it be — it might be poison ivy.|三片叶子别去碰，可能是毒藤。
sunburn|晒伤|/ˈsʌnˌbɜrn/|red, painful skin from too much sun|I got a bad sunburn at the lake.|我在湖边晒伤得很厉害。
heat stroke|中暑|/hit stroʊk/|a serious illness from being too hot|Drink water to avoid heat stroke.|多喝水以免中暑。
dehydration|脱水|/ˌdihaɪˈdreɪʃən/|not having enough water in your body|Vomiting can cause dehydration.|呕吐会导致脱水。
hydrated|补足水分的|/ˈhaɪdreɪtɪd/|having enough water in your body|Stay hydrated during the heat wave.|高温期间注意补水。
stomach bug|肠胃病毒；肠胃炎|/ˈstʌmək bʌɡ/|a short illness causing vomiting or diarrhea|There's a stomach bug going around the school.|学校里在流行肠胃炎。
food poisoning|食物中毒|/fud ˈpɔɪzənɪŋ/|illness from eating bad food|I think I got food poisoning from the sushi.|我觉得是吃寿司食物中毒了。
upset stomach|肠胃不适|/ʌpˈsɛt ˈstʌmək/|a stomach that feels sick|I have an upset stomach today.|我今天肠胃不舒服。
indigestion|消化不良|/ˌɪndaɪˈdʒɛstʃən/|pain or discomfort after eating|Eating too fast gives me indigestion.|吃太快让我消化不良。
bloated|腹胀的|/ˈbloʊtɪd/|feeling full and swollen|I feel bloated after that big meal.|吃了那顿大餐后我觉得肚子胀。
light-headed|头晕的|/ˌlaɪtˈhɛdɪd/|feeling like you might faint|I felt light-headed after giving blood.|献血后我有点头晕。
short of breath|气短|/ʃɔrt əv brɛθ/|having difficulty breathing|I get short of breath on the stairs.|我爬楼梯会气喘。
chest pain|胸痛|/tʃɛst peɪn/|pain in the chest, which can be serious|Call 911 if you have chest pain.|如果胸痛请拨打911。
back pain|背痛|/bæk peɪn/|pain in your back|Sitting all day gives me back pain.|整天坐着让我背痛。
stiff neck|落枕；脖子僵硬|/stɪf nɛk/|a neck that hurts to move|I woke up with a stiff neck.|我睡醒后落枕了。
pulled muscle|肌肉拉伤|/pʊld ˈmʌsəl/|a muscle hurt by stretching it too much|He has a pulled muscle in his leg.|他腿部肌肉拉伤了。
twisted ankle|扭伤脚踝|/ˈtwɪstɪd ˈæŋkəl/|an ankle injured by turning it badly|I slipped on the ice and twisted my ankle.|我在冰上滑倒扭伤了脚踝。
swelling|肿胀|/ˈswɛlɪŋ/|part of the body getting bigger from injury|Put ice on it to reduce the swelling.|冰敷可以消肿。
scrape|擦伤|/skreɪp/|a small injury where skin is rubbed off|It's just a scrape, you'll be fine.|只是擦伤，没事的。
splinter|木刺|/ˈsplɪntər/|a small sharp piece of wood stuck in the skin|I got a splinter from the deck.|我被露台木板扎了根刺。
nosebleed|流鼻血|/ˈnoʊzˌblid/|blood coming from the nose|The dry air gives me nosebleeds.|空气干燥让我流鼻血。
hiccups|打嗝|/ˈhɪkʌps/|sudden repeated sounds from your throat|Drink some water to stop the hiccups.|喝点水止住打嗝。
jet lag|时差反应|/dʒɛt læɡ/|tiredness after flying across time zones|I still have jet lag from my trip to China.|我从中国回来还在倒时差。
hangover|宿醉|/ˈhæŋˌoʊvər/|feeling sick after drinking too much alcohol|He has a hangover after the party.|派对后他宿醉未醒。
appointment card|预约卡|/əˈpɔɪntmənt kɑrd/|a small card with the date of your next visit|The receptionist gave me an appointment card.|前台给了我一张预约卡。
sign-in sheet|签到表|/ˈsaɪn ɪn ʃit/|a paper where visitors write their names|Please write your name on the sign-in sheet.|请在签到表上写下名字。
consent form|同意书|/kənˈsɛnt fɔrm/|a form you sign to agree to a treatment or activity|Please sign this consent form before the procedure.|手术前请签这份同意书。
follow-up appointment|复诊预约|/ˈfɑloʊˌʌp əˈpɔɪntmənt/|a later visit to check how you are doing|Book a follow-up appointment in two weeks.|两周后预约复诊。
test results|检查结果|/tɛst rɪˈzʌlts/|the findings of a medical test|The doctor will call you with your test results.|医生会打电话告诉你检查结果。
requisition|化验单；申请单|/ˌrɛkwɪˈzɪʃən/|a doctor's form ordering a test|Bring your lab requisition to the clinic.|把化验单带到诊所。
pharmacy counter|药房柜台|/ˈfɑrməsi ˈkaʊntər/|where you pick up prescriptions|Ask at the pharmacy counter.|到药房柜台问一下。
generic brand|仿制药；无牌商品|/dʒəˈnɛrɪk brænd/|a cheaper product without a famous name|The generic brand works just as well.|仿制药效果一样好。
name brand|名牌|/neɪm brænd/|a product from a well-known company|Name brand cereal costs twice as much.|名牌麦片要贵一倍。
copay|自付额|/ˈkoʊˌpeɪ/|the part of a cost you pay yourself under insurance|My copay for each prescription is $5.|每张处方我自付5元。
dental plan|牙科保险|/ˈdɛntəl plæn/|insurance that covers dental care|Our work dental plan covers 80%.|公司的牙科保险报销80%。
claim form|报销单|/kleɪm fɔrm/|a form to ask for insurance money|Submit the claim form within 90 days.|90天内提交报销单。
out-of-pocket|自掏腰包的|/ˌaʊtəvˈpɑkɪt/|paid with your own money|The out-of-pocket cost was $200.|自付费用是200元。
reimbursement|报销；偿还|/ˌriɪmˈbɜrsmənt/|getting back money you spent|Send your receipts for reimbursement.|把收据寄来报销。
vice-principal|副校长|/ˌvaɪsˈprɪnsəpəl/|the second-highest person in charge of a school|The vice-principal called me about my son.|副校长打电话跟我说我儿子的事。
school supplies|学习用品|/skul səˈplaɪz/|pens, notebooks and other things for school|We bought school supplies in August.|我们八月买了学习用品。
pencil case|文具盒|/ˈpɛnsəl keɪs/|a small bag for pens and pencils|Don't forget your pencil case.|别忘了带文具盒。
binder|活页夹|/ˈbaɪndər/|a folder with rings for holding papers|Put your worksheets in your binder.|把练习纸放进活页夹。
lunch money|午餐费|/lʌntʃ ˈmʌni/|money for buying lunch at school|Here's your lunch money for the week.|这是你这周的午饭钱。
cafeteria|食堂|/ˌkæfəˈtɪriə/|a place in a school or office to buy food|The cafeteria serves pizza on Fridays.|食堂周五供应披萨。
gym class|体育课|/dʒɪm klæs/|a physical education lesson at school|Bring running shoes for gym class.|体育课带上运动鞋。
indoor recess|室内课间休息|/ˈɪnˌdɔr ˈrisɛs/|break time inside because of bad weather|It's -30, so they have indoor recess.|零下三十度，所以课间在室内休息。
school year|学年|/skul jɪr/|the months when school is in session|The school year starts after Labour Day.|学年在劳动节后开始。
first day of school|开学第一天|/fɜrst deɪ əv skul/|the day classes begin|The kids were nervous on the first day of school.|开学第一天孩子们很紧张。
March break|三月春假|/mɑrtʃ breɪk/|a week off school in March, mainly in Ontario|We're going skiing over March break.|三月春假我们去滑雪。
spring break|春假|/sprɪŋ breɪk/|a school holiday in spring|Many families travel during spring break.|很多家庭春假出去旅行。
summer vacation|暑假|/ˈsʌmər veɪˈkeɪʃən/|the long school holiday in summer|Summer vacation starts at the end of June.|暑假从六月底开始。
yearbook|年鉴；毕业纪念册|/ˈjɪrˌbʊk/|a book with photos of students from a school year|Everyone signed my yearbook.|大家都在我的纪念册上签了名。
prom|毕业舞会|/prɑm/|a formal dance for high school students|She bought a dress for prom.|她买了一条参加毕业舞会的裙子。
sleepover|过夜聚会|/ˈslipˌoʊvər/|when children stay overnight at a friend's house|Can I have a sleepover this weekend?|这周末我能请朋友来过夜吗？
birthday party|生日派对|/ˈbɜrθˌdeɪ ˈpɑrti/|a celebration for someone's birthday|We're invited to a birthday party on Saturday.|我们周六被邀请去参加生日派对。
goody bag|小礼品袋|/ˈɡʊdi bæɡ/|a small bag of treats given to guests at a kids' party|Each child got a goody bag.|每个孩子都拿到了小礼品袋。
piñata|彩罐（装糖果）|/pinˈjɑtə/|a decorated container filled with candy that kids break|The kids took turns hitting the piñata.|孩子们轮流敲打彩罐。
play date|约玩|/pleɪ deɪt/|a time arranged for children to play together|Let's set up a play date for the kids.|我们约个时间让孩子们一起玩吧。
screen time|屏幕时间|/skrin taɪm/|time spent looking at phones, tablets or TV|We limit screen time to one hour a day.|我们把屏幕时间限制在每天一小时。
video game|电子游戏|/ˈvɪdioʊ ɡeɪm/|a game played on a screen|He plays video games after homework.|他做完作业玩电子游戏。
cartoon|动画片|/kɑrˈtun/|an animated TV show or film|The kids watch cartoons on Saturday morning.|孩子们周六上午看动画片。
bedtime story|睡前故事|/ˈbɛdˌtaɪm ˈstɔri/|a story read to a child before sleep|Read me a bedtime story, please.|请给我讲个睡前故事。
pajamas|睡衣|/pəˈdʒɑməz/|clothes worn for sleeping|Go put on your pajamas.|去换上睡衣。
night light|小夜灯|/naɪt laɪt/|a small light left on at night|She can't sleep without her night light.|没有小夜灯她睡不着。
tooth fairy|牙仙|/tuθ ˈfɛri/|an imaginary fairy who leaves money for lost teeth|The tooth fairy left a toonie under his pillow.|牙仙在他枕头下留了一枚两元硬币。
chores|家务活|/tʃɔrz/|regular jobs around the house|The kids get allowance for doing chores.|孩子们做家务可以拿零花钱。
make the bed|铺床|/meɪk ðə bɛd/|to tidy the sheets and blankets on a bed|Make your bed before school.|上学前把床铺好。
do the dishes|洗碗|/du ðə ˈdɪʃɪz/|to wash plates, cups and pots|It's your turn to do the dishes.|轮到你洗碗了。
take out the garbage|倒垃圾|/teɪk aʊt ðə ˈɡɑrbɪdʒ/|to carry trash outside|Can you take out the garbage tonight?|你今晚能倒一下垃圾吗？
wipe down|擦干净|/waɪp daʊn/|to clean a surface with a cloth|Wipe down the counter after cooking.|做完饭把台面擦干净。
laundry basket|洗衣篮|/ˈlɔndri ˈbæskɪt/|a basket for dirty or clean clothes|Put your dirty socks in the laundry basket.|把脏袜子放进洗衣篮。
clothesline|晾衣绳|/ˈkloʊzˌlaɪn/|a rope for hanging clothes to dry|We dry sheets on the clothesline in summer.|夏天我们把床单晾在晾衣绳上。
ironing board|熨衣板|/ˈaɪərnɪŋ bɔrd/|a narrow table for ironing clothes|The ironing board is in the closet.|熨衣板在壁橱里。
hanger|衣架|/ˈhæŋər/|a shaped piece of plastic or wire for hanging clothes|We need more hangers.|我们需要更多衣架。
nightstand|床头柜|/ˈnaɪtˌstænd/|a small table beside a bed|My phone is on the nightstand.|我的手机在床头柜上。
pillowcase|枕套|/ˈpɪloʊˌkeɪs/|a cloth cover for a pillow|Change the pillowcases every week.|每周换一次枕套。
comforter|被子|/ˈkʌmfərtər/|a thick warm bed cover|I need a warmer comforter for winter.|冬天我需要一床更暖的被子。
bed sheets|床单|/bɛd ʃits/|cloth covers for a mattress|Wash the bed sheets in hot water.|用热水洗床单。
towel rack|毛巾架|/ˈtaʊəl ræk/|a bar for hanging towels|Hang your towel on the towel rack.|把毛巾挂在毛巾架上。
shower curtain|浴帘|/ˈʃaʊər ˈkɜrtən/|a curtain to keep water in the shower|The shower curtain needs to be washed.|浴帘该洗了。
bath mat|浴室防滑垫|/bæθ mæt/|a mat to stand on after a shower|The bath mat is soaking wet.|浴室地垫全湿了。
floss|牙线|/flɔs/|thin string for cleaning between teeth|Brush and floss every day.|每天刷牙用牙线。
mouthwash|漱口水|/ˈmaʊθˌwɑʃ/|liquid to rinse your mouth|Use mouthwash after brushing.|刷牙后用漱口水。
conditioner|护发素|/kənˈdɪʃənər/|liquid that makes hair soft after shampoo|This conditioner smells great.|这款护发素很好闻。
body wash|沐浴露|/ˈbɑdi wɑʃ/|liquid soap for the shower|We're out of body wash.|沐浴露用完了。
deodorant|止汗露|/diˈoʊdərənt/|a product that stops body smell|Don't forget your deodorant.|别忘了用止汗露。
shaving cream|剃须膏|/ˈʃeɪvɪŋ krim/|foam used before shaving|I need to buy shaving cream.|我得买剃须膏了。
hair dryer|吹风机|/hɛr ˈdraɪər/|a machine that blows hot air to dry hair|The hotel room has a hair dryer.|酒店房间有吹风机。
nail clippers|指甲刀|/neɪl ˈklɪpərz/|a small tool for cutting nails|Where are the nail clippers?|指甲刀在哪里？
cotton swab|棉签|/ˈkɑtən swɑb/|a small stick with cotton on the ends|Use a cotton swab to clean the cut.|用棉签清理伤口。
lotion|乳液|/ˈloʊʃən/|cream for keeping skin soft|My hands need lotion in winter.|冬天我的手需要涂乳液。
lip balm|润唇膏|/lɪp bɑm/|a stick of cream for dry lips|Lip balm is a must in Canadian winters.|加拿大冬天润唇膏必不可少。
coffee maker|咖啡机|/ˈkɔfi ˈmeɪkər/|a machine for making coffee|Set the coffee maker for 7 a.m.|把咖啡机设定在早上七点。
blender|搅拌机|/ˈblɛndər/|a kitchen machine for mixing and crushing food|Put the fruit in the blender.|把水果放进搅拌机。
frying pan|平底锅|/ˈfraɪɪŋ pæn/|a flat pan for frying food|Heat some oil in the frying pan.|在平底锅里热点油。
saucepan|炖锅；小汤锅|/ˈsɔsˌpæn/|a deep round pan with a handle|Boil the eggs in a small saucepan.|用小锅煮鸡蛋。
baking sheet|烤盘|/ˈbeɪkɪŋ ʃit/|a flat metal tray for baking|Put the cookies on a baking sheet.|把饼干放在烤盘上。
oven mitt|隔热手套|/ˈʌvən mɪt/|a thick glove for holding hot pans|Use an oven mitt, the pan is hot!|用隔热手套，锅很烫！
can opener|开罐器|/kæn ˈoʊpənər/|a tool for opening cans|I can't find the can opener.|我找不到开罐器。
peeler|削皮器|/ˈpilər/|a tool for removing the skin of fruit and vegetables|Use the peeler for the carrots.|用削皮器削胡萝卜。
grater|擦丝器|/ˈɡreɪtər/|a tool for cutting food into small pieces|Grate the cheese with the grater.|用擦丝器擦奶酪。
colander|滤水篮|/ˈkɑləndər/|a bowl with holes for draining food|Drain the pasta in the colander.|用滤水篮把意面的水沥掉。
measuring cup|量杯|/ˈmɛʒərɪŋ kʌp/|a cup used to measure amounts for cooking|Add one measuring cup of flour.|加一量杯面粉。
tupperware|保鲜盒|/ˈtʌpərˌwɛr/|plastic containers for storing food|Put the leftovers in tupperware.|把剩菜放进保鲜盒。
aluminum foil|锡纸|/əˈlumɪnəm fɔɪl/|thin metal sheet for wrapping food|Cover the dish with aluminum foil.|用锡纸把盘子盖上。
plastic wrap|保鲜膜|/ˈplæstɪk ræp/|thin clear plastic for covering food|Cover the bowl with plastic wrap.|用保鲜膜把碗封好。
zip-lock bag|密封袋|/ˈzɪpˌlɑk bæɡ/|a plastic bag that seals at the top|Pack the sandwiches in zip-lock bags.|把三明治装进密封袋。
dish rack|碗架|/dɪʃ ræk/|a rack for drying dishes|Leave the plates in the dish rack.|把盘子放在碗架上晾干。
dish towel|擦碗布|/dɪʃ ˈtaʊəl/|a cloth for drying dishes|Hand me a dish towel, please.|请递给我一块擦碗布。
pantry|食品储藏室|/ˈpæntri/|a small room or cupboard for storing food|The rice is in the pantry.|米在食品储藏室里。
spice rack|调料架|/spaɪs ræk/|a shelf for holding spices|The cumin is on the spice rack.|孜然在调料架上。
leftovers container|剩菜盒|/ˈlɛftˌoʊvərz kənˈteɪnər/|a box for keeping leftover food|Grab a leftovers container from the drawer.|从抽屉里拿个剩菜盒。
lunch bag|午餐包|/lʌntʃ bæɡ/|an insulated bag for carrying lunch|Put an ice pack in your lunch bag.|在午餐包里放个冰袋。
water bottle|水瓶|/ˈwɔtər ˈbɑtəl/|a reusable bottle for drinking water|Fill up your water bottle before the hike.|远足前把水瓶灌满。
thermos|保温瓶|/ˈθɜrməs/|a container that keeps drinks hot or cold|I bring soup in a thermos.|我用保温瓶带汤。
travel mug|随行杯|/ˈtrævəl mʌɡ/|a covered cup for drinks on the go|Bring your travel mug for a discount.|自带随行杯有折扣。
grocery list|购物清单|/ˈɡroʊsəri lɪst/|a list of food to buy|Add milk to the grocery list.|把牛奶加到购物清单上。
`);

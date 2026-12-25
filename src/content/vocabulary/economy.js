import { parseWords } from "../parse.js";

// 新闻：经济、商业、劳工、环境灾害、科技、国际
export default parseWords("news", `
Bank of Canada|加拿大央行|The Bank of Canada raised rates again.
central bank|中央银行|The central bank is fighting inflation.
governor|行长；总督|The governor of the Bank of Canada spoke today.
rate cut|降息|Homeowners hope for a rate cut.
rate hike|加息|Another rate hike could hurt borrowers.
prime rate|最优惠利率|The prime rate is now five percent.
consumer price index|消费者价格指数|The consumer price index rose two percent.
Statistics Canada|加拿大统计局|Statistics Canada released new jobs data.
GDP|国内生产总值|GDP grew by one percent last quarter.
growth|增长|Economic growth is slowing.
quarter|季度|Profits fell in the second quarter.
annual|年度的|The annual inflation rate is three percent.
year over year|同比|Prices rose four percent year over year.
forecast|预测|Economists forecast slower growth.
economist|经济学家|Economists expect a soft landing.
analyst|分析师|Analysts say the market is overheated.
soft landing|软着陆|The bank hopes for a soft landing.
slowdown|放缓|There are signs of an economic slowdown.
downturn|衰退|Many businesses closed in the downturn.
boom|繁荣|The oil boom brought jobs to Alberta.
recovery|复苏|The economic recovery is slow.
stimulus|刺激措施|The government announced a stimulus package.
spending|开支|Government spending increased.
taxpayer|纳税人|Taxpayers will pay for the project.
tax cut|减税|The party promised a tax cut.
tax hike|加税|Businesses oppose the tax hike.
carbon tax|碳税|The carbon tax was a major election issue.
revenue|收入；营收|The province's revenue fell.
surplus|盈余|The province has a budget surplus.
national debt|国债|The national debt has grown.
billion|十亿|The project will cost two billion dollars.
million|百万|A million people live in the city.
trillion|万亿|The economy is worth over two trillion dollars.
percent|百分之……|Prices rose three percent.
percentage point|百分点|Unemployment rose half a percentage point.
figure|数字|The latest figures show a drop in sales.
data|数据|New data shows home prices are falling.
statistic|统计数字|The statistics are worrying.
average|平均；平均的|The average rent is two thousand dollars.
median|中位数|The median household income rose.
jump|跳升|Gas prices jumped ten cents overnight.
soar|飙升|Food prices have soared.
skyrocket|猛涨|Rents have skyrocketed in the past five years.
spike|激增|There was a spike in COVID cases.
plunge|暴跌|Oil prices plunged.
plummet|骤降|Home sales plummeted in the spring.
drop|下降|The dollar dropped against the U.S. dollar.
dip|小幅下降|Prices dipped slightly last month.
rise|上升|Rent continues to rise.
fall|下降|Sales fell for a second month.
steady|稳定的|Prices remained steady.
stable|稳定的|The job market is stable.
volatile|波动的|The stock market is very volatile.
stock market|股市|The stock market fell sharply today.
TSX|多伦多证券交易所|The TSX closed higher today.
shares|股份|Shares of the company rose ten percent.
stock|股票|He invested in tech stocks.
investor|投资者|Investors are nervous.
loonie|加元（新闻常用）|The loonie fell below seventy cents U.S.
Canadian dollar|加元|The Canadian dollar is weaker this year.
housing market|房地产市场|The housing market is cooling.
home prices|房价|Home prices fell in Vancouver.
housing starts|新屋开工数|Housing starts rose last month.
housing crisis|住房危机|Canada is facing a housing crisis.
supply|供应|We need more housing supply.
demand|需求|Demand for rentals is high.
real estate|房地产|Real estate is a big part of the economy.
homebuyer|购房者|First-time homebuyers are struggling.
foreign buyer|外国买家|The government extended the ban on foreign buyers.
vacancy rate|空置率|The rental vacancy rate is under two percent.
rent control|租金管制|Tenants want stronger rent control.
renter|租客|Renters are spending half their income on rent.
homelessness|无家可归问题|Homelessness is rising in many cities.
homeless|无家可归的|More people are homeless this winter.
encampment|露宿营地|The city cleared the encampment in the park.
shelter|收容所；庇护所|The shelters are full.
affordable housing|经济适用房|The city plans to build affordable housing.
social assistance|社会救助|Social assistance rates are too low.
poverty|贫困|Child poverty fell last year.
low-income|低收入的|Low-income families will get a rebate.
rebate|退款；返还|Every household will get a rebate cheque.
food insecurity|粮食不安全|Food insecurity is growing in Canada.
grocery prices|食品价格|Grocery prices are up five percent.
price gouging|哄抬物价|The grocers deny price gouging.
competition|竞争|There's not enough competition in the grocery industry.
monopoly|垄断|Critics say the telecom companies act like a monopoly.
telecom|电信|Canadians pay high telecom bills.
consumer|消费者|Consumers are spending less.
consumer confidence|消费者信心|Consumer confidence fell in October.
retail|零售|Retail sales were flat in September.
retailer|零售商|The retailer is closing twenty stores.
sales|销售额|Sales rose during the holidays.
profit|利润|The bank reported record profits.
loss|亏损|The airline posted a loss.
earnings|收益|The company will release its earnings tomorrow.
company|公司|The company employs ten thousand people.
corporation|大公司|Large corporations pay too little tax, critics say.
CEO|首席执行官|The CEO apologized to customers.
executive|高管|Executives received large bonuses.
shareholder|股东|Shareholders voted against the deal.
merger|合并|The merger needs government approval.
acquisition|收购|The acquisition is worth five billion dollars.
takeover|接管；收购|The board rejected the takeover bid.
deal|协议；交易|The two companies reached a deal.
bankrupt|破产的|The company went bankrupt.
bankruptcy|破产|The retailer filed for bankruptcy protection.
startup|初创公司|Toronto has many tech startups.
industry|行业|The auto industry employs thousands.
sector|部门；行业|The tech sector is hiring.
manufacturing|制造业|Manufacturing jobs are leaving the country.
auto sector|汽车行业|The auto sector depends on U.S. trade.
plant|工厂|The plant will close next year.
factory|工厂|The factory makes electric car batteries.
oil and gas|石油天然气|Oil and gas is Alberta's main industry.
oil sands|油砂|The oil sands produce a lot of emissions.
pipeline|管道|The pipeline project was approved.
energy|能源|Energy prices are rising.
electric vehicle|电动车|Electric vehicle sales are growing.
EV|电动车|The government offers rebates on EVs.
mining|采矿|Mining is important in northern Ontario.
critical minerals|关键矿产|Canada has large reserves of critical minerals.
forestry|林业|Forestry jobs are disappearing in B.C.
lumber|木材|Softwood lumber is a big Canadian export.
agriculture|农业|Agriculture is key to the prairies.
farmer|农民|Farmers are worried about the drought.
crop|农作物|The crop was damaged by hail.
harvest|收成|This year's harvest was good.
fishery|渔业|The cod fishery collapsed in 1992.
export|出口|Canada exports oil to the United States.
import|进口|Canada imports most of its fruit in winter.
trade war|贸易战|A trade war would hurt both countries.
trade deal|贸易协定|The new trade deal protects dairy farmers.
free trade|自由贸易|Canada signed free trade agreements with many countries.
CUSMA|美墨加协定|CUSMA will be reviewed next year.
retaliate|报复|Canada will retaliate with its own tariffs.
retaliatory tariffs|报复性关税|Ottawa announced retaliatory tariffs on U.S. goods.
countermeasures|反制措施|Canada is preparing countermeasures.
supply chain|供应链|The strike disrupted the supply chain.
shipping|航运|Shipping costs have doubled.
port|港口|The port strike stopped all shipping.
rail|铁路|A rail strike could affect farmers.
labour|劳工|There's a labour shortage in health care.
labour shortage|劳动力短缺|Restaurants face a labour shortage.
worker|工人|Workers want higher wages.
workforce|劳动力|The workforce is getting older.
job market|就业市场|The job market is tough for young people.
jobs report|就业报告|The jobs report came out this morning.
hiring|招聘|Companies slowed hiring.
job losses|失业|Job losses hit manufacturing hardest.
wages|工资|Wages are not keeping up with inflation.
collective agreement|集体协议|The union ratified a new collective agreement.
bargaining|谈判；议价|Bargaining resumed today.
tentative agreement|初步协议|The two sides reached a tentative agreement.
ratify|批准|Members voted to ratify the deal.
walkout|罢工；退场|Workers staged a walkout.
picket line|纠察线|Workers are on the picket line.
lockout|闭厂（停工）|The company announced a lockout.
back-to-work legislation|强制复工立法|The government passed back-to-work legislation.
mediator|调解人|A mediator has been called in.
arbitration|仲裁|The dispute will go to arbitration.
environment|环境|We need to protect the environment.
climate change|气候变化|Climate change is making wildfires worse.
global warming|全球变暖|Global warming is melting Arctic ice.
greenhouse gas|温室气体|Canada wants to cut greenhouse gas emissions.
carbon|碳|The plan aims to reduce carbon pollution.
net zero|净零排放|Canada promised net zero by 2050.
renewable energy|可再生能源|Renewable energy is getting cheaper.
solar|太阳能|Solar panels are becoming popular.
wind power|风能|The province is building wind power projects.
pollution|污染|Air pollution is worse in big cities.
air quality|空气质量|Air quality is poor because of wildfire smoke.
air quality warning|空气质量预警|There's a special air quality statement today.
smoke|烟|Smoke from the wildfires reached Toronto.
wildfire season|山火季|Wildfire season started early this year.
forest fire|森林火灾|The forest fire is out of control.
out of control|失控|The fire is burning out of control.
evacuate|疏散|Residents were told to evacuate.
evacuee|撤离者|Evacuees are staying in hotels.
evacuation|疏散|The evacuation went smoothly.
evacuation alert|疏散警报|An evacuation alert means be ready to leave.
firefighter|消防员|Firefighters worked through the night.
water bomber|灭火飞机|Water bombers are fighting the fire.
contain|控制住|The fire is now contained.
hectare|公顷|The fire has burned ten thousand hectares.
drought|干旱|The drought is hurting farmers.
flood|洪水|The flood destroyed hundreds of homes.
flood warning|洪水预警|A flood warning is in effect.
storm|暴风雨|The storm knocked out power.
hurricane|飓风|The hurricane hit Nova Scotia.
post-tropical storm|后热带风暴|The post-tropical storm brought heavy rain.
earthquake|地震|A small earthquake shook B.C.
landslide|山体滑坡|A landslide closed the highway.
damage|损坏；损失|The storm caused millions in damage.
destroy|摧毁|Dozens of homes were destroyed.
cleanup|清理|The cleanup will take weeks.
disaster|灾难|It was the worst natural disaster in years.
natural disaster|自然灾害|Natural disasters are becoming more common.
relief|救济；缓解|Disaster relief is on the way.
aid|援助|The government sent aid to the town.
donation|捐款|Donations poured in after the fire.
Red Cross|红十字会|The Red Cross is helping evacuees.
endangered|濒危的|The caribou is endangered.
species|物种|The species is at risk.
wildlife|野生动物|Wildlife officials are tracking the bear.
conservation|保护|Conservation groups oppose the mine.
plastic|塑料|The ban on single-use plastics.
single-use|一次性的|Single-use plastic bags are banned.
science|科学|The decision was based on science.
scientist|科学家|Scientists warn the ice is melting faster.
researcher|研究员|Researchers at McGill made the discovery.
research|研究|New research shows the benefits of exercise.
study|研究|A new study suggests coffee may be good for you.
discovery|发现|It's an important discovery.
breakthrough|突破|Doctors call it a breakthrough.
technology|技术|New technology is changing the workplace.
tech giant|科技巨头|Tech giants must pay for news.
artificial intelligence|人工智能|Artificial intelligence could replace many jobs.
AI|人工智能|Schools are worried about students using AI.
social media|社交媒体|Social media can harm teenagers.
platform|平台|The platform removed the post.
online harms|网络危害|The online harms bill aims to protect kids.
misinformation|错误信息|Misinformation spreads fast online.
disinformation|虚假信息（故意）|The report warns of disinformation campaigns.
smartphone|智能手机|Schools are banning smartphones in class.
outage|故障；中断|A Rogers outage left millions without service.
space|太空|A Canadian astronaut will go to the moon.
astronaut|宇航员|The astronaut grew up in Quebec.
international|国际的|The story made international headlines.
foreign|外国的|Foreign leaders met in Ottawa.
foreign affairs|外交|The minister of foreign affairs travelled to Europe.
diplomat|外交官|Canada expelled the diplomat.
ambassador|大使|The ambassador was called in for a meeting.
embassy|大使馆|The embassy issued a travel warning.
summit|峰会|The G7 summit will be held in Alberta.
G7|七国集团|The G7 leaders discussed trade.
NATO|北约|Canada promised to increase NATO spending.
United Nations|联合国|Canada spoke at the United Nations.
ally|盟友|The United States is Canada's closest ally.
relations|关系|Relations between the two countries are tense.
tension|紧张关系|Tensions are rising in the region.
sanctions|制裁|Canada imposed new sanctions.
war|战争|The war has lasted three years.
conflict|冲突|The conflict has displaced millions.
ceasefire|停火|Leaders are calling for a ceasefire.
military|军队；军事的|Canada will send military aid.
troops|军队|Canadian troops are in Latvia.
Canadian Armed Forces|加拿大武装部队|The Canadian Armed Forces helped with the floods.
defence spending|国防开支|Defence spending will rise to two percent.
refugee|难民|Canada welcomed thousands of refugees.
asylum seeker|寻求庇护者|More asylum seekers are crossing the border.
humanitarian|人道主义的|Canada sent humanitarian aid.
casualties|伤亡人数|There were heavy casualties.
civilian|平民|Civilians were killed in the attack.
hostage|人质|The hostages were released.
election results|选举结果|The election results surprised experts.
White House|白宫|The White House announced new tariffs.
U.S. president|美国总统|The U.S. president spoke with the prime minister.
Washington|华盛顿（常指美国政府）|Ottawa and Washington are negotiating.
`);

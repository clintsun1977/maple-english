import { parseCards } from "../parse.js";

// 扩充：新闻（议会、经济、住房、天气、医疗、治安）
export default parseCards("news", `
legislature|立法机构|/ˈlɛdʒɪsˌleɪtʃər/|the group of people who make laws for a province or country|The Ontario legislature returns next week.|安大略省议会下周复会。
legislator|立法者；议员|/ˈlɛdʒɪsˌleɪtər/|a person who makes laws|Legislators debated the bill for hours.|议员们就该法案辩论了几个小时。
private member's bill|个人议员法案|/ˈpraɪvət ˈmɛmbərz bɪl/|a bill introduced by an MP who is not a minister|Her private member's bill passed second reading.|她提出的个人议员法案通过了二读。
omnibus bill|综合法案|/ˈɑmnɪbəs bɪl/|one large bill that changes many different laws|Critics say the omnibus bill hides too much.|批评者说这项综合法案掩盖了太多内容。
royal assent|御准|/ˈrɔɪəl əˈsɛnt/|the final approval that turns a bill into law|The bill received royal assent on Friday.|该法案周五获得御准，正式成为法律。
first reading|一读|/fɜrst ˈridɪŋ/|the first stage of a bill in Parliament|The bill passed first reading without debate.|该法案未经辩论通过一读。
committee hearing|委员会听证会|/kəˈmɪti ˈhɪrɪŋ/|a meeting where a committee hears from witnesses|The CEO testified at a committee hearing.|这位首席执行官在委员会听证会上作证。
finance minister|财政部长|/ˈfaɪnæns ˈmɪnɪstər/|the minister in charge of the government's money|The finance minister will present the budget.|财政部长将公布预算。
federal budget|联邦预算|/ˈfɛdərəl ˈbʌdʒɪt/|the national government's plan for spending and taxes|The federal budget includes money for housing.|联邦预算包括住房资金。
budget surplus|预算盈余|/ˈbʌdʒɪt ˈsɜrpləs/|when a government takes in more than it spends|Alberta reported a budget surplus.|阿尔伯塔省公布了预算盈余。
fiscal update|财政更新报告|/ˈfɪskəl ˈʌpˌdeɪt/|a mid-year report on government finances|The fall fiscal update showed a bigger deficit.|秋季财政报告显示赤字扩大。
spending cuts|削减开支|/ˈspɛndɪŋ kʌts/|reductions in how much money is spent|The province announced spending cuts to health.|该省宣布削减医疗开支。
tax bracket|税级|/tæks ˈbrækɪt/|a range of income taxed at a certain rate|A raise may move you into a higher tax bracket.|加薪可能让你进入更高的税级。
capital gains|资本利得|/ˈkæpɪtəl ɡeɪnz/|profit from selling property or investments|You pay tax on capital gains when you sell the cottage.|卖掉度假屋时要缴资本利得税。
HST|统一销售税|/ˌeɪtʃ ɛs ˈti/|harmonized sales tax, combining federal and provincial taxes|The price doesn't include HST.|价格不含统一销售税。
payroll tax|工资税|/ˈpeɪˌroʊl tæks/|a tax employers pay based on wages|Small businesses want lower payroll taxes.|小企业希望降低工资税。
revenue shortfall|收入短缺|/ˈrɛvəˌnu ˈʃɔrtˌfɔl/|when income is less than expected|The city faces a revenue shortfall of $100 million.|市政府面临一亿元的收入缺口。
public debt|公共债务|/ˈpʌblɪk dɛt/|money owed by the government|Public debt grew during the pandemic.|疫情期间公共债务增加了。
credit downgrade|信用降级|/ˈkrɛdɪt ˈdaʊnˌɡreɪd/|a lowering of a credit rating|A credit downgrade would raise borrowing costs.|信用降级会提高借贷成本。
key interest rate|基准利率|/ki ˈɪntrəst reɪt/|the main rate set by the central bank|The Bank of Canada held its key interest rate steady.|加拿大央行维持基准利率不变。
variable rate|浮动利率|/ˈvɛriəbəl reɪt/|an interest rate that changes over time|Variable-rate mortgage holders felt the hikes first.|浮动利率按揭户最先感受到加息。
fixed rate|固定利率|/fɪkst reɪt/|an interest rate that stays the same|We chose a five-year fixed rate.|我们选了五年期固定利率。
mortgage renewal|按揭续期|/ˈmɔrɡɪdʒ rɪˈnuəl/|signing a new term on an existing mortgage|Many families face higher payments at mortgage renewal.|许多家庭续按揭时面临更高的还款额。
home sales|房屋销售|/hoʊm seɪlz/|the number of houses sold|Home sales rose in the spring.|春季房屋销售上升。
real estate market|房地产市场|/ril ɪˈsteɪt ˈmɑrkɪt/|the buying and selling of property|The real estate market is cooling.|房地产市场正在降温。
listing price|挂牌价|/ˈlɪstɪŋ praɪs/|the price a seller advertises|The house sold above its listing price.|房子以高于挂牌价的价格售出。
asking price|要价|/ˈæskɪŋ praɪs/|the price a seller asks for|They offered $20,000 under the asking price.|他们出价比要价低两万元。
condo market|公寓市场|/ˈkɑndoʊ ˈmɑrkɪt/|the market for buying and selling condos|Toronto's condo market has slowed sharply.|多伦多公寓市场明显放缓。
renoviction|以装修为由驱逐租客|/ˌrɛnəˈvɪkʃən/|evicting tenants by claiming major renovations are needed|Tenant groups are fighting renovictions.|租客团体在抵制以装修为名的驱逐。
social housing|社会住房|/ˈsoʊʃəl ˈhaʊzɪŋ/|homes provided by the government at low rent|The waiting list for social housing is years long.|社会住房的轮候名单要等好几年。
subsidized housing|补贴住房|/ˈsʌbsɪˌdaɪzd ˈhaʊzɪŋ/|housing where the government pays part of the rent|Seniors on low incomes can apply for subsidized housing.|低收入老人可以申请补贴住房。
housing supply|住房供应|/ˈhaʊzɪŋ səˈplaɪ/|the number of homes available|Experts say we need to increase housing supply.|专家说我们需要增加住房供应。
first-time buyer|首次购房者|/ˌfɜrstˈtaɪm ˈbaɪər/|someone buying a home for the first time|First-time buyers can get a tax credit.|首次购房者可获税收抵免。
mortgage stress test|按揭压力测试|/ˈmɔrɡɪdʒ strɛs tɛst/|a check that you could afford payments at higher rates|We passed the mortgage stress test.|我们通过了按揭压力测试。
gig economy|零工经济|/ɡɪɡ ɪˈkɑnəmi/|work made up of short jobs, like delivery apps|Many newcomers work in the gig economy.|许多新移民在零工经济中工作。
hybrid work|混合办公|/ˈhaɪbrɪd wɜrk/|working partly at home and partly in the office|My company allows hybrid work.|我们公司允许混合办公。
return to office|返回办公室上班|/rɪˈtɜrn tu ˈɔfɪs/|requiring workers to come back to the workplace|Banks are pushing a return to office.|银行在推动员工回办公室上班。
hiring freeze|冻结招聘|/ˈhaɪərɪŋ friz/|stopping new hiring for a time|The government announced a hiring freeze.|政府宣布冻结招聘。
layoffs|裁员|/ˈleɪˌɔfs/|ending workers' jobs because of business reasons|The plant announced 300 layoffs.|工厂宣布裁员300人。
restructuring|重组|/riˈstrʌktʃərɪŋ/|changing how a company is organized|The restructuring will close three offices.|这次重组将关闭三个办事处。
downsizing|缩减规模|/ˈdaʊnˌsaɪzɪŋ/|reducing the number of employees|Downsizing left fewer people to do the work.|裁员后干活的人更少了。
outsourcing|外包|/ˈaʊtˌsɔrsɪŋ/|paying another company to do work|Outsourcing call centres saves money.|外包客服中心能省钱。
automation|自动化|/ˌɔtəˈmeɪʃən/|using machines instead of people to do work|Automation is changing factory jobs.|自动化正在改变工厂工作。
productivity|生产率|/ˌproʊdʌkˈtɪvəti/|how much work is done in a given time|Canada's productivity is falling behind.|加拿大的生产率正在落后。
economic growth|经济增长|/ˌɛkəˈnɑmɪk ɡroʊθ/|an increase in the size of the economy|Economic growth slowed in the third quarter.|第三季度经济增长放缓。
trade deficit|贸易逆差|/treɪd ˈdɛfɪsɪt/|when a country imports more than it exports|The trade deficit widened in March.|三月贸易逆差扩大。
trade surplus|贸易顺差|/treɪd ˈsɜrpləs/|when a country exports more than it imports|Canada posted a trade surplus with the U.S.|加拿大对美国保持贸易顺差。
U.S. dollar|美元|/ˌjuˈɛs ˈdɑlər/|the money used in the United States|The loonie fell against the U.S. dollar.|加元兑美元下跌。
commodity prices|大宗商品价格|/kəˈmɑdəti ˈpraɪsɪz/|prices of raw materials like oil, wheat and metals|Falling commodity prices hurt the Prairies.|大宗商品价格下跌冲击了草原省份。
oil prices|油价|/ɔɪl ˈpraɪsɪz/|the price of crude oil|Oil prices jumped after the attack.|袭击发生后油价飙升。
gas prices|汽油价格|/ɡæs ˈpraɪsɪz/|the price of fuel for cars|Gas prices usually go up before long weekends.|长周末前油价通常会上涨。
food inflation|食品通胀|/fud ɪnˈfleɪʃən/|rising prices of food|Food inflation is hitting families hard.|食品通胀让家庭压力很大。
shrinkflation|缩水式通胀|/ʃrɪŋkˈfleɪʃən/|products getting smaller while the price stays the same|The chip bag is smaller now. That's shrinkflation.|薯片包装变小了，这就是缩水式通胀。
retail sales|零售额|/ˈriteɪl seɪlz/|the total amount people spend in stores|Retail sales fell for the second month.|零售额连续第二个月下降。
e-commerce|电子商务|/ˌiˈkɑmɜrs/|buying and selling online|E-commerce grew quickly during the pandemic.|疫情期间电子商务快速增长。
aluminum|铝|/əˈlumɪnəm/|a light silver metal|Quebec is a major producer of aluminum.|魁北克是铝的主要产地。
softwood lumber|软木木材|/ˈsɔftˌwʊd ˈlʌmbər/|wood from trees like pine, a big Canadian export|The softwood lumber dispute with the U.S. continues.|与美国的软木木材争端仍在继续。
livestock|牲畜|/ˈlaɪvˌstɑk/|farm animals such as cows and pigs|The drought forced farmers to sell livestock.|干旱迫使农民卖掉牲畜。
dairy farmer|奶农|/ˈdɛri ˈfɑrmər/|a farmer who produces milk|Dairy farmers oppose the trade deal.|奶农反对这项贸易协议。
supply management|供应管理制度|/səˈplaɪ ˈmænɪdʒmənt/|Canada's system controlling dairy, egg and poultry production|The U.S. wants Canada to end supply management.|美国希望加拿大取消供应管理制度。
fishing industry|渔业|/ˈfɪʃɪŋ ˈɪndəstri/|the business of catching and selling fish|The fishing industry is vital to Newfoundland.|渔业对纽芬兰至关重要。
EV battery|电动车电池|/ˌiˈvi ˈbætəri/|a battery that powers an electric vehicle|A new EV battery plant is opening in Ontario.|安大略省一家新的电动车电池厂即将投产。
charging station|充电站|/ˈtʃɑrdʒɪŋ ˈsteɪʃən/|a place to charge an electric car|There are more charging stations along the highway now.|现在高速公路沿线的充电站更多了。
carbon pricing|碳定价|/ˈkɑrbən ˈpraɪsɪŋ/|charging money for carbon pollution|Economists say carbon pricing cuts emissions.|经济学家说碳定价能减少排放。
cap and trade|总量管制与交易|/kæp ənd treɪd/|a system that limits pollution and lets companies trade permits|Quebec uses a cap-and-trade system.|魁北克采用总量管制与交易制度。
emissions target|减排目标|/ɪˈmɪʃənz ˈtɑrɡɪt/|a goal for reducing pollution|Canada is likely to miss its 2030 emissions target.|加拿大很可能达不到2030年减排目标。
climate policy|气候政策|/ˈklaɪmət ˈpɑləsi/|government plans to deal with climate change|The parties have very different climate policies.|各党的气候政策差别很大。
climate summit|气候峰会|/ˈklaɪmət ˈsʌmɪt/|an international meeting about climate change|World leaders gathered for the climate summit.|世界各国领导人齐聚气候峰会。
extreme weather|极端天气|/ɪkˈstrim ˈwɛðər/|very unusual and severe weather|Extreme weather is becoming more common.|极端天气越来越常见。
air tanker|灭火飞机|/ɛr ˈtæŋkər/|a plane that drops water or chemicals on fires|Air tankers were called in to fight the blaze.|灭火飞机被调来扑救大火。
fire ban|禁火令|/faɪər bæn/|a rule against open fires|A fire ban is in effect across the province.|全省实施禁火令。
flash flood|暴洪|/flæʃ flʌd/|a sudden flood after heavy rain|A flash flood swept cars off the road.|暴洪把汽车冲离了道路。
flood plain|洪泛区|/flʌd pleɪn/|low land near a river that often floods|Homes on the flood plain need insurance.|洪泛区的房屋需要保险。
sandbag|沙袋|/ˈsændˌbæɡ/|a bag of sand used to stop flood water|Volunteers filled sandbags all night.|志愿者整夜装沙袋。
drought conditions|干旱状况|/draʊt kənˈdɪʃənz/|a long period with very little rain|Most of Saskatchewan is under drought conditions.|萨斯喀彻温省大部分地区处于干旱状态。
crop failure|作物歉收|/krɑp ˈfeɪljər/|when crops do not grow well|The heat led to widespread crop failure.|高温导致大面积歉收。
water shortage|缺水|/ˈwɔtər ˈʃɔrtɪdʒ/|not enough water for people's needs|The town is facing a water shortage.|这个镇面临缺水。
sea level rise|海平面上升|/si ˈlɛvəl raɪz/|the ocean slowly getting higher|Sea level rise threatens coastal towns.|海平面上升威胁着沿海城镇。
coastal erosion|海岸侵蚀|/ˈkoʊstəl ɪˈroʊʒən/|the sea gradually wearing away the land|Coastal erosion is eating away at P.E.I.|海岸侵蚀正在蚕食爱德华王子岛。
heat dome|热穹顶|/hit doʊm/|a system that traps hot air over an area for days|The 2021 heat dome killed hundreds in B.C.|2021年的热穹顶在不列颠哥伦比亚省造成数百人死亡。
polar vortex|极地涡旋|/ˈpoʊlər ˈvɔrtɛks/|very cold Arctic air moving south|A polar vortex brought -40 temperatures.|极地涡旋带来零下四十度的低温。
cold snap|寒流|/koʊld snæp/|a short period of very cold weather|Bundle up for this week's cold snap.|这周有寒流，多穿点。
snowfall warning|降雪警报|/ˈsnoʊˌfɔl ˈwɔrnɪŋ/|a warning about heavy snow|A snowfall warning is in effect for Ottawa.|渥太华发布了降雪警报。
weather warning|天气警报|/ˈwɛðər ˈwɔrnɪŋ/|an official alert about dangerous weather|Check the weather warnings before you drive.|开车前查一下天气警报。
Environment Canada|加拿大环境部（气象部门）|/ɪnˈvaɪrənmənt ˈkænədə/|the federal department that issues weather forecasts|Environment Canada is calling for 20 cm of snow.|加拿大环境部预报将有20厘米降雪。
meteorologist|气象学家|/ˌmitiəˈrɑlədʒɪst/|a scientist who studies and forecasts weather|The meteorologist said the storm will hit tonight.|气象学家说暴风雪今晚到达。
forecaster|天气预报员|/ˈfɔrˌkæstər/|a person who predicts the weather|Forecasters expect a mild winter.|预报员预计今年冬天比较暖和。
health care system|医疗系统|/hɛlθ kɛr ˈsɪstəm/|the network of hospitals, doctors and services|Our health care system is under strain.|我们的医疗系统压力很大。
ER closure|急诊室关闭|/ˌiˈɑr ˈkloʊʒər/|an emergency room closing temporarily, often from staff shortages|Rural hospitals faced ER closures this summer.|今年夏天乡村医院的急诊室多次临时关闭。
nurse shortage|护士短缺|/nɜrs ˈʃɔrtɪdʒ/|not enough nurses|The nurse shortage is causing long waits.|护士短缺导致长时间等待。
doctor shortage|医生短缺|/ˈdɑktər ˈʃɔrtɪdʒ/|not enough doctors|Millions of Canadians don't have a family doctor because of the doctor shortage.|由于医生短缺，数百万加拿大人没有家庭医生。
wait list|轮候名单|/weɪt lɪst/|a list of people waiting for something|I'm on a wait list for a family doctor.|我在家庭医生的轮候名单上。
surgical backlog|手术积压|/ˈsɜrdʒɪkəl ˈbækˌlɔɡ/|surgeries waiting to be done|The province is trying to clear the surgical backlog.|该省正努力清理积压的手术。
long-term care|长期护理|/ˌlɔŋˈtɜrm kɛr/|care for people who can't live on their own, often seniors|My grandmother lives in a long-term care home.|我奶奶住在长期护理院。
home care|居家护理|/hoʊm kɛr/|health services given in a person's home|Home care helps seniors stay in their homes.|居家护理让老人能住在自己家里。
pharmacare|全民药保|/ˈfɑrməˌkɛr/|a public plan that pays for prescription drugs|The first phase of pharmacare covers diabetes drugs.|全民药保第一阶段覆盖糖尿病药物。
dental care|牙科护理|/ˈdɛntəl kɛr/|treatment of teeth|The new federal plan covers dental care for seniors.|新的联邦计划为老年人提供牙科保险。
addiction|成瘾|/əˈdɪkʃən/|being unable to stop using a drug or doing something|He is getting treatment for addiction.|他在接受戒瘾治疗。
safe supply|安全供应（毒品）|/seɪf səˈplaɪ/|providing prescribed drugs to users instead of street drugs|Safe supply programs are controversial.|安全供应项目颇具争议。
harm reduction|减害|/hɑrm rɪˈdʌkʃən/|policies that reduce the dangers of drug use|Supervised injection sites are a form of harm reduction.|监督注射点是一种减害措施。
decriminalization|非刑罪化|/diˌkrɪmɪnələˈzeɪʃən/|making something no longer a crime|B.C. ended its drug decriminalization pilot.|不列颠哥伦比亚省终止了毒品非刑罪化试点。
public health|公共卫生|/ˈpʌblɪk hɛlθ/|protecting the health of the whole population|Public health officials urged people to get vaccinated.|公共卫生官员敦促人们接种疫苗。
pandemic|大流行病|/pænˈdɛmɪk/|a disease spreading across the world|The pandemic changed how we work.|疫情改变了我们的工作方式。
measles|麻疹|/ˈmizəlz/|a very contagious disease with a red rash|Measles cases are rising in Ontario.|安大略省麻疹病例在增加。
flu season|流感季|/flu ˈsizən/|the time of year when many people get the flu|Flu season usually peaks in January.|流感季通常在一月达到高峰。
COVID-19|新冠肺炎|/ˌkoʊvɪd naɪnˈtin/|the disease caused by the coronavirus|COVID-19 vaccines are available at pharmacies.|药店可以接种新冠疫苗。
variant|变种|/ˈvɛriənt/|a new form of a virus|A new variant is spreading.|一种新变种正在传播。
vaccination rate|疫苗接种率|/ˌvæksəˈneɪʃən reɪt/|the percentage of people who are vaccinated|Vaccination rates among children have dropped.|儿童疫苗接种率下降了。
quarantine|隔离检疫|/ˈkwɔrənˌtin/|keeping people apart to stop disease spreading|Travellers had to quarantine for 14 days.|旅客需要隔离14天。
isolation|隔离；孤立|/ˌaɪsəˈleɪʃən/|being kept apart from others|Seniors suffered from isolation during lockdowns.|封锁期间老人饱受孤独之苦。
mask mandate|口罩令|/mæsk ˈmænˌdeɪt/|a rule requiring people to wear masks|The hospital brought back its mask mandate.|医院恢复了口罩令。
contact tracing|接触者追踪|/ˈkɑntækt ˈtreɪsɪŋ/|finding people who were near someone who is sick|Contact tracing helped slow the outbreak.|接触者追踪帮助减缓了疫情。
health officer|卫生官员|/hɛlθ ˈɔfɪsər/|an official responsible for public health|The provincial health officer gave an update.|省卫生官员通报了最新情况。
medical officer of health|卫生医官|/ˈmɛdɪkəl ˈɔfɪsər əv hɛlθ/|the doctor in charge of public health in a region|The medical officer of health declared an outbreak.|卫生医官宣布暴发疫情。
clinical trial|临床试验|/ˈklɪnɪkəl ˈtraɪəl/|a test of a new treatment on volunteers|The drug is in its final clinical trial.|该药正处于最后阶段的临床试验。
Health Canada|加拿大卫生部|/hɛlθ ˈkænədə/|the federal department responsible for health|Health Canada approved the new vaccine.|加拿大卫生部批准了新疫苗。
food recall|食品召回|/fud ˈriˌkɔl/|taking food products off shelves because they may be unsafe|There's a food recall on that brand of lettuce.|那个牌子的生菜正在召回。
listeria|李斯特菌|/lɪˈstɪriə/|bacteria that can cause serious food poisoning|The cheese was recalled due to listeria.|该奶酪因李斯特菌被召回。
salmonella|沙门氏菌|/ˌsælməˈnɛlə/|bacteria that cause food poisoning|Salmonella was found in the onions.|洋葱中检出沙门氏菌。
E. coli|大肠杆菌|/ˌi ˈkoʊlaɪ/|bacteria that can make people very sick|The daycare had an E. coli outbreak.|那家托儿所暴发了大肠杆菌感染。
contamination|污染|/kənˌtæməˈneɪʃən/|something becoming dirty or poisonous|Water contamination forced the town to boil water.|水源污染迫使镇民煮沸饮用水。
education system|教育体系|/ˌɛdʒəˈkeɪʃən ˈsɪstəm/|the network of schools and how they are run|Each province runs its own education system.|每个省都有自己的教育体系。
school board|学校教育局|/skul bɔrd/|the elected group that runs local public schools|The school board voted to close two schools.|教育局投票决定关闭两所学校。
teachers' union|教师工会|/ˈtitʃərz ˈjunjən/|an organization representing teachers|The teachers' union is negotiating a new contract.|教师工会正在谈判新合同。
post-secondary|高等教育的|/ˌpoʊstˈsɛkənˌdɛri/|education after high school, such as college or university|Post-secondary schools are facing budget cuts.|高校正面临预算削减。
enrolment|入学人数；注册|/ɪnˈroʊlmənt/|the number of students registered|Enrolment at the college dropped this fall.|这所学院今年秋季的入学人数下降。
graduation rate|毕业率|/ˌɡrædʒuˈeɪʃən reɪt/|the percentage of students who finish school|The high school graduation rate is rising.|高中毕业率在上升。
literacy|读写能力|/ˈlɪtərəsi/|the ability to read and write|The program improves adult literacy.|该项目提高成人读写能力。
numeracy|计算能力|/ˈnumərəsi/|the ability to work with numbers|Test scores show a drop in numeracy.|测试成绩显示计算能力下降。
transit system|公交系统|/ˈtrænzɪt ˈsɪstəm/|a city's buses, trains and subways|The transit system is underfunded.|公交系统资金不足。
public transit|公共交通|/ˈpʌblɪk ˈtrænzɪt/|buses and trains everyone can use|I take public transit to work.|我坐公共交通上班。
ridership|乘客量|/ˈraɪdərˌʃɪp/|the number of people using a transit service|Transit ridership is back to normal levels.|公交乘客量已恢复正常。
subway line|地铁线|/ˈsʌbˌweɪ laɪn/|a route of an underground railway|The new subway line opens next year.|新地铁线明年开通。
fare hike|票价上涨|/fɛr haɪk/|an increase in the cost of a ticket|Riders are angry about the fare hike.|乘客对票价上涨很不满。
bridge|桥|/brɪdʒ/|a structure that goes over a river or road|The bridge is closed for repairs.|这座桥正在封闭维修。
cost overrun|成本超支|/kɔst ˈoʊvərˌrʌn/|spending more than planned|The LRT project had huge cost overruns.|轻轨项目严重超支。
municipal election|市政选举|/mjuˈnɪsəpəl ɪˈlɛkʃən/|an election for mayor and city council|The municipal election is in October.|市政选举在十月举行。
property taxes|房产税|/ˈprɑpərti ˈtæksɪz/|yearly taxes paid on homes and land|Property taxes are going up 7%.|房产税将上涨7%。
budget vote|预算表决|/ˈbʌdʒɪt voʊt/|when councillors or MPs vote on a budget|Council passed the budget vote 15 to 10.|市议会以15比10通过预算。
police budget|警察预算|/pəˈlis ˈbʌdʒɪt/|the money a city spends on police|The police budget increased again.|警察预算再次增加。
police board|警务委员会|/pəˈlis bɔrd/|the group that oversees a city's police|The police board approved the new chief.|警务委员会批准了新局长人选。
public inquiry|公开调查|/ˈpʌblɪk ɪnˈkwaɪri/|an official investigation open to the public|The government called a public inquiry into the shooting.|政府就枪击事件启动公开调查。
royal commission|皇家调查委员会|/ˈrɔɪəl kəˈmɪʃən/|a major official investigation set up by government|A royal commission studied Indigenous issues.|一个皇家调查委员会研究了原住民问题。
judicial review|司法审查|/dʒuˈdɪʃəl rɪˈvju/|a court checking whether a government decision was legal|The group asked for a judicial review of the decision.|该团体请求对这个决定进行司法审查。
federal court|联邦法院|/ˈfɛdərəl kɔrt/|a court that handles cases involving federal laws|The Federal Court ruled on the immigration case.|联邦法院就该移民案作出裁决。
court ruling|法院裁决|/kɔrt ˈrulɪŋ/|a decision made by a court|The court ruling surprised many lawyers.|法院的裁决让许多律师感到意外。
landmark ruling|里程碑式裁决|/ˈlændˌmɑrk ˈrulɪŋ/|an important court decision that changes the law|The landmark ruling legalized same-sex marriage.|这项里程碑式的裁决使同性婚姻合法化。
class-action lawsuit|集体诉讼|/klæs ˈækʃən ˈlɔˌsut/|a lawsuit by a large group of people with the same complaint|Customers filed a class-action lawsuit against the bank.|客户对该银行提起集体诉讼。
settlement agreement|和解协议|/ˈsɛtəlmənt əˈɡrimənt/|a deal to end a legal dispute|The settlement agreement pays each victim $10,000.|和解协议向每位受害者赔偿一万元。
charges laid|提出指控|/ˈtʃɑrdʒɪz leɪd/|police formally accusing someone of a crime|No charges have been laid yet.|目前尚未提出任何指控。
criminal charges|刑事指控|/ˈkrɪmɪnəl ˈtʃɑrdʒɪz/|formal accusations of a crime|He faces several criminal charges.|他面临多项刑事指控。
first-degree murder|一级谋杀|/ˌfɜrstdɪˈɡri ˈmɜrdər/|a planned, deliberate killing|She was charged with first-degree murder.|她被控一级谋杀。
second-degree murder|二级谋杀|/ˌsɛkəndɪˈɡri ˈmɜrdər/|an intentional killing that was not planned|The jury found him guilty of second-degree murder.|陪审团裁定他二级谋杀罪成立。
attempted murder|谋杀未遂|/əˈtɛmptɪd ˈmɜrdər/|trying to kill someone|The suspect is charged with attempted murder.|嫌疑人被控谋杀未遂。
hit-and-run|肇事逃逸|/ˌhɪtənˈrʌn/|a crash where the driver leaves without stopping|Police are looking for the driver in a hit-and-run.|警方正在寻找肇事逃逸的司机。
fatal crash|致命车祸|/ˈfeɪtəl kræʃ/|a car accident in which someone dies|A fatal crash closed Highway 401.|一起致命车祸导致401高速封闭。
pileup|连环相撞|/ˈpaɪlˌʌp/|a crash involving many vehicles|Snow caused a 30-car pileup.|大雪导致30辆车连环相撞。
abduction|绑架；诱拐|/æbˈdʌkʃən/|taking a person away by force|An Amber Alert was issued after the abduction.|绑架发生后发布了安珀警报。
kidnapping|绑架|/ˈkɪdˌnæpɪŋ/|taking someone illegally and holding them|The kidnapping lasted three days.|这起绑架持续了三天。
human trafficking|人口贩卖|/ˈhjumən ˈtræfɪkɪŋ/|illegally moving people to force them to work|Police broke up a human trafficking ring.|警方捣毁了一个人口贩卖团伙。
organized crime|有组织犯罪|/ˈɔrɡəˌnaɪzd kraɪm/|crime run by powerful criminal groups|Car thefts are linked to organized crime.|汽车盗窃与有组织犯罪有关。
gang violence|帮派暴力|/ɡæŋ ˈvaɪələns/|violence between criminal groups|Gang violence is rising in Surrey.|素里的帮派暴力在增加。
firearms|枪支|/ˈfaɪərˌɑrmz/|guns|Police seized several illegal firearms.|警方缴获了几支非法枪支。
handgun ban|手枪禁令|/ˈhændˌɡʌn bæn/|a law stopping the sale of handguns|The federal handgun ban froze new sales.|联邦手枪禁令冻结了新的销售。
gun control|枪支管制|/ɡʌn kənˈtroʊl/|laws limiting who can own guns|Canada has stricter gun control than the U.S.|加拿大的枪支管制比美国严格。
border security|边境安全|/ˈbɔrdər sɪˈkjʊrəti/|protecting a country's borders|The government is spending more on border security.|政府正在增加边境安全开支。
smuggling|走私|/ˈsmʌɡəlɪŋ/|secretly moving goods or people across a border illegally|Smuggling of drugs and guns is a big problem.|毒品和枪支走私是个大问题。
drug bust|缉毒行动|/drʌɡ bʌst/|a police operation that seizes illegal drugs|The drug bust was the largest in the city's history.|这次缉毒行动是该市史上规模最大的。
seizure|没收；癫痫发作|/ˈsiʒər/|taking something by force or law, or a sudden fit|Customs made a record seizure of cocaine.|海关查获了创纪录的可卡因。
contraband|违禁品|/ˈkɑntrəˌbænd/|goods that are illegal to bring in or sell|Guards found contraband in the prison.|狱警在监狱里发现了违禁品。
counterfeit|假冒的|/ˈkaʊntərˌfɪt/|fake, made to look real|Police seized counterfeit handbags.|警方查获了假冒手袋。
phishing|网络钓鱼|/ˈfɪʃɪŋ/|fake emails or texts trying to steal your information|That text from the "CRA" was a phishing scam.|那条自称税务局的短信是钓鱼诈骗。
online scam|网络诈骗|/ˈɑnˌlaɪn skæm/|a dishonest trick to get money over the internet|Seniors are often targeted by online scams.|老年人常成为网络诈骗的目标。
fraudster|诈骗犯|/ˈfrɔdstər/|a person who cheats people out of money|The fraudster pretended to be a bank employee.|诈骗者冒充银行职员。
memorial|纪念碑；追悼会|/məˈmɔriəl/|something built or held to remember people who died|A memorial was held for the victims.|为遇难者举行了追悼会。
vigil|守夜悼念|/ˈvɪdʒəl/|a gathering, often with candles, to remember someone|Hundreds attended a candlelight vigil.|数百人参加了烛光悼念。
tribute|致敬；悼念|/ˈtrɪbjut/|something said or done to show respect|Fans paid tribute to the hockey legend.|球迷向这位冰球传奇致敬。
condolences|慰问；哀悼|/kənˈdoʊlənsɪz/|expressions of sympathy when someone dies|The prime minister offered his condolences.|总理表示哀悼。
mourners|哀悼者|/ˈmɔrnərz/|people who are grieving at a funeral|Mourners lined the streets.|哀悼的人群站满街道。
national holiday|全国假日|/ˈnæʃənəl ˈhɑləˌdeɪ/|a day off for the whole country|Canada Day is a national holiday.|加拿大国庆日是全国假日。
monarchy|君主制|/ˈmɑnərki/|a system with a king or queen as head of state|Canada is a constitutional monarchy.|加拿大是君主立宪制国家。
royal visit|王室访问|/ˈrɔɪəl ˈvɪzɪt/|a trip by a member of the royal family|The royal visit drew big crowds in Ottawa.|王室访问在渥太华吸引了大批民众。
federalism|联邦制|/ˈfɛdərəˌlɪzəm/|a system sharing power between national and provincial governments|Health care is a big issue in Canadian federalism.|医疗是加拿大联邦制中的大问题。
premiers' meeting|省长会议|/prɪˈmɪrz ˈmitɪŋ/|a meeting of all provincial and territorial leaders|The premiers' meeting focused on trade.|省长会议聚焦贸易问题。
health transfer|医疗转移支付|/hɛlθ ˈtrænsfər/|federal money given to provinces for health care|Provinces want a bigger health transfer.|各省希望增加医疗转移支付。
Quebec|魁北克|/kwɪˈbɛk/|Canada's largest province, mainly French-speaking|Quebec has its own pension plan.|魁北克有自己的养老金计划。
sovereigntist|主权派（魁独）|/ˈsɑvrəntɪst/|a person who wants Quebec to be independent|The sovereigntist party promised a referendum.|主权派政党承诺举行公投。
official languages|官方语言|/əˈfɪʃəl ˈlæŋɡwɪdʒɪz/|the languages recognized by government, English and French in Canada|Federal services are offered in both official languages.|联邦服务以两种官方语言提供。
Prairies|草原省份|/ˈprɛriz/|Alberta, Saskatchewan and Manitoba|Wheat is grown across the Prairies.|草原省份广泛种植小麦。
Maritimes|沿海省份|/ˈmærɪˌtaɪmz/|Nova Scotia, New Brunswick and Prince Edward Island|We drove through the Maritimes last summer.|去年夏天我们开车游览了沿海省份。
Atlantic Canada|大西洋加拿大|/ətˈlæntɪk ˈkænədə/|the four eastern provinces, including Newfoundland|Atlantic Canada was hit hard by the storm.|大西洋加拿大受到风暴重创。
Western Canada|加拿大西部|/ˈwɛstərn ˈkænədə/|B.C. and the Prairie provinces|Many people feel ignored in Western Canada.|加拿大西部许多人觉得受到忽视。
the North|北部地区|/ðə nɔrθ/|Canada's three territories and northern areas|Food prices in the North are very high.|北部地区食品价格很高。
downtown core|市中心核心区|/ˌdaʊnˈtaʊn kɔr/|the central business area of a city|Offices in the downtown core are half empty.|市中心核心区的写字楼空了一半。
foreign policy|外交政策|/ˈfɔrən ˈpɑləsi/|how a country deals with other countries|The new government changed its foreign policy.|新政府调整了外交政策。
trade talks|贸易谈判|/treɪd tɔks/|discussions between countries about trade rules|Trade talks with the U.S. resume next week.|与美国的贸易谈判下周恢复。
trade dispute|贸易争端|/treɪd dɪˈspjut/|a disagreement between countries over trade|The trade dispute hurt canola farmers.|这场贸易争端打击了油菜籽农户。
trade agreement|贸易协定|/treɪd əˈɡrimənt/|a deal between countries about trade|The trade agreement removes most tariffs.|这项贸易协定取消了大部分关税。
negotiations|谈判|/nɪˌɡoʊʃiˈeɪʃənz/|formal discussions to reach an agreement|Negotiations broke down late last night.|谈判昨晚深夜破裂。
negotiator|谈判代表|/nɪˈɡoʊʃiˌeɪtər/|a person who negotiates for a group|Canada's chief negotiator flew to Washington.|加拿大首席谈判代表飞往华盛顿。
impasse|僵局|/ˈɪmpæs/|a situation where no progress is possible|Talks between the union and the city reached an impasse.|工会与市政府的谈判陷入僵局。
showdown|摊牌；最后较量|/ˈʃoʊˌdaʊn/|a final confrontation to settle a dispute|A showdown over the budget is expected.|预计双方将在预算问题上摊牌。
standoff|僵持|/ˈstændˌɔf/|a situation where neither side will give in|Police ended the standoff peacefully.|警方和平结束了这场对峙。
unrest|动荡|/ʌnˈrɛst/|angry protests or violence in a society|There is growing political unrest.|政治动荡日益加剧。
march|游行|/mɑrtʃ/|a walk by a large group to protest or support something|Thousands joined the climate march.|数千人参加了气候游行。
tear gas|催泪瓦斯|/tɪr ɡæs/|a gas that makes your eyes sting, used by police|Police fired tear gas at the crowd.|警察向人群发射催泪瓦斯。
martial law|戒严|/ˈmɑrʃəl lɔ/|military control of a country in an emergency|The president declared martial law.|总统宣布戒严。
coup|政变|/ku/|a sudden illegal seizure of government power|The army took power in a coup.|军队通过政变夺取政权。
regime|政权|/rəˈʒim/|a government, especially one not chosen fairly|The regime cracked down on protests.|该政权镇压了抗议活动。
dictator|独裁者|/ˈdɪkˌteɪtər/|a ruler with total power|The dictator ruled for 30 years.|这位独裁者统治了30年。
authoritarian|威权的|/əˌθɔrɪˈtɛriən/|demanding total obedience to those in power|The country is becoming more authoritarian.|这个国家正变得越来越威权。
democracy|民主|/dɪˈmɑkrəsi/|a system where people choose their government|Voting is a key part of democracy.|投票是民主的关键部分。
election interference|干预选举|/ɪˈlɛkʃən ˌɪntərˈfɪrəns/|attempts by others to influence an election unfairly|The inquiry examined election interference by foreign states.|调查审视了外国干预选举的问题。
foreign agent|外国代理人|/ˈfɔrən ˈeɪdʒənt/|a person secretly working for another country|The new law creates a foreign agent registry.|新法律设立了外国代理人登记册。
intelligence agency|情报机构|/ɪnˈtɛlɪdʒəns ˈeɪdʒənsi/|a government organization that gathers secret information|CSIS is Canada's intelligence agency.|加拿大安全情报局是加拿大的情报机构。
spy|间谍|/spaɪ/|a person who secretly collects information for another country|The engineer was accused of being a spy.|该工程师被控为间谍。
classified|机密的|/ˈklæsəˌfaɪd/|officially secret|The documents were classified.|这些文件属于机密。
top secret|绝密|/tɑp ˈsikrɪt/|the highest level of secret|The report was marked top secret.|该报告被标为绝密。
cybersecurity|网络安全|/ˌsaɪbərsɪˈkjʊrəti/|protecting computers and networks from attack|Banks invest heavily in cybersecurity.|银行在网络安全上投入巨大。
critical infrastructure|关键基础设施|/ˈkrɪtɪkəl ˈɪnfrəˌstrʌktʃər/|systems essential to society, like power and water|Hackers targeted critical infrastructure.|黑客把目标对准了关键基础设施。
glitch|小故障|/ɡlɪtʃ/|a small problem that stops something working properly|A glitch delayed paycheques for thousands.|一个小故障导致数千人的工资延迟发放。
system failure|系统故障|/ˈsɪstəm ˈfeɪljər/|when a computer or network stops working|A system failure grounded all flights.|系统故障导致所有航班停飞。
tech outage|技术故障导致的服务中断|/tɛk ˈaʊtɪdʒ/|when a technology service stops working for many users|The tech outage hit banks and airlines.|这次技术故障波及银行和航空公司。
influencer|网红|/ˈɪnfluənsər/|a person who affects others' opinions through social media|The influencer has a million followers.|这位网红有一百万粉丝。
viral|迅速传播的|/ˈvaɪrəl/|spreading quickly online|The video went viral overnight.|这段视频一夜之间火遍网络。
AI regulation|人工智能监管|/ˌeɪˈaɪ ˌrɛɡjəˈleɪʃən/|rules controlling how artificial intelligence is used|Ottawa is working on AI regulation.|渥太华正在制定人工智能监管规定。
deepfake|深度伪造|/ˈdipˌfeɪk/|a fake video or audio made with AI|A deepfake of the prime minister spread online.|一段总理的深度伪造视频在网上流传。
privacy commissioner|隐私专员|/ˈpraɪvəsi kəˈmɪʃənər/|an official who protects people's personal information|The privacy commissioner is investigating the data breach.|隐私专员正在调查这起数据泄露。
personal data|个人数据|/ˈpɜrsənəl ˈdeɪtə/|information about a specific person|The app collects too much personal data.|这款应用收集了太多个人数据。
`);

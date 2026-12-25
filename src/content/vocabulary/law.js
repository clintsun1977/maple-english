import { parseCards } from "../parse.js";

// 扩充：新闻（政治、经济、法律）
export default parseCards("news", `
byelection|补选|/ˈbaɪɪˌlɛkʃən/|an election held to fill a seat that became empty|A byelection will be held in the riding next month.|该选区下个月将举行补选。
filibuster|冗长发言阻挠议事|/ˈfɪlɪˌbʌstər/|a long speech made to delay a vote|The opposition tried to filibuster the bill.|反对党试图用冗长发言拖延这项法案。
indictment|起诉书；控告|/ɪnˈdaɪtmənt/|a formal charge of a serious crime|The indictment lists six charges.|起诉书列出了六项罪名。
asylum|政治庇护|/əˈsaɪləm/|protection given by a country to people fleeing danger|The family applied for asylum in Canada.|这家人在加拿大申请了庇护。
sanction|制裁；批准|/ˈsæŋkʃən/|an official penalty against a country, or official approval|Canada announced new sanctions on the regime.|加拿大宣布对该政权实施新的制裁。
lobbyist|说客|/ˈlɑbiɪst/|a person paid to influence politicians|Oil industry lobbyists met with the minister.|石油行业的说客与部长会面。
backbencher|普通议员|/ˈbækˌbɛntʃər/|a member of Parliament who is not a minister|Several backbenchers voted against the party.|几名普通议员投票反对本党。
prorogue|休会（议会）|/proʊˈroʊɡ/|to end a session of Parliament without dissolving it|The prime minister asked to prorogue Parliament.|总理请求议会休会。
non-confidence|不信任（案）|/ˌnɑnˈkɑnfɪdəns/|a vote showing Parliament no longer supports the government|The government could fall in a non-confidence vote.|政府可能在不信任投票中倒台。
pundit|评论员；专家|/ˈpʌndɪt/|an expert who gives opinions in the media|Political pundits predicted a close race.|政治评论员预测选情胶着。
pollster|民调专家|/ˈpoʊlstər/|a person or company that conducts opinion polls|Pollsters say the parties are tied.|民调专家说两党支持率持平。
swing riding|摇摆选区|/swɪŋ ˈraɪdɪŋ/|an electoral district that could be won by either party|Leaders spent the last week in swing ridings.|党魁们最后一周都在摇摆选区拉票。
recount|重新计票|/ˈriˌkaʊnt/|a second count of votes|The close result triggered an automatic recount.|结果太接近，自动启动了重新计票。
ballot box|投票箱|/ˈbælət bɑks/|a box where votes are placed|Voters will decide at the ballot box.|选民将在投票箱前作出决定。
ombudsman|申诉专员|/ˈɑmbʊdzmən/|an official who investigates complaints against organizations|You can file a complaint with the provincial ombudsman.|你可以向省申诉专员投诉。
auditor general|审计长|/ˈɔdɪtər ˈdʒɛnərəl/|the official who checks government spending|The auditor general criticized the program's costs.|审计长批评了该项目的花费。
subpoena|传票|/səˈpinə/|a legal order to appear in court|The committee issued a subpoena for the documents.|委员会发出传票要求提交文件。
whistleblower|举报人|/ˈwɪsəlˌbloʊər/|a person who reveals wrongdoing inside an organization|A whistleblower exposed the safety problems.|一名举报人揭露了安全问题。
impeachment|弹劾|/ɪmˈpitʃmənt/|a formal process to remove an official from office|The impeachment trial begins next week.|弹劾审判下周开始。
clause|条款|/klɔz/|a section of a legal document|There is a clause that allows early cancellation.|有一条允许提前取消的条款。
statute|法令；成文法|/ˈstætʃut/|a written law passed by a legislature|The statute was updated in 2020.|这项法令在2020年更新过。
bylaw|地方法规|/ˈbaɪˌlɔ/|a rule made by a city or local government|A new bylaw bans fireworks in parks.|一项新的地方法规禁止在公园燃放烟花。
ordinance|条例|/ˈɔrdənəns/|an official rule made by a local government|The city passed an ordinance on short-term rentals.|市政府通过了短租条例。
deregulation|放松管制|/diˌrɛɡjəˈleɪʃən/|removing government rules from an industry|Airline deregulation lowered ticket prices.|航空业放松管制降低了票价。
privatization|私有化|/ˌpraɪvətəˈzeɪʃən/|selling a public service to private companies|Unions oppose the privatization of health care.|工会反对医疗私有化。
nationalization|国有化|/ˌnæʃənələˈzeɪʃən/|taking private companies under government control|The party proposed nationalization of the railway.|该党提议将铁路国有化。
austerity|紧缩政策|/ɔˈstɛrəti/|strict cuts to government spending|Austerity measures led to protests.|紧缩措施引发了抗议。
debt ceiling|债务上限|/dɛt ˈsilɪŋ/|the legal limit on how much a government can borrow|Congress raised the debt ceiling at the last minute.|国会在最后一刻提高了债务上限。
monetary|货币的|/ˈmɑnəˌtɛri/|relating to money and the money supply|The central bank sets monetary policy.|央行制定货币政策。
stagnation|停滞|/stæɡˈneɪʃən/|a period with no growth or change|Economists warn of wage stagnation.|经济学家警告工资停滞。
bailout|紧急救助|/ˈbeɪlˌaʊt/|money given to save a failing company or country|The airline asked for a government bailout.|航空公司请求政府紧急救助。
inflationary|通胀的|/ɪnˈfleɪʃəˌnɛri/|causing prices to rise|Critics say the spending is inflationary.|批评者说这笔开支会推高通胀。
deflation|通货紧缩|/dɪˈfleɪʃən/|a general fall in prices|Deflation can hurt the economy too.|通货紧缩也会伤害经济。
zoning|区域规划|/ˈzoʊnɪŋ/|rules about how land in an area can be used|The city changed zoning rules to allow more homes.|市政府修改了区域规划以允许建更多住房。
densification|增加密度|/ˌdɛnsɪfɪˈkeɪʃən/|building more housing in an existing area|Densification is one answer to the housing crisis.|提高居住密度是解决住房危机的办法之一。
living wage|生活工资|/ˈlɪvɪŋ weɪdʒ/|pay high enough to cover basic living costs|The living wage in Toronto is over $25 an hour.|多伦多的生活工资超过每小时25元。
strike action|罢工行动|/straɪk ˈækʃən/|workers refusing to work as a protest|Teachers voted in favour of strike action.|教师们投票赞成罢工。
pension plan|养老金计划|/ˈpɛnʃən plæn/|a program that pays money after retirement|The Canada Pension Plan is changing next year.|加拿大养老金计划明年将有调整。
old age security|老年保障金|/oʊld eɪdʒ sɪˈkjʊrəti/|a monthly government payment for seniors|Old Age Security payments rise with inflation.|老年保障金随通胀上调。
child benefit|儿童福利金|/tʃaɪld ˈbɛnəfɪt/|monthly money given to families with children|The Canada Child Benefit is tax-free.|加拿大儿童福利金免税。
levy|征税；税款|/ˈlɛvi/|a tax or fee, or to impose one|The city will levy a new tax on vacant homes.|市政府将对空置房屋征收新税。
excise tax|消费税；货物税|/ˈɛksaɪz tæks/|a tax on specific goods like fuel or alcohol|The excise tax on alcohol goes up every April.|酒类货物税每年四月上调。
tariff war|关税战|/ˈtærɪf wɔr/|countries raising taxes on each other's goods|A tariff war would hurt both economies.|关税战会伤害两国经济。
diplomacy|外交|/dɪˈploʊməsi/|managing relations between countries|The crisis was solved through quiet diplomacy.|这场危机通过低调外交得以解决。
envoy|特使|/ˈɛnvɔɪ/|an official sent to represent a government|A special envoy was sent to the region.|一名特使被派往该地区。
accord|协定|/əˈkɔrd/|a formal agreement|The countries signed a climate accord.|各国签署了气候协定。
alliance|联盟|/əˈlaɪəns/|an agreement between countries to work together|The military alliance meets in Brussels.|该军事联盟在布鲁塞尔开会。
territorial|领土的|/ˌtɛrəˈtɔriəl/|relating to land owned by a country|The two nations have a territorial dispute.|两国存在领土争端。
border crossing|过境口岸|/ˈbɔrdər ˈkrɔsɪŋ/|a place where you cross from one country to another|There were long lineups at the border crossing.|过境口岸排起了长队。
checkpoint|检查站|/ˈtʃɛkˌpɔɪnt/|a place where people or vehicles are stopped and checked|Police set up a checkpoint for drunk drivers.|警方设立了查酒驾的检查站。
deportation|驱逐出境|/ˌdipɔrˈteɪʃən/|forcing someone to leave a country|He faces deportation after his visa expired.|签证过期后他面临被驱逐出境。
detention|拘留|/dɪˈtɛnʃən/|being held by authorities|Two men remain in detention.|两名男子仍被拘留。
extradition|引渡|/ˌɛkstrəˈdɪʃən/|sending a suspect to another country for trial|The U.S. requested her extradition.|美国要求引渡她。
interference|干预；干扰|/ˌɪntərˈfɪrəns/|getting involved in something without permission|The report looked at foreign interference in elections.|报告调查了外国干预选举的问题。
propaganda|宣传（贬）|/ˌprɑpəˈɡændə/|information used to promote a political view, often false|The video was dismissed as propaganda.|这段视频被斥为宣传品。
censorship|审查制度|/ˈsɛnsərˌʃɪp/|stopping people from publishing or saying certain things|Journalists protested against censorship.|记者们抗议审查制度。
ransomware|勒索软件|/ˈrænsəmˌwɛr/|malicious software that locks files until money is paid|A ransomware attack shut down the hospital's computers.|一次勒索软件攻击让医院电脑瘫痪。
encryption|加密|/ɪnˈkrɪpʃən/|turning data into a secret code|The app uses end-to-end encryption.|这款应用使用端到端加密。
algorithm|算法|/ˈælɡəˌrɪðəm/|a set of steps a computer follows to solve a problem|The algorithm decides what videos you see.|算法决定你能看到哪些视频。
chatbot|聊天机器人|/ˈtʃætˌbɑt/|a computer program that talks with people|The bank uses a chatbot to answer questions.|银行用聊天机器人回答问题。
antitrust|反垄断的|/ˌæntiˈtrʌst/|relating to laws that stop companies from controlling a market|Regulators launched an antitrust investigation.|监管机构启动了反垄断调查。
dividend|股息|/ˈdɪvɪˌdɛnd/|a share of profits paid to shareholders|The bank raised its quarterly dividend.|该银行提高了季度股息。
quarterly|季度的|/ˈkwɔrtərli/|happening every three months|The company released its quarterly results.|公司公布了季度业绩。
outlook|前景|/ˈaʊtˌlʊk/|what is expected to happen in the future|The economic outlook remains uncertain.|经济前景依然不明朗。
volatility|波动性|/ˌvɑləˈtɪləti/|sudden and frequent changes|Market volatility worried investors.|市场波动让投资者担忧。
bear market|熊市|/bɛr ˈmɑrkɪt/|a period when stock prices fall a lot|Some analysts fear a bear market.|一些分析师担心会出现熊市。
bull market|牛市|/bʊl ˈmɑrkɪt/|a period when stock prices rise steadily|The bull market lasted ten years.|那轮牛市持续了十年。
stock exchange|证券交易所|/stɑk ɪksˈtʃeɪndʒ/|a place where shares are bought and sold|The company is listed on the Toronto Stock Exchange.|该公司在多伦多证券交易所上市。
tumble|暴跌|/ˈtʌmbəl/|to fall suddenly|Oil prices tumbled after the announcement.|消息公布后油价暴跌。
slump|下滑；萧条|/slʌmp/|a sudden fall in value or activity|Home sales are in a slump.|房屋销售陷入低迷。
insolvency|无力偿债|/ɪnˈsɑlvənsi/|not having enough money to pay debts|Consumer insolvencies rose last year.|去年个人无力偿债案件增加。
creditor|债权人|/ˈkrɛdɪtər/|a person or company owed money|The company owes its creditors millions.|公司欠债权人数百万元。
lender|贷款方|/ˈlɛndər/|a bank or person that lends money|Lenders are tightening mortgage rules.|贷款机构正在收紧按揭规定。
loan default|贷款违约|/loʊn dɪˈfɔlt/|failing to repay a loan|Loan defaults are rising among small businesses.|小企业贷款违约增多。
foreclosure|止赎；收回抵押房|/fɔrˈkloʊʒər/|when a bank takes a home because the mortgage wasn't paid|The family lost their house to foreclosure.|这家人的房子被银行收回了。
consumer debt|消费者债务|/kənˈsumər dɛt/|money people owe on cards, loans and lines of credit|Canadian consumer debt hit a record high.|加拿大消费者债务创下新高。
credit rating|信用评级|/ˈkrɛdɪt ˈreɪtɪŋ/|a score showing how likely someone is to repay debt|The province's credit rating was downgraded.|该省的信用评级被下调。
venture capital|风险投资|/ˈvɛntʃər ˈkæpɪtəl/|money invested in new businesses|The startup raised $10 million in venture capital.|这家初创公司获得了一千万元风险投资。
cryptocurrency|加密货币|/ˈkrɪptoʊˌkɜrənsi/|digital money such as Bitcoin|He lost money investing in cryptocurrency.|他投资加密货币亏了钱。
money laundering|洗钱|/ˈmʌni ˈlɔndərɪŋ/|hiding the source of illegal money|Casinos were used for money laundering.|赌场被用来洗钱。
embezzlement|侵吞公款|/ɪmˈbɛzəlmənt/|stealing money you were trusted to manage|The treasurer was charged with embezzlement.|财务主管被控侵吞公款。
bribery|贿赂|/ˈbraɪbəri/|giving money to someone to influence them illegally|The official was found guilty of bribery.|该官员被判受贿罪成立。
indicted|被起诉的|/ɪnˈdaɪtɪd/|formally charged with a serious crime|The former CEO was indicted on fraud charges.|前首席执行官被控欺诈。
plead guilty|认罪|/plid ˈɡɪlti/|to admit in court that you committed a crime|The driver pleaded guilty to dangerous driving.|司机承认危险驾驶罪。
acquitted|被宣告无罪|/əˈkwɪtɪd/|found not guilty by a court|The accused was acquitted of all charges.|被告所有罪名均被宣告不成立。
convicted|被定罪的|/kənˈvɪktɪd/|found guilty of a crime by a court|He was convicted of robbery.|他被判抢劫罪成立。
sentenced|被判刑的|/ˈsɛntənst/|given a punishment by a judge|She was sentenced to three years in prison.|她被判入狱三年。
Crown prosecutor|检察官（加拿大）|/kraʊn ˈprɑsɪˌkjutər/|a lawyer who represents the government in criminal cases|The Crown prosecutor asked for a longer sentence.|检察官要求判处更长刑期。
alibi|不在场证明|/ˈæləˌbaɪ/|proof that you were somewhere else when a crime happened|His friend confirmed his alibi.|他的朋友证实了他不在场。
carjacking|劫车|/ˈkɑrˌdʒækɪŋ/|stealing a car from its driver by force|Police are seeing more carjackings in the GTA.|警方发现大多伦多地区的劫车案增多。
fugitive|逃犯|/ˈfjudʒətɪv/|a person running away from the police|The fugitive was caught in Alberta.|逃犯在阿尔伯塔被抓获。
manhunt|大搜捕|/ˈmænˌhʌnt/|a large search for a criminal|A manhunt is underway for the suspect.|警方正在大规模搜捕嫌犯。
arrest warrant|逮捕令|/əˈrɛst ˈwɔrənt/|a legal document allowing police to arrest someone|A Canada-wide arrest warrant was issued.|警方发布了全国通缉令。
police chief|警察局长|/pəˈlis tʃif/|the head of a police force|The police chief spoke at a news conference.|警察局长在新闻发布会上讲话。
forensic|法医的；刑侦的|/fəˈrɛnzɪk/|relating to scientific methods used to solve crimes|Forensic experts examined the scene.|法医专家勘查了现场。
inquest|死因调查|/ˈɪnkwɛst/|an official investigation into a death|A coroner's inquest will look at the deaths.|验尸官将对这些死亡进行死因调查。
public safety|公共安全|/ˈpʌblɪk ˈseɪfti/|protecting people from danger and crime|The minister of public safety announced new measures.|公共安全部长宣布了新措施。
emergency alert|紧急警报|/ɪˈmɜrdʒənsi əˈlɜrt/|an urgent warning sent to phones and TVs|An emergency alert woke everyone up at 3 a.m.|一条紧急警报凌晨三点把大家吵醒。
first responder|第一响应人员|/fɜrst rɪˈspɑndər/|police, firefighters or paramedics who arrive first|First responders worked through the night.|救援人员连夜工作。
search and rescue|搜救|/sɜrtʃ ənd ˈrɛskju/|finding and saving people who are lost or in danger|Search and rescue found the hikers safe.|搜救队找到了平安无事的徒步者。
avalanche|雪崩|/ˈævəˌlæntʃ/|a large amount of snow falling down a mountain|Two skiers were caught in an avalanche.|两名滑雪者遭遇雪崩。
mudslide|泥石流|/ˈmʌdˌslaɪd/|a mass of wet earth sliding down a hill|A mudslide closed the highway.|泥石流导致公路封闭。
storm surge|风暴潮|/stɔrm sɜrdʒ/|a rise in sea level caused by a storm|The storm surge flooded coastal homes.|风暴潮淹没了沿海房屋。
ice storm|冰暴|/aɪs stɔrm/|a storm that covers everything in ice|The ice storm knocked out power for days.|冰暴导致停电数日。
heat warning|高温警报|/hit ˈwɔrnɪŋ/|an official warning about very hot weather|A heat warning is in effect for Montreal.|蒙特利尔发布了高温警报。
smoke advisory|烟雾警告|/smoʊk ədˈvaɪzəri/|a warning about wildfire smoke in the air|A smoke advisory was issued for Calgary.|卡尔加里发布了烟雾警告。
boil-water advisory|煮沸饮用水通告|/bɔɪl ˈwɔtər ədˈvaɪzəri/|a notice telling people to boil tap water before drinking|Some First Nations have had boil-water advisories for years.|一些原住民社区多年来一直处于煮沸饮用水通告下。
solar panel|太阳能板|/ˈsoʊlər ˈpænəl/|a device that turns sunlight into electricity|They installed solar panels on the roof.|他们在屋顶装了太阳能板。
wind turbine|风力涡轮机|/wɪnd ˈtɜrbaɪn/|a tall machine that makes electricity from wind|New wind turbines were built near the lake.|湖边新建了一批风力涡轮机。
hydroelectric|水力发电的|/ˌhaɪdroʊɪˈlɛktrɪk/|producing electricity from moving water|Quebec gets most of its power from hydroelectric dams.|魁北克大部分电力来自水电站。
nuclear power|核电|/ˈnukliər ˈpaʊər/|electricity made from nuclear reactions|Ontario relies heavily on nuclear power.|安大略省高度依赖核电。
fossil fuel|化石燃料|/ˈfɑsəl ˈfjuəl/|fuel such as coal, oil or gas|We need to reduce our use of fossil fuels.|我们需要减少使用化石燃料。
natural gas|天然气|/ˈnætʃərəl ɡæs/|a gas burned for heating and energy|Most homes here are heated with natural gas.|这里大多数房子用天然气取暖。
LNG|液化天然气|/ˌɛl ɛn ˈdʒi/|liquefied natural gas, shipped by tanker|B.C. is building a new LNG terminal.|不列颠哥伦比亚省正在建新的液化天然气码头。
fracking|水力压裂|/ˈfrækɪŋ/|getting oil or gas by forcing liquid into rock|Some provinces have banned fracking.|一些省份已禁止水力压裂。
oil spill|石油泄漏|/ɔɪl spɪl/|oil leaking into water or land|The oil spill harmed local wildlife.|石油泄漏伤害了当地野生动物。
biodiversity|生物多样性|/ˌbaɪoʊdaɪˈvɜrsəti/|the variety of living things in an area|Wetlands are important for biodiversity.|湿地对生物多样性很重要。
endangered species|濒危物种|/ɪnˈdeɪndʒərd ˈspiʃiz/|a type of animal or plant at risk of disappearing|The caribou is now an endangered species in some areas.|驯鹿在某些地区已成为濒危物种。
habitat|栖息地|/ˈhæbɪˌtæt/|the natural home of an animal or plant|Logging is destroying the owls' habitat.|伐木正在破坏猫头鹰的栖息地。
deforestation|森林砍伐|/diˌfɔrəˈsteɪʃən/|cutting down large areas of forest|Deforestation adds to climate change.|森林砍伐加剧了气候变化。
logging|伐木业|/ˈlɔɡɪŋ/|cutting down trees for wood|Logging is a major industry in B.C.|伐木业是不列颠哥伦比亚省的主要产业。
fisheries|渔业|/ˈfɪʃəriz/|the business of catching fish|The fisheries minister closed the cod season.|渔业部长关闭了鳕鱼捕捞季。
quota|配额|/ˈkwoʊtə/|a fixed limit on an amount|Each boat has a fishing quota.|每艘船都有捕鱼配额。
permafrost|永久冻土|/ˈpɜrməˌfrɔst/|ground that stays frozen all year|Melting permafrost is damaging northern roads.|永久冻土融化正在破坏北方道路。
sea ice|海冰|/si aɪs/|frozen sea water|Arctic sea ice is shrinking every year.|北极海冰每年都在减少。
Arctic|北极（的）|/ˈɑrktɪk/|the very cold region around the North Pole|Climate change is warming the Arctic fastest.|气候变化让北极变暖最快。
residential school|寄宿学校（原住民）|/ˌrɛzɪˈdɛnʃəl skul/|schools that forced Indigenous children away from their families|Survivors of residential schools shared their stories.|寄宿学校的幸存者讲述了他们的经历。
treaty rights|条约权利|/ˈtriti raɪts/|rights promised to First Nations in treaties|The court upheld their treaty rights to hunt.|法院维护了他们依条约享有的狩猎权。
self-government|自治|/ˌsɛlfˈɡʌvərnmənt/|a group governing itself|The agreement gives the nation self-government.|该协议赋予这个部族自治权。
band council|部落议会|/bænd ˈkaʊnsəl/|the elected government of a First Nation|The band council approved the project.|部落议会批准了该项目。
truth commission|真相委员会|/truθ kəˈmɪʃən/|a group set up to investigate past injustices|The Truth and Reconciliation Commission made 94 calls to action.|真相与和解委员会提出了94项行动呼吁。
plaintiff|原告|/ˈpleɪntɪf/|a person who brings a case to court|The plaintiff is asking for $2 million.|原告索赔两百万元。
defendant|被告|/dɪˈfɛndənt/|a person accused or sued in court|The defendant denied the claims.|被告否认了这些指控。
damages|损害赔偿金|/ˈdæmɪdʒɪz/|money paid for harm or loss|The court awarded her $50,000 in damages.|法院判给她五万元赔偿金。
injunction|禁令|/ɪnˈdʒʌŋkʃən/|a court order stopping someone from doing something|The company got an injunction against the protesters.|公司获得了针对抗议者的禁令。
charter rights|宪章权利|/ˈtʃɑrtər raɪts/|rights protected by the Canadian Charter of Rights and Freedoms|The law was found to violate charter rights.|该法律被裁定侵犯宪章权利。
freedom of speech|言论自由|/ˈfridəm əv spitʃ/|the right to say what you think|Freedom of speech has limits, such as hate speech.|言论自由也有限度，例如仇恨言论。
civil liberties|公民自由|/ˈsɪvəl ˈlɪbərtiz/|basic rights such as free speech and privacy|Civil liberties groups criticized the new law.|公民自由团体批评这项新法律。
equity|公平；股权|/ˈɛkwəti/|fairness, or ownership value in a home or company|The plan aims to improve pay equity.|该计划旨在改善薪酬公平。
inclusion|包容|/ɪnˈkluʒən/|making sure everyone is accepted and involved|The school promotes diversity and inclusion.|学校提倡多元与包容。
accessibility|无障碍；可达性|/əkˌsɛsəˈbɪləti/|being easy for everyone, including disabled people, to use|The new station improves accessibility with elevators.|新车站装了电梯，提高了无障碍水平。
gender gap|性别差距|/ˈdʒɛndər ɡæp/|a difference between men and women|The gender gap in science jobs is narrowing.|理工科岗位的性别差距正在缩小。
pay gap|薪酬差距|/peɪ ɡæp/|a difference in earnings between groups|Women still face a pay gap.|女性仍面临薪酬差距。
misconduct|不当行为|/mɪsˈkɑndʌkt/|bad or unacceptable behaviour by a professional|The officer was suspended for misconduct.|该警员因不当行为被停职。
accusation|指控|/ˌækjəˈzeɪʃən/|a claim that someone did something wrong|He denied the accusations.|他否认了这些指控。
denial|否认|/dɪˈnaɪəl/|saying that something is not true|The company issued a firm denial.|公司发表了坚决否认的声明。
press release|新闻稿|/prɛs rɪˈlis/|an official statement given to the media|The ministry announced the funding in a press release.|该部门通过新闻稿宣布了这笔资金。
breaking news|突发新闻|/ˈbreɪkɪŋ nuz/|news about something happening right now|We interrupt this program for breaking news.|我们插播一条突发新闻。
anchor|新闻主播|/ˈæŋkər/|the main presenter of a news program|The anchor introduced the next story.|主播介绍了下一条新闻。
correspondent|驻外记者；通讯员|/ˌkɔrəˈspɑndənt/|a journalist who reports from a particular place|Our Washington correspondent has more.|我们驻华盛顿记者带来更多报道。
reporter|记者|/rɪˈpɔrtər/|a person who collects and reports news|A reporter asked the mayor about the budget.|一位记者就预算问题询问市长。
editorial|社论|/ˌɛdɪˈtɔriəl/|an article giving the newspaper's opinion|The editorial criticized the decision.|社论批评了这个决定。
op-ed|专栏评论文章|/ˌɑpˈɛd/|an opinion article written by someone outside the newspaper|She wrote an op-ed about housing costs.|她写了一篇关于住房成本的评论文章。
columnist|专栏作家|/ˈkɑləmnɪst/|a writer with a regular article in a newspaper|The columnist writes about politics every Saturday.|这位专栏作家每周六写政治评论。
podcast|播客|/ˈpɑdˌkæst/|an audio program you can download or stream|I listen to a news podcast on my commute.|我通勤时听新闻播客。
viewership|收视人数|/ˈvjuərʃɪp/|the number of people watching a program|Viewership of the final hit a record.|决赛的收视人数创下纪录。
ratings|收视率；评级|/ˈreɪtɪŋz/|measures of how many people watch, or scores|The show's ratings dropped this season.|这部剧本季的收视率下滑了。
census|人口普查|/ˈsɛnsəs/|an official count of a country's population|The census shows Canada's population is growing fast.|人口普查显示加拿大人口增长很快。
population growth|人口增长|/ˌpɑpjəˈleɪʃən ɡroʊθ/|an increase in the number of people|Population growth is putting pressure on housing.|人口增长给住房带来压力。
birth rate|出生率|/bɜrθ reɪt/|the number of babies born per year|Canada's birth rate is at a record low.|加拿大的出生率创历史新低。
immigration levels|移民目标人数|/ˌɪmɪˈɡreɪʃən ˈlɛvəlz/|the number of immigrants a country plans to accept|The government lowered its immigration levels.|政府降低了移民目标人数。
temporary resident|临时居民|/ˈtɛmpəˌrɛri ˈrɛzɪdənt/|a person allowed to stay in a country for a limited time|Temporary residents include students and workers.|临时居民包括学生和劳工。
international student|国际学生|/ˌɪntərˈnæʃənəl ˈstudənt/|a student studying in a foreign country|The college depends on international students.|这所学院依赖国际学生。
work permit|工作许可|/wɜrk ˈpɜrmɪt/|a document allowing a foreigner to work|She is waiting for her work permit renewal.|她在等工作许可续签。
study permit|学习许可|/ˈstʌdi ˈpɜrmɪt/|a document allowing a foreigner to study|Study permits are now capped.|学习许可现在有了上限。
visa|签证|/ˈvizə/|an official mark allowing you to enter a country|Do I need a visa to visit the U.S.?|我去美国需要签证吗？
citizenship test|入籍考试|/ˈsɪtɪzənˌʃɪp tɛst/|an exam about a country's history and rules|I'm studying for my citizenship test.|我在准备入籍考试。
oath|誓言|/oʊθ/|a formal promise|New citizens take the oath of citizenship.|新公民宣读入籍誓词。
refugee claimant|难民申请人|/ˌrɛfjʊˈdʒi ˈkleɪmənt/|a person asking to be recognized as a refugee|Refugee claimants can work while they wait.|难民申请人在等待期间可以工作。
foreign aid|对外援助|/ˈfɔrən eɪd/|help given by one country to another|Canada increased its foreign aid to the region.|加拿大增加了对该地区的援助。
famine|饥荒|/ˈfæmɪn/|a serious lack of food in an area|Millions are at risk of famine.|数百万人面临饥荒威胁。
genocide|种族灭绝|/ˈdʒɛnəˌsaɪd/|the deliberate killing of a large group of people|The court is examining claims of genocide.|法院正在审理种族灭绝指控。
war crimes|战争罪|/wɔr kraɪmz/|serious crimes committed during war|Investigators are collecting evidence of war crimes.|调查人员在收集战争罪证据。
deployment|部署|/dɪˈplɔɪmənt/|sending troops or equipment somewhere|The deployment will last six months.|此次部署将持续六个月。
peacekeeping|维和|/ˈpisˌkipɪŋ/|keeping peace between enemies, often by the UN|Canada has a long history of peacekeeping.|加拿大有悠久的维和历史。
airstrike|空袭|/ˈɛrˌstraɪk/|an attack by military aircraft|Airstrikes hit the city overnight.|夜间空袭击中了这座城市。
missile|导弹|/ˈmɪsəl/|a weapon that flies to a target and explodes|A missile struck a power station.|一枚导弹击中了发电站。
drone|无人机|/droʊn/|an aircraft without a pilot|Police used a drone to search the area.|警方用无人机搜索该区域。
ceasefire talks|停火谈判|/ˈsisˌfaɪər tɔks/|negotiations to stop fighting|Ceasefire talks resumed in Cairo.|停火谈判在开罗恢复。
humanitarian corridor|人道主义走廊|/hjuˌmænɪˈtɛriən ˈkɔrɪdər/|a safe route for aid and civilians in a war zone|A humanitarian corridor opened for civilians.|为平民开放了人道主义走廊。
escalation|升级|/ˌɛskəˈleɪʃən/|a situation becoming more serious|Leaders warned against further escalation.|领导人警告不要使局势进一步升级。
de-escalation|降级；缓和|/ˌdiɛskəˈleɪʃən/|making a tense situation calmer|Police are trained in de-escalation.|警察接受过缓和冲突的培训。
tensions|紧张局势|/ˈtɛnʃənz/|a feeling of hostility between groups|Tensions are rising between the two countries.|两国之间的紧张局势在加剧。
scrap|废除；取消|/skræp/|to cancel a plan or law (news use)|The government scrapped the carbon tax.|政府取消了碳税。
axe|裁撤；砍掉|/æks/|to cut a job or program (news use)|The company axed 500 jobs.|公司裁掉了500个职位。
slash|大幅削减|/slæʃ/|to reduce greatly|The store slashed prices by 50%.|商店把价格砍了一半。
hike|上调；提高|/haɪk/|a large increase, especially in price|The fare hike takes effect in January.|票价上调一月起生效。
oust|赶下台|/aʊst/|to force someone out of a position|The party moved to oust its leader.|该党采取行动罢免党魁。
sworn in|宣誓就职|/swɔrn ɪn/|officially starting a job by making a promise|The new cabinet was sworn in at Rideau Hall.|新内阁在丽都厅宣誓就职。
take office|就职|/teɪk ˈɔfɪs/|to start an official position|The new mayor takes office on Monday.|新市长周一就职。
re-elected|再次当选|/ˌriɪˈlɛktɪd/|elected again|She was re-elected for a third term.|她第三次连任。
landslide victory|压倒性胜利|/ˈlændˌslaɪd ˈvɪktəri/|winning an election by a very large margin|The party won a landslide victory.|该党大获全胜。
`);

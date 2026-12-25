import { parseDefinitions } from "../../parse.js";

export default parseDefinitions(`
shelter|/ˈʃɛltər/|a place where homeless people or others in need can stay|收容所都满了。
affordable housing|/əˈfɔrdəbəl ˈhaʊzɪŋ/|homes that people with low or middle incomes can pay for|市政府计划建造经济适用房。
social assistance|/ˈsoʊʃəl əˈsɪstəns/|government money for people who cannot support themselves|社会救助的金额太低了。
poverty|/ˈpɑvərti/|the state of being very poor|去年儿童贫困率下降了。
low-income|/ˌloʊ ˈɪnkʌm/|earning little money|低收入家庭将获得补贴。
rebate|/ˈriˌbeɪt/|money given back to you after you have paid|每户家庭都会收到一张返还支票。
food insecurity|/fud ˌɪnsɪˈkjʊrəti/|not having reliable access to enough food|加拿大的粮食不安全问题日益严重。
grocery prices|/ˈɡroʊsəri ˈpraɪsɪz/|the prices of food and household items in stores|食品价格上涨了百分之五。
price gouging|/praɪs ˈɡaʊdʒɪŋ/|charging unfairly high prices|超市否认哄抬物价。
competition|/ˌkɑmpəˈtɪʃən/|businesses trying to win customers from each other|食品杂货行业的竞争不够。
monopoly|/məˈnɑpəli/|when one company controls a whole market|批评者说电信公司就像垄断企业。
telecom|/ˈtɛləˌkɑm/|phone and internet services|加拿大人的电信账单很高。
consumer|/kənˈsumər/|a person who buys goods or services|消费者在减少开支。
consumer confidence|/kənˈsumər ˈkɑnfədəns/|how positive people feel about spending money|十月消费者信心下降了。
retail|/ˈriˌteɪl/|selling goods directly to the public in stores|九月零售额持平。
retailer|/ˈriˌteɪlər/|a business that sells goods to the public|这家零售商将关闭二十家门店。
sales|/seɪlz/|the amount of goods sold|假期销售额上升了。
profit|/ˈprɑfɪt/|money earned after costs are paid|这家银行公布了创纪录的利润。
loss|/lɔs/|money lost by a business|这家航空公司出现亏损。
earnings|/ˈɜrnɪŋz/|the profit a company makes in a period|该公司明天将公布财报。
company|/ˈkʌmpəni/|a business that sells goods or services|这家公司雇用了一万人。
corporation|/ˌkɔrpəˈreɪʃən/|a large company|批评者说大公司缴的税太少。
CEO|/ˌsi i ˈoʊ/|chief executive officer, the head of a company|首席执行官向顾客道歉。
executive|/ɪɡˈzɛkjətɪv/|a senior manager in a company|高管们获得了丰厚的奖金。
shareholder|/ˈʃɛrˌhoʊldər/|a person who owns shares in a company|股东投票反对这项交易。
merger|/ˈmɜrdʒər/|when two companies join to become one|这次合并需要政府批准。
acquisition|/ˌækwəˈzɪʃən/|when one company buys another|这项收购价值五十亿加元。
takeover|/ˈteɪkˌoʊvər/|getting control of a company by buying it|董事会拒绝了收购要约。
bankrupt|/ˈbæŋkrʌpt/|unable to pay debts|这家公司破产了。
bankruptcy|/ˈbæŋkrʌptsi/|the state of being unable to pay debts|这家零售商申请了破产保护。
startup|/ˈstɑrtˌʌp/|a new small company, often in technology|多伦多有很多科技初创公司。
industry|/ˈɪndəstri/|all the companies that make a type of product|汽车行业雇用了数千人。
sector|/ˈsɛktər/|one part of the economy|科技行业正在招人。
manufacturing|/ˌmænjəˈfæktʃərɪŋ/|making goods in factories|制造业的工作正在流失到国外。
auto sector|/ˈɔtoʊ ˈsɛktər/|the car-making industry|汽车行业依赖对美贸易。
plant|/plænt/|a factory|这家工厂明年将关闭。
factory|/ˈfæktəri/|a building where goods are made by machines|这家工厂生产电动车电池。
oil and gas|/ɔɪl ənd ɡæs/|the industry that produces petroleum and natural gas|石油天然气是阿尔伯塔的主要产业。
oil sands|/ɔɪl sændz/|sand containing heavy oil, found in Alberta|油砂产生大量排放。
pipeline|/ˈpaɪpˌlaɪn/|a long pipe for carrying oil or gas over distances|管道项目获得批准。
energy|/ˈɛnərdʒi/|power from electricity, fuel and so on|能源价格在上涨。
electric vehicle|/ɪˈlɛktrɪk ˈviɪkəl/|a vehicle that runs on electricity|电动车销量在增长。
EV|/ˌi ˈvi/|an electric vehicle|政府对电动车提供补贴。
mining|/ˈmaɪnɪŋ/|taking minerals out of the ground|采矿业在安大略北部很重要。
critical minerals|/ˈkrɪtɪkəl ˈmɪnərəlz/|minerals needed for batteries and new technology|加拿大拥有大量关键矿产储量。
forestry|/ˈfɔrəstri/|the industry of growing and cutting trees|不列颠哥伦比亚的林业工作正在消失。
lumber|/ˈlʌmbər/|wood cut into boards|软木木材是加拿大重要的出口产品。
agriculture|/ˈæɡrɪˌkʌltʃər/|farming|农业是草原三省的支柱。
farmer|/ˈfɑrmər/|a person who runs a farm|农民担心干旱。
crop|/krɑp/|a plant grown in large amounts for food|庄稼被冰雹打坏了。
harvest|/ˈhɑrvəst/|the crops collected in a season|今年收成很好。
fishery|/ˈfɪʃəri/|an area or industry where fish are caught|鳕鱼渔业在一九九二年崩溃。
export|/ɪkˈspɔrt/|to sell goods to another country|加拿大向美国出口石油。
import|/ɪmˈpɔrt/|to bring in goods from another country|加拿大冬天的水果大多是进口的。
trade war|/treɪd wɔr/|a conflict where countries put tariffs on each other's goods|贸易战会伤害两个国家。
trade deal|/treɪd dil/|an agreement between countries about trade|新的贸易协定保护了奶农。
free trade|/fri treɪd/|trade between countries without tariffs|加拿大和许多国家签署了自由贸易协定。
CUSMA|/ˈkuzmə/|the Canada-United States-Mexico trade agreement|美墨加协定明年将进行审议。
retaliate|/rɪˈtæliˌeɪt/|to do something bad back to someone who harmed you|加拿大将以自己的关税进行报复。
retaliatory tariffs|/rɪˈtæliəˌtɔri ˈtærɪfs/|tariffs put on goods in response to another country's tariffs|渥太华宣布对美国商品征收报复性关税。
countermeasures|/ˈkaʊntərˌmɛʒərz/|actions taken against another country's actions|加拿大正在准备反制措施。
supply chain|/səˈplaɪ tʃeɪn/|the steps and businesses involved in making and delivering products|罢工扰乱了供应链。
port|/pɔrt/|a town or area where ships load and unload|港口罢工让所有航运停摆。
rail|/reɪl/|trains and railways|铁路罢工可能会影响农民。
labour|/ˈleɪbər/|workers as a group; work|医疗行业存在劳动力短缺。
labour shortage|/ˈleɪbər ˈʃɔrtɪdʒ/|not enough workers for the available jobs|餐馆面临劳动力短缺。
worker|/ˈwɜrkər/|a person who works|工人们希望涨工资。
workforce|/ˈwɜrkˌfɔrs/|all the people who work in a country or company|劳动力正在老龄化。
job market|/dʒɑb ˈmɑrkɪt/|the available jobs and people looking for work|就业市场对年轻人来说很艰难。
jobs report|/dʒɑbz rɪˈpɔrt/|an official monthly report on employment|就业报告今天早上公布了。
hiring|/ˈhaɪərɪŋ/|giving people jobs|企业放慢了招聘。
job losses|/dʒɑb ˈlɔsɪz/|jobs that disappear|制造业受失业冲击最大。
wages|/ˈweɪdʒɪz/|money paid to workers|工资涨幅赶不上通胀。
collective agreement|/kəˈlɛktɪv əˈɡrimənt/|a contract between a union and an employer|工会批准了新的集体协议。
bargaining|/ˈbɑrɡənɪŋ/|discussing to reach an agreement on pay and conditions|谈判今天恢复了。
tentative agreement|/ˈtɛntətɪv əˈɡrimənt/|a deal that still needs final approval|双方达成了初步协议。
ratify|/ˈrætəˌfaɪ/|to give official approval to an agreement|成员们投票批准了协议。
walkout|/ˈwɔkˌaʊt/|when workers suddenly stop working and leave|工人们举行了罢工。
picket line|/ˈpɪkɪt laɪn/|a line of striking workers outside a workplace|工人们站在纠察线上。
lockout|/ˈlɑkˌaʊt/|when an employer stops workers from working during a dispute|公司宣布闭厂停工。
back-to-work legislation|/bæk tə wɜrk ˌlɛdʒɪsˈleɪʃən/|a law forcing striking workers to return to work|政府通过了强制复工立法。
mediator|/ˈmidiˌeɪtər/|a person who helps two sides reach an agreement|已请来一名调解人。
arbitration|/ˌɑrbɪˈtreɪʃən/|settling a dispute by letting an outside person decide|这起纠纷将交付仲裁。
environment|/ɪnˈvaɪrənmənt/|the natural world of land, water and air|我们需要保护环境。
climate change|/ˈklaɪmət tʃeɪndʒ/|long-term changes in the Earth's weather caused mainly by people|气候变化让山火更严重。
global warming|/ˈɡloʊbəl ˈwɔrmɪŋ/|the rise in the Earth's average temperature|全球变暖正在融化北极的冰。
greenhouse gas|/ˈɡrinˌhaʊs ɡæs/|a gas that traps heat in the atmosphere|加拿大希望减少温室气体排放。
carbon|/ˈkɑrbən/|carbon dioxide and similar emissions that cause warming|这个计划旨在减少碳污染。
net zero|/nɛt ˈzɪroʊ/|removing as much greenhouse gas as is produced|加拿大承诺在二〇五〇年实现净零排放。
renewable energy|/rɪˈnuəbəl ˈɛnərdʒi/|energy from sources that do not run out, like sun and wind|可再生能源越来越便宜。
solar|/ˈsoʊlər/|using energy from the sun|太阳能板越来越受欢迎。
wind power|/wɪnd ˈpaʊər/|electricity made from wind|该省正在建设风电项目。
pollution|/pəˈluʃən/|harmful substances in air, water or land|大城市的空气污染更严重。
air quality|/ɛr ˈkwɑləti/|how clean or polluted the air is|由于山火烟雾，空气质量很差。
air quality warning|/ɛr ˈkwɑləti ˈwɔrnɪŋ/|an official alert that the air is unhealthy|今天发布了特别空气质量声明。
smoke|/smoʊk/|grey or black gas from something burning|山火的烟雾飘到了多伦多。
wildfire season|/ˈwaɪldˌfaɪər ˈsizən/|the time of year when wildfires are common|今年山火季来得早。
forest fire|/ˈfɔrəst ˈfaɪər/|a fire burning in a forest|森林火灾失去控制。
out of control|/aʊt əv kənˈtroʊl/|impossible to manage or stop|火势正在失控蔓延。
evacuate|/ɪˈvækjuˌeɪt/|to leave a dangerous place|居民被告知撤离。
evacuee|/ɪˌvækjuˈi/|a person who has left a dangerous place|撤离者住在酒店里。
evacuation|/ɪˌvækjuˈeɪʃən/|moving people away from danger|疏散工作进展顺利。
evacuation alert|/ɪˌvækjuˈeɪʃən əˈlɜrt/|a warning to be ready to leave quickly|疏散警报意味着要做好离开的准备。
firefighter|/ˈfaɪərˌfaɪtər/|a person whose job is to put out fires|消防员通宵工作。
water bomber|/ˈwɔtər ˈbɑmər/|a plane that drops water on fires|灭火飞机正在扑救火灾。
contain|/kənˈteɪn/|to stop something from spreading|火势现已得到控制。
hectare|/ˈhɛktɛr/|a unit of area equal to 10,000 square metres|大火已烧毁一万公顷土地。
drought|/draʊt/|a long period with little or no rain|干旱正在伤害农民。
flood|/flʌd/|a large amount of water covering land that is usually dry|洪水摧毁了数百栋房屋。
flood warning|/flʌd ˈwɔrnɪŋ/|an official alert that flooding is happening or expected|洪水预警已生效。
storm|/stɔrm/|very bad weather with strong wind and rain or snow|暴风雨导致停电。
hurricane|/ˈhɜrəˌkeɪn/|a violent storm with very strong winds|飓风袭击了新斯科舍。
post-tropical storm|/poʊst ˈtrɑpɪkəl stɔrm/|a former hurricane that has weakened but still brings wind and rain|后热带风暴带来了大雨。
earthquake|/ˈɜrθˌkweɪk/|a sudden shaking of the ground|一场小地震震动了不列颠哥伦比亚。
damage|/ˈdæmɪdʒ/|physical harm to something|暴风雨造成数百万加元的损失。
destroy|/dɪˈstrɔɪ/|to damage something so badly it cannot be used|数十栋房屋被摧毁。
cleanup|/ˈklinˌʌp/|the work of making a place clean after damage|清理工作需要数周时间。
disaster|/dɪˈzæstər/|a sudden event that causes great damage|这是多年来最严重的自然灾害。
natural disaster|/ˈnætʃərəl dɪˈzæstər/|a disaster caused by nature, like a flood or earthquake|自然灾害正变得越来越频繁。
relief|/rɪˈlif/|help given to people affected by a disaster|救灾物资正在路上。
aid|/eɪd/|help, such as money, food or supplies|政府向该镇提供了援助。
donation|/doʊˈneɪʃən/|money or goods given to help others|火灾后捐款纷纷涌来。
Red Cross|/rɛd krɔs/|an international organization that helps people in emergencies|红十字会正在帮助撤离者。
endangered|/ɪnˈdeɪndʒərd/|at risk of disappearing completely|北美驯鹿濒临灭绝。
species|/ˈspiʃiz/|a group of animals or plants of the same kind|这个物种面临危险。
wildlife|/ˈwaɪldˌlaɪf/|animals living in nature|野生动物官员正在追踪这只熊。
conservation|/ˌkɑnsərˈveɪʃən/|protecting nature and wildlife|自然保护团体反对这个矿场。
plastic|/ˈplæstɪk/|a light man-made material|一次性塑料制品禁令。
single-use|/ˈsɪŋɡəl jus/|made to be used only once and thrown away|一次性塑料袋被禁止使用。
science|/ˈsaɪəns/|knowledge gained by studying the natural world|这个决定是基于科学的。
scientist|/ˈsaɪəntɪst/|a person who works in science|科学家警告冰正在加速融化。
researcher|/ˈrisɜrtʃər/|a person who studies something to discover new facts|麦吉尔大学的研究人员取得了这项发现。
research|/ˈrisɜrtʃ/|careful study to find new information|新研究显示了锻炼的好处。
study|/ˈstʌdi/|a piece of research|一项新研究表明咖啡可能对你有益。
discovery|/dɪˈskʌvəri/|finding something new|这是一项重要的发现。
breakthrough|/ˈbreɪkˌθru/|an important new discovery or success|医生称这是一项突破。
technology|/tɛkˈnɑlədʒi/|new machines and methods based on science|新技术正在改变工作场所。
tech giant|/tɛk ˈdʒaɪənt/|a very large technology company|科技巨头必须为新闻付费。
artificial intelligence|/ˌɑrtəˈfɪʃəl ɪnˈtɛlədʒəns/|computer systems that can do tasks needing human thinking|人工智能可能会取代许多工作。
AI|/ˌeɪ ˈaɪ/|artificial intelligence|学校担心学生使用人工智能。
social media|/ˈsoʊʃəl ˈmidiə/|websites and apps for sharing content with others|社交媒体可能伤害青少年。
online harms|/ˈɑnˌlaɪn hɑrmz/|dangerous content and behaviour on the internet|网络危害法案旨在保护儿童。
misinformation|/ˌmɪsɪnfərˈmeɪʃən/|false information, spread by mistake or on purpose|错误信息在网上传播得很快。
disinformation|/ˌdɪsɪnfərˈmeɪʃən/|false information spread on purpose to trick people|报告警告有虚假信息活动。
smartphone|/ˈsmɑrtˌfoʊn/|a mobile phone that works like a small computer|学校正在课堂上禁用智能手机。
outage|/ˈaʊtɪdʒ/|a time when a service such as power or internet stops|罗杰斯网络故障导致数百万人断网。
space|/speɪs/|the area beyond the Earth's air|一名加拿大宇航员将登上月球。
astronaut|/ˈæstrəˌnɔt/|a person trained to travel into space|这位宇航员在魁北克长大。
international|/ˌɪntərˈnæʃənəl/|involving more than one country|这条新闻登上了国际头条。
foreign|/ˈfɔrən/|from or relating to another country|外国领导人在渥太华会面。
foreign affairs|/ˈfɔrən əˈfɛrz/|a country's relations with other countries|外交部长前往欧洲。
diplomat|/ˈdɪpləˌmæt/|an official who represents their country abroad|加拿大驱逐了这名外交官。
ambassador|/æmˈbæsədər/|the top official representing a country in another country|大使被召见谈话。
embassy|/ˈɛmbəsi/|the office of an ambassador in another country|大使馆发布了旅行警告。
summit|/ˈsʌmɪt/|a meeting of world leaders|七国集团峰会将在阿尔伯塔举行。
G7|/ˌdʒi ˈsɛvən/|a group of seven major wealthy countries, including Canada|七国集团领导人讨论了贸易问题。
NATO|/ˈneɪtoʊ/|a military alliance of North American and European countries|加拿大承诺增加北约开支。
United Nations|/juˈnaɪtɪd ˈneɪʃənz/|an international organization of most countries|加拿大在联合国发言。
ally|/ˈælaɪ/|a country that supports another|美国是加拿大最亲密的盟友。
relations|/rɪˈleɪʃənz/|the way countries or people deal with each other|两国关系紧张。
tension|/ˈtɛnʃən/|a nervous, unfriendly situation that could lead to conflict|该地区紧张局势在加剧。
sanctions|/ˈsæŋkʃənz/|penalties placed on a country to force change|加拿大实施了新的制裁。
war|/wɔr/|armed fighting between countries or groups|战争已经持续了三年。
conflict|/ˈkɑnflɪkt/|fighting or serious disagreement|冲突已导致数百万人流离失所。
ceasefire|/ˈsisˌfaɪər/|an agreement to stop fighting|领导人呼吁停火。
military|/ˈmɪləˌtɛri/|the armed forces of a country|加拿大将提供军事援助。
troops|/trups/|soldiers|加拿大军队驻扎在拉脱维亚。
Canadian Armed Forces|/kəˈneɪdiən ɑrmd ˈfɔrsɪz/|Canada's military|加拿大武装部队帮助抗洪。
defence spending|/dɪˈfɛns ˈspɛndɪŋ/|money a government spends on its military|国防开支将提高到百分之二。
refugee|/ˌrɛfjuˈdʒi/|a person forced to leave their country because of danger|加拿大接收了数千名难民。
asylum seeker|/əˈsaɪləm ˈsikər/|a person asking to be protected as a refugee in another country|越来越多寻求庇护者越过边境。
humanitarian|/hjuˌmænəˈtɛriən/|relating to helping people who are suffering|加拿大提供了人道主义援助。
casualties|/ˈkæʒuəltiz/|people killed or injured in a war or accident|伤亡惨重。
civilian|/səˈvɪljən/|a person who is not in the military|平民在袭击中丧生。
hostage|/ˈhɑstɪdʒ/|a person held prisoner until demands are met|人质被释放了。
election results|/ɪˈlɛkʃən rɪˈzʌlts/|the final count of votes showing who won|选举结果令专家感到意外。
White House|/waɪt haʊs/|the home of the U.S. president, often meaning the U.S. government|白宫宣布了新关税。
U.S. president|/ˌju ˈɛs ˈprɛzɪdənt/|the head of the United States government|美国总统与总理通了话。
Washington|/ˈwɑʃɪŋtən/|the U.S. capital, often meaning the U.S. government|渥太华和华盛顿正在谈判。
act up|/ækt ʌp/|to not work properly; to behave badly|我的车又出毛病了。
add up|/æd ʌp/|to make sense|他的说法说不通。
back down|/bæk daʊn/|to stop insisting on something; to give in|政府拒绝让步。
back off|/bæk ɔf/|to stop putting pressure on someone|别逼她了，给她一点空间。
back up|/bæk ʌp/|to support someone|开会时你能支持我吗？
blow up|/bloʊ ʌp/|to explode; to suddenly get very angry|他对员工大发雷霆。
boil down to|/bɔɪl daʊn tu/|to be mainly about one thing|说到底都是钱的问题。
break down|/breɪk daʊn/|to stop working (of a machine)|我们的车在高速公路上抛锚了。
break in|/breɪk ɪn/|to enter a building by force|昨晚有人闯入了。
break out|/breɪk aʊt/|to start suddenly|厨房突然起火了。
break up|/breɪk ʌp/|to end a romantic relationship|他们交往五年后分手了。
bring about|/brɪŋ əˈbaʊt/|to cause something to happen|新法律带来了巨大的变化。
bring back|/brɪŋ bæk/|to make you remember something|那首歌勾起了回忆。
bring in|/brɪŋ ɪn/|to attract or introduce something new|市政府希望引进新企业。
bring up|/brɪŋ ʌp/|to start talking about a subject|吃饭时别提政治。
brush up on|/brʌʃ ʌp ɑn/|to practise and improve a skill you have not used for a while|我需要温习一下英语。
build up|/bɪld ʌp/|to increase gradually|慢慢积累你的储蓄。
burn out|/bɜrn aʊt/|to become exhausted from working too hard|许多护士正在累垮。
call back|/kɔl bæk/|to phone someone who called you|我十分钟后给你回电话。
call off|/kɔl ɔf/|to cancel|比赛因下雨取消了。
calm down|/kɑm daʊn/|to become less angry or upset|冷静下来，告诉我发生了什么。
carry on|/ˈkæri ɑn/|to continue|继续你的工作。
carry out|/ˈkæri aʊt/|to do a task or plan|警方进行了搜查。
catch on|/kætʃ ɑn/|to become popular|这个新潮流很快就流行起来了。
cheer up|/tʃɪr ʌp/|to become happier|振作起来，没那么糟。
chip in|/tʃɪp ɪn/|to give some money together with others|大家凑钱给她买了礼物。
clean up|/klin ʌp/|to make a place clean and tidy|聚会后我们收拾一下吧。
clear up|/klɪr ʌp/|(of weather) to become brighter|中午前天应该会放晴。
come across|/kʌm əˈkrɔs/|to find something by chance|我偶然看到一张旧照片。
come along|/kʌm əˈlɔŋ/|to make progress|项目进展得怎么样？
come back|/kʌm bæk/|to return|你什么时候回来？
come down with|/kʌm daʊn wɪð/|to start to have an illness|我觉得我要感冒了。
come in|/kʌm ɪn/|to enter|进来坐吧。
come out|/kʌm aʊt/|to become available to buy|新款iPhone下周发布。
come over|/kʌm ˈoʊvər/|to visit someone's home|你想来我家吃晚饭吗？
come up|/kʌm ʌp/|to happen unexpectedly|工作上突然有事。
count on|/kaʊnt ɑn/|to depend on someone|你可以依靠我。
cut back on|/kʌt bæk ɑn/|to use or do less of something|我在减少吃糖。
cut down|/kʌt daʊn/|to reduce the amount of something|尽量少喝咖啡。
cut off|/kʌt ɔf/|to stop a supply of something|我们家被断电了。
do without|/du wɪˈðaʊt/|to manage without something|我们没有车也行。
drag on|/dræɡ ɑn/|to last longer than necessary|会议拖了好几个小时。
dress up|/drɛs ʌp/|to wear formal or special clothes|去聚会需要打扮吗？
drop by|/drɑp baɪ/|to visit someone briefly without planning|随时过来坐坐。
drop out|/drɑp aʊt/|to leave school or a course before finishing|他大学退学了。
eat out|/it aʊt/|to eat at a restaurant|我们每周出去吃一次饭。
fall apart|/fɔl əˈpɑrt/|to break into pieces because old|我的旧靴子快散架了。
fall behind|/fɔl bɪˈhaɪnd/|to fail to keep up or pay on time|我拖欠了付款。
fall through|/fɔl θru/|to fail to happen|这笔交易落空了。
find out|/faɪnd aʊt/|to learn information|我发现那家店关门了。
get along|/ɡɛt əˈlɔŋ/|to have a friendly relationship|我和同事们相处得很好。
get around|/ɡɛt əˈraʊnd/|to travel from place to place|坐公交出行很方便。
get away|/ɡɛt əˈweɪ/|to go somewhere for a holiday|我们周末想出去走走。
get back|/ɡɛt bæk/|to return|你什么时候回来的？
get back to|/ɡɛt bæk tu/|to reply to someone later|我明天回复你。
get in|/ɡɛt ɪn/|to arrive|你的航班几点到？
get into|/ɡɛt ˈɪntu/|to become interested in something|我儿子今年迷上了冰球。
get over|/ɡɛt ˈoʊvər/|to recover from an illness or problem|我花了好几周才从流感中恢复。
get rid of|/ɡɛt rɪd əv/|to throw away or remove|我们得把这张旧沙发处理掉。
get through|/ɡɛt θru/|to survive a difficult time|我们会熬过这个冬天的。
get together|/ɡɛt təˈɡɛðər/|to meet socially|我们这个周末聚一聚吧。
get up|/ɡɛt ʌp/|to get out of bed|我每天六点起床。
give away|/ɡɪv əˈweɪ/|to give something for free|他们在免费送样品。
give back|/ɡɪv bæk/|to help the community that helped you|我想回馈社区。
give in|/ɡɪv ɪn/|to finally agree to something after resisting|公司最终向工会让步了。
give up|/ɡɪv ʌp/|to stop trying|不要放弃学英语。
go ahead|/ɡoʊ əˈhɛd/|to start or continue; permission to begin|说吧，我在听。
go back|/ɡoʊ bæk/|to return|我想回学校读书。
go down|/ɡoʊ daʊn/|to become lower|价格降了一点。
go off|/ɡoʊ ɔf/|(of an alarm) to start ringing|半夜火警响了。
go on|/ɡoʊ ɑn/|to happen|发生什么事了？
`);

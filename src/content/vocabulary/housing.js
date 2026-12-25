import { parseWords } from "../parse.js";

// 生活：住房、居家、家务
export default parseWords("life", `
apartment|公寓|We rent a two-bedroom apartment downtown.
condo|产权公寓|They bought a condo near the lake.
townhouse|联排别墅|Our townhouse shares a wall with the neighbours.
detached house|独立屋|A detached house in this area costs a lot.
semi-detached|半独立屋|We live in a semi-detached house.
basement|地下室|The basement apartment is cheaper to rent.
basement suite|地下室套房|He rents a basement suite from a family.
landlady|女房东|The landlady lives upstairs.
roommate|室友|My roommate is a student from Ontario.
rental|出租房；租赁的|Rentals are hard to find in this city.
vacancy|空房；空缺|The building has no vacancies right now.
listing|房源信息；挂牌|I saw the listing online this morning.
viewing|看房|Can I book a viewing for Saturday?
move in|搬入|When can we move in?
move out|搬出|We have to move out by the end of the month.
moving truck|搬家卡车|We rented a moving truck for the weekend.
furnished|带家具的|Is the apartment furnished?
unfurnished|不带家具的|The unit is unfurnished.
laundry room|洗衣房|The laundry room is in the basement.
coin laundry|投币洗衣|There's a coin laundry across the street.
in-suite laundry|室内洗衣机|The condo has in-suite laundry.
parking spot|停车位|Does the rent include a parking spot?
storage locker|储物柜|Each unit comes with a storage locker.
balcony|阳台|We grow tomatoes on our balcony.
backyard|后院|The kids play in the backyard.
front yard|前院|He's raking leaves in the front yard.
driveway|车道|Please don't block the driveway.
garage|车库|We keep our bikes in the garage.
porch|门廊|There's a package on the porch.
deck|露台|We had dinner on the deck.
fence|围栏|The dog got out through a hole in the fence.
shed|棚屋；工具房|The lawn mower is in the shed.
attic|阁楼|We store old boxes in the attic.
hallway|走廊|The light in the hallway is out.
staircase|楼梯|The staircase is very steep.
elevator|电梯|The elevator is out of service.
lobby|大厅|Wait for me in the lobby.
superintendent|楼管|Call the superintendent if anything breaks.
property manager|物业经理|The property manager will send a plumber.
maintenance request|维修申请|I submitted a maintenance request online.
rent increase|涨租|The landlord gave us notice of a rent increase.
notice|通知；提前告知|You need to give sixty days' notice.
eviction|驱逐（租客）|The tenant is facing eviction.
renew|续签；更新|We decided to renew our lease.
month-to-month|按月租的|After the first year, the lease goes month-to-month.
sublet|转租|Can I sublet my room for the summer?
damage deposit|损坏押金|We got our damage deposit back.
first and last|首月和末月租金|The landlord wants first and last month's rent.
heating|供暖|Heating is included in the rent.
furnace|暖炉；锅炉|The furnace makes a strange noise.
thermostat|温控器|Turn the thermostat down at night.
air conditioning|空调|The apartment doesn't have air conditioning.
fan|风扇|We bought a fan for the bedroom.
radiator|暖气片|The radiator is too hot to touch.
water heater|热水器|The water heater broke this morning.
plumbing|水管系统|The building has old plumbing.
plumber|水管工|We need a plumber to fix the leak.
electrician|电工|An electrician is coming to check the wiring.
leak|漏水|There's a leak under the kitchen sink.
clogged|堵塞的|The toilet is clogged again.
drain|下水道；排水|The shower drain is blocked.
faucet|水龙头|The bathroom faucet keeps dripping.
tap water|自来水|Tap water is safe to drink here.
outlet|插座|There's no outlet near the bed.
power bar|插线板|Plug everything into the power bar.
light bulb|灯泡|Can you change the light bulb?
light switch|电灯开关|The light switch is next to the door.
circuit breaker|断路器；电闸|The circuit breaker tripped again.
smoke detector|烟雾报警器|Test your smoke detector every month.
carbon monoxide detector|一氧化碳报警器|Every home needs a carbon monoxide detector.
fire extinguisher|灭火器|Keep a fire extinguisher in the kitchen.
mould|霉菌|There's mould in the bathroom ceiling.
pest|害虫|The building had a pest problem last year.
mice|老鼠（复数）|We think we have mice in the kitchen.
cockroach|蟑螂|I saw a cockroach under the fridge.
bedbug|臭虫|Check second-hand furniture for bedbugs.
exterminator|灭虫人员|The landlord called an exterminator.
insulation|隔热层|Good insulation keeps the house warm.
drafty|漏风的|The old windows are very drafty.
window screen|纱窗|The window screen has a hole in it.
blinds|百叶窗|Close the blinds, the sun is too bright.
curtains|窗帘|We need thicker curtains for winter.
carpet|地毯|The carpet needs a deep clean.
hardwood floor|实木地板|The unit has hardwood floors.
tile|瓷砖|The bathroom tiles are cracked.
renovation|装修；翻新|The kitchen renovation took three months.
renovate|装修|They are renovating the whole building.
contractor|承包商|We hired a contractor to fix the roof.
estimate|估价|Get at least three estimates before you hire someone.
quote|报价|The quote for the new roof was too high.
roof|屋顶|The roof leaks when it rains.
gutter|檐槽|Clean the gutters in the fall.
shovel|铲子；铲（雪）|I need to shovel the sidewalk before work.
snow shovel|雪铲|Keep a snow shovel by the door.
snowblower|吹雪机|Our neighbour lent us his snowblower.
salt|盐；撒盐|Put some salt on the steps so nobody slips.
ice melt|融冰剂|Ice melt is cheaper at the hardware store.
lawn|草坪|He mows the lawn every Saturday.
lawn mower|割草机|The lawn mower won't start.
rake|耙子；耙|We raked the leaves into bags.
yard waste|庭院垃圾|Yard waste is collected every two weeks.
compost|堆肥|Put food scraps in the green compost bin.
green bin|绿色厨余桶|Food waste goes in the green bin.
blue bin|蓝色回收桶|Bottles and cans go in the blue bin.
garbage bin|垃圾桶|Take the garbage bin to the curb.
curb|路边|Put the bins at the curb by seven a.m.
recycling|回收|Recycling is picked up on Tuesdays.
bulky item|大件垃圾|Book a pickup for bulky items like sofas.
hardware store|五金店|I'll buy some screws at the hardware store.
toolbox|工具箱|The hammer is in the toolbox.
screwdriver|螺丝刀|Hand me the screwdriver, please.
hammer|锤子|I need a hammer and some nails.
drill|电钻|Can I borrow your drill?
ladder|梯子|Hold the ladder while I climb up.
assemble|组装|It took two hours to assemble the bookshelf.
instructions|说明书|Read the instructions first.
furniture|家具|We bought used furniture online.
couch|沙发|The couch folds out into a bed.
mattress|床垫|This mattress is too soft for me.
dresser|五斗柜|Put your clothes in the dresser.
closet|衣柜；壁橱|The closet is full of winter coats.
cupboard|橱柜|The plates are in the top cupboard.
drawer|抽屉|The spoons are in the second drawer.
shelf|架子|Put the books on the top shelf.
counter|台面；柜台|Leave the keys on the counter.
cutting board|砧板|Use a separate cutting board for meat.
dishwasher|洗碗机|Can you load the dishwasher?
microwave|微波炉|Heat it up in the microwave for two minutes.
stove|炉灶|Don't leave the stove on.
oven|烤箱|Preheat the oven to three hundred and fifty degrees.
fridge|冰箱|There's leftover pizza in the fridge.
freezer|冷冻室|Put the meat in the freezer.
kettle|电热水壶|I'll put the kettle on.
toaster|烤面包机|The toaster is broken.
vacuum|吸尘器；吸尘|I vacuum the living room every week.
mop|拖把；拖地|Mop the floor after cooking.
broom|扫帚|Where's the broom?
dustpan|簸箕|Use the dustpan to pick up the glass.
dish soap|洗洁精|We're out of dish soap.
detergent|洗衣液|Use less detergent for small loads.
bleach|漂白剂|Don't mix bleach with other cleaners.
paper towel|厨房纸|Wipe it up with a paper towel.
toilet paper|卫生纸|Can you pick up some toilet paper?
garbage bag|垃圾袋|We need bigger garbage bags.
chore|家务|Washing dishes is my least favourite chore.
tidy up|收拾|Please tidy up your room before dinner.
declutter|清理杂物|We decluttered the garage last weekend.
spill|洒出；溢出|I spilled coffee on the carpet.
stain|污渍|This stain won't come out.
wrinkled|皱的|My shirt is wrinkled.
iron|熨斗；熨|I need to iron my shirt for the interview.
dryer|烘干机|Don't put wool sweaters in the dryer.
hang dry|晾干|Hang dry this jacket.
laundry|要洗的衣服；洗衣|I do laundry on Sundays.
fold|折叠|Help me fold the towels.
key fob|门禁钥匙扣|Tap your key fob to open the door.
buzzer|门铃对讲|Press the buzzer for unit five.
intercom|对讲机|The intercom isn't working.
lock|锁；锁上|Did you lock the front door?
locked out|被锁在门外|I locked myself out of my apartment.
spare key|备用钥匙|My neighbour has a spare key.
locksmith|锁匠|We had to call a locksmith.
doorbell|门铃|Someone rang the doorbell.
mailbox|信箱|Check the mailbox on your way in.
package|包裹|A package was delivered to the wrong address.
parcel locker|快递柜|Your parcel is in the parcel locker.
delivery|递送；送货|The delivery is scheduled for Monday.
noise complaint|噪音投诉|A neighbour made a noise complaint.
quiet hours|安静时段|Quiet hours start at eleven p.m.
neighbour|邻居|Our neighbour is very friendly.
upstairs|楼上|The people upstairs are very loud.
downstairs|楼下|The laundry room is downstairs.
next door|隔壁|The family next door just had a baby.
property tax|房产税|Property taxes went up again this year.
homeowner|房主|Homeowners must clear the snow from the sidewalk.
down payment|首付|We are saving for a down payment.
real estate agent|房产经纪|Our real estate agent found us a great place.
open house|开放看房|There's an open house on Sunday afternoon.
offer|出价；提议|We made an offer on the house.
bidding war|竞价战|The house sold after a bidding war.
closing date|交房日期|The closing date is June thirtieth.
home inspection|房屋检验|The home inspection found a problem with the roof.
appraisal|估值|The bank ordered an appraisal of the house.
square feet|平方英尺|The apartment is about eight hundred square feet.
utilities bill|水电账单|The utilities bill came today.
internet provider|网络服务商|Which internet provider do you use?
router|路由器|Try restarting the router.
Wi-Fi password|无线网密码|What's the Wi-Fi password?
cable|有线电视；电缆|We cancelled our cable last year.
installation|安装|Installation is free this month.
technician|技术员|A technician will come between nine and noon.
service call|上门服务|There's a fee for each service call.
warranty|保修|The fridge is still under warranty.
appliance|家用电器|All appliances are included.
hydro bill|电费单|Our hydro bill doubled in January.
gas bill|燃气费账单|The gas bill is higher in winter.
water bill|水费单|The water bill comes every three months.
meter|计量表|Someone will come to read the meter.
energy efficient|节能的|These new windows are more energy efficient.
humidifier|加湿器|The air is so dry, we need a humidifier.
dehumidifier|除湿机|We use a dehumidifier in the basement.
air purifier|空气净化器|We turned on the air purifier during the wildfire smoke.
weatherproof|防风雨的|Weatherproof the windows before winter.
storm door|防风门|The storm door keeps the cold out.
mudroom|门厅（换鞋处）|Leave your boots in the mudroom.
shoe rack|鞋架|Put your shoes on the shoe rack.
take off your shoes|脱鞋|In Canada, people usually take off their shoes inside.
cozy|舒适温暖的|The living room is small but cozy.
spacious|宽敞的|The kitchen is bright and spacious.
cramped|狭窄拥挤的|The bedroom is a bit cramped.
bright|明亮的|We wanted a bright apartment.
dim|昏暗的|The hallway is really dim.
quiet|安静的|It's a quiet street.
noisy|吵闹的|Our street is noisy at night.
walkable|适合步行的|The neighbourhood is very walkable.
close to|靠近|We live close to a subway station.
far from|远离|The house is far from the city centre.
suburb|郊区|Many families move to the suburbs.
downtown|市中心|I work downtown.
uptown|住宅区；上城|They moved uptown last year.
block|街区|The store is two blocks away.
corner|街角|There's a pharmacy on the corner.
intersection|十字路口|Turn left at the next intersection.
sidewalk|人行道|Keep your sidewalk clear of snow.
alley|小巷|The garage is in the back alley.
cul-de-sac|死胡同|We live on a quiet cul-de-sac.
`);

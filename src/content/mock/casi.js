// 情境只交代角色与现场信息。题号对应原对话，复用分角色的考官音频和参考回答。
export default [
  {
    scene: "casi-demo", round: 1,
    context: "你要做滑行示范。考官还没交代从哪里出发。",
    points: [
      ["向考官确认地点", "where|which spot|which point|which side|which sign|from here|from there|up there|by the sign|at the top"],
      ["问清示范的起点", "start*|begin*|set off|take off|drop in|ride from|go from|push off"],
    ],
    examples: ["Absolutely. Should I begin from here?", "Where do you want me to drop in?"],
    wrong: ["Yes, I can show you those turns.", "Where should I stop?"],
  },
  {
    scene: "casi-demo", round: 4,
    context: "你已到达滑行示范的起点，听完考官的最后一句话后，复述出发安排。",
    points: [
      ["明确先等候", "ill wait|i will wait|i wait|im waiting|wait here|wait until|wait for you|wait for the|wait for a|wait for your|hold off|stay here|stay put|until|wont start until|wont go until|wont leave until|wont set off until|wont move until|not until|once you|when you wave|when you signal|when you give|as soon as you|after you|only on|on your signal"],
      ["说清出发信号", "wave*|signal*|go ahead|say go|tell me|nod|thumbs up|give me the word|cue|call me|your ok|your okay"],
    ],
    reject: "wont wait|not wait*|dont wait|without a signal|before you signal|before you wave|leave right now|go right now|start right now",
    examples: ["I'll set off once you give me the go-ahead.", "I won't leave until you wave."],
    wrong: ["I won't wait for your signal.", "I'll leave now."],
  },
  {
    scene: "casi-riding", round: 1,
    context: "刚做完一组转弯。请选一侧，说说转弯时的真实感受。",
    points: [
      ["指出是脚跟刃还是脚尖刃", "heel*|toe*|backside|frontside|back side|front side|both sides|both edges"],
      ["描述动作感受或差异", "rush*|quick*|hurr*|smooth*|awkward|shak*|chopp*|steady|steadier|stable|unstable|eas*|hard*|comfort*|uncomfortable|tight*|loose*|slow*|fast*|control*|confiden*|nervous|balanced|wobbly|better|worse|late|early|short*|longer|strong*|weaker|slip*|skid*|the same|similar|natural|relaxed|secure"],
    ],
    examples: ["I was more confident on my toes.", "My heelside was a lot smoother."],
    wrong: ["I did a few turns on my heel edge."],
  },
  {
    scene: "casi-riding", round: 4,
    context: "你想把两个方向的弯滑得更一致。考官要听你如何验证效果。",
    points: [
      ["指出要比较的滑行表现", "rhythm|tempo|timing|speed|pace|shape*|size*|count*|beat*|cadence|turns feel|turns look|turns are"],
      ["说明怎样算有改善", "steady|stable|even|evenly|consistent|smooth*|similar|same|match*|equal*|regular|balanc*|symmetr*|less rushed|no rush*|more uniform|without speeding up"],
    ],
    examples: ["Both turns should have the same shape."],
    wrong: ["I'll check my speed."],
  },
  {
    scene: "casi-teaching", round: 1,
    context: "你在给第一次上雪的学员讲解。请用简单的英语描述这个动作。",
    points: [
      ["描述向坡下滑动", "slid* straight|straight down*|go down*|move down*|glide down*|slid* down*|slid* slowly down*|drift down*|slip* straight|slip* down*|straight toward*|down the slope|down the hill|down the fall line"],
      ["说清雪板横在坡上", "across|sideways|side on|perpendicular|horizont*|crosswise|parallel to the top|board sideways"],
    ],
    reject: "point the nose downhill|nose pointing downhill|nose straight down",
    examples: ["Keep your snowboard sideways and slide slowly down the slope."],
    wrong: ["We're going to go straight down."],
  },
  {
    scene: "casi-teaching", round: 3,
    context: "一位初学者刚开始练习横滑降。回应他的担心，说清这一次滑多远。",
    points: [
      ["先让对方放心", "absolutely|sure|yes|yeah|of course|you bet|no problem|lets|we can|we will|well just|no worries|thats fine|thats okay|thats ok|thats all right|totally|definitely|for sure|dont worry|take your time"],
      ["给一个近处的目标或很短的距离", "that line|this line|first line|to the line|at the line|marker|flag|cone|stop here|stop there|just below|stop beside me|just to me|come to me|down to me|metre*|meter*|few feet|couple of feet|two feet|three feet|five feet|one foot|ten feet|inches|board length*|little way|tiny bit|little bit|short distance|few steps|small slide|short slide|one slide|two seconds|few seconds|short run|a short one|keep it short"],
    ],
    reject: "all the way down|to the bottom|as far as possible",
    examples: ["Of course. We'll just go a couple of feet."],
    wrong: ["Sure, let's go all the way down to the last marker."],
  },
  {
    scene: "casi-group", round: 1,
    context: "你要给第一次上雪的小组挑一块练习场地，说明场地的两个特点。",
    points: [
      ["说明坡度或难度适合新手", "gentle|easy|beginner*|bunny|mild|gradual|green|low angle|shallow|slight slope|small slope|not steep|learning area|flat ground|almost flat|mellow"],
      ["提到缓冲空间或人流", "runout|run out|flat area|flattens out|level area|space|room|clear|open|wide|quiet|not busy|uncrowded|less traffic|low traffic|little traffic|no traffic|away from|empty|not crowded"],
    ],
    reject: "steep slope|black diamond|busy area|crowded slope|no room",
    examples: ["A quiet beginner area with lots of room.", "I'd pick a mellow, wide slope.", "A gentle slope with no traffic."],
    wrong: ["A steep slope with no room to stop."],
  },
  {
    scene: "casi-group", round: 3,
    context: "学员轮流滑完就各自散开了。请安排一处大家都找得到的集合点。",
    points: [
      ["安排会合或等候", "meet*|regroup*|gather*|wait*|assemble|come back|stop by|stop at|line up|stay together|come together|rally point|stop beside|stop next to"],
      ["明确标志物或可见位置", "can see|could see|visible|in sight|in view|see me|see us|see each other|flag|sign|cone|marker|fence|map|banner|tree|pole|landmark|by me|next to me|beside me|where im standing"],
    ],
    examples: ["Everyone will wait beside the blue sign."],
    wrong: ["I'll meet them later."],
  },
  {
    scene: "casi-feedback", round: 3,
    context: "一位滑手每次入弯都会用力甩肩。请直接对她说一句简短的动作提示。",
    points: [
      ["指出要留意的身体部位", "shoulder*|upper body|torso|chest|knees|knee|legs|lower body|hips|feet"],
      ["给出具体动作提示", "quiet*|still|steady|stable|relax*|calm|less rotation|slow your rotation|line up|in line|align*|parallel|steer* with|turn with|use your|lead with|start with|guide with|stop swinging|avoid swinging|dont swing|without swinging|keep them level|follow the board"],
    ],
    reject: "swing harder|swing more|lead with your shoulders|use your shoulders to turn",
    examples: ["Relax your upper body and let your legs do the work."],
    wrong: ["Look at your knees and shoulders.", "Lead with your shoulders."],
  },
  {
    scene: "casi-feedback", round: 4,
    context: "上一趟学员靠甩肩启动转弯，动作有点突然。考官问下一趟你会观察什么。",
    points: [
      ["观察上身或入弯动作", "upper body|shoulder*|chest|torso|rotation|start of|start to the turn|initiat*|entry|entries|beginning|start the turn|start each turn|turn starts|turn begins"],
      ["指出期待出现的变化", "smooth*|less|quieter|quiet|steady|stable|still|calmer|calm|relax*|reduce*|more gradual|gentl*|in line|aligned|parallel|stop* swinging|without swinging|not swinging|doesnt swing|no longer"],
    ],
    examples: ["I'd see if her shoulders stay quiet."],
    wrong: ["I'd watch her shoulders."],
  },
  {
    scene: "casi-equipment", round: 1,
    context: "你正在试讲，一位学员说自己不舒服。请先回应，再问清具体情况。",
    points: [
      ["先暂停练习", "break|lets stop|stop here|stop riding|stop for|stop a|stop and|well stop|id stop|i would stop|pause|hold on|wait a moment|take a moment|take a minute|sit down|rest|take five|hold up|take a seat"],
      ["问清不适的位置或范围", "both|one foot|which foot|what foot|other foot|left or right|right or left|where exactly|where do you|where does|where is it|which toes|which side|front or back|front foot|back foot|just one|each foot"],
    ],
    reject: "keep riding|keep going|dont stop|no break|ignore it",
    examples: ["Let's pause here. Which foot is bothering you?"],
    wrong: ["Which foot? Keep riding and don't stop."],
  },
  {
    scene: "casi-equipment", round: 4,
    context: "学员的雪靴是租来的，刚才尝试过调整。请告诉学员接下来怎么安排。",
    points: [
      ["请租赁处或专业人员帮忙", "rental*|rent shop|shop|boot fitter*|bootfitter*|fitting desk|technician*|rental desk|equipment desk|staff"],
      ["说明需要处理雪靴是否合脚", "check*|fit*|size*|different boots|different pair|another pair|swap*|change*|adjust*|take a look|look at|replace*|exchange*|new boots|help us with the boots"],
    ],
    reject: "keep riding|ride through|ignore it",
    examples: ["I'd go to the rental desk and try another pair."],
    wrong: ["Let's just go to the shop and get some coffee."],
  },
  {
    scene: "casi-lift", round: 1,
    context: "你带着一组学员准备上缆车。请用英语交代分开后如何重新集合。",
    points: [
      ["约定会合安排", "meet*|regroup*|gather*|wait*|join*|come together|assembly point|rally point|find me|look for me|reunite|stop by|stop at"],
      ["明确下缆车后的区域或地标", "top|summit|upper station|up there|get off|unload*|off the lift|off the chair|past the ramp|map|sign|flag|marker|trail board"],
    ],
    reject: "on the ramp|in the middle of the ramp",
    examples: ["We'll regroup at the trail map once we're off the chair."],
    wrong: ["Stay together in line."],
  },
  {
    scene: "casi-lift", round: 3,
    context: "你扮演教练，正在跟学员确认下缆车后的会合安排。请直接答复并说明理由。",
    points: [
      ["请学员先离开下车区域", "keep going|keep moving|keep riding|move away|move on|move over|move past|go past|past the ramp|away from the ramp|clear of|clear the ramp|get clear|off the ramp|out of the way|further down|farther down|to the side|beyond the ramp"],
      ["说明要给后来的人留出空间", "next group|next chair|other riders|other people|others|people behind|anyone behind|next riders|everyone else|those behind|get off|room|space|blocking|block the|in the way|collision*|bump into"],
    ],
    reject: "wait on the ramp|stop on the ramp|wait at the bottom",
    examples: ["Move to the side so the others can get off."],
    wrong: ["Stay on the ramp until the next group arrives."],
  },
  {
    scene: "casi-balance", round: 2,
    context: "你在平地慢速示范如何找到雪板中心，正把重心从一只脚移到另一只脚。",
    points: [
      ["说明左右平衡的感觉或位置", "same weight|same pressure|same amount|same on|same under|same on both|equal*|even|evenly|fifty fifty|50 50|balanced|centred|centered|middle|halfway|half way|neither"],
      ["用身体感受或双脚作参照", "pressure|weight|feet|foot|legs|both sides|bindings|hips|boots|heavier"],
    ],
    examples: ["When my weight is evenly split between my feet."],
    wrong: ["When all my weight is on one foot."],
  },
  {
    scene: "casi-balance", round: 4,
    context: "学员已在平地找到雪板中心。用一句口令提醒他滑起来后的姿势。",
    points: [
      ["提示重心或髋部位置", "between your feet|between the feet|between the bindings|centr*|center*|in the middle|over your feet|over the board|over your board|balanced|weight even*|equal weight|even weight|hips over"],
      ["提示膝盖或双腿保持弹性", "knees soft|soft knees|knees loose|knees relaxed|knees bent|knees flexed|bend your knees|bent knees|relax your knees|flex your knees|springy|soft legs|legs soft|legs relaxed|legs loose|knees a little bent|bend in your knees"],
    ],
    reject: "lock your knees|stiff legs|legs straight|knees straight",
    examples: ["Stay centred and bend your knees a little."],
    wrong: ["Stay in the middle with your legs straight."],
  },
  {
    scene: "casi-adaptation", round: 1,
    context: "你同时带两位学员。说说在哪里练，以及怎么安排两人的练习任务。",
    points: [
      ["交代两人共同练习的位置", "same slope|same short slope|same hill|same area|same run|same place|same trail|same spot|same terrain|same stretch|same patch|one slope|one area|them together|stay together|keep together|stick together|ride together|practice together|practise together|group together|side by side|in sight|close to each other"],
      ["说明如何区别安排任务", "different|individual*|separate goal*|separate task*|separate exercise*|personal*|tailor*|their own|each a goal|for each|one can|one will|other can|the other|one turn|two turns|link two|single turn|own pace"],
    ],
    reject: "exact same goal|same task for both|separate slopes|different slopes",
    examples: ["Keep them together but tailor each task to the rider."],
    wrong: ["Put them on different slopes."],
  },
  {
    scene: "casi-adaptation", round: 2,
    context: "两名学员都能做单个弯，其中一位已准备好继续进阶。请给他一个能看出是否完成的任务。",
    points: [
      ["安排连续转弯", "link*|connect*|join*|string*|turns together|in a row|in succession|back to back|without stopping|continuous turns|dont stop between turns|consecutive turns"],
      ["给出次数或结束位置", "two|three|four|couple|pair|2|3|4|twice|cone|flag|sign|marker|line in the snow|beside me|next to me|stop at|finish at|stop by"],
    ],
    examples: ["Try doing three turns in a row.", "Link two turns without stopping."],
    wrong: ["Stop at the cone."],
  },
  {
    scene: "casi-onefoot", round: 1,
    context: "你在平地给一组新手试讲。用简单的话描述你会怎样开始，再做什么。",
    points: [
      ["交代如何起步", "push*|skate|skating|kick*|step*|scoot*|stride*"],
      ["交代借惯性滑行", "coast*|glide|gliding|slide|sliding|momentum|carry me|let the board go|roll*|how far i go|how far i travel"],
    ],
    examples: ["A few short steps, then let the board glide."],
    wrong: ["I'd just show them how to glide."],
  },
  {
    scene: "casi-onefoot", round: 4,
    context: "学员刚才一直低头找防滑垫，现在刚刚用鞋底找到了它。你正在做最后一次原地检查。",
    points: [
      ["提示视线方向", "eyes up|eyes ahead|eyes forward|look up|look ahead|looking ahead|look straight ahead|look forward|head up|watch me|look at me|without looking down|looking up"],
      ["让他再找一次落脚点", "find*|feel*|locate*|pad|bumps|spot|place your foot|do it again|try again|repeat*|one more time|once more"],
    ],
    reject: "keep looking down|eyes down|look down first",
    examples: ["Look at me and try to find the pad again."],
    wrong: ["Sure, keep looking down until you find it."],
  },
  {
    scene: "casi-transition", round: 1,
    context: "刚才两弯衔接不太顺。用第一人称描述你感觉到的异常，以及大概发生在什么时候。",
    points: [
      ["用自己的话描述不连贯的感觉", "dead spot|pause*|hesita*|stuck|lag*|late|too slow|felt slow|a bit slow|delay*|gap|flat spot|awkward|lost|jerk*|stiff|stopped|stall*|extra beat|wait*|hiccup|hitch|hang*|held|holding|rushed|bump*|choppy"],
      ["定位到某一条刃或换刃阶段", "heel*|toe*|old edge|first edge|new edge|between turns|between the turns|switch*|chang* edges|edge change|release*|coming off|came off|midway|halfway|flat base|just before|just after"],
    ],
    examples: ["I hesitated as I switched edges."],
    wrong: ["It felt really smooth on my toe edge."],
  },
  {
    scene: "casi-transition", round: 4,
    context: "换刃时两弯之间总有一小段停顿。你打算调整后再滑一趟，怎么检验效果？",
    points: [
      ["说出用来检验的节奏线索", "count*|rhythm|beat*|timing|tempo|pace|cadence|between turns|between the turns|edge change*|transition*|link*|switch*|turns flow"],
      ["说明要检查的变化", "extra beat|pause*|hesitat*|delay*|gap*|dead spot|smoother|smoothly|even|consistent|steady|regular|missing beat|flow*|continuous|quicker|sooner|less time|same amount of time|same rhythm|same timing"],
    ],
    examples: ["I'd check whether I can keep a steady rhythm."],
    wrong: ["I'd count how many turns I did."],
  },
  {
    scene: "casi-analysis", round: 3,
    context: "滑手刚过红旗，雪面上细窄的滑痕就变成了一片宽痕。你没看到当时的动作，试着解释这个现象。",
    points: [
      ["提出雪板侧滑或板尾偏移的可能", "slid*|slip*|skid*|drift*|swing*|swung|wash* out|pushed out|kicked out|broke loose|lost grip|lost its grip|moved sideways|fishtail*"],
      ["表明只是推测或需要再观察", "may|maybe|might|could*|possibly|probably|perhaps|seems|looks like|looked like|guess*|i think|i suspect|imagine|another|again|check|confirm|watch|need to see|to be sure"],
    ],
    reject: "definitely|certainly|must have|for sure it",
    examples: ["The tail might have skidded sideways."],
    wrong: ["It definitely skidded."],
  },
  {
    scene: "casi-analysis", round: 4,
    context: "你推测滑手经过红旗时板尾偏出了原本的轨迹。这次要观察雪板两端来验证。",
    points: [
      ["观察雪板后端", "tail*|back of the board|back end|rear|back of their board|back of his board|back of her board"],
      ["以板头轨迹作比较", "nose*|tip|front end|front of|front track|front part|front path|lead end"],
    ],
    examples: ["I'd check if the tail follows the tip."],
    wrong: ["I'd only watch their knees."],
  },
  {
    scene: "casi-delivery", round: 2,
    context: "你准备给全组示范一个脚下动作。有学员举手反映了问题。请处理后再向全组确认。",
    points: [
      ["调整站位或队形", "semicircle|semi circle|circle|half circle|spread*|move*|step*|come closer|come forward|come around|come round|stand here|stand beside|stand next to|front row|switch places|swap places|change places|change positions|gather*|line up|fan out|make room"],
      ["确认能否看到示范", "can you see|can everyone see|can everybody see|can you all see|can we all see|everyone can see|everybody can see|better view|see me|see my|see both|visible|does that help|is that better|clear view"],
    ],
    examples: ["Come closer. Can you see my feet now?"],
    wrong: ["I'll show you my feet again."],
  },
  {
    scene: "casi-delivery", round: 4,
    context: "刚示范完单脚蹬滑后如何放下没固定的那只脚。请设计一个现场提问来检验理解。",
    points: [
      ["请学员指出或描述所见", "point*|show*|tell*|describe*|ask*|explain*|who knows|where did|where was|where should|which spot|what did|who saw|who noticed|where do|where does"],
      ["聚焦落脚点", "land*|put my|place my|put the|put your|place the|place your|rest my|rest your|pad|foot go|boot go|foot went|boot went|foot was|boot was|my foot|my boot|loose foot|back foot|free foot"],
    ],
    examples: ["Where did I put my back foot after the push?"],
    wrong: ["Can you tell me what you saw?"],
  },
  {
    scene: "casi-debrief", round: 3,
    context: "前三名学员已经能独立连弯。第四名还要靠你喊拍子才行。你希望她逐渐独立。",
    points: [
      ["围绕拍子或连弯节奏安排练习", "count*|beat*|rhythm|timing|tempo|pace|cadence|call out|cue*|time her turns"],
      ["把主动权交给学员", "herself|on her own|independen*|alone|her own|by herself|without me|without my|let her|have her|ask her|get her|she counts|she can count|her to count|let the student|let the rider|student count*|student do|rider count*|take over|take the lead"],
    ],
    reject: "ill count for her|i would count for her|id count for her",
    examples: ["I'd have her call out the beats on her own."],
    wrong: ["I'd count for her."],
  },
  {
    scene: "casi-debrief", round: 4,
    context: "你刚上完一堂课，学员滑一趟就到了下课时间。复盘时说说下次怎么分配课堂时间。",
    points: [
      ["说清哪一部分可以精简", "less time|shorter|shorten|cut down|cut back|cut the|reduce|less talk*|talk less|explain less|speak less|briefer|brief|concise|quicker demo|keep it short|keep it simple|fewer words"],
      ["说明要增加什么练习机会", "practice|practise|practising|practicing|another run|extra run|more runs|more time riding|ride more|more riding|more turns|more tries|another try|more attempts|more time on snow|more time on the snow|more laps|another lap|more mileage"],
    ],
    examples: ["I'd talk less and let them ride more."],
    wrong: ["I'd spend less time on practice and talk more."],
    reject: "less time on practice|less practice|fewer runs|less time riding|more time talking|talk more",
  },
  {
    scene: "casi-intake", round: 1,
    context: "你第一次带这位学员。为了安排第一趟滑行，先了解他的滑雪经历和感受。",
    points: [
      ["了解以前练过什么或滑到什么程度", "tried|last time|last run|last lesson|experience*|ridden|on a board before|snowboard* before|done before|past|what did you do|what did you learn|how long|how often|what can you do|previous*|skill*|level|can you turn|can you stop|ever been|your last|been riding"],
      ["询问感受或信心", "feel*|felt|comfort*|confiden*|enjoy*|liked|what was it like|difficult|easy|hard|scary|scared|worr*|nervous|struggle*|how did it go|how was it"],
    ],
    examples: ["Have you ridden before? How comfortable are you on the board?"],
    wrong: ["When was your last lesson?"],
  },
  {
    scene: "casi-intake", round: 3,
    context: "你在做学员摸底。听对方描述上次滑雪的经历，追问几个弯之间是如何衔接的。",
    points: [
      ["向学员追问细节", "could you|did you|can you|do you|were you|are you|would you|how|what happened|id ask|i would ask|were they|were those|was there|did they|could they|you could"],
      ["区分连弯与单个转弯", "string*|link*|join them|join the turns|join your turns|connect|connected|connecting|them together|turns together|consecutive*|continuous*|in a row|back to back|one at a time|one by one|stop between|stop in between|stop after|stop each|stop every|without stopping|stop at the end|pause between|pause after|between turns|between the turns|separate turns|single turn*|one after another"],
    ],
    examples: ["Did you link them, or did you stop between turns?"],
    wrong: ["Could you do those turns faster?"],
  },
  {
    scene: "casi-intake", round: 6,
    context: "你正在与学员做课前沟通。用一句自然的英语提问，让他自己说出本节课的目标。",
    points: [
      ["直接问学员想做什么", "what would you|what do you|what are you|what is your|whats your|what are your|is there|anything you|how would you|what will you|what skill*|would you like|do you want|would you love"],
      ["把问题落到具体的学习期待", "goal*|learn*|improv*|focus on|work on|practice|practise|try today|try next|achieve|accomplish|able to|master|by the end|after our lesson|after this lesson|end of the day|hop* to|better at|interested in|aim* for|get better"],
    ],
    examples: ["What's your goal for today?", "Is there a skill you'd like to work on?"],
    wrong: ["What would you like for lunch?"],
  },
  {
    scene: "casi-intake", round: 7,
    context: "学员描述了自己的滑行目标。请继续追问，缩小练习范围。",
    points: [
      ["询问具体情境", "when do you|when is it|when are you|where do you|where is it|where are you|where does|where would|which|what part|what kind|what type|what slope*|what terrain|is it|do you fall|do you lose|do they|are you|does it|tell me when|tell me where"],
      ["定位落后的时机或地形", "fall behind|lose them|lose ground|get left behind|struggle|slower|slow down|trouble|hardest|difficult|hard to|cant keep up|in turns|during turns|the turns|when turning|flat*|steep*|bump*|traverse*|slope*|groomer*|terrain|keep up|struggle*|get separated"],
    ],
    examples: ["When do you usually lose ground?", "Is it harder on the flats or the steeps?"],
    wrong: ["Which friends do you ride with?"],
  },

  {
    scene: "casi-sideslip", round: 2,
    context: "你正在介绍双脚固定的横滑降练习。学员不明白练习的用途，请用简单的英语回应。",
    points: [
      ["讲清如何控制滑行速度", "slow*|speed|brake|braking|decelerate|control how fast|go more slowly"],
      ["说明练习停车的目的", "stop*|halt|standstill|stand still|come to rest|complete rest"],
    ],
    reject: "go faster|speed up|gain speed",
    examples: ["You'll learn to control your speed and come to a stop."],
    wrong: ["It helps you speed up and stop quickly."],
  },
  {
    scene: "casi-sideslip", round: 3,
    context: "一名初学者要第一次练横滑降。告诉学员你会选什么样的场地，说出两个特点。",
    points: [
      ["说明地形适合初学者", "beginner*|green|gentle|easy|bunny|learning area|gradual|low angle|mellow|small hill|shallow|slight slope|nursery slope|mild"],
      ["考虑人流、空间或缓冲区域", "quiet|wide|open|room|space|runout|run out|clear|uncrowded|empty|low traffic|less traffic|little traffic|few people|not crowded|not busy|away from|flat at the bottom"],
    ],
    reject: "steep slope|black diamond|crowded slope|busy area|no room",
    examples: ["A wide green run with very little traffic."],
    wrong: ["A crowded beginner slope with no room."],
  },
  {
    scene: "casi-sideslip", round: 4,
    context: "你扮演教练。学员正尝试横滑降，问你脚下应该有什么感觉。",
    points: [
      ["描述脚下的受力或位置", "weight|pressure|heels|feet|foot|both sides|each side|legs"],
      ["说清左右是否均衡", "equal*|even|evenly|same weight|same pressure|same amount|same on|same under|balanced|balance|symmetrical|fifty fifty|50 50|half on|half your|neither|centred|centered|split between"],
    ],
    reject: "uneven|one foot only|all on one|all your weight on your left|more weight on your right|more weight on your left",
    examples: ["You should feel even pressure on both heels."],
    wrong: ["You should feel uneven pressure on your feet."],
  },
  {
    scene: "casi-sideslip", round: 9,
    context: "学员能用脚跟刃横滑降和停车了，现在想把停车做得更平顺。请给一个脚下动作提示。",
    points: [
      ["给出抬脚尖或逐渐增加刃角的提示", "lift* your toes|rais* your toes|bring your toes|bringing your toes|pull* your toes|toes up|toe* higher|toe edge up|lift* the toes|rais* the toes|lift* your toe edge|increas* the edge angle|increas* your edge angle|more edge|roll* onto your heels|tip* the board"],
      ["说清动作要有渐进变化", "gradual*|slowly|real slow|gentl*|little by little|bit by bit|a bit at a time|a little at a time|progressive*|smooth*|ease*|easing|softly|take your time|over a few seconds|in small steps"],
    ],
    reject: "all at once|as fast as|suddenly|as quickly|as hard as",
    examples: ["Bring your toes up a little at a time."],
    wrong: ["Lift your toes all at once as you slow down."],
  },
  {
    scene: "casi-sideslip", round: 10,
    context: "一位学员练完横滑降，请告诉他你会从哪两方面观察练习效果。",
    points: [
      ["能主动控制启停", "stop*|come to a halt|standstill|start at will|control your speed|slow down when|brake when"],
      ["能控制滑行方向", "without drift*|no drift*|dont drift|avoid drift*|without veer*|without slid* sideways|go straight|straight down|straight line|stay straight|keep straight|in a line|in your lane|stay in the middle|stay centred|stay centered|either side|side to side|same path|board across|on course"],
    ],
    reject: "keep drifting|drift to the left|drift to the right|uncontrolled",
    examples: ["You can go straight down and stop whenever you want.", "You don't drift sideways, and you can stop on cue."],
    wrong: ["You can stop quickly."],
  },

  {
    scene: "casi-pendulum", round: 1,
    context: "你在向考官介绍教案。请说出下一项练习的名称，并简短描述动作。",
    points: [
      ["说出落叶飘练习", "pendulum*|falling leaf|falling leaves|floating leaf|leaf drill|leaf exercise"],
      ["描述左右移动或使用同一条刃", "side to side|back and forth|left and right|left then right|both directions|both ways|each way|either way|one edge|same edge|diagonal*|zigzag*|zig zag*|sideways|across the hill|across the slope"],
    ],
    examples: ["I'd try the falling leaf, moving back and forth."],
    wrong: ["I'd do the falling leaf."],
  },
  {
    scene: "casi-pendulum", round: 2,
    context: "你在给一位没听过术语的学员解释路线，尽量用日常英语。",
    points: [
      ["说出第一段移动的方向", "left|right|diagonal*|one way|one side|one direction|across|side to side|back and forth|zigzag*|zig zag*|like a leaf"],
      ["描述折返或反复移动", "back|return*|other way|other side|other direction|opposite|reverse|switch direction*|change direction*|then right|then left|then to the|left and right|right and left|side to side|back and forth|zigzag*|zig zag*"],
    ],
    reject: "only one direction|never turn back",
    examples: ["Slide one way, then come back the other way."],
    wrong: ["Just slide to the left."],
  },
  {
    scene: "casi-pendulum", round: 3,
    context: "学员准备学落叶飘。描述你可以怎样把整条路线画给他看。",
    points: [
      ["说出画图或标记的方式", "draw*|sketch*|trace*|mark*|map out|outline|use my finger|use my glove|show* in the snow|line in the snow|diagram|picture"],
      ["表示折返的形状或位置", "zigzag*|zig zag*|z shape*|letter z|like a z|switch* direction*|chang* direction*|turn* around|turning point*|back and forth|side to side|left and right|diagonal*|arrows|reverse*|point* where|left then right|one way then|other way"],
    ],
    examples: ["I'd sketch a Z shape in the snow."],
    wrong: ["I'd draw a straight line downhill."],
  },
  {
    scene: "casi-pendulum", round: 5,
    context: "全组在练落叶飘，下一位学员准备出发。请告诉他往哪两个方向看。",
    points: [
      ["注意从坡上过来的人", "uphill|up hill|up the hill|up the slope|above*|behind*|over your shoulder|over my shoulder|up the run|coming down|from the top|upslope"],
      ["检查准备经过的路线", "path|route|way is clear|way ahead|way across|across the slope|across the hill|your line|my line|where youre going|where youll go|where youre riding|in front|ahead|downhill|practice area|both ways|both directions|both sides|clear to go|clear to cross|clear to ride|space to ride|room to go|room to move"],
    ],
    reject: "ignore other|skip the check|dont check",
    examples: ["Look uphill, then make sure your path is clear."],
    wrong: ["Just look straight ahead."],
  },
  {
    scene: "casi-pendulum", round: 8,
    context: "学员刚练完向左移动，正准备往右返回。他不确定要怎么换方向。",
    points: [
      ["直接说明用刃是否改变", "same edge|one edge|stay on|keep the edge|keep your edge|keep that edge|hold the edge|hold your edge|dont change|dont switch|no need to switch|no need to change|without changing|without switching|no edge change|no you dont|no you do not"],
      ["说清返程由哪只脚带头", "right foot|right leg|right side|lead with your right|lead with the right|right one|other foot|opposite foot|switch feet|change feet|switch your lead|other leg|back foot"],
    ],
    reject: "yes you do|change to|you need to change edges|switch to the|switch edges first|left foot lead|switch to your|you should change edges",
    examples: ["Keep the same edge and let the other foot lead."],
    wrong: ["Yes, you do. Keep the same edge and lead with the right foot."],
  },

  {
    scene: "casi-linked", round: 1,
    context: "考官要你观察一名学员的整趟连弯，重点是控速。说说你准备怎样观察。",
    points: [
      ["指出要观察的滑行表现", "speed*|pace|tempo|momentum|how fast|how quickly|how slow*|faster|slower|accelerat*|decelerat*"],
      ["观察整趟走势或前后变化", "chang*|throughout|entire|whole|overall|big picture|from top to bottom|down the run|down the hill|each turn|every turn|between turns|turn to turn|first and last|start to finish|compare*|consistent*|steady|stable|smooth*|speed* up|slowing down|faster|slower|increas*|decreas*|gain*|los* speed|maintain*"],
    ],
    examples: ["I'd watch whether their speed stays consistent from top to bottom."],
    wrong: ["I'd look at the rider's speed."],
  },
  {
    scene: "casi-linked", round: 5,
    context: "刚才那段坡忽陡忽缓，滑手做出的弯形也在变。考官要你想办法验证两者有没有关系。",
    points: [
      ["再观察一组可比较的滑行", "again|another|repeat*|more turns|new set|second|same turns|same drill|same exercise|compare*|redo*|try it|do it|ride it|watch them|watch the rider|get them to ride|have them ride|ask them to ride"],
      ["选择条件更一致的地形", "uniform|even|consistent|constant|smooth*|groomed|regular|steady|same pitch|same gradient|similar pitch|same steepness|same angle|level|flatter|less variable|fewer changes|without changes|more predictable"],
    ],
    examples: ["I'd have them repeat the same drill on a slope with a consistent pitch."],
    wrong: ["I'd watch them ride the same bumpy run again."],
  },
  {
    scene: "casi-linked", round: 6,
    context: "你发现学员每到脚尖刃收弯时就会急着换刃。请问问学员当时的感受。",
    points: [
      ["用问题引导学员说出感受", "what do you feel|what did you feel|how does|how did|how do you feel|what happens|what happened|does it feel|did it feel|can you feel|do you feel|did you feel|do you notice|did you notice|what are you feeling|tell me how|tell me what|how it feels|how it felt|what they feel|what they felt|what youre feeling|what you feel|are you feeling"],
      ["定位到动作时机或脚下感觉", "toe*|feet|foot|edge*|finish*|end of|end your|end the|before|as you|when you|switch*|pressure|weight|transition*|underfoot"],
    ],
    examples: ["How does it feel when you come off your toe edge?"],
    wrong: ["How do you feel about the weather?"],
  },
  {
    scene: "casi-linked", round: 10,
    context: "刚才学员两个方向的弯形不一样，越滑越快。你给了一条动作提示，接下来怎么检验效果？",
    points: [
      ["对比两个方向的弯形", "shape*|round*|symmetr*|match*|both turns|heel* and toe*|toe* and heel*|both edges|both sides|turns look|turn size|same size|same radius|same arc|same length|more even turns|similar turns"],
      ["看速度能否稳定", "speed*|pace|tempo|fast*|slower|slow down|accelerat*|rhythm|consistent timing|control how fast"],
    ],
    examples: ["Both turns should look alike and the pace should stay steady."],
    wrong: ["I'll see if the turn shapes match."],
  },

  {
    scene: "casi-reteach", round: 1,
    context: "你刚讲完如何起弯、收弯。学员不太明白。请先问清他卡在哪里。",
    points: [
      ["邀请学员指出不清楚的地方", "which part|which bit|which step|which section|which end|which one|what part*|where are you|where did|where was|what was|whats|what is|what did|what dont|what do|what felt|can you tell|could you tell|is it|was it|do you mean|did you mean|are you having|what confused|what seems|what should i explain|what would you like me to"],
      ["聚焦困惑或具体动作环节", "confus*|unclear|hard*|troubl*|difficult|struggl*|miss*|unsure|stuck|challeng*|understand|make sense|clear|get lost|lose you|lost you|starting|start of the turn|at the start|the finish|the end|ending|finish* the turn|finishing|begin*|entry|exit|first part|last part|go over again|repeat*|explain*"],
    ],
    examples: ["What part was unclear?", "Was it the beginning or the end of the turn?"],
    wrong: ["Which slope do you like?"],
  },
  {
    scene: "casi-reteach", round: 2,
    context: "你在教初学者转弯。请换一种说法，让他能想象出一个弯结束时雪板的样子。",
    points: [
      ["说出雪板或板头的朝向", "board*|nose|tip|point*|face*|facing|aim*|turn until|keep turning|end up|ride until|travel*|go until"],
      ["描述横过坡面的方向", "across|sideways|along the hill|one side of the|other side of the|left or right|perpendicular|crosswise|across the fall line|side to side"],
    ],
    reject: "pointing straight down|point straight down|pointing downhill|point downhill|nose downhill",
    examples: ["Keep turning until the nose points across the slope."],
    wrong: ["The nose should point straight down."],
  },
  {
    scene: "casi-reteach", round: 3,
    context: "你在教初学者转弯。只用语言解释好像没用，请当场换个办法让他看懂。",
    points: [
      ["换用画图或动作示范", "draw|drawing|trace*|sketch*|mark*|illustrat*|demonstrat*|map it out|watch me|watch my|follow me|show you|show it|show how|do it|ride it|model*|make a|use my|use a|act it out|walk you through|play* a video"],
      ["把示范方式具体说出来", "snow|glove*|hand*|finger*|line|shape*|arc|curve*|circle*|picture*|diagram*|board*|slope|slow*|motion|turn*|tracks|path|video|drawing|stick|pole|paper|feet|boot*|arms|visual*"],
    ],
    examples: ["Watch me do a slow turn.", "I'll draw the path with my finger."],
    wrong: ["Yes, I can show you.", "I'll explain it again."],
  },
  {
    scene: "casi-reteach", round: 6,
    context: "学员知道路线，却一连做几个弯就很急。请给他一次更简单、结束点很明确的任务。",
    points: [
      ["把任务缩减到一次转弯", "single turn|one turn|1 turn|just one|only one|a turn|one at a time|one by one|one simple turn|one round turn|one slow turn|one easy turn|one big turn|one full turn|first turn|each turn|every turn"],
      ["指定停车或停顿", "stop*|pause*|come to rest|come to a halt|standstill|stand still|take a break|take a breath|rest at the end|wait there"],
    ],
    reject: "without stopping|no stop*|dont stop|two turns|more turns|keep going",
    examples: ["Try just one turn and stop beside me."],
    wrong: ["Try one turn without stopping."],
  },
];

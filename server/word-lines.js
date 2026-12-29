// 只校正这些教材原句，保留整句的连读和停顿。旧音素来自当前版本的
// Kokoro 英语前端。升级模型时，word-sound 测试会检查这些音素是否仍然匹配。
// 词库键 | 词性 | 原句 | 原美式音素 | 原英式音素（相同时省略） | 屈折词尾
const table = `
absent|v|He had to absent himself from the meeting.|ˈæbsənt|ˈabsənt
abuse|v|Some bosses abuse their power.|ɐbjˈuːs
accent|v|Blue tiles accent the white walls.|ˈæksənt|ˈaksənt
advocate|n|She's an advocate for newcomers.|ˈædvəkˌeɪt|ˈadvəkˌeɪt
affect|n|The therapist noted a change in his affect.|ɐfˈɛkt
ally|v|The smaller parties chose to ally with each other.|ˈælaɪ|ˈalaɪ
articulate|adj|She is very articulate in interviews.|ɑːɹtˈɪkjʊlˌeɪt|ɑːtˈɪkjʊlˌeɪt
associate|v|I associate this smell with my childhood.|ɐsˈoʊsɪˌeɪt|ɐsˈəʊsɪˌeɪt
associate|n|He's a business associate of mine.|ɐsˈoʊsɪˌeɪt|ɐsˈəʊsɪˌeɪt
associate|adj|She's an associate professor of history.|ɐsˈoʊsɪˌeɪt|ɐsˈəʊsɪˌeɪt
attribute|v|Experts attribute the rise to higher demand.|ˈætɹɪbjˌuːt|ˈatɹɪbjˌuːt
buffet|n|The buffet is all you can eat.|bˈʌfeɪ
casi:initiate|n|As a new initiate, I had a lot to learn.|ɪnˈɪʃɪˌeɪt
casi:overhang|n|Can you compare the overhang at the heel and the toe?|ˌoʊvɚhˈæŋ|ˌəʊvəhˈaŋ
casi:overlap|n|There's some overlap between the lessons.|ˌoʊvɚlˈæp|ˌəʊvəlˈap
casi:recap|n|Give the parents a quick recap of what their child learned today.|ɹᵻkˈæp|ɹɪkˈap
casi:recap|v|Let's recap what we learned today.|ɹᵻkˈæp|ɹɪkˈap
casi:traverse|n|Try a longer traverse between your turns.|tɹɐvˈɜːs
close|v|Please close the gate.|klˈoʊs|klˈəʊs
close|n|The meeting came to a close.|klˈoʊs|klˈəʊs
combine|n|The farmer drove a combine across the field.|kəmbˈaɪn
complex|adj|It's a complex problem.|kˈɑːmplɛks|kˈɒmplɛks
concrete|v|They plan to concrete the driveway.|kˈɑːŋkɹiːt|kˈɒŋkɹiːt
conflict|v|These dates conflict with my exams.|kˈɑːnflɪkt|kˈɒnflɪkt
consult|n|I have a consult with a specialist tomorrow.|kənsˈʌlt
content|adj|I'm content with my life.|kˈɑːntɛnt|kˈɒntɛnt
content|v|I had to content myself with a photo.|kˈɑːntɛnt|kˈɒntɛnt
contrast|v|Contrast these two photos.|kˈɑːntɹæst|kˈɒntɹast
convert|n|I'm a recent convert to cycling.|kənvˈɜːt
convoy|v|The ships will convoy the cargo vessels to port.|kˈɑːnvɔɪ|kˈɒnvɔɪ
decrease|v|The number of cases decreased.|dˈiːkɹiːst|dˈiːkɹiːst|t
default|n|The app uses English by default.|dᵻfˈɔlt|dɪfˈɒlt
default|adj|Change your default browser.|dᵻfˈɔlt|dɪfˈɒlt
delegate|n|Delegates from ten countries attended.|dˈɛlɪɡˌeɪts|dˈɛlɪɡˌeɪts|s
detail|n|Tell me the details.|diːtˈeɪlz|dˈiːteɪlz|z
discount|v|They discount bread at the end of the day.|dˈɪskaʊnt
document|v|Please document each step.|dˈɑːkjuːmənt|dˈɒkjuːmənt
entrance|v|Her songs entrance the audience.|ˈɛntɹəns
excess|adj|Remove the excess oil.|ɛksˈɛs
excuse|v|Please excuse my mistake.|ɛkskjˈuːs
experiment|v|We like to experiment with spices.|ɛkspˈɛɹɪmənt
exploit|v|Some employers exploit temporary workers.|ˈɛksplɔɪt
export|v|Canada exports oil to the United States.|ˈɛkspoːɹts|ˈɛkspɔːts|s
firearms:resume|n|Please attach your resume to the email.|ɹᵻzˈuːm|ɹɪzjˈuːm
frequent|v|Students frequent this café.|fɹˈiːkwənt
impact|v|Weather can impact travel plans.|ˈɪmpækt|ˈɪmpakt
implement|v|The city will implement the plan next year.|ˈɪmplɪmənt
import|n|This cheese is an import from France.|ɪmpˈoːɹt|ɪmpˈɔːt
initiate|n|Each initiate received a badge.|ɪnˈɪʃɪˌeɪt
insert|v|Please insert your card.|ˈɪnsɜːt
insult|v|I didn't mean to insult you.|ˈɪnsʌlt
intrigue|n|The story is full of political intrigue.|ɪntɹˈiːɡ
invite|n|Thanks for the invite.|ɪnvˈaɪt
legitimate|v|A vote would legitimate the new council.|lədʒˈɪɾᵻmət|lədʒˈɪtɪmət
minute|adj|We noticed a minute difference in colour.|mˈɪnɪt
offset|v|The rebate will offset the cost.|ˈɔfsɛt|ˈɒfsɛt
outside|adj|We need outside help.|aʊtsˈaɪd
outside|n|Paint the outside of the box.|aʊtsˈaɪd
overall|adj|What's your overall impression?|ˌoʊvɚɹˈɔːl|ˌəʊvəɹˈɔːl
overdose|v|It is possible to overdose on some medicines.|ˈoʊvɚdˌoʊs|ˈəʊvədˌəʊs
overhaul|n|The system needs an overhaul.|ˌoʊvɚhˈɔːl|ˌəʊvəhˈɔːl
overlook|n|We stopped at a scenic overlook.|ˌoʊvɚlˈʊk|ˌəʊvəlˈʊk
overnight|adj|We took an overnight train.|ˌoʊvɚnˈaɪt|ˌəʊvənˈaɪt
proceeds|v|Work proceeds as planned.|pɹˈoʊsiːdz|pɹˈəʊsiːdz
produce|n|The produce section is at the front.|pɹˈɑːduːs|pɹˈɒdjuːs
rebate|v|The company will rebate part of the fee.|ɹˈiːbeɪt
rebound|n|Analysts expect a rebound in sales.|ɹᵻbˈaʊnd|ɹɪbˈaʊnd
rebuild|n|The team is in the middle of a rebuild.|ɹᵻbˈɪld|ɹɪbˈɪld
recess|v|The committee will recess until noon.|ɹˈiːsɛs
record|v|Record your voice and listen.|ɹˈɛkɚd|ɹˈɛkɔːd
recount|n|The close result triggered an automatic recount.|ɹᵻkˈaʊnt|ɹɪkˈaʊnt
refill|n|Free refills on coffee.|ɹᵻfˈɪlz|ɹɪfˈɪlz|z
refill|v|Could you refill my water bottle?|ɹᵻfˈɪl|ɹɪfˈɪl
refund|v|The store will refund the difference.|ɹᵻfˈʌnd|ɹɪfˈʌnd
refuse|n|Please put household refuse in the bin.|ɹᵻfjˈuːz|ɹɪfjˈuːz
reject|n|This shirt is a factory reject.|ɹᵻdʒˈɛkt|ɹɪdʒˈɛkt
repeat|n|This episode is a repeat.|ɹᵻpˈiːt|ɹɪpˈiːt
reprimand|v|The officer was reprimanded.|ɹˈɛpɹɪmˌændᵻd|ɹˈɛpɹɪmˌandɪd|ɪd
research|n|New research shows the benefits of exercise.|ɹᵻsˈɜːtʃ|ɹɪsˈɜːtʃ
resume|n|Can you look at my resume?|ɹᵻzˈuːm|ɹɪzjˈuːm
segment|v|We segment the market by age.|sˈɛɡmənt
separate|v|Separate the whites from the yolks.|sˈɛpɹət
subject|v|Don't subject yourself to that pressure.|sˈʌbdʒɛkt
sublet|v|Can I sublet my room for the summer?|sˈʌblət
sublet|n|I found a summer sublet near campus.|sˈʌblət
supplement|v|I tutor to supplement my income.|sˈʌplɪmənt
transport|v|Trucks transport goods across Canada.|tɹˈænspoːɹt|tɹˈanspɔːt
underground|adj|There's underground parking.|ˌʌndɚɡɹˈaʊnd|ˌʌndəɡɹˈaʊnd
underground|n|We took the London Underground.|ˌʌndɚɡɹˈaʊnd|ˌʌndəɡɹˈaʊnd
underline|n|Remove the underline from the title.|ˌʌndɚlˈaɪn|ˌʌndəlˈaɪn
update|v|Please update your address.|ˈʌpdeɪt
upload|v|Upload your documents.|ˈʌploʊd|ˈʌpləʊd
upset|n|The final ended in a major upset.|ʌpsˈɛt
`;

export const wordLines = new Map();
for (const row of table.trim().split("\n")) {
  const [key, pos, text, us, gb = us, suffix = ""] = row.split("|");
  wordLines.set(text, { key, pos, us, gb, suffix });
}

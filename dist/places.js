// Each lesson has one home. Rooms select the illustration and the reusable cast layout.
const rooms={
 cafe:['Diǎndān guìtái','点单柜台','Order counter'],coffeeSeat:['Zuòwèi qū','座位区','Seating area'],pickup:['Qǔcān qū','取餐区','Pick-up counter'],
 fruit:['Shuǐguǒ qū','水果挑选区','Fruit display'],scale:['Chēngzhòng qū','称重区','Weighing station'],payFruit:['Shuǐguǒdiàn shōuyíntái','水果店收银台','Fruit checkout'],
 breakfast:['Zǎocāndiàn','早餐店','Breakfast shop'],bubble:['Nǎichádiàn','奶茶店','Bubble tea shop'],mart:['Biànlìdiàn','便利店','Convenience store'],
 clothing:['Fúzhuāngdiàn','服装店','Clothing shop'],beads:['Pīndòudiàn','拼豆店','Bead studio'],fitting:['Shìyījiān','试衣间','Fitting room'],mall:['Shāngchǎng dàtīng','商场大厅','Mall lobby'],
 school:['Jiàoshì','教室','Classroom'],hall:['Zǒuláng','走廊','Corridor'],office:['Lǎoshī bàngōngshì','老师办公室','Teachers’ office'],
 apartment:['Gōngyù kètīng','公寓客厅','Living room'],kitchen:['Chúfáng','厨房','Kitchen'],bedroom:['Wòshì','卧室','Bedroom'],
 hotel:['Jiǔdiàn dàtīng','酒店大堂','Hotel lobby'],elevator:['Diàntī kǒu','电梯口','Elevator lobby'],room:['Jiǔdiàn kèfáng','酒店客房','Hotel room'],
 airport:['Zhíjī guìtái','值机柜台','Check-in counter'],security:['Ānjiǎn chù','安检处','Security checkpoint'],gate:['Dēngjīkǒu','登机口','Boarding gate'],baggage:['Xíngli tíqǔ chù','行李提取处','Baggage claim'],arrivals:['Dàodá dàtīng','到达大厅','Arrivals hall'],pickupTaxi:['Jīchǎng shàngchē diǎn','机场上车点','Airport taxi pick-up'],
 road:['Chūzūchē nèi','出租车内','Inside a taxi'],ward:['Bìngfáng','病房','Hospital ward'],register:['Guàhào chù','挂号处','Registration'],pharmacy:['Yàofáng','药房','Pharmacy'],hospital:['Zhěnshì','诊室','Consultation room'],
 restaurant:['Cāntīng · Yòngcān qū','餐厅 · 用餐区','Dining area'],payFood:['Cāntīng shōuyíntái','餐厅收银台','Restaurant checkout'],
 trail:['Shānjiǎo','山脚','Trailhead'],mountain:['Bànshānyāo','半山腰','Mountainside'],summit:['Shāndǐng','山顶','Summit'],fish:['Hébiān diàoyú','河边钓鱼','Fishing by the river'],
 train:['Dìtiě chēxiāng','地铁车厢','Metro train'],exit:['Dìtiě chūkǒu','地铁出口','Metro exit'],subway:['Dìtiě rùkǒu','地铁入口','Metro entrance']
};
function buildPlaces(scenes,all,words,practice){
 for(let [id,icon,color,roof,topic] of [['fruit','🍎','#fde3ac','#bd5648','买水果 · 称重 · 结账'],['breakfast','🥟','#ffe3af','#b06446','点早餐 · 数量'],['bubble','🧋','#fbdac6','#bd6583','冰度 · 甜度'],['mart','🏪','#cde9ce','#258881','购物 · 付款']]){
 let [,zh,en]=id==='fruit'?['','水果店','Fruit shop']:rooms[id];scenes.push({id,zh,en,level:'HSK 1–3',topic,icon,color,roof})
 }
 const split=s=>s.split('|'),rows=s=>s.split('\n').map(split),get=id=>all.find(x=>x.id===id);
 const home=(id,p,r=p)=>{const a=get(id),b=scenes.find(x=>x.id===p);Object.assign(a,{placeId:p,room:r,zh:b.zh,en:b.en,icon:b.icon});return a};
 for(let l of all)l.room=l.placeId;
 const routes={
 breakfast:'ep2 ep18 ep46',fruit:'ep4',apartment:'ep7 ep8 ep12',road:'ep9 ep37',bubble:'ep17',airport:'ep35',hotel:'ep43 ep45 ep47'
 };
 for(const [p,ids] of Object.entries(routes))for(const id of ids.split(' '))home(id,p);
 for(const [r,ids] of Object.entries({payFruit:'ep4',ward:'ep10 ep11',beads:'ep12b',payFood:'ep16',train:'ep21',exit:'ep22',security:'ep25',arrivals:'ep30 ep33 ep34',baggage:'ep31 ep32',pickupTaxi:'ep35',elevator:'ep41',room:'ep42 ep43 ep44 ep45 ep47',trail:'ep48',summit:'ep51 ep52'}))for(const id of ids.split(' '))get(id).room=r;
 function edit(id,roles,lines,lex){
 const l=get(id);l.role=roles.split(' ');l.lines=rows(lines).map(([z,p,e,i],n)=>[z,p,e,Number(i??n%2)]);if(lex)words[id]=lex.split(';').map(split);return l
 }
 function quiz(l,q,correct,other){
 const options=[split(correct),split(other)];l.answer=[...l.id].reduce((n,c)=>n+c.charCodeAt(0),0)%2;if(l.answer)options.reverse();
 l.opts=options.map(x=>x[0]);l.question=split(q)[0];l.practice=practice[l.id]={question:split(q),opts:options.map(x=>x.slice(1))}
 }
 function grammar(l,head,yes,no){
 let a=split(yes),b=split(no);l.grammar=[...split(head),a[0],a.slice(1).join(' · '),b[0],b.slice(1).join(' · ')];l.topic=l.grammar[0]
 }
 function add(id,place,r,title,roles,lines,lex,head,yes,no,q,answer,distractor,level='HSK 2–3'){
 const l={id,title,level,episode:'情景课'};all.push(l);home(id,place,r);edit(id,roles,lines,lex);grammar(l,head,yes,no);quiz(l,q,answer,distractor);return l
 }
 edit('ep8','女生 男生',`我开车送你去医院吧。|Wǒ kāichē sòng nǐ qù yīyuàn ba.|Let me drive you to the hospital.
谢谢，我已经打车了。|Xièxie, wǒ yǐjīng dǎchē le.|Thanks, I’ve already called a taxi.
车到楼下了吗？|Chē dào lóuxià le ma?|Is it downstairs yet?
到了，我这就下去。|Dào le, wǒ zhè jiù xiàqu.|Yes. I’m heading down now.
路上小心！|Lùshang xiǎoxīn!|Take care on the way!`).title='车到楼下了吗？';
 edit('ep9','司机 男生',`您好，请问手机尾号是多少？|Nín hǎo, qǐngwèn shǒujī wěihào shì duōshao?|Hello. What are the last four digits of your phone number?
六七八九。师傅，麻烦您送我去医院。|Liù qī bā jiǔ. Shīfu, máfan nín sòng wǒ qù yīyuàn.|Six seven eight nine. Please take me to the hospital.
好，请系好安全带。|Hǎo, qǐng jì hǎo ānquándài.|Sure. Please fasten your seat belt.
师傅，怎么还没到？|Shīfu, zěnme hái méi dào?|How come we’re not there yet?
别急，过了这个路口马上就到。|Bié jí, guò le zhège lùkǒu mǎshàng jiù dào.|Don’t worry. It’s just past this intersection.`).title='坐出租车去医院';
 edit('ep10','医生 男生',`你哪儿不舒服？|Nǐ nǎr bù shūfu?|What’s bothering you?
我肚子疼。|Wǒ dùzi téng.|My stomach hurts.
你先躺下休息休息。|Nǐ xiān tǎng xià xiūxi xiuxi.|Lie down and rest for a little while.
好的，谢谢大夫。|Hǎo de, xièxie dàifu.|Okay. Thank you, doctor.`,'肚子|dùzi|stomach;疼|téng|to hurt;躺下|tǎng xià|lie down;休息|xiūxi|rest;大夫|dàifu|doctor');
 get('ep11').role=['女生','男生'];get('ep12').role=['女生','男生'];
 edit('ep4','顾客 店员',`老板，一个西瓜和两个苹果，一共多少钱？|Lǎobǎn, yí ge xīguā hé liǎng ge píngguǒ, yígòng duōshao qián?|How much for a watermelon and two apples altogether?
西瓜十二元，苹果八元，一共二十元。|Xīguā shí’èr yuán, píngguǒ bā yuán, yígòng èrshí yuán.|Twelve yuan for the watermelon and eight for the apples. Twenty in total.
我可以扫码吗？|Wǒ kěyǐ sǎomǎ ma?|Can I scan to pay?
可以，请扫这里。|Kěyǐ, qǐng sǎo zhèli.|Yes, please scan here.`);
 quiz(get('ep4'),'一共多少钱？|Yígòng duōshao qián?|How much is the total?','二十元。|Èrshí yuán.|Twenty yuan.','十二元。|Shí’èr yuán.|Twelve yuan.');
 edit('ep12b','女生 男生',`这家拼豆店的颜色真多！|Zhè jiā pīndòudiàn de yánsè zhēn duō!|This bead shop has so many colors!
你想拼什么？|Nǐ xiǎng pīn shénme?|What would you like to make?
我想拼一只黄色的小猫。|Wǒ xiǎng pīn yì zhī huángsè de xiǎomāo.|I’d like to make a yellow kitten.
那我帮你找黄色的豆子。|Nà wǒ bāng nǐ zhǎo huángsè de dòuzi.|I’ll help you find the yellow beads.`,'拼豆|pīndòu|fuse beads;颜色|yánsè|color;黄色|huángsè|yellow;小猫|xiǎomāo|kitten');
 grammar(get('ep12b'),'定语与“的”|颜色 + 的 + 名词|用“的”把颜色和物品连起来。','我想拼一只黄色的小猫。|Wǒ xiǎng pīn yì zhī huángsè de xiǎomāo.|I want to make a yellow kitten.','我不想拼黄色的小猫。|Wǒ bù xiǎng pīn huángsè de xiǎomāo.|I don’t want to make a yellow kitten.');
 quiz(get('ep12b'),'她要找什么颜色的豆子？|Tā yào zhǎo shénme yánsè de dòuzi?|What color beads does she need?','黄色的。|Huángsè de.|Yellow ones.','绿色的。|Lǜsè de.|Green ones.');
 edit('ep17','顾客 店员',`你好，我想要一杯珍珠奶茶。|Nǐ hǎo, wǒ xiǎng yào yì bēi zhēnzhū nǎichá.|Hi, I’d like a bubble milk tea.
要几分糖？|Yào jǐ fēn táng?|How sweet would you like it?
三分糖，少冰，谢谢。|Sān fēn táng, shǎo bīng, xièxie.|Thirty percent sugar and less ice, please.
好的，要大杯还是中杯？|Hǎo de, yào dà bēi háishi zhōng bēi?|Sure. Large or medium?
中杯就好。|Zhōng bēi jiù hǎo.|Medium is fine.`,'珍珠奶茶|zhēnzhū nǎichá|bubble milk tea;三分糖|sān fēn táng|30% sugar;少冰|shǎo bīng|less ice;中杯|zhōng bēi|medium cup');
 grammar(get('ep17'),'问甜度和冰量|要 + 甜度 / 冰量|用“少冰”表示冰少一些，“去冰”表示不加冰。','我要少冰。|Wǒ yào shǎo bīng.|I’d like less ice.','我不要冰。|Wǒ bú yào bīng.|I don’t want ice.');
 quiz(get('ep17'),'顾客要几分糖？|Gùkè yào jǐ fēn táng?|How sweet does the customer want it?','三分糖。|Sān fēn táng.|30% sugar.','半糖。|Bàn táng.|50% sugar.');
 edit('ep18','男生 女生',`早上好！你吃早饭了吗？|Zǎoshang hǎo! Nǐ chī zǎofàn le ma?|Morning! Have you had breakfast?
还没有。这里有什么？|Hái méiyǒu. Zhèli yǒu shénme?|Not yet. What do they have here?
有馄饨、饺子、鸡蛋饼和烧麦。|Yǒu húntun, jiǎozi, jīdànbǐng hé shāomài.|They have wontons, dumplings, egg pancakes and shumai.
我们一起吃馄饨吧。|Wǒmen yìqǐ chī húntun ba.|Let’s have wontons together.`,'早饭|zǎofàn|breakfast;馄饨|húntun|wontons;饺子|jiǎozi|dumplings;鸡蛋饼|jīdànbǐng|egg pancake;烧麦|shāomài|shumai').title='早餐店里有什么？';
 edit('ep24','工作人员 旅客',`这是您的登机牌。|Zhè shì nín de dēngjīpái.|Here is your boarding pass.
谢谢。安检处在哪儿？|Xièxie. Ānjiǎn chù zài nǎr?|Thank you. Where is security?
一直往前走。|Yìzhí wǎng qián zǒu.|Go straight ahead.
好，我们现在去安检吧。|Hǎo, wǒmen xiànzài qù ānjiǎn ba.|Okay, let’s go through security now.`,'登机牌|dēngjīpái|boarding pass;现在|xiànzài|now;安检|ānjiǎn|security screening');
 get('ep35').title='机场上车前放行李';get('ep37').title='车上商量先去哪儿';
 get('ep51').room='mountain';

 // Each pair is Chinese / English. Use the bundled pronunciation dictionary for new text.
 // Classifier, complement and erhua readings used in these dialogues.
 const grouped='今天 明天 昨天 我们 你们 他们 比较 同学们 老师 上课 时间 每天 走廊 办公室 右边 旁边 左边 对面 楼下 门口 服装店 拼豆店 作业 第一次 喜欢 麻烦 苹果 西瓜 正好 颜色 红色 绿色 看起来 舒服 休息 睡觉 觉得 牛肉 羊肉 推荐 好吃 鸳鸯锅 需要 袋子 咖啡 结账 先生 女生 男生 朋友 行李 护照 安检 机场 登机牌 如果 下雨 电梯 过道 座位 谢谢 怎么样 为什么 还有 已经 准备 什么 现在 最后 这个 那个 那边 这里 衣服 年轻 蓝色 小时 水果店 酒店 手机 车费 现金 登机 开始 分钟 医院 登机口 挂号 取药 号码 早饭 一起 鸡蛋 冰箱 起床 出门 排队 车站 决定 以后 请问 公里 里面 这么 一共 隔壁 爬山 聊天 鱼竿 小心 当然 照片 路口 时候'.split(' ');
 const phrases=grouped.map(z=>pinyinPro.pinyin(z)).filter(p=>p.includes(' ')).sort((a,b)=>b.length-a.length);
 function say(z){
  let p=pinyinPro.pinyin(z,{toneSandhi:true}).replace(/nǎ ér/g,'nǎr').replace(/nà ér/g,'nàr').replace(/diǎn ér/g,'diǎnr').replace(/huì ér/g,'huìr').replace(/jiù dé/g,'jiù děi').replace(/ dé /g,' de ').replace(/^bù liǎo/,'bù le').replace(/qún zǐ/g,'qúnzi').replace(/shì shì/g,'shìshi').replace(/hái shì/g,'háishi').replace(/duō shǎo/g,'duōshao').replace(/xiè xiè/g,'xièxie').replace(/xiǎo ān/g,'Xiǎo’ān').replace(/xiǎo lín/g,'Xiǎolín').replace(/wáng lǎo/g,'Wáng lǎo').replace(/shàng hǎi/g,'Shànghǎi').replace(/gè(?= |$)/g,'ge').replace(/shuí/g,'shéi');
  for(let word of phrases)p=p.replaceAll(word,word.replaceAll(' ',''));
  return p.replace(/\s*([，。！？、])/g,(_,c)=>({'，':',','。':'.','！':'!','？':'?','、':','})[c]).replace(/(^|[.!?] )([a-zà-ž])/g,(_,a,c)=>a+c.toUpperCase());
 }
 const tri=s=>{let [z,e]=s.split('/');return [z,say(z),e].join('|')};
 const list=s=>s.split(';').map(tri).join(';');
 const talk=s=>s.split(';').map(a=>tri(a)).join('\n');
 function lesson(path,title,roles,lines,lex,head,pos,neg,questions,level='HSK 2–3'){
  let [id,p,r]=path.split(' ');
  return add(id,p,r||id,title,roles,talk(lines),list(lex),head,Number.isInteger(pos)?tri(lines.split(';')[pos]):tri(pos),tri(neg),...questions.split(';').map(tri),level)
 }
 lesson('fruit fruit','挑水果','顾客 店员',
 '我想买个西瓜。/I’d like a watermelon.;这个怎么样？/How about this one?;这个太大了，有小一点的吗？/This one is too big. Do you have a smaller one?;有，这个小一点。/Yes. This one is a little smaller.',
 '西瓜/watermelon;太/too;大/big;小一点/a little smaller','比较大小|形容词 + 一点|买东西时，可以用“小一点”表示想换个稍小的。','这个小一点。/This one is a little smaller.','这个不够小。/This one isn’t small enough.','顾客想买什么？/What does the customer want?;西瓜/watermelon;香蕉/bananas','HSK 1–2');
 lesson('fruitCost fruit fruit','贵一点还是贵得多？','顾客 店员',
 '一个西瓜和一个苹果各多少钱？/How much for one watermelon and one apple?;一个西瓜十二块，一个苹果两块。/A watermelon is twelve yuan and an apple is two.;这个西瓜比这个苹果贵得多！/This watermelon costs much more than this apple!;是啊，这个苹果没有这个西瓜那么贵。/Right, this apple isn’t as expensive as this watermelon.',
 '一个/one;贵/expensive;贵得多/much more expensive;苹果/apple','说大差别|A 比 B + 形容词 + 得多|“贵一点”表示差价小，“贵得多”表示差价大。这里比较的是各买一个的价钱。',2,'这个西瓜只比这个苹果贵一点。/This watermelon costs only a little more than this apple.','十二块和两块，差价大吗？/Is there a big difference between twelve and two yuan?;差价大。/Yes, a big difference.;只差一点。/Only a small difference.');
 lesson('fruitCount fruit fruit','再买两个就一样多了','顾客 店员',
 '篮子里有几个苹果、几个橙子？/How many apples and oranges are in the basket?;有五个苹果，三个橙子。/Five apples and three oranges.;苹果比橙子多两个。请再给我两个橙子。/There are two more apples than oranges. Two more oranges, please.;好，现在苹果和橙子一样多了。/Sure. Now there are as many apples as oranges.',
 '篮子/basket;橙子/orange;多两个/two more;一样多/the same number','比较个数|A 比 B 多 + 数量短语；A 和 B 一样多|五个比三个多两个。再放两个橙子，两种水果就各有五个了。','苹果比橙子多两个。/There are two more apples than oranges.','苹果比橙子少两个。/There are two fewer apples than oranges.','再放两个橙子以后，哪种水果多？/After adding two oranges, which fruit is there more of?;苹果和橙子一样多。/There are equal numbers of both.;苹果比橙子多两个。/There are two more apples.');
 lesson('fruitSize fruit fruit','哪个西瓜大？','顾客 店员',
 '这两个西瓜，哪个大？/Which of these watermelons is bigger?;左边的西瓜比右边的大。/The one on the left is bigger than the one on the right.;那我要右边的，两个人吃。/Then I’ll take the one on the right for two people.;好，我帮您装起来。/Sure, I’ll bag it for you.',
 '左边/left;右边/right;比/than;大/big','比大小|A 比 B + 形容词|先说要介绍的西瓜，再用“比”引出另一个。形容词前通常不加“很”。',1,'左边的西瓜比右边的小。/The watermelon on the left is smaller.','哪个西瓜小？/Which watermelon is smaller?;右边的。/The one on the right.;左边的。/The one on the left.');
 lesson('fruitSweet fruit fruit','甜一点的苹果','顾客 店员',
 '我想买甜一点的苹果。/I’d like slightly sweeter apples.;红苹果比青苹果甜一点。/The red apples are a little sweeter than the green ones.;差得多吗？/Is there a big difference?;不多，您尝尝。/Not much. Try one.',
 '红苹果/red apple;青苹果/green apple;甜/sweet;一点/a little','说小差别|A 比 B + 形容词 + 一点|把“一点”放在“甜”后面，表示甜度只差一点。',1,'红苹果比青苹果甜得多。/The red apples are much sweeter.','红苹果比青苹果甜多少？/How much sweeter are the red apples?;甜一点。/A little sweeter.;甜得多。/Much sweeter.');
 lesson('fruitPrice fruit fruit','一斤差多少钱？','顾客 店员',
 '梨和苹果怎么卖？/How much are the pears and apples?;梨六块钱一斤，苹果四块钱一斤。/Pears are six yuan per jin and apples are four.;梨每斤比苹果贵两块钱。/Pears cost two yuan more per jin than apples.;对，您要哪种？/Right. Which would you like?',
 '梨/pear;每斤/per jin;贵/expensive;两块钱/two yuan','说具体差价|A 比 B + 形容词 + 数量短语|六块减四块是两块。“贵”后面说的是差价。',2,'梨每斤比苹果贵六块钱。/Pears cost six yuan more per jin.','买一斤苹果比买一斤梨便宜多少？/How much less is a jin of apples than a jin of pears?;两块钱。/Two yuan.;四块钱。/Four yuan.');
 lesson('fruitEqual fruit fruit','两串葡萄一样重吗？','顾客 店员',
 '这两串葡萄哪串重？/Which bunch of grapes is heavier?;我称一下，这串和那串一样重。/Let me weigh them. This bunch weighs as much as that one.;都是一斤吗？/Do they both weigh one jin?;对，都是一斤。/Yes, one jin each.',
 '串/bunch;葡萄/grapes;一样/the same;重/heavy','说相同点|A 和 B 一样 + 形容词|“一样”放在形容词前。“一样重”只说明重量相同。','这串和那串一样重。/This bunch weighs as much as that one.','这串比那串重。/This bunch is heavier.','两串葡萄的重量怎么样？/How do the two bunches compare in weight?;一样重。/They weigh the same.;这串重一点。/This one is a little heavier.');
 lesson('fruitSour fruit fruit','哪种水果没那么酸？','顾客 店员',
 '我怕酸，橙子和柠檬选哪个好？/I don’t like sour fruit. Should I get oranges or lemons?;橙子没有柠檬那么酸。/Oranges aren’t as sour as lemons.;那我买两个橙子。/Then I’ll take two oranges.;好，给您。/Sure, here you go.',
 '橙子/orange;柠檬/lemon;酸/sour;那么/that','说程度较低|A 没有 B 那么 + 形容词|“橙子没有柠檬那么酸”也可以说“柠檬比橙子酸”。',1,'柠檬没有橙子那么酸。/Lemons aren’t as sour as oranges.','哪种水果更酸？/Which fruit is more sour?;柠檬。/Lemons.;橙子。/Oranges.');
 lesson('scale fruit','苹果有多重？','顾客 店员',
 '苹果多少钱一斤？/How much are the apples per jin?;四块钱一斤。/Four yuan per jin.;麻烦您称一下这两个苹果。/Could you weigh these two apples?;正好两斤，八块钱。/Exactly two jin. That’s eight yuan.',
 '苹果/apple;斤/jin (500 g);称/weigh;正好/exactly','请人帮忙|麻烦您 + 动词 + 一下|“一下”让请求听起来更客气。',2,'这两个不用称了。/There’s no need to weigh these two.','两个苹果多少钱？/How much do both apples cost?;八块钱/eight yuan;四块钱/four yuan');
 lesson('mart mart','买水和购物袋','店员 顾客',
 '您好，需要什么？/Hello. What do you need?;我要买两瓶水。/I’d like two bottles of water.;需要袋子吗？/Do you need a bag?;不用，谢谢。/No, thank you.',
 '需要/need;瓶/bottle;水/water;袋子/bag','数量和量词|数词 + 瓶 + 饮料|说数量时用“两瓶”。',1,'我不买水。/I’m not buying water.','顾客买几瓶水？/How many bottles does the customer buy?;两瓶/two bottles;三瓶/three bottles','HSK 1–2');
 lesson('mall mall','找店铺','女生 工作人员',
 '请问，服装店在哪儿？/Excuse me, where’s the clothing shop?;在二楼，电梯旁边。/On the second floor, beside the lift.;拼豆店也在二楼吗？/Is the bead studio on the second floor too?;对，就在服装店对面。/Yes, right across from the clothing shop.',
 '服装店/clothing shop;二楼/second floor;旁边/beside;对面/opposite','方位词|在 + 地点 + 旁边或对面|“旁边”指一侧，“对面”指正对着的位置。','拼豆店在服装店对面。/The bead studio is opposite the clothing shop.','拼豆店不在一楼。/The bead studio isn’t on the first floor.','拼豆店在哪儿？/Where is the bead studio?;服装店对面/opposite the clothing shop;一楼/on the first floor');
 lesson('clothing mall','选一条裙子','店员 顾客',
 '您喜欢红色的还是绿色的？/Do you prefer the red one or the green one?;我喜欢红色的。/I like the red one.;这条裙子有小号。/We have this dress in a small.;我可以试试吗？/May I try it on?',
 '红色/red;绿色/green;裙子/dress;小号/small size','用“的”代替物品|颜色 + 的|双方都知道在说裙子时，可以省去“裙子”。',1,'我不喜欢绿色的。/I don’t like the green one.','顾客喜欢哪条裙子？/Which dress does she like?;红色的/the red one;绿色的/the green one','HSK 1–2');
 lesson('fitting mall','试穿和换尺码','店员 顾客',
 '这条裙子合适吗？/Does this dress fit?;有点儿小。/It’s a bit small.;您要试试中号吗？/Would you like to try a medium?;好，请帮我换一条。/Yes. Could you get me another one?',
 '合适/fit well;有点儿/a little;中号/medium size;换/change','说大小|有点儿 + 形容词|“有点儿小”表示比想要的小。','这条裙子有点儿小。/This dress is a little small.','这条裙子不太合适。/This dress doesn’t fit very well.','她为什么要换？/Why does she want another dress?;有点儿小。/It’s a little small.;太大了。/It’s too big.');
 lesson('office school','交作业','学生 王老师',
 '王老师，我来交作业。/Ms. Wang, I’m here to hand in my homework.;请把作业放在桌子上。/Please put it on the desk.;放在书旁边吗？/Beside the book?;对，谢谢。/Yes, thanks.',
 '交/hand in;作业/homework;放/put;旁边/beside','把字句|把 + 东西 + 放在 + 地点|说清楚把东西放到哪里。否定词放在“把”前面。',1,'别把作业放在椅子上。/Don’t put the homework on the chair.','作业放在哪儿？/Where should the homework go?;桌子上/on the desk;椅子上/on the chair');
 lesson('hall school','课间问路','小林 小安',
 '你去哪儿？/Where are you going?;我去找王老师。/I’m going to see Ms. Wang.;她的办公室在哪儿？/Where is her office?;在走廊的右边。/On the right side of the corridor.',
 '找/look for;办公室/office;走廊/corridor;右边/right side','问地点|人或地方 + 在哪儿|问位置用“在哪儿”，回答用“在”加地点。','办公室在右边。/The office is on the right.','办公室不在左边。/The office isn’t on the left.','办公室在哪边？/Which side is the office on?;右边/right;左边/left','HSK 1–2');
 lesson('gate airport','在登机口等飞机','旅客 工作人员',
 '请问，开始登机了吗？/Excuse me, has boarding started?;还没有。/Not yet.;还要等多久？/How much longer do we have to wait?;再等十分钟就可以登机了。/You can board in another ten minutes.',
 '开始/start;登机/board a plane;等/wait;分钟/minute','等待与时间|再 + 动词 + 时长 + 就……|“再等十分钟”指从现在开始还需要等十分钟。',3,'现在还不能登机。/You can’t board yet.','还要等多久？/How long is the wait?;十分钟/ten minutes;半个小时/half an hour');
 lesson('fish river','钓到鱼了吗？','女生 男生',
 '你钓到鱼了吗？/Have you caught any fish?;还没呢。你呢？/Not yet. How about you?;我钓到了一条小鱼。/I caught a little fish.;快看，你的鱼竿又动了！/Look, your fishing rod is moving again!',
 '钓/fish with a rod;钓到/catch;小鱼/little fish;鱼竿/fishing rod','结果补语“到”|动词 + 到|“钓”说动作，“钓到”说明有了结果。',2,'我还没钓到鱼。/I haven’t caught any fish yet.','谁钓到了鱼？/Who caught a fish?;女生/the woman;男生/the man');
 lesson('fare road road','到站付车费','司机 男生',
 '前面就是酒店。/The hotel is just ahead.;麻烦您在门口停一下。/Please stop at the entrance.;好，车费一共三十二元。/Sure. The fare is thirty-two yuan.;我用手机付，谢谢。/I’ll pay by phone, thanks.',
 '酒店/hotel;门口/entrance;停/stop;车费/fare','说明方式|用 + 工具 + 动词|“用手机”放在“付”前面，说明付款的方式。',3,'我不用现金付。/I’m not paying in cash.','车费是多少？/How much is the fare?;三十二元/32 yuan;二十三元/23 yuan');
 lesson('register hospital','第一次挂号','男生 护士',
 '你好，我想挂号。/Hello, I’d like to register.;您是第一次来吗？/Is this your first time here?;对，我第一次来。/Yes, this is my first visit.;请先填这张表。/Please fill in this form first.',
 '挂号/register;第一次/first time;填/fill in;表/form','说第几次|第 + 数字 + 次|“第一次来”说明以前没来过。',2,'我不是第一次来。/This isn’t my first visit.','他要先做什么？/What should he do first?;填表/fill in a form;取药/pick up medicine');
 lesson('pharmacy hospital','到药房取药','男生 药师',
 '您好，我来取药。/Hello, I’m here to pick up my medicine.;请给我看一下您的号码。/Please show me your number.;我是十五号。/I’m number fifteen.;这是您的药，请拿好。/Here’s your medicine. Please take it.',
 '取药/pick up medicine;号码/number;十五/fifteen;药/medicine','说明目的|来 + 动词|“来取药”说明来这里的目的。',0,'我不是来挂号的。/I’m not here to register.','他是几号？/What’s his number?;十五号/number fifteen;五十号/number fifty');
 lesson('pickup cafe','取咖啡','店员 顾客',
 '八号，您的咖啡好了！/Number eight, your coffee is ready!;这是我的咖啡吗？/Is this my coffee?;是的，小心烫。/Yes. Careful, it’s hot.;谢谢！/Thank you!',
 '八号/number eight;咖啡/coffee;小心/be careful;烫/hot','表示准备完毕|东西 + 好了|“好了”在这里表示饮品已经做好。',0,'咖啡还没好。/The coffee isn’t ready yet.','几号的咖啡好了？/Whose coffee is ready?;八号/number eight;六号/number six','HSK 1–2');
 lesson('coffeeSeat cafe','哪杯更甜？','女生 男生',
 '你的咖啡甜吗？/Is your coffee sweet?;有一点儿甜。/It’s a little sweet.;我的比你的甜。/Mine is sweeter than yours.;下次我也试试你点的。/Next time I’ll try what you ordered too.',
 '甜/sweet;一点儿/a little;比/compared with;下次/next time','比较句|A + 比 + B + 形容词|用“没有……那么……”表示一方程度较低。',2,'你的没有我的那么甜。/Yours isn’t as sweet as mine.','谁的咖啡更甜？/Whose coffee is sweeter?;女生的/the woman’s;男生的/the man’s');
 lesson('full restaurant restaurant','吃饱了吗？','男生 女生',
 '你吃饱了吗？/Have you had enough?;我吃得太饱了。/I’m so full.;还要再点菜吗？/Shall we order anything else?;不了，我们去结账吧。/No, let’s pay.',
 '吃饱/have enough to eat;点菜/order food;结账/pay the bill','程度补语|动词 + 得 + 程度|“吃得太饱”表示已经吃得超过了舒适的程度。',1,'我吃得不多。/I didn’t eat much.','他们接下来要做什么？/What will they do next?;结账/pay;点菜/order more food');
 lesson('kitchen apartment','厨房里做早饭','男生 女生',
 '鸡蛋在哪儿？/Where are the eggs?;在冰箱里。/In the fridge.;你想吃几个？/How many would you like?;我想吃一个。/I’d like one.',
 '鸡蛋/egg;冰箱/fridge;几个/how many','问数量|几 + 量词|用“几个”问数量，回答时也带上量词。',3,'我不想吃鸡蛋。/I don’t want any eggs.','女生想吃几个鸡蛋？/How many eggs would she like?;一个/one;两个/two','HSK 1–2');
 lesson('bedroom apartment','明天几点起床？','女生 男生',
 '明天几点起床？/What time are we getting up tomorrow?;六点半吧。/How about six thirty?;这么早？/That early?;对，七点就得出门。/Yes, we have to leave at seven.',
 '明天/tomorrow;起床/get up;早/early;出门/leave home','说时间|时间 + 动词|先说几点，再说做什么。','我们六点半起床。/We get up at six thirty.','我们不在七点起床。/We don’t get up at seven.','他们几点出门？/When do they leave?;七点/seven;六点半/six thirty','HSK 1–2');
 // Corrections to stories which changed location or speaker mid-scene.
 function rewrite(id,roles,dialogue,lex){return edit(id,roles,talk(dialogue),lex&&list(lex))}
 rewrite('school','王老师 大明','同学们好！今天我们来比较上课时间。/Hello, class! Today we’ll compare class times.;王老师好！/Hello, Ms. Wang!;小林和小安每天几点上课？/What time do Xiaolin and Xiao’an start class every day?;小林七点半上课，小安八点上课。/Xiaolin starts at seven thirty and Xiao’an at eight.;那谁上课早？/So who starts earlier?;小林比小安早半个小时。/Xiaolin starts half an hour earlier than Xiao’an.').title='谁上课更早？';
 rewrite('ep5','男生 路人','你好，请问茶馆在哪儿？/Excuse me, where’s the teahouse?;先往前走，再往右拐。/Go straight, then turn right.;在那家水果店旁边吗？/Is it next to the fruit shop?;对，就在那儿。/Yes, right there.','请问/excuse me;茶馆/teahouse;往前走/go straight;右拐/turn right;那儿/there');
 rewrite('ep13','男生 女生','我们点牛肉还是羊肉？/Shall we order beef or lamb?;你有什么推荐吗？/What would you recommend?;这家的牛肉很好吃。/The beef here is really good.;那就点牛肉吧。/Let’s order beef, then.','牛肉/beef;羊肉/lamb;推荐/recommend;好吃/delicious').title='火锅店里点菜';
 rewrite('ep14','男生 女生','你能吃辣吗？/Can you eat spicy food?;我不太能吃辣。/I can’t handle very spicy food.;那就点个鸳鸯锅吧，一边微辣，一边不辣。/Then let’s order a split hot pot, one side mildly spicy and the other not spicy.;好，我也想试试微辣的。/Good idea. I’d like to try the mild side too.');
 rewrite('ep16','顾客 店员','您好，我们结账。一共多少钱？/We’d like to pay. How much is it altogether?;一共二百四十三元。/It’s 243 yuan.;我扫这里的码，对吗？/I scan this code, right?;对，谢谢，欢迎下次光临！/Yes, thank you. Please come again!');
 rewrite('ep20','旅客 工作人员','请问，去机场坐几号线？/Which line goes to the airport?;先坐二号线，再换四号线。/Take Line 2 first, then change to Line 4.;从这个入口进去吗？/Do I go in through this entrance?;对，一直往前走。/Yes, go straight ahead.','机场/airport;几号线/which line;换/transfer;入口/entrance');
 rewrite('ep23','旅客 工作人员','请问，这是去上海的值机柜台吗？/Is this the check-in counter for Shanghai?;是的，请出示证件。/Yes. Please show your ID.;这是我的护照。我想托运行李。/Here’s my passport. I’d like to check a bag.;好的，请把行李放在这里。/Sure. Please put your bag here.');
 rewrite('ep25','男生 女生','这里排队的人太多了！/There are too many people in this line!;右边那个队伍的人不多。/The line on the right is shorter.;我们去那边排队吧。/Let’s join that line.;好，队尾在那儿。/Okay. The end of the line is over there.');
 rewrite('ep26','男生 女生','我的座位是三十二排靠窗的。/I have the window seat in row thirty-two.;我的座位靠过道。我们可以换个座位吗？/I’m on the aisle. Could we switch seats?;你想坐靠窗的座位吗？/Would you like the window seat?;是的，谢谢你！/Yes, thank you!;没问题。/No problem.','座位/seat;靠窗/by the window;过道/aisle;换/change');
 rewrite('ep33','男生 女生','哪个是你的朋友？/Which one is your friend?;那个穿蓝色衣服的。/The one wearing blue.;他看起来真年轻！/He looks so young!;他都三十五岁了！/He’s already thirty-five!;真的吗？/Really?','蓝色/blue;衣服/clothes;看起来/look;年轻/young;岁/years old');
 get('ep33').role.push('朋友');
 get('ep36').lines.push([...split(tri('还有两公里。/Two more kilometers.')),2]);
 rewrite('ep48','男生 女生','这就是上山的路吗？/Is this the path up the mountain?;对，我们一边爬山，一边聊天吧。/Yes. Let’s chat as we climb.;好啊，聊什么呢？/Sure. What shall we talk about?;聊聊你上次爬山的事吧。/Tell me about your last hike.','上山/go up the mountain;一边/while;聊天/chat;上次/last time');
 get('ep24').title='拿到登机牌';get('ep7').title='在家肚子不舒服';
 get('ep2').role=['顾客','店员'];
 for(let [id,y,n] of [
 ['ep7','我今天感觉好多了。/I feel much better today.','我肚子不舒服。/My stomach doesn’t feel right.'],
 ['ep9','过了这个路口就到了。/We’ll be there just past this intersection.','我们还没到医院。/We haven’t reached the hospital yet.'],
 ['ep13','你要牛肉还是羊肉？/Would you like beef or lamb?','我不吃牛肉，也不吃羊肉。/I eat neither beef nor lamb.'],
 ['ep34','他两点就到了。/He arrived as early as two.','我们三点才出来。/We didn’t come out until three.'],
 ['ep41','电梯里走出来了三个人。/Three people came out of the lift.','电梯里一个人也没出来。/Nobody came out of the lift.'],
 ['ep45','我洗了澡就睡。/I’ll go to bed as soon as I shower.','我还没洗澡，先不睡。/I haven’t showered yet, so I won’t go to bed just yet.']
 ])grammar(get(id),get(id).grammar.slice(0,3).join('|'),tri(y),tri(n));
 const questions={
 2:'十块钱能买几个包子？/How many buns can you buy for ten yuan?;三个/three;两个/two',
 5:'往前走以后往哪儿拐？/Which way do you turn after going straight?;往右/right;往左/left',
 6:'手机在哪儿？/Where’s the phone?;沙发上/on the sofa;桌子上/on the table',
 7:'男生哪儿不舒服？/What’s bothering him?;肚子/stomach;头/head',
 8:'男生怎么去医院？/How will he get to the hospital?;坐出租车/by taxi;坐地铁/by metro',
 9:'司机说过了哪里就到了？/What do they need to pass to get there?;这个路口/this intersection;火车站/the train station',
 10:'医生让男生先做什么？/What does the doctor ask him to do first?;躺下休息/lie down and rest;出去走走/go for a walk',
 11:'男生刚刚做了什么？/What did he just do?;吃了药/took medicine;吃了早饭/had breakfast',
 12:'男生今天感觉怎么样？/How does he feel today?;比昨天好/better than yesterday;比昨天差/worse than yesterday',
 13:'他们最后点了什么？/What did they decide to order?;牛肉/beef;羊肉/lamb',
 14:'他们想点什么锅？/What kind of hot pot do they want?;鸳鸯锅/split hot pot;全辣的锅/spicy on both sides',
 16:'一共多少钱？/How much is the bill?;二百四十三元/243 yuan;二百三十四元/234 yuan',
 18:'他们想一起吃什么？/What do they want to eat together?;馄饨/wontons;饺子/dumplings',
 19:'他们打算几点走？/When do they plan to leave?;早上八点/eight in the morning;早上九点/nine in the morning',
 20:'先坐几号线？/Which line do they take first?;二号线/Line 2;四号线/Line 4',
 21:'他们准备做什么？/What are they about to do?;下车换乘/get off and transfer;上飞机/board a plane',
 22:'去机场走哪个出口？/Which exit leads to the airport?;B口/Exit B;A口/Exit A',
 23:'旅客出示了什么？/What did the passenger show?;护照/a passport;手机/a phone',
 24:'拿到登机牌后去哪儿？/Where do they go after getting the boarding pass?;安检处/security;行李提取处/baggage claim',
 25:'哪边排队的人少？/Which line is shorter?;右边/right;左边/left',
 26:'女生想坐哪儿？/Where would she like to sit?;靠窗/by the window;靠过道/on the aisle',
 27:'男生想喝什么？/What would the man like to drink?;橙汁/orange juice;咖啡/coffee',
 28:'飞机到了吗？/Has the plane arrived?;快到了。/Almost.;已经到了。/It has already arrived.',
 29:'手机在哪儿？/Where’s the phone?;手上/in his hand;包里/in the bag',
 30:'他们先做什么？/What do they do first?;取行李/collect luggage;找朋友/meet their friend',
 31:'他们找哪个箱子？/Which case are they looking for?;右边黑色的/the black one on the right;左边白色的/the white one on the left',
 32:'为什么拿不动？/Why can’t they lift it?;太重了。/It’s too heavy.;太轻了。/It’s too light.',
 33:'朋友穿什么颜色的衣服？/What color is their friend wearing?;蓝色/blue;红色/red',
 34:'朋友等了多久？/How long did their friend wait?;一个小时/one hour;三个小时/three hours',
 35:'大件行李放在哪儿？/Where does the luggage go?;后备箱里/in the trunk;座位上/on a seat',
 36:'离酒店还有多远？/How much farther to the hotel?;两公里/two kilometers;五公里/five kilometers',
 37:'他们决定先做什么？/What do they decide to do first?;吃饭/have a meal;去酒店/go to the hotel',
 38:'谁说今天请客？/Who offers to pay today?;朋友/the friend;男生/the male guest',
 39:'他们刚到哪儿？/Where have they just arrived?;酒店/the hotel;机场/the airport',
 40:'除了护照还需要什么？/What else does reception need besides a passport?;手机号/phone number;机票/plane ticket',
 41:'几个人走出了电梯？/How many people came out of the lift?;三个人/three;两个人/two',
 42:'房间怎么样？/What is the room like?;又大又干净/big and clean;又小又脏/small and dirty',
 43:'冰箱里有水吗？/Is there any water in the fridge?;一瓶也没有。/Not a single bottle.;有一瓶。/One bottle.',
 44:'为什么不想出去？/Why stay in?;累得很。/Very tired.;饿得很。/Very hungry.',
 45:'睡觉前要做什么？/What needs to happen before bed?;洗澡/shower;跑步/run',
 46:'几个人吃过早饭了？/How many people have eaten breakfast?;两个人/two;三个人/three',
 47:'如果不下雨，他们去哪儿？/Where will they go if it stays dry?;去爬山/hiking;去游泳/swimming',
 48:'他们想一边爬山一边做什么？/What do they plan to do as they hike?;聊天/chat;唱歌/sing',
 49:'为什么越走越慢？/Why are they slowing down?;越来越累/getting more tired;越来越冷/getting colder',
 50:'他们决定怎么办？/What do they decide to do?;坐一会儿/sit for a bit;跑回去/run back',
 51:'一共拍了几张照片？/How many pictures were taken?;五张/five;十张/ten',
 52:'下次想怎么上山？/How do they want to go up next time?;坐缆车/by cable car;骑车/by bike'
 };
 for(let [i,q] of Object.entries(questions))quiz(get('ep'+i),...q.split(';').map(tri));
 scenes.find(s=>s.id==='fruit').zh='水果店';scenes.find(s=>s.id==='fruit').en='Fruit shop';
 // Approximate teaching bands by dialogue, independent of the town's location categories.
 for(const [level,episodes] of [
  ['HSK 1–2','2 4 6 7 18 22 27 28 39 42'],
  ['HSK 2–3','5 8 9 10 11 12 13 14 16 17 19 20 21 24 25 26 29 30 33 35 36 37 43 44 45 47 48 49 51'],
  ['HSK 3–4','12b 23 31 32 34 38 40 41 46 50 52']
 ])for(const num of episodes.split(' '))get('ep'+num).level=level;
 const pair=lesson('pair cafe cafe','两个人一起点单','店员 女生 男生',
 '两位想喝点儿什么？/What can I get you two?;我想要一杯拿铁。/I’d like a latte.;我要一杯美式咖啡，少冰。/I’d like an Americano with less ice.;好的，在这里喝还是带走？/Sure. Is that for here or to go?;在这里喝，谢谢！/For here, thanks!',
 '两位/two guests;拿铁/latte;美式咖啡/Americano;少冰/less ice;带走/take away','选择问句|A + 还是 + B？|提出两种选择时用“还是”。回答时可以直接说其中一种。',4,'我们不带走。/We won’t take it away.','男生要喝什么？/What does he order?;美式咖啡/an Americano;拿铁/a latte');
 pair.lines.forEach((x,i)=>x[3]=[0,1,2,0,1][i]);
 pair.lines[0][1]='Liǎng wèi xiǎng hē diǎnr shénme?';
 pair.lines[1][1]='Wǒ xiǎng yào yì bēi nátiě.';
 pair.lines[2][1]='Wǒ yào yì bēi Měishì kāfēi, shǎo bīng.';
 pair.lines[3][1]='Hǎo de, zài zhèli hē háishi dàizǒu?';
 pair.lines[4][1]='Zài zhèli hē, xièxie!';
 get('ep17').level='HSK 2–3';
 get('ep38').title='朋友请客';
 // Staff dialogues keep the original language targets and correct quiz answers.
 get('clothing').lines.push(['当然可以，试衣间在这边。','Dāngrán kěyǐ, shìyījiān zài zhèbiān.','Of course. The fitting room is this way.',0]);
 get('fitting').lines[2]=['中号还有绿色的，您要试试吗？','Zhōnghào hái yǒu lǜsè de, nín yào shìshi ma?','We have a medium in green. Would you like to try it?',0];
 get('ep12b').role.push('拼豆老师');
 get('ep12b').lines.splice(3,1,
  ['老师，黄色的豆子在哪儿？','Lǎoshī, huángsè de dòuzi zài nǎr?','Excuse me, where are the yellow beads?',1],
  ['在左边的盒子里。你们可以照着这只小猫拼。','Zài zuǒbian de hézi li. Nǐmen kěyǐ zhàozhe zhè zhī xiǎomāo pīn.','In the box on the left. You can use this kitten as a pattern.',2],
  ['找到了，谢谢老师！','Zhǎodào le, xièxie lǎoshī!','Found them. Thank you!',0]);
 get('ep25').role.push('安检员');
 get('ep25').lines.push(['请把包放在托盘里。','Qǐng bǎ bāo fàng zài tuōpán li.','Please put your bag in the tray.',2],['好的，谢谢。','Hǎo de, xièxie.','Okay, thank you.',0]);
 words.ep25.push(['托盘','tuōpán','tray']);
 const order='fruit fruitSize fruitSweet fruitCost fruitPrice fruitCount fruitEqual fruitSour scale ep4 mall clothing fitting ep12b school hall office register ep10 ep11 pharmacy cafe pair pickup coffeeSeat ep13 ep14 full ep16 ep38 airport ep23 ep24 ep25 gate ep30 ep31 ep32 ep33 ep34 ep35 ep9 ep36 ep37 fare'.split(' ');
 const rank=l=>order.includes(l.id)?order.indexOf(l.id):1000;
 all.sort((a,b)=>rank(a)-rank(b));
}

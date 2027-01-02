// Unit order follows 语音拼音汇总. Keep spelling and spoken tone changes distinct.
const sounds='a o e i u ü ai ei ui ao ou iu ie üe er an en in un ün ang eng ing ong b p m f d t n l g k h j q x zh ch sh r z c s y w'.split(' ');
const soundUnits=[
 ['认识声韵调','声母和韵母拼成音节。试着把 m 和 ā 连起来读成 mā。声调不同，意思也可能不同。','a o e i u ü','妈妈/mā ma/mother|爸爸/bà ba/father|我/wǒ/I|你/nǐ/you|他/tā/he|马/mǎ/horse'],
 ['声母和四声','用手掌感受送气的区别。读 b 时气流弱，读 p 时气流强。四声分别读得平、升、先降后升、降。','b p m f d t n l g k h ai ei ao ou an en ang eng','八/bā/eight|跑/pǎo/run|米/mǐ/rice|饭/fàn/meal|大/dà/big|他/tā/he|南/nán/south|来/lái/come|高/gāo/tall|口/kǒu/mouth|好/hǎo/good'],
 ['平舌、翘舌与轻声','读 z、c、s 时舌尖靠前，读 zh、ch、sh、r 时舌尖翘起。轻声音节短而轻，不标调号。','zh ch sh r z c s u ui un ong','早/zǎo/early|菜/cài/dish|三/sān/three|这/zhè/this|吃/chī/eat|书/shū/book|人/rén/person|桌子/zhuō zi/table|儿子/ér zi/son'],
 ['j、q、x 与 i、ü','读 i 时嘴角向两边展开，保持舌位，把嘴唇拢圆就能发出 ü。试着比较“里”和“绿”。','j q x i ü ie üe in ing ün','鸡/jī/chicken|七/qī/seven|西瓜/xī guā/watermelon|谢谢/xiè xie/thank you|里/lǐ/inside|绿/lǜ/green|女儿/nǚ’ér/daughter|学生/xué sheng/student'],
 ['三声连读和“不”','两个三声相连，前一个读成二声。“不”在四声前读 bú。下方按本调拼写，点词卡听连读。i、u、ü 单独成音节时写 yi、wu、yu。','i u ü y w','你好/nǐ hǎo/hello/读 ní hǎo|水果/shuǐ guǒ/fruit/读 shuí guǒ|很好/hěn hǎo/very good/读 hén hǎo|不去/bù qù/not going/读 bú qù|不吃/bù chī/not eating|不买/bù mǎi/not buying'],
 ['没有声母时怎么写','没有声母时，ia、uo、üe 分别写成 ya、wo、yue。in 和 ing 前面加 y。y 和 w 的视频借用 i 和 u 来示范口形。','y w i u ü in ing üe','牙/yá/tooth|我/wǒ/I|月/yuè/month|云/yún/cloud|衣服/yī fu/clothes|五/wǔ/five|鱼/yú/fish|英语/yīng yǔ/English'],
 ['ü 的两点和“一”','ü 跟 j、q、x 相拼时省去两点，跟 n、l 相拼时保留。“一”单念读 yī，在四声前读 yí，在一、二、三声前读 yì。','j q x ü n l','去/qù/go|雨/yǔ/rain|学习/xué xí/study|女孩/nǚ hái/girl|一个/yī gè/one/读 yí ge|一天/yī tiān/one day/读 yì tiān|一年/yī nián/one year/读 yì nián|一本/yī běn/one book/读 yì běn'],
 ['韵母简写和儿化','有声母时，iou、uei、uen 简写为 iu、ui、un。儿化时在音节后加 r，和前面的字合成一个音节。','iu ui un er','牛/niú/cow|六/liù/six|水/shuǐ/water|对/duì/correct|春天/chūn tiān/spring|哪儿/nǎr/where|这儿/zhèr/here|一点儿/yì diǎnr/a little'],
 ['隔音符号','一个词中，后面的音节以 a、o、e 开头，容易混淆时，用 ’ 分开。比较 xiān 和 Xī’ān。','a o e er','西安/Xī’ān/Xi’an|先/xiān/first|晚安/wǎn’ān/good night|早安/zǎo’ān/good morning|女儿/nǚ’ér/daughter|可爱/kě’ài/cute|答案/dá’àn/answer|安全/ān quán/safe'],
 ['声调标在哪儿','有 a 先标 a，没有 a 找 o、e。iu 和 ui 把调号标在后一个字母上。i 标调时去掉上面的小点。','a o e i u ü iu ui','家/jiā/home|好/hǎo/good|多/duō/many|写/xiě/write|米/mǐ/rice|女/nǚ/female|九/jiǔ/nine|会/huì/can']
];
// 汉语圈 • grammar focus, pattern, short explanation, example, completion and contrast.
const grammarBank=`刚和刚才|刚 + 动词 ｜ 刚才 + 句子|“刚”紧跟在动词前。“刚才”表示不久前的一段时间，可以放在句首。|我刚到家。刚才你找我了吗？|___你在跟谁说话？|刚才|刚
又和再|又 + 动词 ｜ 再 + 动词|已经重复发生的事常用“又”。想让动作再发生一次，常用“再”。|他昨天又迟到了。请你再说一次。|没听清，请你___说一遍。|再|又
用“呢”找人找物|人或物 + 呢？|说出要找的人或东西，句尾加“呢”，语调上扬。|我的手机呢？在桌子上。|我的钥匙___？我找不到了。|呢|吗
或者和还是|A 或者 B ｜ A 还是 B？|陈述几种可能用“或者”，让对方选一个通常用“还是”。|我喝茶或者咖啡都行。你喝茶还是咖啡？|你坐地铁___坐公交车？|还是|或者
要是……就……|要是 + 假设，就 + 结果|先提出一种可能的情况，再说这种情况下会怎样。|要是明天下雨，我们就在家看电影。|要是你有时间，___来我家吧。|就|才
动作的先后顺序|先……，再……，然后……|按发生的先后顺序说出几个动作。|我先洗手，再切菜，然后做饭。|请___买票，再进站。|先|又
形容词重叠|单音节形容词 + 同一个字 + 的|用重叠的形式描写样子，前面一般不加“很”。|她的脸圆圆的，眼睛大大的。|这只小猫的耳朵___的。|尖尖|很尖尖
用“能……吗”反问|这样 + 能 + 动词 + 吗？|说话人用问句表达自己的判断，答案通常和字面意思相反。|你不带车票，能进站吗？|这么晚了，还能买到票吗？说话人觉得___。|很难买到|一定能买到
复合趋向补语|动词 + 进、出、上、下等 + 来、去|先说移动的方向，再用来或去说明和说话人的相对位置。|我在楼下。请把书拿下来。|我在屋里，快走进___吧！|来|去
把字句|主语 + 把 + 对象 + 动词 + 在、到、给……|说明怎么处理一个已知的东西。否定词放在“把”前。|请把书放在桌上。别把钥匙给别人。|“我把作业交给老师了”的否定形式是哪一句？|我没把作业交给老师。|我把作业没交给老师。
被动句|受到影响的人或物 + 被 + 动作者 + 动词 + 结果|先说受到影响的对象。口语中也可以用“让”或“叫”引出动作者。|我的伞被同学拿走了。|窗户___风吹开了。|被|把
除了……以外|除了 A，B 也…… ｜ 除了 A，其他都……|“也、还”表示添加，“都”常用来说明排除某人或某物后的情况。|除了中文，她还会说英语。|除了周一，商店每天___开门。|都|才
时量补语|动词 + 了 + 一段时间|把持续的时间放在动作后面，回答“多长时间”。|我等了十分钟。他游泳游了半个小时。|你昨天睡了___？我睡了八个小时。|多长时间|几点
只有……才……|只有 + 必要条件，才 + 结果|没有这个条件，后面的结果就不能实现。|只有买了票，才能进场。|只有多练习，___能说得更流利。|才|但是
相邻数词表示概数|相邻的两个数 + 量词 + 名词|用两个相邻的数表示大概数量，中间不加顿号。|从学校走到车站要五六分钟。|大概两天或三天，可以说___。|两三天|二天三
左右|数量短语 + 左右|把“左右”放在数量或时间后面，表示接近这个数。|我们八点左右到酒店。|这本书三十元___。|左右|以前
简单趋向补语|动词 + 来、去|朝说话人靠近用“来”，离开说话人用“去”。|我在门口等你，你快过来吧。|我在楼上，你上___找我吧。|来|去
做完就做下一件事|动词 + 了……就……|前一个动作完成后，紧接着做下一件事。|我吃了早饭就去上课。|我下了飞机___给你打电话。|就|但是
越……越……|越 + A，越 + B|前一件事发生变化，后一件事跟着变化。|这本书我越看越喜欢。|你说得越快，我___听不懂。|越|又
越来越|越来越 + 形容词或心理动词|同一件事随时间发生变化，程度逐渐加深。|天气越来越热了。我越来越喜欢这里了。|她的中文说得___好了。|越来越|从来
虽然……但是……|虽然 + 情况，但是 + 不同的结果|后半句的结果和通常预期不同。|虽然下雨了，但是比赛还在继续。|虽然这里很远，___我很喜欢。|但是|所以
不但……而且……|不但 + A，而且 + B|说完一个特点，再补充一个更进一步的特点。|这家店的面包不但好吃，而且很便宜。|他不但会说中文，___会写汉字。|而且还|所以才`.split('\n').map(row=>row.split('|'));
(()=>{
 const id=s=>document.getElementById(s);
 const mk=(tag,text,cls='')=>{const b=document.createElement(tag);b.className=cls;b.textContent=text||'';return b};
 function action(label,fn,cls){const b=mk('button',label,cls);b.type='button';b.onclick=fn;return b}
 id('hskEntry').onclick=()=>{
  const d=id('hskLanding')||townDialog('hskLanding','HSK 专区');
  if(!d.querySelector('p'))d.append(mk('p','HSK 专区正在准备中。'));
  d.showModal()
 };
 function series(name,key,rows,render){
  const d=townDialog(key+'Dialog',name);d.classList.add('study-hall');
  const picker=mk('select');picker.setAttribute('aria-label','选择'+name);
  const area=mk('section'),bar=mk('div','','learn-bar');
  rows.forEach(([title],i)=>picker.add(new Option((key==='grammar'?(i===4?'HSK 4':'HSK 3')+' · ':'第 '+(i+1)+' 单元 · ')+title,i)));
  const prev=action('上一节',()=>go(picker.selectedIndex-1)),next=action('下一节',()=>go(picker.selectedIndex+1));
  bar.append(prev,picker,next);d.append(bar,area);
  function pause(){d.querySelector('video')?.pause();stopSpeech()}
  function go(i){
   pause();area.replaceChildren();picker.selectedIndex=i;prev.disabled=!i;next.disabled=i===rows.length-1;
   render(area,rows[i],i);d.scrollTop=0
  }
  picker.onchange=()=>go(picker.selectedIndex);d.onclose=pause;
  id(key+'Entry').onclick=()=>{go(picker.selectedIndex);d.showModal()}
 }
 series('拼音入门','pinyin',soundUnits,(area,[title,tip,letters,words])=>{
  const layout=mk('div','','pron-layout'),side=mk('div'),demo=mk('div','','pron-demo');
  const clip=mk('video');clip.controls=true;clip.playsInline=true;clip.preload='metadata';
  const caption=mk('strong'),tabs=mk('div','','sound-bank');
  demo.append(clip,caption);
  function play(sound,el,autoplay){
   stopSpeech();const n=sounds.indexOf(sound)+1;
   for(const b of tabs.children)b.setAttribute('aria-pressed',String(b===el));
   caption.textContent=(n<=24?'韵母':'声母')+' · '+sound+(n>45?'（口形参考）':'');
   clip.setAttribute('aria-label',caption.textContent+' 发音示范');
   clip.src='pinyin/'+String(n).padStart(2,'0')+'.mp4';
   if(autoplay)clip.play().catch(()=>{})
  }
  for(const sound of letters.split(' ')){
   const b=action(sound,()=>play(sound,b,true));tabs.append(b)
  }
  clip.onplay=stopSpeech;
  play(letters.split(' ')[0],tabs.firstChild,false);
  side.append(mk('h3',title),mk('p',tip),mk('h4','点选字母，看口形、听发音'),tabs);
  layout.append(demo,side);area.append(layout,mk('h3','读一读'),mk('p','先试着拼读，再点词卡听读。','study-tip'));
  const grid=mk('div','','read-grid');
  for(const row of words.split('|')){
   const [z,py,en,hint]=row.split('/');
   const b=action('',()=>{clip.pause();readMandarin(z,b)});
   b.append(mk('span',py),mk('b',z),mk('small',en));
   if(hint)b.append(mk('small',hint,'tone-note'));grid.append(b)
  }
  area.append(grid)
 });
 series('语法点','grammar',grammarBank,(area,[title,form,note,example,q,yes,no],i)=>{
  const block=mk('div','','syntax'),practice=mk('div','','practice-grammar');
  block.append(mk('h3',title),mk('strong',form),mk('p',note));
  const sample=action('',()=>readMandarin(example,sample),'say-it');
  sample.append(mk('small',pinyinPro.pinyin(example).replace(/ ([，。？！])/g,'$1')),mk('b',example));
  block.append(sample);
  const result=mk('p');result.setAttribute('aria-live','polite');
  practice.append(mk('h3','试一试'),mk('p',q));
  for(const word of (Math.random()<.5?[yes,no]:[no,yes])){
   const b=action(word,()=>{
    b.className=word===yes?'right':'retry';
    result.textContent=word===yes?'✓ '+(q.includes('___')?q.replace('___',yes):yes):'再想一想。'+note
   });practice.append(b)
  }
  practice.append(result);area.append(block,practice)
 })
})();

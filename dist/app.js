const scenes=[
{id:'cafe',zh:'咖啡店',en:'Café',icon:'☕',color:'#eac6a0',roof:'#b66a48',pos:[-4.8,-3.6],level:'HSK 1–2',topic:'想 / 要 · 量词',role:['店员','顾客'],lines:[['你想喝什么？','Nǐ xiǎng hē shénme?','What would you like to drink?',0],['我想喝一杯咖啡。','Wǒ xiǎng hē yì bēi kāfēi.','I would like a cup of coffee.',1],['你要热的还是冰的？','Nǐ yào rè de háishi bīng de?','Would you like it hot or iced?',0],['我要热的，谢谢！','Wǒ yào rè de, xièxie!','Hot, please. Thank you!',1]],grammar:['想 / 要：表达愿望和需求','主语 + 想 / 要 + 动词 / 名词','“想”表示愿望，“要”可表示具体需求。选择疑问句用“还是”。','我想喝茶。','Wǒ xiǎng hē chá. · I would like tea.','我不想喝咖啡。','Wǒ bù xiǎng hē kāfēi. · I don’t want coffee.'],question:'你想喝什么？',opts:['我想喝一杯茶。','我在喝哪儿？','我喝什么吗？'],answer:0},
{id:'bakery',zh:'面包店',en:'Bakery',icon:'🥐',color:'#f1d9a1',roof:'#cf8954',pos:[0,-3.6],level:'HSK 1–2',topic:'多少钱 · 数量',role:['顾客','店员'],lines:[['这个面包多少钱？','Zhège miànbāo duōshao qián?','How much is this bread?',0],['一个五块钱。','Yí ge wǔ kuài qián.','Five yuan each.',1],['我买两个。','Wǒ mǎi liǎng ge.','I’ll buy two.',0],['一共十块钱。','Yígòng shí kuài qián.','Ten yuan altogether.',1]],grammar:['询问价格与数量','数量 + 量词 + 名词；……多少钱？','量词前通常用“两”表示数量二；价格中“块”是常用口语单位。','我买两个面包。','Wǒ mǎi liǎng ge miànbāo. · I’ll buy two loaves.','我不买面包。','Wǒ bù mǎi miànbāo. · I won’t buy bread.'],question:'你要买 two loaves of bread，怎么说？',opts:['我买二面包。','我买两个面包。','我买面包两。'],answer:1},
{id:'library',zh:'图书馆',en:'Library',icon:'📚',color:'#adc9d1',roof:'#487f91',pos:[4.8,-3.6],level:'HSK 1–2',topic:'在 · 方位词',role:['学生','朋友'],lines:[['我的书在哪儿？','Wǒ de shū zài nǎr?','Where is my book?',0],['在桌子上。','Zài zhuōzi shàng.','It’s on the table.',1],['那支笔呢？','Nà zhī bǐ ne?','What about that pen?',0],['笔在书的旁边。','Bǐ zài shū de pángbiān.','The pen is beside the book.',1]],grammar:['在：说明人或物品的位置','人 / 物 + 在 + 处所 + 方位词','“在”后面的词语表示位置。如：上、下、里、旁边。','书在桌子上。','Shū zài zhuōzi shàng. · The book is on the table.','书不在桌子上。','Shū bú zài zhuōzi shàng. · The book is not on the table.'],question:'The pen is in the bag. 怎么说？',opts:['笔在书包上。','笔是书包。','笔在书包里。'],answer:2},
{id:'school',zh:'学校',en:'School',icon:'🏫',color:'#efc9c2',roof:'#ab5e60',pos:[-4.8,3.6],level:'HSK 1–3',topic:'开学第一天 · 比较句',
 title:'谁上课更早？',role:['杨老师','小雅','大卫'],
 lines:[
  ['小雅，你今天几点来的？','Xiǎoyǎ, nǐ jīntiān jǐ diǎn lái de?','Xiaoya, what time did you get here today?',0],
  ['我七点半来的。','Wǒ qī diǎn bàn lái de.','I got here at seven thirty.',1],
  ['那大卫呢？','Nà Dàwèi ne?','How about you, David?',0],
  ['我七点四十来的。','Wǒ qī diǎn sìshí lái de.','I got here at seven forty.',2],
  ['我比大卫来得早。杨老师，您呢？','Wǒ bǐ Dàwèi lái de zǎo. Yáng lǎoshī, nín ne?','I got here earlier than David. How about you, Ms. Yang?',1],
  ['我七点来的，比你们都早。','Wǒ qī diǎn lái de, bǐ nǐmen dōu zǎo.','I got here at seven, earlier than both of you.',0]
 ],
 arrivals:[{time:'07:00',line:5},{time:'07:30',line:1},{time:'07:40',line:3}],
 grammar:['谁来得早？','A 比 B 来得早','小雅七点半到，大卫七点四十到。说谁来得早，就把谁放在“比”前面。',
 '小雅比大卫来得早。','Xiǎoyǎ bǐ Dàwèi lái de zǎo. · Xiaoya arrived earlier than David.',
 '杨老师比小雅来得早。','Yáng lǎoshī bǐ Xiǎoyǎ lái de zǎo. · Ms. Yang arrived earlier than Xiaoya.'],
 question:'哪句话说得对？',opts:['大卫比小雅来得早。','杨老师比大卫来得早。','小雅比杨老师来得早。'],answer:1},
{id:'subway',zh:'地铁站',en:'Metro',icon:'🚇',color:'#b8d6be',roof:'#438368',pos:[0,3.6],level:'HSK 2–3',topic:'离 · 就',role:['游客','路人'],lines:[['地铁站离这儿远吗？','Dìtiězhàn lí zhèr yuǎn ma?','Is the subway station far from here?',0],['不远，走五分钟就到了。','Bù yuǎn, zǒu wǔ fēnzhōng jiù dào le.','Not far. It’s only a five-minute walk.',1],['我应该往哪儿走？','Wǒ yīnggāi wǎng nǎr zǒu?','Which way should I go?',0],['一直往前走。','Yìzhí wǎng qián zǒu.','Keep going straight ahead.',1]],grammar:['离：表示两地之间的距离','A + 离 + B + 远 / 近 / 距离','“就”可以强调所需时间短。“离”后面是作为参照的地点。','地铁站离这儿很近。','Dìtiězhàn lí zhèr hěn jìn. · The station is close to here.','地铁站离这儿不远。','Dìtiězhàn lí zhèr bù yuǎn. · The station is not far from here.'],question:'Which sentence means “The station is not far from here”?',opts:['地铁站离这儿不远。','地铁站从这儿远。','地铁站很离这儿。'],answer:0},
{id:'airport',zh:'飞机场',en:'Airport',icon:'✈️',color:'#d2d9f0',roof:'#6778ae',pos:[4.8,3.6],level:'HSK 3–4',topic:'把字句 · 祈使',role:['工作人员','旅客'],lines:[['请把护照给我。','Qǐng bǎ hùzhào gěi wǒ.','Please give me your passport.',0],['好的，给您。','Hǎo de, gěi nín.','Sure, here you are.',1],['请把行李放在这里。','Qǐng bǎ xíngli fàng zài zhèlǐ.','Please put your luggage here.',0],['好，谢谢！','Hǎo, xièxie!','Okay, thank you!',1]],grammar:['把字句：强调处置和结果','主语 + 把 + 宾语 + 动词 + 其他成分','“把”字句中，宾语通常是确定的，动词后常有结果、去向或位置等成分。','请把行李放在这里。','Qǐng bǎ xíngli fàng zài zhèlǐ. · Please put your luggage here.','不要把行李放在这里。','Bú yào bǎ xíngli fàng zài zhèlǐ. · Don’t put your luggage here.'],question:'请选择正确的把字句。',opts:['请放把行李这里。','请行李把放在这里。','请把行李放在这里。'],answer:2}
];

// Questions and answers follow the same three-language format as dialogue.
const practiceText={
 cafe:{question:['你想喝什么？','Nǐ xiǎng hē shénme?','What would you like to drink?'],opts:[['Wǒ xiǎng hē yì bēi chá.','I would like a cup of tea.'],['Wǒ zài hē nǎr?','I am drinking where?'],['Wǒ hē shénme ma?','Do I drink what?']]},
 bakery:{question:['哪句话表示你要买两个面包？','Nǎ jù huà biǎoshì nǐ yào mǎi liǎng ge miànbāo?','Which sentence means “I’ll buy two loaves of bread”?'],opts:[['Wǒ mǎi èr miànbāo.','I buy two bread.'],['Wǒ mǎi liǎng ge miànbāo.','I’ll buy two loaves of bread.'],['Wǒ mǎi miànbāo liǎng.','I buy bread two.']]},
 library:{question:['哪句话表示笔在书包里？','Nǎ jù huà biǎoshì bǐ zài shūbāo lǐ?','Which sentence means “The pen is in the bag”?'],opts:[['Bǐ zài shūbāo shàng.','The pen is on the bag.'],['Bǐ shì shūbāo.','The pen is a bag.'],['Bǐ zài shūbāo lǐ.','The pen is in the bag.']]},
 school:{question:['哪句话说得对？','Nǎ jù huà shuō de duì?','Which statement is correct?'],opts:[
  ['Dàwèi bǐ Xiǎoyǎ lái de zǎo.','David arrived earlier than Xiaoya.'],
  ['Yáng lǎoshī bǐ Dàwèi lái de zǎo.','Ms. Yang arrived earlier than David.'],
  ['Xiǎoyǎ bǐ Yáng lǎoshī lái de zǎo.','Xiaoya arrived earlier than Ms. Yang.']
 ]},
 subway:{question:['哪句话表示地铁站离这儿不远？','Nǎ jù huà biǎoshì dìtiězhàn lí zhèr bù yuǎn?','Which sentence means “The station is not far from here”?'],opts:[['Dìtiězhàn lí zhèr bù yuǎn.','The station is not far from here.'],['Dìtiězhàn cóng zhèr yuǎn.','The station from here far.'],['Dìtiězhàn hěn lí zhèr.','The station very from here.']]},
 airport:{question:['请选择正确的把字句。','Qǐng xuǎnzé zhèngquè de bǎ zì jù.','Choose the correct bǎ sentence.'],opts:[['Qǐng fàng bǎ xíngli zhèlǐ.','Please put / bǎ / luggage / here.'],['Qǐng xíngli bǎ fàng zài zhèlǐ.','Please luggage / bǎ / put here.'],['Qǐng bǎ xíngli fàng zài zhèlǐ.','Please put your luggage here.']]}
};

for(const {words,practice,...lesson} of campusLessons){
 scenes.push(lesson);
 practiceText[lesson.id]=practice;
 lessonWords[lesson.id]=words;
}
const baseLessons=scenes.map(s=>({...s,placeId:s.id,title:s.title||s.grammar[0],episode:'基础课'}));
scenes.push(...[{"id": "apartment", "zh": "公寓", "en": "Apartment", "icon": "🏢", "color": "#e1c7a5", "roof": "#b17d59", "level": "HSK 1–4+", "topic": "方位 · 提议 · 如果……就……"}, {"id": "mall", "zh": "商场", "en": "Shopping Mall", "icon": "🛍️", "color": "#e6cbdf", "roof": "#ac779e", "level": "HSK 1–4+", "topic": "比较 · 选择 · 价格"}, {"id": "hospital", "zh": "医院", "en": "Hospital", "icon": "🏥", "color": "#d3e9de", "roof": "#658c84", "level": "HSK 1–4+", "topic": "程度 · 时量 · 结果"}, {"id": "restaurant", "zh": "餐厅", "en": "Restaurant", "icon": "🍜", "color": "#f1d0aa", "roof": "#b5754f", "level": "HSK 1–4+", "topic": "点餐 · 数量 · 口味"}, {"id": "road", "zh": "出租车", "en": "Taxi", "icon": "🚕", "color": "#d8dedc", "roof": "#bd973e", "level": "HSK 1–4+", "topic": "距离 · 越来越……"}, {"id": "hotel", "zh": "酒店", "en": "Hotel", "icon": "🏨", "color": "#d7d7ea", "roof": "#857aa8", "level": "HSK 1–4+", "topic": "存现 · 又……又…… · 把"}, {"id": "plane", "zh": "飞机", "en": "Airplane", "icon": "✈️", "color": "#d7e5ee", "roof": "#6c90b2", "level": "HSK 1–4+", "topic": "选择问句 · 比较 · 可能补语"}, {"id": "mountain", "zh": "山 / 景区", "en": "Mountain Trail", "icon": "⛰️", "color": "#c3ddb4", "roof": "#69956d", "level": "HSK 1–4+", "topic": "程度 · 越……越…… · 一边……一边……"}]);
scenes.push({id:'street',zh:'街道 / 上车前',en:'Street & Pickup',icon:'🚏',color:'#d9e5d9',roof:'#587d70',level:'HSK 1–4+',topic:'问路 · 已经 · 还没 · 把字句'});
const allLessons=[...baseLessons,...storyLessons.map(l=>({...scenes.find(p=>p.id===l.placeId),...l}))];
for(const l of storyLessons)practiceText[l.id]=l.practice;
function placeLessons(id){return allLessons.filter(l=>l.placeId===id)}
function placeCompleted(id){return placeLessons(id).every(l=>done.includes(l.id))}
function completedCount(){return allLessons.filter(l=>done.includes(l.id)).length}
function nextLesson(){const ls=placeLessons(active.placeId);return ls[ls.findIndex(l=>l.id===active.id)+1]}
buildPlaces(scenes,allLessons,lessonWords,practiceText);
assignTownStaff(allLessons);
const $=id=>document.getElementById(id);
let done;try{done=JSON.parse(localStorage.getItem('ec-done')||'[]')}catch{done=[]}
let active=null,page=0,answered=false,show={py:true,zh:true,en:true,auto:true,sfx:true};
const incorrectAudio=new Audio("audio/incorrect.mp3");incorrectAudio.preload="auto";incorrectAudio.volume=.65;
const toast=(s)=>{$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('show'),2700)};
function updateProgress(){ $('progress').textContent=completedCount()+' / '+allLessons.length+' 课程完成';document.querySelectorAll('.place-card').forEach(el=>{let ls=placeLessons(el.dataset.id);el.querySelector('.topic').textContent=ls.filter(l=>done.includes(l.id)).length+' / '+ls.length+' 课 · '+scenes.find(s=>s.id===el.dataset.id).topic});if(window.updateWorldProgress)window.updateWorldProgress()}
updateProgress();
function openLesson(s){stopSpeech();stopFeedbackSound();let ls=placeLessons(s.placeId||s.id);active=s.placeId?s:ls.find(l=>!done.includes(l.id))||ls[0];if(!active)return;syncFirstDayURL(active);page=null;answered=false;$('town').hidden=true;$('lesson').hidden=false;document.body.classList.add('lesson-mode');updateSceneLabels();let select=$('chapterSelect');select.replaceChildren(...ls.map(l=>{let opt=document.createElement('option');opt.value=l.id;opt.textContent=(done.includes(l.id)?'✓ ':'')+(rooms[l.room]&&ls.length>1&&(l.room!==l.placeId||l.room==='cafe')&&rooms[l.room][1]!==l.title?rooms[l.room][1]+' · ':'')+(l.episode.startsWith('第')?l.episode+' · ':'')+l.title;return opt}));select.value=active.id;$('chapterStatus').textContent=(ls.findIndex(l=>l.id===active.id)+1)+' / '+ls.length+' 课';window.scrollTo(0,0);renderLesson();drawScene()}
$('chapterSelect').onchange=()=>openLesson(allLessons.find(l=>l.id===$('chapterSelect').value));
function back(){syncFirstDayURL(null);stopSpeech();stopFeedbackSound();active=null;document.body.classList.remove('lesson-mode');$('lesson').hidden=true;$('town').hidden=false;window.scrollTo(0,0);window.gameRefresh?.()}
$('home').onclick=e=>{e.preventDefault();back()};$('back').onclick=back;$('help').onclick=()=>$('helpDialog').showModal();$('closeHelp').onclick=()=>$('helpDialog').close();$('voiceBtn').onclick=()=>{initVoiceUI.paint();$('voiceDialog').showModal()};$('closeVoice').onclick=()=>$('voiceDialog').close();
function escapeHtml(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
// One independent language control for every learning sentence.
function triLine(zh,py,en,variant=''){
 return '<div class="trilingual '+variant+'">'+[['py',py],['zh',zh],['en',en]].map(([lang,value])=>'<span class="lang-line '+lang+'" data-language="'+lang+'"'+(!show[lang]?' hidden':'')+'>'+escapeHtml(value)+'</span>').join('')+'</div>';
}
function grammarExample(label,zh,pair){
 const [py,en]=pair.split(' · ');
 return '<div class="exline"><div class="example-heading"><b>'+label+'</b><button type="button" class="example-replay" aria-label="朗读这个例句 · Read example" data-speak="'+escapeHtml(zh)+'">🔊 朗读</button></div>'+triLine(zh,py,en,'grammar-example')+'</div>';
}
// Compact trilingual labels use the same independent language controls as the dialogue.
const locationLabels={
 fruit:['Shuǐguǒdiàn','水果店','Fruit shop'],
 track:['Cāochǎng','操场','Sports Field'],pool:['Yǒngchí','泳池','Swimming Pool'],river:['Hébiān','河边','Riverside'],
 cafe:['Kāfēidiàn','咖啡店','Café'], bakery:['Miànbāodiàn','面包店','Bakery'],
 library:['Túshūguǎn','图书馆','Library'], school:['Xuéxiào','学校','School'],
 subway:['Dìtiězhàn','地铁站','Metro Station'], airport:['Fēijīchǎng','飞机场','Airport'],
 apartment:['Gōngyù','公寓','Apartment'], mall:['Shāngchǎng','商场','Shopping Mall'],
 hospital:['Yīyuàn','医院','Hospital'], restaurant:['Cāntīng','餐厅','Restaurant'],
 road:['Chūzūchē','出租车','Taxi'], hotel:['Jiǔdiàn','酒店','Hotel'],
 plane:['Fēijī jīcāng','飞机机舱','Aircraft Cabin'], mountain:['Shān / Jǐngqū','山 / 景区','Mountain Trail'],
 street:['Jiēdào','街道','Street']
};
const roleLabels={
 '茉莉':['Mòli','Molly Two'],'杨老师':['Yáng lǎoshī','Ms. Yang'],'全班同学':['Quán bān tóngxué','Class'],
 '阿泰':['Ātài','Atai'],'小雅':['Xiǎoyǎ','Xiaoya'],'玛丽':['Mǎlì','Mary'],'大卫':['Dàwèi','David'],
 ...Object.fromEntries(townStaff.map(c=>[c.zh,[c.py,c.en]])),
 '司机':['Sījī','Driver'],'护士':['Hùshi','Nurse'],'药师':['Yàoshī','Pharmacist'],
 '顾客':['Gùkè','Customer'],'学生':['Xuésheng','Student'],
 '朋友':['Péngyou','Friend'],'王老师':['Wáng lǎoshī','Teacher Wang'],'大明':['Dàmíng','Daming'],
 '小林':['Xiǎolín','Xiaolin'],'小安':['Xiǎo’ān','Xiao’an'],'游客':['Yóukè','Tourist'],
 '路人':['Lùrén','Passerby'],'旅客':['Lǚkè','Passenger'],
 '医生':['Yīshēng','Doctor'],'患者':['Huànzhě','Patient'],
 '女生':['Nǚshēng','Female Speaker'],'男生':['Nánshēng','Male Speaker'],'旁白':['Pángbái','Narrator'],
 '空乘':['Kōngchéng','Flight Attendant']
};
function sceneLabel(){
 // The header names the shop, while navigation still distinguishes its counters.
 if(['fruit','cafe','restaurant'].includes(active.placeId))return locationLabels[active.placeId];
 return rooms[active.room]||locationLabels[active.placeId];
}
function setupMap(){
 const map=$('mapSelect');
 const groups=['cafe bubble bakery breakfast restaurant fruit mart mall','school library track pool','apartment hospital hotel','street road subway airport plane','river mountain'];
 const names=['餐饮与购物','校园','生活','交通与旅行','自然'];
 groups.forEach((ids,i)=>{
  const group=document.createElement('optgroup');group.label=names[i];
  for(const id of ids.split(' ')){
   const site=scenes.find(p=>p.id===id), lessons=placeLessons(id);
   for(const room of new Set(lessons.map(l=>l.room))){
    const label=rooms[room]||locationLabels[id];
    const prefix=site.zh===label[1]||site.zh.startsWith(label[1])||label[1].startsWith(site.zh)?'':site.zh+' · ';
    const o=new Option(prefix+label[1]+'  /  '+label[2],lessons.find(l=>l.room===room).id);
    group.append(o);
   }
  }
  map.append(group)
 });
 map.onchange=()=>{
  const first=allLessons.find(l=>l.id===map.value);
  map.value='';if(!first)return;
  const l=placeLessons(first.placeId).find(x=>x.room===first.room&&!done.includes(x.id))||first;
  window.jumpToLesson(l)
 }
}
setupMap();
function compactLabel(py,zh,en){
 return [['py',py],['zh',zh],['en',en]].map(([lang,value])=>'<span class="label-line '+lang+'" data-language="'+lang+'"'+(!show[lang]?' hidden':'')+'>'+escapeHtml(value)+'</span>').join('');
}
const setDrinkShop=setupCafeMenu($,applyLanguageVisibility,toast);
function updateSceneLabels(){
 $('cafeBoard').classList.toggle('tea-order',active.room==='bubble');
 $('cafeBoard').classList.toggle('pair-order',active.id==='pair');setDrinkShop(active.room);
 const [py,zh,en]=sceneLabel();
 $('sceneNamePy').textContent=py;$('sceneName').textContent=zh;$('sceneNameEn').textContent=en+' · '+active.level;
 $('sceneTag').innerHTML=compactLabel(py,zh,en);
}
function applyLanguageVisibility(){
 document.querySelectorAll('#lesson [data-language]').forEach(el=>{el.hidden=!show[el.dataset.language]});
 if(!$('cafeBoard').hidden)fitCafeMenu();
 const none=!show.py&&!show.zh&&!show.en;
 $('sceneTag').hidden=none;
 const role=document.querySelector('.speaker-name');if(role)role.hidden=none;
 const face=$('wordFace');if(face)face.hidden=none;
}
function stopSpeech(){window.TownSpeech.stop();document.querySelectorAll('#replay,.example-replay').forEach(b=>{b.textContent=b.id==='replay'?'🔊 重播':'🔊 朗读';b.removeAttribute('aria-busy')});const note=document.querySelector('.audio-note');if(note)note.textContent='普通话 · Mandarin'}
function stopFeedbackSound(){incorrectAudio.pause();try{incorrectAudio.currentTime=0}catch{}}
function playIncorrect(){if(!show.sfx)return;stopFeedbackSound();incorrectAudio.play().catch(()=>{})}
function readMandarin(text,button=null,extra={}){
 stopFeedbackSound();stopSpeech();
 const stateText={loading:'准备朗读… · Loading',playing:'正在朗读 · Speaking',idle:'普通话 · Mandarin',blocked:'请点击重播 · Tap to play',unsupported:'此浏览器不支持朗读 · Not supported','no-voice':'请安装普通话语音 · Mandarin voice unavailable',error:'朗读失败，请重试 · Try again'};
 window.TownSpeech.speak(text,state=>{
  if(button&&button.isConnected){button.textContent=state==='playing'||state==='loading'?'🔊 朗读中…':button.id==='replay'?'🔊 重播':'🔊 朗读';button.setAttribute('aria-busy',String(state==='loading'||state==='playing'))}
  const note=document.querySelector('.audio-note');if(note)note.textContent=stateText[state]||stateText.idle;
  else if(['blocked','unsupported','no-voice','error'].includes(state))toast(stateText[state]);
 },extra);
}
function playLine(){if(!active||page===null||page<0||page>=active.lines.length)return;const role=active.role?.[active.lines[page][3]];readMandarin(active.lines[page][0],$('replay'),{role})}
// Negative page numbers are the word cards. Page zero is the first line of dialogue.
function go(n){
 if(!active)return;
 page=n===null?null:Math.max(-lessonWords[active.id].length,Math.min(active.lines.length+1,n));
 renderLesson();drawScene();
}
function wordCard(word,example){
 const [zh,py,en]=word;
 return '<section class="word-study"><button type="button" class="word-face" id="wordFace" aria-label="朗读生词 · Listen to the word">'+
  triLine(zh,py,en,'focus-word')+'</button>'+
  '<div class="audio-row"><button type="button" id="replay">🔊 重播</button><span class="audio-note" role="status">普通话 · Mandarin</span></div>'+
  '<div class="usage-heading"><strong>例句 · Example</strong><button type="button" id="readExample" class="example-replay" aria-label="朗读例句 · Listen to the example">🔊 朗读</button></div>'+
  triLine(example[0],example[1],example[2],'word-example')+'</section>';
}
function playWord(){
 if(active&&page!==null&&page<0)readMandarin(lessonWords[active.id].at(page)[0],$('replay'));
}
function renderLesson(){
 if(!active)return;
 stopSpeech();stopFeedbackSound();

 const n=active.lines.length,line=active.lines[page],words=lessonWords[active.id],learning=page<0;
 const first=-words.length,menu=page===null;
 $('lessonMenu').hidden=menu;
 $('coursePager').hidden=menu;
 $('courseShortcuts').hidden=menu;
 $('steps').hidden=menu||page>=n;
 $('steps').replaceChildren();
 $('counter').textContent='';
 $('content').scrollTop=0;
 $('content').parentElement.classList.toggle('is-directory',menu);
 if(menu){
  $('stepLabel').textContent='课程目录 · LESSON MENU';
  const sections=[
   [first,'词汇讲解','Cíhuì jiǎngjiě','Vocabulary','M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2v15'],
   [0,'情景对话','Qíngjǐng duìhuà','Dialogue','M4 4h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8l-5 4v-4H2V6a2 2 0 0 1 2-2ZM8 19h7l5 3v-3h2V9M6 8h8M6 11h5'],
   [n,'做题','Zuò tí','Practice','M8 3H4v18h16V3h-4M8 2h8v4H8ZM8 13l3 3 5-6'],
   [n+1,'语言点总结','Yǔyán diǎn zǒngjié','Grammar review','M9 17h6c0-4 4-4 4-9a7 7 0 0 0-14 0c0 5 4 5 4 9ZM9 20h6M11 23h2']
  ];
  const list=document.createElement('nav');list.className='lesson-sections';list.setAttribute('aria-label','课程目录');
  sections.forEach(([target,zh,py,en,path],i)=>{
   const button=document.createElement('button');
   button.type='button';button.setAttribute('aria-label',(i+1)+' '+zh+' · '+en);
   button.innerHTML='<span class="section-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg></span>'+triLine(zh,py,en,'section-name')+'<span class="section-no">0'+(i+1)+'</span>';
   button.onclick=()=>go(target);list.append(button)
  });
  $('content').replaceChildren(list);applyLanguageVisibility();return;
 }
 $('stepLabel').textContent=learning?'词汇讲解 · VOCABULARY':page<n?'情景对话 · DIALOGUE':page===n?'做题 · PRACTICE':'语言点总结 · GRAMMAR';
 if(page<n){
  const start=learning?first:0,end=learning?0:n;
  $('counter').textContent=(page-start+1)+' / '+(end-start);
  for(let i=start;i<end;i++){
   const b=document.createElement('button');
   b.className=i===page?'active':i<page?'done':'';
   b.title=learning?'第 '+(i-first+1)+' 个生词':'第 '+(i+1)+' 句';
   if(i===page)b.setAttribute('aria-current','step');
   b.setAttribute('aria-label',b.title);b.onclick=()=>go(i);$('steps').append(b);
  }
 }
 $('jumpWords').hidden=learning;
 $('jumpGrammar').hidden=page===n+1;
 $('jumpDialogue').hidden=page>=-1;
 $('prev').disabled=false;
 $('prev').textContent=page===first?'返回目录':learning?'上一个':page===0?'返回词汇':page===n?'返回对话':page===n+1?(answered?'返回做题':'返回目录'):'上一页';
 $('next').textContent=page===n+1?(answered?'完成课程':done.includes(active.id)?'结束复习':'去做题'):page===n?'语言点总结':page===n-1?'进入做题':page===-1?'进入对话':learning?'下一个':'下一页';
 $('next').disabled=page===n&&!answered;
 let html='',word,example;
 if(learning){
  word=words.at(page);
  example=active.lines.find(l=>l[0].includes(word[0]));
  html=wordCard(word,example);
 }
 else if(page<n){const role=active.role[line[3]], [rp,re]=roleLabels[role]||['',role];html='<div class="speaker-name">'+compactLabel(rp,role,re)+'</div><button class="dialogue-trigger" type="button" id="dialogueTrigger" aria-label="朗读本句 · Read this line">'+triLine(line[0],line[1],line[2],'dialogue-line')+'</button>'+'<div class="audio-row"><button id="replay" type="button">🔊 重播</button><span class="audio-note" role="status">普通话 · Mandarin</span></div>'}
else if(page===n+1){let g=active.grammar;html='<div class="grammar"><h2>'+g[0]+'</h2><div class="formula">'+g[1]+'</div><p>'+g[2]+'</p>'+grammarExample(active.firstDay||active.arrivals?'例句一 / Example 1':['trackCompare','fruitMost','baOffice','baClean','beiApple','beiClean'].includes(active.id)||active.planned!==undefined?'例句 / Model':'肯定形式',g[3],g[4])+grammarExample(active.firstDay||active.arrivals?'例句二 / Example 2':['trackCompare','fruitMost','baOffice','baClean','beiApple','beiClean'].includes(active.id)||active.planned!==undefined?'否定或对照形式 / Contrast':'否定形式',g[5],g[6])+'</div>'}
else if(page===n){let q=practiceText[active.id];html='<div class="exercise"><h2>选一选</h2>'+triLine(...q.question,'practice-question')+'<div class="options">'+active.opts.map((x,i)=>'<button class="option" data-answer="'+i+'"><span class="option-letter">'+String.fromCharCode(65+i)+'.</span>'+triLine(x,...q.opts[i],'practice-option')+'</button>').join('')+'</div><div class="feedback" id="feedback" role="status" aria-live="polite"></div></div>'}

$('content').innerHTML=html;$('content').scrollTop=0;applyLanguageVisibility();
if(learning){
 const sentence=document.querySelector('.word-example .zh');
 const mark=document.createElement('mark');mark.textContent=word[0];
 const index=example[0].indexOf(word[0]);
 sentence.replaceChildren(example[0].slice(0,index),mark,example[0].slice(index+word[0].length));
 $('wordFace').onclick=$('replay').onclick=playWord;
 $('readExample').onclick=()=>readMandarin(example[0],$('readExample'),{role:active.role?.[example[3]]});
 if(show.auto)playWord();
}
else if(page<n){$('replay').onclick=playLine;$('dialogueTrigger').onclick=playLine;if(show.auto)playLine()}
else if(page===n+1){document.querySelectorAll('.example-replay').forEach(b=>b.onclick=()=>readMandarin(b.dataset.speak,b))}
else if(page===n){
 if(answered){
  document.querySelectorAll('.option')[active.answer].classList.add('correct');
  $('feedback').className='feedback feedback-correct';$('feedback').textContent='✓ 回答正确！ · Correct!';
 }
 document.querySelectorAll('.option').forEach(b=>b.onclick=()=>{
 let yes=Number(b.dataset.answer)===active.answer;
 stopSpeech();stopFeedbackSound();
 document.querySelectorAll('.option').forEach(x=>{x.classList.remove('incorrect','correct','answer-shake','answer-pop');x.removeAttribute('aria-invalid')});
 b.classList.add(yes?'correct':'incorrect');b.setAttribute('aria-invalid',String(!yes));
 void b.offsetWidth;b.classList.add(yes?'answer-pop':'answer-shake');
 const f=$('feedback');f.className='feedback '+(yes?'feedback-correct':'feedback-incorrect');
 f.textContent=yes?'✓ 回答正确！ · Correct!':'✕ 再试一次，你可以的！ · Try again!';
 if(!yes)playIncorrect();
 answered=yes;$('next').disabled=!yes;
})}

 interactiveLesson(active.id,page,n);
}

// Interactive lessons use the existing pager and completion state.
function interactiveLesson(id,step,n){
 if(!['fruitCompare','fruitMost','trackCompare','baOffice','baClean','beiApple','beiClean'].includes(id)||step<0||step>n)return;
 const root=document.createElement('section');
 root.className='cmp';
 root.innerHTML=`<style>
 .cmp{padding:10px 4px;color:#214b49;text-align:center;font-size:16px;line-height:1.55}
 .cmp button,.cmp .tag{font:inherit;font-weight:650;color:#203d45;background:#eef7f4;border:1px solid #bddbd3;border-radius:14px;padding:9px 10px;min-height:44px;cursor:pointer}
 .cmp button:focus-visible,.cmp button[aria-pressed=true]{outline:3px solid #127b77;outline-offset:1px}
 .cmp .row{display:flex;gap:7px;justify-content:center;align-items:center;flex-wrap:wrap;margin:10px auto}
 .cmp .tag{flex:1;padding:6px 2px;background:#fff9eb;border-color:#e8d6b4;cursor:default}
 .cmp .blocks{flex-wrap:nowrap;position:relative}
 .cmp .blocks>*{padding:10px 1px;flex:1;border:0;border-radius:12px;font-weight:700;white-space:nowrap;touch-action:none;user-select:none}
 .cmp .main{background:#146b61;color:white}
 .cmp output{display:block;margin:9px auto;font-weight:650}
 .cmp h3{margin:5px auto;font-size:18px}
 </style>`;
 const panel=document.createElement('div');root.append(panel);
 const content=$('content');
 const prices=['🍎 苹果','🍊 橙子','🍇 葡萄'];
 function tags(items){return '<div class="row">'+items.map(x=>'<span class="tag">'+x+'</span>').join('')+'</div>'}
 const colors=["#ffe29a","#baddff","#bfead4","#ffd0cc"];
 const market=prices.map((x,i)=>x+'<br>'+[4,6,10][i]+' 元／斤');
 const pair=['🍉 西瓜<br>12 元／个','🍎 苹果<br>2 元／个'];
 if(step<n){
  if(id==='beiApple'&&step>=1&&step<=3)panel.innerHTML=tags([['苹果','被','吃了'],['我的苹果','被','谁','吃了？'],['你的苹果','被','我','吃了']][step-1]);
  if(id==='beiClean'&&step>=1&&step<=5)panel.innerHTML=tags([['窗户','被','风','吹开了'],['谁的作业','被','吹走了？'],['我的作业','被','吹走了'],['作业','被','吹到窗外了吗？'],['作业','没','被','吹到窗外']][step-1]);
  if(id==='baOffice')panel.innerHTML=tags(step<2?['🍎 谁','把','我的苹果','吃了？']:step<5?['📚 把书','交给','王老师']:['📚 把书','放在','老师的桌子上']);
  if(id==='baClean')panel.innerHTML=tags([['窗户','打','开'],['黑板','擦','干净'],['黑板','擦','干净'],['黑板','擦','干净'],['椅子','摆','好'],['垃圾','扔','掉'],['门','关','上'],['门','关','上']][step].map((w,i)=>i===0?'把'+w:i===2?'<strong style="color:#087364">'+w+'</strong>':w));
  if(id==='fruitMost')panel.innerHTML=tags(market.slice(0,step<2?1:step<4?2:3));
  if(id==='fruitCompare')panel.innerHTML=tags(step<4?pair:['🍎 大苹果<br>2 元／个','🍎 小苹果<br>1.8 元／个']);
  if(id==='trackCompare'&&[1,3,5].includes(step))demo(step===5?['我','比他','跳得','高']:['他','比我','跑得','快'],step===3);
  content.append(root);return;
 }
 content.replaceChildren(root);
 function button(parent,label,action){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;parent.append(b);return b
 }
 function row(parent){const r=document.createElement('div');r.className='row blocks';parent.append(r);return r}
 function demo(words,reverse=false){
  const r=row(panel);
  const blocks=words.map((w,i)=>{const el=document.createElement('span');el.textContent=w;el.style.background=colors[i];r.append(el);return el});
  if(reverse)r.insertBefore(blocks[2],blocks[1]);
  const swap=button(panel,'⇄ 换一种说法',()=>{
   const a=blocks[1],b=blocks[2],dx=b.offsetLeft-a.offsetLeft;
   reverse=!reverse;r.insertBefore(reverse?b:a,reverse?a:b);
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   swap.disabled=true;
   const moves=[a,b].map((el,i)=>{
    const d=i?-dx:dx;
    return el.animate([{transform:'translateX('+(-d)+'px)'},{transform:'translate('+(-d/2)+'px,'+(i?28:-28)+'px)'},{transform:'none'}],{duration:780,easing:'ease-in-out'}).finished
   });
   Promise.allSettled(moves).then(()=>swap.disabled=false)
  });
  r.setAttribute('aria-live','polite');
 }
 function complete(){
  answered=true;$('next').disabled=false;
  panel.innerHTML='<h3>✓ 练习完成 · Well done!</h3>';
  button(panel,'再练一次',()=>{answered=false;go(n)});
 }
 if(answered){complete();return}
 function quiz(tasks,i=0){
  if(i===tasks.length){complete();return}
  const [visual,prompt,options,answer,note]=tasks[i];
  panel.innerHTML='<small>练习 '+(i+1)+' / '+tasks.length+'</small>'+visual+'<h3>'+prompt+'</h3><div class="row"></div><output role="status"></output>';
  const r=panel.querySelector('.row:last-of-type'),out=panel.querySelector('output');
  const picked=[];
  options.forEach((label,k)=>button(r,label,()=>{
   const order=Array.isArray(answer);
   if(k!==(order?answer[picked.length]:answer)){
    out.textContent=order?'看看剩下的价格，先选便宜的。':'再试一次 · Try again';return
   }
   if(order){
    picked.push(k);r.children[k].disabled=true;
    out.textContent=picked.map(j=>options[j]).join(' → ');
    if(picked.length<answer.length)return
   }
   for(const b of r.children)b.disabled=true;
   out.textContent='✓ '+note;
   button(panel,i===tasks.length-1?'完成练习':'下一题',()=>quiz(tasks,i+1)).className='main'
  }))
 }
 if(id==='beiApple'){
  quiz([
   [tags(['小安','把','我的苹果','吃了']),'换成“被”字句，意思不变。',['小安被我的苹果吃了。','我的苹果被小安吃了。'],1,'先说“我的苹果”，再说是谁吃的。'],
   [tags(['🍎 我的苹果','被','___','吃了？']),'想知道是谁吃的，空里填什么？',['谁','哪儿'],0,'我的苹果被谁吃了？'],
   ['','小林的苹果被谁吃了？',['小林。','小安。'],1,'小安说：“你的苹果被我吃了。”'],
   ['','不说是谁吃的，怎么说？',['苹果被吃了。','苹果被了。'],0,'可以省略做动作的人，动词“吃”要保留。']
  ]);return
 }
 if(id==='beiClean'){
  quiz([
   [tags(['风','把','窗户','吹开了']),'换成“被”字句。',['窗户被风吹开了。','风被窗户吹开了。'],0,'窗户开了，风是原因。'],
   ['','大明的作业原来在桌上，现在不在原处了。',['作业被吹开了。','作业被吹走了。'],1,'“走”说明作业离开了原来的位置。'],
   ['','想确认作业有没有飞到外面，怎么问？',['作业被吹到窗外了吗？','谁的作业被吹走了？'],0,'“……了吗？”用来确认结果。'],
   [tags(['📄 作业还在桌子下面。']),'作业被吹到窗外了吗？',['被吹到窗外了。','没被吹到窗外。'],1,'“没”放在“被”前面，句末不加“了”。']
  ]);return
 }
 if(id==='baOffice'){
  quiz([
   [tags(['🍎 我吃了你的苹果。']),'换成“把”字句，意思不变。',['我把你的苹果吃了。','你把我的苹果吃了。'],0,'我 → 把 → 你的苹果 → 吃了。'],
   ['','想知道吃苹果的人，怎么问？',['你把什么吃了？','谁把我的苹果吃了？'],1,'问做动作的人，把“谁”放在句首。'],
   [tags(['📚 书 → 王老师']),'我把书 ___ 王老师。',['放在','交给'],1,'交给谁？交给王老师。'],
   [tags(['📚 书 → 老师的桌子上']),'老师不在，把书放在哪儿？',['把书放在老师的桌子上。','把书放在我的书包里。'],0,'放在哪儿？放在老师的桌子上。']
  ]);return
 }
 if(id==='baClean'){
  quiz([
   [tags(['🪟 教室里有点闷。']),'请把窗户 ___，透透气。',['关上','打开'],1,'把窗户打开。“开”说的是结果。'],
   ['','哪句话能确定黑板已经干净了？',['我把黑板擦干净了。','我把黑板擦了。'],0,'“擦”是动作，“干净”是结果。'],
   ['','椅子有点乱，请把椅子 ___。',['扔掉','摆好'],1,'把椅子摆好，让教室更整齐。'],
   [tags(['🗑️ 纸屑 → 垃圾桶']),'请把垃圾 ___。',['扔掉','关上'],0,'把垃圾扔掉。'],
   ['','离开教室时，老师让大明做什么？',['把门打开。','把门关上。'],1,'把门关上。“上”表示门关严了。']
  ]);return
 }
 if(id==='fruitCompare'){
  const v=tags(pair);
  quiz([
   [v,'西瓜比苹果贵多少钱？',['十二块钱','十块钱'],1,'12 − 2 = 10。贵十块钱。'],
   [v,'怎么问差价？',['西瓜比苹果贵多少？','西瓜多少钱？'],0,'“贵多少”问差价。'],
   [v,'西瓜比苹果贵吗？',['不，苹果更贵。','对，西瓜更贵。'],1,'也可以问“西瓜比苹果贵不贵？”'],
   [v,'“西瓜比苹果贵”还可以怎么说？',['苹果没有西瓜那么贵。','西瓜没有苹果那么贵。'],0,'苹果比西瓜便宜十块钱。'],
   [tags(['🍎 大苹果 2 元','🍎 小苹果 1.8 元']),'大苹果比小苹果……',['贵得多。','贵一点。'],1,'只差两角，贵一点。'],
   [tags(['🍎 × 5','🍊 × 3']),'苹果比橙子……',['多两个。','少两个。'],0,'再加两个橙子，苹果和橙子就一样多了。']
  ]);return
 }
 if(id==='fruitMost'){
  const v=tags(market);
  const melons=['小','中','大'].map((x,i)=>'<span style="font-size:'+(20+12*i)+'px">🍉</span><br>'+['A','B','C'][i]);
  quiz([
   [tags(market.slice(0,2)),'苹果和橙子，哪个更贵？',prices.slice(0,2),1,'橙子比苹果贵。'],
   [v,'葡萄比橙子 ___ 贵。',['更','最'],0,'葡萄比橙子更贵。'],
   [v,'点一下最便宜的水果。',prices,0,'苹果最便宜，葡萄最贵。'],
   [v,'从便宜到贵依次点击。',[prices[2],prices[0],prices[1]],[1,2,0],'苹果 → 橙子 → 葡萄'],
   [tags(melons.slice(0,2)),'哪个西瓜更大？',['A','B'],1,'B 比 A 大。'],
   [tags(melons),'哪个西瓜最大？',['A','B','C'],2,'C 最大，A 最小。']
  ]);return
 }
 const sets=[['他','比我','跑得','快'],['他','比我','跳得','高'],['她','比我','游得','快'],['他','比我','投得','远']];
 function sortWords(i){
  if(i===sets.length){complete();return}
  const words=sets[i];
  panel.innerHTML='<h3>排一排 · '+(i+1)+' / '+sets.length+'</h3>拖动词块，或点两个词块交换位置。<br><small>Drag or select two blocks to swap.</small>';
  const r=row(panel),order=[3,2,0,1];
  const out=document.createElement('output');out.setAttribute('role','status');panel.append(out);
  let selected=null;
  function exchange(a,b){
   [order[a],order[b]]=[order[b],order[a]];selected=null;out.textContent='';draw()
  }
  function draw(){
   r.replaceChildren();
   order.forEach((k,j)=>{
    const b=button(r,words[k],()=>{
     if(selected!==null){exchange(selected,j);r.children[j].focus();return}
     selected=j;b.setAttribute('aria-pressed','true')
    });
    b.style.background=colors[k];b.setAttribute('aria-pressed','false');
    b.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0)return;
     b.setPointerCapture(e.pointerId);
     b.onpointermove=m=>{b.style.transform='translate('+(m.clientX-e.clientX)+'px,'+(m.clientY-e.clientY)+'px)';b.style.zIndex=2;b.style.position='relative'};
     b.onpointerup=b.onpointercancel=m=>{
      b.onpointermove=null;b.style.transform='';b.style.zIndex='';
      if(m.type==='pointercancel')return;
      const dest=[...r.children].findIndex(el=>{const rect=el.getBoundingClientRect();return m.clientX>=rect.left&&m.clientX<=rect.right&&m.clientY>=rect.top-12&&m.clientY<=rect.bottom+12});
      if(dest>=0&&dest!==j)exchange(j,dest)
     }
    }
   })
  }
  draw();
  const check=button(panel,'检查答案',()=>{
   if(order[0]!==0||order[3]!==3){out.textContent='先说谁，最后说动作做得怎么样。';return}
   check.remove();r.remove();out.textContent='✓ 两种说法，意思一样。';
   demo(words,order[1]===2);
   button(panel,i===sets.length-1?'完成练习':'下一题',()=>sortWords(i+1)).className='main'
  });check.className='main'
 }
 sortWords(0)
}
function finishLesson(){
 if(!answered&&!done.includes(active.id)){go(active.lines.length);return}
 if(!done.includes(active.id)){
  done.push(active.id);try{localStorage.setItem('ec-done',JSON.stringify(done))}catch{}
  updateProgress();toast('✓ 课程完成 · Lesson complete')
 }
 const following=nextLesson();
 if(following)openLesson(following);else back()
}
$('lessonMenu').onclick=()=>go(null);
$('jumpWords').onclick=()=>go(-lessonWords[active.id].length);
$('jumpDialogue').onclick=()=>go(0);
$('prev').onclick=()=>go(page===-lessonWords[active.id].length||(page===active.lines.length+1&&!answered)?null:page-1);
$('next').onclick=()=>page===active.lines.length+1?finishLesson():go(page+1);
$('jumpGrammar').onclick=()=>go(active.lines.length+1);
for(let k of ['py','zh','en','auto','sfx']){let b=$('toggle'+k[0].toUpperCase()+k.slice(1));b.onclick=()=>{show[k]=!show[k];b.setAttribute('aria-pressed',show[k]);if(k==='auto'){if(!show.auto)stopSpeech();else if(active&&page<0)playWord();else if(active?.lines[page])playLine()}else if(k==='sfx'){if(!show.sfx)stopFeedbackSound()}else if(active)applyLanguageVisibility()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSpeech();stopFeedbackSound()}});
document.addEventListener('keydown',e=>{if(active&&!$('cafeZoom').open&&!['BUTTON','SELECT','INPUT'].includes(e.target.tagName)){if(page===null){if(e.key==='ArrowRight')$('jumpWords').click();return}if(e.key==='ArrowRight'&&!$('next').disabled)$('next').click();if(e.key==='ArrowLeft')$('prev').click()}});
/* Spatial geometry renderer: 3D cuboids projected from a rotating orthographic camera. */
const sceneCan=$('sceneCanvas');
function shade(hex,k){let c=parseInt(hex.slice(1),16);return '#'+[c>>16,(c>>8)&255,c&255].map(v=>Math.round(Math.min(255,v*k)).toString(16).padStart(2,'0')).join('')}
function renderer(canvas,rot,scale,centerY,tilt=.56){
 let W=canvas.clientWidth,H=canvas.clientHeight, d=Math.min(devicePixelRatio||1,2);if(canvas.width!==Math.round(W*d)||canvas.height!==Math.round(H*d)){canvas.width=Math.round(W*d);canvas.height=Math.round(H*d)}let ctx=canvas.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);let shapes=[];
 const ca=Math.cos(rot),sa=Math.sin(rot),world=(p)=>[p[0]*ca-p[2]*sa,p[0]*sa+p[2]*ca];
 const project=p=>{let a=world(p);return [W/2+a[0]*scale,centerY+(a[1]*tilt-p[1])*scale]};
 function poly(pts,col,edge=null){let avg=pts.reduce((v,p)=>v+world(p)[1]+p[1]*.45,0)/pts.length;shapes.push({pts,col,edge,avg})}
 function box(x,y,z,w,h,dep,col){let X=x+w,Z=z+dep,Y=y+h,a=[x,y,z],b=[X,y,z],c=[X,y,Z],e=[x,y,Z],f=[x,Y,z],g=[X,Y,z],j=[X,Y,Z],k=[x,Y,Z];poly([f,g,j,k],shade(col,1.1));if(sa>=0)poly([b,c,j,g],shade(col,.76));else poly([e,a,f,k],shade(col,.76));if(ca>=0)poly([c,e,k,j],shade(col,.91));else poly([a,b,g,f],shade(col,.91))}
 function flush(){shapes.sort((a,b)=>a.avg-b.avg);for(let s of shapes){let p=s.pts.map(project);ctx.beginPath();ctx.moveTo(...p[0]);for(let v of p.slice(1))ctx.lineTo(...v);ctx.closePath();ctx.fillStyle=s.col;ctx.fill();if(s.edge){ctx.strokeStyle=s.edge;ctx.stroke()}}shapes=[]}
 function flat(pts,col){let p=pts.map(project);ctx.beginPath();ctx.moveTo(...p[0]);for(let v of p.slice(1))ctx.lineTo(...v);ctx.closePath();ctx.fillStyle=col;ctx.fill()}
 function label(txt,p,color='#35584a',size=12){let a=project(p);ctx.textAlign='center';ctx.fillStyle=color;ctx.font='700 '+size+'px system-ui';ctx.fillText(txt,...a)}
 return {W,H,ctx,box,poly,flat,flush,project,label}
}
/* A dedicated perspective cabin. Longitudinal z runs away from the camera;
   each row has paired seats on both sides of an unobstructed central aisle. */
function drawAircraftCabin(){
 const W=sceneCan.clientWidth,H=sceneCan.clientHeight,d=Math.min(devicePixelRatio||1,2);
 if(sceneCan.width!==Math.round(W*d)||sceneCan.height!==Math.round(H*d)){sceneCan.width=Math.round(W*d);sceneCan.height=Math.round(H*d)}
 const c=sceneCan.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
 const f=Math.min(W*.86,H*1.13),cx=W*.5,cy=H*.39,camY=2.65;
 const P=(x,y,z)=>{const q=f/(5.65+z);return [cx+x*q,cy+(camY-y)*q]};
 const face=(pts,col,edge)=>{c.beginPath();c.moveTo(...P(...pts[0]));for(const p of pts.slice(1))c.lineTo(...P(...p));c.closePath();c.fillStyle=col;c.fill();if(edge){c.lineWidth=1;c.strokeStyle=edge;c.stroke()}};
 const strip=(ax,ay,bx,by,z0,z1,col,edge)=>face([[ax,ay,z0],[bx,by,z0],[bx,by,z1],[ax,ay,z1]],col,edge);
 const box=(x,y,z,w,h,l,col)=>{let X=x+w,Y=y+h,Z=z+l;
   if(x+w/2<0)face([[X,y,Z],[X,y,z],[X,Y,z],[X,Y,Z]],shade(col,.83));
   else face([[x,y,z],[x,y,Z],[x,Y,Z],[x,Y,z]],shade(col,.82));
   face([[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]],shade(col,1.10));
   face([[x,y,z],[X,y,z],[X,Y,z],[x,Y,z]],col);
 };
 // Continuous curved cross-section of a narrow-body cabin, open at the camera.
 c.fillStyle='#e1e8e6';c.fillRect(0,0,W,H);
 const far=13.6,near=-.65;
 let shell=[[-4.0,0],[-4.25,1.36],[-3.96,2.76],[-3.05,3.52],[-1.5,3.82],[1.5,3.82],[3.05,3.52],[3.96,2.76],[4.25,1.36],[4.0,0]];
 face(shell.map(([x,y])=>[x,y,far]),'#d1dce1');
 box(-.65,0,far-.16,1.3,2.55,.15,'#b7c8cd');box(-.24,1.20,far-.22,.48,.64,.06,'#8eacb8');
 strip(-4,0,4,0,near,far,'#a6b6bd');
 strip(-.72,.012,.72,.012,near,far,'#6f8c99');
 strip(-.77,.02,-.72,.02,near,far,'#cbd5d4');strip(.72,.02,.77,.02,near,far,'#cbd5d4');
 for(const k of [-1,1]){
   strip(k*4.0,0,k*4.25,1.36,near,far,'#cbd7dc');
   strip(k*4.25,1.36,k*3.96,2.76,near,far,'#e8eeed');
   strip(k*3.96,2.76,k*3.05,3.52,near,far,'#d7e3e5');
   strip(k*3.05,3.52,k*1.50,3.82,near,far,'#cadbdf');
   // Overhead compartment, lighting strip and sill follow the longitudinal cabin.
   strip(k*3.18,3.32,k*2.28,3.18,near,far,'#f4f5ec');
   strip(k*2.28,3.18,k*2.19,3.39,near,far,'#c3d1d4');
   strip(k*2.19,3.39,k*1.52,3.66,near,far,'#e7eeeb');
   strip(k*1.47,3.70,k*1.37,3.70,near,far,'#f8f7d9');
   strip(k*4.10,.95,k*4.09,1.01,near,far,'#99b3be');
 }
 strip(-1.50,3.82,1.50,3.82,near,far,'#edf1ed');
 strip(-.17,3.80,.17,3.80,near,far,'#c7d5d7');
 // Oval windows lie in the two fuselage sidewalls, never in the aft bulkhead.
 function oval(k,z,ym,rz,ry,col){
   let pts=[];for(let i=0;i<56;i++){let a=i*Math.PI*2/56,y=ym+Math.sin(a)*ry;let x=k*(4.25-(y-1.36)*(.29/1.4))*.998;pts.push([x,y,z+Math.cos(a)*rz])}face(pts,col)
 }
 for(const k of [-1,1])for(let z=11.75;z>=.8;z-=2.15){
   oval(k,z,2.02,.50,.65,'#b0c2c9');oval(k,z,2.02,.425,.56,'#f8faf3');oval(k,z,2.02,.345,.475,'#83c2df');
   let pts=[];for(let i=0;i<=28;i++){let a=i*Math.PI/28,y=2.02+Math.sin(a)*.475;pts.push([k*(4.25-(y-1.36)*(.29/1.4))*.997,y,z+Math.cos(a)*.345])}face(pts,'#9fd0e5');
 }
 // Overhead-bin seams and rows of small reading lights.
 for(let z=1.0;z<far;z+=2.15)for(let k of [-1,1]){
   strip(k*3.15,3.325,k*2.29,3.19,z,z+.035,'#a9bfc6');
   strip(k*1.84,3.52,k*1.63,3.6,z,z+.20,'#fff9da');
 }
 const seatCols=[-3.30,-1.69,1.69,3.30],rows=[1.65,4.0,6.35,8.7,11.05];
 let speaker=active.lines[page]?.[3]??-1;

 function seatBack(x,z){
   box(x-.65,0,z+.27,1.30,.18,.56,'#526a7d');
   box(x-.70,.55,z+.55,1.4,1.24,.22,'#476b8c');
   box(x-.62,1.54,z+.49,1.24,.22,.13,'#ecf1ef');
   box(x-.69,.43,z-.62,1.38,.24,1.19,'#6c96b7');
   box(x-.67,.66,z-.55,1.34,.09,1.05,'#83a7c3');
 }
 function arms(x,z){
   for(let k of [-1,1]){box(x+k*.72-.065,.09,z-.40,.13,.62,.10,'#617e91');box(x+k*.72-.085,.72,z-.52,.17,.14,.83,'#aebec6')}
 }
 function passenger(x,z,shirt,hair,skin,female,mark){
   // Thighs rest horizontally on the cushion, knees bend down to the floor.
   for(let k of [-1,1]){
     let u=x+k*.20-.16;
     box(u,.17,z-.64,.32,.42,.30,'#415b71');
     box(u-.02,.08,z-.80,.36,.14,.46,'#e3e4db');
     box(u,.68,z-.62,.32,.18,.75,'#415b71');
   }
   if(female)box(x-.35,1.04,z+.10,.70,.73,.24,hair);
   box(x-.34,.84,z-.10,.68,.63,.47,shirt);
   box(x-.13,1.47,z-.03,.26,.14,.27,skin);
   box(x-.29,1.59,z-.08,.58,.48,.49,skin);
   box(x-.32,1.98,z-.10,.64,.19,.54,hair);
   if(female){box(x-.36,1.58,z-.09,.12,.42,.50,hair);box(x+.24,1.61,z-.08,.12,.38,.47,hair)}
   else box(x-.32,1.90,z-.095,.12,.16,.51,hair);
   for(let k of [-1,1]){
     box(x+k*.16-.035,1.82,z-.095,.07,.055,.02,'#333f42');
     box(x+k*.39-.095,1.05,z-.10,.19,.40,.25,shirt);
     box(x+k*.36-.09,.91,z-.37,.18,.15,.36,skin);
   }
   box(x-.075,1.69,z-.10,.15,.025,.018,'#a96159');

 }
 function attendant(z){let x=0;for(let k of [-1,1]){box(k*.13-.11,0,z-.04,.22,.76,.29,'#415970');box(k*.13-.13,0,z-.09,.26,.12,.38,'#344854')}box(-.30,.76,z-.03,.60,.65,.37,'#6d8e95');box(-.32,1.32,z-.05,.64,.16,.41,'#e9eadf');box(-.22,1.48,z-.05,.44,.49,.42,'#efc5a0');box(-.25,1.93,z-.08,.50,.17,.49,'#59483f');for(let k of [-1,1]){box(k*.39-.08,.83,z-.055,.16,.53,.22,'#6d8e95');box(k*.39-.07,.76,z-.09,.14,.12,.22,'#efc5a0');box(k*.105-.025,1.77,z-.07,.05,.05,.023,'#354149')}}
 // Distant rows first, then the main row. Each seat is a separate single chair.
 for(let j=rows.length-1;j>=0;j--){let z=rows[j];for(let x of seatCols)seatBack(x,z);
   if(j===0){passenger(seatCols[0],z,'#cf865e','#604739','#f2c69c',false,speaker===0);passenger(seatCols[1],z,'#5b8e9a','#493e36','#e8b58f',true,speaker===1);}
   for(let x of seatCols)arms(x,z);
 }
 // The cabin service scene includes the attendant, not a third seated traveler.
 if(active.id==='ep27')attendant(1.9);
 if(active.id==='ep26'){
   function ticket(x,z,seat){let [u,v]=P(x,2.93,z);let size=Math.max(10,Math.min(W*.021,15));c.font='700 '+size+'px system-ui';let wid=c.measureText(seat).width+16;let ht=size+10;u=Math.max(wid/2+5,Math.min(W-wid/2-5,u));c.fillStyle='#f7faf1ee';c.beginPath();c.roundRect(u-wid/2,v,wid,ht,7);c.fill();c.fillStyle='#345867';c.textAlign='center';c.fillText(seat,u,v+size+2)}
   ticket(seatCols[0],1.65,'32A');ticket(seatCols[1],1.65,'32B');
 }
}

/* Purpose-built cutaway vehicles and transport environments. */
function transitView(rot=.28,scale=10.5,cy=.73){
 let w=sceneCan.clientWidth,h=sceneCan.clientHeight,r=renderer(sceneCan,rot,Math.min(w/scale,h/6.3),h*cy,.48);
 const bg=r.ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#dcecef');bg.addColorStop(1,'#d5e4cb');r.ctx.fillStyle=bg;r.ctx.fillRect(0,0,w,h);return r;
}
function currentSpeaker(){return active.lines[page]?.[3]??-1}
function standingTraveler(r,x,z,role){
 const shirt=['#cf865e','#5b8e9a','#627b73'][role%3],skin=['#f2c69c','#e8b58f','#e9b88f'][role%3],hair='#53433b';
 for(let k of [-1,1]){r.box(x+k*.13-.105,0,z-.13,.21,.73,.26,'#455c69');r.box(x+k*.13-.12,0,z-.03,.24,.13,.35,'#d6ded9')}
 r.box(x-.30,.71,z-.19,.60,.68,.40,shirt);r.box(x-.23,1.4,z-.20,.46,.53,.46,skin);r.box(x-.27,1.82,z-.25,.54,.19,.54,hair);
 for(let k of [-1,1]){r.box(x+k*.38-.08,.72,z-.14,.16,.59,.23,shirt);r.box(x+k*.38-.08,.67,z-.14,.16,.14,.23,skin);r.box(x+k*.13-.028,1.68,z+.265,.056,.055,.025,'#36444a')}

}
function drawTaxiCabin(){
 const r=transitView(.31,10.8,.72),c=r.ctx;
 // Looking through a removed near-side door and roof: the taxi points right.
 const Q=(p,col)=>r.flat(p,col);
 Q([[-5,0,-3],[5,0,-3],[5,0,3],[-5,0,3]],'#91a6a5');
 for(let x=-4.8;x<5;x+=2)Q([[x,0,2.45],[x+.95,0,2.45],[x+.95,0,2.56],[x,0,2.56]],'#fbf2c9');
 // Far side of the car, with actual side windows, door frames, and rear quarter.
 Q([[-4,.28,-1.8],[3.9,.28,-1.8],[3.65,1.63,-1.8],[-3.8,1.63,-1.8]],'#ddb04e');
 Q([[-3.8,1.63,-1.8],[3.65,1.63,-1.8],[2.42,3.18,-1.55],[-2.8,3.18,-1.55]],'#90c5d2');
 Q([[-3.55,1.64,-1.78],[3.5,1.64,-1.78],[2.7,2.19,-1.69],[-3.15,2.19,-1.69]],'#a6beb0');
 for(let x=-3.2;x<2.7;x+=1.22)Q([[x,1.94,-1.74],[x+.76,1.94,-1.74],[x+.76,2.64,-1.61],[x,2.64,-1.61]],'#c6d4c7');
 Q([[-3.8,1.63,-1.77],[-3.42,1.63,-1.77],[-2.52,3.18,-1.54],[-2.88,3.18,-1.54]],'#e6bb53');
 Q([[-.51,1.63,-1.77],[-.18,1.63,-1.77],[-.18,3.18,-1.54],[-.51,3.18,-1.54]],'#e6bb53');
 Q([[2.99,1.63,-1.77],[3.65,1.63,-1.77],[2.42,3.18,-1.54],[2.15,3.18,-1.54]],'#e6bb53');
 // Slanted windscreen reaches across the front of the cabin.
 Q([[3.66,1.65,-1.77],[3.66,1.65,1.76],[2.42,3.18,1.52],[2.42,3.18,-1.52]],'#a8d2d5');
 Q([[3.66,1.65,-1.75],[3.66,1.65,1.76],[3.49,1.84,1.72],[3.49,1.84,-1.73]],'#d4ae51');
 Q([[2.42,3.18,-1.52],[2.42,3.18,1.52],[2.64,3.03,1.54],[2.64,3.03,-1.54]],'#d5ae53');
 // The roof rail, rear frame and contoured floor.
 Q([[-2.85,3.18,-1.55],[2.42,3.18,-1.55],[2.54,3.31,-1.42],[-2.74,3.31,-1.42]],'#e2b74e');
 Q([[-4.03,.24,-1.75],[3.93,.24,-1.75],[3.93,.24,1.75],[-4.03,.24,1.75]],'#4d5e66');
 r.box(-4.07,.03,-1.78,8.12,.26,3.56,'#d9ae51');
 r.box(-3.96,.29,-1.65,7.9,.14,3.30,'#6e7e81');
 // Back seat and front seats face the windscreen.
 function seat(x,z,width){r.box(x-.67,.42,z,width?1.27:1.24,.28,width||1.19,'#617987');r.box(x-.77,.69,z,.30,1.07,width||1.19,'#516c7d');r.box(x-.73,1.69,z+.22,.22,.25,.68,'#708794')}
 function seated(x,z,role){
  let shirt=['#cf865e','#5b8e9a','#647e78'][role],skin=['#f2c69c','#e8b58f','#e9b88f'][role],hair='#58473b';
  for(let k of [-1,1]){let zz=z+k*.18-.115;r.box(x+.13,.76,zz,.60,.23,.23,'#455b69');r.box(x+.62,.39,zz,.23,.49,.23,'#455b69');r.box(x+.61,.31,zz,.41,.14,.26,'#e8eae0')}
  r.box(x-.36,.96,z-.27,.54,.65,.57,shirt);r.box(x-.27,1.62,z-.21,.46,.51,.46,skin);r.box(x-.30,2.04,z-.25,.54,.17,.54,hair);r.box(x-.31,1.80,z-.25,.15,.28,.53,hair);r.box(x+.14,1.88,z+.254,.065,.055,.025,'#374448');
  for(let k of [-1,1]){let zz=z+k*.34-.08;r.box(x-.10,1.05,zz,.33,.22,.16,shirt);r.box(x+.18,1.04,zz,.35,.14,.16,skin)}

 }
 seat(-2.15,-1.38,2.77);seat(.87,-1.38);seat(.87,.18);
 seated(-2.05,-.76,1);seated(-2.05,.76,0);seated(.93,-.76,2);
 r.box(2.79,.42,-1.53,.9,.87,3.06,'#394e58');r.box(2.66,1.27,-1.54,1.05,.22,3.08,'#667f87');
 r.box(2.64,1.47,-.20,.5,.22,.50,'#344d58');r.box(2.65,1.49,-.20,.45,.16,.45,'#a5d0d0');
 r.box(2.01,.56,-.14,.77,.30,.36,'#445b62');r.box(2.22,.86,-.04,.13,.28,.13,'#273e47');
 r.flush();
 // Steering wheel visible beside the driver, projected in its vertical plane.
 let pts=[];for(let i=0;i<=40;i++){let a=i*Math.PI*2/40;pts.push(r.project([2.45,1.48+Math.sin(a)*.31,-.78+Math.cos(a)*.31]))}
 c.beginPath();c.moveTo(...pts[0]);for(let p of pts.slice(1))c.lineTo(...p);c.lineWidth=4;c.strokeStyle='#293d47';c.stroke();
 c.beginPath();c.moveTo(...r.project([2.45,1.48,-1.09]));c.lineTo(...r.project([2.45,1.48,-.47]));c.stroke();
 // Near door sill is intentionally cut low so all seated passengers are visible.
 Q([[-4.05,.18,1.77],[3.95,.18,1.77],[3.95,.63,1.77],[-4.05,.63,1.77]],'#dfb24d');
 Q([[-4.05,.63,1.77],[3.95,.63,1.77],[3.95,.69,1.66],[-4.05,.69,1.66]],'#f1cd72');
 for(let x of [-2.96,2.88]){
  const wheel=(radius,col)=>{let pts=[];for(let i=0;i<48;i++){let a=i*Math.PI*2/48;pts.push([x+radius*Math.cos(a),.27+radius*Math.sin(a),1.80])}Q(pts,col)};
  wheel(.51,'#34494e');wheel(.29,'#b7c3c2');wheel(.13,'#71888e');
 }
 r.label('TAXI',[.0,.43,1.79],'#2f4850',Math.max(12,Math.min(19,r.W*.028)));
}
function drawMetroLesson(){
 const r=transitView(.27,11,.76),p=(a,c)=>r.flat(a,c);
 if(active.id==='ep21'){
  p([[-5,0,-2.8],[5,0,-2.8],[5,0,2.8],[-5,0,2.8]],'#a4b5b7');
  p([[-5,0,-2.8],[5,0,-2.8],[5,3.95,-2.8],[-5,3.95,-2.8]],'#e1e9e7');
  for(let x of [-4.65,.8]){r.box(x,.78,-2.75,2.6,1.65,.13,'#80aebb');r.box(x,0,-2.45,2.6,.72,.8,'#5a94aa');r.box(x,.72,-2.6,2.6,.60,.25,'#5a94aa')}
  r.box(-1.45,0,-2.65,2.0,2.85,.11,'#a0b7ba');r.box(-1.37,1.08,-2.52,.83,1.33,.06,'#85b5c8');r.box(-.34,1.08,-2.52,.83,1.33,.06,'#85b5c8');
  for(let x of [-3.6,.0,3.5])r.box(x,0,-.5,.075,3.4,.075,'#a4b2b2');
  r.box(-4.8,3.38,-.5,9.6,.10,.10,'#8da8a9');for(let x=-4;x<=4;x++)r.box(x,3.04,-.53,.10,.33,.12,'#6c9ca0');
  standingTraveler(r,-1.6,.8,0);standingTraveler(r,1.2,.8,1);r.flush();
  r.label('换乘 / Transfer',[0,3.12,-2.68],'#2b6068',14);
 }else{
  const indoor=active.id==='ep22';
  p([[-5.6,0,-4],[5.6,0,-4],[5.6,0,3.4],[-5.6,0,3.4]],indoor?'#c5d4d3':'#ddd9c6');
  if(!indoor){p([[-5.6,0,2.2],[5.6,0,2.2],[5.6,0,3.4],[-5.6,0,3.4]],'#879d9e');for(let x=-5;x<5;x+=1.5)p([[x,0,2.8],[x+.7,0,2.8],[x+.7,0,2.87],[x,0,2.87]],'#eeeacb')}
  else p([[-5.6,0,-4],[5.6,0,-4],[5.6,4,-4],[-5.6,4,-4]],'#e4ebe7');
  r.box(-2.65,-1.10,-3.15,5.3,.08,4.0,'#334f57');
  for(let i=0;i<8;i++)r.box(-2.45,.10-i*.085,.27-i*.43,4.9,.12,.43,i%2?'#b5c4c5':'#cbd5d1');
  for(let k of [-1,1]){r.box(k*2.8-.13,.04,-3.45,.26,.79,4.45,'#a9c1bc');r.box(k*2.8-.15,.83,-3.45,.30,.12,4.45,'#39818b');r.box(k*2.85-.1,.04,-2.8,.20,3.13,.20,'#347d85');r.box(k*2.85-.1,.04,-3.5,.20,3.13,.20,'#347d85')}
  r.box(-2.65,-.72,-3.64,5.3,1.45,.18,'#354f57');r.box(-3.1,3.08,-3.65,6.2,.25,1.9,'#347a83');r.box(-3.1,2.69,-1.74,6.2,.47,.15,'#255f75');
  standingTraveler(r,-3.7,1.3,0);standingTraveler(r,3.7,1.1,1);r.flush();
  if(indoor)r.label('B',[0,2.84,-1.56],'#ffffff',Math.max(12,Math.min(18,r.W*.031)));
 }
}
function drawStreetLesson(){
 const r=transitView(.32,11.2,.75),p=(a,c)=>r.flat(a,c);
 p([[-5.5,0,-4],[5.5,0,-4],[5.5,0,3.4],[-5.5,0,3.4]],'#ddd8c0');p([[-5.5,.01,-1.5],[5.5,.01,-1.5],[5.5,.01,2.2],[-5.5,.01,2.2]],'#879b9d');
 for(let x=-5;x<5;x+=1.7)p([[x,.02,.35],[x+.8,.02,.35],[x+.8,.02,.44],[x,.02,.44]],'#f5efd4');
 r.box(-5.15,0,-3.8,3.0,2.45,1.5,'#d6c3a4');r.box(2.3,0,-3.9,2.7,2.75,1.6,'#c2d6c8');
 r.box(-4.7,.82,-2.27,2.1,1.2,.12,'#8baeb4');r.box(2.65,.65,-2.27,1.65,1.12,.12,'#83a9ad');
 if(active.id!=='ep5'){
  r.box(-1.8,.35,-1.25,4.8,.63,1.82,'#e0b74f');r.box(-.7,.98,-1.20,2.45,.78,1.72,'#8ab9c1');r.box(-.85,1.74,-1.22,2.7,.18,1.77,'#e4b94c');r.box(.0,1.92,-.68,.7,.20,.55,'#f9db7b');for(let x of [-1.0,2.0])for(let z of [-1.46,.45])r.box(x,.08,z,.62,.55,.26,'#394b50');
  if(active.id==='ep35'){r.box(-1.87,.91,-1.20,1.06,.07,1.73,'#374d53');r.poly([[-1.87,1.00,-1.23],[-1.87,1.0,.51],[-2.37,1.65,.51],[-2.37,1.65,-1.23]],'#f0c860');r.box(-2.8,.1,1.32,.62,.70,.48,'#8d6451');r.box(-2.65,.79,1.45,.30,.12,.10,'#3b5055')}
 }
 standingTraveler(r,-3.45,2.15,0);standingTraveler(r,1.95,2.19,1);if(active.id==='ep35')standingTraveler(r,-.60,1.30,2);r.flush();
}

function drawScene(){if(!active||$('lesson').hidden)return;castEditor.begin(active);storyArt.paint()}
function drawSceneGeometry(){if(['track','pool','river'].includes(active.placeId)){window.drawOutdoorLesson(active.placeId);return}if(active.placeId==='plane'){drawAircraftCabin();return;}if(active.placeId==='road'){drawTaxiCabin();return;}if(active.placeId==='subway'){drawMetroLesson();return;}if(active.placeId==='street'){drawStreetLesson();return;}let s={...active,id:active.placeId},w=sceneCan.clientWidth,h=sceneCan.clientHeight;if(!w||!h)return;let r=renderer(sceneCan,.38,Math.min(w/11.5,h/7.3),h*.75,.49);let ctx=r.ctx;ctx.fillStyle=s.color;ctx.fillRect(0,0,w,h);let bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#f6f4df');bg.addColorStop(1,'#d5e9db');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 if(s.id!=='mountain'){
 r.flat([[-5,0,-3.4],[5,0,-3.4],[5,0,3.4],[-5,0,3.4]],'#e5d3b4');r.flat([[-5,0,-3.4],[5,0,-3.4],[5,3.65,-3.4],[-5,3.65,-3.4]],s.color);r.flat([[-5,0,-3.4],[-5,0,3.4],[-5,3.65,3.4],[-5,3.65,-3.4]],shade(s.color,.87));
 for(let x=-4;x<5;x++)r.flat([[x,0,-3.4],[x+.025,0,-3.4],[x+.025,0,3.4],[x,0,3.4]],'#d0bb9d');
 for(let z=-3;z<4;z++)r.flat([[-5,0,z],[5,0,z],[5,0,z+.025],[-5,0,z+.025]],'#d0bb9d');
 for(let x of [-3.65,1.9]){r.box(x,1.25,-3.32,1.5,1.75,.12,'#f4f1da');r.box(x+.13,1.38,-3.17,1.24,1.49,.09,'#99cbd1');r.box(x+.71,1.38,-3.04,.07,1.49,.05,'#e7eee5');r.box(x+.13,2.08,-3.04,1.24,.07,.05,'#e7eee5')}
 }
 function table(x,z,col='#a98459'){r.box(x-.1,0,z-.1,.18,.9,.18,col);r.box(x+1.4,0,z-.1,.18,.9,.18,col);r.box(x-.1,0,z+.8,.18,.9,.18,col);r.box(x+1.4,0,z+.8,.18,.9,.18,col);r.box(x-.25,.9,z-.25,1.83,.15,1.2,col)}
 function shelf(x,z){r.box(x,0,z,2.15,2.55,.4,'#b28b64');for(let y of [.35,1.12,1.89]){r.box(x+.1,y,z+.4,1.95,.12,.32,'#f1d6a6');for(let i=0;i<7;i++)r.box(x+.22+i*.24,y+.13,z+.38,.15,.42,.32,['#94a7a8','#cf8b6f','#789b76','#edc770'][i%4])}}
 if(s.id==='cafe'||s.id==='bakery'){r.box(-2.8,0,-1.75,5.5,1.12,1.1,'#b98760');r.box(-2.95,1.12,-1.88,5.8,.15,1.35,'#f1d6b0');if(s.id==='cafe'){r.box(-.9,1.28,-1.6,1.65,.65,.77,'#718e89');r.box(-.8,1.5,-.82,1.43,.15,.08,'#c5dfd4');r.box(.97,1.28,-1.45,.4,.4,.4,'#f0f0d7');table(-3.6,1.45)}else{for(let x=-2.6;x<2.5;x+=.55)r.box(x,1.28,-1.4,.38,.28,.41,'#d3a052')}}
 if(s.id==='library'){shelf(-4.65,-2.7);shelf(-1.15,-2.7);table(-.4,.35);r.box(.15,1.05,.5,.44,.08,.63,'#669987');r.box(.65,1.13,.5,.38,.07,.5,'#d89a6d')}
 if(s.id==='school'){r.box(-2,1.05,-3.04,4.1,1.65,.16,'#477763');r.box(-2,.96,-2.85,4.1,.13,.15,'#d0af7c');for(let x of [-2.7,.8])for(let z of [-1.05,1.35]){table(x,z);r.box(x+.4,0,z+.95,.62,.55,.58,'#a88a6c')}}
 if(s.id==='subway'){r.box(-4.5,0,-1.7,8.8,.6,1.1,'#a6c3b6');for(let x of [-3.3,-.25,2.8]){r.box(x,0,-1.2,.65,1.2,.85,'#7b9d9c');r.box(x+.08,1.2,-1.1,.48,.18,.65,'#c2d9cc')}r.box(-1.1,2.05,-3.08,2.2,.7,.14,'#428368')}
 if(s.id==='airport'){r.box(-2.6,0,-1.15,5.3,1.15,1.16,'#8aa2bc');r.box(-2.73,1.15,-1.28,5.55,.1,1.4,'#f1e9d4');r.box(-.8,1.25,-.85,1,.56,.16,'#4e6979');r.box(-.28,1.25,-.7,.13,.17,.45,'#4e6979');r.box(2.8,0,1,1.2,.6,.68,'#667ea5')}
 if(s.id==='apartment'&&['ep19','ep47'].includes(active.id)){
   r.box(-4.4,0,-2.2,3.6,.28,1.45,'#927f65');r.box(-4.4,.28,-2.2,3.6,.38,1.45,'#8eb5a6');r.box(-4.4,.66,-2.2,3.6,.85,.36,'#6d9f8d');r.box(-4.4,.65,-2.1,.35,.48,1.35,'#6d9f8d');r.box(-1.15,.65,-2.1,.35,.48,1.35,'#6d9f8d');r.box(-3.9,.69,-1.85,.6,.45,.32,'#f4cf93');r.box(-2.7,.69,-1.85,.65,.45,.32,'#e6d5ad');
   r.box(2.6,0,-2.7,1.7,.65,.65,'#b48e69');r.box(2.75,.65,-2.61,1.4,.83,.12,'#465e61');r.box(2.85,.77,-2.46,1.2,.57,.05,'#8bb5be');r.box(-.85,0,-.4,1.65,.47,.95,'#b69470');r.box(-.75,.47,-.28,.38,.07,.52,'#f0d6a4');r.box(.28,.47,-.1,.24,.22,.25,'#f6eee2');
  }else if(s.id==='apartment'||s.id==='hotel'){r.box(-4.4,0,-2.1,2.5,.38,2.7,'#b49a79');r.box(-4.35,.38,-2.04,2.4,.24,2.56,'#f5f2df');r.box(-4.2,.62,-1.95,2.1,.17,.65,'#fff9e9');r.box(-4.35,.63,-1.15,2.4,.12,1.65,'#a8c6bf');r.box(2.9,0,-2.85,1.35,2.5,.65,'#9d795a');table(2.1,.2);}
 if(s.id==='mall'){shelf(-4.5,-2.8);shelf(-1.7,-2.8);r.box(2.25,0,-1.7,2.1,1.1,1,'#b296b6');for(let x=-4;x<1.4;x+=.8)r.box(x,.9,-1.6,.45,.6,.22,['#e9b195','#76a7aa','#cab1da'][Math.abs(Math.round(x*10))%3]);}
 if(s.id==='hospital'){r.box(-4.3,0,-1.5,2.7,.42,1.3,'#a3bbbc');r.box(-4.25,.43,-1.45,2.6,.18,1.2,'#f6f8ef');r.box(-3.95,.62,-1.38,.7,.19,1.04,'#d2e6e1');r.box(1.1,0,-2.1,3,1.04,1,'#94b7b2');r.box(1.15,1.04,-2.15,2.9,.12,1.15,'#e7f0e8');r.box(.25,2.28,-3.13,.48,1.0,.1,'#bc6464');r.box(-.02,2.55,-3.08,1.02,.46,.1,'#bc6464');}
 if(s.id==='restaurant'){table(-3.8,-1.0);table(2.1,-1.0);for(let x of [-3.5,2.4]){r.box(x,1.05,-.8,.42,.13,.42,'#f8eddb');r.box(x+.6,1.05,-.75,.55,.14,.55,'#e7ac72')}r.box(-1.6,0,-2.75,3.4,.95,.72,'#aa7b57');}
 if(s.id==='road'){r.box(-3.6,0,-1.5,6.7,.55,2.3,'#e0b94e');r.box(-1.55,.55,-1.35,2.9,1.05,1.95,'#81aeb5');r.box(-1.65,1.5,-1.4,3.15,.16,2.05,'#e0b94e');for(let x of [-2.8,2.0])r.box(x,0,.78,.7,.62,.13,'#48575b');r.box(-.6,1.67,-.8,.85,.19,.53,'#fff1b2');}

 if(s.id==='mountain'){
  // Outdoor panorama: no room shell, windows, or other indoor geometry.
  let summit=active.id==='ep52',viewpoint=active.id==='ep51';
  let sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#a9d9e8');sky.addColorStop(.58,'#e5f1e9');sky.addColorStop(1,'#c9dbc4');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
  const horizon=(pts,col)=>{ctx.beginPath();ctx.moveTo(0,h);for(const [x,y] of pts)ctx.lineTo(x*w,y*h);ctx.lineTo(w,h);ctx.closePath();ctx.fillStyle=col;ctx.fill()};
  ctx.fillStyle='#f2f6e9cc';for(const [cx,cy,k] of [[.19,.14,.9],[.64,.12,1.1],[.89,.25,.7]]){ctx.beginPath();ctx.ellipse(cx*w,cy*h,w*.075*k,h*.025*k,0,0,Math.PI*2);ctx.ellipse((cx-.04*k)*w,(cy+.012)*h,w*.065*k,h*.021*k,0,0,Math.PI*2);ctx.ellipse((cx+.045*k)*w,(cy+.012)*h,w*.07*k,h*.022*k,0,0,Math.PI*2);ctx.fill()}
  horizon([[0,.47],[.10,.35],[.18,.45],[.30,.25],[.44,.42],[.58,.29],[.72,.44],[.86,.30],[1,.45]],'#b1cbd0');
  horizon([[0,.59],[.12,.40],[.25,.53],[.38,.34],[.49,.51],[.62,.45],[.72,.34],[.87,.53],[1,.39]],'#8fb5ae');
  horizon([[0,.67],[.13,.50],[.27,.62],[.40,.49],[.51,.64],[.68,.49],[.84,.60],[1,.48]],'#759e90');
  horizon([[0,.76],[.17,.63],[.29,.73],[.41,.59],[.54,.71],[.68,.62],[.82,.74],[1,.60]],'#81aa83');
  // A broad ledge with visible angled sides, overlooking the valley.
  r.flat([[-6,-.8,-3.2],[-4.8,0,-3.1],[2.65,0,-3.35],[5.2,0,-1.1],[5.8,-.8,2.2],[5.2,-.8,4.1],[-6,-.8,4.1]],'#728b66');
  r.flat([[-5.2,0,-2.2],[-4.3,0,-3.2],[2.65,0,-3.35],[5.2,0,-1.1],[4.85,0,3.8],[-5.6,0,3.65]],'#a5c58a');
  if(summit||viewpoint){
    r.flat([[-3.9,.01,-1.6],[2.9,.01,-2.6],[4.0,.01,-.6],[3.5,.01,2.5],[-3.8,.01,2.95]],'#d7c9a7');
    // Summit/viewing platform has a low wooden guardrail along the valley.
    for(let x=-3.5;x<=3.8;x+=1.25)r.box(x,0,-2.35,.15,.89,.17,'#92795e');
    r.box(-3.6,.64,-2.35,7.3,.14,.15,'#bba186');
    r.box(-3.6,.28,-2.35,7.3,.11,.13,'#a28b70');
    if(summit){r.box(3.15,0,-1.58,.14,1.75,.15,'#8b795c');r.box(2.58,1.28,-1.60,1.18,.43,.13,'#cda86d');}
  }else{
    // The bend in a mountain path follows the natural grassy slope.
    r.flat([[-5.15,.014,3.5],[-2.9,.014,3.7],[-.9,.014,2.0],[1.65,.014,1.7],[3.65,.014,-.05],[4.72,.014,-1.2],[3.5,.014,-2.3],[2,.014,-1.02],[.2,.014,.05],[-2.4,.014,.5],[-4.0,.014,2.1]],'#dac49a');
    for(let z of [-1.15,-.75,-.35]){let x=2.5+(z+1.15)*.65;r.box(x,.02,z,1.35,.09,.27,'#b6a785');}
  }
  function rock(x,z,k){r.poly([[x-.34*k,0,z-.16*k],[x+.30*k,0,z-.22*k],[x+.17*k,.38*k,z-.03*k]],'#829287');r.poly([[x-.34*k,0,z-.16*k],[x+.17*k,.38*k,z-.03*k],[x-.15*k,0,z+.27*k]],'#9bab96');r.poly([[x+.17*k,.38*k,z-.03*k],[x+.30*k,0,z-.22*k],[x+.31*k,0,z+.26*k],[x-.15*k,0,z+.27*k]],'#71877c');}
  for(const [x,z,k] of [[-4.6,.3,1.2],[-3.8,-1.6,.9],[3.7,2.3,1.35],[4.1,.4,.8],[-3.4,2.9,.7]])rock(x,z,k);
  function pine(x,z,k){r.box(x-.065*k,0,z-.065*k,.13*k,1.4*k,.13*k,'#8d7555');for(let i=0;i<3;i++){let y=.5*k+i*.42*k,q=(.56-i*.10)*k,t=[x,y+.85*k,z];r.poly([[x-q,y,z-q],[x+q,y,z-q],t],'#527f66');r.poly([[x+q,y,z-q],[x+q,y,z+q],t],'#638e6c');r.poly([[x+q,y,z+q],[x-q,y,z+q],t],'#77a278');r.poly([[x-q,y,z+q],[x-q,y,z-q],t],'#5c896d')}}
  for(const [x,z,k] of (summit||viewpoint?[[-4.6,-.7,.85],[4.45,1.5,.8]]:[[-4.4,-1.6,1.12],[-4.8,1.8,.8],[4.6,.8,.85],[3.55,-2.1,.7]]))pine(x,z,k);
 }
 function person(x,z,shirt,hair,skin,sign){r.box(x-.23,0,z-.14,.2,.67,.29,'#475c65');r.box(x+.05,0,z-.14,.2,.67,.29,'#475c65');r.box(x-.3,.67,z-.2,.61,.76,.42,shirt);r.box(x-.47,.65,z-.145,.16,.65,.22,shirt);r.box(x+.32,.65,z-.145,.16,.65,.22,shirt);r.box(x-.22,1.43,z-.21,.46,.54,.44,skin);r.box(x-.27,1.87,z-.25,.55,.19,.52,hair);r.box(x-.26,1.64,z-.25,.11,.29,.51,hair);r.box(x-.11,1.66,z+.24,.055,.05,.025,'#35434d');r.box(x+.1,1.66,z+.24,.055,.05,.025,'#35434d');}
 let speaker=currentSpeaker();
 const cast=[...new Set(s.lines.map(line=>line[3]))].filter(role=>active.role[role]!=='旁白').sort((a,b)=>a-b);
 const shirts=['#cf865e','#5b8e9a','#667e72','#a589ac'],hairs=['#624737','#493e36','#53433b','#493e36'],skins=['#f2c69c','#e8b58f','#e9b88f','#eec49c'];
 const spread=cast.length===2?3.44:cast.length===3?2.56:2.12;
 cast.forEach((role,i)=>{
   let x=(i-(cast.length-1)/2)*spread,z=cast.length>2&&i%2===1?.55:1.25;
   person(x,z,shirts[role%4],hairs[role%4],skins[role%4],speaker===role);
 });
 r.flush();
 if(s.id==='mountain'&&active.id==='ep52')r.label('山顶', [3.15,1.55,-1.48],'#624f39',13);if(s.id==='school')r.label('你好！', [0,2.15,-2.82],'#f7f0d6',22);
}
window.addEventListener('resize',()=>{drawScene()});
if(window.ResizeObserver)new ResizeObserver(()=>{if(active&&!$('lesson').hidden)drawScene()}).observe(sceneCan);
/* Voice configuration: neural female/male voices, role assignment, rate and fallback. */
function initVoiceUI(){
 const speech=window.TownSpeech,list=$('roleGenderList');if(!speech||!list)return;
 const paint=()=>{
  const o=speech.getOptions();
  [['voiceSource','source'],['voiceMode','mode'],['voiceRate','rate']].forEach(([id,key])=>{
   $(id).querySelectorAll('button[data-v]').forEach(b=>b.classList.toggle('active',String(b.dataset.v)===String(o[key])));
  });
  const rg=speech.getRoleGender();
  list.replaceChildren(...Object.keys(rg).map(r=>{
   const b=document.createElement('button');b.type='button';b.dataset.role=r;
   b.className='role-chip '+(rg[r]==='m'?'male':'female');
   b.textContent=(rg[r]==='m'?'♂ ':'♀ ')+r;return b;
  }));
 };
 const seg=(id,key,cast)=>{$(id).onclick=e=>{
  const b=e.target.closest('button[data-v]');if(!b)return;
  speech.setOptions({[key]:cast?cast(b.dataset.v):b.dataset.v});paint();stopSpeech();
 }};
 seg('voiceSource','source');seg('voiceMode','mode');seg('voiceRate','rate',Number);
 list.onclick=e=>{const b=e.target.closest('button[data-role]');if(!b)return;
  const r=b.dataset.role,cur=speech.getRoleGender()[r]||'f';
  speech.setRoleGender(r,cur==='f'?'m':'f');paint();stopSpeech();
 };
 const sample='那我们坐一会儿吧。';
 $('voiceTestF').onclick=()=>readMandarin(sample,null,{gender:'f'});
 $('voiceTestM').onclick=()=>readMandarin(sample,null,{gender:'m'});
 $('voiceTestDe').onclick=()=>readMandarin('我累得走不动了。',null,{gender:'f'});
 initVoiceUI.paint=paint;paint();
}
initVoiceUI();

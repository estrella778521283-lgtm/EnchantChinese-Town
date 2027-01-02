
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),read=()=>{try{return JSON.parse(localStorage.getItem('ec.laos.1'))||{}}catch{return {}}},db=Object.assign({done:{},custom:{},seq:{},life:{},lang:0,py:true},read()),save=()=>{try{localStorage.setItem('ec.laos.1',JSON.stringify(db))}catch{note('本次修改仅在当前页面有效')}};
let nt;function note(s){$('notice').textContent=s;clearTimeout(nt);nt=setTimeout(()=>$('notice').textContent='',2400)}
Object.assign(lex,{'孟赛':['ເມືອງໄຊ','เมืองไซ','Muang Xay','Muang Xay'],'磨丁':['ບໍ່ເຕັນ','บ่อเต็น','Boten','Boten']});const courses=['导游中文','酒店中文','商务中文','物流中文','铁路中文','科技中文','矿业中文','农业中文','汽修中文','机电一体化','IT中文'],courseLo=['ຜູ້ນຳທ່ຽວ','ໂຮງແຮມ','ທຸລະກິດ','ໂລຈິສຕິກ','ລົດໄຟ','ເຕັກໂນໂລຊີ','ບໍ່ແຮ່','ກະສິກຳ','ສ້ອມລົດ','ກົນຈັກໄຟຟ້າ','ໄອທີ'],depts=['生活中文','职业中文','企业与工厂','教师中心','3D 小镇'],depLo=['ຊີວິດປະຈຳວັນ','ອາຊີບ','ບໍລິສັດ ແລະ ໂຮງງານ','ຄູສອນ','ເມືອງ 3D'],steps=['场景导入','生词学习','句型替换','课文对话','岗位实训','综合测评'],stepLo=['ເບິ່ງພາບ','ຄຳສັບ','ປ່ຽນຄຳ','ບົດສົນທະນາ','ຝຶກວຽກ','ທົດສອບ'],groups=['接机服务','传统服饰','城市导览','宗教文化','本地美食'],nodes=['接机','服饰','指路','参观','点餐'],tasks=['买电话卡','介绍筒裙','去凯旋广场拍照','介绍塔銮','在车站旁点米干','询问目的地','确认张数','确认时间','计算总价','确认新的目的地','核对证件','安检','指路','找到检票口','去站台','核对车厢','找座位','核对座位','放行李','水洒了，旅客需要什么？','点餐','找行李','听广播','要下车吗？','提醒旅客','找出口','约定见面地点'],taskLo=['ຊື້ຊິມໂທລະສັບ','ແນະນຳສິ້ນລາວ','ໄປຖ່າຍຮູບຢູ່ລານປະຕູໄຊ','ແນະນຳທາດຫຼວງ','ສັ່ງເຂົ້າຊອຍໃກ້ສະຖານີ','ຖາມປາຍທາງ','ຢືນຢັນຈຳນວນປີ້','ຢືນຢັນເວລາ','ຄິດເງິນລວມ','ຢືນຢັນປາຍທາງໃໝ່','ກວດເອກະສານ','ກວດຄວາມປອດໄພ','ບອກທາງ','ຊອກຫາປະຕູກວດປີ້','ໄປຊານຊາລາ','ກວດເລກຕູ້ລົດໄຟ','ຊອກບ່ອນນັ່ງ','ກວດເລກບ່ອນນັ່ງ','ວາງກະເປົາ','ນ້ຳເຮ່ຍ ຜູ້ໂດຍສານຕ້ອງການຫຍັງ?','ສັ່ງອາຫານ','ຊອກກະເປົາ','ຟັງປະກາດ','ຈະລົງລົດບໍ?','ເຕືອນຜູ້ໂດຍສານ','ຊອກທາງອອກ','ນັດບ່ອນພົບກັນ']
const voc=['','预订 房间 房卡 护照','样品 报价 订单 确认','货物 运单 重量 集装箱','','电脑 网络 密码 手机','矿区 矿石 安全帽 设备','种子 水稻 收获 重量','办公室 同事 会议室','工厂 车间 设备 安全帽'],major=['运输 · 站车客运','运输 · 货运','运输 · 行车组织','机车 · 司机','车辆 · 检修','工程 · 线路','供电 · 设施','信号 · 通信'],majorV=['售票员 检票员 客运员 乘务员','货运员 运单 货物 集装箱','调度员 车次 股道 到达','机车司机 机车 驾驶室 交接班','车辆检修 车轮 转向架 制动装置','线路维护 钢轨 桥梁 隧道','供电 接触网 变电所 电压','信号 信号机 道岔 通信']
let state='catalog',category=0,n=0,step=0,slot=0,role=0,quiz=null,journey=null,place='',li=0,topic=0,edit=-1,miniQ=null
const cur=()=>lessons[n],lo=s=>db.lang===0&&s?'<small>'+esc(s)+'</small>':'',btn=(s,a,c='',l='')=>'<button class="'+c+'" onclick="'+a+'">'+s+lo(l)+'</button>',nav=(s,a,b,l)=>btn(s,a,b?'on':'plain',l),pad=x=>String(x).padStart(2,'0'),py=z=>pinyinPro.pinyin(z.replace(/05([AF])/g,'零五 $1').replace(/06C/g,'零六 C')).replaceAll('bèi bāo','bēi bāo').replaceAll('mù de dì','mù dì dì').replaceAll('nǎ ér','nǎr').replaceAll('zhè ér','zhèr').replaceAll('duō shǎo','duō shao').replaceAll(' ，','，').replaceAll(' ？','？').replaceAll(' 。','。'),phon=(z,p)=>db.py?'<span class="py">'+esc(p||py(z))+'</span>':'',term=(w,lang=db.lang)=>lex[w]?.[lang]||'',tr=(z,l)=>db.lang<4&&l?'<span class="lo">'+esc(l)+'</span>':'',tri=(z,l,p)=>phon(z,p)+'<b>'+esc(z)+'</b>'+tr(z,l),job=i=>lessons[i].staff|| (i<4?'导游':i===4?'老板':i<10?'售票员':i===10||i===13?'检票员':i===11?'安检员':i===26?'朋友':i<15||i===25?'客运员':'乘务员'),roles=()=>[job(n),cur().guest||(n<5?'游客':'旅客'),'双人对练'],plan=()=>db.seq[cur().id]||defaultStages
function stop(){window.speechSynthesis?.cancel()}
function say(...texts){stop();if(!window.speechSynthesis){note('请使用支持中文朗读的浏览器');return}for(let z of texts){let u=new SpeechSynthesisUtterance(z.replaceAll('05','零五').replaceAll('06','零六'));u.lang='zh-CN';u.rate=.8;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))note('请在系统中启用普通话语音')};speechSynthesis.speak(u)}}
installIndustries();
const groupOf=i=>lessons[i].category??(i<5?0:4);
const members=c=>lessons.map((l,i)=>i).filter(i=>groupOf(i)===c);
const nextInGroup=()=>{let ids=members(category);return ids[ids.indexOf(n)+1]};
const score=c=>members(c).filter(i=>db.done[lessons[i].id]).length+' / '+members(c).length;
function phrase(z,body,cls='line'){
 return '<button type="button" class="'+cls+' speak-text" data-say="'+esc(z)+'" onclick="say(this.dataset.say)">'+body+'</button>'
}
const tile=(w,l=term(w),p)=>phrase(w,tri(w,l,p)),options=(list,idx)=>list.map((z,i)=>'<option value="'+i+'" '+(i===idx?'selected':'')+'>'+esc(z)+'</option>').join('')
function coursePicker(){
 const ids=members(category);
 if(!ids.length)return '';
 const entries=ids.map(i=>'<button class="plain" onclick="openL('+i+')">'+pad(+lessons[i].id.slice(1))+'　'+esc(lessons[i].title)+'</button>').join('');
 return '<details class="drop subject" id="industry"><summary>'+courses[category]+'<span class="chev" aria-hidden="true"></span></summary><div class="pop">'+btn('全部 · '+courses[category],'cat(category)','plain')+entries+'</div></details>'
}
function header(){
 const active={enterprise:2,teacher:3}[state]??1
 const button=(label,id,items,style='')=>'<details class="drop '+style+'" id="'+id+'"><summary>'+label+'<span class="chev" aria-hidden="true"></span></summary><div class="pop">'+items+'</div></details>'
 const home='<button class="logo" onclick="modulePage(4)" title="回到 3D 小镇" aria-label="中文小镇首页"><b>中</b><span>EnchantChinese<small>中文小镇</small></span></button>'
 const mods=button('<span class="burger" aria-hidden="true">☰</span> 职业目录','modules',
 nav('全部职业中文','hub()',state==='hub')+courses.map((z,i)=>nav(z,'cat('+i+')',active===1&&state!=='hub'&&category===i,courseLo[i])).join('')+nav('办公室与工厂','modulePage(2)',active===2),'primary')
 const trans=button('翻译','translation',['老挝语 · ລາວ','泰语 · ไทย','法语 · Français','英语 · English','仅中文'].map((z,i)=>nav(z,'db.lang='+i+';save();render()',db.lang===i)).join(''))
 const homeAction=state==='hub'?btn('返回小镇','modulePage(4)','mini'):btn('职业中文','hub()','on mini')
 return '<header>'+home+'<div class="controls">'+mods+btn('拼音','db.py=!db.py;save();render()',db.py?'soft mini':'mini') +trans+homeAction+btn('教师中心','modulePage(3)',active===3?'on mini':'soft mini')+'</div></header>'
}
function dismiss(except){document.querySelectorAll('details.drop[open]').forEach(d=>{if(d!==except)d.open=false})}
if(document.addEventListener){
 document.addEventListener('click',e=>dismiss(e.target.closest('details.drop')))
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('details.drop[open] summary')?.focus();dismiss()}})
 document.addEventListener('focusin',e=>dismiss(e.target.closest('details.drop')))
 window.addEventListener('blur',()=>dismiss())
}
function modulePage(i){
 stop();
 if(i===0||i===4){location.href='../index.html'+(i===0?'#catalog':'');return}
 if(i===1)return hub();
 state=i===3?'teacher':'enterprise';journey=null;edit=-1;topic=8;miniQ=null;render(true)
}
function cat(i){category=i;state='catalog';journey=null;miniQ=null;topic=i;render(true)}
function openL(i,st){n=i;category=groupOf(n);state='lesson';journey=null;slot=0;stage(st??plan()[0])}
function stage(i){turnIndex=0;state='lesson';step=i;quiz=null;render(true)}
function progress(a,b){return lessons.slice(a,b).filter(x=>db.done[x.id]).length+' / '+(b-a)}
function card(i){let l=lessons[i];return '<button class="card" onclick="openL('+i+')"><img class="'+(/^[gr]scene/.test(l.img)?'anime':'')+'" alt="'+esc(l.title)+'" src="'+art[l.img]+'"><div><span class="tag">'+pad(+l.id.slice(1))+' · '+(i<5?groups[i]:job(i))+(db.done[l.id]?' ✓':'')+'</span>'+phon(l.title)+esc(l.title)+tr(l.title,labelFor(l))+'</div></button>'}
function catalog(){
 const ids=members(category),last=db['last'+category];
 if(!ids.length)return vocabPage();
 const resume=last&&ids.includes(last[0])?btn('继续 · '+lessons[last[0]].title+' / '+steps[last[1]],'openL('+last[0]+','+(db.seq[lessons[last[0]].id]?.includes(last[1])===false?'undefined':last[1])+')','soft mini','ຮຽນຕໍ່'):'';
 const rail=category===4?btn('查车站','showStations()','soft')+btn('专业词汇','pro(0)','soft')+btn('全程实训 →','beginJourney()','on'):'';
 return '<div class="spread"><h2>'+courses[category]+(category===4?' · 中老铁路':'')+' <small>'+score(category)+'</small></h2><div class="row">'+resume+rail+coursePicker()+'</div></div>'+
 '<div class="cards">'+ids.map(card).join('')+'</div>'+([1,2,3].includes(category)?vocabPage():'')
}



function line(pos,k=slot){let l=cur(),[z,t]=l.lines[pos],a=l.opts[k],b=l.extra[k];let replace=(s,x,y)=>s.replaceAll('@',x).replaceAll('#',y);let text=replace(z,a,b),markup=replace(z,'<mark>'+a+'</mark>','<mark>'+b+'</mark>');return {z:text,m:markup,l:db.lang===0?replace(t,term(a),term(b)):pos>1?[...new Set([z.includes('@')?term(a):'',z.includes('#')?term(b):''])].filter(Boolean).join(' · '):''}}
function bubble(p,k=slot){let x=line(p,k),r=p%2?0:1;return phrase(x.z,'<small>'+roles()[r]+(db.lang===0?' · '+term(roles()[r]):'')+'</small>'+phon(x.z)+'<b>'+x.m+'</b>'+tr(x.z,x.l),'line '+(role===r?'mine':''))}
function fill(k){slot=k;render();say(line(role===1?2:3).z)}
function switches(){return '<div class="row switch-options">'+cur().opts.map((w,i)=>btn(swatch(w)+tri(w,term(w)),'fill('+i+')',slot===i?'on':'')).join('')+'</div>'}
function ticket(){
 if(n<5)return n===4&&step<2?'<div class="hint">ເຂົ້າຊອຍ · Kao soi　₭ 20,000 / 碗'+lo('ລາຄາສົມມຸດ · ຕໍ່ຖ້ວຍ')+'</div>':'';
 return category===4?stationLink():'';
}
function panel(){if(step===0)return bubble(0)+bubble(1)+(n===0?btn('机场汇率表 ↗',"state=\'fx\';render(true)",'soft','ອັດຕາແລກປ່ຽນ'):n===9?'<div class="hint">先查询能否更改到站。下一课使用模拟新票。'+lo('ສອບຖາມກ່ອນວ່າປ່ຽນປາຍທາງໄດ້ບໍ. ບົດຕໍ່ໄປໃຊ້ປີ້ໃໝ່ສົມມຸດ')+'</div>':'')
if(step===1)return wordGrid(wordsFor(n))
if(step===2)return '<h3>换一换，说一说'+lo('ລອງປ່ຽນຄຳແລ້ວເວົ້າ')+'</h3>'+switches()+bubble(2)+bubble(3)
if(step===3)return dialogueView()
return training()}
function lesson(){let l=cur(),j=journey,three=[13,16,17].includes(n)&&[0,4].includes(step),head='<div class="spread"><div class="row">'+btn('‹ '+courses[category],'cat(category)','',courseLo[category])+lessonHeading(l)+'</div><div class="row">'+(j?'<b>'+ (j.i+1)+' / '+j.path.length+'</b>':'<select aria-label="学习角色" onchange="role=+this.value;quiz=null;render()">'+options(roles().map(w=>w+(db.lang===0?' · '+term(w):'')),role)+'</select>')+coursePicker()+'</div></div>';let tabs=j?'<div class="bar"><b>全程实训</b>'+lo('ຝຶກຕະຫຼອດເສັ້ນທາງ')+job(n)+'</div>':'<div class="bar stages">'+plan().map(i=>btn(steps[i],'stage('+i+')',step===i?'on':'',stepLo[i])).join('')+'</div>'
let right=panel();return head+tabs+'<div class="split '+(step&&!three?'compact':'')+'"><div class="panel photoBox">'+(three?'<iframe id="room" class="room" title="三维实训"></iframe>':scenePhoto(l))+'<div class="pad stack">'+goal()+ticket()+(step===0&&n===4?btn('去万象站买票 →','openL(5)','soft','ໄປຊື້ປີ້ຢູ່ສະຖານີວຽງຈັນ'):'')+(three?'<small>拖动视角，点击'+(n===13?'检票口':'座位')+'</small>'+lo('ລາກເພື່ອປ່ຽນມຸມ ແລ້ວກົດເລືອກ')+'<div id="pinMsg" role="status"></div>':'')+'</div></div><section class="panel stack">'+right+'</section></div>'}
function shuffle(a){let b=[...a];for(let i=b.length-1;i;i--){let t=Math.floor(Math.random()*(i+1));[b[i],b[t]]=[b[t],b[i]]}return b}
function beginJourney(){journey={i:0,path:[5,6,9,10,11,13,15,16,19,22,23,24,25,26],errors:[]};role=0;nextJ()}
function nextJ(){state='lesson';category=4;n=journey.path[journey.i];slot=0;stage(4)}
function initQuiz(){let test=step===5,k=journey?0:test?1+Math.floor(Math.random()*(cur().opts.length-1)):slot,staff=role===0,spatial=[13,16,17].includes(n)&&!test;quiz={k,i:0,wrong:[],first:true,ok:false,order:shuffle(cur().opts.map((_,i)=>i)),parts:test?['word','hear',staff?'reply':'request']:spatial?role===2?['request','pin','reply']:[staff?'pin':'request',staff?'reply':'pin']:role===2?['request','reply']:staff?['reply','check']:['request','hear']}}
function training(){if(!quiz)initQuiz();let q=quiz,k=q.k,type=q.parts[q.i],l=cur(),word=l.opts[k],head='<div class="spread"><h3>'+roles()[role]+lo(term(roles()[role],0))+'</h3><b>'+(q.i+1)+' / '+q.parts.length+'</b></div>',ask='',list='',model=line(2,k),reply=line(3,k)
if(q.ok)return head+'<div class="hint good">✓ '+(q.first?'正确':'已订正')+lo('ຖືກຕ້ອງ')+'</div>'+bubble(2,k)+bubble(3,k)+btn(q.i+1<q.parts.length?'下一题':journey?'下一站':'查看结果','advance()','on','ຕໍ່ໄປ')
if(['request','word'].includes(type)){ask=(type==='request'?'说出需求':'选出对应的词')+lo(type==='request'?'ບອກຄວາມຕ້ອງການ':'ເລືອກຄຳທີ່ກົງກັນ')+'<div class="hint large">'+(type==='word'?(db.lang===4?phrase(word,'点此听词'):term(word)||term(word,0)):tile(word))+'</div>'}
if(type==='reply'||type==='pin'){ask=(type==='pin'?'在图上点选':('回应'+roles()[1]))+lo(type==='pin'?'ກົດເລືອກໃນຮູບ':'ຕອບລູກຄ້າ')+bubble(2,k)}
if(type==='check'||type==='hear'){let x=type==='check'?model:reply;ask=phrase(x.z,'听一听，选关键词'+lo('ຟັງແລ້ວເລືອກຄຳສຳຄັນ'))+'<details><summary>看文字 '+(db.lang===0?'· ເບິ່ງຂໍ້ຄວາມ':'')+'</summary>'+tile(x.z,x.l)+'</details>'}
if(type!=='pin')list=q.order.map(i=>{let x=type==='reply'?line(3,i):type==='request'?line(2,i):{z:(type==='hear'&&l.lines[3][0].includes('#')&&!l.lines[3][0].includes('@')?l.extra:l.opts)[i]};return btn(tri(x.z,step===5?'':x.l||term(x.z)),'answer('+i+')','choice')}).join('')
return head+ask+list+'<div id="feed" role="status"></div>'}
function pin(t){let k=step===4&&quiz?quiz.k:0,expect=n===13?['2','1','3'][k]:cur().opts[k];if(step===4&&quiz&&!quiz.ok&&quiz.parts[quiz.i]==='pin')answer(t===expect?k:-1);else{$('pinMsg').textContent=t===expect?'✓ '+t:'↻ '+t;say(n===13?t+'号检票口':t)}}
function answer(i){let q=quiz;if(!q||q.ok)return;if(i!==q.k){if(q.first){q.wrong.push(q.i);if(journey&&!journey.errors.includes(n))journey.errors.push(n)}q.first=false;let msg='↻ 再试一次'+lo('ລອງອີກຄັ້ງ');$('feed').innerHTML=msg;if($('pinMsg'))$('pinMsg').innerHTML=msg;return}q.ok=true;render();say(line(q.parts[q.i]==='request'?2:3,q.k).z)}
function advance(){let q=quiz;if(!q?.ok)return;if(++q.i<q.parts.length){q.first=true;q.ok=false;q.order=shuffle(q.order);render();return}
if(journey){if(++journey.i<journey.path.length)return nextJ();state='result';render(true);return}
if(step===5){db.done[cur().id]=[q.parts.length-q.wrong.length,q.parts.length];save()}
state='result';render(true)}
function result(){let j=journey,a=j?j.path:quiz.parts,e=j?j.errors:quiz.wrong;return '<section class="panel stack"><h1>'+ (j?'全程实训':tri(cur().title,labelFor(cur())))+'</h1><h2>首次答对 '+(a.length-e.length)+' / '+a.length+lo('ຕອບຖືກຄັ້ງທຳອິດ')+'</h2>'+e.map(i=>j?btn(lessons[i].title,'openL('+i+',4)','choice',labelFor(lessons[i])):tile(line(quiz.parts[i]==='request'?2:3,quiz.k).z,line(quiz.parts[i]==='request'?2:3,quiz.k).l)).join('')+'<div class="row">'+btn('课程目录','cat(category)','soft','ລາຍການບົດຮຽນ')+btn('再练一次',j?'beginJourney()':'openL(n,step)','','ຝຶກອີກຄັ້ງ')+(!j&&nextInGroup()!==undefined?btn('下一课','openL(nextInGroup())','on','ບົດຕໍ່ໄປ'):'')+'</div></section>'}
function wordsFor(i){let l=lessons[i],c=db.custom[l.id]||[];return [...l.words.filter(w=>!c.some(x=>x[0]===w)).map(w=>[w,py(w),term(w,0)]),...c]}
function pro(i){state='pro';category=4;topic=i;miniQ=null;render(true)}
function vocabPage(){let proMode=state==='pro',ent=state==='enterprise',list=(proMode?majorV:voc)[topic].split(' '),name=proMode?major[topic]:ent?['办公室','工厂'][topic-8]:courses[topic];let q=miniQ
return (proMode?'<div class="spread"><h2>铁路中文 · 专业认读</h2>'+btn('‹ 铁路中文','cat(4)')+'</div><div class="row section">'+major.map((z,i)=>nav(z,'pro('+i+')',i===topic)).join('')+'</div><small>参照老挝铁道职业技术学院六个专业方向。教学分组仅用于语言认读。 <a target="_blank" rel="noopener" href="https://paper.people.com.cn/rmrbwap/html/2024-07/22/nw.D110000renmrb_20240722_1-17.htm">专业来源</a></small>':ent?'<div class="row">'+['办公室','工厂'].map((w,i)=>nav(w,'topic='+(8+i)+';miniQ=null;render()',topic===8+i)).join('')+'</div>':'')+'<section class="panel stack"><h2>'+name+' · 入门词卡'+lo('ຄຳສັບພື້ນຖານ')+'</h2>'+(q?'<div class="hint large">'+term(list[q.k],0)+'</div>'+q.order.map(i=>btn(phon(list[i])+list[i],'miniAnswer('+i+')','choice')).join('')+'<div id="miniFeed" role="status"></div>'+btn('回到词卡','miniQ=null;render()'):(wordGrid(list.map(z=>[z,py(z),term(z,0)]))+btn('看老挝语，选中文','miniQ={k:Math.floor(Math.random()*'+list.length+'),order:shuffle(['+list.map((_,i)=>i)+'])};render()','on','ເບິ່ງພາສາລາວ ເລືອກພາສາຈີນ')))+(!proMode&&topic===1?btn('酒店 · 生活对话','location.href=\'../index.html#15-01\'','soft'):'')+'</section>'}
function miniAnswer(i){$('miniFeed').innerHTML=i===miniQ.k?'✓ 正确 '+lo('ຖືກຕ້ອງ')+btn('再来一次','miniQ.k=(miniQ.k+1)%miniQ.order.length;miniQ.order=shuffle(miniQ.order);render()','soft','ອີກຄັ້ງ'):'↻ 再试一次'+lo('ລອງອີກຄັ້ງ')}
function teacher(){let c=db.custom[cur().id]||[],p=plan();return '<div class="spread"><h2>教师中心 · 备课</h2><select class="clip" onchange="n=+this.value;edit=-1;render()">'+options(lessons.map(l=>l.id+'　'+l.title),n)+'</select>'+btn('预览本课','openL(n)','on')+'</div><section class="panel stack"><h3>本课词卡</h3><div class="form"><label>中文<input id="zh" maxlength="24" oninput="autoWord()" placeholder="输入生词"></label><label>拼音<input id="py" maxlength="130"></label><label>词性或类型<input id="pos" maxlength="16" placeholder="如 名词"></label><label>老挝语<input id="la" maxlength="150"></label>'+btn('保存词卡','addWord()','on')+'</div><small id="autoInfo">离线匹配词库，未收录的词请手动补译。词卡只保存在当前浏览器。</small><div class="row">'+wordsFor(n).map(([z,p,l],i)=>btn(esc(z),'editWord('+i+')',c.some(a=>a[0]===z)?'soft':'',l)).join('')+'</div>'+(edit>=0?btn('撤销这项自定义','removeWord()'):'')+'</section><section class="panel stack"><div class="spread"><h3>课堂环节</h3>'+btn('恢复默认','delete db.seq[cur().id];save();render()')+'</div>'+[...p,...steps.map((_,i)=>i).filter(i=>!p.includes(i))].map((i,k)=>'<div class="spread"><label class="row"><input type="checkbox" style="width:auto" '+(p.includes(i)?'checked':'')+' onchange="toggleStep('+i+')">'+steps[i]+'</label><div class="row">'+(p.includes(i)?(k?btn('↑','moveStep('+k+',-1)'):'')+(k<p.length-1?btn('↓','moveStep('+k+',1)'):''):'')+'</div></div>').join('')+'</section>'}
function toggleStep(i){let p=plan();if(p.length===1&&p.includes(i)){note('请保留一个环节');render();return}db.seq[cur().id]=p.includes(i)?p.filter(t=>t!==i):[...p,i];save();render()}
function moveStep(k,d){let p=plan().slice();[p[k],p[k+d]]=[p[k+d],p[k]];db.seq[cur().id]=p;save();render()}
function autoWord(){let z=$('zh').value.trim(),x=Object.values(db.custom).flat().find(a=>a[0]===z);$('pos').value=x?.[3]||wordTypes[z]||'';$('py').value=x?.[1]||py(z);$('la').value=x?.[2]||term(z,0);$('autoInfo').textContent=$('la').value?'已匹配，可手动校订':'未收录，请补充老挝语'}
function editWord(i){let [z,p,l,kind]=wordsFor(n)[i];edit=(db.custom[cur().id]||[]).findIndex(a=>a[0]===z);render();$('zh').value=z;$('pos').value=kind||wordTypes[z]||'';$('py').value=p;$('la').value=l;$('zh').focus()}
function addWord(){let a=['zh','py','la','pos'].map(id=>$(id).value.trim());if(a.includes(''))return note('请补全中文、拼音、老挝语和词性');let c=db.custom[cur().id]??=[];db.custom[cur().id]=[...c.filter((x,i)=>i!==edit&&x[0]!==a[0]),a];edit=-1;save();render();note('已保存')}
function removeWord(){db.custom[cur().id].splice(edit,1);edit=-1;save();render()}
function hub(){state='hub';journey=null;edit=-1;miniQ=null;render(true)}
function homePage(){
 const blocks=[[4,'购票、检票与乘车'],[0,'接机、导览与送团'],[1,'预订、入住与退房'],[2,'商品、报价与订单'],[3,'入库、拣选与配送'],[8,'接车、检查与交车'],[9,'车间、测量与交接'],[10,'电脑、网络与办公']];
 const card=([c,desc])=>'<button class="path" onclick="cat('+c+')"><img src="'+art[lessons[members(c)[0]].img]+'" alt=""><span class="path-info"><strong>'+courses[c]+'</strong><span>'+desc+'</span><span class="score">'+score(c)+' 课完成</span></span></button>';
 return '<section class="hub"><div class="spread"><h1>职业中文</h1></div><div class="routes">'+blocks.map(card).join('')+'</div>'+
 '<h2>行业词汇</h2><div class="industries">'+[5,6,7].map(i=>btn(courses[i],'cat('+i+')','',courseLo[i])).join('')+btn('办公室','modulePage(2)')+btn('工厂','enterpriseTopic(9)')+'</div>'+
 '<h2>铁路实训</h2><div class="row">'+btn('全程实训','beginJourney()','on')+btn('检票口','openL(13,4)')+btn('找座位','openL(16,4)')+btn('铁路专业词汇','pro(0)')+'</div></section>'
}
function enterpriseTopic(i){state='enterprise';topic=i;miniQ=null;journey=null;render(true)}





function render(reset=false){stop();let page=({catalog,lesson,teacher,result,pro:vocabPage,enterprise:vocabPage,hub:homePage,fx:()=>btn('‹ 接机','openL(0)')+'<iframe id="board" title="汇率表"></iframe>'})[state]()
$('app').innerHTML=header()+'<main>'+page+'</main>';if($('room'))$('room').srcdoc=stationFrame.replace('ROOM',n===13?'0':'1');if($('board'))$('board').srcdoc=board
if(reset)window.scrollTo(0,0);if(state==='lesson'&&!journey){db['last'+category]=[n,step];save()}
let hash=state==='lesson'&&!journey?cur().id+'-'+step:state==='catalog'?'C'+category:state==='teacher'?'teacher':state==='enterprise'?'E'+topic:state==='pro'?'P'+topic:'';try{history.replaceState(null,'',location.pathname+(hash?'#'+hash:''))}catch{}}
function boot(){let key=location.hash.slice(1),m=key.match(/^([GRHBLAMI]\d+)-(\d)$/);if(m){let i=lessons.findIndex(l=>l.id===m[1]);if(i>=0&&+m[2]<=5)return openL(i,+m[2])}if(/^C(?:10|[0-9])$/.test(key))return cat(+key.slice(1));if(key==='teacher')return modulePage(3);if(/^E[89]$/.test(key))return enterpriseTopic(+key[1]);if(/^P[0-7]$/.test(key))return pro(+key[1]);hub()}
boot()
window.addEventListener?.('hashchange',()=>{ $('stations').close?.();boot() })

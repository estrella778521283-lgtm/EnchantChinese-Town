// IDs are stable for deep links and saved progress. The display order is independent.
const defaultStages = [0,1,3,2,4,5];
const titleText = {
 G1:['ຍິນດີຕ້ອນຮັບສູ່ລາວ','ยินดีต้อนรับสู่ลาว','Bienvenue au Laos !','Welcome to Laos!'],
 G2:['ນີ້ແມ່ນຫຍັງ? ແມ່ນສິ້ນ','นี่คืออะไร เป็นผ้าซิ่น','Qu’est-ce que c’est ? C’est un sinh.','What’s this? It’s a sinh skirt.'],
 G3:['ຖ່າຍຮູບຢູ່ລານປະຕູໄຊ','ถ่ายรูปที่ลานประตูชัย','Prendre des photos sur la place Patuxai','Taking photos at Patuxai Square'],
 G4:['ຢ້ຽມຊົມພະທາດຫຼວງ','เยี่ยมชมพระธาตุหลวง','Visiter le Pha That Luang','Visiting Pha That Luang'],
 G5:['ຂໍເຂົ້າຊອຍໜຶ່ງຖ້ວຍຢູ່ຂ້າງສະຖານີ','ขอข้าวซอยหนึ่งชามข้างสถานี','Un bol de khao soi près de la gare','A bowl of khao soi by the station'],
 R1:['ຂ້ອຍຢາກໄປວັງວຽງ','ฉันอยากไปวังเวียง','Je voudrais aller à Vang Vieng.','I’d like to go to Vang Vieng.'],
 R2:['ຂ້ອຍຂໍປີ້ລົດໄຟໜຶ່ງໃບ','ขอตั๋วรถไฟหนึ่งใบ','Je voudrais un billet de train.','One train ticket, please.'],
 R3:['ລົດໄຟອອກຈັກໂມງ?','รถไฟออกกี่โมง','À quelle heure part le train ?','What time does the train leave?'],
 R4:['ປີ້ລົດໄຟລາຄາເທົ່າໃດ?','ตั๋วรถไฟราคาเท่าไร','Combien coûte le billet ?','How much is a ticket?'],
 R5:['ຂ້ອຍຢາກປ່ຽນແຜນການເດີນທາງ','ฉันอยากเปลี่ยนแผนการเดินทาง','Je voudrais modifier mon trajet.','I’d like to change my travel plans.'],
 R6:['ກະລຸນາສະແດງໜັງສືຜ່ານແດນ','กรุณาแสดงหนังสือเดินทาง','Votre passeport, s’il vous plaît.','Please show your passport.'],
 R7:['ກະລຸນາວາງກະເປົາໄວ້ບ່ອນນີ້','กรุณาวางสัมภาระไว้ที่นี่','Déposez vos bagages ici, s’il vous plaît.','Please put your luggage here.'],
 R8:['ຫ້ອງລໍຖ້າຢູ່ໃສ?','ห้องพักคอยอยู่ที่ไหน','Où est la salle d’attente ?','Where is the waiting room?'],
 R9:['ກວດປີ້ຢູ່ປະຕູເບີໃດ?','ตรวจตั๋วที่ประตูหมายเลขอะไร','À quelle porte contrôle-t-on les billets ?','Which ticket gate is it?'],
 R10:['ກະລຸນາໄປທາງນີ້','กรุณาไปทางนี้','Par ici, s’il vous plaît.','This way, please.'],
 R11:['ນີ້ແມ່ນຕູ້ລົດເບີໃດ?','นี่คือตู้โดยสารหมายเลขอะไร','Quel est le numéro de cette voiture ?','What coach number is this?'],
 R12:['ບ່ອນນັ່ງຂອງຂ້ອຍຢູ່ໃສ?','ที่นั่งของฉันอยู่ที่ไหน','Où est ma place ?','Where is my seat?'],
 R13:['ຂໍໂທດ ຂ້ອຍນັ່ງຜິດບ່ອນ','ขอโทษ ฉันนั่งผิดที่','Pardon, je me suis trompé de place.','Sorry, I’m in the wrong seat.'],
 R14:['ວາງກະເປົາໄວ້ໃສ?','วางสัมภาระไว้ที่ไหน','Où mettre les bagages ?','Where do I put my luggage?'],
 R15:['ສະບາຍດີ ຂ້ອຍຕ້ອງການຄວາມຊ່ວຍເຫຼືອ','สวัสดี ฉันต้องการความช่วยเหลือ','Bonjour, j’ai besoin d’aide.','Hello, I need help.'],
 R16:['ຂ້ອຍຂໍເຂົ້າຜັດໜຶ່ງຈານ','ขอข้าวผัดหนึ่งจาน','Un riz sauté, s’il vous plaît.','One fried rice, please.'],
 R17:['ກະເປົາຂອງຂ້ອຍຫາຍແລ້ວ','สัมภาระของฉันหาย','Mes bagages ont disparu.','My luggage is missing.'],
 R18:['ສະຖານີຕໍ່ໄປແມ່ນວັງວຽງ','สถานีต่อไปคือวังเวียง','Prochain arrêt, Vang Vieng.','The next stop is Vang Vieng.'],
 R19:['ພວກເຮົາຮອດແລ້ວບໍ?','เราถึงแล้วหรือยัง','On est arrivés ?','Are we there yet?'],
 R20:['ກະລຸນາເອົາເຄື່ອງຂອງຕິດຕົວໄປໃຫ້ຄົບ','กรุณานำของติดตัวไปให้ครบ','N’oubliez pas vos effets personnels.','Please take all your belongings.'],
 R21:['ທາງອອກສະຖານີຢູ່ໃສ?','ทางออกสถานีอยู่ที่ไหน','Où est la sortie de la gare ?','Where is the station exit?'],
 R22:['ຂ້ອຍຄວນລໍຖ້າເຈົ້າຢູ່ໃສ?','ให้ฉันรอคุณที่ไหน','Où dois-je t’attendre ?','Where should I wait for you?']
};
const posGroups = {
 '地名':'老挝 万象 凯旋广场 凯旋门 塔銮 万荣 琅勃拉邦 孟赛 磨丁',
 '名词':'黄色 白色 时钟 指示牌 车窗 机场 鸡蛋花 电话卡 水 车票 筒裙 颜色 蓝色 红色 绿色 佛塔 佛教 寺庙 米干 基普 火车 目的地 护照 证件 安检口 行李 行李箱 背包 候车室 服务台 洗手间 车次 检票口 屏幕 站台 车厢 车门 座位 过道 座位号 行李架 帮助 纸巾 毯子 炒饭 面条 三明治 广播 本站 手机 出站口 门口 出租车 朋友 房间 房卡 样品 报价 订单 货物 运单 重量 集装箱 电脑 网络 密码 矿区 矿石 安全帽 设备 种子 水稻 办公室 同事 会议室 工厂 车间 售票员 检票员 客运员 乘务员 货运员 调度员 股道 机车司机 机车 驾驶室 车轮 转向架 制动装置 钢轨 桥梁 隧道 接触网 变电所 电压 信号 信号机 道岔 通信',
 '动词':'供电 喜欢 拍照 参观 可以 去 出发 改签 查询 出示 核对 放 需要 找 等 预订 确认 收获 到达 交接班 上车 下车 到站',
 '方位词':'左边 右边 前面 上面',
 '时间词':'上午 下午 九点 两点 五点',
 '副词':'一共 原来',
 '代词':'这边',
 '量词':'排',
 '数量短语':'一碗 两碗 三碗 几张 一张 两张 三张 几点 几号 一号 二号 三号 一份',
 '疑问短语':'多少钱',
 '名词短语':'黄色行李箱 白色行李箱 三号车厢 一号车厢 二号车厢 蓝色行李箱 红色行李箱 蓝色背包 下一站 随身物品 出租车旁边 车辆检修 线路维护',
 '动词短语':'买票 改到 直走 左转 右转 靠窗 坐错 不见了 听清楚 再说一遍 还没到',
 '问候语':'你好','礼貌用语':'不好意思','座位编号':'05A 06C 05F'
};
const wordTypes=Object.fromEntries(Object.entries(posGroups).flatMap(([p,s])=>s.split(' ').map(w=>[w,p])));
const labelFor=l=>titleText[l.id]?.[db.lang]||'';
function lessonHeading(l){
 const number=pad(+l.id.slice(1));
 return '<h2 class="course-heading"><span class="course-number">'+number+'</span><span>'+tri(l.title,labelFor(l))+'</span></h2>'
}
function wordTile(w,p,translation,customType){
 const kind=customType||wordTypes[w]||'';
 return '<button type="button" class="word-tile" data-say="'+esc(w)+'" onclick="focusWord(this)">'+phon(w,p)+'<span class="term-wrap">'+swatch(w)+'<b>'+esc(w)+'</b>'+(kind?'<span class="word-pos">'+esc(kind)+'</span>':'')+'</span>'+tr(w,translation)+'</button>'
}
function wordGrid(entries){
 return '<div class="word-grid">'+entries.map(([w,p,t,pos])=>wordTile(w,p,db.lang===0?t:term(w),pos)).join('')+'</div>'
}
function goal(){
 return '<div class="lesson-goal"><span>学习目标</span>'+tile(tasks[n],db.lang===0?taskLo[n]:'')+'</div>'
}

// Listed south to north. Passenger access is distinct from a train's stopping pattern.
// Station scope: https://m.fx361.com/news/2022/1215/13308820.html
// Kunming South–Mohan: https://cjournal.hep.com.cn/1003-1421/CN/10.16668/j.cnki.issn.1003-1421.20250609002
const railStops = {
 laos:[
 ['万象南','Wànxiàng Nán','ວຽງຈັນໃຕ້','货运','Vientiane South'],
 ['万象','Wànxiàng','ວຽງຈັນ','客运','Vientiane'],
 ['万象北','Wànxiàng Běi','ວຽງຈັນເໜືອ','会让','Vientiane North'],
 ['蓬宋','Péngsòng','ໂພນສູງ','会让','Phon Soung'],
 ['蓬洪','Pénghóng','ໂພນໂຮງ','客运','Phon Hong 丰洪'],
 ['万基','Wànjī','ວັງຄີ','会让','Vang Khi'],
 ['万荣','Wànróng','ວັງວຽງ','客运','Vang Vieng'],
 ['帕当','Pàdāng','ຜາຕັ້ງ','会让','Pha Tang'],
 ['嘎西','Gāxī','ກາສີ','客运','Kasi 卡西'],
 ['普昆','Pǔkūn','ພູຄູນ','会让','Phou Khoun'],
 ['香恩','Xiāng’ēn','ຊຽງເງິນ','会让','Xieng Ngeun'],
 ['琅勃拉邦','Lángbólābāng','ຫຼວງພະບາງ','客运','Luang Prabang'],
 ['慧汉','Huìhàn','ຫ້ວຍຫານ','会让','Houay Han'],
 ['孟阿','Mèng’ā','ເມືອງງາ','客运','Muang Nga'],
 ['纳科','Nàkē','ນາຄອກ','会让','Na Khok'],
 ['孟赛','Mèngsài','ເມືອງໄຊ','客运','Muang Xay Muang Xai 孟塞 Oudomxay'],
 ['纳通','Nàtōng','ນາທອງ','会让','Na Thong'],
 ['纳磨','Nàmó','ນາໝໍ້','客运','Namor Na Mo'],
 ['纳堆','Nàduī','ນາເຕີຍ','客运','Nateuy Na Teuy'],
 ['磨丁','Módīng','ບໍ່ເຕັນ','客运','Boten']
 ],
 china:[
 ['磨憨','Móhān'],['勐腊','Měnglà'],['橄榄坝','Gǎnlǎnbà'],['西双版纳','Xīshuāngbǎnnà'],
 ['野象谷','Yěxiànggǔ'],['普洱','Pǔ’ěr'],['宁洱','Níng’ěr'],['墨江','Mòjiāng'],
 ['元江','Yuánjiāng'],['化念','Huàniàn'],['峨山','Éshān'],['玉溪','Yùxī'],['昆明南','Kūnmíng Nán'],
 ['昆明','Kūnmíng','','部分列车始发 / 终到']
 ]
};
function stationLink(){
 return '<button class="station-link" onclick="showStations()"><span>中老铁路 · 查车站'+lo('ຄົ້ນຫາສະຖານີ')+'</span><span aria-hidden="true">›</span></button>'
}
function stationKey(s){return s.toLowerCase().replaceAll('ü','v').normalize('NFD').replace(/[\u0300-\u036f\s’'·-]/g,'')}
function matchingStops(mode,query){
 const key=stationKey(query);
 return (mode==='china'?railStops.china:railStops.laos).filter(([zh,p,la,type,alias])=>
  (mode!=='passenger'||type==='客运')&&[zh+'站',p+' zhan',la||'',alias||''].some(v=>stationKey(v).includes(key)))
}
function showStations(){
 const dialog=$('stations');
 dialog.innerHTML='<div class="spread"><h2 id="station-heading">中老铁路 · 车站</h2><button onclick="this.closest(&quot;dialog&quot;).close()" aria-label="关闭车站表">关闭</button></div>'+
 '<div class="station-tabs">'+['老挝客运','老挝全线','中国客运'].map((s,i)=>'<button type="button" data-mode="'+['passenger','all','china'][i]+'">'+s+'</button>').join('')+'</div>'+
 '<input type="search" id="station-query" aria-label="搜索站名" placeholder="中文、拼音或老挝文"><div id="rail-count" role="status"></div><div id="station-results"></div>'+
 '<small>标为会让或货运的车站不办理乘降。各车次停靠站不同，请以车票和车站公告为准。</small>';
 const buttons=dialog.querySelectorAll('[data-mode]'),input=$('station-query');
 let mode='passenger';
 function display(){
  buttons.forEach(b=>{b.classList.toggle('on',b.dataset.mode===mode);b.setAttribute('aria-pressed',b.dataset.mode===mode)});
  const rows=matchingStops(mode,input.value.trim());
  $('rail-count').textContent=(mode==='china'?'磨憨 → 昆明南 · 另列昆明站':mode==='all'?'万象南 → 磨丁 · 初期建成':'万象 → 磨丁')+'　'+rows.length+' 站';
  $('station-results').innerHTML=rows.map(([z,p,la,type='客运'])=>
   '<button class="rail-stop" data-say="'+z+'站" onclick="say(this.dataset.say)"><span>'+phon(z,p+' zhàn')+'<b>'+z+'站</b>'+(la&&db.lang!==4?'<span lang="lo">'+la+'</span>':'')+'</span><span class="stop-type '+(type==='客运'?'':'special')+'">'+type+'</span></button>'
  ).join('')||'<p>没找到这个站，请换个站名或切换线路。</p>';
  $('station-results').scrollTop=0;
 }
 buttons.forEach(b=>b.onclick=()=>{mode=b.dataset.mode;input.value='';display()});
 input.oninput=display;display();dialog.showModal();
}

// Coordinates are percentages of the uncropped artwork. Only point at visible objects.
const scenePoints = {
 G1:[['电话卡',48,48],['鸡蛋花',10,77],['机场',46,22]],
 G2:[['筒裙',61,56],['红色',69,65],['蓝色',18,53],['白色',86,23]],
 G3:[['凯旋门',53,31],['凯旋广场',51,84],['拍照',32,44]],
 G4:[['塔銮',53,28],['佛塔',45,51],['寺庙',69,62]],
 G5:[['米干',48,60],['一碗',60,85]],
 R1:[['车票',66,87],['买票',45,43]],
 R2:[['车票',63,83]],
 R3:[['火车',90,59],['屏幕',52,17]],
 R4:[['车票',66,86]],
 R5:[['车票',43,46],['时钟',64,12]],
 R6:[['护照',53,67],['车票',42,56]],
 R7:[['安检口',69,42],['背包',12,58],['行李箱',59,79]],
 R8:[['指示牌',33,17],['候车室',13,61],['左转',17,18]],
 R9:[['检票口',57,75],['屏幕',61,18],['车次',40,21]],
 R10:[['站台',31,85],['火车',79,22]],
 R11:[['车门',92,49],['车厢',62,27]],
 R12:[['座位',60,66],['过道',10,78],['靠窗',86,49]],
 R13:[['车票',55,61]],
 R14:[['行李架',38,24],['背包',73,14],['行李箱',56,17]],
 R15:[['纸巾',53,59],['水',45,82],['毯子',90,77]],
 R16:[['炒饭',46,81],['面条',61,69],['三明治',71,86]],
 R17:[['蓝色行李箱',56,16],['红色',72,16]],
 R18:[['广播',61,13]],
 R19:[['车窗',79,59]],
 R20:[['行李架',47,20],['随身物品',31,11]],
 R21:[['指示牌',33,17],['左转',16,18]],
 R22:[['出租车',55,77],['朋友',76,44],['门口',52,46]]
};
function swatch(w){
 const color=({'红色':'#d95348','蓝色':'#448bd6','绿色':'#39a66a','白色':'#fff','黄色':'#ffce38'})[w.slice(0,2)];
 return color?'<span class="swatch" aria-hidden="true" style="background:'+color+'"></span>':''
}
function scenePhoto(l){
 const img='<img class="photo" src="'+art[l.img]+'" alt="'+esc(l.title)+'">';
 if(step!==1)return img;
 return '<div class="scene-points">'+img+scenePoints[l.id].map(([w,x,y])=>
 '<button type="button" class="vocab-point" aria-label="'+w+'" aria-pressed="false" style="left:'+x+'%;top:'+y+'%" data-say="'+w+'" onclick="focusWord(this)"><span class="point-label '+(y<35?'below ':'')+(x<24?'east':x>76?'west':'')+'">'+w+'</span></button>'
 ).join('')+'</div>'
}
function focusWord(el){
 const word=el.dataset.say;
 document.querySelectorAll('.word-tile,.vocab-point').forEach(node=>{
  const selected=node.dataset.say===word;
  node.classList.toggle('selected',selected);
  if(node.classList.contains('vocab-point'))node.setAttribute('aria-pressed',selected)
 });
 say(word)
}

let turnIndex=0;
function turnTo(index){
 turnIndex=Math.min(cur().lines.length,Math.max(0,index));
 const target=$('dialogue-view');
 stop();
 target.innerHTML=turnContent();
 const current=target.querySelector('[aria-current="step"]');
 current?.focus({preventScroll:true})
}
function dialogueView(){return '<div id="dialogue-view">'+turnContent()+'</div>'}
function turnContent(){
 const total=cur().lines.length,full=turnIndex===total;
 const tabs=Array.from({length:total+1},(_,i)=>
  '<button type="button" '+(turnIndex===i?'class="on" aria-current="step" ':'')+'onclick="turnTo('+i+')" aria-label="'+(i===total?'完整对话':'第'+(i+1)+'句')+'">'+(i===total?'完整对话':i+1)+'</button>'
 ).join('');
 const body=full?cur().lines.map((_,i)=>bubble(i)).join(''):bubble(turnIndex);
 return '<div class="turn-tabs">'+tabs+'</div><div class="turn-body stack" aria-live="polite">'+body+'</div>'+
 '<div class="spread">'+(turnIndex?btn('‹ 上一句','turnTo('+(turnIndex-1)+')','','ກ່ອນໜ້າ'):'<span></span>')+
 (full?btn('从头看','turnTo(0)','soft','ເລີ່ມໃໝ່'):btn(turnIndex===total-1?'看完整对话 ›':'下一句 ›','turnTo('+(turnIndex+1)+')','on',turnIndex===total-1?'ບົດສົນທະນາ':'ຕໍ່ໄປ'))+'</div>'
}

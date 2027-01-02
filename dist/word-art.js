// Coordinates are fractions of the source illustration, before fitting and cropping.
const wordArt=(()=>{
 const anchors={
 zoo:{长颈鹿:[.494,.572,.266],树叶:[.494,.184,.24]},
 gym:{跑步机:[.293,.487,.348]},
 museum:{恐龙:[.455,.352,.45]},
 popcorn:{爆米花:[.474,.43,.165],桶:[.474,.43,.169],小桶:[.467,.442,.161]},
 cinema:{排:[.515,.587,.36]},tickets:{中间:[.498,.467,.192]},
 mart:{冰箱:[.535,.42,.34],饮料:[.534,.407,.115],排:[.534,.538,.115],水:[.534,.538,.105],瓶:[.534,.538,.1]},
 bakery:{面包:[.455,.72,.27]},pickup:{杯子:[.545,.454,.16]},
 bubble:{珍珠奶茶:[.23,.718,.19],中杯:[.327,.707,.17]},breakfast:{豆浆:[.22,.73,.153],烧麦:[.62,.67,.175],鸡蛋饼:[.544,.838,.29],粥:[.785,.817,.27],鸡蛋:[.18,.821,.145],包子:[.76,.605,.18],早饭:[.44,.8,.44]},
 restaurant:{鸳鸯锅:[.5,.676,.39],牛肉:[.119,.77,.21]},
 fruit:{红苹果:[.17,.765,.203],苹果:[.17,.765,.203],橙子:[.365,.752,.18],葡萄:[.23,.55,.17],西瓜:[.743,.669,.21]},
 scale:{红苹果:[.52,.45,.28],苹果:[.52,.45,.28],称:[.5,.68,.5]},payFruit:{小票:[.358,.543,.115]},
 clothing:{裙子:[.11,.539,.31],红色:[.11,.539,.28],试衣间:[.71,.428,.34]},
 beads:{小猫:[.461,.197,.23],豆子:[.489,.632,.32],黄色:[.35,.6,.14],盒子:[.436,.64,.52]},
 classroom:{教室:[.5,.49,.84]},office:{办公室:[.5,.5,.84],桌子:[.4,.81,.45]},
 library:{图书馆:[.52,.5,.84]},living:{沙发:[.167,.669,.32]},
 bedroom:{灯:[.074,.508,.11]},kitchen:{冰箱:[.142,.51,.24]},
 pharmacy:{药房:[.5,.5,.77]},room:{房间:[.5,.5,.9],窗户:[.344,.332,.36]},
 hotel:{前台:[.714,.627,.35],酒店:[.5,.5,.83]},elevator:{电梯:[.492,.45,.48]},
 street:{路口:[.549,.438,.235]},road:{车:[.474,.393,.2]},subway:{地铁站:[.516,.535,.61]},
 airport:{柜台:[.515,.61,.4]},security:{安检:[.498,.45,.34]},baggage:{行李箱:[.373,.554,.19],箱子:[.373,.554,.19]},
 arrivals:{出口:[.535,.512,.33]},pickupTaxi:{后备箱:[.91,.575,.19]},
 aircraft:{座位:[.53,.563,.46],过道:[.755,.57,.219],窗外:[.07,.301,.135]},
 river:{桥:[.417,.415,.51],河:[.51,.72,.415],河边:[.68,.56,.33]},trail:{路:[.522,.733,.4]},
 summit:{山顶:[.5,.337,.46]},railway:{火车站:[.525,.39,.65]},sea:{海:[.456,.513,.33],船:[.554,.403,.145],白色:[.55,.394,.13]},
 beach:{沙滩:[.5,.66,.46],伞:[.253,.334,.245],椅子:[.296,.42,.145]}
 };
 // Closely related pictures can also be reused away from their home scene.
 const sources={书包:'items/P011',背包:'items/P011',作业:'items/P004',电脑:'items/P017',词典:'items/P016',咖啡:'coffee',拿铁:'coffee',包子:'bun',书:'book',手机:'phone',行李箱:'suitcase',行李:'suitcase',护照:'passport',水:'water',瓶:'water',游泳:'goggles',跑:'shoe',跑步:'shoe'};
 // 新做的单物件道具（酒店场景一批），优先于原图裁剪
 const propPics={酒店:'props/hotel/jiudian',宾馆:'props/hotel/binguan',前台:'props/hotel/qiantai',
  房间:'props/hotel/fangmen',房卡:'props/hotel/fangka',钥匙:'props/hotel/yaoshi',
  身份证:'props/hotel/shenfenzheng',单人间:'props/hotel/danrenjian',双人间:'props/hotel/shuangrenjian',
  大床房:'props/hotel/dachuangfang',空调:'props/hotel/kongtiao',浴室:'props/hotel/yushi',
  毛巾:'props/hotel/maojin',拖鞋:'props/hotel/tuoxie',牙刷:'props/hotel/yashua',
  热水:'props/hotel/reshui',早餐:'props/hotel/zaocan',
  电梯:'props/hotel/dianti',地图:'props/hotel/ditu',冰箱:'props/hotel/bingxiang',
  照片:'props/hotel/zhaopian',相机:'props/hotel/xiangji',窗户:'props/hotel/chuanghu',
  桌子:'props/hotel/zhuozi',杯子:'props/hotel/beizi',
  衣服:'props/clothing/yifu',
  包子:'props/breakfast/baozi',
  饺子:'props/breakfast/jiaozi',
  烧麦:'props/breakfast/shaomai',
  油条:'props/breakfast/youtiao',
  豆浆:'props/breakfast/doujiang',
  茶叶蛋:'props/breakfast/chayedan',
  面条:'props/breakfast/miantiao',
  鸡蛋饼:'props/breakfast/jidanbing',
  肉夹馍:'props/breakfast/roujiamo',
  凉皮:'props/breakfast/liangpi',
  粥:'props/breakfast/zhou',
  鸡蛋:'props/breakfast/jidan',
  馒头:'props/breakfast/mantou',
  米粉:'props/breakfast/mifen',
  小笼包:'props/breakfast/xiaolongbao',
  煎饼:'props/breakfast/jianbing',
  豆腐脑:'props/breakfast/doufunao',
  馄饨:'props/breakfast/huntun',
  裤腿:'props/clothing/kutui',
  口袋:'props/clothing/koudai',
  跑步机:'props/gym/paobuji',
  哑铃:'props/gym/yaling',
  杠铃:'props/gym/gangling',
  瑜伽垫:'props/gym/yujiadian',
  器材:'props/gym/qicai',
  会员卡:'props/gym/huiyuanka',
  体重:'props/gym/tizhong',
  面包:'props/bakery/mianbao',
  蛋糕:'props/bakery/danggao',
  蛋挞:'props/bakery/danta',
  饼干:'props/bakery/binggan',
  曲奇:'props/bakery/quqi',
  吐司:'props/bakery/tusi',
  牛奶面包:'props/bakery/niunaimianbao',
  牛角包:'props/bakery/niujiaobao',
  三明治:'props/bakery/sanmingzhi',
  甜甜圈:'props/bakery/tiantianquan',
  奶油:'props/bakery/nailao',
  黄油:'props/bakery/huangyou',
  芝士:'props/bakery/zhishi',
  面粉:'props/bakery/mianfen',
  蜂蜜:'props/bakery/fengmi',
  巧克力:'props/bakery/qiaokeli',
  生日蛋糕:'props/bakery/shengridanggao',
  火锅:'props/hotpot/huoguo',
  锅底:'props/hotpot/guodi',
  鸳鸯锅:'props/hotpot/yuanyangguo',
  虾滑:'props/hotpot/xiahua',
  牛肉卷:'props/hotpot/niuroujuan',
  羊肉串:'props/hotpot/yangrouchuan',
  鸡肉:'props/hotpot/jirou',
  鱼豆腐:'props/hotpot/yudoufu',
  小酥肉:'props/hotpot/xiaosurou',
  冰粉:'props/hotpot/bingfen',
  羊肉:'props/hotpot/yangrou',
  猪肉:'props/hotpot/zhurou',
  牛肉:'props/hotpot/niurou',
  鱼丸:'props/hotpot/yuwan',
  豆腐:'props/hotpot/doufu',
  白菜:'props/hotpot/baicai',
  土豆:'props/hotpot/tudou',
  蘑菇:'props/hotpot/mogu',
  金针菇:'props/hotpot/jinzhengu',
  生菜:'props/hotpot/shengcai',
  辣椒:'props/hotpot/lajiao',
  蘸料:'props/hotpot/zhanliao',
  香菜:'props/hotpot/xiangcai',
  大蒜:'props/hotpot/dasuan',
  清汤:'props/hotpot/qingtang',
  麻酱:'props/hotpot/majiang',
  头:'props/body/tou',
  头发:'props/body/toufa',
  脸:'props/body/lian',
  眼睛:'props/body/yanjing',
  耳朵:'props/body/erduo',
  鼻子:'props/body/bizi',
  嘴:'props/body/zui',
  牙齿:'props/body/yachi',
  舌头:'props/body/shetou',
  脖子:'props/body/bozi',
  喉咙:'props/body/houlong',
  肩膀:'props/body/jianbang',
  胳膊:'props/body/gebo',
  手:'props/body/shou',
  手指:'props/body/shouzhi',
  胸口:'props/body/xiongkou',
  背:'props/body/bei',
  腰:'props/body/yao',
  肚子:'props/body/duzi',
  胃:'props/body/wei',
  心脏:'props/body/xinzang',
  腿:'props/body/tui',
  膝盖:'props/body/xigai',
  脚:'props/body/jiao',
  脚趾:'props/body/jiaozhi',
  皮肤:'props/body/pifu',
  身体:'props/body/shenti',
};
 const glyphs={电影票:'🎟️',座位:'💺',马戏:'🎪',分钟:'⏱️',入口:'🚪',减号:'−',闪光灯:'⚡',拍照:'📷',
  牛奶:'🥛',酸奶:'🥣',茶:'🍵',美式:'☕',少冰:'🧊',加糖:'🥄',巧克力:'🍫',牛奶面包:'🍞',鸡蛋饼:'🫓',
  羊肉:'🐑',菜单:'📋',饺子:'🥟',打包:'🥡',青苹果:'🍏',草莓:'🍓',盒:'📦',短裤:'🩳',裤子:'👖',
  裤腿:'👖',外套:'🧥',熊猫:'🐼',耳朵:'👂',黑色:'⚫',圆:'🔵',半圆:'◐',泰国:'🇹🇭',英国:'🇬🇧',
  照片:'📷',摄影:'📷',拍照:'📷',拍:'📷',镜头:'📷',声音:'🔊',球:'⚽',计时:'⏱',秤:'⚖️',
  方向:'🧭',会议室:'🏢',通知:'📣',茶馆:'🫖',停车场:'🅿️',手机号:'📱',五分钟:'5 min',星期:'📅',散步:'🚶',
  跳:'⛹️',扫:'📲',扫码:'📲',门口:'🚪',邻居:'🏘',回程:'↩',住院:'🏥',拿到:'🤲',早:'🌅',
  晚:'🌙',甜:'🍬',微辣:'🌶️',打扫:'🧹',吃辣:'🌶️',走:'🚶',凉:'🧊',开车:'🚆',下班:'🌆',
  游:'🏊',擦干净:'🧽',毕业:'🎓',下周:'📆',上周:'📆',节目:'📺',春晚:'🧧',过年:'🧨',车费:'🚕',
  唱歌:'🎤',房子:'🏠',斤:'500 g',厘米:'cm',公里:'km',米:'m',鸡蛋:'🥚',六点半:'🕡',医院:'🏥',
  打车:'🚕',地铁:'🚇',粥:'🥣',煮:'🍲',花园:'🌷',包饺子:'🥟',盘子:'🍽',填表:'📝',挂号:'🏥',
  吃药:'💊',取药:'💊',地图:'🗺',睡觉:'🛌',下雨:'🌧',博物馆:'🏛',晴:'☀',刮风:'🌬',伞:'☂',
  面:'🍜',高铁:'🚄',高铁站:'🚉',学校:'🏫',广播:'📢',登机牌:'🎫',机场:'✈️',证件:'🪪',托盘:'📥',
  橙汁:'🧃',鱼:'🐟',鱼竿:'🎣',钓:'🎣',钓到:'🎣',爬山:'⛰',缆车:'🚠',书包:'🎒',中号:'M',
  小号:'S',红色:'🔴',左边:'←',右边:'→',右:'→',前:'↑',往前:'↑',下面:'↓',上台:'🎤',
  出炉:'🥖',灯:'💡',下飞机:'🛬',下车:'🚉',理发:'✂',洗澡:'🚿',留学:'🎓',一楼:'1F',二楼:'2F',
  楼下:'↓',三分糖:'30%',两个:'× 2',三个:'× 3',两块钱:'¥ 2',元:'¥',块钱:'¥',块:'¥',分钟:'min',
  小时:'h',一共:'=',十号:'10',十五号:'15',张:'📄',借书证:'🪪',起床:'⏰',动物园:'🦒',时间:'🕒',
  名字:'🏷',牌子:'🏷',跑步:'🏃',游泳:'🏊',小组:'👥',学生:'🧑‍🎓',老师:'👩‍🏫',朋友:'👋',笑:'😊',
  箱子:'🧳',到站:'🚉',换乘:'⇄',心情:'🙂',热:'🌡'
 };
 Object.assign(anchors,{school:anchors.classroom,apartment:anchors.living,plane:anchors.aircraft,
  techo:{佛像:[.505,.322,.30],大厅:[.52,.4,.8]},park:{喷泉:[.52,.48,.33],树:[.205,.26,.22],花:[.31,.58,.15],长椅:[.13,.54,.19]},
  cruise:{海豚:[.105,.408,.13],甲板:[.58,.79,.35],救生圈:[.174,.58,.15]},
  cook:{锅:[.219,.455,.12],冰箱:[.93,.49,.34]},lift:{电梯:[.5,.39,.65],按:[.73,.35,.11]},
  coach:{过道:[.50,.72,.18],车厢:[.5,.51,.87],靠窗:[.15,.405,.21]}
 });
 const crops={};for(const [scene,dict]of Object.entries(anchors))for(const [word,a]of Object.entries(dict))crops[word]??=[scene,a];
 function prop(l,w){
  if(propPics[w])return propPics[w];
  if(anchors[l.room]?.[w])return null;
  if(w==='杯'&&l.room==='cafe')return 'coffee';
  if(w==='游泳'||w==='跑'||w==='跑步')return null;
  return sources[w]||null
 }
 function draw(ctx,W,H,l,word,bg,frame,slots,extra){
  if(!word||prop(l,word)||l.firstDay===4&&['星期三','下午'].includes(word))return;
  const pt=anchors[l.room]?.[word],unit=Math.min(W,H);
  const r=Math.min(H*.113,W*.108),midX=W*(slots.length===3?.66:.50),midY=H*(['bubble','cafe'].includes(l.room)?.68:.56);
  ctx.save();
  function rim(x,y,rad){ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.lineWidth=4;ctx.strokeStyle='#fffef6';ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#196347';ctx.stroke()}
  function disc(){ctx.shadowColor='#1d302842';ctx.shadowBlur=13;ctx.shadowOffsetY=4;ctx.beginPath();ctx.arc(midX,midY,r,0,Math.PI*2);ctx.fillStyle='#fffdf6';ctx.fill();ctx.shadowColor='transparent';ctx.clip()}
  function detail(img,[u,v,k]){const size=Math.min(img.width,img.height)*k,clamp=(p,m)=>Math.max(0,Math.min(p-size/2,m-size));disc();ctx.drawImage(img,clamp(img.width*u,img.width),clamp(img.height*v,img.height),size,size,midX-r,midY-r,2*r,2*r)}
  if(pt){
   const [u,v,k]=pt,[dx,dy,w,h]=frame,x=dx+u*w,y=dy+v*h,rad=Math.max(19,Math.min(.135*unit,k*Math.min(w,h)*.5));
   let covered=slots.some(a=>Math.abs(x-a.x)<a.wd*.49+rad*.44&&y>a.top&&y<a.end);
   if(covered||x<rad||x>W-rad||y<rad||y>H-rad||k>.56)detail(bg,pt);
   else {ctx.restore();return [x,y]}
  } else if(extra)detail(extra,crops[word][1]);
  else if(glyphs[word]){disc();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#215943';ctx.font='bold '+r+'px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"';ctx.fillText(glyphs[word],midX,midY,r*1.68)}
  ctx.restore();
  if(pt||extra||glyphs[word])return [midX+r*.62,midY+r*.57]
 }
 return {prop,draw,anchor:(l,w)=>anchors[l.room]?.[w],extra:(l,w)=>!prop(l,w)&&!anchors[l.room]?.[w]&&crops[w]?.[0]}
})();

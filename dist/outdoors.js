// Shared projected ground markings and landmarks for the map and lesson views.
const Outdoors = (()=>{
 const riverZ=x=>-27.65+1.05*Math.sin(x*.265)-.4*Math.sin(x*.57)-Math.max(0,x-4)**2*.119;
 const riverHalf=x=>2.18+.27*Math.cos(x*.49);
 const bridge=x=>Math.abs(x)<1.36||Math.abs(x+24)<1.36;
 const water=(x,z)=>x>10?Math.hypot(x-10,z-riverZ(10))<2.05:x>=-48&&Math.abs(z-riverZ(x))<=riverHalf(x)+.14;
 function track(v,x,z){
  const fill=(w,d,c,X=0,Z=0)=>v.flat([[X-w/2,-d/2+Z],[X+w/2,-d/2+Z],[X+w/2,d/2+Z],[X-w/2,d/2+Z]].map(([u,t])=>[x+u,.04,z+t]),c);
  function oval(r,len,c){
   let pts=[];for(const side of [1,-1])for(let j=0;j<=36;j++){
    let a=Math.PI*(j/36-.5);
    pts.push([x+side*(len+r*Math.cos(a)),.04,z+side*r*Math.sin(a)]);
   }v.flat(pts,c)
  }
  const white='#fff3db';
  fill(14,9.6,'#91bf79');
  for(let i=0;i<5;i++){
   const radius=4.57-i*.4;
   oval(radius,2.25,white);oval(radius-.048,2.25,i===4?'#63a56d':i%2?'#c9624c':'#d77357')
  }
  for(let i=0;i<8;i++)fill(.93,4.48,i%2?'#71b46d':'#80be78',-3.255+i*.93);
  const line=(w,d,u,t)=>fill(w,d,'#edf5d6',u,t);
  for(const k of [-1,1]){
   line(7.48,.05,0,k*2.24);line(.05,4.48,k*3.72,0);line(.05,2.27,k*2.67,0);
   for(const j of [-1,1])line(1.06,.05,k*3.2,1.11*j);
   for(const j of [-1,1])v.box(x+k*3.8,0,z+j*.73,.075,.95,.075,white);
   v.box(x+k*3.8,.92,z,.08,.08,1.54,white);
   for(let j=-3;j<=3;j++)v.box(x+k*4.04,0,z+j*.235,.03,.73,.026,'#dbebce')
  }
  oval(.87,0,'#eef8db');oval(.81,0,'#75b772');line(.055,4.48,0,0);oval(.094,0,white);
  line(.064,1.57,1.88,3.77);for(let j=0;j<4;j++)line(.23,.063,1.59-j*.24,3.17+j*.4);
  for(const k of [-1,1]){
   v.box(x+k*5.9,0,z-3.82,.09,2.35,.09,'#648184');
   v.face([[x+k*5.9,2.32,z-3.82],[x+k*5.9,1.77,z-3.82],[x+k*5.9+.86,2.07,z-3.82]],'#ffbe43')
  }
 }
 function pool(v,x,z){
  function tile(u,t,w,d,c){v.flat([[u-w/2,t-d/2],[u+w/2,t-d/2],[u+w/2,t+d/2],[u-w/2,t+d/2]].map(([a,b])=>[x+a,.04,z+b]),c)}
  tile(0,0,6.8,9.4,'#ebddbf');
  for(let i=-4;i<=4;i++)tile(0,i,6.8,.025,'#cfbea1');
  for(let i=-3;i<=3;i++)tile(i,0,.025,9.4,'#cfbea1');
  tile(0,0,5.65,8.16,'#fff8ea');tile(0,0,5.29,7.84,'#438daa');
  for(let i=0;i<4;i++){
   const u=(i-1.5)*1.28;
   tile(u,0,1.29,7.55,i%2?'#54cbd7':'#64d6dc');
   tile(u,0,.072,6.5,'#348da9');
   for(let k of [-1,1])tile(u,k*3.24,.49,.075,'#348da9');
   v.box(x+u,0,z-4.17,.32,.28,.37,'#708e9b');v.box(x+u,.28,z-4.17,.62,.10,.57,'#fdf7e9');
   v.box(x+u,.38,z-4.17,.50,.035,.46,'#367d9c');
   for(let j=0;j<12;j++){
    let a=u+.34*Math.sin(j*1.78+i),b=-3.48+j*.615+.1*Math.cos(i+j);
    tile(a,b,.17+.13*Math.abs(Math.sin(j)),.046,'#adf1ed');
    if(j%3===1)tile(a-.14,b+.08,.17,.035,'#d9fbf4')
   }
  }
  for(let i=-1;i<=1;i++)for(let j=0;j<30;j++)tile(i*1.28,-3.625+.25*j,.112,.255,j%4<2?'#fff7e2':i?'#ec7056':'#ffd465');
  for(let j of [-1,1]){
   let Z=z+2.28+j*.54;
   for(let side of [-1,1])v.box(x+2.7+side*.36,0,Z,.065,.67,.065,'#688997');
   v.box(x+2.7,.65,Z,.78,.075,.075,'#e3eff1')
  }
  for(let i=0;i<3;i++)v.box(x+2.34,i*.18,z+2.28,.062,.055,1.07,'#daecee');
  for(let j of [-1,1]){
   let X=x-3.04,Z=z+j*2;
   v.box(X,0,Z,.06,1.54,.06,'#8b806a');
   for(let i=0;i<10;i++){
    const edge=k=>[X+.83*Math.cos(k*Math.PI/5),1.39,Z+.83*Math.sin(k*Math.PI/5)];
    v.face([[X,1.78,Z],edge(i+1),edge(i)],i%2?'#fff9db':'#ef8064')
   }
  }
 }
 function stream(v,x1,x2,mid,half,bridges){
  function band(extra,c){
   let a=[],b=[];for(let i=0;i<=128;i++){
    const x=x1+(x2-x1)*i/128,w=half(x)+extra;
    a.push([x,.041,mid(x)-w]);b.push([x,.041,mid(x)+w])
   }v.flat(a.concat(b.reverse()),c)
  }
  band(.64,'#8db474');band(.44,'#e2ce9f');band(.14,'#9cd8c6');band(-.04,'#68c6cc');band(-.48,'#4db1c4');band(-1.16,'#439fbb');
  for(let x=x1+.4,i=0;x<x2-.45;x+=.43,i++){
   if(!v.visible(x,mid(x),6))continue;
   let z=mid(x)+Math.sin(i*2.37)*(half(x)-.42),len=.16+.36*(1+Math.sin(i*4));
   v.flat([[x,z],[x+len,z+.015],[x+len*.8,z+.05],[x-.06,z+.037]].map(([a,b])=>[a,.045,b]),i%4?'#a7e7df':'#edfbe9');
   if(i%5===0&&!bridges.some(b=>Math.abs(x-b)<2)){
    let Z=mid(x)+(i%2?1:-1)*(half(x)+.15);
    v.ellipsoid(x,.08,Z,.28,.20,.22,'#9aab9d',0,6,3);
    v.ellipsoid(x+.3,.05,Z+.1,.19,.13,.16,'#b8b9a4',0,6,3)
   }
  }
  for(const x of bridges){
   const Z=mid(x),len=half(x)*2+1.76;
   for(let i=0;i<20;i++){
    let z=Z+(i-9.5)*len/20;
    v.flat([[x-1.41,.08,z-len/40],[x+1.41,.08,z-len/40],[x+1.41,.08,z+len/40+.013],[x-1.41,.08,z+len/40+.013]],i%2?'#c49162':'#dba574')
   }
   for(const k of [-1,1])for(let i=0;i<=6;i++){
    let z=Z+(i-3)*len/6;
    v.box(x+k*1.37,0,z,.16,.88,.16,'#985735');
    v.box(x+k*1.37,.88,z,.2,.08,.2,'#fcd18e');
    if(i<6)v.box(x+k*1.37,.68,z+len/12,.1,.12,len/6+.025,'#ad5d39')
   }
  }
 }
 return {track,pool,stream,riverZ,riverHalf,water,bridge};
})();

const campusLessons=[
 {id:'track',zh:'操场',en:'Sports Field',icon:'⚽',color:'#f6d7b6',roof:'#ba594a',level:'HSK 2–3',topic:'动量补语 · 圈',role:['小林','小安'],title:'你跑了几圈？',
 lines:[
 ['你刚才在操场跑了几圈？','Nǐ gāngcái zài cāochǎng pǎo le jǐ quān?','How many laps did you just run on the track?',0],
 ['我跑了两圈。你呢？','Wǒ pǎo le liǎng quān. Nǐ ne?','I ran two laps. What about you?',1],
 ['我还没跑完一圈。','Wǒ hái méi pǎo wán yì quān.','I haven’t finished one lap yet.',0],
 ['那我陪你再跑一圈吧！','Nà wǒ péi nǐ zài pǎo yì quān ba!','Then I’ll run another lap with you!',1]],
 grammar:['动量补语 · 跑了几圈？','动词 + 了 + 数词 + 圈','用“圈”数绕操场跑的次数。问“几圈”，回答“两圈”。“没跑完”表示还没有完成。','我跑了两圈。','Wǒ pǎo le liǎng quān. · I ran two laps.','我还没跑完一圈。','Wǒ hái méi pǎo wán yì quān. · I haven’t finished one lap yet.'],
 opts:['我跑了两分钟。','我跑了两圈。','我还没跑。'],answer:1,
 practice:{question:['小安跑了几圈？','Xiǎo’ān pǎo le jǐ quān?','How many laps did Xiao’an run? Choose Xiao’an’s reply.'],opts:[['Wǒ pǎo le liǎng fēnzhōng.','I ran for two minutes.'],['Wǒ pǎo le liǎng quān.','I ran two laps.'],['Wǒ hái méi pǎo.','I haven’t run yet.']]},
 words:[['刚才','gāngcái','just now'],['操场','cāochǎng','school sports field'],['跑','pǎo','to run'],['圈','quān','lap'],['陪','péi','to keep someone company']]},
 {id:'pool',zh:'泳池',en:'Swimming Pool',icon:'🏊',color:'#ade3ed',roof:'#2d91a5',level:'HSK 1–2',topic:'会 · 不会 · 正反问句',role:['小安','小林'],title:'你会不会游泳？',
 lines:[
 ['这个泳池真大！你会不会游泳？','Zhège yǒngchí zhēn dà! Nǐ huì bu huì yóuyǒng?','This pool is huge! Can you swim?',0],
 ['我会游泳，但是我不会游蛙泳。','Wǒ huì yóuyǒng, dànshì wǒ bú huì yóu wāyǒng.','I can swim, but I can’t do the breaststroke.',1],
 ['我也想学蛙泳。','Wǒ yě xiǎng xué wāyǒng.','I’d like to learn the breaststroke too.',0],
 ['我们一起去找教练吧！','Wǒmen yìqǐ qù zhǎo jiàoliàn ba!','Let’s go find a coach together!',1]],
 grammar:['会不会 · 询问技能','主语 + 会不会 + 动词？','“会”表示学会了一种技能。用“会不会”提问时，句末不用再加“吗”。','我会游泳。','Wǒ huì yóuyǒng. · I can swim.','我不会游泳。','Wǒ bú huì yóuyǒng. · I can’t swim.'],
 opts:['我会游泳，但是不会游蛙泳。','我不会游泳。','我会游蛙泳。'],answer:0,
 practice:{question:['小林会游蛙泳吗？','Xiǎolín huì yóu wāyǒng ma?','Can Xiaolin do the breaststroke? Choose Xiaolin’s reply.'],opts:[['Wǒ huì yóuyǒng, dànshì bú huì yóu wāyǒng.','I can swim, but I can’t do the breaststroke.'],['Wǒ bú huì yóuyǒng.','I can’t swim.'],['Wǒ huì yóu wāyǒng.','I can do the breaststroke.']]},
 words:[['泳池','yǒngchí','swimming pool'],['会','huì','can (a learned skill)'],['游泳','yóuyǒng','to swim'],['蛙泳','wāyǒng','breaststroke'],['教练','jiàoliàn','coach']]},
 {id:'river',zh:'河边',en:'Riverside',icon:'🌊',color:'#b2e7de',roof:'#258eaa',level:'HSK 1–2',topic:'存现句 · 有 / 没有',role:['小林','小安'],title:'山下有一条河',
 lines:[
 ['你看，山下有一条河！','Nǐ kàn, shānxià yǒu yì tiáo hé!','Look, there’s a river at the foot of the mountain!',0],
 ['河上有桥吗？','Hé shàng yǒu qiáo ma?','Is there a bridge over the river?',1],
 ['有，左边有一座木桥。','Yǒu, zuǒbian yǒu yí zuò mùqiáo.','Yes, there’s a wooden bridge on the left.',0],
 ['我们过桥去对岸看看吧！','Wǒmen guò qiáo qù duì’àn kànkan ba!','Let’s cross the bridge and have a look at the other side!',1]],
 grammar:['存现句 · 哪里有什么？','处所 + 有 + 数量词 + 名词','先说地点，再说那里有什么。河用“条”，桥用“座”。否定时用“没有”。','河上有一座桥。','Hé shàng yǒu yí zuò qiáo. · There is a bridge over the river.','河上没有桥。','Hé shàng méiyǒu qiáo. · There is no bridge over the river.'],
 opts:['山下有一座河。','山下没有河。','山下有一条河。'],answer:2,
 practice:{question:['哪句话能正确描述眼前的风景？','Nǎ jù huà néng zhèngquè miáoshù yǎnqián de fēngjǐng?','Which sentence correctly describes the view?'],opts:[['Shānxià yǒu yí zuò hé.','There is a river at the foot of the mountain.'],['Shānxià méiyǒu hé.','There is no river at the foot of the mountain.'],['Shānxià yǒu yì tiáo hé.','There is a river at the foot of the mountain.']]},
 words:[['山下','shānxià','at the foot of the mountain'],['河','hé','river'],['左边','zuǒbian','on the left'],['木桥','mùqiáo','wooden bridge'],['对岸','duì’àn','opposite bank']]}
];

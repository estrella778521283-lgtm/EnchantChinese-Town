// Each camera setup draws an independent background, cast, and optional study prop.
const storyArt=(()=>{

 const cache=new Map();
 function load(name){
  if(cache.has(name))return cache.get(name);
  const img=new Image();img.src=castEditor.uri(name);
  let pending=img.decode().then(()=>img);cache.set(name,pending);
  if(cache.size>32)cache.delete(cache.keys().next().value);
  return pending
 }
 function fruitShop(ctx,bg,W,H){
  const unit=Math.min(W,H), floor=H-.158*unit, rail=floor-.114*unit;
  ctx.save();
  const zoom=Math.max(W/bg.width,rail/bg.height);
  const w=bg.width*zoom,h=bg.height*zoom;
  ctx.drawImage(bg,(W-w)/2,(rail-h)*.36,w,h);
  const gradient=(from,to,stops)=>{
   const g=ctx.createLinearGradient(0,from,0,to);
   stops.forEach(([at,color])=>g.addColorStop(at,color));return g
  };
  ctx.fillStyle=gradient(floor,H,[[0,'#a67959'],[.15,'#d5af8e'],[.6,'#f6d9b8'],[1,'#ffe9ce']]);
  ctx.fillRect(0,floor,W,H-floor);
  ctx.beginPath();
  for(let x=-.5*unit;x<W+.5*unit;x+=.21*unit){
   ctx.moveTo(x,floor);ctx.lineTo(W*.5+(x-W*.5)*1.34,H)
  }
  for(const a of [.32,.82]){const y=floor+(H-floor)*a;ctx.moveTo(0,y);ctx.lineTo(W,y)}
  ctx.lineWidth=unit*.002;ctx.strokeStyle='#99563150';ctx.stroke();
  ctx.fillStyle=gradient(rail,floor,[[0,'#a76632'],[.2,'#91522e'],[.47,'#b97640'],[.82,'#a96535'],[1,'#714025']]);
  ctx.fillRect(0,rail,W,floor-rail);
  for(let x=0;x<W;x+=.083*unit){
   ctx.fillStyle='#55311c77';ctx.fillRect(x,rail,.0025*unit,floor-rail);
   ctx.fillStyle='#ffca813f';ctx.fillRect(x+.0025*unit,rail,.004*unit,floor-rail);
  }
  const trim=.023*unit;
  ctx.fillStyle=gradient(rail,rail+trim,[[0,'#7e4626'],[.13,'#ffdb96'],[.36,'#e9ac68'],[.87,'#c38246'],[1,'#5b2c18']]);
  ctx.fillRect(0,rail,W,trim);
  ctx.fillStyle='#4f281a80';ctx.fillRect(0,floor-.012*unit,W,.012*unit);
  ctx.restore();return [(W-w)/2,(rail-h)*.36,w,h]
 }


 // Every actor has a stable key, including the six independent figures in the introduction.
 const previousKeys={"05-01":[9,10],"05-02":[10,9],"05-03":[10,9],"06-01":[9,16],"06-03A":[9,16],"06-03B":[9,16],"07-01":[17,9],"08-01":[9,11],"13-01":[10,9],"13-06":[10,9],"13-07":[9,10],"13-02":[9,10],"13-03":[9,10],"13-05":[9,10],"13-04":[9,10],"13-08":[9,10],"13-09":[9,10],"14-01":[10,6],"14-02":[5,10],"14-03":[9,10],"14-04":[10,24],"14-05":[9,10],"14-06":[10,24],"15-01":[3,9,10],"15-04":[9,10],"15-09":[9,10],"15-02":[10,21],"04-03":[10,9,3],"15-03":[9,10],"15-05":[10,9],"15-06":[9,10],"15-07":[9,10],"15-08":[10,9],"16-01":[10,1],"17-01":[7,10],"17-04":[7,10],"17-03":[3,10,9],"17-02":[10,7],"18-01":[10,1],"18-02":[10,22],"19-04":[10,9],"19-05":[10,8],"19-06":[10,9],"19-07":[9,10],"19-08":[9,10],"19-09":[10,9],"19-10":[9,3,10],"19-11":[10,3,9],"20-02":[23,10,9],"20-01":[9,10],"20-03":[10,9],"20-04":[9,10],"21-02":[9,10],"21-03":[9,10],"22-01":[9,10],"22-02":[9,10],"22-03":[10,9],"22-04":[9,10],"22-05":[9,10]};
 const names={大卫:'david',小雅:'xiaoya',玛丽:'mary',阿泰:'atai'};
 const aliases={售票员:'商场咨询员',店员:'便利店员',女生:'古装女主',男生:'欧美男主',顾客:'古装女主',朋友:'男生',学生:'女生',路人:'女生',游客:'欧美男主',旅客:'欧美男主',便利店店员:'便利店员'};
 const sourceFor=name=>names[name]?'firstday/'+names[name]+'-angle':Object.keys(castLibrary[aliases[name]||name])[0];
 const mirrored=new Set(['咖啡师','欧美男主']);
 const isCounter=new Set(['cafe','pickup','bubble','bakery','breakfast','mart','payFood','payFruit','scale','register','pharmacy','airport','beads','library','hotel']);
 const stageFloor=new Set(['cafe','pickup','bubble','bakery','breakfast','mart','payFood','payFruit','scale','register','pharmacy','airport','beads','library','road','plane','restaurant','coffeeSeat','office','school']);
 function plan(l,n){
  const r=l.room,day=l.firstDay||l.schoolKey,group=l.firstDay===1;
  const back=({school:'classroom',apartment:'living',coffeeSeat:'lounge',plane:'aircraft',road:l.id==='17-03'?'taxicabin':'road'})[r]||r;
  const speaker=l.lines[n]?.[3],actor=speaker===undefined?null:speaker;
  let members=group?['杨老师','茉莉','大卫','小雅','阿泰','玛丽']:l.role;
  const list=members.map((name,i)=>{
   const key=group?'intro'+i:day?'role'+i:'actor'+(previousKeys[l.id]?.[i]??101+i);
   const c=group?[0,2,1,1,1,1][i]:i;
   let src=sourceFor(name);
   if(day&&openingDay.poses[day])src='firstday/'+openingDay.poses[day][i];
   if(group&&i>=2)src='firstday/'+names[name]+'-front';
   if(r==='ward'&&name==='男生')src='patient';
   if(['trail','mountain','summit'].includes(r)&&['男生','女生'].includes(name))src=name==='女生'?'hikeF':'hikeM';
   if(r==='fish')src=name==='女生'?'rodF':'rodM';
   if(r==='restaurant'&&['男生','女生'].includes(name))src=name==='女生'?'seatF':'seatM';
   if(r==='coffeeSeat')src='firstday/'+names[name]+'-sit';
   return {key,c,name,src}
  });
  const dayOrder={3:[1,0,2],school:[2,0,1],office:[1,0]};
  const side=a=>a.src==='patient'||['seatM','rodM'].includes(a.src)||a.name==='司机'?-1:
    a.name===l.staff?.zh||['裁缝','杨老师','体育老师','图书管理员'].includes(a.name)?1:0;
  let cast=dayOrder[day]?dayOrder[day].map(i=>list[i]):group?list:list.sort((a,b)=>side(a)-side(b));
  const triple=cast.length===3,menu=['cafe','bubble'].includes(r);
  const positions=['techo','park','cook','lift','cruise','coach','hotpot','zoo','circus','gym','museum','tickets','popcorn','cinema'].includes(r)?[.18,.815]:group?[.145,.305,.438,.59,.74,.893]:back==='beach'?[.15,.76]:day===4?[.19,.515]:triple?(menu?[.175,.49,.825]:[.18,.5,.82]):
    r==='ward'?[.325,.81]:r==='fish'?[.247,.75]:r==='restaurant'?[.285,.715]:r==='coffeeSeat'?[.21,.79]:menu?[.185,.815]:[.275,.725];
  cast.forEach((a,i)=>{
    a.x=positions[i];a.b=day==='school'?.846:.949;
    if(group&&i===1)a.b=.53;
    a.flip=(a.x>.5)!==mirrored.has(aliases[a.name]||a.name);
    if(['rodF','rodM','seatF','seatM','patient'].includes(a.src)||day||a.name==='茉莉')a.flip=false;
    if(r==='coffeeSeat')a.flip=i===1;
    if(r==='ward'&&a.src==='patient')a.flip=false;
  });
  return {actor,back,cast,day,menu,prop:n<0?wordArt.prop(l,lessonWords[l.id].at(n)[0]):null}
 }
 // Measure transparent margins once so that each crop handle starts at the visible edge.
 const trims=new WeakMap();
 function trim(img){
  if(trims.has(img))return trims.get(img);
  const scale=Math.min(1,520/Math.max(img.width,img.height)),canvas=document.createElement('canvas');
  const w=canvas.width=Math.max(1,Math.round(img.width*scale)),h=canvas.height=Math.max(1,Math.round(img.height*scale));
  const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,w,h);
  const data=g.getImageData(0,0,w,h).data;let x=w,y=h,x2=0,y2=0;
  for(let v=0;v<h;v++)for(let u=0;u<w;u++)if(data[4*(v*w+u)+3]>36){
    x=Math.min(x,u);x2=Math.max(x2,u+1);y=Math.min(y,v);y2=Math.max(y2,v+1)
  }
  const area=x2>x?[x*img.width/w,y*img.height/h,(x2-x)*img.width/w,(y2-y)*img.height/h]:[0,0,img.width,img.height];
  trims.set(img,area);return area
 }
 function ground(ctx,W,H){
  const horizon=H*.846;
  const gradient=ctx.createLinearGradient(0,horizon,0,H);
  gradient.addColorStop(0,'#ddbd96');gradient.addColorStop(.22,'#f1d8b6');gradient.addColorStop(1,'#ffebd0');
  ctx.fillStyle=gradient;ctx.fillRect(0,horizon,W,H-horizon);
  ctx.fillStyle='#8f593b';ctx.fillRect(0,horizon-4,W,4);
  ctx.strokeStyle='#8f593b36';ctx.lineWidth=1;
  ctx.beginPath();for(let i=-6;i<=6;i++){
    ctx.moveTo(W*(.5+i*.093),horizon);ctx.lineTo(W*(.5+i*.15),H)
  }
  ctx.moveTo(0,H*.902);ctx.lineTo(W,H*.902);ctx.stroke()
 }
 function layout(plan,W,H,images,settings){
   const {cast,day,menu,back}=plan,trio=cast.length===3;
   const unit=Math.min(H,W),scale=day===1?Math.min(H*.68,W*.454):
      menu&&trio?Math.min(H*.645,W*.755):day==='school'?unit*.72:
      back==='fruit'?unit*.795:Math.min(H*.805,W*(trio?.785:.845));
   return cast.map((a,i)=>{
    const v=settings[i],img=images[i],rect=trim(img),ratio=rect[2]/rect[3],src=v.src||a.src;
    let factor=src.includes('xiaoya-')?.94:src.includes('mary-')?.975:src==='firstday/teacher'?.98:src==='firstday/molly'?.36:1;
    if(src==='patient')factor=.54;
    if(/^seat|^rod|-sit$|^coffee/.test(src))factor=.81;
    if(src.startsWith('stand/10')||src.startsWith('stand/5'))factor=1.025;
    const maxWidth=day===1?(i===0?.24:.148):day===4?.294:trio?.297:src==='patient'?.62:back==='ward'?.329:back==='restaurant'?.427:.47;
    const ht=Math.min(scale*factor,W*maxWidth/ratio)*v.scale,wd=ht*ratio;
    const x=W*(a.x+v.x),y=H*(a.b+v.y)-ht;
    const top=y+v.top*ht,end=y+(1-v.bottom)*ht;
    return {...a,img,v,src,rect,ht,wd,x,y,top,end,speaking:a.c===plan.actor,
      bounds:()=>({x:x-wd/2,y:top,w:wd,h:end-top,fullHeight:ht})}
   });
 }
 let version=0;
 async function paint(){
  const token=++version,l=active,n=page,view=plan(l,n),{cast,prop,back,day}=view;
  railPlatform.showScene(l.room==='platform');
  if(l.room==='platform')return;
  const word=n<0?l.words.at(n)[0]:null,other=word&&wordArt.extra(l,word);
  const settings=cast.map(a=>castEditor.value(a.key));
  try{
   const [bg,extra,...images]=await Promise.all([load(back),other?load(other):null,...cast.map((a,i)=>load(settings[i].src||a.src))]);
   if(token!==version||active!==l||n!==page)return;
   const W=sceneCan.clientWidth,H=sceneCan.clientHeight,d=Math.min(devicePixelRatio||1,2);
   if(!W||!H)return;
   const w=Math.round(W*d),h=Math.round(H*d);
   if(sceneCan.width!==w||sceneCan.height!==h){sceneCan.width=w;sceneCan.height=h}
   const ctx=sceneCan.getContext('2d');ctx.setTransform(d,0,0,d,0,0);
   let frame;if(back==='fruit')frame=fruitShop(ctx,bg,W,H);
   else {
    const floor=stageFloor.has(l.room),height=floor?.846*H:H;
    const f=Math.max(W/bg.width,height/bg.height),bw=bg.width*f,bh=bg.height*f;
    frame=[(W-bw)/2,(height-bh)*.5,bw,bh];ctx.drawImage(bg,...frame);
    if(floor)ground(ctx,W,H)
   }
   const slots=layout(view,W,H,images,settings);
   for(const a of [...slots].sort((a,b)=>Number(a.v.front)-Number(b.v.front))){
    const {x,y,wd,ht,top,end,rect,img,v,speaking}=a;
    if(v.bottom===0&&a.src!=='firstday/molly'){
     ctx.save();ctx.translate(x,end-1);ctx.scale(wd*.48,Math.max(ht*.019,2));
     const shade=ctx.createRadialGradient(0,0,0,0,0,1);shade.addColorStop(0,'#41200b59');shade.addColorStop(1,'#41200b00');
     ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore()
    }
    ctx.save();
    if(v.top||v.bottom){
      const start=v.top?top:-12;
      ctx.beginPath();ctx.rect(0,start,W,(v.bottom?end:H+12)-start);ctx.clip()
    }
    ctx.translate(x,y);if(a.flip!==v.flip)ctx.scale(-1,1);
    if(speaking&&'filter' in ctx){
     const r=1.6*d;
     ctx.filter=[[r,0],[-r,0],[0,r],[0,-r]].map(([i,j])=>'drop-shadow('+i+'px '+j+'px 0 #fffada)').join(' ')+' drop-shadow(0 0 '+5*d+'px #ffac16)';
    }else if(speaking){ctx.shadowBlur=12*d;ctx.shadowColor='#ffb732'}
    ctx.drawImage(img,...rect,-wd/2,0,wd,ht);ctx.restore();
   }
   const pin=wordArt.draw(ctx,W,H,l,word,bg,frame,slots,extra);
   openingDay.render(l,n,slots);
   if(word)lifePoints.render(pin,slots,frame);
   castEditor.sync(slots.map(a=>({key:a.key,name:a.name,speaking:a.speaking,src:cast.find(z=>z.key===a.key).src,bounds:a.bounds})),false,{prop,day:l.firstDay,trio:cast.length===3,table:back==='lounge'});
  }catch(e){if(token===version&&active===l&&n===page){console.warn('Scene art unavailable',back,e);drawSceneGeometry();castEditor.sync([]);toast("图片加载失败，请重新载入课程")}}
 }
 return {plan,paint,layout};
})();


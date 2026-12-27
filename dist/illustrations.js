// Each camera setup draws an independent background, cast, and optional study prop.
const storyArt=(()=>{
 const props={'杯':'coffee','咖啡':'coffee','包子':'bun','书':'book','手机':'phone','行李箱':'suitcase','行李':'suitcase','护照':'passport','水':'water','瓶':'water','游泳':'goggles','泳池':'goggles','跑':'shoe','跑步':'shoe'};
 const cache=new Map();
 function load(name){
  if(cache.has(name))return cache.get(name);
  const img=new Image();img.src=castEditor.uri(name);
  let pending=img.decode().then(()=>img);cache.set(name,pending);
  if(cache.size>32)cache.delete(cache.keys().next().value);
  return pending
 }
 const castByRole={'男生':10,'女生':9,'顾客':9,'朋友':3,'大明':3,'小林':1,'小安':3,'学生':1,'路人':1,'王老师':4,'医生':5,'患者':10,'旅客':10,'游客':10,'司机':7,'护士':6};
 const plates={school:'classroom',apartment:'living',coffeeSeat:'lounge'};
 // Original illustrations remain intact until an editable layout is saved.
 const shots=sceneEdges;
 const roomsForEdit={before_swap:'aircraft',plane_seats:'aircraft',cabin:'plane',
  taxifront:'road',taxirear:'taxicabin',hotpot2:'restaurant',hotpot3:'restaurant'};
 function shotFor(l,has){
   switch(l.room){
    case 'road':return has(7)?'taxifront':'taxirear';
    case 'restaurant':return has(3)?'hotpot3':'hotpot2';
    case 'plane':return l.id==='ep26'?'before_swap':has(23)?'cabin':'plane_seats';
    case 'hotel':return has(21)?'hotel':null;
    default:return Object.hasOwn(shots,l.room)?l.room:null
   }
 }
 function paintShot(ctx,bg,W,H,shot,actor){
  const menu=shot==='bubble';
  // Preserve the field of view at the sides, seat backs, and room for the cue.
  const minAspect=({hotpot3:1.34,taxirear:1.34,cabin:1.41,before_swap:1.37,plane_seats:1.38,taxifront:1.31})[shot]||1.21;
  const a=bg.width/bg.height;
  const h=Math.min(H,W/minAspect),w=h*a;
  const x=(W-w)/2,y=(H-h)/2;
  if(x>.1||y>.1){
   ctx.save();
   const z=Math.max(W/bg.width,H/bg.height)*1.18;
   ctx.filter='blur('+Math.max(15,Math.round(Math.min(H,W)*.062))+'px)';
   ctx.drawImage(bg,(W-z*bg.width)/2,(H-z*bg.height)/2,z*bg.width,z*bg.height);
   ctx.restore();ctx.fillStyle='rgba(31,39,36,.32)';ctx.fillRect(0,0,W,H)
  }
  ctx.drawImage(bg,x,y,w,h);
  paintContour(ctx,shot,actor,x,y,w,h);
  if(menu){
   const board=$('cafeBoard');
   board.style.setProperty('--teaTop',Math.round(y+.016*h)+'px');
   board.style.setProperty('--teaHeight',Math.round(h*.261)+'px');
   board.style.setProperty('--teaWidth',Math.round(w*.386)+'px')
  }
 }

 // The fruit plate ends at the baskets. Extend the wooden display and tile
 // floor beneath it so the actors' feet always have a clear foreground.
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
  ctx.restore()
 }

 function plan(l,n){
  const r=l.room,id=l.id,staff=l.staff;
  const resolve=k=>staff&&l.role[k]===staff.zh?staff.id:castByRole[l.role[k]];
  const actor=resolve(l.lines[n]?.[3])||null;
  let back=plates[r]||r, cast=[];
  let group=[...new Set(l.lines.map(a=>resolve(a[3])).filter(Boolean))];
  if(id==='ep33')group.push(3);
  const has=c=>group.includes(c);
  const shot=shotFor(l,has);
  if(shot&&castEditor.layered()){
   // Keep the left-to-right order of the original silhouettes.
   const startX=key=>parseFloat(shots[shot][key].slice(1));
   const people=Object.keys(shots[shot]).sort((a,b)=>startX(a)-startX(b));
   back=roomsForEdit[shot]||shot;
   people.forEach((key,i)=>{
    const c=Number(key),src=c<=10?'c'+key+'_listen':townStaff.find(s=>s.id===c).src;
    const x=(i+.5)/people.length;
    cast.push({c,src,x,b:1,h:people.length===3?.54:.63,limit:.5,close:true,clip:1,portrait:true,
     flip:(x>.5)!==([2,10].includes(c)||c>=15)})
   });
   return {actor,cast,back,prop:n<0?props[lessonWords[id].at(n)[0]]:null}
  }
  if(shot){
   const back=['before_swap','plane_seats'].includes(shot)?shot:'stories/'+shot;
   return {actor,cast:[],back,shot,special:shots[shot],prop:n<0?props[lessonWords[id].at(n)[0]]:null}
  }
  // Anchor and scale are properties of the shot, never the line being read.
  const put=(c,src,x,b,h,limit,ax=.5,ay=0,flip=false,clip=1)=>cast.push({c,src,x,b,h,limit,ax,ay,flip,clip});
  // One world scale per setup. Every standing sprite is trimmed to crown and sole.
  // Heights reflect differences in stature at the same distance from camera.
  const stature={1:.975,3:1.026,4:1,5:1.045,6:.987,7:1.015,8:1,9:1,10:1.052,11:1,12:1,14:1.034,17:1.028,22:1.025,25:1};
  const headX={9:.5,10:.49,11:.44,12:.29,14:.375};
  function stand(c,x,ground,scale,depth=1,faceLeft=x>.5){
   put(c,'stand/'+c,x,ground,scale*(stature[c]||1)*depth,.46,headX[c]??.5,.009,faceLeft!==[2,10].includes(c));
   cast.at(-1).floor=true
  }
  // Close framing calibrated by face length, including hair, not by source image width.
  const close=(c,x,scale=1,edge=1,mask=1)=>{
   const key=staff?.id===c?staff.src:'c'+c+'_listen';
   const face={13:.432,15:.45,16:.55,18:.476,19:.42,20:.43,21:.49,23:.55,24:.46,26:.51};
   const length={1:.39,2:.375,3:.38,5:.382,6:.375,7:.35,8:.38,9:.38,10:.323,13:.401,15:.38,16:.382,18:.40,19:.36,20:.38,21:.365,23:.38,24:.365,26:.366};
   const left=[2,10].includes(c)||c>=15;
   put(c,key,x,edge,scale*.218/(length[c]||.38),1,face[c]??.5,c<11?.045:.01,(x>.5)!==left,mask);
   cast.at(-1).close=true
  };
  const castOrder=[9,1,3,10,4,5,6,7,8].filter(has);
  if(staff&&staff.id>=11)castOrder.push(staff.id);
  if(r==='cafe'||r==='pickup'){
   const bar=r==='pickup'?.562:.709;
   close(staff.id,.823,r==='pickup'?.858:.92,bar+.121,bar);
   close(9,has(10)?.168:.209,1.045);
   if(has(10)){close(10,.493,1.045);cast.at(-1).flip=true}
  }else if(r==='school'){
   put(4,'podium',.354,.769,.505,.375,.47);put(3,'pupil',.725,1,.585,.42,.57)
  }else if(r==='ward'){
   put(10,'patient',.356,.944,.713,.669,.19,.101);
   stand(has(5)?5:9,.813,.926,.756)
  }else if(r==='pool'){
   put(1,'swimF',.271,.95,.719,.28);put(3,'swimM',.717,.95,.754,.28)
  }else if(['trail','mountain','summit'].includes(r)){
   const h=r==='summit'?.626:.68;
   put(10,'hikeM',.29,.942,h*1.045,.32,.50,0,true);
   put(9,'hikeF',.694,.942,h,.30,.50,0,true)
  }else if(r==='fish'){
   put(10,'rodM',.258,.978,.705,.484,.234,.185);put(9,'rodF',.748,.965,.697,.476,.628)
  }else if(r==='coffeeSeat'){
   put(10,'coffeeM',.258,.962,.777,.422,.48);
   put(9,'coffeeF',.742,.962,.777,.422,.615);

  }else if(r==='fruit'){
   stand(9,.30,.956,.795);
   // The saved turnaround has 20px of transparent padding at either end.
   put(16,'stand/16-three_quarter',.70,.956+.795*20/988,.795*1024/988,.46,.5,0,true);
   cast.at(-1).floor=true
  }else if(['beads','breakfast','bakery','office','river','library'].includes(r)){
   const trio=castOrder.length===3;
   castOrder.forEach((c,i)=>close(c,(trio?[.167,.483,.823]:[.206,.79])[i],trio?.899:1.018))
  }else{
   // The open space between customers and staff is kept clear for the object card.
   const [base,a,b,h]=({
    mall:[.913,.337,.672,.669],clothing:[.963,.228,.817,.747],fitting:[.953,.318,.648,.751],
    hall:[.941,.32,.653,.68],subway:[.955,.202,.788,.71],track:[.947,.291,.7,.665],
    gate:[.945,.38,.719,.684],security:[.94,.198,.775,.684],
    train:[.961,.306,.692,.746],elevator:[.941,.35,.65,.744],
    bedroom:[.947,.285,.624,.744],kitchen:[.945,.33,.661,.73],room:[.939,.26,.73,.699],
    apartment:[.953,.257,.737,.715],street:[.952,.261,.716,.666],hotel:[.942,.212,.68,.72]
   })[r]||[.933,.279,.706,.688];
   castOrder.forEach((c,i)=>{
    const three=castOrder.length===3,far=three&&i===1;
    const x=three?[a,(a+b)/2,b][i]:[a,b][i];
    stand(c,x,base-(far?.046:0),h,far?.917:1,i===castOrder.length-1)
   })
  }
  for(const p of cast)if(['hikeF','hikeM','swimM','swimF'].includes(p.src))p.floor=true;
  const prop=n<0?props[lessonWords[id].at(n)[0]]:null;
  return {actor,cast,back,prop}
 }
 let version=0;
 async function paint(){
  let token=++version,l=active,n=page;
  if(openingDay.render(l,n))return;
  const {cast,prop,back,actor,shot}=plan(l,n);
  try{
   const slots=[];
   for(const a of cast){
    a.key='actor'+a.c;a.v=a.c?castEditor.value(a.key):{x:0,y:0,scale:1}
   }
   cast.sort((a,b)=>Number(!!a.v.front)-Number(!!b.v.front));
   const [bg,...images]=await Promise.all([back,...cast.map(r=>r.v.src||r.src)].map(load));
   if(token!==version||active!==l||n!==page)return;
   const W=sceneCan.clientWidth,H=sceneCan.clientHeight,d=Math.min(devicePixelRatio||1,2);
   if(!W||!H)return;
   sceneCan.width=Math.round(W*d);sceneCan.height=Math.round(H*d);
   let ctx=sceneCan.getContext('2d');ctx.scale(d,d);
   if(shot)paintShot(ctx,bg,W,H,shot,actor);
   else if(back==='fruit')fruitShop(ctx,bg,W,H);
   else if(['cafe','pickup','hotel'].includes(back))ctx.drawImage(bg,0,0,W,H);
   else{
    const scale=Math.max(W/bg.width,H/bg.height),w=scale*bg.width,h=scale*bg.height;
    ctx.drawImage(bg,(W-w)/2,(H-h)/2,w,h)
   }
   if(back==='bubble'){
    const menu=$('cafeBoard');
    for(const key of ['--teaTop','--teaHeight','--teaWidth'])menu.style.removeProperty(key)
   }
   for(let [i,a] of cast.entries()){
    const p=images[i],ratio=p.width/p.height;
    const dining=back==='lounge',unit=Math.min(H,W*.655);
    // A shared scale prevents narrower viewports from shrinking just one cast member.
    const framing=Math.min(H,W*(cast.length>=3?.841:1.02));
    const v=a.v;
    const fruitBust=back==='fruit' && /^(staff\/|c[0-9]+_)/.test(v.src||'');
    const mirror=(fruitBust && v.src==='staff/ec16_greengrocer'?false:!!a.flip)!==!!v.flip;
    const base=a.floor?Math.min(H,W)*a.h:a.close?framing*a.h:dining?unit*.86:Math.min(H*a.h,W*a.limit/ratio);
    const ht=base*v.scale*castEditor.fit(a.src,v.src),wd=ht*ratio,clip=v.front?H:H*a.clip;
    let x=(dining?W*.5+(a.x-.5)*unit*1.61:W*a.x)+v.x*W;
    let y=(fruitBust?H:dining?H-.024*H-(1-a.b)*unit:H*a.b)+v.y*H-ht;
    const speaking=a.c===actor;
    const badge=a.portrait&&(v.circle??!v.src);
    const size=Math.min(H*.44,W*(cast.length===3?.288:.37))*v.scale;
    if(badge)y=H*(back==='bubble'?.63:.55)+H*v.y-size/2;
    ctx.save();
    if(a.floor&&!fruitBust){
     const foot=x+((a.c===12?.11:0)*wd);
     ctx.translate(foot,y+ht-1-((v.src||a.src).startsWith('stand/16-')?ht*20/1024:0));ctx.scale(ht*.14,ht*.02);
     const shade=ctx.createRadialGradient(0,0,.02,0,0,1);
     shade.addColorStop(0,'#42241554');shade.addColorStop(1,'#32181700');
     ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore();ctx.save()
    }
    ctx.beginPath();ctx.rect(0,0,W,clip);ctx.clip();
    ctx.translate(x,y);if(mirror)ctx.scale(-1,1);
    if(badge){
     ctx.beginPath();ctx.arc(0,size/2,size/2,0,2*Math.PI);
     ctx.shadowColor=speaking?'#ffad20':'#25170855';ctx.shadowBlur=speaking?22:10;
     ctx.fillStyle='#fff9ec';ctx.fill();ctx.strokeStyle=speaking?'#ffbf3d':'#fffefa';ctx.lineWidth=speaking?9:4;ctx.stroke();
     ctx.shadowBlur=0;ctx.clip();
     const ph=size*Math.max(1,Math.min(2,1.04/ratio));
     ctx.drawImage(p,-ph*ratio/2,0,ph*ratio,ph)
    }else{
     if(speaking){
      // Build one silhouette from the sprite alpha, with a warm, contrasting rim.
      if('filter' in ctx){
       const r=1.8*d;
       ctx.filter=[...[[r,0],[-r,0],[0,r],[0,-r]].map(([i,j])=>'drop-shadow('+i+'px '+j+'px 0 #fffada)'),
        'drop-shadow(0 0 '+4*d+'px #ffb32c)','drop-shadow(0 0 '+6*d+'px #ffb32c)'].join(' ')
      }else{
       ctx.shadowColor='#ffc039';ctx.shadowBlur=12*d;
       for(let j=0;j<4;j++)ctx.drawImage(p,-wd/2,0,wd,ht)
      }
     }else if(!a.floor){ctx.shadowColor='#31180829';ctx.shadowBlur=6;ctx.shadowOffsetY=3}
     ctx.drawImage(p,-wd/2,0,wd,ht)
    }
    ctx.restore();
    if(a.c){
     const name=l.role.find(z=>(z===l.staff?.zh?l.staff.id:castByRole[z])===a.c)||'朋友';
     const w=badge?size:Math.min(wd,ht*.91);
     slots.push({key:a.key,order:a.x,name,src:a.src,speaking,portrait:a.portrait,
      bounds:()=>({x:x-w/2,y,w,h:badge?size:Math.min(ht,clip-y)})})
    }
   }
   castEditor.sync(slots.sort((a,b)=>a.order-b.order),!!shot,{prop,trio:cast.length>2,table:back==='lounge'});
  }catch(e){if(token===version&&active===l&&n===page){console.warn('Scene art unavailable',back,e);drawSceneGeometry();castEditor.sync([]);if(castEditor.editing())toast("图片加载失败，请重置此人或取消编辑")}}
 }
 return {plan,paint};
})();

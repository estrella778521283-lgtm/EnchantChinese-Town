// Each camera setup draws an independent background, cast, and optional study prop.
const storyArt=(()=>{
 const props={'杯':'coffee','咖啡':'coffee','包子':'bun','书':'book','手机':'phone','行李箱':'suitcase','行李':'suitcase','护照':'passport','水':'water','瓶':'water','游泳':'goggles','泳池':'goggles','跑':'shoe','跑步':'shoe'};
 const locations={ep21:'train',ep22:'exit',ep35:'trunk',ep42:'room',ep44:'room',ep30:'baggage',ep31:'baggage',ep32:'baggage'};
 const casting={'男生':10,'女生':9,'店员':2,'顾客':9,'朋友':3,'大明':3,'小林':1,'小安':3,'学生':1,'路人':1,'王老师':4,'医生':5,'患者':9,'前台':8,'空乘':8,'工作人员':8,'旅客':10,'游客':10};
 const order=[4,5,9,1,8,6,7,3,10,2];
 const moods=(t)=>/不舒服|我累|越累|太重|走不动|好渴|怎么还没到/.test(t)?'tired':/真的吗|哇|这么快|去哪儿了|怎么了|这么多|你都带了/.test(t)?'surprise':/早上好|同学们好|欢迎|明天见|终于到了|再见|路上小心/.test(t)?'wave':'talk';
 function plan(l,n){
  // Keep the same plate and portraits for the entire café lesson.
  if(l.placeId==='cafe'){
   const guests=l.id==='ep17'?[9,10]:[9];
   const cast=[2,...guests].map((c,i)=>({
    x:i===0?(guests.length===2?.50:.76):i===1?.207:.805,
    c,pose:'listen',flip:false,src:'c'+c+'_listen'
   }));
   const speaker=l.lines[n]?.[3];
   return {actor:speaker==null?null:casting[l.role[speaker]],prop:l.id==='cafe'?'coffee':null,cast,back:'cafe',special:null}
  }
  if(n===null){
   const preview=plan(l,0);
   preview.actor=null;
   for(const a of preview.cast){a.pose='listen';a.src='c'+a.c+'_listen'}
   return preview;
  }
  let place=l.placeId,id=l.id,role=l.role[l.lines[n]?.[3]],line=l.lines[n]?.[0]||'',actor=casting[role];
  let back=locations[id]||place,group=[...new Set(l.lines.map(x=>casting[l.role[x[3]]]).filter(Boolean))].sort((a,b)=>order.indexOf(a)-order.indexOf(b));
  if(id==='school')group=n>=3?[1,3]:[4,3];
  let special=null;
  if(place==='road'){back='taxi_seats';special={9:[.18,.15],3:[.48,.17],10:[.79,.13]}}
  if(place==='plane'&&actor!==8){back=id==='ep26'?'before_swap':'plane_seats';special=id==='ep26'?{10:[.29,.14],9:[.64,.14]}:{9:[.31,.14],10:[.65,.12]}}
  if(place==='plane'&&actor===8)group=[8];
  if(n<0 || n>=l.lines.length){
   group=[];if(place==='hospital')group=[6];if(place==='road'&&n<0){back='road';special=null;group=[7]}
   if(n===l.lines.length+2&&!special)group=[9,10];
  }
  const prop=n<0?props[lessonWords[id].at(n)[0]]:null;
  if(prop)group=[];
  const cast=special?[]:group.map((c,k)=>{
   const x=group.length===1?.5:group.length===3?[.175,.50,.825][k]:[.242,.758][k];
   const pose=n===l.lines.length+2?'wave':c===actor?moods(line):'listen';
   return {x,c,pose,flip:(x>.5)!==[2,10].includes(c),src:'c'+c+'_'+pose}
  });
  return {actor,prop,cast,back,special};
 }
 const cache=new Map();
 function load(name){
  if(cache.has(name))return cache.get(name);
  const img=new Image();img.src='art/'+name+'.webp';
  let pending=img.decode().then(()=>img);cache.set(name,pending);
  if(cache.size>32)cache.delete(cache.keys().next().value);
  return pending
 }
 function drawCafe(ctx,W,H,bg,cast,images,prop,actor){
  const edge=H*.707,unit=Math.min(W,H);
  ctx.drawImage(bg,0,0,W,H);
  const [staff,...guests]=cast;
  let p=images[0],aspect=p.width/p.height;
  const ht=Math.min(H*(guests.length===2?.365:.55),W*(guests.length===2?.25:.443)/aspect);
  const w=ht*aspect,x=staff.x*W,y=edge-ht*.96;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,edge);ctx.clip();
  ctx.drawImage(p,x-w/2,y,w,ht);ctx.restore();
  if(actor===2)setSpeakerAnchor([x+.04*w,y+ht*.048]);
  if(prop){
   const item=images.at(-1),k=unit*.145/Math.max(item.width,item.height);
   ctx.save();ctx.translate(.47*W,.783*H);
   ctx.fillStyle='#51220863';ctx.beginPath();ctx.ellipse(0,-unit*.003,unit*.065,unit*.012,0,0,Math.PI*2);ctx.fill();
   ctx.drawImage(item,-item.width*k/2,-item.height*k,item.width*k,item.height*k);ctx.restore()
  }
  guests.forEach((a,i)=>{
   const p=images[i+1],ht=Math.min(H*.645,W*.412*p.height/p.width),w=ht*p.width/p.height;
   ctx.save();ctx.translate(a.x*W,H);if(a.flip)ctx.scale(-1,1);
   ctx.shadowColor='#2615064a';ctx.shadowBlur=12;ctx.drawImage(p,-w/2,-ht,w,ht);ctx.restore();
   if(a.c===actor)setSpeakerAnchor([a.x*W+(i?.055:-.04)*w,H-ht+4])
  })
 }
 let version=0;
 async function paint(){
  let token=++version,l=active,n=page;
  const {cast,prop,back,actor,special}=plan(l,n);
  try{
   const [bg,...images]=await Promise.all([back,...cast.map(r=>r.src),...(prop?[prop]:[])].map(load));
   if(token!==version||active!==l||n!==page)return;
   const W=sceneCan.clientWidth,H=sceneCan.clientHeight,d=Math.min(devicePixelRatio||1,2);
   if(!W||!H)return;
   sceneCan.width=Math.round(W*d);sceneCan.height=Math.round(H*d);
   let ctx=sceneCan.getContext('2d');ctx.scale(d,d);
   if(back==='cafe'){drawCafe(ctx,W,H,bg,cast,images,prop,actor);placeSpeakerArrow();return}
   const scale=Math.max(W/bg.width,H/bg.height);
   let w=scale*bg.width,h=scale*bg.height;
   ctx.drawImage(bg,(W-w)/2,(H-h)/2,w,h);
   if(special){
    const fit=Math.min(W/bg.width,H/bg.height);w=bg.width*fit;h=bg.height*fit;
    let x=(W-w)/2,y=(H-h)/2;
    ctx.fillStyle='#15292dc9';ctx.fillRect(0,0,W,H);ctx.drawImage(bg,x,y,w,h);
    if(special[actor])setSpeakerAnchor([x+w*special[actor][0],y+h*special[actor][1]]);
   }
   if(prop){
    const p=images.at(-1),side=Math.min(W*.50,H*.54),z=.82*side/Math.max(p.width,p.height);
    ctx.save();ctx.translate(W*.5,H*.54);ctx.shadowColor='#33241238';ctx.shadowBlur=24;ctx.fillStyle='#fffdf4f5';ctx.beginPath();ctx.arc(0,0,side*.53,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    ctx.drawImage(p,-p.width*z/2,-p.height*z/2,p.width*z,p.height*z);ctx.restore()
   }
   for(let i=0;i<cast.length;i++){
    const a=cast[i],p=images[i],speaks=a.c===actor,m=cast.length===3?.345:.495;
    const ht=Math.min(H*(speaks?.69:.635),W*m*p.height/p.width),wd=ht*p.width/p.height;
    const x=W*a.x,y=H-ht;
    ctx.save();ctx.translate(x,H);if(a.flip)ctx.scale(-1,1);
    ctx.shadowColor='#20190f50';ctx.shadowBlur=13;
    ctx.drawImage(p,-wd/2,-ht,wd,ht);ctx.restore();
    if(speaks)setSpeakerAnchor([x+(a.pose==='talk'?(a.x>.5?.055:-.055)*wd:0),y+3])
   }
   placeSpeakerArrow();
  }catch(e){if(token===version&&active===l&&n===page){drawSceneGeometry();placeSpeakerArrow()}}
 }
 return {plan,paint};
})();

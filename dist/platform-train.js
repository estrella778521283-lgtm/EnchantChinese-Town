// Both station views use the same rolling stock and the same camera projection.
// The training iframe is replaced after each answer. Keep the choice in its host page.
let platformGreen=false;
function createPlatformTrain({cv,P,box,panel,flat,dot,face,sign,draw,rotate,getAngle}){
 let enabled=false,press=null,areas=[],obstacles=[];
 const context=cv.getContext('2d');
 function polygon(points){
  const path=new Path2D();
  points.forEach((pt,i)=>path[i?'lineTo':'moveTo'](...P(...pt)));
  path.closePath();
  return path;
 }
 function sides(x1,x2,bottom,top,front,back){
  return [
   [[x1,bottom,front],[x2,bottom,front],[x2,top,front],[x1,top,front]],
   [[x1,top,front],[x2,top,front],[x2,top,back],[x1,top,back]],
   ...[x1,x2].map(x=>[[x,bottom,front],[x,bottom,back],[x,top,back],[x,top,front]])
  ].map(polygon)
 }
 function express(){
  for(let i=-5;i<19;i+=2.4){dot(i,.35,-2.99,.36,'#203648');dot(i,.36,-2.99,.15,'#728896')}
  box(5.7,.24,-4,22,.51,1.88,'#354f60','#567582');
  let stations=[[-8.9,.15,.92],[-8.63,.49,1.2],[-7.87,.87,1.51],[-6.82,1,2.48],[-5.8,1,2.8],[-4,1,2.86],[17,1,2.86]];
  function point(v,f,l){let [x,r,h]=v;return [x,.58+f*(h-.58),-4+1.13*r*l]}
  for(let i=1;i<stations.length;i++){let a=stations[i-1],b=stations[i];let layers=platformGreen?[[0,.25,1,1,'#295f40'],[.25,.31,1,1,'#f6c34e'],[.31,.67,1,1,'#182b43'],[.67,.708,1,1,'#b43241'],[.708,.9,1,.91,'#388654'],[.9,1,.91,.64,'#54a276'],[1,1,.64,-.64,'#cfddd7']]:[[0,.14,1,1,'#354d74'],[.14,.26,1,1,'#cf424a'],[.26,.36,1,1,'#f7fcf8'],[.36,.67,1,1,'#204568'],[.67,.73,1,1,'#cf424a'],[.73,.9,1,.91,'#f7faf6'],[.9,1,.91,.64,'#d7e5ea'],[1,1,.64,-.64,'#f8fcf9']];for(let [u,v,l,k,col] of layers)face([point(a,u,l),point(b,u,l),point(b,v,k),point(a,v,k)],col,col)}
  for(let i=-3.3;i<15;i+=1.34){panel(i,1.47,-2.863,1.15,.51,'#112d4b');panel(i-.04,1.55,-2.85,.99,.38,'#3a6b89');panel(i-.33,1.57,-2.84,.15,.33,'#6495a9')}
  box(-5.29,.73,-2.85,.88,1.69,.03,platformGreen?'#295d45':'#e3f1f3');panel(-5.29,1.43,-2.81,.6,.68,'#26506c');
  face([[-7.94,1.52,-3.24],[-6.8,2.56,-3.22],[-6.05,2.65,-3.34],[-6.04,2.43,-2.97],[-7.1,1.59,-2.87]],'#1a384e');
  dot(-8.12,1.09,-3.01,.19,'#fff5c0',1,.47)
  areas.push(polygon([...stations.map(v=>point(v,0,1)),...stations.slice().reverse().map(v=>point(v,1,.64))]),
   polygon([...stations.map(v=>point(v,1,.64)),...stations.slice().reverse().map(v=>point(v,1,-.64))]),
   ...sides(-5.3,16,.23,.73,-3.01,-4.99));
 }
 function paint(){
  areas=[];
  obstacles=[...[-9,9].flatMap(x=>sides(x-.14,x+.14,0,5.6,.365,.035)),
   ...[-5,0,5].flatMap(x=>sides(x-1.67,x+1.67,2.2,3.06,1.34,1.16))];
  express();
 }
 function hit(e){
  const r=cv.getBoundingClientRect();
  if(!r.width||!r.height)return false;
  const x=(e.clientX-r.left)*cv.clientWidth/r.width,y=(e.clientY-r.top)*cv.clientHeight/r.height;
  // Points already use projected CSS pixels; ignore the backing store's DPR.
  context.save();context.resetTransform();
  const inside=path=>context.isPointInPath(path,x,y);
  const yes=areas.some(inside)&&!obstacles.some(inside);
  context.restore();return yes
 }
 function label(){
  cv.setAttribute('aria-label',platformGreen?'老挝绿色动车，切换为白色动车':'动车，切换为老挝绿色动车');
  if(cv.style.cursor==='pointer')cv.title=platformGreen?'点击换成白色动车':'点击换成老挝绿色动车';
  else cv.removeAttribute('title')
 }
 function toggle(){platformGreen=!platformGreen;label();draw()}
 function enable(value){
  if(enabled===value)return;
  enabled=value;press=null;
  if(enabled){cv.tabIndex=0;cv.setAttribute('role','button');label()}
  else{
   for(const attr of ['tabindex','role','aria-label','title'])cv.removeAttribute(attr);
   cv.style.cursor=''
  }
 }
 cv.addEventListener('pointerdown',e=>{
  if(!enabled||e.button!==0||!e.isPrimary)return;
  press={id:e.pointerId,x:e.clientX,y:e.clientY,angle:getAngle(),onTrain:hit(e),drag:false};
  cv.setPointerCapture(e.pointerId)
 });
 cv.addEventListener('pointermove',e=>{
  if(!enabled)return;
  if(!press){
   const cursor=hit(e)?'pointer':'grab';
   if(cv.style.cursor!==cursor){cv.style.cursor=cursor;label()}
   return
  }
  if(press.id!==e.pointerId)return;
  const dx=e.clientX-press.x;
  if(Math.hypot(dx,e.clientY-press.y)>6)press.drag=true;
  if(press.drag){cv.style.cursor='grabbing';rotate(press.angle,dx);draw()}
 });
 cv.addEventListener('pointerup',e=>{
  if(!press||press.id!==e.pointerId)return;
  const p=press;press=null;
  if(!p.drag&&p.onTrain&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<=6&&hit(e))toggle();
  cv.style.cursor=hit(e)?'pointer':'grab';label()
 });
 function cancel(e){if(press?.id===e.pointerId){press=null;cv.style.cursor=''}}
 cv.addEventListener('pointercancel',cancel);
 cv.addEventListener('lostpointercapture',cancel);
 cv.addEventListener('keydown',e=>{
  if(enabled&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!e.repeat)toggle()}
 });
 return {paint,enable}
}

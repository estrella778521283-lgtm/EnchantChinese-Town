// Railway Chinese, lesson 1. Reuse the original 3D train, gates and camera projection.
const railPlatform=(()=>{
let angle=-.06,room=false,c,cv,W,H,S,cs,sn,tilt,buttons,start;
function P(x,y,z){return [W*.5+S*(cs*x-sn*z),H*(room?.54:.60)+S*((cs*z+sn*x)*tilt-y*Math.sqrt(1-tilt*tilt))]}
function poly(pts,color,stroke){c.beginPath();for(const p of pts)c.lineTo(...p);c.closePath();c.fillStyle=color;c.fill();if(stroke){c.lineWidth=.6;c.strokeStyle=stroke;c.stroke()}}
function face(pts,col,stroke){poly(pts.map(t=>P(...t)),col,stroke)}
function flat(x,z,w,d,y,col){face([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],col)}
function panel(x,y,z,w,h,color){face([[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]],color)}
function box(x,y,z,w,h,d,col,top='#fff',side='#90a9b2'){
let a=x+(sn>0?w:-w)/2,b=z-d/2,e=z+d/2;
face([[a,y,b],[a,y,e],[a,y+h,e],[a,y+h,b]],side);panel(x,y,e,w,h,col);flat(x,z,w,d,y+h,top)}
function dot(x,y,z,r,color,rx=1,ry=1){let [a,b]=P(x,y,z);c.fillStyle=color;c.beginPath();c.ellipse(a,b,S*r*rx,S*r*ry,0,0,7);c.fill()}
function stroke(x,y,z,x1,y1,z1,w,col){c.beginPath();c.moveTo(...P(x,y,z));c.lineTo(...P(x1,y1,z1));c.lineCap='round';c.lineWidth=S*w;c.strokeStyle=col;c.stroke()}
function sign(x,y,z,txt,h,col='#fff'){let [a,b]=P(x,y,z);c.save();c.translate(a,b);c.transform(cs,sn*tilt,0,Math.sqrt(1-tilt*tilt),0,0);c.fillStyle=col;c.font='bold '+S*h+'px "Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,0);c.restore()}
function person(x,z,color,bag,staff=false){
dot(x,0,z,.43,'#3350622e',1,.4);for(let j of [-1,1]){
let a=x+j*.125;stroke(a,.13,z,a,.76,z,.19,'#253850');stroke(a,.065,z,a,.07,z+.11,.18,'#122536');stroke(x+j*.24,1.27,z,x+j*.33,.87,z,.15,color);dot(x+j*.33,.8,z,.085,'#ffcca0')}
stroke(x,.88,z,x,1.24,z,.43,color);dot(x,1.64,z,.292,'#293d4b');dot(x,1.57,z+.074,.25,'#ffd0aa',.96,1.04);
dot(x-.045,1.78,z+.055,.24,'#263b4a',1,.5);for(let j of [-1,1])dot(x+j*.09,1.61,z+.26,.026,'#212f37');
if(staff){dot(x,1.87,z,.33,'#103c61',1,.37);dot(x,1.83,z+.16,.31,'#21597d',1,.16);dot(x,1.91,z+.18,.05,'#fed16e');stroke(x,1.31,z+.25,x,1.1,z+.25,.075,'#ffd9a8')}
if(bag){let b=x+.51;stroke(b,.35,z,b,.85,z,.048,'#4c6776');box(b,.08,z,.45,.57,.34,'#cd7140','#ffb451','#ab553b');for(let j of [-1,1])stroke(b+j*.12,.15,z+.18,b+j*.12,.58,z+.18,.032,'#f4a454')}}
function tree(x,z,n){stroke(x,0,z,x,2*n,z,.15,'#766857');for(let [a,b,r,k] of [[0,1.92,1.1,'#409478'],[-.48,2.2,.7,'#63b281'],[.48,2.25,.7,'#73bb89'],[0,2.7,.78,'#98cb85']])dot(x+a*n,b*n,z,r*n,k)}
function station(){
for(let i=0;i<3;i++){let pts=[[0,H]];for(let j=0;j<=120;j++){let t=j/120;pts.push([W*t,H*(.21+i*.075+.036*Math.sin(14*t+i*2)+.035*Math.sin(27*t+i*5)+.04*Math.cos(7*t+i))])}pts.push([W,H]);poly(pts,['#abcfd6','#87babb','#66a399'][i])}
flat(0,-9,48,10,0,'#9dc79d');for(let j=-14;j<16;j++)tree(j,-7+.45*Math.sin(j*7),.48+.29*Math.cos(j*4)**2)
flat(0,-3.75,42,3.6,-.17,'#6c8390');for(let i=-14;i<15;i+=.55)flat(i,-4,.16,2.5,0,'#4f6574');
for(let i of [-4.85,-3.27])flat(0,i,38,.12,.03,'#c6d6d7');
for(let i of [-8,-2,6]){stroke(i,0,-5.7,i,4.45,-5.7,.08,'#557583');stroke(i,4.38,-5.7,i,4.38,-3.84,.07,'#557583');stroke(i,3.8,-5.7,i,4.36,-4.6,.05,'#557583')}
stroke(-18,4.31,-3.92,17,4.31,-3.92,.027,'#446071')
for(let i=-5;i<19;i+=2.4){dot(i,.35,-2.99,.36,'#203648');dot(i,.36,-2.99,.15,'#728896')}
box(5.7,.24,-4,22,.51,1.88,'#354f60','#567582');
let stations=[[-8.9,.15,.92],[-8.63,.49,1.2],[-7.87,.87,1.51],[-6.82,1,2.48],[-5.8,1,2.8],[-4,1,2.86],[17,1,2.86]];
function point(v,f,l){let [x,r,h]=v;return [x,.58+f*(h-.58),-4+1.13*r*l]}
for(let i=1;i<stations.length;i++){let a=stations[i-1],b=stations[i];let layers=[[0,.14,1,1,'#354d74'],[.14,.26,1,1,'#cf424a'],[.26,.36,1,1,'#f7fcf8'],[.36,.67,1,1,'#204568'],[.67,.73,1,1,'#cf424a'],[.73,.9,1,.91,'#f7faf6'],[.9,1,.91,.64,'#d7e5ea'],[1,1,.64,-.64,'#f8fcf9']];for(let [u,v,l,k,col] of layers)face([point(a,u,l),point(b,u,l),point(b,v,k),point(a,v,k)],col,col)}
for(let i=-3.3;i<15;i+=1.34){panel(i,1.47,-2.863,1.15,.51,'#112d4b');panel(i-.04,1.55,-2.85,.99,.38,'#3a6b89');panel(i-.33,1.57,-2.84,.15,.33,'#6495a9')}
box(-5.29,.73,-2.85,.88,1.69,.03,'#e3f1f3');panel(-5.29,1.43,-2.81,.6,.68,'#26506c');
face([[-7.94,1.52,-3.24],[-6.8,2.56,-3.22],[-6.05,2.65,-3.34],[-6.04,2.43,-2.97],[-7.1,1.59,-2.87]],'#1a384e');
dot(-8.12,1.09,-3.01,.19,'#fff5c0',1,.47)
flat(0,8,45,20,.02,'#cfddde');for(let x=-16;x<=16;x+=1.6)flat(x,4,.018,12,.024,'#afc5cc');for(let z=-2;z<18;z+=1.6)flat(0,z,40,.019,.025,'#afc5cc');
flat(0,-1.32,40,.25,.03,'#e9b148');flat(0,-1.7,40,.09,.04,'#fff5ca');
for(let x of [-9,9]){box(x,0,.2,.28,5.6,.33,'#8197a2','#eef3f3','#547789');box(x,0,.2,.58,.8,.58,'#647d8e');box(x,4.3,.2,.39,.5,4.2,'#eff9fa','#fff','#b9ced6')}
for(let x of [-5,0,5]){
flat(x,1.8,3.95,2.5,.05,'#366a8028');
for(let j of [-1,1]){let a=x+j*1.35;box(a,0,1.26,.11,2.73,.12,'#436279');box(a,0,1.88,.49,1.16,1.64,'#6b848f','#e8f3f5','#8fa8ae');panel(a,.85,2.71,.37,.19,'#063f43');sign(a,.95,2.72,'✓',.22,'#61ffa0');panel(a,.16,2.71,.32,.51,'#506e7c');panel(a-j*.65,.14,2.08,.81,.85,'#3b97ad94');flat(a,2.14,.32,.39,1.18,'#214a54')}
box(x,2.2,1.25,3.34,.86,.18,'#174664','#547389','#15344c');sign(x,2.65,1.36,(x/5+2)+'  检票口',.49);flat(x,4,1.65,2.25,.036,'#b4ced1');
face([[x-.43,.05,4],[x,.05,3.41],[x+.43,.05,4],[x+.16,.05,4],[x+.16,.05,4.52],[x-.16,.05,4.52],[x-.16,.05,4]],'#fff')}
person(-2.57,2.4,'#16557b',false,true);person(2.65,3.21,'#d88a46',true);person(-6.99,4.45,'#147970',true);person(6.82,4.8,'#3e7898',false);
for(let x of [-8.36,8.36]){box(x,0,3.6,1.16,.56,.81,'#fbffff','#8db9a3','#92b3be');tree(x,3.6,.52)}
}
function bind(){
 cv=sceneCan;c=cv.getContext('2d');
 buttons=document.createElement('div');buttons.className='platform-gates';
 cv.parentElement.append(buttons);
 for(let i=1;i<=3;i++){
  const b=document.createElement('button');b.type='button';b.textContent=i+' 口';b.setAttribute('aria-label',i+' 号检票口');
  b.onclick=()=>{const good=i===2;buttons.querySelectorAll('button').forEach(x=>x.removeAttribute('data-result'));b.dataset.result=good?'yes':'no';toast(good?'✓ 二号检票口':'再试一次');readMandarin(['一','二','三'][i-1]+'号检票口',b)};
  buttons.append(b)
 }
 const reset=document.createElement('button');reset.textContent='↺ 复位';reset.onclick=()=>{angle=-.06;draw()};buttons.append(reset);
 cv.addEventListener('pointerdown',e=>{if(active?.room!=='platform')return;cv.setPointerCapture(e.pointerId);start=[e.clientX,angle]});
 cv.addEventListener('pointermove',e=>{if(!start||!cv.hasPointerCapture(e.pointerId)||active?.room!=='platform')return;angle=Math.max(-.46,Math.min(.46,start[1]+(e.clientX-start[0])*1.6/W));draw()});
 cv.addEventListener('lostpointercapture',()=>start=null)
}
function showScene(isRail){
 if(!buttons)bind();
 buttons.hidden=!isRail;cv.classList.toggle('on-platform',isRail);
 if(!isRail)return;
 $('editCast').disabled=true;
 for(const b of buttons.children)b.removeAttribute('data-result');
 openingDay.render(active,page,[]);castEditor.sync([],true);$('editCast').disabled=true;
 draw()
}
function draw(){
 const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;
 cv.width=Math.round(W*d);cv.height=Math.round(H*d);c.setTransform(d,0,0,d,0,0);
 let grad=c.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#b8e6fa');grad.addColorStop(.45,'#fffeee');grad.addColorStop(.55,'#cfddde');c.fillStyle=grad;c.fillRect(0,0,W,H);
 S=Math.min(W/20,H/12.5);sn=Math.sin(angle);cs=Math.cos(angle);tilt=.48;station();
 const focus=page<0?active.words.at(page)[0]:'';
 for(let i=0;i<3;i++){
  const [x,y]=P((i-1)*5,.18,4.1),b=buttons.children[i];
  b.style.left=x+'px';b.style.top=y+'px';b.classList.toggle('target',focus==='检票口'||(i===1&&['二号','中间','进'].includes(focus)))
 }
 const line=active.lines[page];if(line){
  let [x,z]=line[3]===0?[2.65,3.21]:[-6.99,4.45];
  dot(x,.02,z,.55,'#008061',1,.36);dot(x,.03,z,.445,'#fffadd',1,.36);
  person(x,z,line[3]===0?'#d88a46':'#147970',true)
 }
}
return {showScene};
})();

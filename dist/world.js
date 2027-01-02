/* EnchantChinese: an original, walkable, offline-capable 3D town. */
(()=>{
const Q=id=>document.getElementById(id), canvas=Q('world'),mini=Q('minimap');
const colors=['#537fa3','#e58b67','#8db36d','#b18dc8','#eecc73','#527d6f'],skins=['#f4cbaa','#d9a57f','#b97e58','#8d583d'],hairs=['#4d3932','#6e5035','#333c38'];
const stores=[
{id:'leisure',x:-50,z:26,w:14,d:6,h:9,wall:'#ffe598',roof:'#d76645',icon:'🎡',zone:'游乐园'},
{id:'park',x:0,z:-15,w:5,d:5,h:3,wall:'#68ccd0',roof:'#31a79b',icon:'⛲',zone:'文化与休闲'},
{id:'zoo',x:-56,z:-11,w:18,d:12,h:7.6,wall:'#e1ebac',roof:'#408453',icon:'🦒',zone:'生态区'},
{id:'museum',x:34,z:-12,w:12,d:8,h:6.5,wall:'#ffe5ba',roof:'#9f7947',icon:'🏛️',zone:'文化区'},
{id:'gym',x:34,z:8,w:10,d:6,h:4.8,wall:'#c2e8eb',roof:'#267688',icon:'🏋️',zone:'运动区'},
{id:'railway',x:-18,z:-39,w:13,d:7,h:6.4,wall:'#bfdee6',roof:'#347684',icon:'🚉',zone:'交通区'},
{id:'platform',x:-36,z:-41,w:15,d:7,h:3.5,wall:'#bddfe3',roof:'#336989',icon:'🚄',zone:'交通区'},
{id:'sea',x:13,z:50,w:7,d:4,h:6,wall:'#c2f1f5',roof:'#2679a1',icon:'⛵',zone:'海滨区'},
{id:'beach',x:-12,z:39,w:10,d:4,h:3.3,wall:'#ffebbd',roof:'#de923a',icon:'🏖️',zone:'海滨区'},
{id:'fruit',x:-34,z:-6,w:6,d:4,h:4.1,wall:'#ffd69c',roof:'#bb6156',icon:'🍎',zone:'商业街'},
{id:'bubble',x:-53,z:8,w:5.6,d:5,h:4.2,wall:'#f5ccd4',roof:'#c05981',icon:'🧋',zone:'商业街'},
{id:'mart',x:-7.6,z:9,w:6,d:4.5,h:4.1,wall:'#bddfce',roof:'#327d67',icon:'🏪',zone:'商业街'},
{id:'breakfast',x:32,z:24,w:7,d:5,h:4.4,wall:'#f1d3a9',roof:'#bc5845',icon:'🥟',zone:'美食区'},
{id:'cafe',x:-17,z:-10,w:7,d:5,h:4.9,wall:'#f3d3ac',roof:'#bd664d',icon:'☕',zone:'商业街'},
{id:'bakery',x:-17,z:9,w:7,d:5,h:4.4,wall:'#f3d894',roof:'#bd8a45',icon:'🥐',zone:'商业街'},
{id:'library',x:16,z:-13,w:8,d:6,h:5.5,wall:'#b4d6d5',roof:'#4e89a0',icon:'📚',zone:'文化区'},
{id:'school',x:17,z:9,w:8.6,d:6,h:5.0,wall:'#edc2af',roof:'#bc6f65',icon:'🏫',zone:'校园区'},
{id:'track',x:16,z:25.2,w:14,d:9.6,h:1.4,wall:'#f6d7b6',roof:'#ba594a',icon:'⚽',zone:'校园区'},
{id:'pool',x:6.6,z:9.25,w:6.8,d:9.4,h:1.25,wall:'#ade3ed',roof:'#2d91a5',icon:'🏊',zone:'校园区'},
{id:'subway',x:-17,z:24,w:8,d:5,h:3.6,wall:'#b9d9c4',roof:'#43876a',icon:'🚇',zone:'交通区'},
{id:'airport',x:19,z:-41,w:11,d:6,h:4.1,wall:'#d2daed',roof:'#687eac',icon:'✈️',zone:'交通区'}
,
{id:'apartment',x:-34,z:-15.5,w:8,d:6,h:8,wall:'#e7c6a4',roof:'#b17d59',icon:'🏢',zone:'住宅区'},
{id:'mall',x:-34,z:7.7,w:11,d:8,h:5.5,wall:'#ebc9dc',roof:'#ac779e',icon:'🛍️',zone:'商业区'},
{id:'hospital',x:55,z:-12,w:10,d:7,h:6,wall:'#d5eee4',roof:'#648f86',icon:'🏥',zone:'医疗区'},
{id:'restaurant',x:-32,z:23,w:8,d:5,h:4,wall:'#f1ce9d',roof:'#b5754f',icon:'🍜',zone:'美食区'},
{id:'hotel',x:55,z:8,w:8,d:6,h:7.4,wall:'#ded8e9',roof:'#857aa8',icon:'🏨',zone:'住宿区'},
{id:'road',x:0,z:13,w:4.7,d:2.3,h:1.9,wall:'#e4bd50',roof:'#b58f30',icon:'🚕',zone:'交通区'},
{id:'street',x:-6.5,z:21,w:7,d:2.3,h:4.5,wall:'#bfe6dc',roof:'#147c83',icon:'🚏',zone:'交通区'},
{id:'plane',x:38,z:-42,w:13,d:10,h:3.9,wall:'#e2eff2',roof:'#5791b3',icon:'✈️',zone:'停机坪'},
{id:'river',x:-4,z:-28.1,w:9,d:5.5,h:1,wall:'#b2e7de',roof:'#258eaa',icon:'🌊',zone:'山景区'},
{id:'mountain',x:0,z:-38,w:16,d:11,h:8.8,wall:'#8db87f',roof:'#6a986d',icon:'⛰️',zone:'山景区'}
].map(b=>({...b,s:b.id==='leisure'?{zh:'游乐园',en:'Amusement park',level:'3D',topic:'摩天轮与秋千'}:scenes.find(z=>z.id===b.id),door:b.id==='sea'?[7,49]:b.id==='beach'?[-12,35.8]:[b.x,b.z+b.d/2+1.2]}));
const decorBuildings=[
{x:28,z:-47.5,w:3.5,d:3.5,h:9.8,wall:'#e1e6df',roof:'#527f90',kind:'tower'},
];
let saved;try{saved=JSON.parse(localStorage.getItem('ec-avatar-v2')||'null')}catch{}
let profile=saved&&typeof saved.name==='string'?{name:saved.name.slice(0,18),hair:[0,1,2].includes(saved.hair)?saved.hair:0,shirt:colors.includes(saved.shirt)?saved.shirt:colors[0],skin:skins.includes(saved.skin)?saved.skin:skins[0]}:null;
let draft={name:'',hair:0,shirt:colors[0],skin:skins[0]},player={x:-12.36,z:-2.94,yaw:0,walk:0,moving:false},camera={x:-12.36,z:-2.94,angle:.39,zoom:.79},route=[],goal=null,targetStore=null,near=null,keys=new Set(),pressedDirs=new Set(),dialogOpen=false,frameTime=0,lastSave=0,frame=0;
try{let p=JSON.parse(localStorage.getItem('ec-position-v2')||'null');if(p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.abs(p.x)<69&&p.z>-59&&p.z<51){player.x=p.x;player.z=p.z;camera.x=p.x;camera.z=p.z}}catch{}
const obstacles=[...stores,...decorBuildings].filter(b=>b.id!=='river').map(b=>({x1:b.x-b.w/2-.55,x2:b.x+b.w/2+.55,z1:b.z-b.d/2-.55,z2:b.z+b.d/2+.5}));obstacles.push({x1:-2.5,x2:2.5,z1:-17.6,z2:-12.4});
function walkable(x,z){return (!Outdoors.water(x,z)||Outdoors.bridge(x))&&x>=-68&&x<=68&&z>=-58&&(z<=42.8||z<=50.6&&x>5.45&&x<8.85)&&!obstacles.some(b=>x>b.x1-.26&&x<b.x2+.26&&z>b.z1-.26&&z<b.z2+.26)}
if(!walkable(player.x,player.z)){player.x=0;player.z=5;camera.x=0;camera.z=5}
function save(){if(profile){try{localStorage.setItem('ec-avatar-v2',JSON.stringify(profile));localStorage.setItem('ec-position-v2',JSON.stringify({x:player.x,z:player.z}))}catch{}}}
function tint(hex,k){let n=parseInt(hex.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,'0')).join('')}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function makeView(c,cx,cz,yaw,scale,anchor=.57){
 const responsive=c===canvas||c===sceneCan;const W=responsive?c.clientWidth:c.width,H=responsive?c.clientHeight:c.height,d=responsive?Math.min(window.devicePixelRatio||1,1.7):1;
 if(responsive&&(c.width!==Math.round(W*d)||c.height!==Math.round(H*d))){c.width=Math.round(W*d);c.height=Math.round(H*d)}
 const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);const co=Math.cos(yaw),si=Math.sin(yaw),tilt=.55;
 const project=(x,y,z)=>{const X=x-cx,Z=z-cz;return [W/2+(X*co-Z*si)*scale,H*anchor+((X*si+Z*co)*tilt-y)*scale]};
 const unproject=(u,v)=>{const sx=(u-W/2)/scale, dep=(v-H*anchor)/(scale*tilt);return [cx+sx*co+dep*si,cz-sx*si+dep*co]};
 const faces=[];let faceOwner=null;const depth=p=>(p[0]-cx)*si+(p[2]-cz)*co+p[1]*.62;
 function face(p,col){let pts=p.map(q=>project(...q));let x=pts.map(q=>q[0]),y=pts.map(q=>q[1]);if(Math.max(...x)<-100||Math.min(...x)>W+100||Math.max(...y)<-100||Math.min(...y)>H+100)return;
   let A=p[1].map((v,i)=>v-p[0][i]),B=p[2].map((v,i)=>v-p[0][i]);let n=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];
   let dot=n[0]*si+n[1]*tilt+n[2]*co;if(dot<=0)return;
   let l=Math.hypot(...n)||1;let sh=clamp(.82+(n[1]*.22-n[0]*.1+n[2]*.06)/l,.65,1.13);
   faces.push({pts,owner:faceOwner,col:tint(col,sh),dep:p.reduce((s,v)=>s+depth(v),0)/p.length})
 }
 function flat(p,col){let pts=p.map(v=>project(...v));g.beginPath();g.moveTo(...pts[0]);for(const a of pts.slice(1))g.lineTo(...a);g.closePath();g.fillStyle=col;g.fill()}
 function box(x,y,z,w,h,d,col,ry=0){let a=Math.cos(ry),b=Math.sin(ry);function p(X,Y,Z){return[x+X*a-Z*b,y+Y,z+X*b+Z*a]}let A=p(-w/2,0,-d/2),B=p(w/2,0,-d/2),C=p(w/2,0,d/2),D=p(-w/2,0,d/2),E=p(-w/2,h,-d/2),F=p(w/2,h,-d/2),G=p(w/2,h,d/2),H=p(-w/2,h,d/2);
 face([E,H,G,F],col);if(h>3&&w>3&&d>3){let ny=Math.ceil(h/1.4);for(let i=0;i<ny;i++){let lo=h*i/ny,hi=h*(i+1)/ny;let corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];for(let f=0;f<4;f++){let a=corners[f],b=corners[(f+1)%4],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2.4);for(let j=0;j<n;j++){let q=j/n,r=(j+1)/n,u=[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q],v=[a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r];face([p(u[0],lo,u[1]),p(u[0],hi,u[1]),p(v[0],hi,v[1]),p(v[0],lo,v[1])],col)}}}}else{face([A,E,F,B],col);face([B,F,G,C],col);face([C,G,H,D],col);face([D,H,E,A],col);}}
 function ellipsoid(x,y,z,rx,ry,rz,col,rot=0,segments=9,rings=5){let co=Math.cos(rot),si=Math.sin(rot);const pt=(i,j)=>{let a=i/rings*Math.PI,b=j/segments*Math.PI*2;let X=rx*Math.sin(a)*Math.cos(b),Z=rz*Math.sin(a)*Math.sin(b);return[x+X*co-Z*si,y+ry*Math.cos(a),z+X*si+Z*co]};for(let i=0;i<rings;i++)for(let j=0;j<segments;j++){let A=pt(i,j),B=pt(i,j+1),C=pt(i+1,j+1),D=pt(i+1,j);let fill=typeof col==='function'?col(i,j):col;if(i===0)face([A,C,D],fill);else if(i===rings-1)face([A,B,D],fill);else face([A,B,C,D],fill)}}
 function roof(x,z,y,w,d,rh,col){let A=[x-w/2,y,z-d/2],B=[x+w/2,y,z-d/2],C=[x+w/2,y,z+d/2],D=[x-w/2,y,z+d/2],E=[x-w/2,y+rh,z],F=[x+w/2,y+rh,z];face([A,E,F,B],col);face([C,F,E,D],col);face([B,F,C],col);face([D,E,A],col)}
 function flush(){faces.sort((a,b)=>a.dep-b.dep);for(let o of faces){g.beginPath();g.moveTo(...o.pts[0]);for(let p of o.pts.slice(1))g.lineTo(...p);g.closePath();g.fillStyle=o.col;g.fill();g.strokeStyle=o.col;g.lineWidth=.3;g.stroke()}if(c===sceneCan)faces.length=0}
 function circle(x,z,y,r,col){let p=[];for(let i=0;i<24;i++){let a=i/24*Math.PI*2;p.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r])}flat(p,col)}
 function visible(x,z,pad=8){const p=project(x,0,z);return p[0]>-pad*scale&&p[0]<W+pad*scale&&p[1]>-pad*scale&&p[1]<H+pad*scale}
 // Test the actual visible polygons, using the same front-to-back order as the painted scene.
 function pickStore(x,y){for(let i=faces.length-1;i>=0;i--){const f=faces[i];let hit=false;for(let j=0,k=f.pts.length-1;j<f.pts.length;k=j++){let [ax,ay]=f.pts[j],[bx,by]=f.pts[k];if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)hit=!hit}if(hit)return f.owner?.id?f.owner:null}
   const [X,Z]=unproject(x,y);
   return stores.find(b=>b.id==='river'?Outdoors.water(X,Z)&&!Outdoors.bridge(X):['track','pool'].includes(b.id)&&Math.abs(X-b.x)<=b.w/2&&Math.abs(Z-b.z)<=b.d/2)||null
 }
 function setOwner(owner){faceOwner=owner}
 return {W,H,g,project,unproject,box,ellipsoid,face,roof,flat,flush,circle,visible,scale,pickStore,setOwner}
}
function rect(v,x,z,w,d,col,y=0){v.flat([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],col)}
function shadow(v,x,z,w,d){v.flat(Array.from({length:16},(_,i)=>[x+Math.cos(i/16*Math.PI*2)*w,.03,z+Math.sin(i/16*Math.PI*2)*d]),'#739c70')}
function tree(v,x,z,k=1,kind=0){if(!v.visible(x,z,5))return;shadow(v,x+.1,z+.1,k*.92,k*.7);v.box(x,0,z,.22*k,1.65*k,.22*k,'#a57c51');if(kind===1){v.ellipsoid(x,2*k,z,.83*k,1.15*k,.83*k,'#6ba36a',0,7,4);v.ellipsoid(x,2.75*k,z,.59*k,.76*k,.58*k,'#8bb679',0,7,4)}else{v.ellipsoid(x,2.05*k,z,1.05*k,1.25*k,.9*k,'#75a963',0,8,5);v.ellipsoid(x-.36*k,1.95*k,z+.16*k,.7*k,.82*k,.67*k,'#9ec67e',0,7,4)}}
function person(v,x,z,appearance,dir=0,walk=0,moving=false,scale=1){const {shirt,skin,hair}=appearance;let co=Math.cos(dir),si=Math.sin(dir);let p=(X,Z)=>[x+(X*co-Z*si)*scale,z+(X*si+Z*co)*scale];let box=(X,Y,Z,w,h,d,c,angle=0)=>{let q=p(X,Z);v.box(q[0],Y*scale,q[1],w*scale,h*scale,d*scale,c,dir+angle)};let ball=(X,Y,Z,rx,ry,rz,c)=>{let q=p(X,Z);v.ellipsoid(q[0],Y*scale,q[1],rx*scale,ry*scale,rz*scale,c,dir,9,5)};let swing=moving?Math.sin(walk)*.18:0;let bob=moving?Math.abs(Math.sin(walk))*.045:0;
 shadow(v,x,z,.42*scale,.28*scale);for(let s of [-1,1]){let zz=s*swing;box(s*.19,.07,zz,.27,.33,.32,'#43566a');box(s*.19,0,zz+.07,.30,.13,.43,'#f4e5cc')}
 ball(0,.78+bob,0,.45,.45,.31,shirt);for(let s of [-1,1]){ball(.44*s,.79+bob,-s*swing,.15,.27,.16,shirt);ball(.46*s,.57+bob,-s*swing+.04,.12,.14,.12,skin)}box(0,1.08,0,.23,.21,.22,skin);ball(0,1.53+bob,0,.43,.48,.39,(i,j)=>i<2||(hair===1&&i<4&&j>=5)?(hairs[hair]||hairs[0]):skin);if(hair===1){ball(0,1.28+bob,-.33,.30,.33,.14,hairs[hair])}if(hair===2){ball(0,1.98+bob,-.06,.48,.16,.43,'#e9c66d');box(0,1.88+bob,.28,.57,.09,.35,'#e9c66d')}
 for(let s of [-1,1])ball(s*.145,1.53+bob,.36,.055,.07,.035,'#3b3432');ball(0,1.38+bob,.383,.075,.025,.018,'#ae655c');box(0,.70,-.32,.55,.53,.19,tint(shirt,.78));}
const npc=[{x:-6,z:-4,shirt:'#d98c77',skin:skins[1],hair:1,speed:.7},{x:10,z:-4,shirt:'#93a8d0',skin:skins[2],hair:0,speed:.53},{x:-8,z:13,shirt:'#e0bb65',skin:skins[0],hair:2,speed:.48},{x:11,z:-8,shirt:'#78a98a',skin:skins[0],hair:0,speed:.6}];
const spring=springTown({canvas,stores,decorBuildings,npc,player,camera,mini});
function sceneRender(t){currentView=spring.render(t,profile||draft,route,goal);if(pointerPosition)updateCanvasCursor()}
let currentView=null,pointerPosition=null;
function updateCanvasCursor(){let hovered=pointerPosition&&currentView&&!dialogOpen?currentView.pickStore(...pointerPosition):null;canvas.style.cursor=hovered?'pointer':'crosshair';}
function canvasPoint(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}

const avatarPreview=spring.portrait,miniDraw=spring.map;
const keyOf=(x,z)=>x+','+z;
function findPath(x,z,tx,tz){let sx=Math.round(x),sz=Math.round(z),gx=Math.round(tx),gz=Math.round(tz);if(!walkable(gx,gz)){let best=Infinity;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(walkable(gx+i,gz+j)&&i*i+j*j<best){best=i*i+j*j;tx=gx+i;tz=gz+j}gx=Math.round(tx);gz=Math.round(tz)}if(!walkable(gx,gz))return [];
 let start=keyOf(sx,sz),dest=keyOf(gx,gz),open=[{x:sx,z:sz,g:0,f:Math.hypot(gx-sx,gz-sz),key:start}],cost=new Map([[start,0]]),parents=new Map(),closed=new Set();
 while(open.length){let k=0;for(let i=1;i<open.length;i++)if(open[i].f<open[k].f)k=i;let a=open.splice(k,1)[0];if(closed.has(a.key))continue;closed.add(a.key);if(a.key===dest){let out=[];let q=dest;while(q!==start){out.push(q.split(',').map(Number));q=parents.get(q);if(!q)return []}out.reverse();if(walkable(tx,tz))out.push([tx,tz]);return out}
 for(let dx of [-1,0,1])for(let dz of [-1,0,1]){if(!dx&&!dz)continue;let X=a.x+dx,Z=a.z+dz,K=keyOf(X,Z);if(!walkable(X,Z)||closed.has(K)||(dx&&dz&&(!walkable(a.x+dx,a.z)||!walkable(a.x,a.z+dz))))continue;let g=a.g+Math.hypot(dx,dz);if(g>=(cost.get(K)??Infinity))continue;cost.set(K,g);parents.set(K,a.key);open.push({x:X,z:Z,key:K,g,f:g+Math.hypot(gx-X,gz-Z)})}
 }return []
}
function moveTo(x,z,b=null){if(dialogOpen||!profile)return;let t=[clamp(x,-67,67),clamp(z,-57,50)];route=findPath(player.x,player.z,...t);goal=route.length?route[route.length-1]:null;targetStore=b;keys.clear();pressedDirs.clear();if(!goal&&!b){toast('这里不能前往，请选择道路。')}}
function navigate(b){if(dialogOpen||!profile)return;Q('destination-panel').hidden=true;enter(b)}
function enter(b,lesson){if(!b||!profile)return;route=[];goal=null;targetStore=null;keys.clear();pressedDirs.clear();pointerPosition=null;canvas.style.cursor='crosshair';player.x=b.door[0];player.z=b.door[1];save();if(b.id==='leisure'){camera.zoom=1.12;camera.angle=0;return openFair(spring.drawFair)}openLesson(lesson||b.s)}
window.jumpToLesson=l=>enter(stores.find(b=>b.id===l.placeId),l);
for(let b of stores){const el=document.createElement('button');el.className='world-label';el.innerHTML='<span class="world-label-icon">'+b.icon+'</span><span>'+b.s.zh+'<small>'+b.s.en+'</small></span>';el.onclick=()=>navigate(b);Q('world-labels').appendChild(el);b.label=el;
 let c=document.createElement('button');c.className='place-card';c.dataset.id=b.id;c.innerHTML='<span class="place-icon" style="background:'+b.wall+'">'+b.icon+'</span><b>'+b.s.zh+'</b><small>'+b.s.en+' · '+b.s.level+'</small><span class="topic">'+b.s.topic+'</span>';c.onclick=()=>navigate(b);Q('cards').appendChild(c)}
window.updateWorldProgress=()=>{Q('playerStars').textContent='★ '+completedCount()+' / '+allLessons.length;for(let b of stores){b.label.querySelector('small').textContent=b.s.en+(placeCompleted(b.id)?' · ✓':'')}};updateProgress();
function updateUI(){near=stores.find(b=>Math.hypot(player.x-b.door[0],player.z-b.door[1])<2.15)||null;}
function tick(t){requestAnimationFrame(tick);let dt=Math.min(.12,(t-(frameTime||t))/1000);frameTime=t;if(Q('town').hidden||!canvas.clientWidth)return;let sx=0,sy=0;if(!dialogOpen&&profile){if(keys.has('w')||keys.has('arrowup')||pressedDirs.has('up'))sy--;if(keys.has('s')||keys.has('arrowdown')||pressedDirs.has('down'))sy++;if(keys.has('a')||keys.has('arrowleft')||pressedDirs.has('left'))sx--;if(keys.has('d')||keys.has('arrowright')||pressedDirs.has('right'))sx++}
 let dx=0,dz=0,speed=keys.has('shift')?7.2:5.6;
 if(sx||sy){route=[];goal=null;targetStore=null;let c=Math.cos(camera.angle),s=Math.sin(camera.angle),l=Math.hypot(sx,sy);sx/=l;sy/=l;dx=sx*c+sy*s;dz=-sx*s+sy*c}
 else if(route.length&&!dialogOpen){let p=route[0],X=p[0]-player.x,Z=p[1]-player.z,l=Math.hypot(X,Z);if(l<.19){route.shift();if(!route.length){goal=null;targetStore=null}}else{dx=X/l;dz=Z/l;speed=Math.min(speed,l/Math.max(dt,.001))}}
 player.moving=false;if(dx||dz){let nx=player.x+dx*dt*speed,nz=player.z+dz*dt*speed;if(walkable(nx,player.z)){player.x=nx;player.moving=true}if(walkable(player.x,nz)){player.z=nz;player.moving=true}player.yaw=Math.atan2(-dx,dz);if(player.moving)player.walk+=dt*9.4}
 camera.x+=(player.x-camera.x)*Math.min(1,dt*5);camera.z+=(player.z-camera.z)*Math.min(1,dt*5);sceneRender(t);if(frame++%8===0){miniDraw();updateUI()}if(t-lastSave>3000){save();lastSave=t}}
function applyAvatar(){if(!profile)return;Q('playerName').textContent=profile.name;avatarPreview(Q('profileAvatar'),profile,true)}
function renderChoices(){let hc=Q('hairChoices');hc.textContent='';['短发','长发','帽子'].forEach((a,i)=>{let b=document.createElement('button');b.type='button';b.textContent=a;b.className=draft.hair===i?'selected':'';b.onclick=()=>{draft.hair=i;renderChoices()};hc.appendChild(b)});for(let [id,arr,prop] of [['shirtChoices',colors,'shirt'],['skinChoices',skins,'skin']]){let el=Q(id);el.textContent='';for(let c of arr){let b=document.createElement('button');b.type='button';b.style.background=c;b.className=c===draft[prop]?'selected':'';b.setAttribute('aria-label',prop==='shirt'?'服装颜色':'肤色');b.onclick=()=>{draft[prop]=c;renderChoices()};el.appendChild(b)}}avatarPreview(Q('avatarPreview'),draft)}
function showCreator(){dialogOpen=true;keys.clear();route=[];goal=null;targetStore=null;draft=profile?{...profile}:{name:'',hair:0,shirt:colors[0],skin:skins[0]};Q('nickname').value=draft.name;Q('cancelAvatar').hidden=!profile;Q('avatarDialog').showModal();requestAnimationFrame(renderChoices)}
Q('avatarForm').onsubmit=e=>{e.preventDefault();draft.name=Q('nickname').value.trim().slice(0,18)||'小小旅行家';profile={...draft};save();applyAvatar();Q('avatarDialog').close();dialogOpen=false;canvas.focus()};Q('cancelAvatar').onclick=()=>{Q('avatarDialog').close();dialogOpen=false};Q('avatarDialog').addEventListener('cancel',e=>{if(!profile)e.preventDefault();else dialogOpen=false});Q('editAvatar').closest('.profile-card').onclick=showCreator;Q('destToggle').onclick=()=>Q('destination-panel').hidden=!Q('destination-panel').hidden;Q('closeDest').onclick=()=>Q('destination-panel').hidden=true;
canvas.tabIndex=0;canvas.addEventListener('pointermove',e=>{pointerPosition=canvasPoint(e);updateCanvasCursor()});canvas.addEventListener('pointerleave',()=>{pointerPosition=null;canvas.style.cursor='crosshair'});canvas.addEventListener('pointerdown',e=>{if(!currentView||dialogOpen||!profile||e.button!==0)return;let point=canvasPoint(e),b=currentView.pickStore(...point);if(b){navigate(b);return}let [x,z]=currentView.unproject(...point);moveTo(x,z)});
installAtlas(stores,enter,spring.atlas,player);
mini.addEventListener('pointerdown',e=>{let rect=mini.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width*140-70,z=(e.clientY-rect.top)/rect.height*118-60;let b=stores.find(o=>o.id==='river'?Outdoors.water(x,z)&&!Outdoors.bridge(x):Math.abs(o.x-x)<=o.w/2+.5&&Math.abs(o.z-z)<=o.d/2+.5);b?navigate(b):moveTo(x,z)});
// A close-up of the same outdoor landmarks with the two speakers on the near bank or path.
window.drawOutdoorLesson=function(id){
 const W=sceneCan.clientWidth,H=sceneCan.clientHeight;if(!W||!H)return;
 const river=id==='river',pool=id==='pool';
 const scale=Math.min(W/(pool?12.7:16.7),H/(river?10.5:12.4));
 const v=makeView(sceneCan,0,0,pool?1.31:.18,scale,.60),g=v.g;
 const horizon=H*.60-scale*3.54;
 let sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#acdcec');sky.addColorStop(.48,'#fff6d6');sky.addColorStop(1,'#d1e4a6');
 g.fillStyle=sky;g.fillRect(0,0,W,H);
 for(const [x,y,r] of [[.34,.13,.046],[.8,.09,.062],[.62,.18,.028]]){
  g.fillStyle='#fffdf1b5';g.beginPath();g.ellipse(W*x,H*y,W*r,W*r*.27,0,0,Math.PI*2);g.ellipse(W*x,H*y-W*r*.18,W*r*.53,W*r*.38,0,0,Math.PI*2);g.fill()
 }
 g.fillStyle='#a2c77c';g.fillRect(0,horizon,W,H-horizon);
 if(river){
  for(const [x,y,w,c,c2] of [[.17,.046,.48,'#91b8a4','#80aa99'],[.78,.035,.52,'#80af9c','#679987'],[.49,.12,.33,'#74a385','#588a78'],[.94,.19,.25,'#94ba89','#739f72']]){
   const foot=horizon+1;for(const k of [-1,1]){g.fillStyle=k<0?c:c2;g.beginPath();g.moveTo(W*x,H*y);g.lineTo(W*(x+k*w),foot);g.lineTo(W*(x-.064),foot);g.fill()}
  }
  g.fillStyle='#9bbe7b';g.fillRect(0,horizon,W,H-horizon);
 }
 function at(u,depth){return v.unproject(W/2+u*scale,.60*H+depth*.55*scale)}
 function path(z,d,c){
  v.flat([[-30,z],[30,z],[30,z+d],[-30,z+d]].map(([a,b])=>{let [x,t]=at(a,b);return [x,.01,t]}),c)
 }
 if(!river){
  path(-6.6,1.6,'#e7d3ab');

  let angle=pool?-1.31:-.18;
  function block(dx,y,dz,w,h,d,c){
   let [a,b]=at((pool?-1.1:1.6)+dx,-7.55+dz);v.box(a,y,b,w,h,d,c,angle)
  }
  for(let i=-5;i<=5;i++)block(i*.83,0,0,.84,2.1,1.82,'#edc09e');
  v.flush();
  for(let i=-5;i<=5;i++){
   for(const y of [.36,1.27])block(i*.83,y,.93,.54,.59,.06,'#6d9fa6');
   block(i*.83,2.1,0,.84,.21,2.03,'#ad5949')
  }
  v.flush();block(0,0,1,1.47,2.67,.27,'#f9d7ae');v.flush();block(0,2.67,1,1.79,.21,.45,'#a65445');block(0,0,1.16,.92,1.28,.1,'#426b70');
  const [cx,cz]=at(pool?-1.1:1.6,-6.3);v.ellipsoid(cx,2,cz,.46,.45,.08,'#fff5cf',angle,14,8);block(0,1.99,1.36,.046,.28,.04,'#365864');block(.10,1.88,1.36,.22,.045,.04,'#365864')
 }
 for(let i=-7;i<=7;i++){
  const u=i*1.68+.24*Math.cos(i);if(!river&&Math.abs(u-(pool?-1.1:1.6))<4.65)continue;
  let [a,b]=at(u,river?-5.21+.46*Math.sin(2*i):-6.02);
  tree(v,a,b,(river?.77:.88)+.14*Math.sin(i),river?1:Math.abs(i)%2)
 }
 if(river)Outdoors.stream(v,-22,22,x=>-.36+.55*Math.sin(.68*x),x=>2.22+.25*Math.cos(.63*x),[-4.45]);
 else Outdoors[id](v,0,0);
 const front=river?4.25:pool?5.1:5.98;
 path(front-.81,2.08,'#e4cfa4');path(front-.71,1.86,'#efddba');
 for(let j=-8;j<=8;j++)pathTile(j);
 function pathTile(j){

  v.flat([[0,0],[.024,0],[.024,1.85],[0,1.85]].map(([u,t])=>{const [a,b]=at(j*1.5+u,front-.7+t);return [a,.01,b]}),'#d8c59e')
 }
 if(river){
  for(const i of [-1,1]){let [a,b]=at(i*6.8,4.08);tree(v,a,b,1.3,0)}
  for(let i=-16;i<=16;i++){
   const [x,z]=at(i*.46,3.16+.16*Math.cos(i));if(Math.abs(i)<8)continue;
   v.ellipsoid(x,.24,z,.39,.29,.34,i%2?'#5f9e61':'#74ab55',0,7,4);
   v.ellipsoid(x,.52,z,.095,.1,.1,i%2?'#fff3cf':'#f7ad61',0,6,3)
  }
 }
 v.flush();
 for(let i=0;i<2;i++){
  let [a,b]=at((i?1:-1)*(pool?1.8:2.22),front);
  const k=1.4;
  person(v,a,b,{hair:i?1:0,skin:i?skins[1]:skins[0],shirt:i?'#448499':'#dc784e'},(i?.38:-.38)-(pool?1.31:.18),0,false,k);

 }
 v.flush()
};

const movement=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'];document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||Q('town').hidden||dialogOpen||Q('helpDialog').open)return;let k=e.key.toLowerCase();if(movement.includes(k)){e.preventDefault();keys.add(k)}});document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{keys.clear();pressedDirs.clear()});
Q('movePad').querySelectorAll('button').forEach(b=>{let d=b.dataset.dir;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);pressedDirs.add(d);b.classList.add('held')});let release=()=>{pressedDirs.delete(d);b.classList.remove('held')};b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('lostpointercapture',release)});
Q('worldZoomIn').onclick=()=>camera.zoom=clamp(camera.zoom+.15,.25,1.65);Q('worldZoomOut').onclick=()=>camera.zoom=clamp(camera.zoom-.15,.25,1.65);Q('worldRotate').onclick=()=>camera.angle=(camera.angle+Math.PI/4)%(Math.PI*2);Q('centerHome').onclick=()=>moveTo(0,5);canvas.addEventListener('wheel',e=>{e.preventDefault();camera.zoom=clamp(camera.zoom-e.deltaY*.001,.25,1.65)},{passive:false});window.gameRefresh=()=>{keys.clear();pressedDirs.clear();camera.x=player.x;camera.z=player.z;updateUI();miniDraw()};window.addEventListener('resize',()=>{if(profile)applyAvatar();if(dialogOpen)renderChoices()});window.addEventListener('pagehide',save);if(!profile)profile={...draft,name:'小小旅行家'};applyAvatar();miniDraw();updateUI();requestAnimationFrame(tick);
})();

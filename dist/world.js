/* EnchantChinese: an original, walkable, offline-capable 3D town. */
(()=>{
const Q=id=>document.getElementById(id), canvas=Q('world'),ctx=canvas.getContext('2d'),mini=Q('minimap'),mctx=mini.getContext('2d');
const colors=['#537fa3','#e58b67','#8db36d','#b18dc8','#eecc73','#527d6f'],skins=['#f4cbaa','#d9a57f','#b97e58','#8d583d'],hairs=['#4d3932','#6e5035','#333c38'];
const stores=[
{id:'cafe',x:-17,z:-10,w:7,d:5,h:4.9,wall:'#f3d3ac',roof:'#bd664d',icon:'☕',zone:'商业街'},
{id:'bakery',x:-17,z:9,w:7,d:5,h:4.4,wall:'#f3d894',roof:'#bd8a45',icon:'🥐',zone:'商业街'},
{id:'library',x:16,z:-13,w:8,d:6,h:5.5,wall:'#b4d6d5',roof:'#4e89a0',icon:'📚',zone:'文化区'},
{id:'school',x:17,z:9,w:10,d:6,h:5.0,wall:'#edc2af',roof:'#bc6f65',icon:'🏫',zone:'校园区'},
{id:'subway',x:-17,z:24,w:8,d:5,h:3.6,wall:'#b9d9c4',roof:'#43876a',icon:'🚇',zone:'交通区'},
{id:'airport',x:19,z:-41,w:11,d:6,h:4.1,wall:'#d2daed',roof:'#687eac',icon:'✈️',zone:'交通区'}
,
{id:'apartment',x:-32,z:-17,w:8,d:7,h:8,wall:'#e7c6a4',roof:'#b17d59',icon:'🏢',zone:'住宅区'},
{id:'mall',x:-32,z:7,w:10,d:8,h:5.5,wall:'#ebc9dc',roof:'#ac779e',icon:'🛍️',zone:'商业区'},
{id:'hospital',x:32,z:-13,w:10,d:7,h:6,wall:'#d5eee4',roof:'#648f86',icon:'🏥',zone:'医疗区'},
{id:'restaurant',x:-32,z:23,w:8,d:5,h:4,wall:'#f1ce9d',roof:'#b5754f',icon:'🍜',zone:'美食区'},
{id:'hotel',x:32,z:9,w:8,d:6,h:7.4,wall:'#ded8e9',roof:'#857aa8',icon:'🏨',zone:'住宿区'},
{id:'road',x:0,z:13,w:4.7,d:2.3,h:1.9,wall:'#e4bd50',roof:'#b58f30',icon:'🚕',zone:'交通区'},
{id:'street',x:-8,z:21,w:3.8,d:2.3,h:2.5,wall:'#e4c684',roof:'#587d70',icon:'🚏',zone:'交通区'},
{id:'plane',x:38,z:-42,w:13,d:10,h:3.9,wall:'#e2eff2',roof:'#5791b3',icon:'✈️',zone:'停机坪'},
{id:'mountain',x:0,z:-38,w:16,d:11,h:8.8,wall:'#8db87f',roof:'#6a986d',icon:'⛰️',zone:'山景区'}
].map(b=>({...b,s:scenes.find(z=>z.id===b.id),door:[b.x,b.z+b.d/2+1.2]}));
const decorBuildings=[
{x:-40,z:-5,w:4,d:4,h:3.9,wall:'#f4dcb6',roof:'#b87652'},
{x:28,z:-47.5,w:3.5,d:3.5,h:9.8,wall:'#e1e6df',roof:'#527f90',kind:'tower'},
{x:-42,z:16,w:4,d:5,h:3.7,wall:'#c9ddcd',roof:'#6d9a87'}
];
let saved;try{saved=JSON.parse(localStorage.getItem('ec-avatar-v2')||'null')}catch{}
let profile=saved&&typeof saved.name==='string'?{name:saved.name.slice(0,18),hair:[0,1,2].includes(saved.hair)?saved.hair:0,shirt:colors.includes(saved.shirt)?saved.shirt:colors[0],skin:skins.includes(saved.skin)?saved.skin:skins[0]}:null;
let draft={name:'',hair:0,shirt:colors[0],skin:skins[0]},player={x:0,z:5,yaw:0,walk:0,moving:false},camera={x:0,z:5,angle:.56,zoom:.82},route=[],goal=null,targetStore=null,near=null,keys=new Set(),pressedDirs=new Set(),dialogOpen=false,frameTime=0,lastSave=0,frame=0;
try{let p=JSON.parse(localStorage.getItem('ec-position-v2')||'null');if(p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.abs(p.x)<47&&p.z>-59&&p.z<42){player.x=p.x;player.z=p.z;camera.x=p.x;camera.z=p.z}}catch{}
const obstacles=[...stores,...decorBuildings].map(b=>({x1:b.x-b.w/2-.55,x2:b.x+b.w/2+.55,z1:b.z-b.d/2-.55,z2:b.z+b.d/2+.5}));obstacles.push({x1:-2.5,x2:2.5,z1:-17.6,z2:-12.4});
function walkable(x,z){return x>=-46&&x<=46&&z>=-58&&z<=41&&!obstacles.some(b=>x>b.x1-.26&&x<b.x2+.26&&z>b.z1-.26&&z<b.z2+.26)}
if(!walkable(player.x,player.z)){player.x=0;player.z=5;camera.x=0;camera.z=5}
function save(){if(profile){try{localStorage.setItem('ec-avatar-v2',JSON.stringify(profile));localStorage.setItem('ec-position-v2',JSON.stringify({x:player.x,z:player.z}))}catch{}}}
function tint(hex,k){let n=parseInt(hex.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,'0')).join('')}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function makeView(c,cx,cz,yaw,scale,anchor=.57){
 const W=c===canvas?c.clientWidth:c.width,H=c===canvas?c.clientHeight:c.height,d=c===canvas?Math.min(window.devicePixelRatio||1,1.7):1;
 if(c===canvas&&(c.width!==Math.round(W*d)||c.height!==Math.round(H*d))){c.width=Math.round(W*d);c.height=Math.round(H*d)}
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
 function flush(){faces.sort((a,b)=>a.dep-b.dep);for(let o of faces){g.beginPath();g.moveTo(...o.pts[0]);for(let p of o.pts.slice(1))g.lineTo(...p);g.closePath();g.fillStyle=o.col;g.fill();g.strokeStyle=o.col;g.lineWidth=.3;g.stroke()}}
 function circle(x,z,y,r,col){let p=[];for(let i=0;i<24;i++){let a=i/24*Math.PI*2;p.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r])}flat(p,col)}
 function visible(x,z,pad=8){const p=project(x,0,z);return p[0]>-pad*scale&&p[0]<W+pad*scale&&p[1]>-pad*scale&&p[1]<H+pad*scale}
 // Test the actual visible polygons, using the same front-to-back order as the painted scene.
 function pickStore(x,y){for(let i=faces.length-1;i>=0;i--){const f=faces[i];let hit=false;for(let j=0,k=f.pts.length-1;j<f.pts.length;k=j++){let [ax,ay]=f.pts[j],[bx,by]=f.pts[k];if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)hit=!hit}if(hit)return f.owner?.id?f.owner:null}return null}
 function setOwner(owner){faceOwner=owner}
 return {W,H,g,project,unproject,box,ellipsoid,face,roof,flat,flush,circle,visible,scale,pickStore,setOwner}
}
function rect(v,x,z,w,d,col,y=0){v.flat([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],col)}
function shadow(v,x,z,w,d){v.flat(Array.from({length:16},(_,i)=>[x+Math.cos(i/16*Math.PI*2)*w,.03,z+Math.sin(i/16*Math.PI*2)*d]),'#739c70')}
function car(v,x,z,color='#e9ba46',taxi=false){if(!v.visible(x,z,5))return;shadow(v,x,z,2.4,1.25);v.box(x,.34,z,4.1,.60,1.75,color);v.box(x+.03,.94,z,2.15,.72,1.57,'#83a9b0');v.box(x+.03,1.63,z,2.24,.13,1.65,color);for(let xx of [-1.35,1.35])for(let zz of [-.84,.84])v.ellipsoid(x+xx,.40,z+zz,.42,.42,.20,'#414c50',0,8,5);for(let zz of [-.55,.55])v.box(x+2.08,.5,z+zz,.10,.22,.35,'#fff1be');if(taxi)v.box(x,1.78,z,.75,.21,.52,'#f6efbd')}
function aircraft(v,b){let {x,z}=b;v.flat(Array.from({length:24},(_,i)=>[x+Math.cos(i/24*Math.PI*2)*6.5,.041,z+Math.sin(i/24*Math.PI*2)*2.9]),'#89999c');v.box(x,.85,z,10.4,1.7,1.85,'#e6f0ee');v.ellipsoid(x+5.0,1.68,z,1.45,.86,.92,'#e7f1ef',0,10,6);v.ellipsoid(x-5.0,1.68,z,1.65,.83,.9,'#d1e3e6',0,10,6);for(let zz of [-1,1]){v.box(x-.6,1.08,z+zz*2.55,3.0,.27,3.8,'#c2d9de');v.box(x-3.8,1.5,z+zz*1.65,1.7,.18,2.65,'#80a8ba');v.ellipsoid(x+.4,.85,z+zz*2.45,.85,.40,.40,'#6a9cb6',0,8,5);for(let i=-4;i<=3;i++)v.box(x+i*.97,1.83,z+zz*.94,.33,.25,.05,'#537c9e')}v.box(x-4.3,2.45,z,1.4,2.15,.29,'#638eb4');v.box(x+4.25,2.37,z,.7,.11,1.22,'#739dba');}
function mount(v,b){let {x,z}=b;function peak(cx,cz,w,d,h,col){let a=[cx-w/2,0,cz-d/2],q=[cx+w/2,0,cz-d/2],c=[cx+w/2,0,cz+d/2],e=[cx-w/2,0,cz+d/2],t=[cx-.8,h,cz];v.face([a,t,q],tint(col,.88));v.face([q,t,c],tint(col,.85));v.face([c,t,e],col);v.face([e,t,a],tint(col,1.06))}peak(x-3.2,z-1,9,9,7.2,'#779f78');peak(x+2.2,z,11,10,8.8,'#85ad7f');peak(x+5,z+2,7,6,4.0,'#9abd87');}
function tower(v,b){let {x,z}=b;v.flat(Array.from({length:16},(_,i)=>[x+Math.cos(i/16*Math.PI*2)*2.4,.04,z+Math.sin(i/16*Math.PI*2)*2.3]),'#97a4a4');v.box(x,0,z,3.5,.32,3.5,'#c6cbc4');v.box(x,.32,z,1.57,7.2,1.65,'#dfe6df');v.box(x,1.1,z+.85,.63,.95,.12,'#728d91');for(let y of [2.8,4.5,6.2])v.box(x,y,z+.86,.42,.55,.09,'#8aaeb5');v.box(x,7.3,z,2.8,.4,2.8,'#879da1');v.box(x,7.7,z,3.1,1.2,3.1,'#6d9ead');for(let i of [-1,0,1]){v.box(x+i*.95,7.75,z+1.58,.06,1.1,.07,'#e5eeea');v.box(x+1.58,7.75,z+i*.95,.07,1.1,.06,'#e5eeea')}v.box(x,8.9,z,3.45,.3,3.45,'#4e7684');v.box(x,9.2,z,1.8,.22,1.8,'#dce7de');v.box(x,9.42,z,.13,1.25,.13,'#597881');v.box(x,10.4,z,.86,.09,.09,'#e7cc72');}
function aviationGround(v){rect(v,30,-43,34,28,'#c1c7c1',.034);rect(v,39,-42,16,13,'#a9b6b9',.036);rect(v,30,-53,33,6,'#747f83',.037);for(let x=15;x<=45;x+=3)rect(v,x,-53,1.45,.13,'#f6f4df',.039);for(let x of [14.3,45.7])for(let z=-55;z<-50;z+=.55)rect(v,x,z,.5,.21,'#f3eddb',.039);rect(v,38,-49,12,1.8,'#a4b1b3',.038);rect(v,38,-49,10,.12,'#edce6c',.04);rect(v,38,-42,.13,10,'#edce6c',.04);for(let x of [31,45])rect(v,x,-42,.13,11,'#f4efcf',.04);rect(v,19,-36,12,1.3,'#d8ddd3',.04);for(let x=14;x<=24;x+=1.2)rect(v,x,-35.9,.56,.95,'#f3f0df',.042);}
function metroEntrance(v,b){
 let {x,z}=b; const blue='#327c83',metal='#b9cbd0';
 // A street-level, open stairwell. The rear canopy marks the platform access.
 v.box(x,.025,z,7.5,.10,5.5,'#d4d8d1');
 v.box(x,-1.1,z,5.4,.045,4.5,'#3b5054');
 for(let i=0;i<9;i++)v.box(x,.15-i*.088,z+1.94-i*.46,5.05,.12,.47,i%2?'#b8c1c0':'#ced2cc');
 v.box(x,.12,z-2.12,5.05,.68,.25,'#253f46');
 for(let k of [-1,1]){
  v.box(x+k*2.85,.12,z, .48,.72,4.85,'#c3d1cd');
  v.box(x+k*2.85,.84,z,.48,.12,4.85,blue);
  for(let q of [-1.8,.0,1.8])v.box(x+k*2.85,.91,z+q,.095,.57,.095,metal);
  v.box(x+k*2.85,1.42,z,.11,.12,4.4,metal);
  v.box(x+k*3.15,.12,z-1.75,.22,2.73,.23,blue);
  v.box(x+k*3.15,.12,z-.30,.22,2.73,.23,blue);
 }
 v.box(x,2.82,z-1.02,6.7,.22,2.5,blue);
 v.box(x,2.58,z+.26,6.7,.49,.19,'#245f72');
 v.box(x+3.65,.13,z+2.11,.17,2.1,.17,blue);
 v.box(x+3.65,2.05,z+2.11,.72,.74,.36,'#245f72');
}
function pickupStop(v,b){
 let {x,z}=b;
 v.box(x,.03,z,3.9,.15,2.5,'#d6d2be');
 for(let k of [-1,1])v.box(x+k*1.67,.18,z-.6,.17,2.3,.17,'#547d72');
 v.box(x,2.48,z,3.95,.23,2.45,'#557d72');
 v.box(x,.18,z-.75,3.45,1.62,.11,'#94b8b9');
 v.box(x,.58,z+.10,2.9,.18,.62,'#d9a76a');
 v.box(x-1.13,.18,z+.10,.20,.40,.4,'#58766d');v.box(x+1.13,.18,z+.10,.20,.40,.4,'#58766d');
 v.box(x+2.13,.15,z+.65,.13,2.34,.13,'#4d6c63');
 v.box(x+2.13,2.15,z+.65,.63,.60,.20,'#dcac55');
}
function model(v,b){let {x,z,w,d,h,wall,roof}=b;if(!v.visible(x,z,14))return;if(b.kind==='tower'){tower(v,b);return}if(b.id==='road'){car(v,x,z,'#e4b94c',true);return}if(b.id==='subway'){metroEntrance(v,b);return}if(b.id==='street'){pickupStop(v,b);return}if(b.id==='plane'){aircraft(v,b);return}if(b.id==='mountain'){mount(v,b);return}let base=.26;shadow(v,x+.3,z+.5,w*.6,d*.63);v.box(x,0,z,w+.4,.25,d+.4,'#d6cfad');v.box(x,base,z,w,h,d,wall);v.box(x,base+h,z,w+.44,.24,d+.44,roof);
 if(b.id==='subway'||b.id==='airport'||b.id==='library'){v.box(x,base+h+.24,z,w*.7,.28,d*.68,roof)}
 else{v.roof(x,z,base+h+.23,w+.66,d+.64,1.15,roof);v.box(x+w*.27,base+h+.75,z-d*.2,.5,.9,.5,tint(roof,.9))}
 let f=z+d/2+.055;
 v.box(x,base,f,1.35,2.42,.14,'#416c65');v.box(x,base+.25,f+.12,1.08,1.9,.095,'#83b7b3');v.box(x,base+.65,f+.19,.045,1.5,.05,'#dae9d5');
 for(let side of [-1,1]){let px=x+side*(w*.31);v.box(px,base+.68,f,w*.22,1.56,.15,'#fbecce');v.box(px,base+.83,f+.12,w*.19,1.24,.11,'#78aeb7');v.box(px,base+.83,f+.20,.07,1.24,.08,'#eaf4e7');v.box(px,base+1.4,f+.20,w*.19,.07,.08,'#eaf4e7');}
 if(h>=4.8){for(let side of [-1,0,1]){let px=x+side*(w*.31);v.box(px,base+3.15,f,w*.18,1.0,.13,'#f8eecf');v.box(px,base+3.25,f+.12,w*.15,.8,.10,'#80b0b8')}}
 for(let side of [-1,1])for(let j=0;j<2;j++){let pz=z+(j-.5)*d*.46;v.box(x+side*(w/2+.05),base+.9,pz,.1,1.3,d*.25,'#f2e9d1');v.box(x+side*(w/2+.12),base+1,pz,.07,1.1,d*.20,'#7cabb2')}
 // canopy / shop signs and distinctive architecture
 if(b.id==='cafe'||b.id==='bakery'){for(let j=0;j<9;j++)v.box(x-w*.46+(j+.5)*w*.92/9,base+2.53,f+.41,w*.92/9,.17,.85,j%2?'#fff1d9':roof);v.box(x,base+2.75,f+.05,w*.55,.49,.17,roof);v.box(x-w*.42,base,f+.72,.56,.53,.56,'#b47756');v.ellipsoid(x-w*.42,base+.71,f+.72,.39,.43,.39,'#76aa65')}
 if(b.id==='library'){for(let i=-1;i<=1;i++)v.box(x+i*w*.36,base,f+.30,.24,3.25,.29,'#f4edcf');v.roof(x,z+d*.42,base+h+.3,w*.84,1.15,.7,roof)}
 if(b.id==='school'){v.box(x,base+h+.3,z,2.9,1.4,2.0,wall);v.roof(x,z,base+h+1.7,3.15,2.25,.7,roof);v.box(x,base+h+.65,z+1.06,.93,.93,.12,'#fff0bf');v.box(x,base+h+1.04,z+1.15,.05,.34,.04,'#786b5c')}
 if(b.id==='subway'){v.box(x-w*.33,base+h+.42,z-d*.23,.15,1.2,.15,roof);v.box(x-w*.33,base+h+1.55,z-d*.23,.87,.74,.42,'#e5efe0');v.box(x,base+2.67,f+.14,w*.69,.45,.13,roof)}
 if(b.id==='airport'){for(let i=-2;i<=2;i++){v.box(x+i*1.8,base+2.55,f,1.6,.86,.16,'#6d9eab');v.box(x+i*1.8,base+2.55,f+.15,.06,.86,.08,'#dcebe7')}v.box(x,base+2.5,f+.5,w*.62,.16,1.45,'#6e8da9');v.box(x,base+h+.28,z,w*.55,.34,d*.71,'#b6cbd5');}

 if(b.id==='apartment'||b.id==='hotel'){for(let y=4.6;y<h-.55;y+=1.35)for(let j=-1;j<=1;j++){v.box(x+j*w*.3,base+y,f,w*.17,.85,.18,'#f5e8c9');v.box(x+j*w*.3,base+y+.10,f+.12,w*.14,.65,.1,'#80a8b6')}}
 if(b.id==='hospital'){v.box(x,base+h+.3,z,2,.2,1.3,'#f6f2e6');v.box(x,base+2.7,f+.16,1.5,1.5,.18,'#f4f7e9');v.box(x,base+2.95,f+.3,1.25,.48,.14,'#c96666');v.box(x,base+2.57,f+.3,.48,1.25,.14,'#c96666')}
 if(b.id==='mall'){v.box(x,base+.2,f+.18,w*.49,2.8,.13,'#7eafb7');v.box(x,base+3.15,f+.3,w*.65,.56,.30,'#a76b8e')}
 if(b.id==='restaurant'){for(let j=0;j<9;j++)v.box(x-w*.44+(j+.5)*w*.88/9,base+2.53,f+.41,w*.88/9,.17,.85,j%2?'#fff0d1':roof)}
 if(!b.id){v.box(x,base+2.55,f,.9,.22,.7,roof);}
}
function tree(v,x,z,k=1,kind=0){if(!v.visible(x,z,5))return;shadow(v,x+.1,z+.1,k*.92,k*.7);v.box(x,0,z,.22*k,1.65*k,.22*k,'#a57c51');if(kind===1){v.ellipsoid(x,2*k,z,.83*k,1.15*k,.83*k,'#6ba36a',0,7,4);v.ellipsoid(x,2.75*k,z,.59*k,.76*k,.58*k,'#8bb679',0,7,4)}else{v.ellipsoid(x,2.05*k,z,1.05*k,1.25*k,.9*k,'#75a963',0,8,5);v.ellipsoid(x-.36*k,1.95*k,z+.16*k,.7*k,.82*k,.67*k,'#9ec67e',0,7,4)}}
function bench(v,x,z,rot=0){if(!v.visible(x,z,3))return;v.box(x,.08,z,1.8,.12,.58,'#688471',rot);v.box(x,.2,z,1.65,.32,.14,'#8d7250',rot);v.box(x,.5,z,1.9,.16,.65,'#bd9563',rot);let X=x+Math.sin(rot)*.28,Z=z-Math.cos(rot)*.28;v.box(X,.66,Z,1.9,.57,.12,'#c29b68',rot)}
function lamp(v,x,z){if(!v.visible(x,z,4))return;v.box(x,0,z,.18,2.7,.18,'#687d65');v.box(x,2.7,z,.48,.48,.48,'#ffe8a0');v.roof(x,z,3.18,.58,.58,.18,'#748d68')}
function person(v,x,z,appearance,dir=0,walk=0,moving=false,scale=1){const {shirt,skin,hair}=appearance;let co=Math.cos(dir),si=Math.sin(dir);let p=(X,Z)=>[x+(X*co-Z*si)*scale,z+(X*si+Z*co)*scale];let box=(X,Y,Z,w,h,d,c,angle=0)=>{let q=p(X,Z);v.box(q[0],Y*scale,q[1],w*scale,h*scale,d*scale,c,dir+angle)};let ball=(X,Y,Z,rx,ry,rz,c)=>{let q=p(X,Z);v.ellipsoid(q[0],Y*scale,q[1],rx*scale,ry*scale,rz*scale,c,dir,9,5)};let swing=moving?Math.sin(walk)*.18:0;let bob=moving?Math.abs(Math.sin(walk))*.045:0;
 shadow(v,x,z,.42*scale,.28*scale);for(let s of [-1,1]){let zz=s*swing;box(s*.19,.07,zz,.27,.33,.32,'#43566a');box(s*.19,0,zz+.07,.30,.13,.43,'#f4e5cc')}
 ball(0,.78+bob,0,.45,.45,.31,shirt);for(let s of [-1,1]){ball(.44*s,.79+bob,-s*swing,.15,.27,.16,shirt);ball(.46*s,.57+bob,-s*swing+.04,.12,.14,.12,skin)}box(0,1.08,0,.23,.21,.22,skin);ball(0,1.53+bob,0,.43,.48,.39,(i,j)=>i<2||(hair===1&&i<4&&j>=5)?(hairs[hair]||hairs[0]):skin);if(hair===1){ball(0,1.28+bob,-.33,.30,.33,.14,hairs[hair])}if(hair===2){ball(0,1.98+bob,-.06,.48,.16,.43,'#e9c66d');box(0,1.88+bob,.28,.57,.09,.35,'#e9c66d')}
 for(let s of [-1,1])ball(s*.145,1.53+bob,.36,.055,.07,.035,'#3b3432');ball(0,1.38+bob,.383,.075,.025,.018,'#ae655c');box(0,.70,-.32,.55,.53,.19,tint(shirt,.78));}
const trees=[];for(let x=-32;x<=32;x+=4){trees.push([x,-27,.8+(Math.abs(x)%3)*.13,1]);if(Math.abs(x)>28)trees.push([x,29,1,0]);}
for(let z=-22;z<=25;z+=6){trees.push([-34,z,.9,0],[34,z,1,1]);}
for(let [x,z] of [[-24,-12],[-9,-13],[-10,-6],[-24,8],[-10,9],[8,-12],[23,-14],[9,8],[24,8],[-24,24],[8,26],[-9,24],[-6,-19],[6,-19],[-6,-12],[6,-12],[-5,17],[5,18],[-29,24],[29,24],[-25,-25],[25,-25]])trees.push([x,z,1+(Math.abs(x)%3)*.1,0]);
const benches=[[-5,-17,0],[5,-17,0],[-5,-11,0],[5,-11,0],[-7,3,0],[7,3,0],[-23,4,.5],[23,4,-.5],[-4,17,0],[4,17,0]];
const lamps=[];for(let x=-26;x<=26;x+=8){lamps.push([x,-3.2],[x,3.2])}for(let z=-24;z<=26;z+=8){lamps.push([-3.3,z],[3.3,z])}
const npc=[{x:-6,z:-4,shirt:'#d98c77',skin:skins[1],hair:1,speed:.7},{x:9,z:4,shirt:'#93a8d0',skin:skins[2],hair:0,speed:.53},{x:-8,z:13,shirt:'#e0bb65',skin:skins[0],hair:2,speed:.48},{x:11,z:-8,shirt:'#78a98a',skin:skins[0],hair:0,speed:.6}];
function road(v,x,z,w,d){rect(v,x,z,w+.6,d+.6,'#e6d9ae',.009);rect(v,x,z,w,d,'#bdc6b7',.015)}
function park(v){rect(v,0,-15,12,10,'#b6d69c',.02);rect(v,0,-15,2.1,10,'#eadab0',.03);rect(v,0,-15,12,2,'#eadab0',.03);v.circle(0,-15,.033,3.2,'#e6d9b4');v.circle(0,-15,.04,2.6,'#c2ccb9');v.circle(0,-15,.05,2.28,'#89bbcd');v.box(0,.03,-15,1,.38,1,'#aec2b7');v.ellipsoid(0,.77,-15,.31,.58,.31,'#9ccddd',0,8,5);for(let x of [-4,4])for(let z of [-19,-11]){v.circle(x,z,.055,1.4,'#8eb96f');for(let j=0;j<5;j++){let a=j*1.26;v.ellipsoid(x+Math.cos(a)*.72,.18,z+Math.sin(a)*.72,.18,.17,.18,['#edc16b','#eaa0a1','#f5e2be'][j%3],0,6,3)}}}
function sceneRender(t){let W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return;
 const sc=Math.min(W/23,H/16.5)*camera.zoom;const v=makeView(canvas,camera.x,camera.z,camera.angle,sc,.57),g=v.g;g.fillStyle='#9dc78e';g.fillRect(0,0,W,H);
 // Broad, distinct neighborhoods
 rect(v,0,-8.5,96,103,'#a8cd93');rect(v,-21,0,24,32,'#b5d39a',.004);rect(v,21,-2,24,38,'#a9ce95',.004);rect(v,0,24,65,16,'#bfd7a2',.004);
 for(let x=-46;x<=46;x+=4)for(let z=-56;z<=40;z+=4)if((Math.floor((x+z)/4)&1)===0)rect(v,x,z,3.9,3.9,'#acd096',.004);
 road(v,0,0,92,5.5);road(v,0,0,5.5,75);road(v,-17,0,3.8,54);road(v,17,0,3.8,54);road(v,0,17,64,4.3);road(v,0,-21,82,4);road(v,-24,0,3.5,66);road(v,24,-2,3.5,70);road(v,21,-30,8,12);aviationGround(v);
 for(let x=-45;x<45;x+=2.3){rect(v,x,0,.9,.10,'#f6f0d5',.026);rect(v,x,17,.9,.09,'#f5edcf',.026)}
 for(let z=-29;z<31;z+=2.3)rect(v,0,z,.10,.9,'#f6f0d5',.026);
 rect(v,0,2.9,10.5,9.4,'#e7d5b2',.035);for(let x=-4.8;x<5;x+=1.2)rect(v,x,2.9,.035,9.1,'#d0c39e',.037);for(let z=-1.4;z<7;z+=1.2)rect(v,0,z,10.2,.035,'#d0c39e',.037);
 for(let b of stores){if(!['plane','road','mountain'].includes(b.id))rect(v,b.x,b.z,b.w+2.3,b.d+2,'#e9dcbd',.037);rect(v,b.x,b.door[1]+.25,2.2,2.1,'#d9c79e',.039)}
 park(v);
 if(goal){for(let [i,p] of route.entries()){if(i%3===0&&v.visible(p[0],p[1],1))v.circle(p[0],p[1],.06,.15,'#ffdc78')}v.circle(goal[0],goal[1],.07,.45,'#f6d57a');v.circle(goal[0],goal[1],.08,.29,'#fff3bf')}
 for(let b of [...stores,...decorBuildings]){v.setOwner(b);model(v,b)}v.setOwner(null);car(v,-43+(t*.003)%86,1.5,'#c9806f');car(v,43-(t*.0025)%86,-1.5,'#7598b7');for(let a of trees)if(!(a[0]>13&&a[1]<-29)&&![...stores,...decorBuildings].some(b=>Math.abs(a[0]-b.x)<b.w/2+1&&Math.abs(a[1]-b.z)<b.d/2+1))tree(v,...a);for(let a of benches)bench(v,...a);for(let a of lamps)lamp(v,...a);
 for(let a of npc){let x=a.x+Math.sin(t*.00023*a.speed)*2,z=a.z+Math.cos(t*.00023*a.speed)*1.2;if(v.visible(x,z,3))person(v,x,z,a,Math.sin(t*.0001),t*.006,true,.91)}
 const app=profile||draft;person(v,player.x,player.z,app,player.yaw,player.walk,player.moving,1.18);v.flush();
 // Name badge floats directly over avatar.
 const p=v.project(player.x,2.57,player.z);g.font='700 12px system-ui';g.textAlign='center';let name=profile?.name||'旅行家',tw=g.measureText(name).width+20;g.fillStyle='#2d5949ef';g.beginPath();g.roundRect(p[0]-tw/2,p[1]-18,tw,23,7);g.fill();g.fillStyle='#fffbea';g.fillText(name,p[0],p[1]-3);
 for(let b of stores){let Ht=b.id==='school'?b.h+2.7:b.id==='airport'?b.h+1.9:b.id==='road'?2.7:b.id==='plane'?5.1:b.h+1.8;let pp=v.project(b.x,Ht,b.z),el=b.label;let shown=pp[0]>45&&pp[0]<W-45&&pp[1]>70&&pp[1]<H-65;el.hidden=!shown;if(shown){el.style.left=pp[0]+'px';el.style.top=pp[1]+'px';el.style.zIndex=Math.round(pp[1])}}
 let tp=v.project(28,10.75,-47.5);if(tp[0]>30&&tp[0]<W-30&&tp[1]>45&&tp[1]<H-35){g.font='700 12px system-ui';g.textAlign='center';g.fillStyle='#fffdf2eb';g.beginPath();g.roundRect(tp[0]-26,tp[1]-18,52,22,7);g.fill();g.fillStyle='#355b60';g.fillText('塔台',tp[0],tp[1]-3)}
 currentView=v;if(pointerPosition)updateCanvasCursor();
}
let currentView=null,pointerPosition=null;
function updateCanvasCursor(){let hovered=pointerPosition&&currentView&&!dialogOpen?currentView.pickStore(...pointerPosition):null;canvas.style.cursor=hovered?'pointer':'crosshair';}
function canvasPoint(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}

function avatarPreview(c,a,head=false){let v=makeView(c,0,0,.35,head?c.width/2.6:c.width/3.6,head?.93:.84);v.g.clearRect(0,0,v.W,v.H);person(v,0,0,a,.0,0,false,head?1.1:1.24);v.flush()}
function miniDraw(){const W=mini.width,H=mini.height;const m=(x,z)=>[(x+48)/96*W,(z+60)/103*H];mctx.clearRect(0,0,W,H);mctx.fillStyle='#a7ce94';mctx.fillRect(0,0,W,H);function r(x,z,w,d,c){let [X,Y]=m(x-w/2,z-d/2),[XX,YY]=m(x+w/2,z+d/2);mctx.fillStyle=c;mctx.fillRect(X,Y,XX-X,YY-Y)}r(0,0,92,5,'#dfd3ad');r(0,0,5,75,'#dfd3ad');r(-17,0,3.8,54,'#dfd3ad');r(17,0,3.8,54,'#dfd3ad');r(0,17,64,4.3,'#dfd3ad');r(0,-21,82,4,'#dfd3ad');r(-24,0,3.5,66,'#dfd3ad');r(24,-2,3.5,70,'#dfd3ad');r(21,-30,8,12,'#dfd3ad');r(30,-43,34,28,'#c1c7c1');r(39,-42,16,13,'#a9b6b9');r(30,-53,33,6,'#747f83');r(0,-15,12,10,'#92bf81');r(0,-15,4,4,'#8ec5cf');for(let b of decorBuildings){r(b.x,b.z,b.w,b.d,b.kind==='tower'?'#527f90':'#c6b094');if(b.kind==='tower'){let [X,Y]=m(b.x,b.z);mctx.fillStyle='#355b60';mctx.font='bold 8px system-ui';mctx.textAlign='center';mctx.fillText('塔台',X,Y-4)}}for(let b of stores){r(b.x,b.z,b.w,b.d,b.roof);let [x,y]=m(b.x,b.z);mctx.fillStyle='#fffdf0';mctx.font='bold 8px system-ui';mctx.textAlign='center';mctx.fillText(b.id==='plane'?'飞机':b.id==='road'?'出租车':b.id==='mountain'?'山景区':b.s.zh,x,y+3)}if(route.length){mctx.strokeStyle='#ffe8a2';mctx.lineWidth=2;mctx.beginPath();mctx.moveTo(...m(player.x,player.z));for(let p of route)mctx.lineTo(...m(...p));mctx.stroke()}let [x,y]=m(player.x,player.z);mctx.beginPath();mctx.arc(x,y,5,0,Math.PI*2);mctx.fillStyle='#f4b63d';mctx.fill();mctx.strokeStyle='#fff';mctx.lineWidth=2;mctx.stroke()}
const keyOf=(x,z)=>x+','+z;
function findPath(x,z,tx,tz){let sx=Math.round(x),sz=Math.round(z),gx=Math.round(tx),gz=Math.round(tz);if(!walkable(gx,gz)){let best=Infinity;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(walkable(gx+i,gz+j)&&i*i+j*j<best){best=i*i+j*j;tx=gx+i;tz=gz+j}gx=Math.round(tx);gz=Math.round(tz)}if(!walkable(gx,gz))return [];
 let start=keyOf(sx,sz),dest=keyOf(gx,gz),open=[{x:sx,z:sz,g:0,f:Math.hypot(gx-sx,gz-sz),key:start}],cost=new Map([[start,0]]),parents=new Map(),closed=new Set();
 while(open.length){let k=0;for(let i=1;i<open.length;i++)if(open[i].f<open[k].f)k=i;let a=open.splice(k,1)[0];if(closed.has(a.key))continue;closed.add(a.key);if(a.key===dest){let out=[];let q=dest;while(q!==start){out.push(q.split(',').map(Number));q=parents.get(q);if(!q)return []}out.reverse();if(walkable(tx,tz))out.push([tx,tz]);return out}
 for(let dx of [-1,0,1])for(let dz of [-1,0,1]){if(!dx&&!dz)continue;let X=a.x+dx,Z=a.z+dz,K=keyOf(X,Z);if(!walkable(X,Z)||closed.has(K)||(dx&&dz&&(!walkable(a.x+dx,a.z)||!walkable(a.x,a.z+dz))))continue;let g=a.g+Math.hypot(dx,dz);if(g>=(cost.get(K)??Infinity))continue;cost.set(K,g);parents.set(K,a.key);open.push({x:X,z:Z,key:K,g,f:g+Math.hypot(gx-X,gz-Z)})}
 }return []
}
function moveTo(x,z,b=null){if(dialogOpen||!profile)return;let t=[clamp(x,-45,45),clamp(z,-57,40)];route=findPath(player.x,player.z,...t);goal=route.length?route[route.length-1]:null;targetStore=b;keys.clear();pressedDirs.clear();if(!goal&&!b){toast('这里不能前往，请选择道路。')}}
function navigate(b){if(dialogOpen||!profile)return;Q('destination-panel').hidden=true;enter(b)}
function enter(b){if(!b||!profile)return;route=[];goal=null;targetStore=null;keys.clear();pressedDirs.clear();pointerPosition=null;canvas.style.cursor='crosshair';player.x=b.door[0];player.z=b.door[1];save();openLesson(b.s)}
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
Q('avatarForm').onsubmit=e=>{e.preventDefault();draft.name=Q('nickname').value.trim().slice(0,18)||'小小旅行家';profile={...draft};save();applyAvatar();Q('avatarDialog').close();dialogOpen=false;canvas.focus()};Q('cancelAvatar').onclick=()=>{Q('avatarDialog').close();dialogOpen=false};Q('avatarDialog').addEventListener('cancel',e=>{if(!profile)e.preventDefault();else dialogOpen=false});Q('editAvatar').onclick=showCreator;Q('destToggle').onclick=()=>Q('destination-panel').hidden=!Q('destination-panel').hidden;Q('closeDest').onclick=()=>Q('destination-panel').hidden=true;
canvas.tabIndex=0;canvas.addEventListener('pointermove',e=>{pointerPosition=canvasPoint(e);updateCanvasCursor()});canvas.addEventListener('pointerleave',()=>{pointerPosition=null;canvas.style.cursor='crosshair'});canvas.addEventListener('pointerdown',e=>{if(!currentView||dialogOpen||!profile||e.button!==0)return;let point=canvasPoint(e),b=currentView.pickStore(...point);if(b){navigate(b);return}let [x,z]=currentView.unproject(...point);moveTo(x,z)});
mini.addEventListener('pointerdown',e=>{let rect=mini.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width*96-48,z=(e.clientY-rect.top)/rect.height*103-60;let b=stores.find(o=>Math.abs(o.x-x)<=o.w/2+.5&&Math.abs(o.z-z)<=o.d/2+.5);b?navigate(b):moveTo(x,z)});
const movement=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'];document.addEventListener('keydown',e=>{if(Q('town').hidden||dialogOpen||Q('helpDialog').open)return;let k=e.key.toLowerCase();if(movement.includes(k)){e.preventDefault();keys.add(k)}});document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{keys.clear();pressedDirs.clear()});
Q('movePad').querySelectorAll('button').forEach(b=>{let d=b.dataset.dir;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);pressedDirs.add(d);b.classList.add('held')});let release=()=>{pressedDirs.delete(d);b.classList.remove('held')};b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('lostpointercapture',release)});
Q('worldZoomIn').onclick=()=>camera.zoom=clamp(camera.zoom+.15,.25,1.65);Q('worldZoomOut').onclick=()=>camera.zoom=clamp(camera.zoom-.15,.25,1.65);Q('worldRotate').onclick=()=>camera.angle=(camera.angle+Math.PI/4)%(Math.PI*2);Q('centerHome').onclick=()=>moveTo(0,5);canvas.addEventListener('wheel',e=>{e.preventDefault();camera.zoom=clamp(camera.zoom-e.deltaY*.001,.25,1.65)},{passive:false});window.gameRefresh=()=>{keys.clear();pressedDirs.clear();camera.x=player.x;camera.z=player.z;updateUI();miniDraw()};window.addEventListener('resize',()=>{if(profile)applyAvatar();if(dialogOpen)renderChoices()});window.addEventListener('pagehide',save);applyAvatar();updateUI();requestAnimationFrame(tick);if(!profile)showCreator();
})();

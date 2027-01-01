/* Spring in Mandarin Town. Orthographic 3D planes + directional painted sprites. */
window.springTown=({canvas,stores,decorBuildings,npc,player,camera,mini})=>{
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pi=Math.PI,tau=pi*2,C=Math.cos,S=Math.sin,abs=Math.abs,{riverZ,riverHalf,water}=Outdoors;
let seed=1872;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(rnd()*a.length)];
function surface(w,h){const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c}
let g=canvas.getContext('2d');
function paint(c,fn){const old=g;g=c.getContext('2d');g.save();fn();g.restore();g=old;return c}
function box(x,y,w,h,k,r=0){g.fillStyle=k;if(!r)g.fillRect(x,y,w,h);else{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}}
function dot(x,y,r,k,h=r,a=0){g.beginPath();g.ellipse(x,y,r,h,a,0,tau);g.fillStyle=k;g.fill()}
function line(x,y,X,Y,k,l){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=k;g.lineWidth=l;g.stroke()}
function poly(p,k){g.beginPath();for(let [x,y] of p)g.lineTo(x,y);g.closePath();g.fillStyle=k;g.fill()}
function grad(x,y,u,v,...a){let f=g.createLinearGradient(x,y,u,v);a.forEach((c,i)=>f.addColorStop(i/(a.length-1),c));return f}
function label(t,x,y,h,k,max,f='system-ui'){g.fillStyle=k;g.font='bold '+h+'px '+f;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y,max)}
function stroke(k,l){g.lineWidth=l;g.strokeStyle=k;g.stroke()}
const plants=[],props=[],flowerColors=['#ffeeac','#ff9589','#fff9ec','#f77690','#ffb058'];
const tree=(x,z,s=1,p=0)=>plants.push({x,z,s,p,variant:Math.floor(rnd()*3)});
function street(x,z,kind,s=1){props.push({x,z,kind,s})}
const show=new Set(['fruit','mart','breakfast','bubble','cafe','bakery','restaurant','mall','library','school','hotel','apartment','hospital','airport','subway']);
const tex=window.innerWidth<740?20:32,ground=paint(surface(120*tex,122*tex),()=>{
 g.scale(tex,tex);g.translate(60,70);box(-61,-71,122,125,'#a7d37a');
 for(let i=0;i<13000;i++)dot(rnd()*120-60,rnd()*122-70,rnd()*1.7,choose(['#dff48229','#65a96c1f','#77b1711e']),rnd()*.84);
 for(let i=0;i<16000;i++){let x=rnd()*112-56,z=rnd()*112-65;line(x,z,x-.06,z-.13,'#669c5e75',.045);line(x,z,x+.09,z-.1,'#749e5466',.043);if(i%3===0)dot(x+.05,z-.09,.055,choose(flowerColors))}
 function stone(x,z,w,d,r=.5){
 g.save();g.translate(x,z);box(-w/2-.07,-d/2-.07,w+.14,d+.14,'#8f9e6d',r);box(-w/2,-d/2,w,d,'#ceb594',r);g.clip();
 for(let i=-d/2,j=0;i<d/2;i+=.55,j++)for(let u=-w/2-.55*(j%2);u<w/2;u+=1.1){
 box(u,i,1.075,.53,choose(['#f2dfbd','#f4e3c5','#ecd8b7','#eeddbc','#f3ddba']),.043);box(u+.06,i,.9,.034,'#fff2d6')}
 g.restore()}
 stone(0,-8,10,29,2);stone(0,-14,22,7,2);stone(-12,-7,4,15);stone(-12,10,3,21);
 stone(-24,-32,3,24);stone(-12,-31.9,25,2.5);stone(0,-27,3,11);stone(24,-29,5,19);
 for(let b of stores)if(show.has(b.id)||b.id==='street'){stone(b.x,b.z+.85,b.w+2.15,b.d+4);if(b.z<0&&b.z>-20)stone(b.x,b.z/2,3,-b.z+1);if(b.z>0)stone(b.x,b.z+b.d/2+2,3,6)}
 for(let x of [-24,24])stone(x,4,6.75,54);
 for(let z of [0,17,-22])stone(0,z,95,7);
 stone(-13.3,-4.4,16.4,5.7);stone(-16,5.1,12,5.6);stone(-7,6,7,3);
 function road(x,z,w,d,vert){
 box(x-w/2-.21,z-d/2-.21,w+.42,d+.42,'#b8a991',.26);box(x-w/2,z-d/2,w,d,'#8e9ca0',.23);
 for(let s of [-1,1]){if(vert)box(x+s*(w/2-.21),z-d/2,.07,d,'#fff3d5');else box(x-w/2,z+s*(d/2-.21),w,.07,'#fff3d5')}
 if(vert)for(let i=z-d/2;i<z+d/2-.95;i+=2.1)box(x-.047,i,.094,1,'#ffe8af');
 else for(let i=x-w/2;i<x+w/2-.95;i+=2.1)box(i,z-.047,1,.094,'#fff1bd')
 }
 for(let x of [-24,24,0])road(x,x?4:12,4.35,x?53:13,true);
 for(let z of [-22,17,0])road(0,z,95,z===0?3.92:4,false);
 for(let x of [-24,24,0,-16,16])for(let z of [0,17]){
 for(let i=-1.55;i<=1.6;i+=.48){box(x+((abs(x)===16||!x)?0:2.85),z+i,1.4,.27,'#fff6d9');if(abs(x)===24)box(x-4.25,z+i,1.4,.27,'#fff6d9')}}
 function roundel(z,r){for(let [j,k] of [[0,'#c69c70'],[.13,'#fff1cf'],[.48,'#db9d6c'],[.59,'#f9e7bf'],[.8,'#e5c6a2']])dot(0,z,r-j,k);
 for(let i=0;i<44;i++){let a=i*tau/44;line(C(a)*.4,z+S(a)*.4,C(a)*(r-.1),z+S(a)*(r-.1),'#ac7b5844',.034)}
 for(let q=1;q<r-.8;q+=.55){g.beginPath();g.arc(0,z,q,0,tau);stroke('#bd967875',.04)}
 for(let i=0;i<8;i++){let a=i*pi/4;poly([[0,z],[.56*C(a-.75),z+.56*S(a-.75)],[(r-1)*C(a),z+(r-1)*S(a)],[.56*C(a+.75),z+.56*S(a+.75)]],i%2?'#fff2cd':'#ce9063')}
 dot(0,z,.5,'#fff4cc');dot(0,z,.39,'#71aba2')}
 roundel(-15,5.1);roundel(2.1,5.3);
 box(12,-56,35,22,'#abb8b6',1);box(13,-54,34,4.8,'#697e87');for(let i=14;i<47;i+=2.3)box(i,-51.65,1.4,.12,'#fff4c8');
 box(14,-47,31,.12,'#ffe466');box(38,-47,.12,9,'#ffe466');box(33,-38,10,.14,'#fff79a');
 for(let [w,k] of [[.62,'#73ac70'],[.39,'#e4c58d'],[.16,'#fff4c6'],[0,'#83e0df'],[-.34,'#55cdd1'],[-.78,'#42b8ca']]){
 let p=[],q=[];for(let x=-56;x<=10;x+=.125){let z=riverZ(x),r=riverHalf(x)+w;p.push([x,z-r]);q.push([x,z+r])}poly(p.concat(q.reverse()),k);dot(10,riverZ(10),2.08+w,k)}
 for(let i=0;i<620;i++){let x=rnd()*58-48,z=riverZ(x)+(rnd()-.5)*3.95;dot(x,z,rnd()*.4,'#e1ffff85',.038)}
 for(let x of [0,-24]){let z=riverZ(x);box(x-1.43,z-3.65,2.86,7.3,'#825743');
 for(let j=-3.55;j<3.55;j+=.34)box(x-1.41,z+j,2.82,.315,choose(['#d79966','#e0a16b','#ecb67c']))}
 let b=stores.find(b=>b.id==='track');g.save();g.translate(b.x,b.z);box(-7.4,-5,14.8,10,'#f6eacb',1);
 box(-7,-4.65,14,9.3,'#d87358',4.65);for(let i=0;i<5;i++){box(-7+i*.4,-4.65+i*.4,14-i*.8,9.3-i*.8,'#ffffff01',5);stroke('#fff1ce',.055)}
 box(-5.36,-3,10.72,6,'#76b86e',3);box(-3.7,-2,7.4,4,'#7cc473',.01);stroke('#fff',.06);dot(0,0,.81,'#76b86e');stroke('#fff',.06);line(0,-2,0,2,'white',.055);g.restore();
 g.save();g.translate(7.65,9.25);box(-3.5,-4.85,7,9.7,'#fff5db',.45);box(-3,-4.3,6,8.6,'#52ccde',.2);
 for(let i=0;i<160;i++)dot(rnd()*5.6-2.8,rnd()*8-4,.22,'#e5ffff80',.033);
 for(let i=-2;i<=2;i+=1)for(let z=-4.2;z<4.2;z+=.29)box(i,z,.1,.25,abs(z)>3?'#f27459':'#fff3c7');g.restore();
});
for(let b of stores)if(show.has(b.id)){for(let side of [-1,1]){street(b.x+side*(b.w/2-.3),b.z+b.d/2+.68,'pot',.93);street(b.x+side*(b.w/2+.31),b.z+b.d/2+1.9,'lamp',.86)}}
for(let x of [-43,-36,-30,-21,-12,-5,5,12,20,29,37,43])for(let z of [-2.7,2.8,19.8,-19.45])if(!(x===-12&&z===-2.7))street(x,z,'lamp',.94);
for(let [x,z] of [[-20,4.8],[-13,4.9],[-29,14.2],[-35,14.2],[-28,27.6],[27,3.8]])street(x,z,'umbrella',.93);
for(let x of [-6,6])for(let z of [-18,-11,-6,3.9])street(x,z,'bench');
for(let [x,z] of [[-14,-5.6],[-19.8,-5.7],[-15.1,-3.0],[-20.6,-3.0],[-8.6,-8],[-6,-8],[7,-9],[9.6,-9],[-18,3.1],[-14.6,3.1],[11,3.1],[14,3.1],[18,3.1],[-3,6],[3,6],[0,-8],[-3.6,-10],[3.6,-10]])street(x,z,'flowers');
for(let [x,z,k,p] of [[-21.21,-7,1.3,1],[-11.6,-9,1.05,0],[-21,-3.7,.79,0],[-4,-4,.87,1],[-8,3.9,1.29,1],[-10.5,4,.96,0],[-21.25,5.5,1.22,1],[-19,4.7,.75,0],[5,-5,1.03,1],[4.7,-10,1.1,0],[8,-8,.9,0],[11,-11,1.25,1],[5.6,3.3,.84,0],[1,-7,1,0],[-26.89,-5.7,1.05,1],[-28,-6.5,1.3,0]])tree(x,z,k,p);
for(let i=0;i<2200;i++){
 let x=rnd()*110-55,z=rnd()*115-65;
 if((z>-56&&z<-28&&x>11&&x<48)||abs(z)<3.8||abs(z+22)<2.2||abs(z-17)<3.2||abs(x)<3.45||abs(abs(x)-24)<3.12||water(x,z)||abs(z-riverZ(x))<2.8||abs(z+15)<5&&abs(x)<8||abs(x)<5.8&&abs(z)<8||x<0&&x>-22&&z>-13&&z<6||[...stores,...decorBuildings].some(b=>abs(x-b.x)<b.w/2+1.65&&z>b.z-b.d/2-.7&&z<b.z+b.d/2+3.35)||plants.some(o=>Math.hypot(o.x-x,o.z-z)<2.35))continue;
 tree(x,z,.65+rnd()*.78,z<-31?2:(rnd()<.22?1:0))
}

const sprites=new Map;
function sprite(key,w,h,fn){if(!sprites.has(key))sprites.set(key,paint(surface(w,h),fn));return sprites.get(key)}
function bunch(x,y,r,cs,n=8){
 dot(x,y,r,cs[0],r*.76);
 for(let i=0;i<n;i++){let a=i*2.4,d=r*(.41+rnd()*.3),u=x+C(a)*d,v=y+S(a)*d*.72;dot(u,v,r*.48,cs[i%2],r*.36)}
 for(let i=0;i<32;i++){let a=rnd()*tau,d=rnd()*.9*r,u=x+C(a)*d,v=y+S(a)*d*.73;dot(u,v,r*(.14+rnd()*.22),cs[v>y+.24*r?1:v+(u-x)*.38>y-.24*r?2:3],r*.2)}
 for(let i=0;i<56;i++){let a=rnd()*tau,d=Math.sqrt(rnd())*.95*r,u=x+C(a)*d,v=y+S(a)*d*.72;dot(u,v,r*(.032+rnd()*.079),cs[v+(u-x)*.3>y?2:4],r*.056,a)}
}
const leaves=[['#387652','#508d53','#71aa52','#97c953','#c6e973'],['#bd6285','#df829a','#f89eaf','#ffc1c9','#fff5e5'],['#275e59','#35795b','#4b945e','#65af6a','#a3d573'],['#306d5a','#498c63','#62ac60','#79c86a','#b0e782']];
function foliage(p,j){return sprite('tree'+p+j,330,410,()=>{
 let l=leaves[p===0&&j===1?3:p];
 poly([[141,397],[153,302],[158,174],[185,176],[177,305],[190,396]],'#704439');poly([[144,392],[156,297],[162,203],[171,208],[164,315],[159,389]],'#b97e51');
 for(let side of [-1,1]){line(163,312,165+side*70,243,'#704439',15);line(165+side*68,248,165+side*88,176,'#824c3b',10)}
 if(p===2){for(let i=0;i<3;i++){let y=305-73*i,r=128-i*26;
 for(let k=0;k<14;k++){let x=(k/13-.5)*r*2;poly([[165,y-154],[165+x-13,y-abs(x)*.44],[165+x+16,y+7-abs(x)*.4]],l[x>25?1:k%2+2])}}return}
 for(let [x,y,r] of [[159,209,100],[86,203,64],[234,192,72],[140,155,86],[230,124,55],[84,131,57],[167+j*7,90,76],[161,193,54]])bunch(x,y+rnd()*12,r,l);
 for(let k=0;k<50;k++){let x=rnd()*218+55,y=rnd()*128+89;dot(x,y,3,l[4],1.7,rnd()*pi)}
})}
function planter(x,y,s,wide=false){
 g.save();g.translate(x,y);g.scale(s,s);let w=wide?84:34;
 poly([[-w,-34],[w,-34],[w*.88,0],[-w*.88,0]],grad(-w,0,w,0,'#995d48','#da9367','#a15136'));
 box(-w-2,-39,w*2+4,10,'#f1b27b',3);box(-w-1,-30,w*2,3,'#783b2d77');
 for(let i=-w+7;i<w;i+=14)bunch(i,-44,13,leaves[3]);
 for(let i=0;i<w*.54;i++){let u=(rnd()-.5)*2*w,v=-47-rnd()*13;dot(u,v,4,choose(flowerColors));dot(u-1,v-1,1.54,'#ffe08b')}
 g.restore()
}
function prop(kind){return sprite(kind,300,320,()=>{
 g.translate(150,304);g.lineCap='round';
 if(kind==='flowers'||kind==='pot')planter(0,0,1.3,kind==='flowers');
 if(kind==='bench'){for(let i of [-1,1]){line(i*83,-54,i*83,-5,'#3e5349',10);line(i*83,-110,i*83,-50,'#3e5349',8)}
 for(let i of [-116,-96,-76,-56,-41]){box(-105,i,210,14,'#8d5140',4);box(-105,i,210,9,'#d6965c',3)}}
 if(kind==='lamp'){
 line(0,-222,0,-7,'#355053',10);line(-2,-216,-2,-20,'#749387',2);box(-11,-36,22,35,'#2f4744',4);box(-16,-9,32,10,'#486359',4);
 for(let i of [-187,-214,-33])box(-9,i,18,5,'#e0af65',2);
 poly([[-24,-267],[24,-267],[17,-217],[-17,-217]],'#344e49');poly([[-18,-261],[17,-261],[12,-224],[-12,-224]],'#ffdb88');box(-13,-258,17,30,'#fff4c6',4);line(5,-264,4,-223,'#6b6942',3);
 poly([[-30,-267],[0,-291],[30,-267]],'#27605b');line(-27,-266,27,-266,'#253f41',6);dot(0,-292,6,'#d6a45c');}
 if(kind==='umbrella'){
 for(let x of [-70,70]){box(x-22,-80,44,54,'#8c4735',6);box(x-18,-78,36,34,'#d59156',4);dot(x,-30,30,'#b16546',13);line(x,-28,x,-2,'#704036',6)}
 line(0,-150,0,-5,'#825740',10);dot(0,-7,32,'#634735',9);dot(0,-60,57,'#86513a',25);dot(0,-66,57,'#ffe5a3',24);box(21,-92,13,24,'#fff7da',4);dot(27,-91,7,'#ac6443',3);
 line(0,-209,0,-60,'#c78a4d',5);
 for(let i=0;i<12;i++){let a=pi*i/6,b=a+pi/6;poly([[0,-247],[126*C(a),-179+50*S(a)],[126*C(b),-179+50*S(b)]],i%2?'#fff4d8':i>3&&i<9?'#ff9065':'#db5b46');line(0,-246,126*C(a),-179+50*S(a),'#ca785448',1.7)}
 dot(0,-247,8,'#94543a')}
})}
function human(a,phase,dir,moving,blink){
 g.lineCap='round';g.lineJoin='round';const k=a.skin,col=a.shirt,hair=a.hair===1?'#382633':'#492e2d',sw=moving?S(phase)*17:0,back=C(dir)<-.45,side=S(dir);
 g.save();g.scale(1,1);g.translate(0,-abs(sw)*.31);
 for(let i of [-1,1]){let u=i*(9+sw*side),y=-8-Math.max(i*sw,0)*.47;line(i*8,-48,u,y-3,'#2b3b54',14);line(i*9,-48,u,y-5,'#415573',8);box(u-9,y-3,20,12,'#4e3841',5);box(u-9,y+4,21,4,'#fff5d6',2)}
 if(a.hair===1)dot(0,-76,32,hair,40);
 for(let i of [-1,1]){let x=i*(21-sw*side*.55);line(i*14,-72,x,-49+sw*i*.4,'#513c40',13);line(i*14,-72,x,-49+sw*i*.4,col,11);dot(x,-45+sw*i*.4,5.8,k)}
 box(-18,-83,36,43,'#533c44',10);box(-16,-82,32,40,col,8);box(-15,-50,30,6,'#ffffff45',3);
 for(let i of [-1,1])line(i*13,-75,i*11,-56,'#985138',5);
 if(back){box(-16,-72,32,30,'#8f4631',8);box(-15,-71,29,22,'#eb9955',7);box(-3,-56,6,9,'#ffe99d',2)}
 else{poly([[-10,-78],[10,-78],[0,-64]],'#fff5d5');line(0,-65,0,-46,'#fff4e5aa',1.6)}
 dot(0,-104,31,hair,31);if(a.hair===1)dot(13,-130,14,hair,12);
 if(!back){
 for(let i of [-27,27])dot(i,-96,5,k,7);
 dot(0,-99,27,'#813e38',25);dot(0,-100,26,k,25);
 for(let i of [-1,1]){let x=i*11+side*8;dot(x,-90,5,'#e6685c66',2.8);if(blink)line(x-3,-97,x+3,-97,hair,1.8);else{dot(x,-97,3.6,'#392332',5.8);dot(x-1,-99,1.5,'white')}}
 g.beginPath();g.arc(side*9,-89,4,.25,pi-.25);stroke('#944838',1.6);
 dot(0,-117,28,hair,17);for(let i=-2;i<=2;i++){let x=i*11;poly([[x-7,-117],[x+6,-116],[x+(i===0?-6:Math.sign(i)*4),-104+abs(i)*3]],hair)}
 for(let i of [-1,1])dot(i*26,-104,4,hair,12)
 }
 dot(-11,-125,12,'#ffffff25',3,-.31);dot(8,-127,4,'#ffffff22',2);
 if(a.hair===2){dot(0,-119,33,col,19);dot(side*13,-109,34,'#273f49',6);dot(side*13,-111,35,col,5);dot(0,-138,4,col)}
 g.restore()
}
function portrait(c,a,head){paint(c,()=>{g.clearRect(0,0,c.width,c.height);let s=head?c.width/84:Math.min(c.height/163,c.width/102);g.translate(c.width/2,head?c.height*1.79:c.height*.93);g.scale(s,s);human(a,0,.22,false,false)})}

const schemes={
 fruit:['#bc5341','#803425','#fff0b6','水  果  店','#ba463a'],
 bubble:['#c86887','#8b4468','#ffe7d9','奶  茶  店','#c06689'],
 mart:['#348770','#185a52','#ffeab4','便  利  店','#44a883'],
 breakfast:['#b34f32','#7f3028','#ffe0ad','早  餐  店','#c8572f'],
 cafe:['#397970','#195450','#fce4b3','CAFÉ','#249382'],
 bakery:['#ca633d','#913c32','#ffdfa5','BAKERY','#ec7d4a'],
 restaurant:['#41485c','#2a303e','#edb77d','火  锅  店','#bb3833'],
 apartment:['#ba5d4d','#7c4440','#f7d4a6','青  春  里','#57937e'],
 library:['#457794','#2c4963','#ffedbe','图  书  馆','#487892'],
 hospital:['#499c99','#346670','#fff9e9','医  院','#388883'],
 mall:['#c56778','#974663','#ffdecb','花  町  百  货','#e06d85'],
 school:['#c85842','#893d30','#ffe1a4','学  校','#38726b'],
 hotel:['#536589','#323d61','#f4d7b1','HOTEL','#596d9b'],
 airport:['#4785ad','#305979','#c6e1df','出 发    DEPARTURES','#367797']
};
function pane(x,y,w,h,trim,door=false){
 box(x-7,y-6,w+14,h+16,'#75402b38',3);box(x-5,y-5,w+10,h+11,'#fff5d9',2);
 box(x,y,w,h,trim);box(x+5,y+5,w-10,h-10,grad(x,y,x,y+h,'#28465a','#51828c','#91c2be'));
 poly([[x+7,y+h*.6],[x+w*.82,y+6],[x+w-6,y+6],[x+6,y+h*.88]],'#fffde62d');
 box(x+w/2-2,y,4,h,trim);box(x,y+h*.32,w,4,trim);box(x-8,y+h+2,w+16,6,'#a45139');
 if(door){box(x,y+h*.66,w,h*.34,trim);for(let k of [.1,.56]){box(x+w*k,y+h*.7,w*.34,h*.23,'#ffffff40',3);box(x+w*k+3,y+h*.7+3,w*.34-6,h*.23-6,trim,2)}dot(x+w*.81,y+h*.58,4,'#ffdf7c')}
 else{box(x+6,y+h-12,w-12,6,'#f8ca7da0');for(let i=0;i<3;i++)dot(x+w*(i+.5)/3,y+h-13,4,'#fff2ae',6)}
}
function clock(x,y,r){dot(x,y,r+5,'#fff0be');dot(x,y,r,'#3c5e59');dot(x,y,r-5,'#ffefd4');for(let i=0;i<12;i++)dot(x+C(i*pi/6)*(r-10),y+S(i*pi/6)*(r-10),1.9,'#475354');line(x,y,x-r*.45,y-r*.31,'#4c3941',4);line(x,y,x+r*.36,y-r*.58,'#4c3941',3);dot(x,y,4,'#b34931')}
function emblem(b,x,y,r,c){
 dot(x,y,r+4,'#fff4c6');dot(x,y,r,c);dot(x,y,r-3,'#ffdb8f');dot(x,y,r-5,c);
 g.save();g.translate(x,y);g.scale(r/40,r/40);
 if(b.id==='cafe'){dot(17,2,10,'#fff7de');dot(17,2,6,c);box(-20,-5,35,24,'#fff7de',9);dot(-2,-4,17,'#9b5639',4);dot(-2,20,23,'#fff0c1',3);
 for(let i of [-10,0,10]){g.beginPath();g.moveTo(i,-12);g.bezierCurveTo(i+9,-20,i-9,-20,i,-28);stroke('#fff6dd',2.8)}}
 else if(b.id==='bakery'){dot(0,0,28,'#ffdc82',15,-.32);for(let i of [-12,0,12])dot(i,-4-i*.32,3,'#ad5736',8,-.38)}
 else if(b.id==='hospital'){box(-25,-8,50,16,'#fff5dc');box(-8,-25,16,50,'#fff5dc')}
 else if(b.id==='library'){for(let i of [-1,1]){box(i===1?2:-28,-19,26,36,'#fff6db',3);for(let j of [-10,-3,4])line(i*5,j,i*23,j,c,2)}}
 else label(({fruit:'果',bubble:'茶',mart:'便',breakfast:'早'})[b.id]|| (b.id==='hotel'?'H':b.id==='mall'?'花':b.id==='restaurant'?'锅':'✦'),0,0,44,'#fff8e5',48);
 g.restore()
}
function facade(b,w,h,front){
 const [roof,dark,wall,name,c]=schemes[b.id]||schemes.cafe,unit=72,W=w*unit,H=h*unit;
 return sprite('fac'+b.x+','+b.z+w+front,W,H,()=>{
 box(0,0,W,H,grad(0,0,0,H,'#aa7454',wall,wall,'#ffebc6'));
 for(let y=0;y<H;y+=15){box(0,y,W,1,'#8d562d1a');if(y>H-46)for(let j=-33;j<W;j+=45)box(j+(y%2)*22,y,43,13,choose(['#ab6448','#bb7553','#c7835d','#d79065']))}
 box(0,H-9,W,9,'#885645');
 for(let x of [0,W-15]){box(x,0,15,H,'#80503e');box(x+3,0,4,H,'#c08054')}
 let n=Math.max(1,Math.floor((H-130)/141)),floor=(H-165)/n,cols=Math.max(2,Math.round(w/1.82));
 for(let j=0;j<n;j++){
 let y=j*floor;box(0,y+floor-9,W,12,'#835443');box(0,y+floor-9,W,4,'#e19e68');
 for(let i=0;i<cols;i++){
 let x=(i+.5)*W/cols,U=W/cols*.57,V=floor*.64;
 if(b.id==='airport')U=W/cols*.9;
 pane(x-U/2,y+floor*.18,U,V,c);
 if(i)box(x-W/cols/2,y,6,floor-8,'#a56646');
 if(['apartment','hotel'].includes(b.id)){
 box(x-U*.62,y+floor*.78,U*1.24,15,'#fff1cb');box(x-U*.62,y+floor*.53,U*1.24,5,dark);
 for(let l=-4;l<=4;l++)box(x+l*U*.15,y+floor*.53,3,floor*.26,dark)}
 else if(i%2===0||b.id==='cafe'){g.save();g.translate(x,y+floor*.94);g.scale(.5,.45);planter(0,0,1,true);g.restore()}
 }}
 let m=W/2;if(front){
 pane(m-44,H-137,88,134,c,true);
 for(let i of [-1,1]){let w=m-91,x=i<0?24:m+67;pane(x,H-133,w,94,c);for(let j=1;j<4;j++)box(x+j*w/4,H-133,4,93,c);
 for(let j=0;j<4;j++)box(x+14+j*w/5,H-61,11,17,choose(['#e0ac6a','#e9c687','#c56a4f']),3);
 box(m+i*54-4,H-159,8,159,'#965a40')}
 }else for(let i=0;i<cols;i++)pane((i+.21)*W/cols,H-139,.58*W/cols,96,c);
 box(0,0,W,20,grad(0,0,0,20,'#39212a80','#3b232300'));
 })
}
function tiles(b,w,d,sg){let [r,k]=schemes[b.id]||schemes.cafe;
 return sprite('roof'+b.x+' '+b.z+sg,w*59,d*59,()=>{
 let W=g.canvas.width,H=g.canvas.height;box(0,0,W,H,k);
 for(let y=H;y>-20;y-=18)for(let j=0;j<W;j+=18){box(j,y-21,17,19,r,3);box(j,y-21,5,18,'#ffffff35',2);box(j+13,y-21,4,18,'#25243628',1);if(rnd()<.2)box(j,y-21,17,19,'#fff3ad18',3)}
 box(0,0,W,H,grad(0,0,W*.4,H,sg?'#fff8c22b':'#1b264331',sg?'#ffdd8c12':'#29304454'))})}
let co,si,scale,W,H,ox,oy,tilt=.575,rise=Math.sqrt(1-tilt*tilt);
function point(x,y,z){return [ox+(co*x-si*z)*scale,oy+((si*x+co*z)*tilt-y*rise)*scale]}
function panel(a,b,c,fill){
 let [x,y]=point(...a),[u,v]=point(...b),[j,k]=point(...c);
 if(typeof fill==='string')poly([[x,y],[u,v],[u+j-x,v+k-y],[j,k]],fill);
 else{g.save();g.transform((u-x)/fill.width,(v-y)/fill.width,(j-x)/fill.height,(k-y)/fill.height,x,y);g.drawImage(fill,0,0);g.restore()}}
function block(x,y,z,w,h,d,f,l,t){
 let X=x+w/2,Z=z+d/2,A=x-w/2,B=z-d/2,Y=y+h;
 if(si>0)panel([X,Y,Z],[X,Y,B],[X,y,Z],l);else panel([A,Y,B],[A,Y,Z],[A,y,B],l);
 if(co>0)panel([A,Y,Z],[X,Y,Z],[A,y,Z],f);else panel([X,Y,B],[A,Y,B],[X,y,B],f);
 panel([A,Y,B],[X,Y,B],[A,Y,Z],t)
}
function pipe(x,y,z,u,v,w,k,r){line(...point(x,y,z),...point(u,v,w),k,r*scale)}
function ring(x,h,z,r,k){dot(...point(x,h,z),r*scale,k,r*scale*tilt)}
function hut(b){
 const {w,d,id}=b,h=b.h-.48,X=w/2,D=d/2,[r,k,wall,name,c]=schemes[id]||schemes.cafe;
 const modern=['airport','hospital','mall','apartment','hotel'].includes(id);
 const peak=id==='airport'?.4:Math.min(1.89,d*.295),z=D+.45,x=X+.43;
 block(0,0,0,w,h,d,facade(b,w,h,co>0),facade(b,d,h,false),wall);
 if(si!==0)panel([Math.sign(si)*X,h,D],[Math.sign(si)*X,h,-D],[Math.sign(si)*X,0,D],'#281b4426');
 if(co>0){
 block(0,.01,D+.26,1.88,.15,.67,'#a98368','#815b4c','#f9d8a5');
 const aw=sprite('shade'+c,w*72,92,()=>{
 let u=g.canvas.width/17;for(let i=0;i<17;i++){box(i*u,0,u+1,92,i%2?'#fff1d2':c);box(i*u,0,2,90,'#82452c30')}
 box(0,0,w*72,92,grad(0,0,0,92,'#30274742','#fff2c128','#fff2c103'))});
 let skirt=sprite('edge'+c,w*72,24,()=>{let u=g.canvas.width/17;for(let i=0;i<17;i++){let x=(i+.5)*u;dot(x,6,u/2,i%2?'#ffe6bd':c,15);box(i*u,0,u+1,8,i%2?'#ffe6bd':c)}});
 let outer=D+1;if(modern||id==='library'||id==='school'){
 let span=id==='mall'||id==='airport'?w+.3:3.62;
 block(0,2.03,D+.63,span,.22,1.3,k,k,c);
 for(let i of [-1,1])block(i*(span/2-.23),0,D+1,.18,2,.18,'#ffedbd','#c19767','#ebbd84')
 }else {panel([-X,2.44,D],[X,2.44,D],[-X,2.06,outer],aw);panel([-X,2.07,outer],[X,2.07,outer],[-X,1.76,outer],skirt)}
 const plaque=sprite('sign'+id,300,66,()=>{box(0,0,300,66,'#633c32',11);box(3,3,294,58,'#ffdc9b',9);box(6,6,288,52,k,8);label(name,150,33,38,'#fff4d4',268,'Georgia,serif')});
 panel([-1.54,2.9,D+.12],[1.54,2.9,D+.12],[-1.54,2.25,D+.12],plaque);
 }
 if(modern){
 block(0,h-.17,0,w+.39,.29,d+.4,k,k,'#ffe6b4');
 block(0,h+.13,0,w+.1,.19,d+.15,c,k,'#f6d9aa');
 block(0,h+.33,0,w-.42,.06,d-.42,k,k,id==='airport'?'#6395ad':'#d2b497');
 if(id==='airport'||id==='mall'){
 for(let i=0;i<6;i++)block(0,h+.4+i*.094,0,w-i*.38,.125,d-i*.58,k,k,r);
 for(let i=-1;i<=1;i++)block(i*w*.23,h+.98,0,1.78,.14,1.4,'#ffe3ac','#b98e6b','#9bd8d7');
 if(id==='airport'){
 for(let i=-4;i<=4;i++)block(i*1.1,h+.4,0,.09,.66,d-.2,'#fff5dc','#d3c59d','#fff6d9');
 if(co>0){let flight=sprite('flight',280,90,()=>{box(0,0,280,90,'#296d8e',10);label('✈   T1',140,49,72,'#fff7d9',254)});
 panel([-1.62,h+1.05,D+.32],[1.62,h+1.05,D+.32],[-1.62,h-.01,D+.32],flight)}
 }
 }else{
 block(-.72,h+.36,-.63,3.25,1.12,2.65,wall,'#bf9d75','#fff0cc');
 block(-.72,h+1.42,-.63,3.51,.24,2.89,r,k,c);
 for(let i=0;i<2;i++)block(1.69,h+.37,i*1.07-.85,1.11,.46,.82,'#9d8670','#73645e','#fff0c8');
 if(id==='hospital'){
 let Y=h+.38;
 block(0,Y,1.1,2.34,2.2,.35,'#fff9e8','#d9c5aa','#fff');
 for(let i of [1,-1]){block(0,Y+.86,1.1+i*.19,1.61,.5,.08,'#da4e3d','#bd432c','#ff7562');block(0,Y+.32,1.1+i*.19,.51,1.59,.08,'#da4e3d','#bd432c','#ff7562')}
 }else{
 for(let i of [-1,1]){pipe(i*X*.85,h+.42,-D+.38,i*X*.85,h+1.65,-D+.38,'#8a5d39',.09);
 let p=point(i*X*.85,h+1.79,-D+.38);dot(...p,.19*scale,'#ffcf73')}
 if(id==='hotel'&&co>0){let stars=sprite('stars',256,60,()=>{box(0,0,256,60,k,8);label('★ ★ ★ ★ ★',128,30,38,'#ffdc73',245)});
 panel([-1.93,h+1.2,D],[1.93,h+1.2,D],[-1.93,h+.33,D],stars)}
 }}
 if(id==='mall'&&co>0){const flower=sprite('pinkflower',132,132,()=>emblem(b,66,66,60,c));panel([-1,h+.96,D+.28],[1,h+.96,D+.28],[-1,h-1.04,D+.28],flower)}
 return
 }
 const side=si>0?1:-1;
 poly([[side*X,h-.01,D],[side*X,h+peak,0],[side*X,h-.01,-D]].map(a=>point(...a)),wall);
 for(let s of [-1,1]){let Z=z*s;
 if(rise*z+co*tilt*peak*s>0){panel([-x,h+peak,0],[x,h+peak,0],[-x,h-.12,Z],tiles(b,w+.85,z,s>0));
 pipe(-x,h-.12,Z,x,h-.12,Z,k,.16);pipe(side*x,h-.12,Z,side*x,h+peak,0,'#ffe3a6',.14)}
 }
 pipe(-x-.06,h+peak,0,x+.06,h+peak,0,k,.25);pipe(-x-.06,h+peak+.08,0,x+.06,h+peak+.08,r,.14);
 if(id==='library'&&co>0){
 for(let i of [-1,1,-.72,.72]){
 let x=i*3.65;block(x,0,D+.5,.26,h-.12,.34,'#fff1d2','#d7b194','#ffefdf');
 for(let y of [0,h-.37])block(x,y,D+.5,.51,.27,.6,'#fff0ba','#d09e79','#fff2cb')
 }
 block(0,h-.2,D+.28,w+.33,.31,1.12,'#fff0be','#c09d80','#f9dfb8');
 }if(id==='school'){
 let y=h+peak-.65;
 block(0,y,.55,2.13,2.54,2.4,'#ffedc8','#cd9877','#ffdda5');
 const face=sprite('clock'+id,180,180,()=>{if(id==='school')clock(90,90,84);else emblem(b,90,90,82,'#df4e41')});
 if(co>0)panel([-.86,y+2.36,1.78],[.86,y+2.36,1.78],[-.86,y+.64,1.78],face);
 for(let i=0;i<10;i++){let a=2.85-i*.27;block(0,y+2.54+i*.138,.55,a,.15,a,k,k,r)}pipe(0,y+3.9,.55,0,y+4.6,.55,'#754331',.07);
 poly([[0,y+4.6,.55],[.85,y+4.32,.55],[0,y+4.12,.55]].map(a=>point(...a)),'#e24441')
 }else{
 if(id!=='airport'){block(-X*.65,h+peak-.61,-.29,.71,1.51,.72,'#bc6747','#8e4237','#ab5341');block(-X*.65,h+peak+.87,-.29,.91,.22,.92,'#f6d69b','#d79f6b','#ffeec4');block(-X*.65,h+peak+1.09,-.29,.55,.05,.5,k,k,k)}
 if(co>0){
 let Y=h+.46;block(.03,h-.09,D-.17,1.68,.95,1.38,wall,'#c88757',wall);
 for(let s of [-1,1])panel([0,Y+1.12,D-1.12],[0,Y+1.12,D+.71],[s*1.13,Y+.21,D-1.12],s===side?r:k);
 poly([[-1,Y+.22,D+.53],[0,Y+1.1,D+.53],[1,Y+.22,D+.53]].map(a=>point(...a)),wall);
 const badge=sprite('badge'+id,132,132,()=>emblem(b,66,66,60,c));panel([-.66,Y+.67,D+.59],[.66,Y+.67,D+.59],[-.66,Y-.65,D+.59],badge)
 }}
}

function car(k,taxi=false){
 const side=Math.sign(si)||1;
 block(0,.28,0,3.98,.86,1.84,k,k,'#ffe8b5');
 block(0,.97,0,2.45,.82,1.74,'#476c76','#72a0aa','#ffedbb');
 for(let i of [-1,0,1])block(i*1.14,1,0,.12,.79,1.77,k,k,k);
 block(0,1.76,0,2.56,.13,1.8,k,k,taxi?'#ffc632':'#fff3d0');
 for(let i of [-1,1]){let p=point(1.31*i,.44,Math.sign(co)*.925);
 for(let [r,k] of [[.415,'#293945'],[.22,'#f4e2be'],[.099,'#687985']])dot(...p,r*scale*Math.max(.44,abs(co)),k,r*scale,-.38*si*Math.sign(co));
 block(side*2,.38,0,.13,.17,1.92,'#325353','#495665','#fff3d4');
 block(side*2,.65,i*.59,.09,.25,.35,'#fff4ad','#fffde5','#fff6cd')}
 if(taxi){block(0,1.89,0,.86,.32,.61,'#fff4bc','#e8d080','#fff');block(0,.67,Math.sign(co)*.93,3.81,.13,.05,'#2b6466','#306369','#315959')}
}
function landmark(b){
 let {id,w,d}=b;g.lineCap='round';
 if(id==='railway'){
 let D=d/2
 block(0,0,0,w+.2,.23,d+.4,'#ccbfa9','#adad9b','#f6dfba')
 block(0,.23,-.38,w-.3,3.2,d-.9,'#366377','#386278','#b0d7ce')
 if(co>0){
 for(let i=-3;i<=3;i++){
  block(i,.26,D-.80,.94,2.77,.09,Math.abs(i)<=1?'#25495c':'#76b8c5','#244e59','#f9e8bd')
  block(i,.4,D-.72,.83,1.68,.06,Math.abs(i)<=1?'#42788a':'#9bd3cf','#517985','#9dc4bb')
  block(i,.96,D-.68,.86,.09,.05,'#ffe9b1','#efdcb0','#f2c57f')
 }
 for(let i of [-3.27,-1.45,1.45,3.27])block(i,.1,D-.28,.23,3.05,.39,'#ffddb2','#ae705e','#ffedc6')
 block(0,2.39,D-.24,6.7,.24,1.35,'#db7c48','#ba674b','#ffe19a')
 }
 block(0,3.15,0,w+.38,.37,d+.28,'#925139','#844938','#d97c56')
 for(let i=0;i<6;i++)block(0,3.52+i*.12,0,w+.45-i*.14,.15,d+.34-i*.76,'#b9583c','#a24835','#e89161')
 if(co>0){
 panel([-2.44,3.62,D+.24],[2.44,3.62,D+.24],[-2.44,2.64,D+.24],sprite('railway-name',560,112,()=>{box(0,0,560,112,'#fae1a6',14);box(5,5,550,102,'#174355',12);g.fillStyle='#fff7d8';g.font='bold 66px sans-serif';g.textAlign='center';g.fillText('万 象 站',280,80)}))
 panel([-.57,4.81,D+.09],[.57,4.81,D+.09],[-.57,3.67,D+.09],sprite('railway-clock',180,180,()=>clock(90,90,79)))
 }
 return
}
if(id==='road')return car('#fcb333',true);
 if(id==='street'||id==='subway'){
 let D=d/2,metro=id==='subway';
 if(metro)for(let i=0;i<11;i++)block(0,.02,D-.35-i*.4,w-.7,.05,.41,'#818d89','#777',i<8?'#b6c8c0':'#576f72');
 block(0,0,-D,w,2.81,.16,metro?'#214c57':'#719b9a','#456a66','#b3dfe6');
 for(let s of [-1,1]){block(s*(w/2-.15),0,0,.31,.8,d,'#ecdebe','#689d8d','#f8eec6');for(let v of [-1,1])block(s*(w/2-.16),0,v*(D-.2),.2,3,.2,'#458578','#2b635d','#9dcba9')}
 if(!metro)block(0,.33,0,3,.26,.7,'#ba653b','#874032','#ffbd7c');
 block(0,2.86,0,w+.45,.39,d+.27,'#205251','#285557','#53a897');
 for(let i=-w/2;i<w/2;i+=.53)pipe(i,3.3,-D,i,3.3,D,'#77bfb3',.055);
 if(metro&&co>0)panel([-.74,3.75,D+.16],[.74,3.75,D+.16],[-.74,2.32,D+.16],sprite('rail',130,130,()=>{dot(65,65,64,'#fbf3d6');dot(65,65,59,'#275c74');box(32,24,66,68,'#ffefc9',14);box(38,34,54,33,'#4e9399',6);for(let x of [46,84]){dot(x,78,6,'#275c74');line(x,91,x+(x-65)*.55,105,'#fffada',7)}}));return
 }
 if(id==='plane'){
 function turbine(x){
 for(let i=0;i<35;i++){
 let z=(i/34-.5)*1.95*Math.sign(co),p=point(x,.99,z),r=(.39+.13*Math.sin(i/34*pi))*scale;
 dot(...p,r,'#245787');dot(p[0]-.04*scale,p[1]-.09*scale,r*.92,'#498dc1');dot(p[0]-.08*scale,p[1]-.29*scale,r*.53,'#8cd9eb',r*.36)}
 let q=point(x,1.02,.98*Math.sign(co));for(let [r,k] of [[.405,'#c7e4eb'],[.32,'#233e56'],[.11,'#6baac9']])dot(...q,r*scale,k,r*scale*(.55+.34*abs(co)))
 }
 let wing=(s)=>poly([[0,1.5,-.97],[5.9*s,1.22,-2.99],[5.8*s,1.32,-1.97],[0,1.61,1.42]].map(p=>point(...p)),'#eef2ff');
 for(let s of [-1,1]){wing(s);turbine(s*2.87);pipe(s*5.9,1.22,-2.93,s*5.93,1.85,-3.29,'#217bac',.17)}
 poly([[-2.66,1.91,-5],[0,2,-3],[2.66,1.91,-5]].map(p=>point(...p)),'#3388b9');
 for(let i=0;i<=250;i++){let z=(co>0?1:-1)*(i/25-5),r=Math.sqrt(Math.max(.02,1-(Math.max(0,abs(z)-3)/2)**2));let p=point(0,1.68,z);dot(...p,r*scale,'#b6cddc');dot(p[0],p[1]-.18*scale,r*scale*.98,'#fffdfa',r*scale*.85)}
 for(let i=-3;i<=3;i+=.52)dot(...point(Math.sign(si)*.93,1.97,i),.109*scale,'#254e69',.16*scale);
 if(co>0)pipe(-.51,2.12,4.56,.51,2.12,4.56,'#346582',.37);
 poly([[0,2.2,-4.8],[0,4.74,-5.37],[0,4.74,-4.18],[0,2.2,-2.56]].map(p=>point(...p)),'#2689ba');
 pipe(0,4.74,-5.37,0,4.74,-4.18,'#f5ba52',.18);
 pipe(.91*Math.sign(si),1.41,-3,.91*Math.sign(si),1.41,3,'#57a6cb',.106);return
 }
 if(b.kind==='tower'){block(0,0,0,1.48,7.3,1.48,'#f9ebd6','#9cb4ae','#ffecce');
 for(let [y,w,k,h] of [[7,3.27,'#438884',.4],[7.4,3,'#346479',1.55],[8.95,3.6,'#f9e5bd',.4],[9.35,2,'#51878d',.3]])block(0,y,0,w,h,w,k,k,k);
 for(let i=-1;i<=1;i++){pipe(i*.84,7.4,1.51*Math.sign(co),i*.84,8.95,1.51*Math.sign(co),'#a5d1cc',.09);pipe(Math.sign(si)*1.51,7.4,i*.84,Math.sign(si)*1.51,8.95,i*.84,'#a5d1cc',.09)}
 pipe(0,9.6,0,0,11,0,'#b2433a',.12);dot(...point(0,11,0),.17*scale,'#ffcb63');return}
 if(id==='mountain'){
 for(let [x,z,h,r] of [[-4,-2,6,4.5],[1,-3,9.7,5.84],[5,1,5,4.4],[-2.9,2,4.75,4.1]]){
 for(let j=0;j<120;j++){
 let u=j/120,a=r*(1-u)**.66,[U,V]=point(x,h*u,z);
 let sun=grad(U-a*scale,V,U+a*scale,V,'#a4cf71','#77b464','#41856a');
 let pine=grad(U-a*scale,V,U+a*scale,V,'#72a963','#468963','#2e6e61');
 let snow=grad(U-a*scale,V,U+a*scale,V,'#fffedc','#fffae1','#b1dada');
 dot(U,V,a*scale,u>.80&&h>7?snow:u>.57?sun:u>.535?'#e1b573':pine,a*scale*tilt)
 }
 for(let j=0;j<24;j++){let p=point(x+C(j*2.4)*r*.85,h*.13,z+S(j*2.4)*r*.85);dot(...p,scale*(.33+.17*S(j)),'#52965a',scale*.3)}
 for(let i=0;i<9;i++){let [u,v]=point(x+C(i*4)*r*.68,h*.28,z+S(i*4)*r*.72);g.drawImage(foliage(2,i%3),u-scale,v-2.4*scale,2*scale,2.4*scale)}
 }return}
 if(id==='pool'||id==='track'){for(let s of [-1,1]){let x=s*(id==='pool'?3.17:3.7);for(let j of [-1,1])pipe(x,0,j,x,1.2,j,'#fff9da',.094);pipe(x,1.2,-1,x,1.2,1,'#fff9da',.094);if(id==='track')for(let i=-1;i<=1;i+=.2)pipe(x,1.2,i,x+s*.62,0,i,'#ffffffa6',.033)}
 return}
 if(id==='river')return;
 if(id==='park'){
 for(let [a,h,k] of [[2.38,.09,'#ae8768'],[2.26,.2,'#ead09a'],[2.18,.4,'#ffe5b4'],[1.93,.43,'#56c8d2'],[1.54,.46,'#86e4da'],[.68,.62,'#dba473'],[.41,1.38,'#ffeab7'],[1.12,1.5,'#ce9d70'],[1.15,1.67,'#fff1cb'],[1,1.72,'#67d0d6']])ring(0,h,0,a,k);
 for(let i=0;i<9;i++){let a=i*tau/9;g.beginPath();g.moveTo(...point(0,1.72,0));g.quadraticCurveTo(...point(C(a),3.2,S(a)),...point(C(a)*1.76,.49,S(a)*1.76));stroke('#dbffffdb',scale*.073)}
 dot(...point(0,2.13,0),scale*.29,'#fff7cf');return
 }
 hut(b)
}
const cache=new Map;
function asset(b){
 if(cache.has(b))return cache.get(b);
 let prev=[scale,ox,oy],n=b.id==='mountain'?32:56,m=Math.hypot(b.w,b.d)/2+1.29,h=b.h+4+tilt*m;
 scale=n;ox=m*n;oy=h*n;
 let c=surface(m*2*n,(h+m*tilt+1)*n);c.getContext('2d',{willReadFrequently:true});paint(c,()=>landmark(b));
 [scale,ox,oy]=prev;let res={c,m,h,n};cache.set(b,res);return res
}
const plaza={x:0,z:-15,w:5,d:5,h:3,id:'park'},all=[...stores,...decorBuildings,plaza],cars=[{x:0,z:.97,w:4,d:2,h:2},{x:0,z:-.97,w:4,d:2,h:2}];
let backing=null,land=null,deltaX=0,deltaY=0,angle=-99,hit=[],lastT=-100,sceneW=0,sceneH=0;
const soft=sprite('soft',128,128,()=>{let f=g.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,'#24334066');f.addColorStop(.65,'#38484440');f.addColorStop(1,'#455f4900');box(0,0,128,128,f)});
function shadow(u,v,r,d){g.drawImage(soft,u-r*scale,v-d*scale,2*r*scale,2*d*scale)}
const toGround=(x,y)=>{let a=(x-ox)/scale,b=(y-oy)/scale/tilt;return [a*co+b*si,b*co-a*si]};
function pickStore(u,v){
 const aim=toGround(u,v);u-=deltaX;v-=deltaY;for(let i=hit.length-1;i>=0;i--){let {x,y,w,h,b,c}=hit[i];if(u>=x&&u<x+w&&v>=y&&v<y+h&&c.getContext('2d').getImageData(Math.floor((u-x)*c.width/w),Math.floor((v-y)*c.height/h),1,1).data[3]>60)return b}
 let [x,z]=aim;return stores.find(b=>b.id==='river'?water(x,z)&&!Outdoors.bridge(x):abs(x-b.x)<b.w/2&&abs(z-b.z)<b.d/2)
}
const view={unproject:toGround,pickStore};
function render(t,a,route,goal){
 W=canvas.clientWidth;H=canvas.clientHeight;
 if(!W||!H)return view;
 const ratio=Math.min(devicePixelRatio||1,1.5,2100/W,1880/H);
 if(t-lastT<30&&!player.moving&&angle===camera.angle&&W===sceneW&&H===sceneH)return view;
 sceneW=W;sceneH=H;lastT=t;
 if(angle!==camera.angle){cache.clear();angle=camera.angle;land=null}
 if(canvas.width!==Math.round(W*ratio)||canvas.height!==Math.round(H*ratio)){canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio)}
 g.setTransform(ratio,0,0,ratio,0,0);g.imageSmoothingEnabled=true;
 co=C(angle);si=S(angle);scale=Math.min(W/(W<H?13:25),H/16.8)*camera.zoom;
 ox=W*.5-(camera.x*co-camera.z*si)*scale;oy=H*.64-(camera.x*si+camera.z*co)*tilt*scale;
const margin=166,newX=ox,newY=oy;
 let queue=[];
 const place=(x,z,r,draw,offset=0)=>{let [u,v]=point(x,0,z);if(u<-r*scale||u>W+r*scale||v<-r*scale||v>H+r*scale)return false;queue.push({u,r:r*scale,v:v+offset*scale,draw:()=>draw(u,v)});return true};
 if(!land||abs(ox-land.x)>margin-3||abs(oy-land.y)>margin-3||land.scale!==scale||land.w!==W||land.h!==H||land.ratio!==ratio){
 land={x:ox,y:oy,scale,w:W,h:H,ratio};ox+=margin;oy+=margin;W+=2*margin;H+=2*margin;
 if(!backing||backing.width!==Math.ceil(W*ratio)||backing.height!==Math.ceil(H*ratio))backing=surface(W*ratio,H*ratio);
 paint(backing,()=>{
 g.setTransform(ratio,0,0,ratio,0,0);
 box(0,0,W,H,'#a8d9d1');panel([-60,0,-70],[60,0,-70],[-60,0,52],ground);
 hit=[];
 for(let b of all){if(b.id==='river')continue;
 if(place(b.x,b.z,b.w+b.h+3,(u,v)=>{
 let {c,m,h,n}=asset(b),x=u-m*scale,y=v-h*scale,w=c.width*scale/n,height=c.height*scale/n;
 g.drawImage(c,x,y,w,height);
 if(b.s&&!land.replay){hit.push({x,y,w,h:height,b,c})}
 })){
 if(b.id==='plane'){
 shadow(...point(b.x,0,b.z),5.95,2.43);
 }else if(!['pool','track','mountain'].includes(b.id)){
 shadow(...point(b.x,0,b.z),b.w*.94,b.d*.65);
 const p=[];for(let [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]])p.push(point(b.x+i*b.w*.53,0,b.z+j*b.d*.54));
 for(let k of [0,1,2,3]){let q=p[(k+1)%4],r=p[k],U=scale*b.h*.28,V=scale*b.h*-.13;poly([q,r,[r[0]+U,r[1]+V],[q[0]+U,q[1]+V]],'#3e404a29')}
 }}}
 for(let {x,z,s,p,variant} of plants){if(place(x,z,5.6*s,(u,v)=>{let l=s*scale;g.drawImage(foliage(p,variant),u-1.88*l,v-4.53*l,3.76*l,4.67*l)})){
 let [u,v]=point(x,0,z);shadow(u,v,1.5*s,.74*s);shadow(u+scale*s,v-.41*scale*s,2.36*s,1.16*s);
 if(p===1)for(let j=0;j<35;j++){let f=scale*s;dot(u+C(j*4)*f*(j%8)*.26,v+S(j*4)*f*(j%9)*.13,.039*scale,'#ffe1de',scale*.023,j)}
 }}
 for(let {x,z,kind,s} of props)if(place(x,z,3.6,(u,v)=>{let l=s*scale;g.drawImage(prop(kind),u-1.5*l,v-3.04*l,3*l,3.2*l)}))shadow(...point(x,0,z),kind==='lamp'?.36:1.37,.46);
 for(let x of [0,-24])for(let i of [-1,1]){let a=x+1.38*i,z=riverZ(x);place(a,z,5,()=>{for(let j=-3;j<=3;j++)pipe(a,0,z+j,a,1,z+j,'#a64430',.15);pipe(a,.8,z-3.45,a,.8,z+3.45,'#dd6443',.17)})}
 queue.sort((a,b)=>a.v-b.v);for(let item of queue)item.draw();
 });land.layers=queue;queue=[];ox=newX;oy=newY;W-=2*margin;H-=2*margin
 }
 deltaX=ox-land.x-margin;deltaY=oy-land.y-margin;
 g.drawImage(backing,deltaX,deltaY,backing.width/ratio,backing.height/ratio);
 let tags=stores.slice();
 if(!reducedMotion)for(let i=0;i<68;i++){
  let x=-46+i*.81,z=riverZ(x)+1.67*S(i*8.94),a=(1+S(t*.0022+i*416))/2;
  if(Outdoors.bridge(x)||a<.5)continue;
  let [u,v]=point(x,.04,z);if(u<0||u>W||v<0||v>H)continue;let n=a*scale*.091;line(u-n,v,u+n,v,'#ffffebcf',1.5);line(u,v-n,u,v+n,'#ffffebbd',1.5)
 }
 for(let i=0;i<2;i++){let b=cars[i];b.x=(i===0?1:-1)*((t*(i?.0024:.0031)+i*56)%88-44);
 place(b.x,b.z,4,(u,v)=>{let p=ox,q=oy;ox=u;oy=v;shadow(u,v,2.5,.87);car(i?'#5199ac':'#ee7761');ox=p;oy=q})}
 if(goal){for(let [i,p] of route.entries())if(i%2===0)ring(p[0],.04,p[1],.104,'#fff9ce');ring(goal[0],.03,goal[1],.43,'#fb984e');ring(goal[0],.06,goal[1],.29,'#fff7c6')}
 function drawHuman(a,u,v,dir,hero=false){g.save();g.translate(u,v);let l=scale*(hero?.018:.0145);g.scale(l,l);human(a,hero?player.walk:t*.004,dir,hero?player.moving:true,t%4020<110);g.restore()}
 for(let b of npc){let T=t*.00023*b.speed,x=b.x+S(T)*2,z=b.z+C(T)*1.2;
 if(place(x,z,3,(u,v)=>drawHuman(b,u,v,Math.atan2(2*C(T),-1.2*S(T))-angle)))shadow(...point(x,0,z),.62,.29)}
 // Repaint only foreground fragments over moving road traffic and townspeople.
 queue.sort((a,b)=>a.v-b.v);
 for(let actor of queue){
   actor.draw();
   let r=(actor.r>3.5*scale?2.62:.86)*scale;
   g.save();g.beginPath();g.rect(actor.u-r,actor.v-3.4*scale,r*2,4.85*scale);g.clip();
   g.translate(deltaX,deltaY);ox-=deltaX;oy-=deltaY;land.replay=true;
   for(let item of land.layers)if(item.v+deltaY>actor.v&&item.v+deltaY-actor.v<item.r+scale&&abs(item.u+deltaX-actor.u)<item.r+r)item.draw();
   land.replay=false;ox+=deltaX;oy+=deltaY;g.restore()
 }
 let [u,v]=point(player.x,0,player.z);
 const behind=pickStore(u,v-1.43*scale);if(behind&&!['pool','river','track'].includes(behind.id)&&point(behind.x,0,behind.z)[1]>v){
   g.save();g.beginPath();g.ellipse(u,v-1.02*scale,1.22*scale,1.84*scale,0,0,tau);g.clip();g.globalAlpha=.72;
   panel([-60,0,-70],[60,0,-70],[-60,0,52],ground);g.restore()
 }
 shadow(u,v,.83,.36);
 g.beginPath();g.ellipse(u,v,scale*.68,scale*.35,0,0,tau);stroke('#ffffd9',2.5);
 drawHuman(a,u,v,-player.yaw-angle,true);
 let dy=v-2.75*scale-9;g.font='bold 12px system-ui';let width=Math.min(150,g.measureText(a.name).width+22);
 box(u-width/2,dy-12,width,23,'#25453fea',11);label(a.name,u,dy,12,'#fff8de',width-12);
 if(!reducedMotion)for(let i=0;i<27;i++){let f=i*977.4+t*.0004,U=(i*723.1+t*.019+23*S(f))%(W+80)-40,V=(i*102.6+t*.026)%(H+25);dot(U,V,2.9,'#ffe3e1b8',1.36,f)}

 const used=[[u-width/2,dy-14,u+width/2,v+6],[0,0,W<700?190:250,90],[W-(W<700?137:222),0,W,W<700?218:286],[0,H-157,164,H],[W-62,0,W,H*.72]];
 tags.sort((a,b)=>Math.hypot(player.x-a.x,player.z-a.z)-Math.hypot(player.x-b.x,player.z-b.z));
 for(let b of tags){let top=b.h+(b.id==='hospital'?3.2:b.id==='school'?5.3:['plane','mountain'].includes(b.id)?1.4:['river','pool','track','road','street','subway'].includes(b.id)?.61:1.98);
 let [x,y]=point(b.x,top,b.z);let el=b.label;let half=W<700?44:62;
 if(x<half||x>W-half||y<-scale*3||y>H-15){el.hidden=true;continue}y=Math.max(54,y-7);if(y<140&&x<250+half)y=147;
 if(used.some(([l,t,r,d])=>x+half>l&&x-half<r&&y>t&&y-54<d)){el.hidden=true;continue}
 used.push([x-half,y-51,x+half,y+4]);el.hidden=false;el.style.left=x+'px';el.style.top=y+'px'
 }
 return view
}
let mapBase;function map(){
 if(!mapBase)mapBase=paint(surface(mini.width,mini.height),()=>{
 const w=mini.width,h=mini.height;g.scale(w/96,h/103);g.translate(48,60);
 g.drawImage(ground,12*tex,10*tex,96*tex,103*tex,-48,-60,96,103);
 for(let {x,z,p} of plants)dot(x,z,1.19,p===1?'#ef9b9a':'#6ca15c');
 for(let b of stores){if(b.id==='river')continue;
 box(b.x-b.w/2,b.z-b.d/2,b.w,b.d,'#fff4d6',1);
 box(b.x-b.w/2+.36,b.z-b.d/2+.36,b.w-.72,b.d-.72,b.roof,1)}
 });
 paint(mini,()=>{
 g.drawImage(mapBase,0,0);g.scale(mini.width/96,mini.height/103);g.translate(48,60);
 g.translate(player.x,player.z);dot(0,0,3.6,'#ffffff85');dot(0,0,2.45,'#fff');dot(0,0,1.78,'#e14333')
 })
}
return {render,portrait,map}
}

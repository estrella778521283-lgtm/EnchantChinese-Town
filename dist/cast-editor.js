// Per-lesson overrides keep the original art and scripts intact.
const castEditor=(()=>{
 const get=id=>document.getElementById(id), lesson=get('lesson'),stage=get('sceneCanvas').parentElement;
 const edit=get('editCast'),panel=document.createElement('aside'),overlay=document.createElement('div');
 panel.id='castTools';panel.hidden=true;panel.setAttribute('aria-label','调整人物和物品');
 overlay.id='castOverlay';overlay.tabIndex=-1;overlay.hidden=true;stage.append(overlay);stage.parentElement.append(panel);
 panel.innerHTML=`
  <div class="ct-head"><strong>调整人物和物品</strong><button id="castReset" class="ct-reset">恢复本课默认</button></div>
  <div class="ct-body">
   <div class="ct-mode"><button id="modePeople">人物</button><button id="modeItems">物品</button></div>
   <div class="ct-note" id="castNote" hidden>原图里的人物和背景画在一起。切到分层版可以编辑人物，取消则保留原图。<button id="castSplit">切换到分层版</button></div>
   <p id="castHint">拖动左边的人物，或用方向键微调。</p>
   <div class="ct-tabs" id="castTabs"></div>
   <div id="castSizeTools">
    <label for="castScale"><span id="castScaleLabel">人物大小</span><output id="castPercent"></output></label>
    <div class="ct-size"><button id="castMinus" aria-label="缩小人物">−</button><input type="range" id="castScale" min="25" max="220" step="1"><button id="castPlus" aria-label="放大人物">＋</button></div>
    <div class="ct-actions"><button id="castFlip" title="左右翻转，保持位置和大小">镜像翻转</button><button id="castFront">移到前面</button><button id="castCircle">圆形头像</button><button id="castUndo">重置此人</button><button id="castRemove">移除</button></div>
   </div>
   <div class="ct-divider" id="castPicker">
    <label id="castNames">替换形象<select id="castWho"></select></label>
    <label class="ct-search" id="itemLabel"><span id="itemAction">替换物品</span><input type="search" id="itemSearch" placeholder="搜索物品，如笔" autocomplete="off"></label>
    <button id="castUpload">使用自己的图片</button><input type="file" accept="image/webp,image/png,image/jpeg" hidden id="castFile">
    <div id="castPoses" class="ct-grid"></div>
    <p role="status" id="castStatus"></p>
    <p>仅改变画面，保留原课文和配音。设置保存在当前浏览器。</p>
   </div>
  </div>
  <footer><button id="castCancel">取消</button><button id="castSave">保存本课</button></footer>
`;
 const bySrc=new Map();
 for(const [name,items] of Object.entries(castLibrary)){
  get('castWho').add(new Option(name,name));
  for(const src of Object.keys(items))bySrc.set(src,name)
 }
 let id='',saved={},draft=null,slots=[],chosen='',drag=null,flat=false,session=0;
 const key=()=> 'ec-cast-v1:'+id;
 const base=()=>({x:0,y:0,scale:1,flip:false,front:false});
 const value=k=>({...base(),...(draft||saved)[k]});
 const uri=src=>src.startsWith('data:image/')?src:'art/'+src.replace(/^items\//,'props/school/web/')+'.webp';
 const slot=()=>slots.find(s=>s.key===chosen);
 // Account for the padding in full-length portraits and distinguish them from close-ups.
 function fit(original,src){
  if(!src||original===src||src.startsWith('data:'))return 1;
  function factor(key){
   if(key==='firstday/teacher')return .94;
   if(key.startsWith('firstday/')){
    if(/-(listen|laugh|sorry|speak|puzzled|surprised)$/.test(key)||key.endsWith('/molly'))return .56;
    return key.includes('xiaoya-')?.91:key.includes('mary-')?.97:1
   }
   return /^(c[0-9]+_|staff\/)/.test(key)?.60:1
  }
  return factor(src)/factor(original)
 }
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 function begin(l){
  if(id===l.id)return;
  if(draft)close(false);
  id=l.id;people=[];slots=[];meta={};chosen='';flat=false;edit.disabled=true;
  try{saved=JSON.parse(localStorage.getItem(key()))||{}}catch{saved={}}
 }
 const props=mountSceneItems(stage,uri);
 let people=[],meta={},mode='people';
 const isObject=()=>mode==='items';
 function sync(list,original=false,info={}){
  people=list;flat=original;meta={...info,original};
  edit.disabled=!!draft;
  refresh()
 }
 function refresh(){
  const before=slots.map(s=>s.key+':'+s.name+':'+s.hidden).join();
  slots=people.concat(props.render(draft||saved,meta));
  if(!draft)return;
  if(chosen!=='new'&&!slot())chosen=slots.find(s=>!!s.object===isObject())?.key||(isObject()?'new':'');
  if(before!==slots.map(s=>s.key+':'+s.name+':'+s.hidden).join())controls();
  marks()
 }
 function marks(){
  const W=stage.clientWidth,H=stage.clientHeight;
  const visible=slots.filter(s=>!s.hidden);
  for(const box of Array.from(overlay.children))if(!visible.some(s=>s.key===box.dataset.key))box.remove();
  for(const s of visible){
   let box=get('ct-'+s.key);
   if(!box){
    box=document.createElement('div');box.className='ct-hit';box.id='ct-'+s.key;
    box.dataset.key=s.key;overlay.append(box)
   }
   box.dataset.name=s.name;
   let {x,y,w,h}=s.bounds();
   const left=clamp(x,1,W-24),top=clamp(y,1,H-24);
   Object.assign(box.style,{left:left+'px',top:top+'px',width:Math.max(22,Math.min(W-1,x+w)-left)+'px',height:Math.max(22,Math.min(H-1,y+h)-top)+'px',zIndex:s.object?'4':value(s.key).front?'2':'1'});
   box.classList.toggle('on',s.key===chosen);if(s.key===chosen)box.style.zIndex=s.object?'5':'3'
  }
 }
 function select(k){
  chosen=k;mode=(k==='new'||slot()?.object)?'items':'people';
  get('itemSearch').value='';
  panel.querySelector('.ct-body').scrollTop=0;
  controls();marks()
 }
 function switchMode(m){
  const pool=slots.filter(s=>!!s.object===(m==='items'));
  select(pool.find(s=>s.speaking)?.key||pool[0]?.key||(m==='items'?'new':''))
 }
 function controls(){
  if(!draft)return;
  const obj=isObject(),s=slot(),v=value(chosen),adding=chosen==='new';
  get('modeItems').setAttribute('aria-pressed',obj);
  get('modePeople').setAttribute('aria-pressed',!obj);
  get('castStatus').textContent='';
  get('castNote').hidden=obj||!flat;
  get('castHint').hidden=!obj&&flat;
  get('castHint').textContent=obj?(adding?'从下方选择一件物品，添加到本课画面。':'拖动物品调整位置，点下方图片直接替换。'):'拖动左边的人物，或用方向键微调。';
  get('castTabs').replaceChildren(...slots.filter(t=>!!t.object===obj).map(t=>{
   const b=document.createElement('button');b.textContent=t.name+(t.hidden?' · 已隐藏':'');b.setAttribute('aria-pressed',t.key===chosen);
   b.onclick=()=>select(t.key);return b
  }));
  if(obj){
   const b=document.createElement('button');b.id='castAdd';b.textContent='＋ 添加物品';b.onclick=()=>select('new');
   get('castTabs').append(b)
  }
  get('castPicker').hidden=!s&&!adding;get('castSizeTools').hidden=!s;
  if(!s&&!adding)return;
  get('castNames').hidden=obj;get('itemLabel').hidden=!obj;
  get('itemAction').textContent=adding?'添加物品':'替换物品';
  get('castScaleLabel').textContent=obj?'物品大小':'人物大小';
  for(const id of ['castPlus','castMinus'])get(id).setAttribute('aria-label',(id==='castPlus'?'放大':'缩小')+(obj?'物品':'人物'));
  get('castUndo').textContent=obj?'重置物品':'重置此人';
  get('castRemove').hidden=!obj;
  get('castRemove').textContent=s?.extra?'移除':v.hide?'显示':'隐藏';
  get('castFlip').hidden=!!s?.card;
  get('castFront').hidden=obj||!!s?.round;
  get('castCircle').hidden=obj?!!s?.card:!s?.portrait;
  get('castCircle').textContent=obj?'圆形底板':'圆形头像';
  if(!obj)get('castWho').value=bySrc.get(v.src||s.src)||bySrc.get(s.src)||'杨老师';
  get('castPoses').scrollTop=0;
  showPoses()
 }
 function update(){
  const v=value(chosen);
  get('castScale').value=Math.round(v.scale*100);get('castPercent').value=get('castScale').value+'%';
  get('castCircle').setAttribute('aria-pressed',isObject()?(v.disc??slot()?.disc??false):(v.circle??!v.src));
  get('castFlip').setAttribute('aria-pressed',v.flip);
  get('castFront').setAttribute('aria-pressed',v.front);
  get('castFront').textContent=v.front?'放回原层':'移到前面';
  const selected=v.src||slot()?.src;
  for(const b of get('castPoses').children)b.setAttribute('aria-pressed',b.dataset.src===selected)
 }
 function useImage(src){
  if(chosen==='new'){
   const count=slots.filter(s=>s.object).length;
   const key='extra-'+Date.now();
   draft[key]={initial:src,left:.5+((count%3)-1)*.17,top:.47+(count%4)*.08};
   refresh();select(key)
  }else change(isObject()?{src,hide:false}:{src,circle:src.includes('-avatar-')})
 }
 function showPoses(){
  const obj=isObject(),grid=get('castPoses'),filter=get('itemSearch').value.trim();
  const names=obj?itemLibrary:castLibrary[get('castWho').value];
  grid.classList.toggle('props',obj);
  grid.replaceChildren(...Object.entries(names).filter(([,label])=>!obj||label.includes(filter)).map(([src,label])=>{
   const b=document.createElement('button'),pic=new Image();
   pic.src=uri(src);pic.alt='';pic.draggable=false;b.dataset.src=src;
   b.append(pic,src.includes('-avatar-')?'头像 · '+label:label);
   b.onclick=()=>useImage(src);return b
  }));
  if(!grid.children.length){const p=document.createElement('p');p.textContent='没有找到，可以上传自己的图片。';grid.append(p)}
  update()
 }
 function change(next){
  if(!draft||!slot())return;
  draft[chosen]={...value(chosen),...next};
  if(next.x===undefined)update();
  if(isObject())refresh();else drawScene()
 }
 get('modePeople').onclick=()=>switchMode('people');
 get('modeItems').onclick=()=>switchMode('items');
 get('itemSearch').oninput=showPoses;
 get('castSplit').onclick=()=>{draft.layered=true;drawScene()};
 get('castRemove').onclick=()=>{
  if(!slot())return;
  if(slot().extra){delete draft[chosen];refresh();switchMode('items')}
  else change({hide:!value(chosen).hide})
 };
 function open(){
  if(draft||!active)return;
  stopSpeech();stopFeedbackSound();session++;
  draft=structuredClone(saved);
  get('castNote').hidden=!flat;get('castStatus').textContent='';
  panel.hidden=overlay.hidden=false;lesson.classList.add('cast-open');
  edit.setAttribute('aria-expanded','true');edit.disabled=true;
  for(const node of [lesson.querySelector('.lessonbar'),get('chapterSelect'),get('courseShortcuts'),get('home')])node.inert=true;
  switchMode(flat?'items':'people');
  drawScene();get('castCancel').focus()
 }
 function close(redraw=true){
  get('castReset').textContent='恢复本课默认';session++;draft=null;drag=null;panel.hidden=overlay.hidden=true;
  overlay.replaceChildren();lesson.classList.remove('cast-open');
  edit.setAttribute('aria-expanded','false');edit.disabled=false;
  for(const node of [lesson.querySelector('.lessonbar'),get('chapterSelect'),get('courseShortcuts'),get('home')])node.inert=false;
  if(redraw){drawScene();edit.focus()}
 }
 function save(next){
  try{if(Object.keys(next).length)localStorage.setItem(key(),JSON.stringify(next));else localStorage.removeItem(key())}
  catch{toast('本机空间不足，换一张较小的图片再保存。');return}
  saved=next;close();toast(Object.keys(next).length?'已保存本课画面':'已恢复本课默认画面')
 }
 edit.onclick=open;get('castCancel').onclick=()=>close();
 get('castSave').onclick=()=>save(draft);
 get('castReset').onclick=()=>{
  if(get('castReset').textContent==='确认恢复'){save({});return}
  get('castReset').textContent='确认恢复';
  setTimeout(()=>get('castReset').textContent='恢复本课默认',3000)
 };
 get('castUndo').onclick=()=>{
  if(!slot())return;
  const old=value(chosen);
  if(slot().extra)draft[chosen]={initial:old.initial,left:old.left,top:old.top};
  else delete draft[chosen];
  if(isObject())refresh();else drawScene();
  controls()
 };
 get('castWho').onchange=showPoses;
 get('castScale').oninput=e=>change({scale:+e.target.value/100});
 for(const [btn,step] of [['castMinus',-5],['castPlus',5]])
  get(btn).onclick=()=>change({scale:clamp(+get('castScale').value+step,25,220)/100});
 get('castCircle').onclick=()=>change({[isObject()?'disc':'circle']:get('castCircle').getAttribute('aria-pressed')!=='true'});
 get('castFlip').onclick=()=>change({flip:!value(chosen).flip});
 get('castFront').onclick=()=>change({front:!value(chosen).front});
 get('castUpload').onclick=()=>get('castFile').click();
 get('castFile').onchange=async e=>{
  const f=e.target.files[0],ticket=session,k=chosen;e.target.value='';if(!f)return;
  if(!/^image\/(png|webp|jpeg)$/.test(f.type)||f.size>1500000){toast('请选择不超过 1.5 MB 的 PNG、WebP 或 JPG 图片');return}
  const reader=new FileReader();reader.onload=async()=>{
   const pic=new Image();pic.src=reader.result;
   try{await pic.decode()}catch{toast('这张图片无法打开');return}
   if(ticket!==session||chosen!==k)return;
   useImage(pic.src);get('castStatus').textContent='已换成 '+f.name
  };reader.readAsDataURL(f)
 };
 function move(v,x,y){
  change({x:clamp(v.x+x/stage.clientWidth,-1,1),y:clamp(v.y+y/stage.clientHeight,-1,1)})
 }
 overlay.onpointerdown=e=>{
  const k=e.target.dataset.key;if(!k||drag||e.button!==0)return;
  e.preventDefault();overlay.focus({preventScroll:true});if(chosen!==k)select(k);
  overlay.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,v:value(k),id:e.pointerId}
 };
 overlay.onpointermove=e=>{if(drag?.id===e.pointerId)move(drag.v,e.clientX-drag.x,e.clientY-drag.y)};
 overlay.onlostpointercapture=()=>drag=null;
 document.addEventListener('keydown',e=>{
  if(!draft)return;
  e.stopImmediatePropagation();
  if(e.key==='Escape'){close();return}
  if(['SELECT','INPUT'].includes(e.target.tagName))return;
  let vec={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(vec){e.preventDefault();let step=e.shiftKey?10:1;move(value(chosen),vec[0]*step,vec[1]*step)}
 },true);
 // School characters are DOM layers. Use the same transforms as canvas lessons.
 function school(el,l,n){
  const role=l.lines[n]?.[3],first=l.firstDay===1;
  const nodes=first?[el.querySelector('.fd-alex'),el.querySelector('.fd-molly img'),...el.querySelectorAll('.fd-group img')]:[...el.querySelectorAll('.fd-student img')];
  const area=el.getBoundingClientRect();
  const list=nodes.map((img,i)=>{
   const wrap=first?(i===1?img.parentElement:img):img.parentElement;
   const layer=first&&i===0?img.parentElement:wrap;
   const who=first?(i===0?0:i===1?2:1):Number(wrap.dataset.speaker);
   const k=first?'intro'+i:'role'+who;
   const v=value(k),speaking=role===who,round=first&&i!==0;
   const src=img.dataset.original??=img.getAttribute('src').slice(4,-5);
   const url=uri(v.src||src);
   if(img.getAttribute('src')!==url){img.onload=()=>{if(draft)marks()};img.src=url}
   layer.classList.toggle('ct-front',v.front);
   wrap.classList.toggle('ct-light',speaking&&first);
   if(!first)img.classList.toggle('ct-light',speaking);
   wrap.style.translate=(v.x*area.width)+'px '+(v.y*area.height)+'px';
   if(round){
    wrap.style.scale=String(v.scale);img.style.transform=v.flip?'scaleX(-1)':''
   }else{
    const size=v.scale*fit(src,v.src);
    img.style.transform='translateX(-50%) scale('+(v.flip?-size:size)+','+size+')'
   }
   return {key:k,src,name:img.alt,round,speaking,bounds(){
    const b=img.getBoundingClientRect(),pad=(!round&&b.width/b.height>.53)?b.width*.20:0;
    return {x:b.x-area.x+pad,y:b.y-area.y,w:b.width-2*pad,h:first&&i===0&&!v.front?Math.min(b.height,layer.getBoundingClientRect().bottom-b.top):b.height}
   }}
  });
  sync(list,false,{day:l.firstDay})
 }
 return {begin,school,sync,uri,value,fit,layered:()=>!!(draft||saved).layered,editing:()=>!!draft};
})();

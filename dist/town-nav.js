function townDialog(id,name){
 const d=document.createElement('dialog');
 d.id=id;d.className='town-dialog';d.setAttribute('aria-label',name);
 d.innerHTML='<div class="town-heading"><strong></strong><button aria-label="关闭">×</button></div>';
 d.querySelector('strong').textContent=name;
 d.querySelector('button').onclick=()=>d.close();
 d.onclick=e=>{
  const r=d.getBoundingClientRect();
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
 };
 document.body.append(d);return d
}
document.getElementById('cultureEntry').onclick=()=>{
 const d=document.getElementById('cultureLanding')||townDialog('cultureLanding','中国文化');
 if(!d.querySelector('details')){
  for(const [title,sub] of [['中国节日',''],['中国传统文化','非物质文化遗产']]){
   d.insertAdjacentHTML('beforeend','<details><summary>'+title+(sub?'<small>'+sub+'</small>':'')+'</summary><p>本栏目正在准备中。</p></details>')
  }
 }
 d.showModal()
};
function installAtlas(stores,enter,draw,player){
 const d=townDialog('townAtlas','小镇地图');
 d.querySelector('strong').insertAdjacentHTML('afterend','<span>点击地名直接前往</span><i>我的位置</i>');
 d.insertAdjacentHTML('beforeend','<div class="atlas-window"><div class="atlas-land"><canvas width="2100" height="1500"></canvas><div class="here"></div></div></div>');
 const land=d.querySelector('.atlas-land'),pin=d.querySelector('.here');
 function place(el,x,z){el.style.left=(x+70)/1.4+'%';el.style.top=(z+60)/1.18+'%'}
 const offsets={apartment:[0,-1],fruit:[0,1],mart:[-1,0],road:[0,4.2],street:[0,2],pool:[1,0],river:[-3,0],bakery:[-2,0],subway:[-2,0]};
 for(const b of stores){
  const btn=document.createElement('button'),[dx,dz]=offsets[b.id]||[0,0];
  place(btn,b.x+dx,b.z+dz);btn.textContent=b.s.zh;btn.title=b.s.en;
  btn.onclick=()=>{d.close();enter(b)};land.append(btn)
 }
 function updatePin(){
  if(!d.open)return;
  place(pin,player.x,player.z);
  const pos=pin.getBoundingClientRect();
  for(const btn of land.querySelectorAll('button')){
   const r=btn.getBoundingClientRect();
   if(pos.left<r.right&&pos.right>r.left&&pos.top<r.bottom&&pos.bottom>r.top){
    const base=land.getBoundingClientRect();
    pin.style.top=(r.top-base.top)+'px';pin.style.left=(r.right-base.left)+'px';break
   }
  }
 }
 new ResizeObserver(updatePin).observe(land);
 let ready=false;
 document.getElementById('atlasOpen').onclick=()=>{
  if(!ready){draw(land.querySelector('canvas'));ready=true}
  d.showModal();updatePin();
  const viewport=land.parentElement;
  viewport.scrollLeft=Math.max(0,land.clientWidth*(player.x+70)/140-viewport.clientWidth/2);
  viewport.scrollTop=Math.max(0,land.clientHeight*(player.z+60)/118-viewport.clientHeight/2)
 }
}

function openFair(draw){
 let d=document.getElementById('funfair');
 if(!d){
  d=townDialog('funfair','游乐园');
  d.insertAdjacentHTML('beforeend','<canvas aria-label="摩天轮和秋千"></canvas><div class="fair-words"><button>摩天轮<small>mó tiān lún</small></button><button>秋千<small>qiū qiān</small></button></div>');
  draw(d.querySelector('canvas'));
  for(const b of d.querySelectorAll('.fair-words button'))b.onclick=()=>readMandarin(b.firstChild.nodeValue,b);
  d.onclose=stopSpeech
 }
 d.showModal()
}

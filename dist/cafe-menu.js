// Menu text is data, never markup. Local edits are shared by both café lessons.
function fitCafeMenu(){
 for(const board of document.querySelectorAll('.drinkBoard')){
  if(!board.clientWidth)continue;
  for(const line of board.querySelectorAll('[data-language]:not([hidden]),b')){
   line.style.fontSize='';
   if(line.scrollWidth>line.clientWidth && line.clientWidth){
    const size=parseFloat(getComputedStyle(line).fontSize);
    line.style.fontSize=(size*line.clientWidth/line.scrollWidth*.98)+'px';
   }
  }
 }
}
function setupCafeMenu($,applyLanguages,notify){
 const dialog=$('cafeZoom'),view=$('menuView'),form=$('menuForm'),error=$('menuError'),board=$('cafeBoard'),large=$('largeMenu'),panel=$('orderPanel');
 const el=(tag,text,cls)=>{let e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
 const presets={cafe:[['咖啡',18],['拿铁',25],['美式咖啡',20],['卡布奇诺',28]],bubble:[['珍珠奶茶',16],['茉莉奶绿',15],['柠檬红茶',12],['芒果冰沙',18]]};
 function identify(z,price){
  const res=cafeNames.identify(z);if(!res)return ['','','',price];
  let en=res.en;
  // Preserve new brand names while translating the recognized drink type.
  if(!en){
   let i=1,end;
   while(i<z.length&&!(end=cafeNames.identify(z.slice(i)))?.en)i++;
   const name=pinyinPro.pinyin(z.slice(0,i),{toneType:'none',separator:''});
   en=name.charAt(0).toUpperCase()+name.slice(1)+(end?.en?' '+end.en:'')
  }
  return [res.py,z,en,price]
 }
 let shop,key,drinks=[],picked=0;
 const defaults=()=>presets[shop].map(a=>identify(...a));
 function init(r){
  board.hidden=!presets[r];if(board.hidden)return;
  shop=r;key='ec-'+r+'-menu-v1';picked=0;drinks=defaults();
  try{let a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a)&&a.length>0&&a.length<=24&&a.every(row=>Array.isArray(row)&&row.length===4&&row.slice(0,3).every(s=>typeof s==='string'&&s.trim())&&Number.isFinite(row[3])))drinks=a}catch{}
  render()
 }
 function write(parent,values){
  ['py','zh','en'].forEach((lang,i)=>{const t=el(i===1?'strong':'span',values[i]);t.dataset.language=lang;parent.append(t)})
 }
 function render(){
  for(let parent of [board,large]){
   parent.replaceChildren();
   const big=parent===large;
   drinks.slice(0,big?24:4).forEach((row,i)=>{
    const item=el(big?'button':'span',null,'drink'),name=el('span',null,'drinkName');
    write(name,row);item.append(name,el('b','¥'+row[3]));parent.append(item);
    if(big){item.setAttribute('aria-pressed',i===picked);item.onclick=()=>{picked=i;order()}}
   });
   if(!big&&drinks.length>4)parent.append(el('span','＋'+(drinks.length-4),'moreDrinks'));
  }
  order()
 }
 const choices=[
  ['杯型 · Size',[['中杯','zhōng bēi','medium'],['小杯','xiǎo bēi','small'],['大杯','dà bēi','large']]],
  ['冰度 · Ice',[['正常冰','zhèngcháng bīng','regular ice'],['少冰','shǎo bīng','less ice'],['去冰','qù bīng','no ice'],['多冰','duō bīng','extra ice'],['热饮','rè yǐn','hot']]],
  ['甜度 · Sugar',[['正常糖','zhèngcháng táng','regular sugar'],['七分糖','qī fēn táng','70% sugar'],['半糖','bàn táng','half sugar'],['三分糖','sān fēn táng','30% sugar'],['无糖','wú táng','no sugar']]]
 ];
 const selects=choices.map(([title,opts])=>{
  const label=el('label',title),select=el('select');select.setAttribute('aria-label',title);opts.forEach(([z,p,e],i)=>select.add(new Option(z+' · '+e,i)));select.onchange=order;label.append(select);panel.append(label);return select
 });
 const sentence=el('div',null,'orderLine'),play=el('button','🔊 朗读','primary');
 panel.append(sentence,play);
 function order(){
  for(let [i,b] of Array.from(large.children).entries())b.setAttribute('aria-pressed',i===picked);
  const [py,z,en,price]=drinks[picked], [size,ice,sugar]=selects.map((s,i)=>choices[i][1][s.selectedIndex]);
  const zh='我要一杯'+z+'，'+size[0]+'，'+(ice[0]==='热饮'?'热的':ice[0])+'，'+sugar[0]+'。';
  sentence.replaceChildren();
  write(sentence,['Wǒ yào yì bēi '+py+', '+size[1]+', '+(ice[0]==='热饮'?'rè de':ice[1])+', '+sugar[1]+'.',zh,'I’d like a '+size[2]+' '+en+', '+ice[2]+', '+sugar[2]+'.']);
  sentence.append(el('b','¥'+price));play.onclick=()=>readMandarin(zh,play);
  if(dialog.open)applyLanguages()
 }
 for(let name of cafeNames.suggestions)$('drinkSuggestions').append(new Option(name,name));
 const entries=$('menuInputs');
 function entry(row){
  let group=el('div',null,'menuFields'),preview=el('div',null,'menuPreview'),remove=el('button','×');
  const name=el('input'),price=el('input');
  name.required=price.required=true;name.value=row[1];price.type='number';price.min=0;price.max=99999;price.step='.01';price.value=row[3];
  name.maxLength=24;name.placeholder='中文饮品名';name.setAttribute('list','drinkSuggestions');
  remove.type='button';remove.onclick=()=>{if(entries.children.length>1){group.remove();renumber()}};
  function update(){
   const z=name.value.trim().replace(/\s+/g,'');
   name.setCustomValidity(z?'':'请输入饮品名');
   const old=drinks.find(d=>d[1]===z),v=old?[...old.slice(0,3),price.valueAsNumber]:identify(z,price.valueAsNumber);
   preview.replaceChildren(el('span',v[0]),el('span',v[2]));error.hidden=true;return v
  }
  name.oninput=update;group.read=update;group.append(name,price,preview,remove);entries.append(group);update();renumber();return name
 }
 function renumber(){
  [...entries.children].forEach((g,i)=>{['中文名称','金额（元）',null,'删除'].forEach((a,k)=>{if(a)g.children[k].setAttribute('aria-label','饮品 '+(i+1)+' '+a)});g.lastChild.disabled=entries.children.length===1});
  $('addDrink').disabled=entries.children.length>=24
 }
 function fill(rows){entries.replaceChildren();rows.forEach(entry)}
 function showMenu(){form.hidden=true;view.hidden=false;dialog.scrollTop=0;applyLanguages();$('editMenu').focus()}
 $('addDrink').onclick=()=>entry(['','','','']).focus();
 board.onclick=()=>{stopSpeech();dialog.showModal();showMenu()};
 $('closeBoard').onclick=()=>dialog.close();
 dialog.onclose=()=>{stopSpeech();play.textContent='🔊 朗读'};
 dialog.oncancel=e=>{if(!form.hidden){e.preventDefault();showMenu()}};
 $('editMenu').onclick=()=>{stopSpeech();fill(drinks);form.hidden=false;view.hidden=true;form.scrollTop=0;entries.querySelector('input').focus()};
 $('defaultMenu').onclick=()=>fill(defaults());$('cancelMenu').onclick=showMenu;
 form.onsubmit=e=>{
  e.preventDefault();const rows=[...entries.children].map(g=>g.read());if(!form.reportValidity())return;
  try{localStorage.setItem(key,JSON.stringify(rows))}catch{error.hidden=false;error.textContent='浏览器未允许本地存储，菜单尚未保存。';return}
  drinks=rows;picked=0;render();showMenu()
 };
 if(window.ResizeObserver){const ob=new ResizeObserver(fitCafeMenu);ob.observe(board);ob.observe(large)}
 return init
}

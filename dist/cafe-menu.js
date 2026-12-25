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
 const key='ec-cafe-menu-v1';
 const defaults=[['kāfēi','咖啡','Coffee',18],['chá','茶','Tea',12],['nǎichá','奶茶','Milk tea',16],['niúnǎi','牛奶','Milk',10]];
 const limits=[96,12,96];
 const valid=rows=>Array.isArray(rows)&&rows.length===4&&rows.every(row=>
  Array.isArray(row)&&row.length===4&&limits.every((len,i)=>typeof row[i]==='string'&&row[i].trim()&&row[i].length<=len)
  &&Number.isFinite(row[3])&&row[3]>=0&&row[3]<=999.99&&Number(row[3].toFixed(2))===row[3]);
 let drinks=defaults;
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(valid(saved))drinks=saved;
 }catch{}
 const dialog=$('cafeZoom'),view=$('menuView'),form=$('menuForm'),error=$('menuError');
 const boards=[$('cafeBoard'),$('largeMenu')];
 function render(){
  for(const board of boards){
   board.replaceChildren();
   for(const row of drinks){
    const item=document.createElement('span'),name=document.createElement('span'),cost=document.createElement('b');
    item.className='drink';name.className='drinkName';
    ['py','zh','en'].forEach((lang,i)=>{
     const line=document.createElement(lang==='zh'?'strong':'span');
     line.dataset.language=lang;line.textContent=row[i];name.append(line);
    });
    cost.textContent='¥'+row[3];item.append(name,cost);board.append(item)
   }
  }
 }
 for(const zh of cafeNames.suggestions){
  const option=document.createElement('option');option.value=zh;$('drinkSuggestions').append(option)
 }
 const inputs=defaults.map((_,r)=>{
  const group=document.createElement('div');group.className='menuFields';
  $('menuInputs').append(group);
  function field(label){
   const container=document.createElement('label'),input=document.createElement('input');
   container.textContent=label;input.required=true;input.autocomplete='off';
   input.setAttribute('aria-label','饮品 '+(r+1)+' '+label);
   container.append(input);group.append(container);return input
  }
  const name=field('中文名称'),price=field('金额（元）');
  name.maxLength=limits[1];name.placeholder='例如 冰美式';
  name.setAttribute('list','drinkSuggestions');
  price.type='number';price.min='0';price.max='999.99';price.step='0.01';price.inputMode='decimal';
  const preview=document.createElement('div'),py=document.createElement('span'),en=document.createElement('span');
  preview.className='menuPreview';preview.id='drinkPreview'+r;
  preview.setAttribute('aria-live','polite');name.setAttribute('aria-describedby',preview.id);
  py.lang='zh-Latn';en.lang='en';preview.append(py,en);group.append(preview);
  function update(){
   const zh=name.value.trim().replaceAll(/\s+/g,'');
   const result=cafeNames.identify(zh);
   const previous=drinks.find(d=>d[1]===zh);
   // Retain custom entries from the old four-field editor if the name is unchanged.
   const legacy=previous&&!result?.en;
   const pronunciation=legacy?previous[0]:result?.py||'';
   const english=legacy?previous[2]:result?.en||'';
   py.textContent=pronunciation;
   en.textContent=english||(zh?'未识别，请换用常见名称':'等待输入中文');
   en.lang=english?'en':'zh';
   preview.classList.toggle('unknown',!!zh&&!english);
   name.setCustomValidity(!zh?'请填写中文名称':!english?'暂未识别这个名称，请从候选中选择或改用常见名称。':'');
   error.hidden=true;
   return [pronunciation,zh,english,price.valueAsNumber]
  }
  name.oninput=e=>{if(!e.isComposing)update()};
  name.oncompositionend=update;name.onchange=update;
  price.oninput=()=>{error.hidden=true};
  return {name,price,update}
 });
 function fill(rows){
  error.hidden=true;
  inputs.forEach(({name,price,update},i)=>{name.value=rows[i][1];price.value=rows[i][3];update()});
 }
 function showMenu(){
  form.hidden=true;view.hidden=false;applyLanguages();$('editMenu').focus()
 }
 $('cafeBoard').onclick=()=>{form.hidden=true;view.hidden=false;dialog.showModal();applyLanguages()};
 $('closeBoard').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog&&form.hidden)dialog.close()};
 dialog.oncancel=e=>{if(!form.hidden){e.preventDefault();showMenu()}};
 $('editMenu').onclick=()=>{
  fill(drinks);form.hidden=false;view.hidden=true;form.scrollTop=0;inputs[0].name.focus()
 };
 $('defaultMenu').onclick=()=>fill(defaults);
 $('cancelMenu').onclick=showMenu;
 form.onsubmit=e=>{
  e.preventDefault();
  const rows=inputs.map(row=>row.update());
  if(!form.reportValidity())return;
  if(!valid(rows)){error.hidden=false;error.textContent='请填完整四项饮品信息，价格请填 0 至 999.99 元。';return}
  try{localStorage.setItem(key,JSON.stringify(rows))}
  catch{error.hidden=false;error.textContent='浏览器未允许本地存储，菜单尚未保存。';return}
  drinks=rows;render();form.hidden=true;view.hidden=false;dialog.close();applyLanguages();notify('菜单已保存到此浏览器')
 };
 render();
 if(window.ResizeObserver){
  const observer=new ResizeObserver(fitCafeMenu);
  boards.forEach(board=>observer.observe(board))
 }
}

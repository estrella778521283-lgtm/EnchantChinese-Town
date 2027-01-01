(()=>{
 const modal=$('catalog'),results=$('catalogResults'),query=$('courseQuery'),level=$('courseLevel');
 function render(){
  const term=query.value.trim().toLowerCase();
  const list=allLessons.filter(l=>(!level.value||l.level===level.value)&&[l.id,l.location,l.scene,l.title,l.topic,l.structure,...l.words.map(w=>w[0]),...l.role,...l.lines.map(s=>s[0])].join(' ').toLowerCase().includes(term));
  $('courseCount').textContent=list.length?list.length+' 节课 · '+new Set(list.map(c=>c.location)).size+' 个地点':'没有匹配的课程，请换个关键词或级别';
  results.replaceChildren(...list.map(l=>{
   const b=document.createElement('button');b.type='button';b.className='courseRow';
   const meta=document.createElement('small'),title=document.createElement('strong'),topic=document.createElement('span');
   meta.textContent=l.id+'　'+l.level+'　'+(l.location===l.scene?l.location:l.location+' · '+l.scene);
   title.textContent=(done.includes(l.id)?'✓ ':'')+l.title;
   topic.textContent=l.structure+'　›';
   b.append(meta,title,topic);b.onclick=()=>{modal.close();window.jumpToLesson(l)};return b
  }));results.scrollTop=0;
 }
 $('browse').onclick=()=>{stopSpeech();render();modal.showModal();query.focus()};
 $('catalogClose').onclick=()=>modal.close();query.oninput=level.onchange=render;
 modal.onkeydown=e=>e.stopPropagation();
 if(location.hash==='#catalog'){
   history.replaceState(history.state,'',location.pathname+location.search);
   $('browse').click();
 }
})();
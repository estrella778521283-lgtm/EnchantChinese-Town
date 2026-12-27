// The stage stays mounted during a lesson. Only the active speaker changes.
const openingDay = (() => {
 const faces=['david','xiaoya','atai','mary'];
 const labels=['大卫','小雅','阿泰','玛丽'];
 const photo=(src,alt,cls='')=>'<img class="'+cls+'" alt="'+alt+'" src="art/firstday/'+src+'.webp">';
 const poses={
  2:['david-wave','xiaoya-introduce','atai-introduce'],
  3:['mary-wave','david-angle','xiaoya-introduce'],
  4:['david-angle','xiaoya-wave'],
  school:['teacher','xiaoya-introduce','david-angle'],
  hall:['xiaoya-angle','david-read'],
  office:['david-read','teacher']
 };
 // The visual order is independent of the speaker indices in each script.
 const positions={3:[1,0,2],school:[2,0,1],office:[1,0]};
 const sceneKey=l=>l.firstDay || (l.placeId==='school' && ['school','hall','office'].includes(l.id)?l.id:null);
 function classroom(){
  return '<div class="fd-front"><div class="fd-wall"></div>'+
    "<div class='fd-podium'>"+photo('teacher','杨老师','fd-alex')+"</div>"+'<div class="fd-desk"></div>'+
    '<div class="fd-molly">'+photo('molly','茉莉')+'</div></div>'+
    '<div class="fd-group">'+faces.map((f,i)=>photo(f+'-avatar-listen',labels[i])).join('')+'</div>';
 }
 function clock(arrival){
  if(!arrival)return '';
  const [h,m]=arrival.time.split(':').map(Number);
  return '<time class="fd-time" hidden datetime="'+arrival.time+'" data-line="'+arrival.line+'">'+
   '<svg viewBox="0 0 36 36" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linecap="round">'+
   '<circle cx="18" cy="18" r="16"/><path d="M18 18V10" transform="rotate('+(h*30+m/2)+' 18 18)"/>'+
   '<path d="M18 18V6" transform="rotate('+(m*6)+' 18 18)"/></svg>'+arrival.time+'</time>';
 }
 function classmates(l){
  const day=sceneKey(l);
  const prop=day===4?'<div class="fd-calendar"><span data-language="zh">星期三</span><span data-language="en">Wednesday</span><strong>14:00</strong><b data-language="zh">游泳课</b><span data-language="en">Swimming</span></div>':
    '';
  const cast='<div class="fd-cast">'+(positions[day]||poses[day].map((_,i)=>i)).map(i=>'<div class="fd-student" data-person="'+poses[day][i].split('-')[0]+'" data-speaker="'+i+'">'+photo(poses[day][i],l.role[i])+clock(l.arrivals?.[i])+'</div>').join('')+'</div>';
  if(day==='office')return '<div class="fd-office">'+cast+'</div>';
  return '<div class="fd-wall"></div>'+cast+prop;
 }
 function render(l,n){
  const el=$('firstDayScene');
  const day=sceneKey(l);
  if(!day){el.hidden=true;return false}
  el.hidden=false;
  if(el.dataset.day!==String(day)){
   el.dataset.day=day;
   el.innerHTML=l.firstDay===1?classroom():classmates(l);
   el.setAttribute('aria-label',l.title+' '+l.role.join('、'));
  }
  el.querySelectorAll('[data-language]').forEach(e=>e.hidden=!show[e.dataset.language]);
  // On replay, reveal only the times that have been spoken so far.
  if(l.arrivals)el.querySelectorAll('.fd-time').forEach(t=>{
   t.hidden=n===null || n<Number(t.dataset.line);
  });
  castEditor.school(el,l,n);
  return true;
 }
 return {render,sceneKey,faces,poses};
})();
const hasLessonLink=l=>l&&(openingDay.sceneKey(l)||l.placeId==='fruit');
function syncFirstDayURL(lesson){
 const hash=hasLessonLink(lesson)?'#'+lesson.id:'';
 if(location.hash===hash||(!hash&&!allLessons.some(l=>hasLessonLink(l)&&location.hash==='#'+l.id)))return;
 try{history.replaceState(history.state,'',location.pathname+location.search+hash)}catch{}
}
window.addEventListener('DOMContentLoaded',()=>{
 const openFromURL=()=>{
   const id=location.hash.slice(1);
   const lesson=allLessons.find(l=>l.id===id && hasLessonLink(l));
   if(lesson)openLesson(lesson);
 };
 window.addEventListener('hashchange',openFromURL);
 openFromURL();
});

let fs=require('fs'),vm=require('vm'),assert=require('assert'),c={window:{addEventListener(){}},castEditor:{layered:()=>false}},read=f=>fs.readFileSync('dist/'+f+'.js','utf8')
vm.createContext(c)
for(const f of ['courses-128','outdoors','staff','scene-edges','word-art','illustrations','places','first-day','cast-library','app'])vm.runInContext(read(f).split('const $=id=>')[0],c)
let {ls,plan,openingDay}=vm.runInContext('({ls:allLessons,plan:storyArt.plan,openingDay})',c)
let issue=[],art=new Set(),check=(id,k)=>{art.add(k);if(!fs.existsSync('dist/art/'+k.replace('items/','props/school/web/')+'.webp'))issue.push(id+':missing '+k)}
assert.equal(new Set(ls.map(l=>l.id)).size,161)
for(const l of ls){
 for(const w of l.words){let example=w[3]||l.lines.find(x=>x[0].includes(w[0]));assert(example&&example[2]&&w[2]&&example[0].includes(w[0]))}
 assert.equal(l.practice.question[0].replace('____',l.opts[l.answer]),l.grammar[3])
 if(l.room==='platform')continue;if(false){for(let k of openingDay.poses[openingDay.sceneKey(l)]||['teacher','molly'])check(l.id,'firstday/'+k);continue}
 for(let layer of [true,false]){c.castEditor.layered=()=>layer
 for(let i=-l.words.length;i<l.lines.length;i++){
 let x=plan(l,i);check(l.id,x.back);for(let a of x.cast)check(l.id,a.src);if(x.prop)check(l.id,x.prop)
 const actors=x.shot?Object.keys(x.special).map(Number):x.cast.map(a=>a.c)
 if(i>=0&&(!actors.includes(x.actor)||!l.firstDay&&actors.length!==l.role.length))issue.push(l.id+' '+l.role+' '+actors+' '+x.actor)
 }}}
console.log({lessons:ls.length,assets:art.size,issues:[...new Set(issue)]});assert.equal(issue.length,0)
const src=read('app')
vm.runInContext('let active=null,show={py:true,zh:true,en:true};'+src.slice(src.indexOf('function escapeHtml('),src.indexOf('function grammarExample('))+src.slice(src.indexOf('function wordCard('),src.indexOf('function playWord(')),c)
let tags=0,count=0;
for(let l of ls){
 c.lesson=l;
 assert(l.lines.length<=8);
 assert(l.lines.every(x=>x[0]&&x[1]&&x[2]&&l.role[x[3]]));
 for(let word of l.words){
  c.w=word
  let text=vm.runInContext('active=lesson;wordCard(w,w[3]||active.lines.find(x=>x[0].includes(w[0])))',c);
  assert(!text.includes('场景词')&&text.includes(l.pos[l.words.indexOf(word)]));
  assert(!text.includes('undefined'))
  if(text.includes('场景词'))tags++;
  count++
 }
}
console.log({count,tags})
vm.runInContext(src.slice(src.indexOf('const roleLabels='),src.indexOf('function sceneLabel('))+
 src.slice(src.indexOf('function compactLabel('),src.indexOf('const setDrinkShop='))+
 src.slice(src.indexOf('function fullDialogue('),src.indexOf('function go(')),c)
let total=0;
for(const l of ls){
 c.lesson=l;
 const lines=vm.runInContext('fullDialogue(lesson)',c).split('<button').slice(1)
 assert.equal(lines.length,l.lines.length,l.id)
 lines.forEach((row,i)=>{
  const [zh,py,en,role]=l.lines[i]
  assert(row.includes('data-role="'+role+'"') && !row.includes('undefined'),l.id)
  for(const t of [zh,py,en,l.role[role]]){
   c.value=t;assert(row.includes(vm.runInContext('escapeHtml(value)',c)),l.id)
  }
  total++
 })
}
console.log({transcripts:ls.length,turns:total})

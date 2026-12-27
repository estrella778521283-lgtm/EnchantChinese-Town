// Check actual pages after all room, actor, and vocabulary overrides.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {allLessons,scenes,rooms,lessonWords,storyArt,openingDay,castLibrary,itemLibrary,speech,files}=require('./load_lessons');
const root=path.resolve(__dirname,'../dist'),images=new Set(),voices=speech.getRoleGender();
const index=['# 课程配图索引','','由 node tools/check_assets.js 生成。场景合绘图已包含人物，请勿再叠加立绘。点击图片名可查看网页配图。','','| 地点与场景 | 课程 | 构图 | 底图 | 角色与道具 |','|---|---|---|---|---|'];
let cues=0,pages=0;
const link=k=>'['+k+'](../dist/art/'+k+'.webp)';
function artwork(l,i){
 const day=openingDay.sceneKey(l);
 if(!day)return storyArt.plan(l,i);
 const keys=day===1?['teacher','molly',...openingDay.faces.map(n=>n+'-avatar-listen')]:openingDay.poses[day];
 const cast=keys.map((key,k)=>({src:'firstday/'+key,c:day===1?(k===0?1:k===1?3:2):k+1}));
 return {back:day==='hall'||day==='office'?day:'classroom',cast,actor:l.lines[i]?.[3]+1,prop:day===3?'book':null};
}
for(const k of [...Object.values(castLibrary).flatMap(Object.keys),...Object.keys(itemLibrary)]){
 const resource=k.replace(/^items\//,'props/school/web/');
 assert.ok(fs.existsSync(path.join(root,'art',resource+'.webp')),resource);
}
const list=allLessons.map(l=>{
 const base=artwork(l,null), nouns=lessonWords[l.id],assets=new Set(),speakers={};
 assert.ok(nouns?.length,l.id);
 for(const [word] of nouns) assert.ok(l.lines.some(line=>line[0].includes(word)),l.id+' '+word);
 for(let i=-nouns.length;i<=l.lines.length+2;i++){
  const p=artwork(l,i);pages++;
  assert.equal(p.back,base.back);assert.deepEqual(p.cast,base.cast);
  for(const k of [...p.cast.map(a=>a.src),p.prop].filter(Boolean))assets.add(k);
  if(!l.lines[i])continue;
  const role=l.role[l.lines[i][3]];
  assert.ok(['m','f'].includes(voices[role]),role);
  if(role!=='旁白'){
   assert.ok(p.actor&&(p.special?.[p.actor]||p.cast.some(a=>a.c===p.actor)),l.id+' '+role);cues++;
   speakers[role]=p.actor;
  }
 }
 for(const k of [base.back,...assets]){
  const f=path.join(root,'art',k+'.webp');
  assert.equal(fs.readFileSync(f).toString('ascii',8,12),'WEBP',f);images.add(k);
 }
 const room=rooms[l.room]?.[1]||scenes.find(s=>s.id===l.placeId).zh,place=scenes.find(s=>s.id===l.placeId).zh;
 const mode=base.shot?'合绘':'分层';
 const title=l.title||l.topic;
 index.push('| '+[place+' · '+room,title,mode,link(base.back),[...assets].map(link).join('、')||'人物已入画'].join(' | ')+' |');
 return {id:l.id,title,place,room,mode,background:base.back,speakers,assets:[...assets]};
});
for(const g of ['m','f']){
 assert.equal(new Set(files[g]).size,files[g].length);
 for(const key of files[g]){
  const name='audio/tts/'+g+'/'+key+'.mp3';
  if(!process.argv.includes('--index-only'))assert.ok(fs.statSync(path.join(root,name)).size>500,name);
 }
}
const texts=require('./tts_texts.json');
assert.equal(new Set(texts.map(t=>speech.hashText(t.text))).size,texts.length);
const missing=texts.filter(t=>!speech.hasAudio(t.text,'m')||!speech.hasAudio(t.text,'f'));
assert.deepEqual(missing,require('./tts_missing.json'),'Refresh with node tools/collect_texts.js');
fs.mkdirSync(path.resolve(__dirname,'../docs'),{recursive:true});
fs.writeFileSync(path.resolve(__dirname,'../docs/SCENES.md'),index.join('\n')+'\n');
if(process.argv.includes('--json')) console.log(JSON.stringify({list,images:[...images]}));
else console.log({locations:scenes.length,lessons:list.length,rooms:new Set(list.map(l=>l.room)).size,images:images.size,cues,pages,recorded:texts.length-missing.length,fallback:missing.length});

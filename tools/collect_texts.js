const fs=require("node:fs"),path=require("node:path");
const {allLessons:all,lessonWords,speech}=require("./load_lessons");
const texts=new Map();
function add(t,kind,role){if(!t||!t.trim())return;if(!texts.has(t))texts.set(t,{text:t,roles:new Set(),kinds:new Set()});const e=texts.get(t);e.kinds.add(kind);if(role)e.roles.add(role)}
for(const l of all){
 for(const line of l.lines||[])add(line[0],'line',l.role?.[line[3]]);
 for(const w of (lessonWords[l.id]||l.words||[]))add(w[0],'word');
 const g=l.grammar;if(g){add(g[3],'grammar');add(g[5],'grammar')}
}
for(const l of all)for(const w of (lessonWords[l.id]||l.words||[])){const ex=(l.lines||[]).find(x=>x[0].includes(w[0]));if(ex)add(ex[0],'example',l.role?.[ex[3]])}
add("那我们坐一会儿吧。","preview");add("我累得走不动了。","preview");
const out=[...texts.values()].map(e=>({text:e.text,roles:[...e.roles],kinds:[...e.kinds]}));
fs.writeFileSync(path.join(__dirname,'tts_texts.json'),JSON.stringify(out,null,1),'utf8');
console.log('collected',out.length,'texts; max length',Math.max(...out.map(x=>x.text.length)));
const missing=out.filter(e=>!speech.hasAudio(e.text,'m')||!speech.hasAudio(e.text,'f'));
fs.writeFileSync(path.join(__dirname,'tts_missing.json'),JSON.stringify(missing,null,1)+'\n');
console.log('Paired:',out.length-missing.length,'Device fallback:',missing.length);

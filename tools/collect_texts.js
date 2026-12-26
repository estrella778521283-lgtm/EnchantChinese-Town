const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,'dist',f),'utf8');
const ctx={console};vm.createContext(ctx);
for(const f of ['curriculum.js','vocabulary.js','outdoors.js'])vm.runInContext(read(f),ctx);
const app=read('app.js');vm.runInContext(app.slice(0,app.indexOf('\n];')+3),ctx);
const get=expr=>vm.runInContext(expr,ctx);
const base=get('scenes'),lessonWords=get('lessonWords');
const all=[...base,...get('campusLessons').map(({words,practice,...lesson})=>lesson),...get('storyLessons').map(l=>({...base.find(p=>p.id===l.placeId),...l}))];
const texts=new Map();
function add(t,kind,role){if(!t||!t.trim())return;if(!texts.has(t))texts.set(t,{text:t,roles:new Set(),kinds:new Set()});const e=texts.get(t);e.kinds.add(kind);if(role)e.roles.add(role)}
for(const l of all){
 for(const line of l.lines||[])add(line[0],'line',l.role?.[line[3]]);
 for(const w of (lessonWords[l.id]||l.words||[]))add(w[0],'word');
 const g=l.grammar;if(g){add(g[3],'grammar');add(g[5],'grammar')}
}
for(const l of all)for(const w of (lessonWords[l.id]||l.words||[])){const ex=(l.lines||[]).find(x=>x[0].includes(w[0]));if(ex)add(ex[0],'example',l.role?.[ex[3]])}
const out=[...texts.values()].map(e=>({text:e.text,roles:[...e.roles],kinds:[...e.kinds]}));
fs.writeFileSync(path.join(__dirname,'tts_texts.json'),JSON.stringify(out,null,1),'utf8');
console.log('collected',out.length,'texts; max length',Math.max(...out.map(x=>x.text.length)));

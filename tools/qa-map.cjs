const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('dist/'+f+'.js','utf8');
const w=read('world'),ctx={window:{},document:{getElementById:()=>({})},localStorage:{getItem:()=>null}};
const {stores,walkable,findPath}=vm.runInNewContext(read('courses-128')+'\n'+read('outdoors')+'\n'+w.slice(0,w.indexOf('function save('))+w.slice(w.indexOf('const keyOf'),w.indexOf('function moveTo('))+';return {stores,walkable,findPath}})()',ctx)
const pathResults=[];
for(const a of stores){
 assert(a.s,a.id);
 for(const b of stores){
  if(a.id>=b.id)continue;
  const gap=Math.hypot(Math.max(0,Math.abs(a.x-b.x)-(a.w+b.w)/2),Math.max(0,Math.abs(a.z-b.z)-(a.d+b.d)/2));
  if(gap<2.25)console.log('Close',a.id,b.id,gap);
  assert(gap>0)
 }
 if(!walkable(...a.door))console.log('Blocked',a.id,a.door)
 const path=findPath(0,5,...a.door);
 assert(path.length>0,a.id);pathResults.push(a.id)
}
console.log('Reachable',pathResults.length);

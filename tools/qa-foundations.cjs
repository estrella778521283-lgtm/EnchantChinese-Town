const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync('dist/foundations.js','utf8').split('(()=>')[0];
const {sounds,soundUnits,grammarBank}=vm.runInNewContext(code+';({sounds,soundUnits,grammarBank})');
assert.equal(soundUnits.length,10);
assert.equal(sounds.length,47);
assert.equal(grammarBank.length,22);
const bank=new Set(soundUnits.flatMap(u=>u[2].split(' ')));
assert.deepEqual([...bank].sort(),[...sounds].sort());
for(let i=1;i<=sounds.length;i++)assert(fs.statSync('dist/pinyin/'+String(i).padStart(2,'0')+'.mp4').size>1000);
const words=soundUnits.flatMap(u=>u[3].split('|'));
for(const entry of words)assert(entry.split('/').length>=3);
for(const item of grammarBank){assert.equal(item.length,7);assert.notEqual(item[5],item[6])}
const progress=fs.readFileSync('dist/app.js','utf8').split('\n').find(l=>l.startsWith('function updateProgress()'));
vm.runInNewContext(progress+';updateProgress()',{$:()=>({}),document:{querySelectorAll:()=>[{dataset:{id:'leisure'}}]},completedCount:()=>0,allLessons:[],placeLessons:()=>[],window:{}});
console.log({videos:sounds.length,read:words.length,grammar:grammarBank.length})

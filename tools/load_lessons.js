// Load the same curriculum, revisions, and room-specific roles as the browser.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dist=path.resolve(__dirname,'../dist');
const read=f=>fs.readFileSync(path.join(dist,f+'.js'),'utf8');
const ctx=vm.createContext({console, TextEncoder, window:{addEventListener(){}},castEditor:{layered:()=>false}, pinyinPro:require(path.join(dist,'vendor/pinyin-pro-3.29.5.js'))});
for(const f of ['curriculum','vocabulary','outdoors','staff','scene-edges','illustrations','first-day','cast-library','scene-items','places','audio/tts/index','speech']){
  vm.runInContext(read(f),ctx,{filename:f+'.js'});
}
const app=read('app'), end=app.indexOf('const $=');
if(end<0)throw Error('Cannot find lesson bootstrap boundary');
vm.runInContext(app.slice(0,end),ctx);
module.exports=vm.runInContext('({scenes,allLessons,lessonWords,storyArt,openingDay,castLibrary,itemLibrary,rooms, speech:window.TownSpeech,files:window.TownTtsFiles})',ctx);

// Run with node tools/test_speech.js. No network or installed voice required.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
let clip,utterance,timer,spoken=0;
class Audio{
 constructor(src){this.src=src;clip=this}
 play(){return new Promise(()=>{})}
 pause(){this.paused=true}
}
const window={
 speechSynthesis:{getVoices:()=>['Female','Male'].map(name=>({lang:'zh-CN',name})),speak:u=>{spoken++;utterance=u;u.onstart()},cancel(){}},
 SpeechSynthesisUtterance:class{constructor(text){this.text=text}}
};
const ctx=vm.createContext({window,Audio,TextEncoder,localStorage:{getItem(){},setItem(){}},setTimeout(fn){timer=fn;return fn},clearTimeout(fn){if(timer===fn)timer=null}});
for(const f of ['audio/tts/index','speech'])vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../dist/'+f+'.js'),'utf8'),ctx);
const s=window.TownSpeech,t='那我们坐一会儿吧。',events=[],notify=x=>events.push(x);
s.speak(t,notify,{role:'司机'});assert.match(clip.src,/tts\/m\//);
clip.onplaying();clip.onplaying();clip.onended();assert.deepEqual(events,['loading','playing','idle']);
s.setOptions({rate:.85,mode:'f'});s.speak(t,notify,{role:'司机'});assert.match(clip.src,/tts\/f\//);assert.equal(clip.playbackRate,.85);
const oldError=clip.onerror;
s.setOptions({mode:'role'});s.setRoleGender('司机','f');s.speak(t,notify,{role:'司机'});assert.match(clip.src,/tts\/f\//);
oldError();assert.equal(spoken,0);
const fail=clip.onerror;fail();fail();assert.equal(spoken,1);utterance.onend();assert.equal(events.at(-1),'idle');
s.speak(t,notify,{gender:'m'});const late=clip.onplaying;timer();late();assert.equal(spoken,2);assert.equal(utterance.voice.name,'Male');utterance.onend();assert.equal(events.at(-1),'idle');
s.speak('临时输入的一句中文。',notify,{role:'奶茶店员'});assert.equal(utterance.text,'临时输入的一句中文。');assert.equal(utterance.voice.name,'Male');
s.setOptions({source:'system'});s.speak(t,notify,{role:'空乘'});assert.equal(spoken,4);assert.equal(utterance.voice.name,'Female');s.stop();assert.equal(timer,null);
console.log('Speech routing, rate, overrides, replay, timeout, error and system fallback passed.');

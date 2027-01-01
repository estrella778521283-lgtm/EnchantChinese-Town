/* Neural offline Mandarin TTS with role-based female/male voices and device fallback. */
(function(root){
 'use strict';
 const synth=root.speechSynthesis,Utterance=root.SpeechSynthesisUtterance;
 const KEY='ec-voice';
 const DEFAULT_ROLE_GENDER={'裁缝':'m','体育老师':'m','图书管理员':'f','妈妈':'f','姐姐':'f','妹妹':'f',
  '杨老师':'f','茉莉':'f','全班同学':'f','阿泰':'m','玛丽':'f','小雅':'f','大卫':'m',
  '店员':'m','顾客':'f','学生':'f','朋友':'m','王老师':'f','大明':'m',
  '小林':'f','小安':'m','游客':'m','路人':'f','工作人员':'f','旅客':'m',
  '男生':'m','女生':'f','旁白':'f','医生':'m','患者':'f','空乘':'f','前台':'f',
  '护士':'f','司机':'m','咖啡师':'m','机场地勤':'f',
  '商场咨询员':'f','服装导购':'f','拼豆老师':'f','试衣间店员':'m',
  '奶茶店员':'m','水果店员':'f','便利店店员':'m','面包师':'f',
  '早餐店老板':'m','餐厅收银员':'f','酒店前台':'m','地铁站务员':'m',
  '药师':'f','安检员':'f','水果店收银员':'m'
 };
 const DEFAULTS={source:'neural',mode:'role',rate:1,roleGender:{}};
 let opts=load(),currentAudio=null,current=null,version=0,voices=[],watchdog=null;
 function load(){
  try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');return Object.assign({},DEFAULTS,saved,{roleGender:Object.assign({},saved.roleGender||{})})}
  catch{return Object.assign({},DEFAULTS,{roleGender:{}})}
 }
 function save(){try{localStorage.setItem(KEY,JSON.stringify(opts))}catch{}}
 function getOptions(){return JSON.parse(JSON.stringify(opts))}
 function setOptions(patch){
  opts=Object.assign({},opts,patch||{});
  if(patch&&patch.roleGender)opts.roleGender=Object.assign({},opts.roleGender,patch.roleGender);
  save();return getOptions();
 }
 function getRoleGender(){return Object.assign({},DEFAULT_ROLE_GENDER,opts.roleGender)}
 function setRoleGender(role,gender){const next=Object.assign({},opts.roleGender);next[role]=gender==='m'?'m':'f';return setOptions({roleGender:next})}
 function hashText(text){
  let h=0x811c9dc5;
  const bytes=new TextEncoder().encode(String(text));
  for(let i=0;i<bytes.length;i++){h^=bytes[i];h=Math.imul(h,0x01000193)>>>0}
  return h.toString(16).padStart(8,'0');
 }
 function audioUrl(text,gender){
  const files=root.TownTtsFiles;if(!files||!files[gender])return null;
  const key=hashText(text);
  return files[gender].includes(key)?'audio/tts/'+gender+'/'+key+'.mp3':null;
 }
 function hasAudio(text,gender){return !!audioUrl(text,gender)}
 function clearWatchdog(){if(watchdog!==null){clearTimeout(watchdog);watchdog=null}}
 function refresh(){try{voices=synth?.getVoices?.()||[]}catch{voices=[]}}
 refresh();
 if(synth?.addEventListener)synth.addEventListener('voiceschanged',refresh);
 function genderFor(role,explicit){
  if(explicit==='f'||explicit==='m')return explicit;
  if(opts.mode==='f'||opts.mode==='m')return opts.mode;
  const table=getRoleGender();
  return table[role]||'f';
 }
 function systemVoice(gender){
  refresh();
  const zh=voices.filter(v=>/^(cmn|zh)([-_]|$)/i.test(v.lang)&&!/yue|cantonese|粤语|廣東話|广东话/i.test(v.name));
  const main=zh.filter(v=>/^(cmn|zh[-_](CN|SG|Hans)|zh$)/i.test(v.lang));
  const pool=main.length?main:zh;
  const female=/(xiaoxiao|xiaoyi|huihui|yaoyao|tingting|lili|mei|female|女)/i;
  const male=/(yunxi|yunyang|yunjian|kangkang|\bmale\b|男)/i;
  const pick=re=>pool.find(v=>re.test(v.name)&&v.localService)||pool.find(v=>re.test(v.name));
  if(gender==='f')return pick(female)||pool.find(v=>v.localService)||pool[0]||null;
  if(gender==='m')return pick(male)||pool.find(v=>v.localService)||pool[0]||null;
  return pool.find(v=>v.localService)||pool[0]||null;
 }
 function stop(){
  version++;clearWatchdog();
  if(currentAudio){try{currentAudio.pause();currentAudio.onplaying=currentAudio.onended=currentAudio.onerror=null;currentAudio.src=''}catch{}currentAudio=null}
  current=null;
  try{synth?.cancel()}catch{}
 }
 function available(){return !!(synth&&Utterance)}
 function speak(text,notify=()=>{},extra={}){
  stop();
  const str=String(text||'').trim();
  if(!str){notify('idle');return false}
  const token=version;
  const gender=genderFor(extra.role,extra.gender);
  const url=opts.source==='system'?null:audioUrl(str,gender);
  if(url){
   const audio=new Audio(url);
   audio.playbackRate=Math.max(.6,Math.min(1.5,Number(opts.rate)||1));
   audio.preload='auto';
   currentAudio=audio;
   notify('loading');
   let fallbackTriggered=false,playingNotified=false;
   const fallbackOnce=()=>{
    if(fallbackTriggered||token!==version)return;
    fallbackTriggered=true;
    audio.onplaying=audio.onended=audio.onerror=null;
    audio.pause();
    currentAudio=null;clearWatchdog();
    speakFallback(str,gender,token,notify);
   };
   const markPlaying=()=>{if(fallbackTriggered||playingNotified||token!==version)return;playingNotified=true;clearWatchdog();notify('playing')};
   audio.onplaying=markPlaying;
   audio.onended=()=>{if(token===version){currentAudio=null;clearWatchdog();notify('idle')}};
   audio.onerror=()=>{if(token===version)fallbackOnce()};
   watchdog=setTimeout(()=>{if(!playingNotified)fallbackOnce()},4000);
   audio.play().then(markPlaying).catch(()=>{if(token===version)fallbackOnce()});
   return true;
  }
  return speakFallback(str,gender,token,notify);
 }
 function speakFallback(str,gender,token,notify,retry=false){
  if(!available()){notify('unsupported');return false}
  clearWatchdog();
  const voice=retry?null:systemVoice(gender);
  if(!retry&&voices.length&&!voice){notify('no-voice');return false}
  const utterance=new Utterance(str);
  current=utterance;
  utterance.lang='zh-CN';
  utterance.rate=Math.max(.5,Math.min(1.5,.85*(Number(opts.rate)||1)));
  // 设备系统语音只有一个中文音色时，用音高辅助区分男女；神经网络语音无需此调整。
  const distinct=voices.filter(v=>/^(zh[-_](CN|SG|HK|MO)|cmn|zh)([-_]|$)/i.test(v.lang)).length<2;
  utterance.pitch=gender==='m'?(distinct?.82:0.96):(distinct?1.12:1.02);
  if(voice){utterance.voice=voice;utterance.lang=voice.lang;}
  utterance.onstart=()=>{if(token===version){clearWatchdog();notify('playing')}};
  utterance.onend=()=>{if(token===version){current=null;clearWatchdog();notify('idle')}};
  utterance.onerror=e=>{
   if(token!==version)return;
   current=null;clearWatchdog();
   if(e.error==='not-allowed'){notify('blocked');return}
   if(!retry&&voice&&['synthesis-failed','voice-unavailable','language-unavailable','network','audio-busy'].includes(e.error)){
    speakFallback(str,gender,token,notify,true);return
   }
   refresh();
   notify(!voices.length||['voice-unavailable','language-unavailable','synthesis-unavailable'].includes(e.error)?'no-voice':'error')
  };
  notify('loading');
  watchdog=setTimeout(()=>{if(token===version){stop();refresh();notify(voices.length?'error':'no-voice')}},5000);
  try{synth.speak(utterance);return true}catch{current=null;clearWatchdog();notify('error');return false}
 }
 root.TownSpeech={speak,stop,available,getOptions,setOptions,getRoleGender,setRoleGender,hashText,hasAudio,audioUrl,DEFAULT_ROLE_GENDER};
})(window);

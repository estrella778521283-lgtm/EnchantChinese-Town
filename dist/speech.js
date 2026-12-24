/* Device-native Mandarin text-to-speech. Text stays on the device/browser path. */
(function(root){
 'use strict';
 const synth=root.speechSynthesis;
 const Utterance=root.SpeechSynthesisUtterance;
 let current=null,version=0,voices=[],watchdog=null;
 function clearWatchdog(){if(watchdog!==null){clearTimeout(watchdog);watchdog=null}}
 function refresh(){try{voices=synth?.getVoices?.()||[]}catch{voices=[]}}
 refresh();
 if(synth?.addEventListener)synth.addEventListener('voiceschanged',refresh);
 function mandarinVoice(){
  refresh();
  const matches=voices.filter(v=>/^(zh[-_](CN|SG)|cmn)([-_]|$)/i.test(v.lang));
  const generic=voices.filter(v=>/^zh$/i.test(v.lang));
  return matches.find(v=>v.localService&&/zh[-_]CN/i.test(v.lang))||
    matches.find(v=>/zh[-_]CN/i.test(v.lang))||matches[0]||generic[0]||null;
 }
 function stop(){
  version++;current=null;clearWatchdog();
  try{synth?.cancel()}catch{}
 }
 function available(){return !!(synth&&Utterance)}
 function speak(text,notify=()=>{}){
  stop();
  if(!available()){notify('unsupported');return false}
  if(!String(text||'').trim()){notify('idle');return false}
  const voice=mandarinVoice();
  if(voices.length&&!voice){notify('no-voice');return false}
  const token=version;const utterance=new Utterance(String(text));
  current=utterance;utterance.lang='zh-CN';utterance.rate=.85;utterance.pitch=1;
  if(voice)utterance.voice=voice;
  utterance.onstart=()=>{if(token===version){clearWatchdog();notify('playing')}};
  utterance.onend=()=>{if(token===version){current=null;clearWatchdog();notify('idle')}};
  utterance.onerror=e=>{if(token===version){current=null;clearWatchdog();notify(e.error==='not-allowed'?'blocked':e.error==='voice-unavailable'||e.error==='language-unavailable'||!voices.length?'no-voice':'error')}};
  notify('loading');
  watchdog=setTimeout(()=>{if(token===version){stop();refresh();notify(voices.length?'error':'no-voice')}},5000);
  try{synth.speak(utterance);return true}catch{current=null;clearWatchdog();notify('error');return false}
 }
 root.TownSpeech={speak,stop,available};
})(window);

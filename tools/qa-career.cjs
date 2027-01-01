const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),src=['vendor/pinyin-pro-3.29.5.js','career/content.js','career/app.js'].map(x=>fs.readFileSync(__dirname+'/../dist/'+x,'utf8')).join('\n'),els={},noop=()=>{},ctx={ctxFile:k=>fs.existsSync(__dirname+"/../dist/career/"+k),assert,console,document:{getElementById:id=>els[id]??={}},window:{scrollTo:noop},location:{hash:''},history:{replaceState:noop},localStorage:{getItem:noop,setItem:noop},setTimeout:noop,clearTimeout:noop};
vm.runInNewContext(src+`
let count=0
assert.equal(state,'hub')
assert.match(header(),/翻译/)
assert(!header().includes('中文小镇 · 老挝'))
for(let i=0;i<8;i++){location.hash='#C'+i;boot();assert.equal(category,i);assert.equal(state,'catalog');assert(header().includes('id="industry"'))}
location.hash='';boot();assert.equal(state,'hub')
assert.equal(lessons.length,27)
for(let i=0;i<27;i++){
 openL(i)
 for(let k=0;k<3;k++){
 slot=k
 for(let p=0;p<4;p++){let t=line(p,k);assert(!/[@#]|undefined/.test(t.l+t.z));assert(t.l)}
 }
 for(let r=0;r<3;r++){role=r;for(let st=0;st<6;st++){
 openL(i,st);assert(!$('app').innerHTML.includes('undefined'),cur().id)
 if(st<4)continue
 while(state==='lesson'){answer(-1);answer(quiz.k);advance();count++;assert(count<550)}
 }}
}
for(let i=0;i<8;i++){cat(i);pro(i)}
for(let hash of ['#teacher','#E8','#E9','#P7','#R9-4','#G1-0']){location.hash=hash;boot();assert.notEqual(state,'hub')}
for(let k of Object.values(art))assert(ctxFile(k))
modulePage(4);assert.equal(location.href,'../index.html');modulePage(0);assert.equal(location.href,'../index.html#catalog');hub()
beginJourney()
let rounds=0
while(state==='lesson'){if(quiz.parts[quiz.i]==='pin'){pin(n===13?'2':'05A')}else answer(quiz.k);advance();assert(++rounds<60)}
assert.equal(journey.errors.length,0);assert.equal(state,'result')
console.log({count,rounds,career:lessons.length,words:Object.keys(lex).length,reading:py('琅勃拉邦 塔銮 万荣 筒裙 05A')})
`,ctx)

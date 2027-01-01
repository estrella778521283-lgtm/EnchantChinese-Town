const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),src=fs.readFileSync(__dirname+'/EnchantChinese_Laos.html','utf8'),els={},noop=()=>{},ctx={assert,console,document:{getElementById:id=>els[id]??={}},window:{scrollTo:noop},location:{hash:''},history:{replaceState:noop},localStorage:{getItem:noop,setItem:noop},setTimeout:noop,clearTimeout:noop};
vm.runInNewContext(src.split('<script>').slice(1).map(s=>s.split('</script>')[0]).join('\n')+`
let count=0
assert.equal(state,'map')
assert.match(header(),/翻译/)
assert(!header().includes('中文小镇 · 老挝'))
for(let i=0;i<8;i++){location.hash='#C'+i;boot();assert.equal(category,i);assert.equal(state,'catalog');assert(header().includes('id="industry"'))}
location.hash='';boot();assert.equal(state,'map')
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
modulePage(2);modulePage(3);modulePage(4);modulePage(0);for(let l of life.allLessons){enterPlace(l.placeId);state='story';li=life.allLessons.indexOf(l);render();lifeAnswer(l.answer)}
beginJourney()
let rounds=0
while(state==='lesson'){if(quiz.parts[quiz.i]==='pin'){pin(n===13?'2':'05A')}else answer(quiz.k);advance();assert(++rounds<60)}
assert.equal(journey.errors.length,0);assert.equal(state,'result')
console.log({count,rounds,life:lifeCount(),words:Object.keys(lex).length,reading:py('琅勃拉邦 塔銮 万荣 筒裙 05A')})
`,ctx)

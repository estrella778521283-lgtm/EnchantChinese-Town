const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),src=['vendor/pinyin-pro-3.29.5.js','career/content.js','career/study.js','career/industry.js','career/app.js'].map(x=>fs.readFileSync(__dirname+'/../dist/'+x,'utf8')).join('\n'),els={},noop=()=>{},ctx={ctxFile:k=>fs.existsSync(__dirname+"/../dist/career/"+k.split('?')[0]),assert,console,document:{getElementById:id=>els[id]??={}},window:{scrollTo:noop},location:{hash:''},history:{replaceState:noop},localStorage:{getItem:noop,setItem:noop},setTimeout:noop,clearTimeout:noop};
vm.runInNewContext(src+`
let count=0
assert.equal(state,'hub')
assert.match(header(),/翻译/)
assert(!header().includes('中文小镇 · 老挝'))
for(let i=0;i<11;i++){location.hash='#C'+i;boot();assert.equal(category,i);assert.equal(state,'catalog');assert(header().includes('id="modules"'));if(members(i).length)assert(catalog().includes('id="industry"'))}
location.hash='';boot();assert.equal(state,'hub')
assert.equal(lessons.length,78)
assert.deepEqual(members(1).map(i=>lessons[i].id),['H1','H2','H3','H4','H5','H6','H7','H8','H9','H10','H11'])
assert.equal(new Set(members(1).map(i=>lessons[i].img)).size,11)
assert.equal(matchingStops('all','').length,20)
assert.equal(matchingStops('passenger','').length,10)
assert.equal(matchingStops('china','').length,14)
assert.equal(matchingStops('china','puer')[0][0],'普洱')
assert.equal(matchingStops('passenger','ວຽງຈັນ')[0][0],'万象')
assert.equal(matchingStops('passenger','wang rong').length,0)
assert.equal(matchingStops('all','wan rong')[0][0],'万荣')
assert.equal(matchingStops('passenger','万象南').length,0)
assert(!JSON.stringify(lessons[0].lines).includes('这是鸡蛋花'))
for(const w of [...voc,...majorV].join(' ').split(' ').filter(Boolean))assert(wordTypes[w],w)
for(const i of [1,21,5,9,22,23]){
 openL(i,2);fill(cur().opts.length-1)
 assert.equal(cur().opts.length,i===1||i===21?5:4)
 assert(line(2).z.includes(i===1||i===21?'白色':'万象'))
 stage(4);assert.equal(quiz.k,slot);assert.equal(quiz.order.length,cur().opts.length)
}

for(let i=0;i<lessons.length;i++){
 openL(i)
 assert.equal(plan().join(','),'0,1,3,2,4,5')
 assert.equal(lesson().split('class="lesson-goal"').length,2)
 assert(!panel().includes('学习目标')&&!panel().includes('<h2'))
 assert.equal(lesson().includes('class="station-link"'),i>=5&&i<27)
 for(let j=0;j<4;j++){db.lang=j;assert(labelFor(cur()));assert(lessonHeading(cur()).includes(esc(labelFor(cur()))))}
 db.lang=0
 stage(1)
 assert(scenePoints[cur().id].length)
 for(const [w] of scenePoints[cur().id])assert(cur().words.includes(w),cur().id+w)
 for(const [w] of wordsFor(n)){assert(wordTypes[w],w);assert(term(w),w)}
 assert.equal(panel().split('class="word-pos"').length-1,wordsFor(n).length)
 stage(3)
 for(let j=0;j<=4;j++){
 turnIndex=j
 assert.equal(panel().split('class="line ').length-1,j===4?4:1)
 assert(!panel().includes('示范对话')&&!panel().includes('连读'))
 }
 for(let k=0;k<cur().opts.length;k++){
 slot=k
 for(let p=0;p<4;p++){let t=line(p,k);assert(!/[@#]|undefined/.test(t.l+t.z));assert(t.l)}
 }
 for(let r=0;r<3;r++){role=r;for(let st=0;st<6;st++){
 openL(i,st);assert(!$('app').innerHTML.includes('undefined'),cur().id)
 if(st<4)continue
 while(state==='lesson'){answer(-1);answer(quiz.k);advance();count++;assert(count<1500)}
 }}
}
for(let i=0;i<8;i++){cat(i);pro(i)}
for(let hash of ['#I2-1','#teacher','#E8','#E9','#P7','#R9-4','#G1-0']){location.hash=hash;boot();assert.notEqual(state,'hub')}
for(let k of Object.values(art))assert(ctxFile(k))
modulePage(4);assert.equal(location.href,'../index.html');modulePage(0);assert.equal(location.href,'../index.html#catalog');hub()
beginJourney()
let rounds=0
while(state==='lesson'){if(quiz.parts[quiz.i]==='pin'){pin(n===13?'2':'05A')}else answer(quiz.k);advance();assert(++rounds<60)}
assert.equal(journey.errors.length,0);assert.equal(state,'result')
console.log({count,rounds,career:lessons.length,words:Object.keys(lex).length,reading:py('琅勃拉邦 塔銮 万荣 筒裙 05A')})
`,ctx)

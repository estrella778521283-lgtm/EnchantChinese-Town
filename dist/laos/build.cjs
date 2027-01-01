const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),j=x=>JSON.stringify(x).replace(/</g,'\\u003c'),town=f=>r('../'+f).replace(/<a href="laos\/EnchantChinese_Laos\.html"[^>]*>职业中文<\/a>/,'')
const vm=require('vm'),old=r('EnchantChinese_Laos.html'),bundle=old.split('<script>')[2].split(';\nconst $=id=>')[0],base={}
vm.runInNewContext(bundle,base,{timeout:3000})
const {life}=base,lex=JSON.parse(r('dict.json'))
for(let line of r('lex.txt').trim().split(/\r?\n/)){let [key,...vals]=line.split('|');lex[key]=vals}
lex['孟赛']=['ເມືອງໄຊ','เมืองไซ','Muang Xay','Muang Xay'];lex['磨丁']=['ບໍ່ເຕັນ','บ่อเต็น','Boten','Boten'];let art={},lessons=r('lessons.txt').trim().split(/\r?\n/).map((s,i)=>{
let [title,img,w,v,...a]=s.split('|'),opts=v.split(' '),extra=(a[4]||v).split(' '),words=[...new Set([...w.split(' '),...opts])]
for(let z of [...words,...extra])if(!lex[z]?.[0])throw Error(z)
if(!base.art[img])throw Error(img);art[img]=base.art[img]
return {title,img,words,opts,extra,lines:a.slice(0,4).map(x=>x.split('~')),id:i<5?'G'+(i+1):'R'+(i-4)}
})
const scenes=life.scenes.map(({id,zh,en,topic,level})=>({id,zh,en,topic,level}));scenes.push({id:'railway',zh:'火车站',en:'Railway',topic:'售票 · 乘车 · 出站',level:'入门'})
const map=town('index.html').split('<script src=')[0].replace(/<link[^>]*>/g,'').replace('</head>',()=>'<style>'+town('style.css')+town('spring.css')+'header{display:none!important}body,#town,.world-shell{margin:0!important;padding:0!important;width:100%!important;height:100vh!important;max-width:none!important;min-height:0!important}</style></head>')+'<script>'+[
'window.isTownCourse=true;const scenes='+j(scenes)+',sceneCan=null,allLessons=parent.life.allLessons,completedCount=()=>parent.lifeCount(),placeCompleted=k=>parent.placeDone(k),updateProgress=()=>window.updateWorldProgress(),openLesson=s=>parent.enterPlace(s.placeId||s.id);',
town('outdoors.js'),town('spring.js'),town('world.js'),
"document.getElementById('destToggle').onclick=()=>document.getElementById('destination-panel').hidden=false;document.getElementById('closeDest').onclick=()=>document.getElementById('destination-panel').hidden=true;"
].join('\n')+'</script></body></html>'
const station=base.stationFrame
let board=base.board
const script='var life='+j(life)+',lex='+j(lex)+',lessons='+j(lessons)+',art='+j(art)+',townFrame='+j(map)+',stationFrame='+j(station)+',board='+j(board)+';\n'+r('app.js')
new Function(script)
let html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EnchantChinese · 中文小镇｜老挝</title><style>'+r('ui.css')+'</style><body><div id="app"></div><div id="notice" role="status"></div><script>'+town('vendor/pinyin-pro-3.29.5.js')+'</script><script>'+script+'</script></body></html>'
if(/(?:gh[pousr]_|github_pat_|sk-proj-|\\Users\\|@gmail\.com|https?:\/\/127\.0\.0\.1)/.test(html))throw Error('Check for personal data')
fs.writeFileSync(__dirname+'/EnchantChinese_Laos.html',html)
console.log(lessons.length,Object.keys(lex).length,Object.keys(art).length,Buffer.byteLength(html))

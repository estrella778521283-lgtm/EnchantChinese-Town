const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('dist/'+f+'.js','utf8');
const {units,scenes,ls,spell}=vm.runInNewContext([read('vendor/pinyin-pro-3.29.5'),read('courses-128'),read('fruit'),read('topics').replace('return {open,units}','return {open,units,spell}'), '({units:themeStudy.units,scenes,ls:ecCourses,spell:themeStudy.spell})'].join('\n'));
const fruit=units.find(u=>u.title==='水果特辑');
assert.equal(fruit.entries.length,71);
for(const [z,, ,images] of fruit.entries) {
 assert(images.length,z);
 for(const id of images)assert(fs.existsSync('dist/art/fruits/'+id+'.webp'),z);
}
assert.equal(spell('橙子'),'chéng zi');
const all=units.flatMap(u=>u.entries.map(pair=>pair[0]));
for(const s of scenes)assert(units.some(u=>u.place===s.id),s.zh);
for(const u of units){
 assert(ls.some(l=>l.placeId===u.place&&l.room===u.room),u.title);
 assert(u.model[0]&&u.model[1]);assert(u.entries.length>=5);
 assert.equal(u.entries.length,new Set(u.entries.map(e=>e[0])).size,u.title);
 for(const [z,en]of u.entries){assert(z&&en&&spell(z),u.title)}
}
for(const w of '苹果 香蕉 西瓜 草莓 火龙果 榴莲 猫 狗 鸟 大象 熊猫 长颈鹿 鲸鱼 海豚 鲨鱼 包子 饺子 烧麦 油条 豆浆 茶叶蛋 面条 鸡蛋饼 肉夹馍 凉皮 虾滑 牛肉卷 羊肉串 鸡肉 鱼豆腐 小酥肉 冰粉 美式 卡布奇诺 拿铁 热巧克力 珍珠奶茶 柠檬红茶 抹茶 茉莉奶绿 饭店 服装店 电影院 三明治 牛奶 可乐 雪碧 薯片 寿司 面包 蛋糕 蛋挞 饼干 曲奇 足球 篮球 网球 乒乓球 羽毛球 铅笔 书 本子 黑板 桌子 椅子 课程表 中文 数学 物理 生物 化学 艺术 一个 半个 一斤 一公斤 盒 根 串 袋 箱 上 下 左 右 里 外 前 后 旁边 第一车厢 第二排 靠窗 靠过道 一般 不喜欢 很喜欢'.split(' '))assert(all.includes(w),w)
console.log({places:scenes.length,units:units.length,terms:all.length,unique:new Set(all).size});

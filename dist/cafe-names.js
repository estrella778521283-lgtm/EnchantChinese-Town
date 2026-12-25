// Exact drink names take priority over productive patterns (e.g. 冰淇淋 vs 冰 + 拿铁).
const cafeNames=(()=>{
 function lexicon(lines){
  const lex=new Map();
  for(const term of lines.trim().split(/\s*\|\s*|\n+/)){
   const [words,en]=term.trim().split('=');
   if(!words||!en)throw Error('Invalid café term: '+term);
   for(const phrase of words.split('/'))lex.set(phrase.replaceAll(' ',''),{words:phrase.split(' '),en});
  }
  return lex
 }
 const base=lexicon(`
咖啡=Coffee|美式/美式 咖啡=Americano|拿铁/拿铁 咖啡=Latte|卡布奇诺/卡布奇诺 咖啡/卡布基诺=Cappuccino
摩卡/摩卡 咖啡=Mocha|玛奇朵/玛琪朵=Macchiato|澳白/馥芮白/平白 咖啡/澳白 咖啡=Flat White
浓缩/浓缩 咖啡/意式 浓缩/意式 浓缩 咖啡=Espresso|双份 浓缩/双倍 浓缩/双份 浓缩 咖啡=Double Espresso
单份 浓缩=Single Espresso|康宝蓝=Espresso con Panna|阿芙佳朵=Affogato|黑咖啡=Black Coffee|橙C 美式/橙c 美式/橙汁 美式=Orange Americano|Dirty 咖啡/脏脏 咖啡=Dirty Coffee|丝绒 拿铁=Velvet Latte|厚乳 拿铁=Rich Milk Latte|生酪 拿铁=Cream Cheese Latte|海盐 焦糖 拿铁=Salted Caramel Latte|白咖啡=White Coffee
冷萃/冷萃 咖啡/冷泡 咖啡=Cold Brew|冰滴/冰滴 咖啡=Ice Drip Coffee|手冲/手冲 咖啡=Pour-over Coffee
挂耳 咖啡=Drip Bag Coffee|精品 咖啡=Specialty Coffee|单品 咖啡=Single-Origin Coffee|速溶 咖啡=Instant Coffee
咖啡 牛奶/牛奶 咖啡=Milk Coffee|鸳鸯/鸳鸯 奶茶=Coffee Milk Tea|冰沙/冰砂=Slush|星冰乐=Frappuccino|奶昔=Milkshake|思慕雪=Smoothie
茶/茶水=Tea|奶茶=Milk Tea|鲜奶茶=Fresh Milk Tea|红茶=Black Tea|绿茶=Green Tea|白茶=White Tea|黑茶=Dark Tea|黄茶=Yellow Tea
乌龙/乌龙茶=Oolong Tea|乌龙 奶茶=Oolong Milk Tea|奶绿=Green Milk Tea|奶盖茶=Milk Foam Tea|花茶=Flower Tea
珍珠 奶茶/波霸 奶茶=Bubble Tea|珍珠 奶绿=Bubble Green Tea|水果茶=Fruit Tea|果茶=Fruit Tea|冰茶=Iced Tea|冷泡茶=Cold Brew Tea
普洱/普洱茶=Pu'er Tea|龙井/龙井茶=Longjing Tea|铁观音=Tieguanyin Tea|大红袍=Da Hong Pao|碧螺春=Biluochun Tea
茉莉 花茶=Jasmine Tea|茉莉 奶绿=Jasmine Milk Tea|菊花茶=Chrysanthemum Tea|茉莉 茶=Jasmine Tea|茉莉 绿茶=Jasmine Green Tea|乌龙 青茶=Oolong Tea|青茶=Oolong Tea|奶盖 绿茶=Green Tea with Milk Foam|奶盖 红茶=Black Tea with Milk Foam|红糖 姜茶=Ginger Tea with Brown Sugar|金桔 柠檬/金橘 柠檬=Kumquat Lemonade|多肉 葡萄=Grape Slush|柠檬 汽水=Lemon Soda|柠檬 可乐=Lemon Cola|柠檬 气泡水=Lemon Sparkling Water|水果 苏打=Fruit Soda|果粒 橙=Pulpy Orange Juice|雪梨汁=Pear Juice|玫瑰花 茶=Rose Tea
伯爵 红茶/伯爵茶=Earl Grey Tea|英式 早餐茶=English Breakfast Tea|抹茶=Matcha|焙茶=Hojicha|姜茶=Ginger Tea|凉茶=Herbal Tea
柠檬水=Lemon Water|柠檬茶=Lemon Tea|柠檬 红茶=Lemon Black Tea|柠檬 绿茶=Lemon Green Tea|冰 红茶=Iced Black Tea
杨枝甘露=Mango Pomelo Sago|酸梅汤=Sour Plum Drink|西米露=Sago Pudding|仙草/烧仙草=Grass Jelly|双皮奶=Steamed Milk Pudding
牛奶/鲜奶/纯牛奶=Milk|酸奶=Yogurt|豆浆=Soy Milk|豆奶=Soy Milk|燕麦奶=Oat Milk|椰奶/椰乳=Coconut Milk|椰汁/椰子汁=Coconut Juice|椰子水=Coconut Water
巧克力=Chocolate|热 巧克力/热 可可=Hot Chocolate|可可=Cocoa|巧克力 牛奶=Chocolate Milk|可可 牛奶=Cocoa Milk|麦片=Oatmeal
水/白水=Water|白开水=Boiled Water|开水=Hot Water|温水=Warm Water|冰水=Ice Water|矿泉水=Mineral Water|纯净水=Purified Water|温开水=Warm Water|凉白开=Cool Boiled Water|凉水/冷水=Cold Water|热水=Hot Water|常温 水=Room Temperature Water|冰块=Ice Cubes
气泡水=Sparkling Water|苏打水=Soda Water|汽水=Soda|可乐/可口可乐=Cola|雪碧=Sprite|芬达=Fanta|零度 可乐=Zero Sugar Cola
果汁=Juice|鲜榨 果汁=Fresh Juice|鲜榨 橙汁=Fresh Orange Juice|鲜榨 西瓜汁=Fresh Watermelon Juice|鲜榨 苹果汁=Fresh Apple Juice|橙汁/鲜橙汁/橙子汁=Orange Juice|橘子汁/橘汁=Mandarin Juice|苹果汁=Apple Juice|西瓜汁=Watermelon Juice|柠檬汁=Lemon Juice
汁=Juice|果昔=Smoothie|饮料=Drink|饮品=Beverage|冰淇淋/冰激凌=Ice Cream|冰棍=Popsicle|冰粉=Ice Jelly
面包=Bread|吐司=Toast|牛角包/可颂=Croissant|三明治=Sandwich|蛋糕=Cake|芝士 蛋糕=Cheesecake|提拉米苏=Tiramisu|布丁=Pudding
饼干=Cookies|曲奇=Cookies|甜甜圈=Donut|蛋挞=Egg Tart|松饼=Muffin|华夫饼=Waffle|贝果=Bagel|司康=Scone|马卡龙=Macaron
`);
 const accents=lexicon(`
冰/冰的/冰镇/冰饮=Iced|热/热的/热饮=Hot|温=Warm|冷=Cold|常温=Room Temperature|大杯=Large|特大杯=Extra Large|小份=Small|大份=Large|中杯=Medium|小杯=Small|超大杯=Extra Large
无糖/零糖=Sugar-Free|少糖=Less Sweet|半糖=Half-Sugar|微糖=Lightly Sweetened|低糖=Low-Sugar|低脂=Low-Fat|脱脂=Skim|全脂=Whole
去冰=No-Ice|少冰=Light-Ice|低因/脱因=Decaf|加浓=Extra Strong|双份/双倍=Double|特浓=Extra Strong|招牌=Signature|经典=Classic|原味=Original
意式=Italian|美式=American|港式=Hong Kong Style|台式=Taiwanese|泰式=Thai|英式=English|日式=Japanese|法式=French|越南=Vietnamese
手打=Hand-Shaken|手冲=Pour-over|现磨=Freshly Ground|鲜榨/现榨=Freshly Squeezed|冷泡=Cold Brew|新鲜/鲜=Fresh|混合/综合=Mixed
香草=Vanilla|焦糖=Caramel|海盐=Sea Salt|榛果/榛子=Hazelnut|杏仁=Almond|开心果=Pistachio|腰果=Cashew|花生=Peanut|核桃=Walnut|坚果=Nut
黑糖=Brown Sugar|红糖=Brown Sugar|冰糖=Rock Sugar|蜂蜜=Honey|枫糖=Maple|黄油=Butter|肉桂=Cinnamon|薄荷=Mint|姜/生姜=Ginger
燕麦/燕麦奶=Oat|生椰/椰子/椰/椰奶/椰乳/椰香/椰青=Coconut|厚椰=Rich Coconut|椰果=Coconut Jelly|椰蓉=Shredded Coconut
牛奶/鲜奶=Milk|厚乳=Rich Milk|豆乳/豆浆/豆奶=Soy|酸奶=Yogurt|奶油=Cream|芝士/奶酪=Cheese|奶盖=Milk Foam|芝士 奶盖=Cheese Foam
珍珠/波霸=Boba|布丁=Pudding|芋圆=Taro Ball|芋泥/芋头/香芋=Taro|紫薯=Purple Sweet Potato|红豆=Red Bean|绿豆=Mung Bean|糯米=Sticky Rice
黑芝麻=Black Sesame|芝麻=Sesame|西米=Sago|仙草=Grass Jelly|碎冰=Crushed Ice|奥利奥=Oreo|饼干=Cookie|曲奇=Cookie|海苔=Seaweed
巧克力=Chocolate|白巧克力=White Chocolate|黑巧克力/黑巧=Dark Chocolate|可可=Cocoa|摩卡=Mocha|咖啡=Coffee|浓缩=Espresso|气泡=Sparkling
抹茶=Matcha|乌龙=Oolong|茉莉/茉莉花=Jasmine|菊花=Chrysanthemum|桂花=Osmanthus|樱花=Cherry Blossom|玫瑰/玫瑰花=Rose|栀子花/栀子=Gardenia
伯爵=Earl Grey|大麦=Barley|大米=Rice|普洱=Pu'er|铁观音=Tieguanyin|焙茶=Hojicha|龙井=Longjing|红茶=Black Tea|绿茶=Green Tea
柠檬=Lemon|青柠/青柠檬=Lime|橙子/橙/鲜橙/香橙=Orange|血橙=Blood Orange|橘子/橘/柑橘=Mandarin|苹果=Apple|青苹果=Green Apple
西瓜=Watermelon|哈密瓜=Melon|黄瓜=Cucumber|草莓=Strawberry|蓝莓=Blueberry|树莓=Raspberry|莓果=Berry|葡萄=Grape|青提=Green Grape
香蕉=Banana|牛油果/鳄梨=Avocado|芒果=Mango|菠萝/凤梨=Pineapple|百香果=Passion Fruit|猕猴桃/奇异果=Kiwi|火龙果=Dragon Fruit
荔枝=Lychee|龙眼/桂圆=Longan|杨梅=Bayberry|桑葚=Mulberry|雪梨/梨=Pear|西柚/葡萄柚=Grapefruit|柚子/柚=Pomelo|金桔/金橘=Kumquat
桃子/蜜桃/桃/水蜜桃=Peach|白桃=White Peach|黄桃=Yellow Peach|李子=Plum|梅子=Plum|乌梅=Smoked Plum|青梅=Green Plum
石榴=Pomegranate|樱桃=Cherry|番茄/西红柿=Tomato|胡萝卜=Carrot|山楂=Hawthorn|红枣=Jujube|枸杞=Goji Berry|水果=Fruit|南瓜=Pumpkin|玉米=Corn
`);
 const readings={'橙C':'chéng C','橙c':'chéng C','挂耳':'guà’ěr','大杯':'dà bēi','小杯':'xiǎo bēi','中杯':'zhōng bēi','超大杯':'chāodà bēi','特大杯':'tèdà bēi','姜':'jiāng','可口可乐':'kěkǒukělè','红豆':'hóngdòu','抹茶':'mǒchá','椰子':'yēzi','椰子水':'yēzi shuǐ','椰子汁':'yēzi zhī','橙子':'chéngzi','橙子汁':'chéngzi zhī','橘子':'júzi','橘子汁':'júzi zhī','梨':'lí','柚子':'yòuzi','桃子':'táozi','李子':'lǐzi','梅子':'méizi','榛子':'zhēnzi','芋头':'yùtou','可乐':'kělè','拿铁':'nátiě','冰的':'bīng de','热的':'rè de','普洱':'pǔ’ěr','普洱茶':'pǔ’ěrchá','西安':'xī’ān','薄荷':'bòhe','牛油果':'niúyóuguǒ','红茶':'hóngchá','茉莉':'mòlì','玛奇朵':'mǎqíduǒ','奶茶':'nǎichá','美式':'měishì','卡布奇诺':'kǎbùqínuò','大红袍':'dàhóngpáo','咖啡':'kāfēi','珍珠':'zhēnzhū','猕猴桃':'míhóutáo','巧克力':'qiǎokèlì','冰淇淋':'bīngqílín'};
 const keys=[...accents.keys()].sort((a,b)=>b.length-a.length);
 function parse(name){
  if(base.has(name))return base.get(name);
  for(const key of keys){
   if(!name.startsWith(key)||name===key)continue;
   const tail=parse(name.slice(key.length));
   if(tail){
    const head=accents.get(key);
    return {words:head.words.concat(tail.words),en:head.en+' '+tail.en}
   }
  }
 }
 function identify(value){
  const name=value.replace(/\s+/g,'');
  if(!name)return null;
  const suffix=name.match(/^(.+?)[（(](冰|热|冷|温|去冰|少冰|无糖|大杯|小杯|中杯)[)）]$/);
  const match=parse(suffix?suffix[1]:name);
  if(suffix&&match){
   const extra=accents.get(suffix[2]);
   return {py:identify(suffix[1]).py+' ('+(readings[suffix[2]]||pinyinPro.pinyin(suffix[2],{separator:''}))+')',en:extra.en+' '+match.en}
  }
  const py=match?match.words.map(w=>readings[w]||pinyinPro.pinyin(w,{separator:''})).join(' '):pinyinPro.pinyin(name);
  return {py,en:match?.en||''}
 }
 const suggestions=[...new Set(['冰美式','拿铁','燕麦拿铁','生椰拿铁','抹茶拿铁','焦糖玛奇朵','卡布奇诺','珍珠奶茶','柠檬红茶','茉莉绿茶','橙汁','西瓜汁','芒果冰沙','草莓奶昔','热巧克力',...base.keys()].filter(n=>n!=='汁'))];
 return {identify,suggestions}
})();

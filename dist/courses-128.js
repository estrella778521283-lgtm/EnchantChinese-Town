const scenes=[{"id":"cafe","zh":"咖啡店","en":"Café","icon":"☕","color":"#eac6a0","roof":"#b66a48","pos":[-4.8,-3.6],"level":"HSK 1 / 2 / 3","topic":"我想喝杯咖啡 · 在这儿喝还是带走？"},{"id":"bakery","zh":"面包店","en":"Bakery","icon":"🥐","color":"#f1d9a1","roof":"#cf8954","pos":[0,-3.6],"level":"HSK 1 / 2 / 3","topic":"面包多少钱？ · 面包还有吗？"},{"id":"library","zh":"图书馆","en":"Library","icon":"📚","color":"#adc9d1","roof":"#487f91","pos":[4.8,-3.6],"level":"HSK 1 / 2 / 3","topic":"这是谁的书？ · 借书"},{"id":"school","zh":"学校","en":"School","icon":"🏫","color":"#efc9c2","roof":"#ab5e60","pos":[-4.8,3.6],"level":"HSK 1 / 2 / 3","topic":"大家好！ · 你叫什么名字？"},{"id":"subway","zh":"地铁站","en":"Metro","icon":"🚇","color":"#b8d6be","roof":"#438368","pos":[0,3.6],"level":"HSK 1 / 2 / 3","topic":"到学校了吗？ · 地铁站远吗？"},{"id":"airport","zh":"飞机场","en":"Airport","icon":"✈️","color":"#d2d9f0","roof":"#6778ae","pos":[4.8,3.6],"level":"HSK 2 / 3","topic":"在哪儿办值机？ · 哪边排队的人少？"},{"id":"track","zh":"操场","en":"Sports Field","icon":"⚽","color":"#f6d7b6","roof":"#ba594a","level":"HSK 1 / 2 / 3","topic":"你也来跑步吗？ · 你跑了几圈？"},{"id":"pool","zh":"泳池","en":"Swimming Pool","icon":"🏊","color":"#ade3ed","roof":"#2d91a5","level":"HSK 1 / 2 / 3","topic":"你可以教我吗？ · 一分钟能游多少米？"},{"id":"river","zh":"河边","en":"Riverside","icon":"🌊","color":"#b2e7de","roof":"#258eaa","level":"HSK 1 / 3","topic":"河上有桥吗？ · 钓到鱼了吗？"},{"id":"apartment","zh":"公寓","en":"Apartment","icon":"🏢","color":"#e1c7a5","roof":"#b17d59","level":"HSK 1 / 2 / 3","topic":"手机在哪儿？ · 早饭吃几个鸡蛋？"},{"id":"mall","zh":"商场","en":"Shopping Mall","icon":"🛍️","color":"#e6cbdf","roof":"#ac779e","level":"HSK 2 / 3","topic":"购物 · 拼豆 · 电影院"},{"id":"hospital","zh":"医院","en":"Hospital","icon":"🏥","color":"#d3e9de","roof":"#658c84","level":"HSK 1 / 2 / 3","topic":"你哪儿不舒服？ · 第一次挂号"},{"id":"restaurant","zh":"餐厅","en":"Restaurant","icon":"🍜","color":"#f1d0aa","roof":"#b5754f","level":"HSK 2 / 3","topic":"点牛肉还是羊肉？ · 一个微辣，一个不辣"},{"id":"road","zh":"出租车","en":"Taxi","icon":"🚕","color":"#d8dedc","roof":"#bd973e","level":"HSK 2 / 3","topic":"师傅，去医院 · 到了，付车费"},{"id":"hotel","zh":"酒店","en":"Hotel","icon":"🏨","color":"#d7d7ea","roof":"#857aa8","level":"HSK 1 / 2 / 3","topic":"房间里有水吗？ · 房间怎么样？"},{"id":"plane","zh":"飞机","en":"Airplane","icon":"✈️","color":"#d7e5ee","roof":"#6c90b2","level":"HSK 1 / 2 / 3","topic":"飞机上喝点儿什么？ · 可以换个座位吗？"},{"id":"mountain","zh":"山","en":"Mountain Trail","icon":"⛰️","color":"#c3ddb4","roof":"#69956d","level":"HSK 2 / 3","topic":"哪条路近？ · 一边走一边聊"},{"id":"street","zh":"公交车站","en":"Bus Stop","icon":"🚏","color":"#d9e5d9","roof":"#147c83","level":"HSK 2 / 3","topic":"去茶馆怎么走？ · 刚才还好好的"},{"id":"fruit","zh":"水果店","en":"Fruit shop","icon":"🍎","color":"#fde3ac","roof":"#bd5648","level":"HSK 1 / 2 / 3","topic":"挑个小西瓜 · 哪种苹果便宜？"},{"id":"breakfast","zh":"早餐店","en":"Breakfast shop","icon":"🥟","color":"#ffe3af","roof":"#b06446","level":"HSK 1 / 2 / 3","topic":"包子怎么卖？ · 豆浆要热的还是凉的？"},{"id":"bubble","zh":"奶茶店","en":"Bubble tea shop","icon":"🧋","color":"#fbdac6","roof":"#bd6583","level":"HSK 1 / 2 / 3","topic":"给我一杯茶 · 奶茶要几分糖？"},{"id":"mart","zh":"便利店","en":"Convenience store","icon":"🏪","color":"#cde9ce","roof":"#258881","level":"HSK 1 / 2 / 3","topic":"买两瓶水 · 大瓶的还是小瓶的？"},{"id":"railway","zh":"火车站","en":"Railway Station","icon":"🚉","color":"#b8dedc","roof":"#458797","pos":[-18,-39],"level":"HSK 1","topic":"几点开车？"},{"id":"platform","zh":"站台","en":"Platform","icon":"🚄","color":"#b8dedc","roof":"#458797","pos":[-36,-41],"level":"HSK 2","topic":"从哪个口进？"},{"id":"sea","zh":"海边","en":"Seaside","icon":"⛵","color":"#b8dedc","roof":"#458797","pos":[12,39],"level":"HSK 2","topic":"你看见那条船了吗？"},{"id":"beach","zh":"沙滩","en":"Beach","icon":"🏖️","color":"#b8dedc","roof":"#458797","pos":[-12,38],"level":"HSK 2","topic":"去伞下坐一会儿吧"},{"id":"zoo","zh":"动物园","en":"Zoo","icon":"🦒","roof":"#4e8962","color":"#e6f3e6","pos":[0,0],"topic":"看长颈鹿 · 去看马戏","level":"HSK 1 / 2"},{"id":"gym","zh":"健身房","en":"Gym","icon":"🏋️","roof":"#367c8c","color":"#e6f3e6","pos":[0,0],"topic":"跑步机怎么用？","level":"HSK 3"},{"id":"museum","zh":"博物馆","en":"Museum","icon":"🏛️","roof":"#977251","color":"#e6f3e6","pos":[0,0],"topic":"可以拍照吗？","level":"HSK 2"}];
const ecCourses=[
{"id":"01-01","room":"cafe","placeId":"cafe","location":"咖啡店","scene":"点单柜台","title":"我想喝杯咖啡","topic":"想＋动词","level":"HSK 1","role":["咖啡师","小雅"],"lines":[["您想喝点儿什么？","Nín xiǎng hē diǎnr shén me?","What would you like to drink?",0],["我想喝杯咖啡。","Wǒ xiǎng hē bēi kā fēi.","I'd like a coffee.",1],["您想喝热的吗？","Nín xiǎng hē rè de ma?","Would you like it hot?",0],["对，给我一杯热咖啡。","Duì, gěi wǒ yì bēi rè kā fēi.","Yes, one hot coffee, please.",1]],"grammar":["我想喝杯咖啡","想＋动词","“想喝”说的是自己的愿望。最后一句用“给我……”告诉店员你的决定。","我想喝杯咖啡。","Wǒ xiǎng hē bēi kā fēi. · I'd like a coffee.","您想喝热的吗？","Nín xiǎng hē rè de ma? · Would you like it hot?"],"practice":{"question":["我____喝杯咖啡。","Wǒ ____ hē bēi kā fēi.","I'd like a coffee."],"opts":[["xiǎng",""],["hěn",""]]},"opts":["想","很"],"answer":0,"words":[["想","Xiǎng","would like to"],["喝","Hē","to drink"],["杯","Bēi","cup"],["咖啡","Kā fēi","coffee"],["热","Rè","hot"]],"episode":"","structure":"想+V","examples":[1],"pos":["modal","v.","mw.","n.","adj."]},
{"id":"01-02","room":"cafe","placeId":"cafe","location":"咖啡店","scene":"点单柜台","title":"在这儿喝还是带走？","topic":"用“还是”提问","level":"HSK 2","role":["咖啡师","小雅","大卫"],"lines":[["两位喝点儿什么？","Liǎng wèi hē diǎnr shén me?","What can I get you two?",0],["我要一杯拿铁。","Wǒ yào yì bēi ná tiě.","I'll have a latte.",1],["我要一杯冰美式，少冰。","Wǒ yào yì bēi bīng měi shì, shǎo bīng.","I'll have an iced Americano with less ice.",2],["在这儿喝还是带走？","Zài zhèr hē hái shì dài zǒu?","For here or to go?",0],["带走，谢谢。","Dài zǒu, xiè xiè.","To go, thanks.",1]],"grammar":["在这儿喝还是带走？","用“还是”提问","请对方在两个选项中选一个，问句中用“还是”。","在这儿喝还是带走？","Zài zhèr hē hái shì dài zǒu? · For here or to go?","带走，谢谢。","Dài zǒu, xiè xiè. · To go, thanks."],"practice":{"question":["在这儿喝____带走？","Zài zhèr hē ____ dài zǒu?","For here or to go?"],"opts":[["Huò zhě",""],["Hái shì",""]]},"opts":["或者","还是"],"answer":1,"words":[["拿铁","Ná tiě","latte"],["美式","Měi shì","Americano"],["少冰","Shǎo bīng","less ice"],["带走","Dài zǒu","take away"]],"episode":"","structure":"A+还是+B？","examples":[3],"pos":["n.","n.","phr.","v."]},
{"id":"01-05","room":"pickup","placeId":"cafe","location":"咖啡店","scene":"取餐区","title":"这杯不是我的","topic":"结果补语“错”","level":"HSK 3","role":["大卫","咖啡师"],"lines":[["不好意思，我点的是美式，这杯怎么有奶？","Bù hǎo yì si, wǒ diǎn de shì měi shì, zhè bēi zěn me yǒu nǎi?","Sorry, I ordered an Americano. Why is there milk in this one?",0],["您看一下杯子上的名字。","Nín kàn yí xià bēi zi shàng de míng zi.","Please check the name on the cup.",1],["上面写着小雅，我拿错了。","Shàng miàn xiě zhe Xiǎoyǎ, wǒ ná cuò le.","It says Xiaoya. I took the wrong one.",0],["您的美式在这儿，小心别洒了。","Nín de měi shì zài zhèr, xiǎo xīn bié sǎ le.","Here's your Americano. Careful not to spill it.",1]],"grammar":["这杯不是我的","结果补语“错”","“拿错”表示拿了东西，但拿的不是自己那一杯。","上面写着小雅，我拿错了。","Shàng miàn xiě zhe Xiǎoyǎ, wǒ ná cuò le. · It says Xiaoya. I took the wrong one.","您的美式在这儿，小心别洒了。","Nín de měi shì zài zhèr, xiǎo xīn bié sǎ le. · Here's your Americano. Careful not to spill it."],"practice":{"question":["上面写着小雅，我拿____了。","Shàng miàn xiě zhe Xiǎoyǎ, wǒ ná ____ le.","It says Xiaoya. I took the wrong one."],"opts":[["Cuò",""],["Wán",""]]},"opts":["错","完"],"answer":0,"words":[["拿错","Ná cuò","take the wrong one"],["杯子","Bēi zi","cup"],["名字","Míng zi","name"],["换","Huàn","change",["我想换一杯热的。","Wǒ xiǎng huàn yì bēi rè de.","I'd like to switch to a hot drink."]]],"episode":"","structure":"V+错+了","examples":[2],"pos":["v.","n.","n.","v."]},
{"id":"01-06","room":"coffeeSeat","placeId":"cafe","location":"咖啡店","scene":"座位区","title":"你对什么感兴趣？","topic":"对……感兴趣","level":"HSK 3","role":["玛丽","大卫"],"lines":[["周末有摄影课，你去吗？","Zhōu mò yǒu shè yǐng kè, nǐ qù ma?","There's a photography class this weekend. Are you going?",0],["我对摄影不太感兴趣。","Wǒ duì shè yǐng bú tài gǎn xìng qù.","I'm not that interested in photography.",1],["那你对什么感兴趣？","Nà nǐ duì shén me gǎn xìng qù?","What are you interested in, then?",0],["我喜欢做饭，想学包饺子。","Wǒ xǐ huan zuò fàn, xiǎng xué bāo jiǎo zi.","I like cooking. I want to learn to make dumplings.",1]],"grammar":["你对什么感兴趣？","对……感兴趣","“对”后接喜欢了解的事物，用“什么”询问兴趣。","那你对什么感兴趣？","Nà nǐ duì shén me gǎn xìng qù? · What are you interested in, then?","我喜欢做饭，想学包饺子。","Wǒ xǐ huan zuò fàn, xiǎng xué bāo jiǎo zi. · I like cooking. I want to learn to make dumplings."],"practice":{"question":["那你____什么感兴趣？","Nà nǐ ____ shén me gǎn xìng qù?","What are you interested in, then?"],"opts":[["Duì",""],["Gěi",""]]},"opts":["对","给"],"answer":0,"words":[["感兴趣","Gǎn xìng qù","be interested in"],["摄影","Shè yǐng","photography"],["拍照","Pāi zhào","take a photo",["我喜欢在公园拍照。","Wǒ xǐ huan zài gōng yuán pāi zhào.","I like taking pictures in the park."]],["周末","Zhōu mò","weekend"]],"episode":"","structure":"对+N+感兴趣","examples":[2],"pos":["v.phr.","n.","v.","n."]},
{"id":"02-03","room":"bubble","placeId":"bubble","location":"奶茶店","scene":"奶茶店","title":"给我一杯茶","topic":"一＋杯＋饮品","level":"HSK 1","role":["小雅","奶茶店员"],"lines":[["请给我一杯茶。","Qǐng gěi wǒ yì bēi chá.","One cup of tea, please.",0],["您朋友呢？","Nín péng you ne?","And for your friend?",1],["她也喝茶，我们要两杯茶。","Tā yě hē chá, wǒ men yào liǎng bēi chá.","She's having tea too. Two cups, please.",0],["好的，十块钱。","Hǎo de, shí kuài qián.","Sure, that's ten yuan.",1]],"grammar":["给我一杯茶","一＋杯＋饮品","“一杯茶”说的是一份饮品。再给朋友买一份，就说“两杯茶”。","她也喝茶，我们要两杯茶。","Tā yě hē chá, wǒ men yào liǎng bēi chá. · She's having tea too. Two cups, please.","您朋友呢？","Nín péng you ne? · And for your friend?"],"practice":{"question":["她也喝茶，我们要____茶。","Tā yě hē chá, wǒ men yào ____ chá.","She's having tea too. Two cups, please."],"opts":[["liǎng běn",""],["liǎng bēi",""]]},"opts":["两本","两杯"],"answer":1,"words":[["茶","Chá","tea"],["杯","Bēi","cup"],["朋友","Péng you","friend"],["两","Liǎng","two (before a measure word)"]],"episode":"","structure":"Num+杯+N","examples":[2],"pos":["n.","mw.","n.","num."]},
{"id":"02-01","room":"bubble","placeId":"bubble","location":"奶茶店","scene":"奶茶店","title":"奶茶要几分糖？","topic":"数量短语作答","level":"HSK 2","role":["小雅","奶茶店员"],"lines":[["我要一杯珍珠奶茶。","Wǒ yào yì bēi zhēn zhū nǎi chá.","I'd like a bubble tea.",0],["要几分糖？","Yào jǐ fēn táng?","How sweet would you like it?",1],["三分糖，少冰。","Sān fēn táng, shǎo bīng.","Thirty percent sugar, less ice.",0],["大杯还是中杯？","Dà bēi hái shì zhōng bēi?","Large or medium?",1],["中杯，谢谢。","Zhōng bēi, xiè xiè.","Medium, please.",0]],"grammar":["奶茶要几分糖？","数量短语作答","用“几分糖”问甜度，回答时直接说“三分糖”。","三分糖，少冰。","Sān fēn táng, shǎo bīng. · Thirty percent sugar, less ice.","大杯还是中杯？","Dà bēi hái shì zhōng bēi? · Large or medium?"],"practice":{"question":["三____糖，少冰。","Sān ____ táng, shǎo bīng.","Thirty percent sugar, less ice."],"opts":[["Fèn",""],["Fēn",""]]},"opts":["份","分"],"answer":1,"words":[["珍珠奶茶","Zhēn zhū nǎi chá","bubble milk tea"],["几分糖","Jǐ fēn táng","sugar level"],["三分糖","Sān fēn táng","30% sugar"],["少冰","Shǎo bīng","less ice"],["中杯","Zhōng bēi","medium cup"]],"episode":"","structure":"Num+分糖","examples":[2],"pos":["n.","phr.","phr.","phr.","n."]},
{"id":"02-02","room":"bubble","placeId":"bubble","location":"奶茶店","scene":"奶茶店","title":"这一杯不加糖","topic":"一点儿＋名词＋也不＋动词","level":"HSK 3","role":["奶茶店员","小雅"],"lines":[["这杯也要三分糖吗？","Zhè bēi yě yào sān fēn táng ma?","Thirty percent sugar for this one too?",0],["这杯一点儿糖也不要。","Zhè bēi yì diǎnr táng yě bú yào.","No sugar at all in this one, please.",1],["珍珠本来就是甜的，还要加吗？","Zhēn zhū běn lái jiù shì tián de, hái yào jiā ma?","The pearls are already sweet. Do you still want them?",0],["那这杯不要珍珠了。","Nà zhè bēi bú yào zhēn zhū le.","Then skip the pearls in this one.",1]],"grammar":["这一杯不加糖","一点儿＋名词＋也不＋动词","“一点儿糖也不要”表示完全不加糖。","这杯一点儿糖也不要。","Zhè bēi yì diǎnr táng yě bú yào. · No sugar at all in this one, please.","珍珠本来就是甜的，还要加吗？","Zhēn zhū běn lái jiù shì tián de, hái yào jiā ma? · The pearls are already sweet. Do you still want them?"],"practice":{"question":["这杯一点儿糖____不要。","Zhè bēi yì diǎnr táng ____ bú yào.","No sugar at all in this one, please."],"opts":[["Jiù",""],["Yě",""]]},"opts":["就","也"],"answer":1,"words":[["加糖","Jiā táng","add sugar",["这杯不用加糖。","Zhè bēi bú yòng jiā táng.","No sugar in this one, please."]],["甜","Tián","sweet"],["本来","Běn lái","originally"],["茶","Chá","tea",["这杯茶有点儿甜。","Zhè bēi chá yǒu diǎnr tián.","This tea is a little sweet."]]],"episode":"","structure":"一点儿+N+也+不+V","examples":[1],"pos":["v.","adj.","adv.","n."]},
{"id":"03-01","room":"bakery","placeId":"bakery","location":"面包店","scene":"面包店","title":"面包多少钱？","topic":"多少钱","level":"HSK 1","role":["玛丽","面包师"],"lines":[["这个面包多少钱？","Zhè ge miàn bāo duō shao qián?","How much is this bread?",0],["一个五块钱。","Yí gè wǔ kuài qián.","Five yuan each.",1],["两个十块钱，对吗？","Liǎng ge shí kuài qián, duì ma?","So two for ten yuan, right?",0],["对，您要几个？","Duì, nín yào jǐ ge?","Yes. How many would you like?",1],["我要两个。","Wǒ yào liǎng ge.","I'll take two.",0],["给您。","Gěi nín.","Here you go.",1]],"grammar":["面包多少钱？","多少钱","问单价时指着一种面包问“这个多少钱”。买两个时，再确认总价。","这个面包多少钱？","Zhè ge miàn bāo duō shao qián? · How much is this bread?","一个五块钱。","Yí gè wǔ kuài qián. · Five yuan each."],"practice":{"question":["这个面包____钱？","Zhè ge miàn bāo ____ qián?","How much is this bread?"],"opts":[["duō shao",""],["nǎ ge",""]]},"opts":["多少","哪个"],"answer":0,"words":[["面包","Miàn bāo","bread"],["个","Gè","general measure word"],["块钱","Kuài qián","yuan (spoken)"],["多少","Duō shao","how much"]],"episode":"","structure":"N+多少钱？","examples":[0],"pos":["n.","mw.","phr.","pron."]},
{"id":"03-04","room":"bakery","placeId":"bakery","location":"面包店","scene":"面包店","title":"面包还有吗？","topic":"还＋有","level":"HSK 2","role":["玛丽","面包师"],"lines":[["还有牛奶面包吗？","Hái yǒu niú nǎi miàn bāo ma?","Do you have any milk bread left?",0],["还有一个。","Hái yǒu yí ge.","We have one left.",1],["我想买两个，别的面包呢？","Wǒ xiǎng mǎi liǎng ge, bié de miàn bāo ne?","I'd like two. What other bread do you have?",0],["这边还有巧克力面包。","Zhè biān hái yǒu qiǎo kè lì miàn bāo.","We still have chocolate buns over here.",1],["那就一样一个吧。","Nà jiù yí yàng yí ge ba.","Then I'll have one of each.",0],["好，给您。","Hǎo, gěi nín.","Here you go.",1]],"grammar":["面包还有吗？","还＋有","问一种面包有没有剩下，可以说“还有……吗”。回答时说明剩下的数量。","还有牛奶面包吗？","Hái yǒu niú nǎi miàn bāo ma? · Do you have any milk bread left?","还有一个。","Hái yǒu yí ge. · We have one left."],"practice":{"question":["____牛奶面包吗？","____ niú nǎi miàn bāo ma?","Do you have any milk bread left?"],"opts":[["hái yǒu",""],["hái zài",""]]},"opts":["还有","还在"],"answer":0,"words":[["牛奶面包","Niú nǎi miàn bāo","milk bread"],["还有","Hái yǒu","still have"],["巧克力","Qiǎo kè lì","chocolate"],["两个","Liǎng ge","two"]],"episode":"","structure":"还+有+N+吗？","examples":[0],"pos":["n.","v.phr.","n.","phr."]},
{"id":"03-02","room":"bakery","placeId":"bakery","location":"面包店","scene":"面包店","title":"还有刚出炉的吗？","topic":"刚＋动词","level":"HSK 3","role":["玛丽","面包师"],"lines":[["还有刚出炉的面包吗？","Hái yǒu gāng chū lú de miàn bāo ma?","Do you have any bread fresh from the oven?",0],["刚出炉的都卖完了。","Gāng chū lú de dōu mài wán le.","We've sold out of the fresh batch.",1],["下一批要等多久？","Xià yì pī yào děng duō jiǔ?","How long until the next batch?",0],["十分钟，您可以先去逛逛。","Shí fēn zhōng, nín kě yǐ xiān qù guàng guàng.","Ten minutes. You can look around first.",1]],"grammar":["还有刚出炉的吗？","刚＋动词","“刚”放在动作前，表示事情发生后还没过多久。","刚出炉的都卖完了。","Gāng chū lú de dōu mài wán le. · We've sold out of the fresh batch.","下一批要等多久？","Xià yì pī yào děng duō jiǔ? · How long until the next batch?"],"practice":{"question":["____出炉的都卖完了。","____ chū lú de dōu mài wán le.","We've sold out of the fresh batch."],"opts":[["Gāng",""],["Zuó tiān",""]]},"opts":["刚","昨天"],"answer":0,"words":[["刚","Gāng","just"],["出炉","Chū lú","come out of the oven"],["卖完","Mài wán","sell out"],["等","Děng","to wait"]],"episode":"","structure":"刚+V","examples":[1],"pos":["adv.","v.","v.","v."]},
{"id":"03-03","room":"bakery","placeId":"bakery","location":"面包店","scene":"面包店","title":"又来买面包了？","topic":"又和再","level":"HSK 3","role":["面包师","玛丽"],"lines":[["你今天又来买面包了？","Nǐ jīn tiān yòu lái mǎi miàn bāo le?","Back for more bread today?",0],["昨天的面包我妹妹很喜欢。","Zuó tiān de miàn bāo wǒ mèi mei hěn xǐ huan.","My younger sister loved yesterday's bread.",1],["今天还要两个吗？","Jīn tiān hái yào liǎng gè ma?","Two again today?",0],["今天要三个，明天我再来买。","Jīn tiān yào sān gè, míng tiān wǒ zài lái mǎi.","Three today. I'll be back for more tomorrow.",1]],"grammar":["又来买面包了？","又和再","今天已经来了，用“又”。明天还打算来，用“再”。","今天要三个，明天我再来买。","Jīn tiān yào sān gè, míng tiān wǒ zài lái mǎi. · Three today. I'll be back for more tomorrow.","今天还要两个吗？","Jīn tiān hái yào liǎng gè ma? · Two again today?"],"practice":{"question":["今天要三个，明天我____来买。","Jīn tiān yào sān gè, míng tiān wǒ ____ lái mǎi.","Three today. I'll be back for more tomorrow."],"opts":[["Yòu",""],["Zài",""]]},"opts":["又","再"],"answer":1,"words":[["又","Yòu","again (already happened)"],["再","Zài","again (next time)"],["妹妹","Mèi mei","younger sister"],["明天","Míng tiān","tomorrow"]],"episode":"","structure":"又+V+了 / 再+V","examples":[0,3],"pos":["adv.","adv.","n.","n."]},
{"id":"04-01","room":"breakfast","placeId":"breakfast","location":"早餐店","scene":"早餐店","title":"包子怎么卖？","topic":"价钱＋数量","level":"HSK 1","role":["阿泰","早餐店老板"],"lines":[["包子怎么卖？","Bāo zi zěn me mài?","How much are the steamed buns?",0],["十块钱三个。","Shí kuài qián sān gè.","Ten yuan for three.",1],["来三个。","Lái sān gè.","I'll take three.",0],["好，给您。","Hǎo, gěi nín.","Here you go.",1]],"grammar":["包子怎么卖？","价钱＋数量","先报总价，再说这个价钱能买几个。","十块钱三个。","Shí kuài qián sān gè. · Ten yuan for three.","来三个。","Lái sān gè. · I'll take three."],"practice":{"question":["十块钱____。","Shí kuài qián ____.","Ten yuan for three."],"opts":[["Sān kuài",""],["Sān gè",""]]},"opts":["三块","三个"],"answer":1,"words":[["包子","Bāo zi","steamed bun with filling"],["卖","Mài","sell"],["块","Kuài","yuan (spoken)"],["三个","Sān gè","three"]],"episode":"","structure":"价钱+Num+MW","examples":[1],"pos":["n.","v.","mw.","phr."]},
{"id":"04-05","room":"breakfast","placeId":"breakfast","location":"早餐店","scene":"早餐店","title":"豆浆要热的还是凉的？","topic":"形容词＋的","level":"HSK 2","role":["阿泰","早餐店老板"],"lines":[["来两杯豆浆。","Lái liǎng bēi dòu jiāng.","Two cups of soy milk, please.",0],["要热的还是凉的？","Yào rè de hái shi liáng de?","Hot or cold?",1],["一杯热的，一杯凉的。","Yì bēi rè de, yì bēi liáng de.","One hot and one cold.",0],["热的这杯给您，小心烫。","Rè de zhè bēi gěi nín, xiǎo xīn tàng.","Here's the hot one. Careful, it's hot.",1]],"grammar":["豆浆要热的还是凉的？","形容词＋的","已经说了豆浆，“热的”就是热豆浆。两个人一起点单时，可以分别说明各要哪种。","一杯热的，一杯凉的。","Yì bēi rè de, yì bēi liáng de. · One hot and one cold.","要热的还是凉的？","Yào rè de hái shi liáng de? · Hot or cold?"],"practice":{"question":["一杯____，一杯凉的。","Yì bēi ____, yì bēi liáng de.","One hot and one cold."],"opts":[["de rè",""],["rè de",""]]},"opts":["的热","热的"],"answer":1,"words":[["豆浆","Dòu jiāng","soy milk"],["热","Rè","hot"],["凉","Liáng","cool"],["杯","Bēi","cup"]],"episode":"","structure":"Adj+的","examples":[2],"pos":["n.","adj.","adj.","mw."]},
{"id":"04-04","room":"breakfast","placeId":"breakfast","location":"早餐店","scene":"早餐店","title":"还要等多久？","topic":"概数“七八”","level":"HSK 3","role":["阿泰","早餐店老板"],"lines":[["烧麦还要等多久？","Shāo mài hái yào děng duō jiǔ?","How much longer for the shumai?",0],["还得七八分钟。","Hái děi qī bā fēn zhōng.","Another seven or eight minutes.",1],["我赶时间，什么是现成的？","Wǒ gǎn shí jiān, shén me shì xiàn chéng de?","I'm in a hurry. What's ready now?",0],["鸡蛋饼刚做好。","Jī dàn bǐng gāng zuò hǎo.","The egg pancakes are just ready.",1],["那给我来一个。","Nà gěi wǒ lái yí gè.","I'll take one, then.",0],["好，给您。","Hǎo, gěi nín.","Here you go.",1]],"grammar":["还要等多久？","概数“七八”","两个相邻的数字连用，表示大概的时间。","还得七八分钟。","Hái děi qī bā fēn zhōng. · Another seven or eight minutes.","我赶时间，什么是现成的？","Wǒ gǎn shí jiān, shén me shì xiàn chéng de? · I'm in a hurry. What's ready now?"],"practice":{"question":["还得____分钟。","Hái de ____ fēn zhōng.","Another seven or eight minutes."],"opts":[["Jǐ",""],["Qī bā",""]]},"opts":["几","七八"],"answer":1,"words":[["烧麦","Shāo mài","shumai"],["等","Děng","to wait"],["分钟","Fēn zhōng","minute"],["赶时间","Gǎn shí jiān","be in a hurry"],["鸡蛋饼","Jī dàn bǐng","egg pancake"]],"episode":"","structure":"七八+MW","examples":[1],"pos":["n.","v.","mw.","v.phr.","n."]},
{"id":"05-01","room":"restaurant","placeId":"restaurant","location":"餐厅","scene":"用餐区","title":"点牛肉还是羊肉？","topic":"“还是”选择问句","level":"HSK 2","role":["女生","男生"],"lines":[["我们点牛肉还是羊肉？","Wǒ men diǎn niú ròu hái shì yáng ròu?","Shall we order beef or lamb?",0],["你有什么推荐吗？","Nǐ yǒu shén me tuī jiàn ma?","What would you recommend?",1],["这家的牛肉很好吃。","Zhè jiā de niú ròu hěn hǎo chī.","The beef here is really good.",0],["那就点牛肉吧。","Nà jiù diǎn niú ròu ba.","Let’s order beef, then.",1]],"grammar":["点牛肉还是羊肉？","“还是”选择问句","两道菜选一种，用“还是”连接两个选项。","我们点牛肉还是羊肉？","Wǒ men diǎn niú ròu hái shì yáng ròu? · Shall we order beef or lamb?","你有什么推荐吗？","Nǐ yǒu shén me tuī jiàn ma? · What would you recommend?"],"practice":{"question":["我们点牛肉____羊肉？","Wǒ men diǎn niú ròu ____ yáng ròu?","Shall we order beef or lamb?"],"opts":[["Hái shì",""],["Huò zhě",""]]},"opts":["还是","或者"],"answer":0,"words":[["牛肉","Niú ròu","beef"],["羊肉","Yáng ròu","lamb"],["点","Diǎn","to order",["我们点牛肉吧。","Wǒ men diǎn niú ròu ba.","Let's order beef."]],["推荐","Tuī jiàn","recommend"]],"episode":"","structure":"A+还是+B？","examples":[0],"pos":["n.","n.","v.","v."]},
{"id":"05-02","room":"restaurant","placeId":"restaurant","location":"餐厅","scene":"用餐区","title":"一个微辣，一个不辣","topic":"能不能＋动词","level":"HSK 2","role":["男生","女生"],"lines":[["你能不能吃辣？","Nǐ néng bu néng chī là?","Can you eat spicy food?",0],["我不能吃辣，你呢？","Wǒ bù néng chī là, nǐ ne?","I can't eat spicy food. How about you?",1],["我想吃点儿辣的，咱们点个鸳鸯锅吧。","Wǒ xiǎng chī diǎnr là de, zán men diǎn ge yuān yāng guō ba.","I'd like a little spice. Let's get a split hot pot.",0],["好，一个微辣，一个不辣。","Hǎo, yí gè wēi là, yí gè bú là.","Great, one side mildly spicy and the other not spicy.",1]],"grammar":["一个微辣，一个不辣","能不能＋动词","用“能不能”问对方能否接受辣味。回答说“能”或“不能”，问句末尾不用再加“吗”。","你能不能吃辣？","Nǐ néng bu néng chī là? · Can you eat spicy food?","我不能吃辣，你呢？","Wǒ bù néng chī là, nǐ ne? · I can't eat spicy food. How about you?"],"practice":{"question":["你____吃辣？","Nǐ ____ chī là?","Can you eat spicy food?"],"opts":[["néng méi néng",""],["néng bu néng",""]]},"opts":["能没能","能不能"],"answer":1,"words":[["能","Néng","can"],["吃辣","Chī là","eat spicy food"],["微辣","Wēi là","mildly spicy"],["鸳鸯锅","Yuān yāng guō","hot pot with two broths"]],"episode":"","structure":"能不能+V？","examples":[0],"pos":["modal","v.phr.","adj.","n."]},
{"id":"05-03","room":"restaurant","placeId":"restaurant","location":"餐厅","scene":"用餐区","title":"吃饱了吗？","topic":"结果补语“饱”","level":"HSK 2","role":["男生","女生"],"lines":[["你吃饱了吗？","Nǐ chī bǎo le ma?","Have you had enough?",0],["吃饱了，你呢？","Chī bǎo le, nǐ ne?","I'm full. How about you?",1],["我也饱了。","Wǒ yě bǎo le.","I'm full too.",0],["那我们去结账吧。","Nà wǒ men qù jié zhàng ba.","Let's go pay, then.",1]],"grammar":["吃饱了吗？","结果补语“饱”","“饱”说明吃的结果，表示已经不饿了。","吃饱了，你呢？","Chī bǎo le, nǐ ne? · I'm full. How about you?","我也饱了。","Wǒ yě bǎo le. · I'm full too."],"practice":{"question":["吃____了，你呢？","Chī ____ le, nǐ ne?","I'm full. How about you?"],"opts":[["Hǎo",""],["Bǎo",""]]},"opts":["好","饱"],"answer":1,"words":[["吃饱","Chī bǎo","have enough to eat"],["再","Zài","again (next time)",["要不要再来一份？","Yào bu yào zài lái yí fèn?","Would you like another serving?"]],["点菜","Diǎn cài","order food",["我们可以点菜了吗？","Wǒ men kě yǐ diǎn cài le ma?","Can we order now?"]],["结账","Jié zhàng","pay the bill"]],"episode":"","structure":"V+饱+了","examples":[1],"pos":["v.","adv.","v.","v."]},
{"id":"05-04","room":"payFood","placeId":"restaurant","location":"餐厅","scene":"餐厅收银台","title":"买单怎么付？","topic":"一共＋金额","level":"HSK 3","role":["男生","餐厅收银员"],"lines":[["您好，我们结账。","Nín hǎo, wǒ men jié zhàng.","Hi, could we get the check?",0],["一共二百四十三元。","Yí gòng èr bǎi sì shí sān yuán.","It’s 243 yuan.",1],["我扫这里的码，对吗？","Wǒ sǎo zhè lǐ de mǎ, duì ma?","I scan this code, right?",0],["对，扫这里就行。","Duì, sǎo zhè lǐ jiù xíng.","Yes, just scan here.",1]],"grammar":["买单怎么付？","一共＋金额","结账时在总金额前加“一共”。","一共二百四十三元。","Yí gòng èr bǎi sì shí sān yuán. · It’s 243 yuan.","我扫这里的码，对吗？","Wǒ sǎo zhè lǐ de mǎ, duì ma? · I scan this code, right?"],"practice":{"question":["____二百四十三元。","____ èr bǎi sì shí sān yuán.","It’s 243 yuan."],"opts":[["Yí gòng",""],["Yì qǐ",""]]},"opts":["一共","一起"],"answer":0,"words":[["结账","Jié zhàng","pay the bill"],["一共","Yí gòng","in total"],["元","Yuán","yuan"],["扫码","Sǎo mǎ","scan a code",["可以扫码付钱吗？","Kě yǐ sǎo mǎ fù qián ma?","Can I scan to pay?"]]],"episode":"","structure":"一共+Num+元","examples":[1],"pos":["v.","adv.","mw.","v."]},
{"id":"05-05","room":"restaurant","placeId":"restaurant","location":"餐厅","scene":"用餐区","title":"今天我请客","topic":"想吃什么就点什么","level":"HSK 3","role":["阿泰","玛丽"],"lines":[["今天我请客，你看看菜单。","Jīn tiān wǒ qǐng kè, nǐ kàn kàn cài dān.","It's my treat. Take a look at the menu.",0],["我想吃饺子，还能点一份牛肉吗？","Wǒ xiǎng chī jiǎo zi, hái néng diǎn yí fèn niú ròu ma?","I'd like dumplings. Can we get a plate of beef too?",1],["当然，想吃什么就点什么。","Dāng rán, xiǎng chī shén me jiù diǎn shén me.","Of course. Order whatever you'd like.",0],["那我们点一份牛肉，一起吃。","Nà wǒ men diǎn yí fèn niú ròu, yì qǐ chī.","Let's share a plate of beef, then.",1]],"grammar":["今天我请客","想吃什么就点什么","前后两个“什么”指同一种食物，表示可以随意选。","当然，想吃什么就点什么。","Dāng rán, xiǎng chī shén me jiù diǎn shén me. · Of course. Order whatever you'd like.","那我们点一份牛肉，一起吃。","Nà wǒ men diǎn yí fèn niú ròu, yì qǐ chī. · Let's share a plate of beef, then."],"practice":{"question":["当然，想吃什么____点什么。","Dāng rán, xiǎng chī shén me ____ diǎn shén me.","Of course. Order whatever you'd like."],"opts":[["Dōu",""],["Jiù",""]]},"opts":["都","就"],"answer":1,"words":[["请客","Qǐng kè","to treat someone"],["随便","Suí biàn","as you please",["今天我请客，随便点。","Jīn tiān wǒ qǐng kè, suí biàn diǎn.","It's my treat. Order whatever you like."]],["菜单","Cài dān","menu"],["饺子","Jiǎo zi","dumplings"]],"episode":"","structure":"想+V+什么+就+V+什么","examples":[2],"pos":["v.","adv.","n.","n."]},
{"id":"05-06","room":"restaurant","placeId":"restaurant","location":"餐厅","scene":"用餐区","title":"还有人想吃吗？","topic":"疑问代词＋都","level":"HSK 3","role":["大卫","玛丽"],"lines":[["最后一个饺子，还有人想吃吗？","Zuì hòu yí gè jiǎo zi, hái yǒu rén xiǎng chī ma?","Does anyone want the last dumpling?",0],["我吃饱了，你问问别人吧。","Wǒ chī bǎo le, nǐ wèn wèn bié rén ba.","I'm full. Ask the others.",1],["我都问过了，谁都吃不下了。","Wǒ dōu wèn guo le, shéi dōu chī bu xià le.","I already did. Nobody can eat another bite.",0],["那就打包带走吧。","Nà jiù dǎ bāo dài zǒu ba.","Then let's take it home.",1]],"grammar":["还有人想吃吗？","疑问代词＋都","“谁都”包括所有人，后面接否定表示没有例外。","我都问过了，谁都吃不下了。","Wǒ dōu wèn guo le, shéi dōu chī bu xià le. · I already did. Nobody can eat another bite.","那就打包带走吧。","Nà jiù dǎ bāo dài zǒu ba. · Then let's take it home."],"practice":{"question":["我都问过了，____吃不下了。","Wǒ dōu wèn guo le,____ chī bu xià le.","I already did. Nobody can eat another bite."],"opts":[["Shéi dōu",""],["Zhǐ yǒu wǒ",""]]},"opts":["谁都","只有我"],"answer":0,"words":[["饺子","Jiǎo zi","dumplings"],["吃饱","Chī bǎo","have enough to eat"],["吃不下","Chī bu xià","too full to eat more"],["打包","Dǎ bāo","pack to go"]],"episode":"","structure":"谁+都+V","examples":[2],"pos":["n.","v.","v.phr.","v."]},
{"id":"06-01","room":"fruit","placeId":"fruit","location":"水果店","scene":"水果挑选区","title":"挑个小西瓜","topic":"形容词＋一点儿","level":"HSK 1","role":["顾客","水果店员"],"lines":[["我想买个西瓜。","Wǒ xiǎng mǎi gè xī guā.","I’d like a watermelon.",0],["这个怎么样？","Zhè ge zěn me yàng?","How about this one?",1],["这个太大了，有小一点的吗？","Zhè ge tài dà le, yǒu xiǎo yì diǎn de ma?","This one is too big. Do you have a smaller one?",0],["有，这个小一点。","Yǒu, zhè ge xiǎo yì diǎn.","Yes. This one is a little smaller.",1]],"grammar":["挑个小西瓜","形容词＋一点儿","“小一点”指比刚才那个稍微小一些。","有，这个小一点。","Yǒu, zhè ge xiǎo yì diǎn. · Yes. This one is a little smaller.","这个太大了，有小一点的吗？","Zhè ge tài dà le, yǒu xiǎo yì diǎn de ma? · This one is too big. Do you have a smaller one?"],"practice":{"question":["有，这个小____。","Yǒu, zhè ge xiǎo ____.","Yes. This one is a little smaller."],"opts":[["Yí xià",""],["Yì diǎn",""]]},"opts":["一下","一点"],"answer":1,"words":[["西瓜","Xī guā","watermelon"],["大","Dà","big"],["小","Xiǎo","small"],["挑","Tiāo","choose",["帮我挑个小西瓜吧。","Bāng wǒ tiāo gè xiǎo xī guā ba.","Please help me pick a small watermelon."]]],"episode":"","structure":"Adj+一点（儿）","examples":[3],"pos":["n.","adj.","adj.","v."]},
{"id":"06-02","room":"fruit","placeId":"fruit","location":"水果店","scene":"水果挑选区","title":"哪种苹果便宜？","topic":"A比B＋形容词","level":"HSK 2","role":["小雅","水果店员"],"lines":[["红苹果多少钱一斤？","Hóng píng guǒ duō shao qián yì jīn?","How much are the red apples per jin (500 g)?",0],["四块钱一斤。","Sì kuài qián yì jīn.","Four yuan per jin.",1],["青苹果呢？","Qīng píng guǒ ne?","What about the green ones?",0],["六块钱一斤。","Liù kuài qián yì jīn.","Six yuan per jin.",1],["红苹果比青苹果便宜，我买红苹果。","Hóng píng guǒ bǐ qīng píng guǒ pián yi, wǒ mǎi hóng píng guǒ.","Red apples are cheaper than green ones. I’ll take the red ones.",0],["好，您自己挑吧。","Hǎo, nín zì jǐ tiāo ba.","Sure, pick the ones you like.",1]],"grammar":["哪种苹果便宜？","A比B＋形容词","比较两种苹果，把想说的那种放在“比”前面。价格低用“便宜”，价格高用“贵”。","红苹果比青苹果便宜，我买红苹果。","Hóng píng guǒ bǐ qīng píng guǒ pián yi, wǒ mǎi hóng píng guǒ. · Red apples are cheaper than green ones. I’ll take the red ones.","六块钱一斤。","Liù kuài qián yì jīn. · Six yuan per jin."],"practice":{"question":["红苹果____青苹果便宜，我买红苹果。","Hóng píng guǒ ____ qīng píng guǒ pián yi, wǒ mǎi hóng píng guǒ.","Red apples are cheaper than green ones. I’ll take the red ones."],"opts":[["bǐ",""],["gēn",""]]},"opts":["比","跟"],"answer":0,"words":[["红苹果","Hóng píng guǒ","red apple"],["青苹果","Qīng píng guǒ","green apple"],["斤","Jīn","jin (500 g)"],["便宜","Pián yi","inexpensive"]],"episode":"","structure":"A+比+B+Adj","examples":[4],"pos":["n.","n.","mw.","adj."]},
{"id":"06-03A","room":"fruit","placeId":"fruit","location":"水果店","scene":"水果挑选区","title":"橙子比苹果贵多少？","topic":"A比B＋形容词＋数量","level":"HSK 2","role":["顾客","水果店员"],"lines":[["苹果多少钱一斤？","Píng guǒ duō shao qián yì jīn?","How much are the apples per jin?",0],["四块钱一斤。","Sì kuài qián yì jīn.","Four yuan per jin.",1],["橙子比苹果贵多少？","Chéng zi bǐ píng guǒ guì duō shao?","How much more are the oranges?",0],["橙子比苹果贵两块钱。","Chéng zi bǐ píng guǒ guì liǎng kuài qián.","The oranges cost two yuan more per jin.",1],["那六块钱能买一斤橙子吗？","Nà liù kuài qián néng mǎi yì jīn chéng zi ma?","So will six yuan buy a jin of oranges?",0],["能，正好一斤。","Néng, zhèng hǎo yì jīn.","Yes, exactly one jin.",1]],"grammar":["橙子比苹果贵多少？","A比B＋形容词＋数量","两种水果都按一斤算。四块加两块是六块。“贵两块钱”说的是差价。","橙子比苹果贵两块钱。","Chéng zi bǐ píng guǒ guì liǎng kuài qián. · The oranges cost two yuan more per jin.","那六块钱能买一斤橙子吗？","Nà liù kuài qián néng mǎi yì jīn chéng zi ma? · So will six yuan buy a jin of oranges?"],"practice":{"question":["橙子比苹果____。","Chéng zi bǐ píng guǒ ____.","The oranges cost two yuan more per jin."],"opts":[["pián yi liǎng kuài qián",""],["guì liǎng kuài qián",""]]},"opts":["便宜两块钱","贵两块钱"],"answer":1,"words":[["橙子","Chéng zi","orange"],["苹果","Píng guǒ","apple"],["贵","Guì","expensive"],["两块钱","Liǎng kuài qián","two yuan"]],"episode":"","structure":"A+比+B+Adj+数量","examples":[3],"pos":["n.","n.","adj.","phr."]},
{"id":"06-04","room":"scale","placeId":"fruit","location":"水果店","scene":"称重区","title":"帮我称一下","topic":"麻烦您＋动词＋一下","level":"HSK 2","role":["小雅","水果店员"],"lines":[["麻烦您称一下这几个红苹果。","Má fán nín chēng yí xià zhè jǐ gè hóng píng guǒ.","Could you weigh these red apples, please?",0],["正好两斤。","Zhèng hǎo liǎng jīn.","Exactly two jin.",1],["一共多少钱？","Yí gòng duō shao qián?","How much altogether?",0],["四块钱一斤，一共八块钱。","Sì kuài qián yì jīn, yí gòng bā kuài qián.","Four yuan per jin, so eight yuan in total.",1]],"grammar":["帮我称一下","麻烦您＋动词＋一下","“麻烦您”加上“一下”，语气更客气。","麻烦您称一下这几个红苹果。","Má fán nín chēng yí xià zhè jǐ gè hóng píng guǒ. · Could you weigh these red apples, please?","正好两斤。","Zhèng hǎo liǎng jīn. · Exactly two jin."],"practice":{"question":["麻烦您称____这几个红苹果。","Má fán nín chēng ____ zhè jǐ gè hóng píng guǒ.","Could you weigh these red apples, please?"],"opts":[["Yí xià",""],["Yì diǎn",""]]},"opts":["一下","一点"],"answer":0,"words":[["称","Chēng","weigh"],["正好","Zhèng hǎo","exactly"],["斤","Jīn","jin (500 g)"],["麻烦","Má fán","please, could you…"]],"episode":"","structure":"麻烦您+V+一下","examples":[0],"pos":["v.","adv.","mw.","v."]},
{"id":"06-07","room":"payFruit","placeId":"fruit","location":"水果店","scene":"收银台","title":"我扫您还是您扫我？","topic":"用“还是”确认付款方式","level":"HSK 2","role":["小雅","水果店员"],"lines":[["一共多少钱？","Yí gòng duō shao qián?","How much is it altogether?",0],["八块钱。","Bā kuài qián.","Eight yuan.",1],["我扫您还是您扫我？","Wǒ sǎo nín hái shi nín sǎo wǒ?","Should I scan your code or will you scan mine?",0],["扫这里付钱。","Sǎo zhè lǐ fù qián.","Scan here to pay.",1],["付好了，您收到了吗？","Fù hǎo le, nín shōu dào le ma?","I've paid. Did it go through?",0],["收到了，谢谢。","Shōu dào le, xiè xie.","Yes, thank you.",1]],"grammar":["我扫您还是您扫我？","用“还是”确认付款方式","“我扫您”指顾客扫店里的收款码。“您扫我”指店员扫顾客的付款码。先听谁说话。","我扫您还是您扫我？","Wǒ sǎo nín hái shi nín sǎo wǒ? · Should I scan your code or will you scan mine?","扫这里付钱。","Sǎo zhè lǐ fù qián. · Scan here to pay."],"practice":{"question":["我扫您____您扫我？","Wǒ sǎo nín ____ nín sǎo wǒ?","Should I scan your code or will you scan mine?"],"opts":[["huò zhě",""],["hái shi",""]]},"opts":["或者","还是"],"answer":1,"words":[["一共","Yí gòng","in total"],["扫","Sǎo","scan"],["付钱","Fù qián","pay"],["收到","Shōu dào","receive"]],"episode":"","structure":"A+还是+B？","examples":[2],"pos":["adv.","v.","v.","v."]},
{"id":"06-03B","room":"fruit","placeId":"fruit","location":"水果店","scene":"水果挑选区","title":"哪种水果最贵？","topic":"“更”和“最”的比较范围","level":"HSK 3","role":["顾客","水果店员"],"lines":[["苹果和橙子，哪种更贵？","Píng guǒ hé chéng zi, nǎ zhǒng gèng guì?"," Which cost more, apples or oranges?",0],["橙子更贵，六块钱一斤。","Chéng zi gèng guì, liù kuài qián yì jīn.","Oranges cost more. They're six yuan per jin.",1],["我只有八块钱，能买一斤葡萄吗？","Wǒ zhǐ yǒu bā kuài qián, néng mǎi yì jīn pú tao ma?","I only have eight yuan. Is that enough for a jin of grapes?",0],["这三种水果里，葡萄最贵，十块钱一斤。","Zhè sān zhǒng shuǐ guǒ lǐ, pú tao zuì guì, shí kuài qián yì jīn.","Grapes are the most expensive of the three, at ten yuan per jin.",1],["那我买半斤葡萄吧。","Nà wǒ mǎi bàn jīn pú tao ba.","I'll take half a jin of grapes, then.",0],["好，五块钱。","Hǎo, wǔ kuài qián.","Sure, that's five yuan.",1]],"grammar":["哪种水果最贵？","“更”和“最”的比较范围","和另一种相比用“更”。在这三种水果里排第一用“最”。这里比的是每斤的价钱。","这三种水果里，葡萄最贵，十块钱一斤。","Zhè sān zhǒng shuǐ guǒ lǐ, pú tao zuì guì, shí kuài qián yì jīn. · Grapes are the most expensive of the three, at ten yuan per jin.","橙子更贵，六块钱一斤。","Chéng zi gèng guì, liù kuài qián yì jīn. · Oranges cost more. They're six yuan per jin."],"practice":{"question":["这三种水果里，葡萄____贵，十块钱一斤。","Zhè sān zhǒng shuǐ guǒ lǐ, pú tao ____ guì, shí kuài qián yì jīn.","Grapes are the most expensive of the three, at ten yuan per jin."],"opts":[["zuì",""],["hěn",""]]},"opts":["最","很"],"answer":0,"words":[["更","Gèng","even more"],["最","Zuì","most"],["葡萄","Pú táo","grapes"],["哪种","Nǎ zhǒng","which kind"]],"episode":"","structure":"更+Adj / 最+Adj","examples":[1,3],"pos":["adv.","adv.","n.","phr."]},
{"id":"06-06","room":"payFruit","placeId":"fruit","location":"水果店","scene":"水果店收银台","title":"好像多算了一盒","topic":"把＋数量＋算成＋数量","level":"HSK 3","role":["小雅","水果店员"],"lines":[["麻烦您看一下小票，我只买了一盒草莓。","Má fán nín kàn yí xià xiǎo piào, wǒ zhǐ mǎi le yì hé cǎo méi.","Could you check the receipt? I only bought one box of strawberries.",0],["对不起，我把一盒算成两盒了。","Duì bù qǐ, wǒ bǎ yì hé suàn chéng liǎng hé le.","Sorry, I charged you for two boxes instead of one.",1],["那现在一共多少钱？","Nà xiàn zài yí gòng duō shao qián?","How much is it now, then?",0],["苹果八块，草莓十二块，一共二十块。","Píng guǒ bā kuài, cǎo méi shí èr kuài, yí gòng èr shí kuài.","Eight for the apples and twelve for the strawberries. Twenty yuan altogether.",1],["我扫这里吗？","Wǒ sǎo zhè lǐ ma?","Do I scan here?",0],["对，扫这里付钱。","Duì, sǎo zhè lǐ fù qián.","Yes, scan here to pay.",1]],"grammar":["好像多算了一盒","把＋数量＋算成＋数量","“把一盒算成两盒”先说实际数量，再说算错的数量。","对不起，我把一盒算成两盒了。","Duì bù qǐ, wǒ bǎ yì hé suàn chéng liǎng hé le. · Sorry, I charged you for two boxes instead of one.","那现在一共多少钱？","Nà xiàn zài yí gòng duō shao qián? · How much is it now, then?"],"practice":{"question":["对不起，我把一盒____两盒了。","Duì bù qǐ, wǒ bǎ yì hé ____ liǎng hé le.","Sorry, I charged you for two boxes instead of one."],"opts":[["Suàn zài",""],["Suàn chéng",""]]},"opts":["算在","算成"],"answer":1,"words":[["草莓","Cǎo méi","strawberry"],["盒","Hé","box"],["小票","Xiǎo piào","receipt"],["算成","Suàn chéng","charge as"],["付钱","Fù qián","pay"]],"episode":"","structure":"把+A+算成+B","examples":[1],"pos":["n.","mw.","n.","v.","v."]},
{"id":"07-01","room":"mart","placeId":"mart","location":"便利店","scene":"便利店","title":"买两瓶水","topic":"数词＋量词＋名词","level":"HSK 1","role":["便利店店员","顾客"],"lines":[["请问，水多少钱一瓶？","Qǐng wèn, shuǐ duō shao qián yì píng?","Excuse me, how much is a bottle of water?",1],["两块钱。","Liǎng kuài qián.","Two yuan.",0],["我要两瓶水。","Wǒ yào liǎng píng shuǐ.","I'll take two bottles of water.",1],["好的，四块钱。","Hǎo de, sì kuài qián.","That's four yuan.",0]],"grammar":["买两瓶水","数词＋量词＋名词","数东西时，先说数量，再说量词和物品。“两瓶水”是数量，“两块钱”是价钱。这里的“瓶”是买水时要用的场景词。","我要两瓶水。","Wǒ yào liǎng píng shuǐ. · I'll take two bottles of water.","好的，四块钱。","Hǎo de, sì kuài qián. · That's four yuan."],"practice":{"question":["我要____水。","Wǒ yào ____ shuǐ.","I'll take two bottles of water."],"opts":[["Èr píng",""],["Liǎng píng",""]]},"opts":["二瓶","两瓶"],"answer":1,"words":[["水","Shuǐ","water"],["两","Liǎng","two (before a measure word)"],["瓶","Píng","bottle"],["块钱","Kuài qián","yuan (spoken)"]],"episode":"","structure":"Num+MW+N","examples":[2],"pos":["n.","num.","mw.","phr."]},
{"id":"07-03","room":"mart","placeId":"mart","location":"便利店","scene":"便利店","title":"大瓶的还是小瓶的？","topic":"用“还是”给出两个选择","level":"HSK 2","role":["便利店店员","顾客"],"lines":[["我想买瓶水。","Wǒ xiǎng mǎi píng shuǐ.","I'd like a bottle of water.",1],["您要大瓶的还是小瓶的？","Nín yào dà píng de hái shi xiǎo píng de?","Would you like a large bottle or a small one?",0],["小瓶的，我的书包太小了。","Xiǎo píng de, wǒ de shū bāo tài xiǎo le.","A small one. My bag is too small for a large one.",1],["这瓶可以吗？","Zhè píng kě yǐ ma?","Will this one do?",0],["可以，多少钱？","Kě yǐ, duō shao qián?","Yes. How much is it?",1],["两块钱。","Liǎng kuài qián.","Two yuan.",0]],"grammar":["大瓶的还是小瓶的？","用“还是”给出两个选择","把两种规格放在“还是”两边。前面已经说了水，回答时说“小瓶的”就够了。","您要大瓶的还是小瓶的？","Nín yào dà píng de hái shi xiǎo píng de? · Would you like a large bottle or a small one?","小瓶的，我的书包太小了。","Xiǎo píng de, wǒ de shū bāo tài xiǎo le. · A small one. My bag is too small for a large one."],"practice":{"question":["您要大瓶的____小瓶的？","Nín yào dà píng de ____ xiǎo píng de?","Would you like a large bottle or a small one?"],"opts":[["hái shi",""],["huò zhě",""]]},"opts":["还是","或者"],"answer":0,"words":[["瓶","Píng","bottle"],["大","Dà","large"],["小","Xiǎo","small"],["还是","Hái shi","or (in a question)"],["书包","Shū bāo","schoolbag"]],"episode":"","structure":"A+还是+B？","examples":[1],"pos":["mw.","adj.","adj.","conj.","n."]},
{"id":"07-02","room":"mart","placeId":"mart","location":"便利店","scene":"便利店","title":"牛奶放在哪儿？","topic":"处所＋动词＋着＋名词","level":"HSK 2","role":["小雅","便利店店员"],"lines":[["请问，牛奶在哪儿？","Qǐng wèn, niú nǎi zài nǎr?","Excuse me, where's the milk?",0],["在门口的冰箱里。","Zài mén kǒu de bīng xiāng lǐ.","In the fridge by the door.",1],["我看见的都是饮料。","Wǒ kàn jiàn de dōu shì yǐn liào.","All I see are soft drinks.",0],["最下面一排放着几瓶牛奶。","Zuì xià miàn yì pái fàng zhe jǐ píng niú nǎi.","There are a few bottles of milk on the bottom shelf.",1]],"grammar":["牛奶放在哪儿？","处所＋动词＋着＋名词","先告诉对方往哪儿看，再用“放着”说明那里有什么。“着”读轻声 zhe。","最下面一排放着几瓶牛奶。","Zuì xià miàn yì pái fàng zhe jǐ píng niú nǎi. · There are a few bottles of milk on the bottom shelf.","我看见的都是饮料。","Wǒ kàn jiàn de dōu shì yǐn liào. · All I see are soft drinks."],"practice":{"question":["最下面一排____几瓶牛奶。","Zuì xià miàn yì pái ____ jǐ píng niú nǎi.","There are a few bottles of milk on the bottom shelf."],"opts":[["fàng guo",""],["fàng zhe",""]]},"opts":["放过","放着"],"answer":1,"words":[["冰箱","Bīng xiāng","fridge"],["牛奶","Niú nǎi","milk"],["放","Fàng","to put"],["排","Pái","row"],["饮料","Yǐn liào","drink"]],"episode":"","structure":"P+V+着+N","examples":[3],"pos":["n.","n.","v.","mw.","n."]},
{"id":"07-04","room":"mart","placeId":"mart","location":"便利店","scene":"便利店","title":"还有牛奶吗？","topic":"结果补语“走”","level":"HSK 3","role":["小雅","便利店店员"],"lines":[["刚才这儿还有两瓶牛奶，怎么没了？","Gāng cái zhèr hái yǒu liǎng píng niú nǎi, zěn me méi le?","There were two bottles of milk here a moment ago. Where did they go?",0],["那位先生买走了最后两瓶牛奶。","Nà wèi xiān sheng mǎi zǒu le zuì hòu liǎng píng niú nǎi.","That gentleman bought the last two bottles.",1],["那还有酸奶吗？","Nà hái yǒu suān nǎi ma?","Do you have any yogurt left?",0],["还有最后一瓶，在您右边。","Hái yǒu zuì hòu yì píng, zài nín yòu bian.","There's one last bottle, on your right.",1],["那我要这瓶酸奶。","Nà wǒ yào zhè píng suān nǎi.","I'll take this yogurt, then.",0],["好的，我帮您拿。","Hǎo de, wǒ bāng nín ná.","Sure, I'll get it for you.",1]],"grammar":["还有牛奶吗？","结果补语“走”","“买走了”表示买了东西并带走了。最后两瓶都被买走了，所以顾客改买酸奶。","那位先生买走了最后两瓶牛奶。","Nà wèi xiān sheng mǎi zǒu le zuì hòu liǎng píng niú nǎi. · That gentleman bought the last two bottles.","刚才这儿还有两瓶牛奶，怎么没了？","Gāng cái zhèr hái yǒu liǎng píng niú nǎi, zěn me méi le? · There were two bottles of milk here a moment ago. Where did they go?"],"practice":{"question":["那位先生买____了最后两瓶牛奶。","Nà wèi xiān sheng mǎi ____ le zuì hòu liǎng píng niú nǎi.","That gentleman bought the last two bottles."],"opts":[["zǒu",""],["zhe",""]]},"opts":["走","着"],"answer":0,"words":[["牛奶","Niú nǎi","milk"],["买走","Mǎi zǒu","buy and take away"],["刚才","Gāng cái","just now"],["最后","Zuì hòu","last"],["酸奶","Suān nǎi","yogurt"]],"episode":"","structure":"V+走+了","examples":[1],"pos":["n.","v.","time","phr.","n."]},
{"id":"08-01","room":"mall","placeId":"mall","location":"商场","scene":"商场大厅","title":"服装店在哪儿？","topic":"在＋处所＋方位词","level":"HSK 2","role":["女生","商场咨询员"],"lines":[["请问，服装店在哪儿？","Qǐng wèn, fú zhuāng diàn zài nǎr?","Excuse me, where’s the clothing shop?",0],["在二楼，电梯旁边。","Zài èr lóu, diàn tī páng biān.","On the second floor, beside the lift.",1],["拼豆店也在二楼吗？","Pīn dòu diàn yě zài èr lóu ma?","Is the bead studio on the second floor too?",0],["对，就在服装店对面。","Duì, jiù zài fú zhuāng diàn duì miàn.","Yes, right across from the clothing shop.",1]],"grammar":["服装店在哪儿？","在＋处所＋方位词","“对面”放在参照物后面，说明两家店隔着过道相对。","对，就在服装店对面。","Duì, jiù zài fú zhuāng diàn duì miàn. · Yes, right across from the clothing shop.","拼豆店也在二楼吗？","Pīn dòu diàn yě zài èr lóu ma? · Is the bead studio on the second floor too?"],"practice":{"question":["对，就在服装店____。","Duì, jiù zài fú zhuāng diàn ____.","Yes, right across from the clothing shop."],"opts":[["Duì miàn",""],["Lǐ miàn",""]]},"opts":["对面","里面"],"answer":0,"words":[["二楼","Èr lóu","second floor"],["电梯","Diàn tī","elevator"],["旁边","Páng biān","beside"],["对面","Duì miàn","opposite"]],"episode":"","structure":"在+P+对面","examples":[3],"pos":["n.","n.","loc.","loc."]},
{"id":"08-02","room":"clothing","placeId":"mall","location":"商场","scene":"服装店","title":"我想试红色的","topic":"形容词＋的","level":"HSK 2","role":["服装导购","玛丽"],"lines":[["您想试哪条裙子？","Nín xiǎng shì nǎ tiáo qún zi?","Which skirt would you like to try on?",0],["我想试红色的。","Wǒ xiǎng shì hóng sè de.","I'd like to try the red one.",1],["长的还是短的？","Cháng de hái shì duǎn de?","The long one or the short one?",0],["短的。","Duǎn de.","The short one.",1],["试衣间在这边。","Shì yī jiān zài zhè biān.","The fitting rooms are this way.",0],["谢谢。","Xiè xiè.","Thanks.",1]],"grammar":["我想试红色的","形容词＋的","双方都知道在说裙子，就可以用“红色的”指红裙子。","我想试红色的。","Wǒ xiǎng shì hóng sè de. · I'd like to try the red one.","长的还是短的？","Cháng de hái shì duǎn de? · The long one or the short one?"],"practice":{"question":["我想试红色____。","Wǒ xiǎng shì hóng sè ____.","I'd like to try the red one."],"opts":[["de",""],["de",""]]},"opts":["地","的"],"answer":1,"words":[["裙子","Qún zi","dress"],["红色","Hóng sè","red"],["试","Shì","try on"],["试衣间","Shì yī jiān","fitting room"]],"episode":"","structure":"Adj+的","examples":[1],"pos":["n.","n.","v.","n."]},
{"id":"08-03","room":"fitting","placeId":"mall","location":"商场","scene":"试衣间","title":"换条大一点儿的","topic":"有点儿＋形容词","level":"HSK 2","role":["服装导购","玛丽"],"lines":[["这条小号的裙子合适吗？","Zhè tiáo xiǎo hào de qún zi hé shì ma?","Does the size small fit?",0],["腰有点儿紧，能换条大一点儿的吗？","Yāo yǒu diǎnr jǐn, néng huàn tiáo dà yì diǎnr de ma?","It's a little tight at the waist. Could I try a larger size?",1],["中号只有绿色的。","Zhōng hào zhǐ yǒu lǜ sè de.","We only have green in medium.",0],["那我试试绿色的。","Nà wǒ shì shì lǜ sè de.","Then I'll try the green one.",1]],"grammar":["换条大一点儿的","有点儿＋形容词","说不太满意的地方，用“有点儿紧”。提出希望时，换成“大一点儿”。","腰有点儿紧，能换条大一点儿的吗？","Yāo yǒu diǎnr jǐn, néng huàn tiáo dà yì diǎnr de ma? · It's a little tight at the waist. Could I try a larger size?","中号只有绿色的。","Zhōng hào zhǐ yǒu lǜ sè de. · We only have green in medium."],"practice":{"question":["腰____紧，能换条大一点儿的吗？","Yāo ____ jǐn, néng huàn tiáo dà yì diǎnr de ma?","It's a little tight at the waist. Could I try a larger size?"],"opts":[["yǒu diǎnr",""],["yì diǎnr",""]]},"opts":["有点儿","一点儿"],"answer":0,"words":[["小号","Xiǎo hào","small size"],["中号","Zhōng hào","medium size"],["合适","Hé shì","fit well"],["换","Huàn","change"],["紧","Jǐn","tight"]],"episode":"","structure":"有点儿+Adj","examples":[1],"pos":["n.","n.","adj.","v.","adj."]},
{"id":"08-04","room":"beads","placeId":"mall","location":"商场","scene":"拼豆店","title":"拼一只小猫","topic":"多层修饰语＋名词","level":"HSK 2","role":["小雅","拼豆老师"],"lines":[["我想拼一只黄色的小猫。","Wǒ xiǎng pīn yì zhī huáng sè de xiǎo māo.","I’d like to make a yellow kitten.",0],["你想拼哪一只？","Nǐ xiǎng pīn nǎ yì zhī?","Which one would you like to make?",1],["左边那只戴帽子的小猫。","Zuǒ biān nà zhī dài mào zi de xiǎo māo.","The little cat on the left wearing a hat.",0],["好，黄色的豆子在这个盒子里。","Hǎo, huáng sè de dòu zi zài zhè ge hé zi lǐ.","Okay, the yellow beads are in this box.",1]],"grammar":["拼一只小猫","多层修饰语＋名词","先说明位置和特征，最后说要找的东西。","左边那只戴帽子的小猫。","Zuǒ biān nà zhī dài mào zi de xiǎo māo. · The little cat on the left wearing a hat.","好，黄色的豆子在这个盒子里。","Hǎo, huáng sè de dòu zi zài zhè ge hé zi lǐ. · Okay, the yellow beads are in this box."],"practice":{"question":["左边那只____小猫。","Zuǒ biān nà zhī ____ xiǎo māo.","The little cat on the left wearing a hat."],"opts":[["Dài mào zi de",""],["Chuān qún zi de",""]]},"opts":["戴帽子的","穿裙子的"],"answer":0,"words":[["拼","Pīn","put together"],["豆子","Dòu zi","bead"],["黄色","Huáng sè","yellow"],["盒子","Hé zi","box"],["小猫","Xiǎo māo","kitten"]],"episode":"","structure":"P+那+MW+V+的+N","examples":[2],"pos":["v.","n.","n.","n.","n."]},
{"id":"08-05","room":"clothing","placeId":"mall","location":"商场","scene":"服装店","title":"贵得多吗？","topic":"A比B＋形容词＋得多","level":"HSK 3","role":["小雅","玛丽"],"lines":[["裙子和短裤，你更喜欢哪个？","Qún zi hé duǎn kù, nǐ gèng xǐ huan nǎ gè?","Which do you like better, the skirt or the shorts?",0],["裙子好看，可是比短裤贵得多。","Qún zi hǎo kàn, kě shì bǐ duǎn kù guì de duō.","The skirt's pretty, but it costs a lot more than the shorts.",1],["差多少钱？","Chà duō shao qián?","What's the price difference?",0],["短裤一百，裙子三百。","Duǎn kù yì bǎi, qún zi sān bǎi.","The shorts are a hundred yuan and the skirt is three hundred.",1],["那还试裙子吗？","Nà hái shì qún zi ma?","Do you still want to try the skirt on?",0],["不试了，我再看看短裤。","Bú shì le, wǒ zài kàn kàn duǎn kù.","No, I'll take another look at the shorts.",1]],"grammar":["贵得多吗？","A比B＋形容词＋得多","在“贵”后面加“得多”，表示差价大。","裙子好看，可是比短裤贵得多。","Qún zi hǎo kàn, kě shì bǐ duǎn kù guì de duō. · The skirt's pretty, but it costs a lot more than the shorts.","差多少钱？","Chà duō shao qián? · What's the price difference?"],"practice":{"question":["裙子好看，可是比短裤贵____。","Qún zi hǎo kàn, kě shì bǐ duǎn kù guì ____.","The skirt's pretty, but it costs a lot more than the shorts."],"opts":[["Yì diǎnr",""],["De duō",""]]},"opts":["一点儿","得多"],"answer":1,"words":[["裙子","Qún zi","dress"],["短裤","Duǎn kù","shorts"],["差","Chà","differ by"],["贵得多","Guì de duō","much more expensive"]],"episode":"","structure":"A+比+B+Adj+得多","examples":[1],"pos":["n.","n.","v.","adj.phr."]},
{"id":"08-06","room":"fitting","placeId":"mall","location":"商场","scene":"试衣间","title":"能改短一点儿吗？","topic":"A没有B＋形容词","level":"HSK 3","role":["大卫","裁缝"],"lines":[["师傅，能帮我改一下这条裤子吗？","Shī fu, néng bāng wǒ gǎi yí xià zhè tiáo kù zi ma?","Could you alter these trousers for me?",0],["裤腿太长了？","Kù tuǐ tài cháng le?","Are the legs too long?",1],["对，我原来那条没有这条长。","Duì, wǒ yuán lái nà tiáo méi yǒu zhè tiáo cháng.","Yes, my old pair isn't as long as this one.",0],["那我给你改短两厘米，行吗？","Nà wǒ gěi nǐ gǎi duǎn liǎng lí mǐ, xíng ma?","Shall I shorten them by two centimeters?",1],["行，什么时候能拿？","Xíng, shén me shí hou néng ná?","Sure. When can I pick them up?",0],["明天下午。","Míng tiān xià wǔ.","Tomorrow afternoon.",1]],"grammar":["能改短一点儿吗？","A没有B＋形容词","“原来那条没有这条长”表示原来的裤子短一些。","对，我原来那条没有这条长。","Duì, wǒ yuán lái nà tiáo méi yǒu zhè tiáo cháng. · Yes, my old pair isn't as long as this one.","那我给你改短两厘米，行吗？","Nà wǒ gěi nǐ gǎi duǎn liǎng lí mǐ, xíng ma? · Shall I shorten them by two centimeters?"],"practice":{"question":["对，我原来那条____这条长。","Duì, wǒ yuán lái nà tiáo ____ zhè tiáo cháng.","Yes, my old pair isn't as long as this one."],"opts":[["Méi yǒu",""],["Bǐ",""]]},"opts":["没有","比"],"answer":0,"words":[["裤子","Kù zi","trousers"],["裤腿","Kù tuǐ","trouser leg"],["长","Cháng","long"],["短","Duǎn","short"],["厘米","Lí mǐ","centimeter"]],"episode":"","structure":"A+没有+B+Adj","examples":[2],"pos":["n.","n.","adj.","adj.","mw."]},
{"id":"08-08","room":"clothing","placeId":"mall","location":"商场","scene":"服装店","title":"挑件外套带去旅行","topic":"不但……而且……","level":"HSK 3","role":["大卫","服装导购"],"lines":[["我要去北方，这两件外套哪件好？","Wǒ yào qù běi fāng, zhè liǎng jiàn wài tào nǎ jiàn hǎo?","I'm going up north. Which of these two jackets is better?",0],["这件不但暖和，而且很轻。","Zhè jiàn bú dàn nuǎn huo, ér qiě hěn qīng.","This one is both warm and very light.",1],["能放进行李箱吗？","Néng fàng jìn xíng li xiāng ma?","Will it fit in a suitcase?",0],["能，叠起来就这么大。","Néng, dié qǐ lái jiù zhè me dà.","Yes, it's only this big when folded.",1]],"grammar":["挑件外套带去旅行","不但……而且……","“不但”和“而且”连用，接着补充第二个优点。","这件不但暖和，而且很轻。","Zhè jiàn bú dàn nuǎn huo, ér qiě hěn qīng. · This one is both warm and very light.","能放进行李箱吗？","Néng fàng jìn xíng li xiāng ma? · Will it fit in a suitcase?"],"practice":{"question":["这件不但暖和，____很轻。","Zhè jiàn bú dàn nuǎn huo,____ hěn qīng.","This one is both warm and very light."],"opts":[["Dàn shì",""],["Ér qiě",""]]},"opts":["但是","而且"],"answer":1,"words":[["外套","Wài tào","jacket"],["轻","Qīng","light in weight"],["暖和","Nuǎn huo","warm"],["行李箱","Xíng li xiāng","suitcase"]],"episode":"","structure":"不但+Adj+而且+Adj","examples":[1],"pos":["n.","adj.","adj.","n."]},
{"id":"08-07","room":"beads","placeId":"mall","location":"商场","scene":"拼豆店","title":"熊猫的耳朵怎么拼？","topic":"跟……一样＋形容词","level":"HSK 3","role":["玛丽","拼豆老师"],"lines":[["我拼的熊猫怎么像只小猫？","Wǒ pīn de xióng māo zěn me xiàng zhī xiǎo māo?","Why does my panda look like a kitten?",0],["你看，耳朵太尖了。","Nǐ kàn, ěr duo tài jiān le.","Look, the ears are too pointy.",1],["那应该怎么拼？","Nà yīng gāi zěn me pīn?","How should I make them?",0],["用黑色的豆子拼个半圆。","Yòng hēi sè de dòu zi pīn gè bàn yuán.","Use black beads to make a semicircle.",1],["现在像不像熊猫？","Xiàn zài xiàng bu xiàng xióng māo?","Does it look like a panda now?",0],["像了，跟图上一样可爱。","Xiàng le, gēn tú shàng yí yàng kě ài.","Yes, it's just as cute as the picture.",1]],"grammar":["熊猫的耳朵怎么拼？","跟……一样＋形容词","“跟”引出比较对象，“一样”说明这个特点相同。","像了，跟图上一样可爱。","Xiàng le, gēn tú shàng yí yàng kě ài. · Yes, it's just as cute as the picture.","现在像不像熊猫？","Xiàn zài xiàng bu xiàng xióng māo? · Does it look like a panda now?"],"practice":{"question":["像了，跟图上____可爱。","Xiàng le, gēn tú shàng ____ kě ài.","Yes, it's just as cute as the picture."],"opts":[["Yí yàng",""],["Yì qǐ",""]]},"opts":["一样","一起"],"answer":0,"words":[["熊猫","Xióng māo","panda"],["耳朵","Ěr duo","ear"],["黑色","Hēi sè","black"],["圆","Yuán","round"],["半圆","Bàn yuán","semicircle"]],"episode":"","structure":"跟+B+一样+Adj","examples":[5],"pos":["n.","n.","n.","adj.","n."]},
{"id":"08-09","room":"tickets","placeId":"mall","location":"商场","scene":"电影售票处","title":"买两张电影票","level":"HSK 2","topic":"Num + M + N","role":["大卫","售票员"],"lines":[["你好，我想买两张电影票。","Nǐ hǎo， wǒ xiǎng mǎi liǎng zhāng diàn yǐng piào。","Hi, I’d like two movie tickets.",0],["您想看哪一场？","Nín xiǎng kàn nǎ yì chǎng？","Which showing would you like?",1],["下午两点那场。","Xià wǔ liǎng diǎn nà chǎng。","The two o’clock show this afternoon.",0],["中间还有两个座位。","Zhōng jiān hái yǒu liǎng gè zuò wèi。","There are two seats left in the middle.",1],["这两个座位在一起吗？","Zhè liǎng gè zuò wèi zài yì qǐ ma？","Are these two seats together?",0],["在一起，一共六十块。","Zài yì qǐ， yí gòng liù shí kuài。","Yes. That’s 60 yuan in total.",1]],"words":[["张","Zhāng","measure word for tickets"],["电影票","Diàn yǐng piào","movie ticket"],["场","Chǎng","measure word for showings"],["中间","Zhōng jiān","middle"],["座位","Zuò wèi","seat"]],"grammar":["买两张电影票","Num + M + N","","你好，我想买两张电影票。","Nǐ hǎo， wǒ xiǎng mǎi liǎng zhāng diàn yǐng piào。 · Hi, I’d like two movie tickets."],"practice":{"question":["你好，我想买两____电影票。","Nǐ hǎo， wǒ xiǎng mǎi liǎng ____ diàn yǐng piào。","Hi, I’d like two movie tickets."],"opts":[["zhāng",""],["běn",""]]},"opts":["张","本"],"answer":0,"episode":"","structure":"Num + M + N","examples":[0],"pos":["m.","n.","m.","n.","n."]},
{"id":"08-10","room":"popcorn","placeId":"mall","location":"商场","scene":"爆米花柜台","title":"来一桶爆米花","level":"HSK 2","topic":"A + 还是 + B？","role":["小雅","店员"],"lines":[["来一桶爆米花。","Lái yì tǒng bào mǐ huā。","One tub of popcorn, please.",0],["要大桶的还是小桶的？","Yào dà tǒng de hái shì xiǎo tǒng de？","Would you like a large or a small one?",1],["小桶的多少钱？","Xiǎo tǒng de duō shǎo qián？","How much is a small one?",0],["十五块。","Shí wǔ kuài。","Fifteen yuan.",1],["那我要小桶的。","Nà wǒ yào xiǎo tǒng de。","I’ll take a small one, then.",0],["给您。","Gěi nín。","Here you go.",1]],"words":[["桶","Tǒng","tub"],["爆米花","Bào mǐ huā","popcorn"],["还是","Hái shì","or"],["小桶","Xiǎo tǒng","small tub"]],"grammar":["来一桶爆米花","A + 还是 + B？","","要大桶的还是小桶的？","Yào dà tǒng de hái shì xiǎo tǒng de？ · Would you like a large or a small one?"],"practice":{"question":["要大桶的____小桶的？","Yào dà tǒng de ____ xiǎo tǒng de？","Would you like a large or a small one?"],"opts":[["huò zhě",""],["hái shì",""]]},"opts":["或者","还是"],"answer":1,"episode":"","structure":"A + 还是 + B？","examples":[1],"pos":["m.","n.","conj.","n."]},
{"id":"08-11","room":"cinema","placeId":"mall","location":"商场","scene":"电影院 · 影厅","title":"我们坐哪儿？","level":"HSK 2","topic":"要 + V + 了","role":["小雅","大卫"],"lines":[["我们坐哪儿？","Wǒ men zuò nǎr？","Where are we sitting?",0],["第五排，七号和八号。","Dì wǔ pái， qī hào hé bā hào。","Row five, seats seven and eight.",1],["这一排是第四排。","Zhè yì pái shì dì sì pái。","This is row four.",0],["那我们在后面一排。","Nà wǒ men zài hòu miàn yì pái。","Then we’re one row back.",1],["快坐下，电影要开始了。","Kuài zuò xià， diàn yǐng yào kāi shǐ le。","Let’s sit down. The movie’s about to start.",0],["好，我关一下手机。","Hǎo， wǒ guān yí xià shǒu jī。","Okay, I’ll turn off my phone.",1]],"words":[["排","Pái","row"],["号","Hào","number"],["后面","Hòu miàn","behind"],["开始","Kāi shǐ","start"]],"grammar":["我们坐哪儿？","要 + V + 了","","快坐下，电影要开始了。","Kuài zuò xià， diàn yǐng yào kāi shǐ le。 · Let’s sit down. The movie’s about to start."],"practice":{"question":["快坐下，电影____开始了。","Kuài zuò xià， diàn yǐng ____ kāi shǐ le。","Let’s sit down. The movie’s about to start."],"opts":[["yào",""],["shì",""]]},"opts":["要","是"],"answer":0,"episode":"","structure":"要 + V + 了","examples":[4],"pos":["m.","n.","n.","v."]},
{"id":"09-01","room":"school","placeId":"school","location":"学校","scene":"教室","title":"大家好！","topic":"你、您、你们","level":"HSK 1","role":["杨老师","全班同学","茉莉"],"lines":[["大家好！","Dà jiā hǎo!","Hello, everyone!",0],["老师，您好！","Lǎo shī, nín hǎo!","Hello, Ms. Yang!",1],["你们好！","Nǐ men hǎo!","Hi, everyone!",2],["你好！","Nǐ hǎo!","Hi!",1]],"grammar":["大家好！","你、您、你们","对一位老师问好，用“您”表示尊敬。","老师，您好！","Lǎo shī, nín hǎo! · Hello, Ms. Yang!","你们好！","Nǐ men hǎo! · Hi, everyone!"],"practice":{"question":["老师，____好！","Lǎo shī,____ hǎo!","Hello, Ms. Yang!"],"opts":[["Nín",""],["Nǐ men",""]]},"opts":["您","你们"],"answer":0,"words":[["大家","Dà jiā","everyone"],["老师","Lǎo shī","teacher"],["您","Nín","you (polite)"],["你们","Nǐ men","you (plural)"]],"firstDay":1,"episode":"","structure":"大家 / 您 / 你们 / 你 + 好","examples":[0,1,2,3],"pos":["pron.","n.","pron.","pron."]},
{"id":"09-02","room":"school","placeId":"school","location":"学校","scene":"教室","title":"你叫什么名字？","topic":"我叫＋姓名","level":"HSK 1","role":["大卫","小雅","阿泰"],"lines":[["你好，我叫大卫。你叫什么名字？","Nǐ hǎo, wǒ jiào Dàwèi. Nǐ jiào shén me míng zi?","Hi, I’m David. What’s your name?",0],["我叫小雅，是泰国人。你呢？","Wǒ jiào Xiǎoyǎ, shì Tàiguó rén. Nǐ ne?","I’m Xiaoya. I’m Thai. How about you?",1],["我是英国人。","Wǒ shì Yīngguó rén.","I’m British.",0],["你们好！我叫阿泰，我也是泰国人。","Nǐ men hǎo! Wǒ jiào Ātài, wǒ yě shì Tàiguó rén.","Hi! I’m Atai. I’m Thai too.",2]],"grammar":["你叫什么名字？","我叫＋姓名","自我介绍时把名字放在“我叫”后面。","我叫小雅，是泰国人。你呢？","Wǒ jiào Xiǎoyǎ, shì Tàiguó rén. Nǐ ne? · I’m Xiaoya. I’m Thai. How about you?","我是英国人。","Wǒ shì Yīngguó rén. · I’m British."],"practice":{"question":["我____小雅，是泰国人。你呢？","Wǒ ____ Xiǎoyǎ, shì Tàiguó rén. Nǐ ne?","I’m Xiaoya. I’m Thai. How about you?"],"opts":[["Zhǎo",""],["Jiào",""]]},"opts":["找","叫"],"answer":1,"words":[["叫","Jiào","to be called"],["名字","Míng zi","name"],["泰国","Tàiguó","Thailand"],["英国","Yīngguó","the UK"],["也","Yě","also"]],"firstDay":2,"episode":"","structure":"我叫+姓名","examples":[1],"pos":["v.","n.","n.","n.","adv."]},
{"id":"09-03","room":"school","placeId":"school","location":"学校","scene":"教室","title":"这是你的书吗？","topic":"“的”表示所属","level":"HSK 1","role":["玛丽","大卫","小雅"],"lines":[["大卫，这是你的书吗？","Dàwèi, zhè shì nǐ de shū ma?","David, is this your book?",0],["不是我的。","Bú shì wǒ de.","It’s not mine.",1],["小雅，是你的吗？","Xiǎoyǎ, shì nǐ de ma?","Xiaoya, is it yours?",0],["是我的，谢谢！","Shì wǒ de, xiè xiè!","It’s mine. Thank you!",2]],"grammar":["这是你的书吗？","“的”表示所属","“你的书”表示书属于你，后面也可以只说“你的”。","大卫，这是你的书吗？","Dàwèi, zhè shì nǐ de shū ma? · David, is this your book?","不是我的。","Bú shì wǒ de. · It’s not mine."],"practice":{"question":["大卫，这是你____书吗？","Dàwèi, zhè shì nǐ ____ shū ma?","David, is this your book?"],"opts":[["de",""],["de",""]]},"opts":["地","的"],"answer":1,"words":[["书","Shū","book"],["我的","Wǒ de","my / mine"],["你的","Nǐ de","your / yours"],["是","Shì","be"],["不是","Bú shì","not be"]],"firstDay":3,"episode":"","structure":"Pron+的+N","examples":[0],"pos":["n.","phr.","phr.","v.","v.phr."]},
{"id":"09-04","room":"school","placeId":"school","location":"学校","scene":"教室","title":"你会游泳吗？","topic":"会＋动词","level":"HSK 1","role":["大卫","小雅"],"lines":[["今天星期几？","Jīn tiān xīng qī jǐ?","What day is it today?",0],["今天星期三。下午两点有游泳课。","Jīn tiān xīng qī sān. Xià wǔ liǎng diǎn yǒu yóu yǒng kè.","It’s Wednesday. We have swimming at two this afternoon.",1],["你会游泳吗？","Nǐ huì yóu yǒng ma?","Can you swim?",0],["会。你呢？","Huì. Nǐ ne?","Yes. How about you?",1],["我不会游泳。","Wǒ bú huì yóu yǒng.","I can’t swim.",0]],"grammar":["你会游泳吗？","会＋动词","“会”放在动作前，表示掌握了一项技能。","你会游泳吗？","Nǐ huì yóu yǒng ma? · Can you swim?","会。你呢？","Huì. Nǐ ne? · Yes. How about you?"],"practice":{"question":["你____游泳吗？","Nǐ ____ yóu yǒng ma?","Can you swim?"],"opts":[["Zài",""],["Huì",""]]},"opts":["在","会"],"answer":1,"words":[["星期三","Xīng qī sān","Wednesday"],["下午","Xià wǔ","afternoon"],["会","Huì","can (a learned skill)"],["游泳","Yóu yǒng","to swim"]],"firstDay":4,"episode":"","structure":"会+V","examples":[2],"pos":["n.","n.","modal","v."]},
{"id":"09-06","room":"hall","placeId":"school","location":"学校","scene":"走廊","title":"办公室在哪儿？","topic":"在……的旁边","level":"HSK 2","role":["小雅","大卫"],"lines":[["你去哪儿？","Nǐ qù nǎr?","Where are you going?",0],["我去找杨老师。","Wǒ qù zhǎo Yáng lǎo shī.","I’m going to see Ms. Yang.",1],["她的办公室在哪儿？","Tā de bàn gōng shì zài nǎr?","Where is her office?",0],["办公室在教室的旁边。","Bàn gōng shì zài jiào shì de páng biān.","The office is next to the classroom.",1]],"grammar":["办公室在哪儿？","在……的旁边","先说参照物“教室”，再说相对位置“旁边”。","办公室在教室的旁边。","Bàn gōng shì zài jiào shì de páng biān. · The office is next to the classroom.","她的办公室在哪儿？","Tā de bàn gōng shì zài nǎr? · Where is her office?"],"practice":{"question":["办公室在教室的____。","Bàn gōng shì zài jiào shì de ____.","The office is next to the classroom."],"opts":[["Páng biān",""],["Zhōng jiān",""]]},"opts":["旁边","中间"],"answer":0,"words":[["办公室","Bàn gōng shì","office"],["教室","Jiào shì","classroom"],["旁边","Páng biān","beside"],["找","Zhǎo","to look for"]],"schoolKey":"hall","episode":"","structure":"A+在+B+的旁边","examples":[3],"pos":["n.","n.","loc.","v."]},
{"id":"09-16","room":"school","placeId":"school","location":"学校","scene":"教室","title":"我能坐这儿吗？","topic":"可以／能＋动词＋吗","level":"HSK 2","role":["小雅","大卫"],"lines":[["我能坐这儿吗？","Wǒ néng zuò zhèr ma?","Can I sit here?",0],["不好意思，这儿有人。","Bù hǎo yì si, zhèr yǒu rén.","Sorry, someone's sitting here.",1],["那我可以坐你旁边吗？","Nà wǒ kě yǐ zuò nǐ páng biān ma?","Can I sit next to you, then?",0],["可以，坐我左边吧。","Kě yǐ, zuò wǒ zuǒ bian ba.","Sure, sit on my left.",1]],"grammar":["我能坐这儿吗？","可以／能＋动词＋吗","坐下前先问对方是否方便。听到“这儿有人”，再问旁边的位置。","我能坐这儿吗？","Wǒ néng zuò zhèr ma? · Can I sit here?","不好意思，这儿有人。","Bù hǎo yì si, zhèr yǒu rén. · Sorry, someone's sitting here."],"practice":{"question":["我____坐这儿吗？","Wǒ ____ zuò zhèr ma?","Can I sit here?"],"opts":[["hěn",""],["néng",""]]},"opts":["很","能"],"answer":1,"words":[["坐","Zuò","sit"],["这儿","Zhèr","here"],["旁边","Páng biān","beside"],["可以","Kě yǐ","may"]],"episode":"","structure":"能+V+吗？","examples":[0],"pos":["v.","pron.","loc.","modal"]},
{"id":"09-05","room":"school","placeId":"school","location":"学校","scene":"教室","title":"谁来得早？","topic":"A比B＋动词＋得＋形容词","level":"HSK 2","role":["杨老师","小雅","大卫"],"lines":[["小雅，你今天几点来的？","Xiǎoyǎ, nǐ jīn tiān jǐ diǎn lái de?","Xiaoya, what time did you get here today?",0],["我七点半来的。","Wǒ qī diǎn bàn lái de.","I got here at seven thirty.",1],["那大卫呢？","Nà Dàwèi ne?","How about you, David?",0],["我七点四十来的。","Wǒ qī diǎn sì shí lái de.","I got here at seven forty.",2],["我比大卫来得早。杨老师，您呢？","Wǒ bǐ Dàwèi lái de zǎo. Yáng lǎo shī, nín ne?","I got here earlier than David. How about you, Ms. Yang?",1],["我七点来的，比你们都早。","Wǒ qī diǎn lái de, bǐ nǐ men dōu zǎo.","I got here at seven, earlier than both of you.",0]],"grammar":["谁来得早？","A比B＋动词＋得＋形容词","“比”引出比较对象，“来得早”说明到达时间。","我比大卫来得早。杨老师，您呢？","Wǒ bǐ Dàwèi lái de zǎo. Yáng lǎo shī, nín ne? · I got here earlier than David. How about you, Ms. Yang?","我七点来的，比你们都早。","Wǒ qī diǎn lái de, bǐ nǐ men dōu zǎo. · I got here at seven, earlier than both of you."],"practice":{"question":["我比大卫来____早。杨老师，您呢？","Wǒ bǐ Dàwèi lái ____ zǎo. Yáng lǎo shī, nín ne?","I got here earlier than David. How about you, Ms. Yang?"],"opts":[["de",""],["de",""]]},"opts":["地","得"],"answer":1,"words":[["几点","Jǐ diǎn","what time"],["半","Bàn","half"],["早","Zǎo","early"],["来","Lái","come"],["比","Bǐ","compared with"]],"schoolKey":"school","arrivals":[{"time":"07:00","line":5},{"time":"07:30","line":1},{"time":"07:40","line":3}],"episode":"","structure":"A+比+B+V+得+Adj","examples":[4],"pos":["time","num.","adj.","v.","prep."]},
{"id":"09-10","room":"office","placeId":"school","location":"学校","scene":"办公室","title":"这道题我没看懂","topic":"没＋动词＋结果补语","level":"HSK 2","role":["玛丽","杨老师"],"lines":[["杨老师，这道题我没看懂。","Yáng lǎo shī, zhè dào tí wǒ méi kàn dǒng.","Ms. Yang, I didn't understand this question.",0],["你觉得要选哪一句？","Nǐ jué de yào xuǎn nǎ yí jù?","Which sentence would you choose?",1],["我选了第一句，可是答案是第二句。","Wǒ xuǎn le dì yī jù, kě shì dá àn shì dì èr jù.","I chose the first, but the answer is the second.",0],["你再看看，题目问的是哪句不对。","Nǐ zài kàn kàn, tí mù wèn de shì nǎ jù bú duì.","Look again. It asks which sentence is incorrect.",1],["我看错了，少看了一个“不”字。","Wǒ kàn cuò le, shǎo kàn le yí gè “bù” zì.","I misread it. I missed the word “not.”",0],["对，再读一遍试试。","Duì, zài dú yí biàn shì shì.","Right. Try reading it again.",1]],"grammar":["这道题我没看懂","没＋动词＋结果补语","“没看懂”表示看了，但没有理解。","杨老师，这道题我没看懂。","Yáng lǎo shī, zhè dào tí wǒ méi kàn dǒng. · Ms. Yang, I didn't understand this question.","你觉得要选哪一句？","Nǐ jué de yào xuǎn nǎ yí jù? · Which sentence would you choose?"],"practice":{"question":["杨老师，这道题我____看懂。","Yáng lǎo shī, zhè dào tí wǒ ____ kàn dǒng.","Ms. Yang, I didn't understand this question."],"opts":[["Bù",""],["Méi",""]]},"opts":["不","没"],"answer":1,"words":[["题","Tí","question"],["看懂","Kàn dǒng","understand by reading"],["看错","Kàn cuò","misread"],["意思","Yì sī","meaning",["这句话是什么意思？","Zhè jù huà shì shén me yì sī?","What does this sentence mean?"]]],"episode":"","structure":"没+V+懂","examples":[0],"pos":["n.","v.","v.","n."]},
{"id":"09-11","room":"hall","placeId":"school","location":"学校","scene":"走廊","title":"今天在哪儿上课？","topic":"改到＋时间或地点","level":"HSK 3","role":["阿泰","小雅"],"lines":[["今天怎么没人来上课？","Jīn tiān zěn me méi rén lái shàng kè?","Why isn't anyone here for class today?",0],["你没看通知吗？","Nǐ méi kàn tōng zhī ma?","Didn't you see the notice?",1],["没看，怎么了？","Méi kàn, zěn me le?","No. What happened?",0],["今天的课改到二楼的会议室上了。","Jīn tiān de kè gǎi dào èr lóu de huì yì shì shàng le.","Today's class has moved to the meeting room on the second floor.",1],["还是九点上课吗？","Hái shì jiǔ diǎn shàng kè ma?","Does it still start at nine?",0],["时间没改，我们快走吧。","Shí jiān méi gǎi, wǒ men kuài zǒu ba.","The time hasn't changed. Let's hurry.",1]],"grammar":["今天在哪儿上课？","改到＋时间或地点","“改到”后面接新的地点，也可以接新的时间。","今天的课改到二楼的会议室上了。","Jīn tiān de kè gǎi dào èr lóu de huì yì shì shàng le. · Today's class has moved to the meeting room on the second floor.","还是九点上课吗？","Hái shì jiǔ diǎn shàng kè ma? · Does it still start at nine?"],"practice":{"question":["今天的课____二楼的会议室上了。","Jīn tiān de kè ____ èr lóu de huì yì shì shàng le.","Today's class has moved to the meeting room on the second floor."],"opts":[["Gǎi cóng",""],["Gǎi dào",""]]},"opts":["改从","改到"],"answer":1,"words":[["改","Gǎi","change"],["通知","Tōng zhī","notice"],["教室","Jiào shì","classroom",["教室在二楼。","Jiào shì zài èr lóu.","The classroom is on the second floor."]],["会议室","Huì yì shì","meeting room"]],"episode":"","structure":"改到+P","examples":[3],"pos":["v.","n.","n.","n."]},
{"id":"09-12","room":"school","placeId":"school","location":"学校","scene":"教室","title":"我听不清","topic":"动词＋得／不＋清","level":"HSK 3","role":["杨老师","大卫"],"lines":[["后面的同学听得清吗？","Hòu miàn de tóng xué tīng de qīng ma?","Can everyone in the back hear clearly?",0],["杨老师，我听不清。","Yáng lǎo shī, wǒ tīng bu qīng.","Ms. Yang, I can't hear clearly.",1],["我把声音调大一点儿，现在呢？","Wǒ bǎ shēng yīn tiáo dà yì diǎnr, xiàn zài ne?","I’ll turn it up a little. How about now?",0],["现在听得清了。","Xiàn zài tīng de qīng le.","I can hear clearly now.",1]],"grammar":["我听不清","动词＋得／不＋清","“听不清”表示在当前条件下无法听清楚。","杨老师，我听不清。","Yáng lǎo shī, wǒ tīng bu qīng. · Ms. Yang, I can't hear clearly.","我把声音调大一点儿，现在呢？","Wǒ bǎ shēng yīn tiáo dà yì diǎnr, xiàn zài ne? · I’ll turn it up a little. How about now?"],"practice":{"question":["杨老师，我____。","Yáng lǎo shī, wǒ ____.","Ms. Yang, I can't hear clearly."],"opts":[["Tīng bu qīng",""],["Méi tīng qīng",""]]},"opts":["听不清","没听清"],"answer":0,"words":[["声音","Shēng yīn","sound"],["后面","Hòu mian","the back"],["听不清","Tīng bu qīng","can't hear clearly"],["听得清","Tīng de qīng","can hear clearly"]],"episode":"","structure":"V+不+清 / V+得+清","examples":[1,3],"pos":["n.","loc.","v.phr.","v.phr."]},
{"id":"09-07","room":"office","placeId":"school","location":"学校","scene":"办公室","title":"交作业","topic":"把＋物品＋放在＋处所","level":"HSK 3","role":["大卫","杨老师"],"lines":[["杨老师，我来交作业。","Yáng lǎo shī, wǒ lái jiāo zuò yè.","Ms. Yang, I’m here to hand in my homework.",0],["请把作业放在桌子上。","Qǐng bǎ zuò yè fàng zài zhuō zi shàng.","Please put it on the desk.",1],["放在书旁边吗？","Fàng zài shū páng biān ma?","Beside the book?",0],["对，谢谢。","Duì, xiè xiè.","Yes, thanks.",1]],"grammar":["交作业","把＋物品＋放在＋处所","先用“把”引出作业，再说明要放在哪里。","请把作业放在桌子上。","Qǐng bǎ zuò yè fàng zài zhuō zi shàng. · Please put it on the desk.","放在书旁边吗？","Fàng zài shū páng biān ma? · Beside the book?"],"practice":{"question":["请____作业放在桌子上。","Qǐng ____ zuò yè fàng zài zhuō zi shàng.","Please put it on the desk."],"opts":[["Bǎ",""],["Bèi",""]]},"opts":["把","被"],"answer":0,"words":[["交","Jiāo","hand in"],["作业","Zuò yè","homework"],["放","Fàng","to put"],["桌子","Zhuō zi","table"]],"schoolKey":"office","episode":"","structure":"把+N+放在+P","examples":[1],"pos":["v.","n.","v.","n."]},
{"id":"09-08","room":"school","placeId":"school","location":"学校","scene":"教室","title":"谁把我的苹果吃了？","topic":"把＋物品＋动词＋了","level":"HSK 3","role":["小雅","阿泰"],"lines":[["谁把我的苹果吃了？","Shéi bǎ wǒ de píng guǒ chī le?","Who ate my apple?",0],["对不起，我把你的苹果吃了。","Duì bù qǐ, wǒ bǎ nǐ de píng guǒ chī le.","Sorry, I ate your apple.",1],["那你自己的呢？","Nà nǐ zì jǐ de ne?","Where's yours, then?",0],["我的还在书包里。","Wǒ de hái zài shū bāo lǐ.","Mine's still in my schoolbag.",1],["我能吃你的吗？","Wǒ néng chī nǐ de ma?","Can I have yours?",0],["当然可以。","Dāng rán kě yǐ.","Of course.",1]],"grammar":["谁把我的苹果吃了？","把＋物品＋动词＋了","“把”引出受到影响的东西，“吃了”交代发生的事。","对不起，我把你的苹果吃了。","Duì bù qǐ, wǒ bǎ nǐ de píng guǒ chī le. · Sorry, I ate your apple.","那你自己的呢？","Nà nǐ zì jǐ de ne? · Where's yours, then?"],"practice":{"question":["对不起，我____你的苹果吃了。","Duì bù qǐ, wǒ ____ nǐ de píng guǒ chī le.","Sorry, I ate your apple."],"opts":[["Bèi",""],["Bǎ",""]]},"opts":["被","把"],"answer":1,"words":[["苹果","Píng guǒ","apple"],["自己的","Zì jǐ de","one’s own"],["书包","Shū bāo","schoolbag"],["吃","Chī","eat"]],"episode":"","structure":"把+N+V+了","examples":[1],"pos":["n.","phr.","n.","v."]},
{"id":"09-09","room":"school","placeId":"school","location":"学校","scene":"教室","title":"放学后打扫教室","topic":"把＋物品＋动词＋结果补语","level":"HSK 3","role":["大卫","杨老师"],"lines":[["老师，今天要打扫教室吗？","Lǎo shī, jīn tiān yào dǎ sǎo jiào shì ma?","Do we need to clean the classroom today?",0],["要，请把黑板擦干净。","Yào, qǐng bǎ hēi bǎn cā gān jìng.","Yes, please wipe the board clean.",1],["椅子呢？","Yǐ zi ne?","What about the chairs?",0],["请把椅子摆好。","Qǐng bǎ yǐ zi bǎi hǎo.","Please put the chairs in order.",1],["老师，我都收拾好了，可以走了吗？","Lǎo shī, wǒ dōu shōu shí hǎo le, kě yǐ zǒu le ma?","I've tidied everything up. May I go now?",0],["可以，走的时候把门关上。","Kě yǐ, zǒu de shí hou bǎ mén guān shàng.","Yes. Close the door on your way out.",1]],"grammar":["放学后打扫教室","把＋物品＋动词＋结果补语","“擦”是动作，“干净”是希望达到的结果。","要，请把黑板擦干净。","Yào, qǐng bǎ hēi bǎn cā gān jìng. · Yes, please wipe the board clean.","椅子呢？","Yǐ zi ne? · What about the chairs?"],"practice":{"question":["要，请把黑板____。","Yào, qǐng bǎ hēi bǎn ____.","Yes, please wipe the board clean."],"opts":[["Cā gān jìng",""],["Gān jìng cā",""]]},"opts":["擦干净","干净擦"],"answer":0,"words":[["打扫","Dǎ sǎo","clean"],["擦干净","Cā gān jìng","wipe clean"],["摆好","Bǎi hǎo","arrange neatly"],["关上","Guān shàng","close"]],"episode":"","structure":"把+N+V+干净","examples":[1],"pos":["v.","v.","v.","v."]},
{"id":"09-14","room":"hall","placeId":"school","location":"学校","scene":"走廊","title":"第一次上台","topic":"向＋人＋学习","level":"HSK 3","role":["大卫","小雅"],"lines":[["晚会快开始了，你紧张吗？","Wǎn huì kuài kāi shǐ le, nǐ jǐn zhāng ma?","The show is about to start. Are you nervous?",0],["有一点儿，我第一次上台唱歌。","Yǒu yì diǎnr, wǒ dì yī cì shàng tái chàng gē.","A little. It's my first time singing on stage.",1],["玛丽怎么一点儿也不紧张？","Mǎlì zěn me yì diǎnr yě bù jǐn zhāng?","How come Mary isn't nervous at all?",0],["她每次都先唱给朋友听。","Tā měi cì dōu xiān chàng gěi péng you tīng.","She always sings for friends first.",1],["那我得向她学习。","Nà wǒ děi xiàng tā xué xí.","I should learn from her.",0],["你先唱给我听吧。","Nǐ xiān chàng gěi wǒ tīng ba.","Sing it for me first, then.",1]],"grammar":["第一次上台","向＋人＋学习","在“向”和“学习”中间放想要学习的对象。","那我得向她学习。","Nà wǒ děi xiàng tā xué xí. · I should learn from her.","你先唱给我听吧。","Nǐ xiān chàng gěi wǒ tīng ba. · Sing it for me first, then."],"practice":{"question":["那我得____她学习。","Nà wǒ de ____ tā xué xí.","I should learn from her."],"opts":[["Cóng",""],["Xiàng",""]]},"opts":["从","向"],"answer":1,"words":[["上台","Shàng tái","go on stage"],["紧张","Jǐn zhāng","nervous"],["表演","Biǎo yǎn","perform",["今晚你表演什么？","Jīn wǎn nǐ biǎo yǎn shén me?","What are you performing tonight?"]],["学习","Xué xí","learn"]],"episode":"","structure":"向+人+学习","examples":[4],"pos":["v.","adj.","v.","v."]},
{"id":"09-15","room":"school","placeId":"school","location":"学校","scene":"教室","title":"能用网上的照片吗？","topic":"只有……才……","level":"HSK 3","role":["小雅","阿泰"],"lines":[["咱们小组明天介绍熊猫，照片找好了吗？","Zán men xiǎo zǔ míng tiān jiè shào xióng māo, zhào piàn zhǎo hǎo le ma?","Our group is presenting on pandas tomorrow. Have you found photos yet?",0],["我在网上找了几张，可以用吗？","Wǒ zài wǎng shàng zhǎo le jǐ zhāng, kě yǐ yòng ma?","I found some online. Can we use them?",1],["老师说只有自己拍的照片才能用。","Lǎo shī shuō zhǐ yǒu zì jǐ pāi de zhào piàn cái néng yòng.","The teacher said we can only use photos we took ourselves.",0],["那我用上周在动物园拍的那几张。","Nà wǒ yòng shàng zhōu zài dòng wù yuán pāi de nà jǐ zhāng.","Then I'll use the ones I took at the zoo last week.",1]],"grammar":["能用网上的照片吗？","只有……才……","“只有”引出必须满足的条件，“才”引出结果。","老师说只有自己拍的照片才能用。","Lǎo shī shuō zhǐ yǒu zì jǐ pāi de zhào piàn cái néng yòng. · The teacher said we can only use photos we took ourselves.","那我用上周在动物园拍的那几张。","Nà wǒ yòng shàng zhōu zài dòng wù yuán pāi de nà jǐ zhāng. · Then I'll use the ones I took at the zoo last week."],"practice":{"question":["老师说只有自己拍的照片____能用。","Lǎo shī shuō zhǐ yǒu zì jǐ pāi de zhào piàn ____ néng yòng.","The teacher said we can only use photos we took ourselves."],"opts":[["Cái",""],["Jiù",""]]},"opts":["才","就"],"answer":0,"words":[["熊猫","Xióng māo","panda"],["小组","Xiǎo zǔ","group"],["照片","Zhào piàn","photo"],["动物园","Dòng wù yuán","zoo"]],"episode":"","structure":"只有……才……","examples":[2],"pos":["n.","n.","n.","n."]},
{"id":"09-13","room":"office","placeId":"school","location":"学校","scene":"办公室","title":"毕业后有什么打算？","topic":"打算＋动词短语","level":"HSK 3","role":["杨老师","玛丽"],"lines":[["你毕业以后有什么打算？","Nǐ bì yè yǐ hòu yǒu shén me dǎ suàn?","What are your plans after graduation?",0],["我打算去中国留学。","Wǒ dǎ suàn qù Zhōngguó liú xué.","I plan to study in China.",1],["想好学什么专业了吗？","Xiǎng hǎo xué shén me zhuān yè le ma?","Have you decided what to major in?",0],["还没想好，我想先学好中文。","Hái méi xiǎng hǎo, wǒ xiǎng xiān xué hǎo zhōng wén.","Not yet. I want to get my Chinese up to speed first.",1]],"grammar":["毕业后有什么打算？","打算＋动词短语","“打算”后面接以后准备做的事。","我打算去中国留学。","Wǒ dǎ suàn qù Zhōngguó liú xué. · I plan to study in China.","想好学什么专业了吗？","Xiǎng hǎo xué shén me zhuān yè le ma? · Have you decided what to major in?"],"practice":{"question":["我____去中国留学。","Wǒ ____ qù Zhōngguó liú xué.","I plan to study in China."],"opts":[["Dǎ tīng",""],["Dǎ suàn",""]]},"opts":["打听","打算"],"answer":1,"words":[["毕业","Bì yè","graduate"],["打算","Dǎ suàn","plan"],["留学","Liú xué","study abroad"],["专业","Zhuān yè","major"],["想好","Xiǎng hǎo","decide"]],"episode":"","structure":"打算+V","examples":[1],"pos":["v.","v.","v.","n.","v."]},
{"id":"10-04","room":"library","placeId":"library","location":"图书馆","scene":"图书馆","title":"这是谁的书？","topic":"人＋的＋物品","level":"HSK 1","role":["学生","图书管理员"],"lines":[["请问，这是谁的书？","Qǐng wèn, zhè shì shéi de shū?","Excuse me, whose book is this?",0],["是杨老师的。","Shì Yáng lǎo shī de.","It's Ms. Yang's.",1],["那这本是我的吗？","Nà zhè běn shì wǒ de ma?","Is this one mine, then?",0],["对，给你。","Duì, gěi nǐ.","Yes, here you go.",1]],"grammar":["这是谁的书？","人＋的＋物品","问物品属于谁，用“谁的”。已经说过“书”，回答时可以只说“杨老师的”。","请问，这是谁的书？","Qǐng wèn, zhè shì shéi de shū? · Excuse me, whose book is this?","是杨老师的。","Shì Yáng lǎo shī de. · It's Ms. Yang's."],"practice":{"question":["请问，这是____书？","Qǐng wèn, zhè shì ____ shū?","Excuse me, whose book is this?"],"opts":[["shéi de",""],["shéi zài",""]]},"opts":["谁的","谁在"],"answer":0,"words":[["书","Shū","book"],["谁","Shéi","who"],["我的","Wǒ de","mine"],["老师","Lǎo shī","teacher"]],"episode":"","structure":"谁+的+N？","examples":[0],"pos":["n.","pron.","phr.","n."]},
{"id":"10-01","room":"library","placeId":"library","location":"图书馆","scene":"图书馆","title":"借书","topic":"可以借多久","level":"HSK 2","role":["学生","图书管理员"],"lines":[["请问，这本书可以借多久？","Qǐng wèn, zhè běn shū kě yǐ jiè duō jiǔ?","Excuse me, how long can I keep this book?",0],["可以借两个星期。","Kě yǐ jiè liǎng gè xīng qī.","You can borrow it for two weeks.",1],["那我借这本。","Nà wǒ jiè zhè běn.","I'll take this one, then.",0],["请给我看一下借书证。","Qǐng gěi wǒ kàn yí xià jiè shū zhèng.","May I see your library card?",1],["给您。","Gěi nín.","Here you go.",0],["好了，记得两星期后还书。","Hǎo le, jì de liǎng xīng qī hòu huán shū.","All set. Remember to return it in two weeks.",1]],"grammar":["借书","可以借多久","用“多久”询问能借多长时间。","请问，这本书可以借多久？","Qǐng wèn, zhè běn shū kě yǐ jiè duō jiǔ? · Excuse me, how long can I keep this book?","可以借两个星期。","Kě yǐ jiè liǎng gè xīng qī. · You can borrow it for two weeks."],"practice":{"question":["请问，这本书可以借____？","Qǐng wèn, zhè běn shū kě yǐ jiè ____?","Excuse me, how long can I keep this book?"],"opts":[["Duō shao",""],["Duō jiǔ",""]]},"opts":["多少","多久"],"answer":1,"words":[["借","Jiè","borrow"],["多久","Duō jiǔ","how long"],["星期","Xīng qī","week"],["借书证","Jiè shū zhèng","library card"],["还","Huán","return",["这本书明天还。","Zhè běn shū míng tiān hái.","This book is due back tomorrow."]]],"episode":"","structure":"可以+V+多久？","examples":[0],"pos":["v.","pron.","n.","n.","v."]},
{"id":"10-03","room":"library","placeId":"library","location":"图书馆","scene":"图书馆","title":"明天把词典还给我吧","topic":"把＋物品＋还给＋人","level":"HSK 3","role":["小雅","大卫"],"lines":[["我的词典你用完了吗？","Wǒ de cí diǎn nǐ yòng wán le ma?","Are you done with my dictionary?",0],["还有两个词没查，你今天要用吗？","Hái yǒu liǎng gè cí méi chá, nǐ jīn tiān yào yòng ma?","I still have two words to look up. Do you need it today?",1],["今天不用，明天上课前把词典还给我吧。","Jīn tiān bú yòng, míng tiān shàng kè qián bǎ cí diǎn huán gěi wǒ ba.","Not today. Please give it back to me before class tomorrow.",0],["好，我明天带到教室去。","Hǎo, wǒ míng tiān dài dào jiào shì qù.","Sure, I'll bring it to class tomorrow.",1]],"grammar":["明天把词典还给我吧","把＋物品＋还给＋人","“把”后面放要归还的物品，“还给”后面放收东西的人。","今天不用，明天上课前把词典还给我吧。","Jīn tiān bú yòng, míng tiān shàng kè qián bǎ cí diǎn huán gěi wǒ ba. · Not today. Please give it back to me before class tomorrow.","好，我明天带到教室去。","Hǎo, wǒ míng tiān dài dào jiào shì qù. · Sure, I'll bring it to class tomorrow."],"practice":{"question":["今天不用，明天上课前把词典____我吧。","Jīn tiān bú yòng, míng tiān shàng kè qián bǎ cí diǎn ____ wǒ ba.","Not today. Please give it back to me before class tomorrow."],"opts":[["Huán gěi",""],["Jiāo gěi",""]]},"opts":["还给","交给"],"answer":0,"words":[["词典","Cí diǎn","dictionary"],["用完","Yòng wán","finish using"],["还给","Huán gěi","give back to"],["明天","Míng tiān","tomorrow"]],"episode":"","structure":"把+N+还给+人","examples":[2],"pos":["n.","v.","v.","n."]},
{"id":"10-02","room":"library","placeId":"library","location":"图书馆","scene":"图书馆","title":"这本书今天能借吗？","topic":"被＋人＋动词＋结果","level":"HSK 3","role":["大卫","图书管理员"],"lines":[["请问，还有《学做中国菜》吗？","Qǐng wèn, hái yǒu 《xué zuò Zhōngguó cài》 ma?","Excuse me, do you have a copy of Learn to Cook Chinese Food?",0],["最后一本刚被人借走了。","Zuì hòu yì běn gāng bèi rén jiè zǒu le.","Someone just checked out the last copy.",1],["什么时候能还回来？","Shén me shí hou néng huán huí lái?","When is it due back?",0],["下周三，你那天再来看看吧。","Xià zhōu sān, nǐ nà tiān zài lái kàn kàn ba.","Next Wednesday. Try again then.",1]],"grammar":["这本书今天能借吗？","被＋人＋动词＋结果","用“被”从书的角度说明谁借走了它。","最后一本刚被人借走了。","Zuì hòu yì běn gāng bèi rén jiè zǒu le. · Someone just checked out the last copy.","什么时候能还回来？","Shén me shí hou néng huán huí lái? · When is it due back?"],"practice":{"question":["最后一本刚____人借走了。","Zuì hòu yì běn gāng ____ rén jiè zǒu le.","Someone just checked out the last copy."],"opts":[["Bèi",""],["Bǎ",""]]},"opts":["被","把"],"answer":0,"words":[["借走","Jiè zǒu","borrow and take away"],["还","Huán","return",["这本书明天还。","Zhè běn shū míng tiān hái.","This book is due back tomorrow."]],["下周","Xià zhōu","next week"],["图书馆","Tú shū guǎn","library",["图书馆还有这本书吗？","Tú shū guǎn hái yǒu zhè běn shū ma?","Does the library still have this book?"]]],"episode":"","structure":"被+人+V+走+了","examples":[1],"pos":["v.","v.","n.","n."]},
{"id":"11-04","room":"track","placeId":"track","location":"操场","scene":"操场","title":"你也来跑步吗？","topic":"也＋动词","level":"HSK 1","role":["阿泰","玛丽"],"lines":[["你也来跑步吗？","Nǐ yě lái pǎo bù ma?","Are you here to run too?",0],["是的，你每天都来吗？","Shì de, nǐ měi tiān dōu lái ma?","Yes. Do you come every day?",1],["我星期六、星期天来。","Wǒ xīng qī liù, xīng qī tiān lái.","I come on Saturdays and Sundays.",0],["那我们今天一起跑吧。","Nà wǒ men jīn tiān yì qǐ pǎo ba.","Let's run together today, then.",1]],"grammar":["你也来跑步吗？","也＋动词","“也”放在动词前，说明两个人都来跑步。换了人，做的事相同。","你也来跑步吗？","Nǐ yě lái pǎo bù ma? · Are you here to run too?","是的，你每天都来吗？","Shì de, nǐ měi tiān dōu lái ma? · Yes. Do you come every day?"],"practice":{"question":["你____来跑步吗？","Nǐ ____ lái pǎo bù ma?","Are you here to run too?"],"opts":[["hé",""],["yě",""]]},"opts":["和","也"],"answer":1,"words":[["跑步","Pǎo bù","run"],["来","Lái","come"],["也","Yě","also"],["每天","Měi tiān","every day"]],"episode":"","structure":"也+V","examples":[0],"pos":["v.","v.","adv.","n."]},
{"id":"11-02","room":"track","placeId":"track","location":"操场","scene":"操场","title":"你跑了几圈？","topic":"动词＋了＋数量＋圈","level":"HSK 2","role":["阿泰","玛丽"],"lines":[["你刚才跑了几圈？","Nǐ gāng cái pǎo le jǐ quān?","How many laps did you just run?",0],["两圈，你呢？","Liǎng quān, nǐ ne?","Two. How about you?",1],["我一圈还没跑完。","Wǒ yì quān hái méi pǎo wán.","I haven't even finished one.",0],["那我陪你跑完这一圈吧。","Nà wǒ péi nǐ pǎo wán zhè yì quān ba.","Then I'll finish this lap with you.",1]],"grammar":["你跑了几圈？","动词＋了＋数量＋圈","“圈”计算绕场地跑的数量。跑了几圈就答几圈。","你刚才跑了几圈？","Nǐ gāng cái pǎo le jǐ quān? · How many laps did you just run?","两圈，你呢？","Liǎng quān, nǐ ne? · Two. How about you?"],"practice":{"question":["你刚才跑了____？","Nǐ gāng cái pǎo le ____?","How many laps did you just run?"],"opts":[["Jǐ quān",""],["Jǐ cì",""]]},"opts":["几圈","几次"],"answer":0,"words":[["跑","Pǎo","to run"],["圈","Quān","lap"],["陪","Péi","to keep someone company"],["再","Zài","again (next time)",["再跑一圈吧。","Zài pǎo yì quān ba.","Let's run another lap."]]],"episode":"","structure":"V+了+几+圈？","examples":[0],"pos":["v.","mw.","v.","adv."]},
{"id":"11-01","room":"track","placeId":"track","location":"操场","scene":"操场","title":"谁跑得快？","topic":"动词＋得＋比＋人＋形容词＋一点儿","level":"HSK 3","role":["大卫","玛丽"],"lines":[["你和阿泰，谁跑得快？","Nǐ hé Ātài, shéi pǎo de kuài?","Who runs faster, you or Atai?",0],["他比我跑得快。","Tā bǐ wǒ pǎo de kuài.","He runs faster than I do.",1],["他跑得比你快很多吗？","Tā pǎo de bǐ nǐ kuài hěn duō ma?","Does he run much faster than you?",0],["他跑得比我快一点儿。","Tā pǎo de bǐ wǒ kuài yì diǎnr.","He runs a little faster than I do.",1],["那谁跳得高？","Nà shéi tiào de gāo?","Then who jumps higher?",0],["我比他跳得高。","Wǒ bǐ tā tiào de gāo.","I jump higher than he does.",1]],"grammar":["谁跑得快？","动词＋得＋比＋人＋形容词＋一点儿","“跑得”后接比较对象，“一点儿”说明只快了一点。","他跑得比我快一点儿。","Tā pǎo de bǐ wǒ kuài yì diǎnr. · He runs a little faster than I do.","那谁跳得高？","Nà shéi tiào de gāo? · Then who jumps higher?"],"practice":{"question":["他跑____比我快一点儿。","Tā pǎo ____ bǐ wǒ kuài yì diǎnr.","He runs a little faster than I do."],"opts":[["de",""],["de",""]]},"opts":["地","得"],"answer":1,"words":[["跑","Pǎo","to run"],["快","Kuài","fast"],["跳","Tiào","jump"],["高","Gāo","high"],["一点儿","Yì diǎnr","a little"]],"episode":"","structure":"V+得+比+B+Adj+一点儿","examples":[3],"pos":["v.","adj.","v.","adj.","phr."]},
{"id":"11-03","room":"track","placeId":"track","location":"操场","scene":"操场","title":"这个球我接不住","topic":"动词＋得／不＋住","level":"HSK 3","role":["阿泰","体育老师"],"lines":[["老师，您扔得太快了，我接不住。","Lǎo shī, nín rēng de tài kuài le, wǒ jiē bu zhù.","Coach, you're throwing it too fast. I can't catch it.",0],["那我扔慢一点儿，再试一次。","Nà wǒ rēng màn yì diǎnr, zài shì yí cì.","I'll throw it more slowly. Try again.",1],["这次接住了！","Zhè cì jiē zhù le!","I caught it this time!",0],["那我再扔远一点儿，行吗？","Nà wǒ zài rēng yuǎn yì diǎnr, xíng ma?","Shall I throw it a little farther, then?",1],["行，这个距离我接得住。","Xíng, zhè ge jù lí wǒ jiē de zhù.","Sure, I can catch it from here.",0],["好，再来一个。","Hǎo, zài lái yí gè.","Great, one more.",1]],"grammar":["这个球我接不住","动词＋得／不＋住","“接不住”说能力或条件不够，“没接住”说某一次的结果。","老师，您扔得太快了，我接不住。","Lǎo shī, nín rēng de tài kuài le, wǒ jiē bu zhù. · Coach, you're throwing it too fast. I can't catch it.","那我扔慢一点儿，再试一次。","Nà wǒ rēng màn yì diǎnr, zài shì yí cì. · I'll throw it more slowly. Try again."],"practice":{"question":["老师，您扔得太快了，我接____。","Lǎo shī, nín rēng de tài kuài le, wǒ jiē ____.","Coach, you're throwing it too fast. I can't catch it."],"opts":[["Bú zhù",""],["De zhù",""]]},"opts":["不住","得住"],"answer":0,"words":[["接住","Jiē zhù","catch"],["球","Qiú","ball",["这个球我接不住。","Zhè ge qiú wǒ jiē bu zhù.","I can't catch this ball."]],["扔","Rēng","throw"],["慢","Màn","slowly"],["练","Liàn","practice",["我们再练一会儿吧。","Wǒ men zài liàn yí huìr ba.","Let's practice a little longer."]]],"episode":"","structure":"V+不+住","examples":[0],"pos":["v.","n.","v.","adj.","v."]},
{"id":"12-03","room":"pool","placeId":"pool","location":"泳池","scene":"泳池","title":"你可以教我吗？","topic":"可以＋动词＋吗","level":"HSK 1","role":["大卫","玛丽"],"lines":[["玛丽，你会游泳吗？","Mǎ lì, nǐ huì yóu yǒng ma?","Mary, can you swim?",0],["会，你呢？","Huì, nǐ ne?","Yes. How about you?",1],["我不会，你可以教我吗？","Wǒ bú huì, nǐ kě yǐ jiāo wǒ ma?","I can't. Can you teach me?",0],["好，我们去那边吧。","Hǎo, wǒ men qù nà biān ba.","Sure, let's go over there.",1]],"grammar":["你可以教我吗？","可以＋动词＋吗","提出请求时，先说“你可以……吗”。这里大卫想学游泳，所以请玛丽教他。","我不会，你可以教我吗？","Wǒ bú huì, nǐ kě yǐ jiāo wǒ ma? · I can't. Can you teach me?","好，我们去那边吧。","Hǎo, wǒ men qù nà biān ba. · Sure, let's go over there."],"practice":{"question":["我不会，你____教我吗？","Wǒ bú huì, nǐ ____ jiāo wǒ ma?","I can't. Can you teach me?"],"opts":[["kě yǐ",""],["hěn",""]]},"opts":["可以","很"],"answer":0,"words":[["会","Huì","know how to"],["游泳","Yóu yǒng","to swim"],["教","Jiāo","teach"],["可以","Kě yǐ","may"]],"episode":"","structure":"可以+V+吗？","examples":[2],"pos":["modal","v.","v.","modal"]},
{"id":"12-01","room":"pool","placeId":"pool","location":"泳池","scene":"泳池","title":"一分钟能游多少米？","topic":"时间段＋能＋动词＋多少","level":"HSK 2","role":["阿泰","小雅"],"lines":[["你一分钟能游多少米？","Nǐ yì fēn zhōng néng yóu duō shao mǐ?","How far can you swim in a minute?",0],["我能游五十米，你呢？","Wǒ néng yóu wǔ shí mǐ, nǐ ne?","I can swim fifty meters. You?",1],["我不知道，你帮我计时吧。","Wǒ bù zhī dào, nǐ bāng wǒ jì shí ba.","I don't know. Could you time me?",0],["好，准备，开始！","Hǎo, zhǔn bèi, kāi shǐ!","Okay. Ready, go!",1],["我游了多少米？","Wǒ yóu le duō shao mǐ?","How far did I swim?",0],["一分钟游了四十米！","Yì fēn zhōng yóu le sì shí mǐ!","Forty meters in one minute!",1]],"grammar":["一分钟能游多少米？","时间段＋能＋动词＋多少","先给出一分钟这个时间范围，再问能游的距离。","你一分钟能游多少米？","Nǐ yì fēn zhōng néng yóu duō shao mǐ? · How far can you swim in a minute?","我能游五十米，你呢？","Wǒ néng yóu wǔ shí mǐ, nǐ ne? · I can swim fifty meters. You?"],"practice":{"question":["你一分钟能游____米？","Nǐ yì fēn zhōng néng yóu ____ mǐ?","How far can you swim in a minute?"],"opts":[["Duō shao",""],["Duō jiǔ",""]]},"opts":["多少","多久"],"answer":0,"words":[["分钟","Fēn zhōng","minute"],["游","Yóu","swim"],["米","Mǐ","meter",["我能游五十米。","Wǒ néng yóu wǔ shí mǐ.","I can swim fifty meters."]],["计时","Jì shí","time someone"]],"episode":"","structure":"时长+能+V+多少+MW？","examples":[0],"pos":["mw.","v.","mw.","v."]},
{"id":"12-02","room":"pool","placeId":"pool","location":"泳池","scene":"泳池","title":"你学了多久了？","topic":"动词＋了＋时量＋了","level":"HSK 3","role":["玛丽","大卫"],"lines":[["上次你还不会游泳，现在能游多远了？","Shàng cì nǐ hái bú huì yóu yǒng, xiàn zài néng yóu duō yuǎn le?","You couldn't swim last time. How far can you swim now?",0],["我能游二十五米了。","Wǒ néng yóu èr shí wǔ mǐ le.","I can swim twenty-five meters now.",1],["你学了多久了？","Nǐ xué le duō jiǔ le?","How long have you been learning?",0],["我学了两个月了。","Wǒ xué le liǎng gè yuè le.","I've been learning for two months.",1],["现在还在练什么？","Xiàn zài hái zài liàn shén me?","What are you still practicing?",0],["我还在练换气。","Wǒ hái zài liàn huàn qì.","I'm still working on my breathing.",1]],"grammar":["你学了多久了？","动词＋了＋时量＋了","第一个“了”跟在动作后，句末的“了”说明到现在已经这么久。","我学了两个月了。","Wǒ xué le liǎng gè yuè le. · I've been learning for two months.","现在还在练什么？","Xiàn zài hái zài liàn shén me? · What are you still practicing?"],"practice":{"question":["我学了____。","Wǒ xué le ____.","I've been learning for two months."],"opts":[["Liǎng gè yuè le",""],["Liǎng gè xīng qī le",""]]},"opts":["两个月了","两个星期了"],"answer":0,"words":[["学","Xué","learn"],["多久","Duō jiǔ","how long"],["月","Yuè","month"],["换气","Huàn qì","breathe while swimming"],["练习","Liàn xí","practice",["我每天练习游泳。","Wǒ měi tiān liàn xí yóu yǒng.","I practice swimming every day."]]],"episode":"","structure":"V+了+时长+了","examples":[3],"pos":["v.","pron.","mw.","v.","v."]},
{"id":"13-01","room":"apartment","placeId":"apartment","location":"公寓","scene":"公寓客厅","title":"手机在哪儿？","topic":"物品＋在＋地点","level":"HSK 1","role":["男生","女生"],"lines":[["我的手机在哪儿？","Wǒ de shǒu jī zài nǎr?","Where's my phone?",0],["你的手机在沙发上。","Nǐ de shǒu jī zài shā fā shang.","Your phone's on the sofa.",1],["我只看见一本书。","Wǒ zhǐ kàn jiàn yì běn shū.","All I see is a book.",0],["你看看书下面。","Nǐ kàn kan shū xià mian.","Look under the book.",1]],"grammar":["手机在哪儿？","物品＋在＋地点","找东西时问“在哪儿”。回答先说物品，再用“在”说出具体位置。","你的手机在沙发上。","Nǐ de shǒu jī zài shā fā shang. · Your phone's on the sofa.","我只看见一本书。","Wǒ zhǐ kàn jiàn yì běn shū. · All I see is a book."],"practice":{"question":["你的手机____沙发上。","Nǐ de shǒu jī ____ shā fā shang.","Your phone's on the sofa."],"opts":[["cóng",""],["zài",""]]},"opts":["从","在"],"answer":1,"words":[["手机","Shǒu jī","mobile phone"],["沙发","Shā fā","sofa"],["下面","Xià mian","underneath"],["书","Shū","book"]],"episode":"","structure":"N+在+P","examples":[1],"pos":["n.","n.","loc.","n."]},
{"id":"13-06","room":"kitchen","placeId":"apartment","location":"公寓","scene":"厨房","title":"早饭吃几个鸡蛋？","topic":"几＋量词","level":"HSK 1","role":["男生","女生"],"lines":[["鸡蛋在哪儿？","Jī dàn zài nǎr?","Where are the eggs?",0],["在冰箱里。","Zài bīng xiāng lǐ.","In the fridge.",1],["你想吃几个？","Nǐ xiǎng chī jǐ gè?","How many would you like?",0],["我想吃一个。","Wǒ xiǎng chī yí gè.","I’d like one.",1]],"grammar":["早饭吃几个鸡蛋？","几＋量词","“几”后面跟量词，问鸡蛋的数量用“几个”。","你想吃几个？","Nǐ xiǎng chī jǐ gè? · How many would you like?","我想吃一个。","Wǒ xiǎng chī yí gè. · I’d like one."],"practice":{"question":["你想吃____？","Nǐ xiǎng chī ____?","How many would you like?"],"opts":[["Jǐ kǒu",""],["Jǐ gè",""]]},"opts":["几口","几个"],"answer":1,"words":[["鸡蛋","Jī dàn","egg"],["冰箱","Bīng xiāng","fridge"],["几个","Jǐ gè","how many"],["早饭","Zǎo fàn","breakfast",["早饭吃鸡蛋吧。","Zǎo fàn chī jī dàn ba.","Let's have eggs for breakfast."]]],"episode":"","structure":"几+MW？","examples":[2],"pos":["n.","n.","phr.","n."]},
{"id":"13-07","room":"bedroom","placeId":"apartment","location":"公寓","scene":"卧室","title":"明天几点起床？","topic":"几点＋动词","level":"HSK 1","role":["女生","男生"],"lines":[["明天几点起床？","Míng tiān jǐ diǎn qǐ chuáng?","What time are we getting up tomorrow?",0],["六点半吧。","Liù diǎn bàn ba.","How about six thirty?",1],["几点出门？","Jǐ diǎn chū mén?","What time do we leave?",0],["七点。","Qī diǎn.","Seven.",1]],"grammar":["明天几点起床？","几点＋动词","把“几点”放在动作前，问做这件事的时间。","明天几点起床？","Míng tiān jǐ diǎn qǐ chuáng? · What time are we getting up tomorrow?","六点半吧。","Liù diǎn bàn ba. · How about six thirty?"],"practice":{"question":["明天____起床？","Míng tiān ____ qǐ chuáng?","What time are we getting up tomorrow?"],"opts":[["Jǐ diǎn",""],["Duō jiǔ",""]]},"opts":["几点","多久"],"answer":0,"words":[["明天","Míng tiān","tomorrow"],["起床","Qǐ chuáng","get up"],["六点半","Liù diǎn bàn","six thirty"],["出门","Chū mén","leave home"]],"episode":"","structure":"几点+V？","examples":[0],"pos":["n.","v.","time","v."]},
{"id":"13-02","room":"apartment","placeId":"apartment","location":"公寓","scene":"公寓客厅","title":"肚子不舒服","topic":"身体部位＋疼","level":"HSK 2","role":["女生","男生"],"lines":[["你怎么了？","Nǐ zěn me le?","What’s wrong?",0],["我肚子疼。","Wǒ dù zi téng.","My stomach hurts.",1],["要去医院吗？","Yào qù yī yuàn ma?","Do you need to go to the hospital?",0],["要，我现在就去。","Yào, wǒ xiàn zài jiù qù.","Yes, I'll go now.",1]],"grammar":["肚子不舒服","身体部位＋疼","说哪里疼，可以直接用身体部位加“疼”。","我肚子疼。","Wǒ dù zi téng. · My stomach hurts.","要去医院吗？","Yào qù yī yuàn ma? · Do you need to go to the hospital?"],"practice":{"question":["我肚子____。","Wǒ dù zi ____.","My stomach hurts."],"opts":[["È",""],["Téng",""]]},"opts":["饿","疼"],"answer":1,"words":[["肚子","Dù zi","stomach"],["疼","Téng","to hurt"],["不舒服","Bù shū fú","to feel unwell",["我今天有点儿不舒服。","Wǒ jīn tiān yǒu diǎnr bù shū fú.","I'm feeling a little unwell today."]],["医院","Yī yuàn","hospital"]],"episode":"","structure":"身体部位+疼","examples":[1],"pos":["n.","adj.","adj.","n."]},
{"id":"13-03","room":"apartment","placeId":"apartment","location":"公寓","scene":"公寓客厅","title":"车到楼下了吗？","topic":"已经……了","level":"HSK 2","role":["女生","男生"],"lines":[["我开车送你去医院吧。","Wǒ kāi chē sòng nǐ qù yī yuàn ba.","Let me drive you to the hospital.",0],["谢谢，我已经打车了。","Xiè xiè, wǒ yǐ jīng dǎ chē le.","Thanks, I’ve already called a taxi.",1],["车到楼下了吗？","Chē dào lóu xià le ma?","Is it downstairs yet?",0],["到了，我这就下去。","Dào le, wǒ zhè jiù xià qù.","Yes. I’m heading down now.",1],["路上小心！","Lù shang xiǎo xīn!","Take care on the way!",0]],"grammar":["车到楼下了吗？","已经……了","“已经……了”说明这件事在说话前就完成了。","谢谢，我已经打车了。","Xiè xiè, wǒ yǐ jīng dǎ chē le. · Thanks, I’ve already called a taxi.","车到楼下了吗？","Chē dào lóu xià le ma? · Is it downstairs yet?"],"practice":{"question":["谢谢，我____打车了。","Xiè xiè, wǒ ____ dǎ chē le.","Thanks, I’ve already called a taxi."],"opts":[["Yǐ jīng",""],["Zhèng zài",""]]},"opts":["已经","正在"],"answer":0,"words":[["已经","Yǐ jīng","already"],["打车","Dǎ chē","to get a taxi"],["楼下","Lóu xià","downstairs"],["下去","Xià qù","go down"]],"episode":"","structure":"已经+V+了","examples":[1],"pos":["adv.","v.","loc.","v."]},
{"id":"13-05","room":"apartment","placeId":"apartment","location":"公寓","scene":"公寓客厅","title":"周末去爬山吧","topic":"用“吧”提出建议","level":"HSK 2","role":["女生","男生"],"lines":[["周末去爬山吧。","Zhōu mò qù pá shān ba.","Let's go hiking this weekend.",0],["好，怎么去？","Hǎo, zěn me qù?","Sure, how do we get there?",1],["坐地铁去。","Zuò dì tiě qù.","By metro.",0],["那我们八点出发吧。","Nà wǒ men bā diǎn chū fā ba.","Let's leave at eight, then.",1]],"grammar":["周末去爬山吧","用“吧”提出建议","用“吧”邀请对方一起做一件事。","周末去爬山吧。","Zhōu mò qù pá shān ba. · Let's go hiking this weekend.","好，怎么去？","Hǎo, zěn me qù? · Sure, how do we get there?"],"practice":{"question":["周末去爬山____。","Zhōu mò qù pá shān ____.","Let's go hiking this weekend."],"opts":[["Ma",""],["Ba",""]]},"opts":["吗","吧"],"answer":1,"words":[["周末","Zhōu mò","weekend"],["爬山","Pá shān","to hike up a mountain"],["地铁","Dì tiě","metro"],["出发","Chū fā","set off"]],"episode":"","structure":"V+吧","examples":[0],"pos":["n.","v.","n.","v."]},
{"id":"13-04","room":"apartment","placeId":"apartment","location":"公寓","scene":"公寓客厅","title":"比昨天好多了","topic":"比……＋形容词＋多了","level":"HSK 3","role":["女生","男生"],"lines":[["今天肚子还疼吗？","Jīn tiān dù zi hái téng ma?","Does your stomach still hurt today?",0],["比昨天好多了。","Bǐ zuó tiān hǎo duō le.","Much better than yesterday.",1],["晚上想吃点儿什么？","Wǎn shàng xiǎng chī diǎnr shén me?","What would you like for dinner?",0],["喝点儿粥吧，家里有米吗？","Hē diǎnr zhōu ba, jiā lǐ yǒu mǐ ma?","How about some rice porridge? Do we have rice?",1],["有，我去煮。","Yǒu, wǒ qù zhǔ.","Yes, I'll cook some.",0],["谢谢。","Xiè xiè.","Thanks.",1]],"grammar":["比昨天好多了","比……＋形容词＋多了","“比昨天好多了”表示身体有了明显好转。","比昨天好多了。","Bǐ zuó tiān hǎo duō le. · Much better than yesterday.","晚上想吃点儿什么？","Wǎn shàng xiǎng chī diǎnr shén me? · What would you like for dinner?"],"practice":{"question":["比昨天好____。","Bǐ zuó tiān hǎo ____.","Much better than yesterday."],"opts":[["Duō le",""],["Yì diǎnr",""]]},"opts":["多了","一点儿"],"answer":0,"words":[["昨天","Zuó tiān","yesterday"],["好多了","Hǎo duō le","much better"],["粥","Zhōu","rice porridge"],["煮","Zhǔ","cook by boiling"]],"episode":"","structure":"比+B+Adj+多了","examples":[1],"pos":["n.","adj.phr.","n.","v."]},
{"id":"13-08","room":"apartment","placeId":"apartment","location":"公寓","scene":"公寓客厅","title":"这套房子离学校近吗？","topic":"形容词＋是＋形容词，但是……","level":"HSK 3","role":["女生","男生"],"lines":[["这套房子离学校近吗？","Zhè tào fáng zi lí xué xiào jìn ma?","Is this apartment close to school?",0],["近是近，但是在一楼。","Jìn shì jìn, dàn shì zài yī lóu.","It is close, but it's on the ground floor.",1],["一楼不是有个小花园吗？","Yī lóu bú shì yǒu gè xiǎo huā yuán ma?","Doesn't the ground floor have a little garden?",0],["有，我就是担心晚上太吵。","Yǒu, wǒ jiù shì dān xīn wǎn shàng tài chǎo.","It does. I'm just worried it'll be noisy at night.",1],["那我们晚上去看看吧。","Nà wǒ men wǎn shàng qù kàn kàn ba.","Let's go and see it this evening.",0],["好，听听外面吵不吵。","Hǎo, tīng tīng wài miàn chǎo bu chǎo.","Good idea. We can listen for noise outside.",1]],"grammar":["这套房子离学校近吗？","形容词＋是＋形容词，但是……","先承认房子近，再用“但是”说出自己的顾虑。","近是近，但是在一楼。","Jìn shì jìn, dàn shì zài yī lóu. · It is close, but it's on the ground floor.","一楼不是有个小花园吗？","Yī lóu bú shì yǒu gè xiǎo huā yuán ma? · Doesn't the ground floor have a little garden?"],"practice":{"question":["近是近，____在一楼。","Jìn shì jìn,____ zài yī lóu.","It is close, but it's on the ground floor."],"opts":[["Dàn shì",""],["Suǒ yǐ",""]]},"opts":["但是","所以"],"answer":0,"words":[["套","Tào","measure word for homes"],["房子","Fáng zi","home"],["花园","Huā yuán","garden"],["一楼","Yī lóu","first floor (ground level)"],["吵","Chǎo","noisy"]],"episode":"","structure":"Adj+是+Adj，但是……","examples":[1],"pos":["mw.","n.","n.","n.","adj."]},
{"id":"13-12","room":"bedroom","placeId":"apartment","location":"公寓","scene":"卧室","title":"灯怎么还开着？","topic":"动词＋着表示状态持续","level":"HSK 3","role":["姐姐","妹妹"],"lines":[["这么晚了，灯怎么还开着？","Zhè me wǎn le, dēng zěn me hái kāi zhe?","It's so late. Why is the light still on?",0],["我在等你回来。","Wǒ zài děng nǐ huí lái.","I was waiting for you to come home.",1],["你先睡吧，我来关灯。","Nǐ xiān shuì ba, wǒ lái guān dēng.","Go to sleep. I'll turn off the light.",0],["小灯留着吧，我怕黑。","Xiǎo dēng liú zhe ba, wǒ pà hēi.","Leave the little light on. I'm afraid of the dark.",1]],"grammar":["灯怎么还开着？","动词＋着表示状态持续","“开着”说的是灯现在还亮着的状态。","这么晚了，灯怎么还开着？","Zhè me wǎn le, dēng zěn me hái kāi zhe? · It's so late. Why is the light still on?","我在等你回来。","Wǒ zài děng nǐ huí lái. · I was waiting for you to come home."],"practice":{"question":["这么晚了，灯怎么还开____？","Zhè me wǎn le, dēng zěn me hái kāi ____?","It's so late. Why is the light still on?"],"opts":[["Le",""],["Zhe",""]]},"opts":["了","着"],"answer":1,"words":[["灯","Dēng","light"],["开着","Kāi zhe","switched on"],["关","Guān","turn off"],["怕黑","Pà hēi","be afraid of the dark"]],"episode":"","structure":"V+着","examples":[0],"pos":["n.","v.phr.","v.","v.phr."]},
{"id":"13-09","room":"apartment","placeId":"apartment","location":"公寓","scene":"公寓客厅","title":"客人快到了","topic":"把＋物品＋拿过来","level":"HSK 3","role":["女生","男生"],"lines":[["邻居快到了，能帮我一下吗？","Lín jū kuài dào le, néng bāng wǒ yí xià ma?","The neighbors will be here soon. Can you give me a hand?",0],["要拿什么？","Yào ná shén me?","What do you need?",1],["请把厨房里的杯子拿过来。","Qǐng bǎ chú fáng lǐ de bēi zi ná guò lái.","Please bring the cups over from the kitchen.",0],["拿几个？","Ná jǐ gè?","How many?",1],["四个就够了。","Sì gè jiù gòu le.","Four will do.",0],["好，我这就去拿。","Hǎo, wǒ zhè jiù qù ná.","Okay, I'll get them now.",1]],"grammar":["客人快到了","把＋物品＋拿过来","从厨房拿到说话人这边，用“过来”。","请把厨房里的杯子拿过来。","Qǐng bǎ chú fáng lǐ de bēi zi ná guò lái. · Please bring the cups over from the kitchen.","拿几个？","Ná jǐ gè? · How many?"],"practice":{"question":["请把厨房里的杯子____。","Qǐng bǎ chú fáng lǐ de bēi zi ____.","Please bring the cups over from the kitchen."],"opts":[["Ná guò qù",""],["Ná guò lái",""]]},"opts":["拿过去","拿过来"],"answer":1,"words":[["客人","Kè rén","guest",["客人快到了。","Kè rén kuài dào le.","The guests will be here soon."]],["邻居","Lín jū","neighbor"],["拿过来","Ná guò lái","bring over"],["杯子","Bēi zi","cup"]],"episode":"","structure":"把+N+拿过来","examples":[2],"pos":["n.","n.","v.","n."]},
{"id":"13-10","room":"kitchen","placeId":"apartment","location":"公寓","scene":"厨房","title":"今年的饺子谁包？","topic":"结果补语“会”","level":"HSK 3","role":["妈妈","大卫"],"lines":[["今年过年想吃什么？","Jīn nián guò nián xiǎng chī shén me?","What would you like to eat for Chinese New Year?",0],["妈妈，今年的饺子我来包吧。","Mā ma, jīn nián de jiǎo zi wǒ lái bāo ba.","Mom, let me make this year's dumplings.",1],["你什么时候学会包饺子的？","Nǐ shén me shí hou xué huì bāo jiǎo zi de?","When did you learn to make dumplings?",0],["上周跟同学学的。","Shàng zhōu gēn tóng xué xué de.","I learned from a classmate last week.",1]],"grammar":["今年的饺子谁包？","结果补语“会”","“学”是过程，“会”说明现在已经掌握了。","你什么时候学会包饺子的？","Nǐ shén me shí hou xué huì bāo jiǎo zi de? · When did you learn to make dumplings?","上周跟同学学的。","Shàng zhōu gēn tóng xué xué de. · I learned from a classmate last week."],"practice":{"question":["你什么时候____包饺子的？","Nǐ shén me shí hou ____ bāo jiǎo zi de?","When did you learn to make dumplings?"],"opts":[["Huì xué",""],["Xué huì",""]]},"opts":["会学","学会"],"answer":1,"words":[["过年","Guò nián","celebrate Chinese New Year"],["包饺子","Bāo jiǎo zi","make dumplings"],["学会","Xué huì","learn how to"],["上周","Shàng zhōu","last week"]],"episode":"","structure":"V+会","examples":[2],"pos":["v.","v.phr.","v.","n."]},
{"id":"13-11","room":"kitchen","placeId":"apartment","location":"公寓","scene":"厨房","title":"饺子包得真快","topic":"一边……一边……","level":"HSK 3","role":["大卫","妈妈"],"lines":[["这么多饺子，什么时候才能包完？","Zhè me duō jiǎo zi, shén me shí hou cái néng bāo wán?","When will we finish making all these dumplings?",0],["我们一边看春晚，一边包吧。","Wǒ men yì biān kàn chūn wǎn, yì biān bāo ba.","Let's make them while we watch the Spring Festival Gala.",1],["节目才演了两个，盘子就满了。","Jié mù cái yǎn le liǎng gè, pán zi jiù mǎn le.","Only two acts in and the plate is already full.",0],["你看，咱们包得多快！","Nǐ kàn, zán men bāo de duō kuài!","Look how fast we're going!",1]],"grammar":["饺子包得真快","一边……一边……","两件事同时进行，两个动作前都可以加“一边”。","我们一边看春晚，一边包吧。","Wǒ men yì biān kàn chūn wǎn, yì biān bāo ba. · Let's make them while we watch the Spring Festival Gala.","节目才演了两个，盘子就满了。","Jié mù cái yǎn le liǎng gè, pán zi jiù mǎn le. · Only two acts in and the plate is already full."],"practice":{"question":["我们一边看春晚，____吧。","Wǒ men yì biān kàn chūn wǎn,____ ba.","Let's make them while we watch the Spring Festival Gala."],"opts":[["Yì biān bāo",""],["Zài bāo",""]]},"opts":["一边包","再包"],"answer":0,"words":[["盘子","Pán zi","plate"],["包饺子","Bāo jiǎo zi","make dumplings",["我们一起包饺子吧。","Wǒ men yì qǐ bāo jiǎo zi ba.","Let's make dumplings together."]],["春晚","Chūn wǎn","Spring Festival Gala"],["节目","Jié mù","show or act"]],"episode":"","structure":"一边+V₁+一边+V₂","examples":[1],"pos":["n.","v.phr.","n.","n."]},
{"id":"13-13","room":"apartment","placeId":"apartment","location":"公寓","scene":"公寓客厅","title":"怎么认出我的？","topic":"动词＋出来表示辨认","level":"HSK 3","role":["小雅","玛丽"],"lines":[["这是我小时候的照片，你能认出我吗？","Zhè shì wǒ xiǎo shí hou de zhào piàn, nǐ néng rèn chū wǒ ma?","Here's a photo of me as a child. Can you spot me?",0],["能，左边笑得最开心的就是你。","Néng, zuǒ biān xiào de zuì kāi xīn de jiù shì nǐ.","Yes, you're the one on the left with the biggest smile.",1],["你怎么认出来的？","Nǐ zěn me rèn chū lái de?","How did you recognize me?",0],["你一笑，眼睛就跟现在一样。","Nǐ yí xiào, yǎn jīng jiù gēn xiàn zài yí yàng.","Your eyes look just the same when you smile.",1]],"grammar":["怎么认出我的？","动词＋出来表示辨认","“认出来”表示根据某个特点知道这个人是谁。","你怎么认出来的？","Nǐ zěn me rèn chū lái de? · How did you recognize me?","你一笑，眼睛就跟现在一样。","Nǐ yí xiào, yǎn jīng jiù gēn xiàn zài yí yàng. · Your eyes look just the same when you smile."],"practice":{"question":["你怎么认____的？","Nǐ zěn me rèn ____ de?","How did you recognize me?"],"opts":[["Jìn qù",""],["Chū lái",""]]},"opts":["进去","出来"],"answer":1,"words":[["照片","Zhào piàn","photo"],["认","Rèn","recognize"],["小时候","Xiǎo shí hou","childhood"],["笑","Xiào","smile"]],"episode":"","structure":"V+出来","examples":[2],"pos":["n.","v.","n.","v."]},
{"id":"14-07","room":"register","placeId":"hospital","location":"医院","scene":"挂号处","title":"你哪儿不舒服？","topic":"哪儿＋不舒服","level":"HSK 1","role":["男生","护士"],"lines":[["您哪儿不舒服？","Nín nǎr bù shū fu?","Where does it hurt?",1],["我头疼。","Wǒ tóu téng.","I have a headache.",0],["昨天也疼吗？","Zuó tiān yě téng ma?","Did it hurt yesterday too?",1],["昨天不疼，今天很疼。","Zuó tiān bù téng, jīn tiān hěn téng.","No, it didn’t hurt yesterday. It really hurts today.",0]],"grammar":["你哪儿不舒服？","哪儿＋不舒服","“哪儿”用来问身体的哪个部位。回答可以直接说“我头疼”。","您哪儿不舒服？","Nín nǎr bù shū fu? · Where does it hurt?","我头疼。","Wǒ tóu téng. · I have a headache."],"practice":{"question":["您____不舒服？","Nín ____ bù shū fu?","Where does it hurt?"],"opts":[["nǎr",""],["jǐ ge",""]]},"opts":["哪儿","几个"],"answer":0,"words":[["哪儿","Nǎr","where"],["不舒服","Bù shū fu","not feel well"],["头疼","Tóu téng","have a headache"],["今天","Jīn tiān","today"]],"episode":"","structure":"哪儿+不舒服？","examples":[0],"pos":["pron.","adj.","adj.","n."]},
{"id":"14-01","room":"register","placeId":"hospital","location":"医院","scene":"挂号处","title":"第一次挂号","topic":"第＋数词＋次","level":"HSK 2","role":["男生","护士"],"lines":[["你好，我想挂号。","Nǐ hǎo, wǒ xiǎng guà hào.","Hello, I’d like to register.",0],["您是第一次来吗？","Nín shì dì yī cì lái ma?","Is this your first time here?",1],["对，我第一次来。","Duì, wǒ dì yī cì lái.","Yes, this is my first visit.",0],["请先填这张表。","Qǐng xiān tián zhè zhāng biǎo.","Please fill in this form first.",1]],"grammar":["第一次挂号","第＋数词＋次","要说来这里的顺序，在数字前面加“第”。","您是第一次来吗？","Nín shì dì yī cì lái ma? · Is this your first time here?","对，我第一次来。","Duì, wǒ dì yī cì lái. · Yes, this is my first visit."],"practice":{"question":["您是____一次来吗？","Nín shì ____ yí cì lái ma?","Is this your first time here?"],"opts":[["Yí gòng",""],["Dì",""]]},"opts":["一共","第"],"answer":1,"words":[["挂号","Guà hào","register"],["第一次","Dì yī cì","first time"],["填表","Tián biǎo","fill in a form",["请先填表。","Qǐng xiān tián biǎo.","Please fill in the form first."]]],"episode":"","structure":"第+Num+次","examples":[1],"pos":["v.","phr.","v.phr."]},
{"id":"14-02","room":"ward","placeId":"hospital","location":"医院","scene":"病房","title":"先休息休息","topic":"双音节动词重叠","level":"HSK 2","role":["医生","男生"],"lines":[["你哪儿不舒服？","Nǐ nǎr bù shū fú?","What’s bothering you?",0],["我肚子疼。","Wǒ dù zi téng.","My stomach hurts.",1],["你先躺下休息休息。","Nǐ xiān tǎng xià xiū xi xiū xi.","Lie down and rest for a little while.",0],["好的，谢谢大夫。","Hǎo de, xiè xiè dài fu.","Okay. Thank you, doctor.",1]],"grammar":["先休息休息","双音节动词重叠","“休息”整个词重复一次，语气更轻松。","你先躺下休息休息。","Nǐ xiān tǎng xià xiū xi xiū xi. · Lie down and rest for a little while.","好的，谢谢大夫。","Hǎo de, xiè xiè dài fu. · Okay. Thank you, doctor."],"practice":{"question":["你先躺下____。","Nǐ xiān tǎng xià ____.","Lie down and rest for a little while."],"opts":[["Xiū xi le",""],["Xiū xi xiū xi",""]]},"opts":["休息了","休息休息"],"answer":1,"words":[["肚子","Dù zi","stomach"],["疼","Téng","to hurt"],["躺下","Tǎng xià","lie down"],["休息","Xiū xi","to rest"]],"episode":"","structure":"AB → ABAB","examples":[2],"pos":["n.","adj.","v.","v."]},
{"id":"14-03","room":"ward","placeId":"hospital","location":"医院","scene":"病房","title":"刚吃了药","topic":"动词＋了＋宾语","level":"HSK 2","role":["女生","男生"],"lines":[["现在好点儿了吗？","Xiàn zài hǎo diǎnr le ma?","Are you feeling any better?",0],["刚吃了药，还有点儿疼。","Gāng chī le yào, hái yǒu diǎnr téng.","I just took my medicine. It still hurts a bit.",1],["要我帮你叫护士吗？","Yào wǒ bāng nǐ jiào hù shì ma?","Shall I call the nurse for you?",0],["好，谢谢你。","Hǎo, xiè xiè nǐ.","Yes, thank you.",1]],"grammar":["刚吃了药","动词＋了＋宾语","“了”跟在“吃”后面，说明吃药这个动作已经完成。","刚吃了药，还有点儿疼。","Gāng chī le yào, hái yǒu diǎnr téng. · I just took my medicine. It still hurts a bit.","要我帮你叫护士吗？","Yào wǒ bāng nǐ jiào hù shì ma? · Shall I call the nurse for you?"],"practice":{"question":["刚____药，还有点儿疼。","Gāng ____ yào, hái yǒu diǎnr téng.","I just took my medicine. It still hurts a bit."],"opts":[["Chī le",""],["Le chī",""]]},"opts":["吃了","了吃"],"answer":0,"words":[["吃药","Chī yào","take medicine",["你吃药了吗？","Nǐ chī yào le ma?","Have you taken your medicine?"]],["刚","Gāng","just"],["休息","Xiū xi","to rest",["你先休息一会儿。","Nǐ xiān xiū xi yí huìr.","Rest for a little while."]]],"episode":"","structure":"V+了+N","examples":[1],"pos":["v.phr.","adv.","v."]},
{"id":"14-04","room":"pharmacy","placeId":"hospital","location":"医院","scene":"药房","title":"到药房取药","topic":"来＋动词表示目的","level":"HSK 2","role":["男生","药师"],"lines":[["您好，我来取药。","Nín hǎo, wǒ lái qǔ yào.","Hello, I’m here to pick up my medicine.",0],["请给我看一下您的号码。","Qǐng gěi wǒ kàn yí xià nín de hào mǎ.","Please show me your number.",1],["我是十五号。","Wǒ shì shí wǔ hào.","I’m number fifteen.",0],["这是您的药，请拿好。","Zhè shì nín de yào, qǐng ná hǎo.","Here’s your medicine. Please take it.",1]],"grammar":["到药房取药","来＋动词表示目的","“来”后面接要做的事，说明到这里的目的。","您好，我来取药。","Nín hǎo, wǒ lái qǔ yào. · Hello, I’m here to pick up my medicine.","请给我看一下您的号码。","Qǐng gěi wǒ kàn yí xià nín de hào mǎ. · Please show me your number."],"practice":{"question":["您好，我____取药。","Nín hǎo, wǒ ____ qǔ yào.","Hello, I’m here to pick up my medicine."],"opts":[["Lái",""],["Huí lái",""]]},"opts":["来","回来"],"answer":0,"words":[["药房","Yào fáng","pharmacy",["我去药房取药。","Wǒ qù yào fáng qǔ yào.","I'm going to pick up my medicine at the pharmacy."]],["取药","Qǔ yào","pick up medicine"],["号码","Hào mǎ","number"],["十五号","Shí wǔ hào","number fifteen"]],"episode":"","structure":"来+V","examples":[0],"pos":["n.","v.phr.","n.","phr."]},
{"id":"14-05","room":"ward","placeId":"hospital","location":"医院","scene":"病房","title":"你住了几天院？","topic":"离合词的时量表达","level":"HSK 3","role":["女生","男生"],"lines":[["听说你今天出院？","Tīng shuō nǐ jīn tiān chū yuàn?","I heard you're going home from the hospital today.",0],["对，上午刚做完最后一项检查。","Duì, shàng wǔ gāng zuò wán zuì hòu yí xiàng jiǎn chá.","Yes, I just had my last test this morning.",1],["你一共住了几天院？","Nǐ yí gòng zhù le jǐ tiān yuàn?","How many days were you in the hospital altogether?",0],["住了三天，今天终于能回家了。","Zhù le sān tiān, jīn tiān zhōng yú néng huí jiā le.","Three days. I can finally go home today.",1]],"grammar":["你住了几天院？","离合词的时量表达","“住院”可以拆开说，把时间放在“住”和“院”之间。","你一共住了几天院？","Nǐ yí gòng zhù le jǐ tiān yuàn? · How many days were you in the hospital altogether?","住了三天，今天终于能回家了。","Zhù le sān tiān, jīn tiān zhōng yú néng huí jiā le. · Three days. I can finally go home today."],"practice":{"question":["你一共____？","Nǐ yí gòng ____?","How many days were you in the hospital altogether?"],"opts":[["Zhù le jǐ cì yuàn",""],["Zhù le jǐ tiān yuàn",""]]},"opts":["住了几次院","住了几天院"],"answer":1,"words":[["住院","Zhù yuàn","stay in hospital",["他上周住院了。","Tā shàng zhōu zhù yuàn le.","He went into the hospital last week."]],["出院","Chū yuàn","leave hospital"],["检查","Jiǎn chá","medical test"],["天","Tiān","day"]],"episode":"","structure":"住+了+时长+院","examples":[2],"pos":["v.","v.","n.","mw."]},
{"id":"14-06","room":"pharmacy","placeId":"hospital","location":"医院","scene":"药房","title":"哪种药睡前吃？","topic":"除了……以外，其他……都……","level":"HSK 3","role":["男生","药师"],"lines":[["这三种药都是饭后吃吗？","Zhè sān zhǒng yào dōu shì fàn hòu chī ma?","Are all three medicines taken after meals?",0],["除了这袋以外，其他两种都是饭后吃。","Chú le zhè dài yǐ wài, qí tā liǎng zhǒng dōu shì fàn hòu chī.","Except for this packet, the other two are taken after meals.",1],["那这一袋呢？","Nà zhè yí dài ne?","What about this one, then?",0],["这一袋按医生写的，睡前吃。","Zhè yí dài àn yī shēng xiě de, shuì qián chī.","For this one, the doctor wrote to take it before bed.",1]],"grammar":["哪种药睡前吃？","除了……以外，其他……都……","先排除一种药，再说明剩下两种的共同点。","除了这袋以外，其他两种都是饭后吃。","Chú le zhè dài yǐ wài, qí tā liǎng zhǒng dōu shì fàn hòu chī. · Except for this packet, the other two are taken after meals.","那这一袋呢？","Nà zhè yí dài ne? · What about this one, then?"],"practice":{"question":["除了这袋以外，其他两种____是饭后吃。","Chú le zhè dài yǐ wài, qí tā liǎng zhǒng ____ shì fàn hòu chī.","Except for this packet, the other two are taken after meals."],"opts":[["Dōu",""],["Cái",""]]},"opts":["都","才"],"answer":0,"words":[["睡前","Shuì qián","before bed"],["饭后","Fàn hòu","after a meal"],["袋","Dài","packet"],["其他","Qí tā","other"]],"episode":"","structure":"除了……以外，其他……都……","examples":[1],"pos":["time","time","mw.","pron."]},
{"id":"15-10","room":"room","placeId":"hotel","location":"酒店","scene":"酒店客房","title":"房间里有水吗？","topic":"处所＋有＋数量＋名词","level":"HSK 1","role":["女生","男生"],"lines":[["房间里有水吗？","Fáng jiān lǐ yǒu shuǐ ma?","Is there any water in the room?",1],["桌子上有两瓶水。","Zhuō zi shang yǒu liǎng píng shuǐ.","There are two bottles of water on the table.",0],["杯子旁边的水可以喝吗？","Bēi zi páng biān de shuǐ kě yǐ hē ma?","Can I drink the water next to the cups?",1],["可以，一人一瓶。","Kě yǐ, yì rén yì píng.","Yes, one bottle each.",0]],"grammar":["房间里有水吗？","处所＋有＋数量＋名词","先说地方，再用“有”告诉对方那里有什么。要找水，听清“桌子上”和“杯子旁边”。","桌子上有两瓶水。","Zhuō zi shang yǒu liǎng píng shuǐ. · There are two bottles of water on the table.","房间里有水吗？","Fáng jiān lǐ yǒu shuǐ ma? · Is there any water in the room?"],"practice":{"question":["桌子上____两瓶水。","Zhuō zi shang ____ liǎng píng shuǐ.","There are two bottles of water on the table."],"opts":[["zài",""],["yǒu",""]]},"opts":["在","有"],"answer":1,"words":[["水","Shuǐ","water"],["房间","Fáng jiān","room"],["桌子","Zhuō zi","table"],["杯子","Bēi zi","cup"]],"episode":"","structure":"P+有+Num+MW+N","examples":[1],"pos":["n.","n.","n.","n."]},
{"id":"15-04","room":"room","placeId":"hotel","location":"酒店","scene":"酒店客房","title":"房间怎么样？","topic":"又……又……","level":"HSK 2","role":["女生","男生"],"lines":[["这个房间怎么样？","Zhè ge fáng jiān zěn me yàng?","How is this room?",0],["又大又干净。","Yòu dà yòu gān jìng.","It’s spacious and clean.",1],["床也很舒服。","Chuáng yě hěn shū fú.","The bed is comfortable too.",0],["我都不想出去了！","Wǒ dōu bù xiǎng chū qù le!","I don’t even want to go out!",1]],"grammar":["房间怎么样？","又……又……","说一个房间同时有两个特点，两个形容词前面都用“又”。","又大又干净。","Yòu dà yòu gān jìng. · It’s spacious and clean.","床也很舒服。","Chuáng yě hěn shū fú. · The bed is comfortable too."],"practice":{"question":["又大____。","Yòu dà ____.","It’s spacious and clean."],"opts":[["Yòu gān jìng",""],["Zài gān jìng",""]]},"opts":["又干净","再干净"],"answer":0,"words":[["房间","Fáng jiān","room"],["干净","Gān jìng","clean"],["舒服","Shū fú","comfortable"],["大","Dà","big"]],"episode":"","structure":"又+Adj+又+Adj","examples":[1],"pos":["n.","adj.","adj.","adj."]},
{"id":"15-01","room":"hotel","placeId":"hotel","location":"酒店","scene":"酒店大堂","title":"到酒店了","topic":"挺＋形容词＋的","level":"HSK 3","role":["朋友","女生","男生"],"lines":[["到了，就是这家。","Dào le, jiù shì zhè jiā.","We’re here; this is it.",0],["这儿挺漂亮的！","Zhèr tǐng piào liang de!","It’s quite pretty here!",1],["前台在哪儿？","Qián tái zài nǎr?","Where’s the front desk?",2],["就在那边。","Jiù zài nà biān.","Right over there.",0]],"grammar":["到酒店了","挺＋形容词＋的","“挺漂亮的”是口语中表达赞赏的常见说法。","这儿挺漂亮的！","Zhèr tǐng piào liang de! · It’s quite pretty here!","前台在哪儿？","Qián tái zài nǎr? · Where’s the front desk?"],"practice":{"question":["这儿____漂亮的！","Zhèr ____ piào liang de!","It’s quite pretty here!"],"opts":[["Zuì",""],["Tǐng",""]]},"opts":["最","挺"],"answer":1,"words":[["酒店","Jiǔ diàn","hotel",["这家酒店很漂亮。","Zhè jiā jiǔ diàn hěn piào liang.","This hotel is beautiful."]],["前台","Qián tái","front desk"],["漂亮","Piào liang","beautiful"],["挺","Tǐng","quite"]],"episode":"","structure":"挺+Adj+的","examples":[1],"pos":["n.","n.","adj.","adv."]},
{"id":"15-09","room":"room","placeId":"hotel","location":"酒店","scene":"酒店客房","title":"房间和照片一样吗？","topic":"跟……一样＋形容词","level":"HSK 3","role":["女生","男生"],"lines":[["房间跟照片上一样大吗？","Fáng jiān gēn zhào piàn shàng yí yàng dà ma?","Is the room as big as it looks in the picture?",0],["一样大，窗户也很大。","Yí yàng dà, chuāng hù yě hěn dà.","Just as big, and it has a big window too.",1],["晚上会不会太吵？","Wǎn shàng huì bu huì tài chǎo?","Will it be too noisy at night?",0],["窗户关上就很安静了。","Chuāng hù guān shàng jiù hěn ān jìng le.","It's quiet once you close the window.",1]],"grammar":["房间和照片一样吗？","跟……一样＋形容词","“跟照片上一样大”比较的是房间的大小。","房间跟照片上一样大吗？","Fáng jiān gēn zhào piàn shàng yí yàng dà ma? · Is the room as big as it looks in the picture?","一样大，窗户也很大。","Yí yàng dà, chuāng hù yě hěn dà. · Just as big, and it has a big window too."],"practice":{"question":["房间跟照片上____大吗？","Fáng jiān gēn zhào piàn shàng ____ dà ma?","Is the room as big as it looks in the picture?"],"opts":[["Yì qǐ",""],["Yí yàng",""]]},"opts":["一起","一样"],"answer":1,"words":[["照片","Zhào piàn","photo"],["房间","Fáng jiān","room"],["安静","Ān jìng","quiet"],["窗户","Chuāng hù","window"]],"episode":"","structure":"A+跟+B+一样+Adj","examples":[0],"pos":["n.","n.","adj.","n."]},
{"id":"15-02","room":"hotel","placeId":"hotel","location":"酒店","scene":"酒店大堂","title":"办入住还要什么？","topic":"除了……还……","level":"HSK 3","role":["男生","酒店前台"],"lines":[["你好，我们订了房间。","Nǐ hǎo, wǒ men dìng le fáng jiān.","Hello, we booked a room.",0],["请出示一下护照。","Qǐng chū shì yí xià hù zhào.","Please show your passport.",1],["除了护照，还需要什么？","Chú le hù zhào, hái xū yào shén me?","What else do you need besides our passports?",0],["还需要您的手机号。","Hái xū yào nín de shǒu jī hào.","We also need your phone number.",1]],"grammar":["办入住还要什么？","除了……还……","在护照之外还需要别的东西，用“还”补充。","除了护照，还需要什么？","Chú le hù zhào, hái xū yào shén me? · What else do you need besides our passports?","还需要您的手机号。","Hái xū yào nín de shǒu jī hào. · We also need your phone number."],"practice":{"question":["除了护照，____需要什么？","Chú le hù zhào,____ xū yào shén me?","What else do you need besides our passports?"],"opts":[["Dōu bù",""],["Huán",""]]},"opts":["都不","还"],"answer":1,"words":[["订","Dìng","to book"],["房间","Fáng jiān","room"],["护照","Hù zhào","passport"],["手机号","Shǒu jī hào","mobile number"]],"episode":"","structure":"除了……还……","examples":[2],"pos":["v.","n.","n.","n."]},
{"id":"04-03","room":"hotel","placeId":"hotel","location":"酒店","scene":"酒店大堂","title":"除了我，你们都吃了？","topic":"除了……都……","level":"HSK 3","role":["男生","女生","朋友"],"lines":[["你们吃早饭了吗？","Nǐ men chī zǎo fàn le ma?","Have you had breakfast?",0],["我吃了。","Wǒ chī le.","I have.",1],["我也吃了。","Wǒ yě chī le.","Me too.",2],["除了我，你们都吃了？","Chú le wǒ, nǐ men dōu chī le?","Everyone except me has eaten?",0],["是啊。","Shì a.","That's right.",1]],"grammar":["除了我，你们都吃了？","除了……都……","“除了我”把自己排除在外，“都”指其余的人。","除了我，你们都吃了？","Chú le wǒ, nǐ men dōu chī le? · Everyone except me has eaten?","是啊。","Shì a. · That's right."],"practice":{"question":["除了我，你们____吃了？","Chú le wǒ, nǐ men ____ chī le?","Everyone except me has eaten?"],"opts":[["Dōu",""],["Yòu",""]]},"opts":["都","又"],"answer":0,"words":[["早饭","Zǎo fàn","breakfast"],["除了","Chú le","except"],["都","Dōu","all"],["吃","Chī","eat"]],"episode":"","structure":"除了……都……","examples":[3],"pos":["n.","prep.","adv.","v."]},
{"id":"15-03","room":"elevator","placeId":"hotel","location":"酒店","scene":"电梯口","title":"拿地图的学生去哪儿了？","topic":"从＋处所＋动词＋趋向补语＋数量短语","level":"HSK 3","role":["女生","男生"],"lines":[["刚才那几个人去哪儿了？","Gāng cái nà jǐ gè rén qù nǎr le?","Where did those people go just now?",0],["你说的是哪几个人？","Nǐ shuō de shì nǎ jǐ gè rén?","Which people do you mean?",1],["刚才从电梯里走出来三个学生，手里都拿着地图。","Gāng cái cóng diàn tī lǐ zǒu chū lái sān gè xué shēng, shǒu lǐ dōu ná zhe dì tú.","Three students just came out of the elevator, all holding maps.",0],["他们往酒店门口去了。","Tā men wǎng jiǔ diàn mén kǒu qù le.","They headed toward the hotel entrance.",1]],"grammar":["拿地图的学生去哪儿了？","从＋处所＋动词＋趋向补语＋数量短语","先说从哪里出来，再说出现了多少人。","刚才从电梯里走出来三个学生，手里都拿着地图。","Gāng cái cóng diàn tī lǐ zǒu chū lái sān gè xué shēng, shǒu lǐ dōu ná zhe dì tú. · Three students just came out of the elevator, all holding maps.","他们往酒店门口去了。","Tā men wǎng jiǔ diàn mén kǒu qù le. · They headed toward the hotel entrance."],"practice":{"question":["刚才从电梯里____三个学生，手里都拿着地图。","Gāng cái cóng diàn tī lǐ ____ sān gè xué shēng, shǒu lǐ dōu ná zhe dì tú.","Three students just came out of the elevator, all holding maps."],"opts":[["Zǒu chū lái",""],["Zǒu jìn qù",""]]},"opts":["走出来","走进去"],"answer":0,"words":[["电梯","Diàn tī","elevator"],["走出来","Zǒu chū lái","walk out"],["学生","Xué shēng","student"],["地图","Dì tú","map"]],"episode":"","structure":"从+P+V+出来+Num+MW+N","examples":[2],"pos":["n.","v.","n.","n."]},
{"id":"15-05","room":"room","placeId":"hotel","location":"酒店","scene":"酒店客房","title":"一瓶水也没有","topic":"一＋量词＋名词＋也没有","level":"HSK 3","role":["男生","女生"],"lines":[["我好渴啊！","Wǒ hǎo kě a!","I’m so thirsty!",0],["冰箱里有水吗？","Bīng xiāng lǐ yǒu shuǐ ma?","Is there any water in the fridge?",1],["一瓶水也没有。","Yì píng shuǐ yě méi yǒu.","Not even one bottle.",0],["那我去买吧。","Nà wǒ qù mǎi ba.","Then I’ll go buy some.",1]],"grammar":["一瓶水也没有","一＋量词＋名词＋也没有","“一瓶水也没有”表示连最少的数量都没有。","一瓶水也没有。","Yì píng shuǐ yě méi yǒu. · Not even one bottle.","那我去买吧。","Nà wǒ qù mǎi ba. · Then I’ll go buy some."],"practice":{"question":["一瓶水____没有。","Yì píng shuǐ ____ méi yǒu.","Not even one bottle."],"opts":[["Yě",""],["Cái",""]]},"opts":["也","才"],"answer":0,"words":[["渴","Kě","thirsty"],["冰箱","Bīng xiāng","fridge"],["瓶","Píng","bottle"],["水","Shuǐ","water"]],"episode":"","structure":"一+MW+N+也没有","examples":[2],"pos":["adj.","n.","mw.","n."]},
{"id":"15-06","room":"room","placeId":"hotel","location":"酒店","scene":"酒店客房","title":"晚上还出去吗？","topic":"形容词＋得很","level":"HSK 3","role":["女生","男生"],"lines":[["晚上出去逛逛吗？","Wǎn shàng chū qù guàng guàng ma?","Want to go out tonight?",0],["我累得很。","Wǒ lèi de hěn.","I’m very tired.",1],["那你好好休息吧。","Nà nǐ hǎo hǎo xiū xi ba.","Then get some good rest.",0],["好，明天见！","Hǎo, míng tiān jiàn!","Okay, see you tomorrow!",1]],"grammar":["晚上还出去吗？","形容词＋得很","“得很”放在形容词后面，表示程度很高。","我累得很。","Wǒ lèi de hěn. · I’m very tired.","那你好好休息吧。","Nà nǐ hǎo hǎo xiū xi ba. · Then get some good rest."],"practice":{"question":["我累____很。","Wǒ lèi ____ hěn.","I’m very tired."],"opts":[["de",""],["de",""]]},"opts":["地","得"],"answer":1,"words":[["累","Lèi","tired"],["逛","Guàng","look around"],["休息","Xiū xi","to rest"]],"episode":"","structure":"Adj+得很","examples":[1],"pos":["adj.","v.","v."]},
{"id":"15-07","room":"room","placeId":"hotel","location":"酒店","scene":"酒店客房","title":"洗了澡就睡","topic":"动词＋了……就……","level":"HSK 3","role":["女生","男生"],"lines":[["明天要早起，你还不睡吗？","Míng tiān yào zǎo qǐ, nǐ hái bú shuì ma?","We have to get up early tomorrow. Aren't you going to bed?",0],["我洗了澡就睡。","Wǒ xǐ le zǎo jiù shuì.","I'll go to bed as soon as I've showered.",1],["要我明天叫你吗？","Yào wǒ míng tiān jiào nǐ ma?","Would you like me to wake you tomorrow?",0],["好，六点半叫我吧。","Hǎo, liù diǎn bàn jiào wǒ ba.","Yes, wake me at six thirty, please.",1]],"grammar":["洗了澡就睡","动词＋了……就……","“就”表示前一件事完成后紧接着做下一件。","我洗了澡就睡。","Wǒ xǐ le zǎo jiù shuì. · I'll go to bed as soon as I've showered.","要我明天叫你吗？","Yào wǒ míng tiān jiào nǐ ma? · Would you like me to wake you tomorrow?"],"practice":{"question":["我洗了澡____睡。","Wǒ xǐ le zǎo ____ shuì.","I'll go to bed as soon as I've showered."],"opts":[["Jiù",""],["Hái méi",""]]},"opts":["就","还没"],"answer":0,"words":[["洗澡","Xǐ zǎo","to take a shower",["我先去洗澡。","Wǒ xiān qù xǐ zǎo.","I'll go take a shower first."]],["睡觉","Shuì jiào","to sleep",["你几点睡觉？","Nǐ jǐ diǎn shuì jiào?","What time do you go to bed?"]],["早点儿","Zǎo diǎnr","a little earlier",["今天早点儿睡吧。","Jīn tiān zǎo diǎnr shuì ba.","Go to bed a bit earlier tonight."]]],"episode":"","structure":"V₁+了……就+V₂","examples":[1],"pos":["v.","v.","adv."]},
{"id":"15-08","room":"room","placeId":"hotel","location":"酒店","scene":"酒店客房","title":"如果明天下雨呢？","topic":"如果……就……","level":"HSK 3","role":["男生","女生"],"lines":[["明天还去爬山吗？","Míng tiān hái qù pá shān ma?","Are we still going hiking tomorrow?",0],["如果不下雨，我们就去。","Rú guǒ bú xià yǔ, wǒ men jiù qù.","If it doesn’t rain, we’ll go.",1],["那下雨呢？","Nà xià yǔ ne?","And if it rains?",0],["那就去博物馆，爬山改天再去。","Nà jiù qù bó wù guǎn, pá shān gǎi tiān zài qù.","Then let's go to the museum and hike another day.",1]],"grammar":["如果明天下雨呢？","如果……就……","用“如果”提出假设，再用“就”说相应的安排。","如果不下雨，我们就去。","Rú guǒ bú xià yǔ, wǒ men jiù qù. · If it doesn’t rain, we’ll go.","那下雨呢？","Nà xià yǔ ne? · And if it rains?"],"practice":{"question":["____不下雨，我们就去。","____ bú xià yǔ, wǒ men jiù qù.","If it doesn’t rain, we’ll go."],"opts":[["Rú guǒ",""],["Suī rán",""]]},"opts":["如果","虽然"],"answer":0,"words":[["下雨","Xià yǔ","to rain"],["爬山","Pá shān","to hike up a mountain"],["改天","Gǎi tiān","another day"],["博物馆","Bó wù guǎn","museum"]],"episode":"","structure":"如果……就……","examples":[1],"pos":["v.","v.","time","n."]},
{"id":"16-01","room":"street","placeId":"street","location":"公交车站","scene":"公交车站","title":"去茶馆怎么走？","topic":"往＋方向＋动词","level":"HSK 2","role":["男生","路人"],"lines":[["请问，去茶馆怎么走？","Qǐng wèn, qù chá guǎn zěn me zǒu?","Excuse me, how do I get to the teahouse?",0],["沿这条路往前走。","Yán zhè tiáo lù wǎng qián zǒu.","Go straight down this street.",1],["在哪儿拐？","Zài nǎr guǎi?","Where do I turn?",0],["到水果店往右拐，茶馆就在左边。","Dào shuǐ guǒ diàn wǎng yòu guǎi, chá guǎn jiù zài zuǒ bian.","Turn right at the fruit shop. The teahouse is on your left.",1]],"grammar":["去茶馆怎么走？","往＋方向＋动词","“往前走”说明走的方向。“在哪儿拐”要回答一个具体地点。","到水果店往右拐，茶馆就在左边。","Dào shuǐ guǒ diàn wǎng yòu guǎi, chá guǎn jiù zài zuǒ bian. · Turn right at the fruit shop. The teahouse is on your left.","在哪儿拐？","Zài nǎr guǎi? · Where do I turn?"],"practice":{"question":["到水果店____拐，茶馆就在左边。","Dào shuǐ guǒ diàn ____ guǎi, chá guǎn jiù zài zuǒ bian.","Turn right at the fruit shop. The teahouse is on your left."],"opts":[["wǎng yòu",""],["zài yòu",""]]},"opts":["往右","在右"],"answer":0,"words":[["往","Wǎng","toward"],["前","Qián","ahead"],["右","Yòu","right"],["拐","Guǎi","turn"],["茶馆","Chá guǎn","teahouse"]],"episode":"","structure":"往+方向+V","examples":[3],"pos":["prep.","loc.","loc.","v.","n."]},
{"id":"16-02","room":"street","placeId":"street","location":"公交车站","scene":"公交车站","title":"刚才还好好的","topic":"刚才与现在的对照","level":"HSK 3","role":["玛丽","小雅"],"lines":[["刚才还有太阳，怎么突然刮风了？","Gāng cái hái yǒu tài yáng, zěn me tū rán guā fēng le?","It was sunny just now. Why is it suddenly so windy?",0],["看那边的云，快下雨了。","Kàn nà biān de yún, kuài xià yǔ le.","Look at those clouds. It's about to rain.",1],["我没带伞，怎么办？","Wǒ méi dài sǎn, zěn me bàn?","I didn't bring an umbrella. What should I do?",0],["我带了，咱们一起走。","Wǒ dài le, zán men yì qǐ zǒu.","I have one. Let's walk together.",1]],"grammar":["刚才还好好的","刚才与现在的对照","“刚才”说不久前的情况，后半句说现在的变化。","刚才还有太阳，怎么突然刮风了？","Gāng cái hái yǒu tài yáng, zěn me tū rán guā fēng le? · It was sunny just now. Why is it suddenly so windy?","看那边的云，快下雨了。","Kàn nà biān de yún, kuài xià yǔ le. · Look at those clouds. It's about to rain."],"practice":{"question":["____还有太阳，怎么突然刮风了？","____ hái yǒu tài yáng, zěn me tū rán guā fēng le?","It was sunny just now. Why is it suddenly so windy?"],"opts":[["Míng tiān",""],["Gāng cái",""]]},"opts":["明天","刚才"],"answer":1,"words":[["刚才","Gāng cái","just now"],["晴","Qíng","sunny",["昨天是晴天。","Zuó tiān shì qíng tiān.","It was sunny yesterday."]],["刮风","Guā fēng","be windy"],["伞","Sǎn","umbrella"]],"episode":"","structure":"刚才……，怎么突然……了？","examples":[0],"pos":["time","adj.","v.","n."]},
{"id":"16-03","room":"street","placeId":"street","location":"公交车站","scene":"公交车站","title":"你在这儿住过吗？","topic":"动词＋过","level":"HSK 3","role":["小雅","玛丽"],"lines":[["你怎么对这儿这么熟？","Nǐ zěn me duì zhèr zhè me shú?","How do you know this area so well?",0],["我在这儿住过三年。","Wǒ zài zhèr zhù guo sān nián.","I lived here for three years.",1],["那附近有便利店吗？","Nà fù jìn yǒu biàn lì diàn ma?","Is there a convenience store nearby, then?",0],["有，过了前面的路口就是。","Yǒu, guo le qián miàn de lù kǒu jiù shì.","Yes, just past the intersection ahead.",1]],"grammar":["你在这儿住过吗？","动词＋过","曾经住在那里，现在谈起这段经历，用“过”。","我在这儿住过三年。","Wǒ zài zhèr zhù guo sān nián. · I lived here for three years.","那附近有便利店吗？","Nà fù jìn yǒu biàn lì diàn ma? · Is there a convenience store nearby, then?"],"practice":{"question":["我在这儿____三年。","Wǒ zài zhèr ____ sān nián.","I lived here for three years."],"opts":[["Zhù zhe",""],["Zhù guo",""]]},"opts":["住着","住过"],"answer":1,"words":[["住过","Zhù guo","have lived somewhere"],["附近","Fù jìn","nearby"],["路口","Lù kǒu","intersection"],["熟","Shú","familiar"]],"episode":"","structure":"V+过","examples":[1],"pos":["v.phr.","loc.","n.","adj."]},
{"id":"17-01","room":"road","placeId":"road","location":"出租车","scene":"出租车内","title":"师傅，去医院","topic":"麻烦您＋动词短语","level":"HSK 2","role":["司机","男生"],"lines":[["师傅，麻烦您送我去医院。","Shī fu, má fan nín sòng wǒ qù yī yuàn.","Could you take me to the hospital, please?",1],["您去哪个门？","Nín qù nǎ ge mén?","Which entrance are you going to?",0],["东门，我朋友在那儿等我。","Dōng mén, wǒ péng you zài nàr děng wǒ.","The east entrance. My friend's waiting there.",1],["好，我在东门口停。","Hǎo, wǒ zài dōng mén kǒu tíng.","Sure, I'll stop by the east entrance.",0]],"grammar":["师傅，去医院","麻烦您＋动词短语","告诉司机目的地后，还可以用“麻烦您”说明想在哪个门下车。","师傅，麻烦您送我去医院。","Shī fu, má fan nín sòng wǒ qù yī yuàn. · Could you take me to the hospital, please?","您去哪个门？","Nín qù nǎ ge mén? · Which entrance are you going to?"],"practice":{"question":["师傅，麻烦您____医院。","Shī fu, má fan nín ____ yī yuàn.","Could you take me to the hospital, please?"],"opts":[["sòng qù wǒ",""],["sòng wǒ qù",""]]},"opts":["送去我","送我去"],"answer":1,"words":[["师傅","Shī fu","polite address for a driver"],["医院","Yī yuàn","hospital"],["门口","Mén kǒu","entrance"],["停","Tíng","stop"]],"episode":"","structure":"麻烦您+V","examples":[0],"pos":["n.","n.","n.","v."]},
{"id":"17-04","room":"road","placeId":"road","location":"出租车","scene":"出租车内","title":"到了，付车费","topic":"用＋工具＋动词","level":"HSK 2","role":["司机","男生"],"lines":[["前面就是酒店。","Qián miàn jiù shì jiǔ diàn.","The hotel is just ahead.",0],["麻烦您在门口停一下。","Má fán nín zài mén kǒu tíng yí xià.","Please stop at the entrance.",1],["好，车费一共三十二元。","Hǎo, chē fèi yí gòng sān shí èr yuán.","Sure. The fare is thirty-two yuan.",0],["我用手机付，谢谢。","Wǒ yòng shǒu jī fù, xiè xiè.","I’ll pay by phone, thanks.",1]],"grammar":["到了，付车费","用＋工具＋动词","“用”后面接支付工具，再说付款的动作。","我用手机付，谢谢。","Wǒ yòng shǒu jī fù, xiè xiè. · I’ll pay by phone, thanks.","好，车费一共三十二元。","Hǎo, chē fèi yí gòng sān shí èr yuán. · Sure. The fare is thirty-two yuan."],"practice":{"question":["我____手机付，谢谢。","Wǒ ____ shǒu jī fù, xiè xiè.","I’ll pay by phone, thanks."],"opts":[["Zài",""],["Yòng",""]]},"opts":["在","用"],"answer":1,"words":[["车费","Chē fèi","fare"],["门口","Mén kǒu","entrance"],["停","Tíng","stop"],["手机","Shǒu jī","mobile phone"]],"episode":"","structure":"用+N+V","examples":[3],"pos":["n.","n.","v.","n."]},
{"id":"17-03","room":"road","placeId":"road","location":"出租车","scene":"出租车内","title":"先吃饭还是先去酒店？","topic":"还是与或者","level":"HSK 3","role":["朋友","男生","女生"],"lines":[["先吃饭，还是先去酒店？","Xiān chī fàn, hái shì xiān qù jiǔ diàn?","Eat first or go to the hotel first?",0],["先吃饭吧，我饿了。","Xiān chī fàn ba, wǒ è le.","Let’s eat first; I’m hungry.",1],["吃什么呢？","Chī shén me ne?","What should we eat?",2],["可以吃面，或者吃饺子。","Kě yǐ chī miàn, huò zhě chī jiǎo zi.","We can have noodles or dumplings.",0],["我都行！","Wǒ dōu xíng!","Either is fine!",1]],"grammar":["先吃饭还是先去酒店？","还是与或者","提问让对方选择用“还是”，陈述可选的办法用“或者”。","可以吃面，或者吃饺子。","Kě yǐ chī miàn, huò zhě chī jiǎo zi. · We can have noodles or dumplings.","我都行！","Wǒ dōu xíng! · Either is fine!"],"practice":{"question":["可以吃面，____吃饺子。","Kě yǐ chī miàn,____ chī jiǎo zi.","We can have noodles or dumplings."],"opts":[["Huò zhě",""],["Hái shì",""]]},"opts":["或者","还是"],"answer":0,"words":[["先","Xiān","first"],["或者","Huò zhě","or"],["面","Miàn","noodles"],["饺子","Jiǎo zi","dumplings"]],"episode":"","structure":"A+还是+B？ / A+或者+B。","examples":[0,3],"pos":["adv.","conj.","n.","n."]},
{"id":"17-02","room":"road","placeId":"road","location":"出租车","scene":"出租车内","title":"车越来越多了","topic":"越来越＋形容词","level":"HSK 3","role":["男生","司机"],"lines":[["师傅，离酒店还有多远？","Shī fu, lí jiǔ diàn hái yǒu duō yuǎn?","How much farther to the hotel?",0],["还有两公里。","Hái yǒu liǎng gōng lǐ.","Two more kilometers.",1],["路上的车怎么越来越多了？","Lù shang de chē zěn me yuè lái yuè duō le?","Why is there more and more traffic?",0],["现在正好是下班时间。","Xiàn zài zhèng hǎo shì xià bān shí jiān.","It's rush hour right now.",1],["那我走过去吧，前面能停车吗？","Nà wǒ zǒu guò qù ba, qián miàn néng tíng chē ma?","I'll walk, then. Can you pull over up ahead?",0],["可以，前面有个停车场。","Kě yǐ, qián miàn yǒu gè tíng chē chǎng.","Yes, there's a parking lot just ahead.",1]],"grammar":["车越来越多了","越来越＋形容词","“越来越”表示同一个情况随时间不断变化。","路上的车怎么越来越多了？","Lù shang de chē zěn me yuè lái yuè duō le? · Why is there more and more traffic?","现在正好是下班时间。","Xiàn zài zhèng hǎo shì xià bān shí jiān. · It's rush hour right now."],"practice":{"question":["路上的车怎么____多了？","Lù shang de chē zěn me ____ duō le?","Why is there more and more traffic?"],"opts":[["Yì zhí",""],["Yuè lái yuè",""]]},"opts":["一直","越来越"],"answer":1,"words":[["车","Chē","vehicle"],["下班","Xià bān","to get off work"],["公里","Gōng lǐ","kilometer"],["停车场","Tíng chē chǎng","parking lot"]],"episode":"","structure":"越来越+Adj","examples":[2],"pos":["n.","v.","mw.","n."]},
{"id":"17-05","room":"road","placeId":"road","location":"出租车","scene":"出租车内","title":"到高铁站还要多久？","topic":"数量＋左右","level":"HSK 3","role":["大卫","司机"],"lines":[["师傅，到高铁站还要多久？","Shī fu, dào gāo tiě zhàn hái yào duō jiǔ?","How much longer to the high-speed rail station?",0],["二十分钟左右，您几点的车？","Èr shí fēn zhōng zuǒ yòu, nín jǐ diǎn de chē?","About twenty minutes. What time is your train?",1],["十点半的。","Shí diǎn bàn de.","Ten thirty.",0],["现在才九点，时间还够。","Xiàn zài cái jiǔ diǎn, shí jiān hái gòu.","It's only nine now. You have enough time.",1]],"grammar":["到高铁站还要多久？","数量＋左右","“左右”放在数量后面，表示时间大致如此。","二十分钟左右，您几点的车？","Èr shí fēn zhōng zuǒ yòu, nín jǐ diǎn de chē? · About twenty minutes. What time is your train?","十点半的。","Shí diǎn bàn de. · Ten thirty."],"practice":{"question":["二十分钟____，您几点的车？","Èr shí fēn zhōng ____, nín jǐ diǎn de chē?","About twenty minutes. What time is your train?"],"opts":[["Zuǒ yòu",""],["Dà yuē",""]]},"opts":["左右","大约"],"answer":0,"words":[["高铁站","Gāo tiě zhàn","high-speed rail station"],["分钟","Fēn zhōng","minute"],["左右","Zuǒ yòu","approximately"],["时间","Shí jiān","time"]],"episode":"","structure":"数量+左右","examples":[1],"pos":["n.","mw.","loc.","n."]},
{"id":"18-06","room":"train","placeId":"subway","location":"地铁站","scene":"地铁车厢","title":"到学校了吗？","topic":"到＋地点＋了吗","level":"HSK 1","role":["小雅","大卫"],"lines":[["到学校了吗？","Dào xué xiào le ma?","Are we at the school yet?",0],["还没有，下一站。","Hái méi yǒu, xià yí zhàn.","Not yet. It's the next stop.",1],["那我们下一站下车吗？","Nà wǒ men xià yí zhàn xià chē ma?","So are we getting off at the next stop?",0],["对，书包拿好。","Duì, shū bāo ná hǎo.","Yes. Don't forget your bag.",1]],"grammar":["到学校了吗？","到＋地点＋了吗","坐车时问“到……了吗”，可以确认是否已经到了目的地。还没到时可以回答“还没有”。","到学校了吗？","Dào xué xiào le ma? · Are we at the school yet?","还没有，下一站。","Hái méi yǒu, xià yí zhàn. · Not yet. It's the next stop."],"practice":{"question":["____学校了吗？","____ xué xiào le ma?","Are we at the school yet?"],"opts":[["dào",""],["cóng",""]]},"opts":["到","从"],"answer":0,"words":[["到","Dào","arrive"],["学校","Xué xiào","school"],["下车","Xià chē","get off"],["下一站","Xià yí zhàn","next stop"]],"episode":"","structure":"到+P+了吗？","examples":[0],"pos":["v.","n.","v.","phr."]},
{"id":"18-01","room":"subway","placeId":"subway","location":"地铁站","scene":"地铁入口","title":"地铁站远吗？","topic":"A离B＋远／近","level":"HSK 2","role":["游客","路人"],"lines":[["地铁站离这儿远吗？","Dì tiě zhàn lí zhèr yuǎn ma?","Is the subway station far from here?",0],["不远，走五分钟就到了。","Bù yuǎn, zǒu wǔ fēn zhōng jiù dào le.","Not far. It’s only a five-minute walk.",1],["我应该往哪儿走？","Wǒ yīng gāi wǎng nǎr zǒu?","Which way should I go?",0],["一直往前走。","Yì zhí wǎng qián zǒu.","Keep going straight ahead.",1]],"grammar":["地铁站远吗？","A离B＋远／近","“离”后面放参照地点，再说距离远还是近。","地铁站离这儿远吗？","Dì tiě zhàn lí zhèr yuǎn ma? · Is the subway station far from here?","不远，走五分钟就到了。","Bù yuǎn, zǒu wǔ fēn zhōng jiù dào le. · Not far. It’s only a five-minute walk."],"practice":{"question":["地铁站____这儿远吗？","Dì tiě zhàn ____ zhèr yuǎn ma?","Is the subway station far from here?"],"opts":[["Lí",""],["Cóng",""]]},"opts":["离","从"],"answer":0,"words":[["地铁站","Dì tiě zhàn","subway station"],["离","Lí","from (a place)"],["远","Yuǎn","far"],["分钟","Fēn zhōng","minute"]],"episode":"","structure":"A+离+B+远吗？","examples":[0],"pos":["n.","prep.","adj.","mw."]},
{"id":"18-03","room":"train","placeId":"subway","location":"地铁站","scene":"地铁车厢","title":"这站下车吗？","topic":"用“下一站”说明下车地点","level":"HSK 2","role":["小雅","大卫"],"lines":[["我们这站下车吗？","Wǒ men zhè zhàn xià chē ma?","Do we get off here?",0],["我们下一站下车。","Wǒ men xià yí zhàn xià chē.","We get off at the next stop.",1],["下车以后换几号线？","Xià chē yǐ hòu huàn jǐ hào xiàn?","Which line do we change to after that?",0],["换四号线，跟着换乘的标志走。","Huàn sì hào xiàn, gēn zhe huàn chéng de biāo zhì zǒu.","Line 4. Follow the transfer signs.",1]],"grammar":["这站下车吗？","用“下一站”说明下车地点","从现在这站往前坐一站，叫“下一站”。","我们下一站下车。","Wǒ men xià yí zhàn xià chē. · We get off at the next stop.","下车以后换几号线？","Xià chē yǐ hòu huàn jǐ hào xiàn? · Which line do we change to after that?"],"practice":{"question":["我们____下车。","Wǒ men ____ xià chē.","We get off at the next stop."],"opts":[["Shàng yí zhàn",""],["Xià yí zhàn",""]]},"opts":["上一站","下一站"],"answer":1,"words":[["这站","Zhè zhàn","this stop"],["下一站","Xià yí zhàn","next stop"],["下车","Xià chē","to get off"],["换乘","Huàn chéng","to transfer",["下一站可以换乘四号线。","Xià yí zhàn kě yǐ huàn chéng sì hào xiàn.","You can transfer to line four at the next stop."]]],"episode":"","structure":"下一站+V","examples":[1],"pos":["phr.","phr.","v.","v."]},
{"id":"18-04","room":"exit","placeId":"subway","location":"地铁站","scene":"地铁出口","title":"从哪个出口出去？","topic":"从＋处所＋动词","level":"HSK 2","role":["小雅","地铁站务员"],"lines":[["请问，去机场从哪个口出去？","Qǐng wèn, qù jī chǎng cóng nǎ gè kǒu chū qù?","Excuse me, which exit should I take for the airport?",0],["从B口出去。","Cóng B kǒu chū qù.","Take exit B.",1],["B口在左边吗？","B kǒu zài zuǒ biān ma?","Is exit B on the left?",0],["对，电梯旁边就是。","Duì, diàn tī páng biān jiù shì.","Yes, right next to the elevator.",1]],"grammar":["从哪个出口出去？","从＋处所＋动词","“从”后接经过的出口，“出去”说明方向。","从B口出去。","Cóng B kǒu chū qù. · Take exit B.","B口在左边吗？","B kǒu zài zuǒ biān ma? · Is exit B on the left?"],"practice":{"question":["____B口出去。","____B kǒu chū qù.","Take exit B."],"opts":[["Wǎng",""],["Cóng",""]]},"opts":["往","从"],"answer":1,"words":[["出口","Chū kǒu","exit",["出口在左边。","Chū kǒu zài zuǒ biān.","The exit is on the left."]],["出去","Chū qù","to go out"],["机场","Jī chǎng","airport"],["方向","Fāng xiàng","direction",["我们走错方向了。","Wǒ men zǒu cuò fāng xiàng le.","We went the wrong way."]]],"episode":"","structure":"从+P+V","examples":[1],"pos":["n.","v.","n.","n."]},
{"id":"18-02","room":"subway","placeId":"subway","location":"地铁站","scene":"地铁入口","title":"去机场怎么换乘？","topic":"先……再……","level":"HSK 3","role":["旅客","地铁站务员"],"lines":[["请问，去机场坐几号线？","Qǐng wèn, qù jī chǎng zuò jǐ hào xiàn?","Which line goes to the airport?",0],["先坐二号线，再换四号线。","Xiān zuò èr hào xiàn, zài huàn sì hào xiàn.","Take Line 2 first, then change to Line 4.",1],["在哪一站换车？","Zài nǎ yí zhàn huàn chē?","Which station do I change at?",0],["在人民广场换，那儿有去机场的车。","Zài Rén mín Guǎng chǎng huàn, nàr yǒu qù jī chǎng de chē.","Change at People's Square. You can catch a train to the airport there.",1]],"grammar":["去机场怎么换乘？","先……再……","“先”说第一步，“再”说下一步。听到两条线，还要问清楚在哪一站换车。","先坐二号线，再换四号线。","Xiān zuò èr hào xiàn, zài huàn sì hào xiàn. · Take Line 2 first, then change to Line 4.","在哪一站换车？","Zài nǎ yí zhàn huàn chē? · Which station do I change at?"],"practice":{"question":["先坐二号线，____换四号线。","Xiān zuò èr hào xiàn, ____ huàn sì hào xiàn.","Take Line 2 first, then change to Line 4."],"opts":[["yòu",""],["zài",""]]},"opts":["又","再"],"answer":1,"words":[["几号线","Jǐ hào xiàn","which line"],["坐","Zuò","ride"],["换","Huàn","change"],["再","Zài","then"]],"episode":"","structure":"先+V₁+再+V₂","examples":[1],"pos":["phr.","v.","v.","adv."]},
{"id":"18-05","room":"train","placeId":"subway","location":"地铁站","scene":"地铁车厢","title":"广播里说的哪一站？","topic":"没听清与听不清","level":"HSK 3","role":["大卫","小雅"],"lines":[["刚才广播说什么？","Gāng cái guǎng bō shuō shén me?","What did the announcement say?",0],["我没听清。","Wǒ méi tīng qīng.","I didn't catch it.",1],["这儿太吵了，我也听不清。","Zhèr tài chǎo le, wǒ yě tīng bu qīng.","It's too noisy here. I can't hear it clearly either.",0],["咱们看屏幕吧，下一站就是机场。","Zán men kàn píng mù ba, xià yí zhàn jiù shì jī chǎng.","Let's check the screen. The next stop is the airport.",1]],"grammar":["广播里说的哪一站？","没听清与听不清","“没听清”说刚才那一次的结果，“听不清”说现在的困难。","我没听清。","Wǒ méi tīng qīng. · I didn't catch it.","这儿太吵了，我也听不清。","Zhèr tài chǎo le, wǒ yě tīng bu qīng. · It's too noisy here. I can't hear it clearly either."],"practice":{"question":["我____听清。","Wǒ ____ tīng qīng.","I didn't catch it."],"opts":[["Méi",""],["Bù",""]]},"opts":["没","不"],"answer":0,"words":[["广播","Guǎng bō","announcement"],["站名","Zhàn míng","station name",["我没听清站名。","Wǒ méi tīng qīng zhàn míng.","I didn't catch the station name."]],["听清","Tīng qīng","hear clearly"],["到站","Dào zhàn","arrive at a stop",["到站了，请下车。","Dào zhàn le, qǐng xià chē.","We've arrived. Please get off."]]],"episode":"","structure":"没+V+清 / V+不+清","examples":[1,2],"pos":["n.","n.","v.","v."]},
{"id":"19-02","room":"airport","placeId":"airport","location":"飞机场","scene":"值机柜台","title":"在哪儿办值机？","topic":"请＋动词短语","level":"HSK 2","role":["大卫","机场地勤"],"lines":[["请问，去上海是在这儿办值机吗？","Qǐng wèn, qù Shànghǎi shì zài zhèr bàn zhí jī ma?","Excuse me, is this where I check in for Shanghai?",0],["是的，请出示您的证件。","Shì de, qǐng chū shì nín de zhèng jiàn.","Yes, please show me your ID.",1],["给您，这是我的护照。","Gěi nín, zhè shì wǒ de hù zhào.","Here's my passport.",0],["谢谢，您想坐哪儿？","Xiè xiè, nín xiǎng zuò nǎr?","Thank you. Where would you like to sit?",1],["我想坐靠窗的位子。","Wǒ xiǎng zuò kào chuāng de wèi zi.","I'd like a window seat.",0],["好，给您安排靠窗的。","Hǎo, gěi nín ān pái kào chuāng de.","Sure, I'll give you a window seat.",1]],"grammar":["在哪儿办值机？","请＋动词短语","请别人做一件事，可以把“请”放在动作前面。","是的，请出示您的证件。","Shì de, qǐng chū shì nín de zhèng jiàn. · Yes, please show me your ID.","给您，这是我的护照。","Gěi nín, zhè shì wǒ de hù zhào. · Here's my passport."],"practice":{"question":["是的，____出示您的证件。","Shì de,____ chū shì nín de zhèng jiàn.","Yes, please show me your ID."],"opts":[["Ràng",""],["Qǐng",""]]},"opts":["让","请"],"answer":1,"words":[["值机","Zhí jī","check in for a flight"],["柜台","Guì tái","counter",["请到三号柜台。","Qǐng dào sān hào guì tái.","Please go to counter three."]],["证件","Zhèng jiàn","ID documents"],["护照","Hù zhào","passport"]],"episode":"","structure":"请+V","examples":[1],"pos":["v.","n.","n.","n."]},
{"id":"19-04","room":"security","placeId":"airport","location":"飞机场","scene":"安检处","title":"哪边排队的人少？","topic":"太＋形容词＋了","level":"HSK 2","role":["男生","女生"],"lines":[["这边排队的人太多了！","Zhè biān pái duì de rén tài duō le!","There are too many people in this line!",0],["右边人少，我们去那边吧。","Yòu biān rén shǎo, wǒ men qù nà biān ba.","The line on the right is shorter. Let's go there.",1],["队尾在哪儿？","Duì wěi zài nǎr?","Where's the end of the line?",0],["在那块牌子后面。","Zài nà kuài pái zi hòu miàn.","Behind that sign.",1]],"grammar":["哪边排队的人少？","太＋形容词＋了","“太多了”表示人数超过了说话人的预期。","这边排队的人太多了！","Zhè biān pái duì de rén tài duō le! · There are too many people in this line!","右边人少，我们去那边吧。","Yòu biān rén shǎo, wǒ men qù nà biān ba. · The line on the right is shorter. Let's go there."],"practice":{"question":["这边排队的人____多了！","Zhè biān pái duì de rén ____ duō le!","There are too many people in this line!"],"opts":[["Gèng",""],["Tài",""]]},"opts":["更","太"],"answer":1,"words":[["排队","Pái duì","to line up"],["队尾","Duì wěi","end of the line"],["右边","Yòu biān","right side"],["少","Shǎo","few"]],"episode":"","structure":"太+Adj+了","examples":[0],"pos":["v.","n.","loc.","adj."]},
{"id":"19-05","room":"gate","placeId":"airport","location":"飞机场","scene":"登机口","title":"还要等多久？","topic":"还要＋动词＋多久","level":"HSK 2","role":["旅客","机场地勤"],"lines":[["请问，开始登机了吗？","Qǐng wèn, kāi shǐ dēng jī le ma?","Excuse me, has boarding started?",0],["还没有。","Hái méi yǒu.","Not yet.",1],["还要等多久？","Hái yào děng duō jiǔ?","How much longer do we have to wait?",0],["再等十分钟就可以登机了。","Zài děng shí fēn zhōng jiù kě yǐ dēng jī le.","You can board in another ten minutes.",1]],"grammar":["还要等多久？","还要＋动词＋多久","“还要等多久”问从现在开始还需等多长时间。","还要等多久？","Hái yào děng duō jiǔ? · How much longer do we have to wait?","再等十分钟就可以登机了。","Zài děng shí fēn zhōng jiù kě yǐ dēng jī le. · You can board in another ten minutes."],"practice":{"question":["还要等____？","Hái yào děng ____?","How much longer do we have to wait?"],"opts":[["Duō jiǔ",""],["Duō yuǎn",""]]},"opts":["多久","多远"],"answer":0,"words":[["登机","Dēng jī","board a plane"],["开始","Kāi shǐ","start"],["等","Děng","to wait"],["分钟","Fēn zhōng","minute"]],"episode":"","structure":"还要+V+多久？","examples":[2],"pos":["v.","v.","v.","mw."]},
{"id":"19-03","room":"airport","placeId":"airport","location":"飞机场","scene":"值机柜台","title":"安检处怎么走？","topic":"拿到，表示取得","level":"HSK 3","role":["小雅","大卫"],"lines":[["你拿到登机牌了吗？","Nǐ ná dào dēng jī pái le ma?","Did you get your boarding pass?",0],["拿到了，安检处在哪儿？","Ná dào le, ān jiǎn chù zài nǎr?","Yes. Where's security?",1],["往前走，左边就是安检处。","Wǎng qián zǒu, zuǒ bian jiù shì ān jiǎn chù.","Go straight ahead. Security is on the left.",0],["那我们走吧。","Nà wǒ men zǒu ba.","Let's go, then.",1]],"grammar":["安检处怎么走？","拿到，表示取得","“到”跟在“拿”后面，强调东西已经到手。","你拿到登机牌了吗？","Nǐ ná dào dēng jī pái le ma? · Did you get your boarding pass?","拿到了，安检处在哪儿？","Ná dào le, ān jiǎn chù zài nǎr? · Yes. Where's security?"],"practice":{"question":["你____登机牌了吗？","Nǐ ____ dēng jī pái le ma?","Did you get your boarding pass?"],"opts":[["Ná zài",""],["Ná dào",""]]},"opts":["拿在","拿到"],"answer":1,"words":[["登机牌","Dēng jī pái","boarding pass"],["拿到","Ná dào","get hold of"],["安检","Ān jiǎn","security screening"],["往前","Wǎng qián","forward",["往前走就是安检处。","Wǎng qián zǒu jiù shì ān jiǎn chù.","Security is just ahead."]]],"episode":"","structure":"V+到","examples":[0],"pos":["n.","v.","v.","phr."]},
{"id":"19-06","room":"arrivals","placeId":"airport","location":"飞机场","scene":"到达大厅","title":"下飞机后先去哪儿？","topic":"先……再……","level":"HSK 3","role":["男生","女生"],"lines":[["你朋友来接我们吗？","Nǐ péng you lái jiē wǒ men ma?","Is your friend coming to meet us?",0],["他已经在出口等我们了。","Tā yǐ jīng zài chū kǒu děng wǒ men le.","He's already waiting at the exit.",1],["那我们现在就出去吗？","Nà wǒ men xiàn zài jiù chū qu ma?","Shall we head out now?",0],["先去取行李，再去找他。","Xiān qù qǔ xíng li, zài qù zhǎo tā.","Let's collect our bags first, then go find him.",1]],"grammar":["下飞机后先去哪儿？","先……再……","“先”后面说第一件事，“再”后面说第二件事。朋友已经到了，为什么还不能直接去见他？","先去取行李，再去找他。","Xiān qù qǔ xíng li, zài qù zhǎo tā. · Let's collect our bags first, then go find him.","那我们现在就出去吗？","Nà wǒ men xiàn zài jiù chū qu ma? · Shall we head out now?"],"practice":{"question":["先去取行李，____去找他。","Xiān qù qǔ xíng li, ____ qù zhǎo tā.","Let's collect our bags first, then go find him."],"opts":[["zài",""],["yòu",""]]},"opts":["再","又"],"answer":0,"words":[["取","Qǔ","pick up"],["行李","Xíng li","luggage"],["接","Jiē","to pick someone up"],["朋友","Péng you","friend"]],"episode":"","structure":"先+V₁+再+V₂","examples":[3],"pos":["v.","n.","v.","n."]},
{"id":"19-01","room":"airport","placeId":"airport","location":"飞机场","scene":"值机柜台","title":"这个箱子要托运吗？","topic":"把＋物品＋放到＋处所","level":"HSK 3","role":["机场地勤","大卫"],"lines":[["您有行李要托运吗？","Nín yǒu xíng li yào tuō yùn ma?","Do you have any luggage to check in?",0],["有，就这一个箱子。","Yǒu, jiù zhè yí gè xiāng zi.","Yes, just this suitcase.",1],["请把箱子放到秤上。","Qǐng bǎ xiāng zi fàng dào chèng shàng.","Please put it on the scale.",0],["背包也要放上去吗？","Bēi bāo yě yào fàng shàng qù ma?","Should I put my backpack on too?",1],["不用，背包可以随身带。","Bú yòng, bēi bāo kě yǐ suí shēn dài.","No, you can take it on board.",0],["好，谢谢。","Hǎo, xiè xiè.","Okay, thanks.",1]],"grammar":["这个箱子要托运吗？","把＋物品＋放到＋处所","“把”引出箱子，“放到”后面说明目标位置。","请把箱子放到秤上。","Qǐng bǎ xiāng zi fàng dào chèng shàng. · Please put it on the scale.","背包也要放上去吗？","Bēi bāo yě yào fàng shàng qù ma? · Should I put my backpack on too?"],"practice":{"question":["请把箱子____秤上。","Qǐng bǎ xiāng zi ____ chèng shàng.","Please put it on the scale."],"opts":[["Fàng huí",""],["Fàng dào",""]]},"opts":["放回","放到"],"answer":1,"words":[["托运","Tuō yùn","to check in luggage"],["行李","Xíng li","luggage"],["秤","Chèng","scale"],["背包","Bēi bāo","backpack"]],"episode":"","structure":"把+N+放到+P","examples":[2],"pos":["v.","n.","n.","n."]},
{"id":"19-14","room":"security","placeId":"airport","location":"飞机场","scene":"安检处","title":"电脑要拿出来吗？","topic":"把＋物品＋拿出来","level":"HSK 3","role":["玛丽","安检员"],"lines":[["请问，电脑要拿出来吗？","Qǐng wèn, diàn nǎo yào ná chū lái ma?","Excuse me, do I need to take out my laptop?",0],["要，请把电脑从包里拿出来。","Yào, qǐng bǎ diàn nǎo cóng bāo lǐ ná chū lái.","Yes, please take it out of your bag.",1],["跟背包放在一起吗？","Gēn bēi bāo fàng zài yì qǐ ma?","Should I put it with my backpack?",0],["请单独放一个托盘。","Qǐng dān dú fàng yí gè tuō pán.","Please put it in a separate tray.",1]],"grammar":["电脑要拿出来吗？","把＋物品＋拿出来","从包里拿到外面，用“出来”。","要，请把电脑从包里拿出来。","Yào, qǐng bǎ diàn nǎo cóng bāo lǐ ná chū lái. · Yes, please take it out of your bag.","跟背包放在一起吗？","Gēn bēi bāo fàng zài yì qǐ ma? · Should I put it with my backpack?"],"practice":{"question":["要，请把电脑从包里____。","Yào, qǐng bǎ diàn nǎo cóng bāo lǐ ____.","Yes, please take it out of your bag."],"opts":[["Ná chū lái",""],["Ná jìn qù",""]]},"opts":["拿出来","拿进去"],"answer":0,"words":[["电脑","Diàn nǎo","computer"],["背包","Bēi bāo","backpack"],["拿出来","Ná chū lái","take out"],["托盘","Tuō pán","tray"]],"episode":"","structure":"把+N+从+P+拿出来","examples":[1],"pos":["n.","n.","v.","n."]},
{"id":"19-07","room":"baggage","placeId":"airport","location":"飞机场","scene":"行李提取处","title":"哪个是你的行李箱？","topic":"多个定语的顺序","level":"HSK 3","role":["女生","男生"],"lines":[["哪个是你的行李箱？","Nǎ gè shì nǐ de xíng li xiāng?","Which one is your suitcase?",0],["那个黑色的。","Nà ge hēi sè de.","That black one.",1],["是这个吗？","Shì zhè ge ma?","This one?",0],["不是，是右边那个黑色的大行李箱。","Bú shì, shì yòu biān nà ge hēi sè de dà xíng li xiāng.","No, that big black suitcase on the right.",1]],"grammar":["哪个是你的行李箱？","多个定语的顺序","先确定位置，再说颜色和大小，最后说物品。","不是，是右边那个黑色的大行李箱。","Bú shì, shì yòu biān nà ge hēi sè de dà xíng li xiāng. · No, that big black suitcase on the right.","是这个吗？","Shì zhè ge ma? · This one?"],"practice":{"question":["不是，是____黑色的大行李箱。","Bú shì, shì ____ hēi sè de dà xíng li xiāng.","No, that big black suitcase on the right."],"opts":[["Zuǒ biān nà ge",""],["Yòu biān nà ge",""]]},"opts":["左边那个","右边那个"],"answer":1,"words":[["右边","Yòu biān","right side"],["黑色","Hēi sè","black"],["行李箱","Xíng li xiāng","suitcase"],["大","Dà","big"]],"episode":"","structure":"P+那+MW+颜色+的+Adj+N","examples":[3],"pos":["loc.","n.","n.","adj."]},
{"id":"19-12","room":"baggage","placeId":"airport","location":"飞机场","scene":"行李提取处","title":"箱子上写着谁的名字？","topic":"处所＋写着＋内容","level":"HSK 3","role":["玛丽","小雅"],"lines":[["这两个箱子真像，哪个是你的？","Zhè liǎng gè xiāng zi zhēn xiàng, nǎ gè shì nǐ de?","These two suitcases look so alike. Which one's yours?",0],["我的箱子上有个小牌子。","Wǒ de xiāng zi shàng yǒu gè xiǎo pái zi.","Mine has a little tag.",1],["这个牌子上写着你的名字吗？","Zhè ge pái zi shàng xiě zhe nǐ de míng zi ma?","Is your name on this tag?",0],["对，下面还写着我的电话号码。","Duì, xià miàn hái xiě zhe wǒ de diàn huà hào mǎ.","Yes, and my phone number is underneath.",1]],"grammar":["箱子上写着谁的名字？","处所＋写着＋内容","“写着”说明牌子上现在能看到哪些文字。","这个牌子上写着你的名字吗？","Zhè ge pái zi shàng xiě zhe nǐ de míng zi ma? · Is your name on this tag?","对，下面还写着我的电话号码。","Duì, xià miàn hái xiě zhe wǒ de diàn huà hào mǎ. · Yes, and my phone number is underneath."],"practice":{"question":["这个牌子上____你的名字吗？","Zhè ge pái zi shàng ____ nǐ de míng zi ma?","Is your name on this tag?"],"opts":[["Xiě zhe",""],["Xiě guo",""]]},"opts":["写着","写过"],"answer":0,"words":[["箱子","Xiāng zi","suitcase"],["写着","Xiě zhe","have written on it"],["号码","Hào mǎ","number"],["名字","Míng zi","name"],["牌子","Pái zi","sign or tag"]],"episode":"","structure":"P+V+着+N","examples":[2],"pos":["n.","v.phr.","n.","n.","n."]},
{"id":"19-08","room":"baggage","placeId":"airport","location":"飞机场","scene":"行李提取处","title":"这个箱子我拿不动","topic":"动词＋不＋动","level":"HSK 3","role":["女生","男生"],"lines":[["快来帮我一下！","Kuài lái bāng wǒ yí xià!","Come help me!",0],["怎么了？","Zěn me le?","What’s wrong?",1],["箱子太重了，我一个人拿不动。","Xiāng zi tài zhòng le, wǒ yí gè rén ná bu dòng.","It's too heavy for me to lift alone.",0],["来，咱们一起抬。","Lái, zán men yì qǐ tái.","Here, let's lift it together.",1]],"grammar":["这个箱子我拿不动","动词＋不＋动","“拿不动”说明箱子太重，靠一个人的力气拿不了。","箱子太重了，我一个人拿不动。","Xiāng zi tài zhòng le, wǒ yí gè rén ná bu dòng. · It's too heavy for me to lift alone.","来，咱们一起抬。","Lái, zán men yì qǐ tái. · Here, let's lift it together."],"practice":{"question":["箱子太重了，我一个人____。","Xiāng zi tài zhòng le, wǒ yí gè rén ____.","It's too heavy for me to lift alone."],"opts":[["Ná de dòng",""],["Ná bu dòng",""]]},"opts":["拿得动","拿不动"],"answer":1,"words":[["重","Zhòng","heavy"],["拿不动","Ná bu dòng","too heavy to lift"],["帮忙","Bāng máng","help",["你能来帮忙吗？","Nǐ néng lái bāng máng ma?","Can you come and help?"]],["抬","Tái","lift together"]],"episode":"","structure":"V+不+动","examples":[2],"pos":["adj.","v.phr.","v.","v."]},
{"id":"19-13","room":"arrivals","placeId":"airport","location":"飞机场","scene":"到达大厅","title":"你在哪个出口等我？","topic":"一……就……","level":"HSK 3","role":["小雅","阿泰"],"lines":[["你在哪儿等我？","Nǐ zài nǎr děng wǒ?","Where are you waiting for me?",0],["我在二号出口外面。","Wǒ zài èr hào chū kǒu wài miàn.","I'm outside exit two.",1],["出去以后往哪边走？","Chū qù yǐ hòu wǎng nǎ biān zǒu?","Which way do I go when I come out?",0],["往右看，你一出来就能看见我。","Wǎng yòu kàn, nǐ yì chū lái jiù néng kàn jiàn wǒ.","Look right. You'll see me as soon as you come out.",1]],"grammar":["你在哪个出口等我？","一……就……","“一……就……”表示两件事紧接着发生。","往右看，你一出来就能看见我。","Wǎng yòu kàn, nǐ yì chū lái jiù néng kàn jiàn wǒ. · Look right. You'll see me as soon as you come out.","出去以后往哪边走？","Chū qù yǐ hòu wǎng nǎ biān zǒu? · Which way do I go when I come out?"],"practice":{"question":["往右看，你一出来____能看见我。","Wǎng yòu kàn, nǐ yì chū lái ____ néng kàn jiàn wǒ.","Look right. You'll see me as soon as you come out."],"opts":[["Méi",""],["Jiù",""]]},"opts":["没","就"],"answer":1,"words":[["出口","Chū kǒu","exit"],["见面","Jiàn miàn","meet",["我们在出口见面吧。","Wǒ men zài chū kǒu jiàn miàn ba.","Let's meet at the exit."]],["出来","Chū lái","to come out"],["右边","Yòu biān","right side",["我在出口右边。","Wǒ zài chū kǒu yòu biān.","I'm to the right of the exit."]]],"episode":"","structure":"一+V₁+就+V₂","examples":[3],"pos":["n.","v.","v.","loc."]},
{"id":"19-09","room":"arrivals","placeId":"airport","location":"飞机场","scene":"到达大厅","title":"哪个是来接你的朋友？","topic":"看起来＋形容词","level":"HSK 3","role":["男生","女生"],"lines":[["哪个是你的朋友？","Nǎ gè shì nǐ de péng you?","Which one is your friend?",0],["那个穿蓝色衣服的。","Nà ge chuān lán sè yī fu de.","The one wearing blue.",1],["他看起来真年轻！","Tā kàn qǐ lái zhēn nián qīng!","He looks so young!",0],["他都三十五岁了！","Tā dōu sān shí wǔ suì le!","He’s already thirty-five!",1],["真的吗？","Zhēn de ma?","Really?",0]],"grammar":["哪个是来接你的朋友？","看起来＋形容词","“看起来”后面接形容词，说看到一个人后的印象。","他看起来真年轻！","Tā kàn qǐ lái zhēn nián qīng! · He looks so young!","他都三十五岁了！","Tā dōu sān shí wǔ suì le! · He’s already thirty-five!"],"practice":{"question":["他____真年轻！","Tā ____ zhēn nián qīng!","He looks so young!"],"opts":[["Kàn qǐ lái",""],["Kàn chū lái",""]]},"opts":["看起来","看出来"],"answer":0,"words":[["接","Jiē","to pick someone up",["我的朋友来接我。","Wǒ de péng you lái jiē wǒ.","My friend is coming to pick me up."]],["朋友","Péng you","friend"],["年轻","Nián qīng","young"],["看起来","Kàn qǐ lái","look"]],"episode":"","structure":"看起来+Adj","examples":[2],"pos":["v.","n.","adj.","v."]},
{"id":"19-10","room":"arrivals","placeId":"airport","location":"飞机场","scene":"到达大厅","title":"等很久了吗？","topic":"就和才表示早晚","level":"HSK 3","role":["女生","朋友","男生"],"lines":[["你等很久了吗？","Nǐ děng hěn jiǔ le ma?","Have you been waiting long?",0],["我两点就到了。","Wǒ liǎng diǎn jiù dào le.","I arrived as early as two.",1],["现在都三点了！","Xiàn zài dōu sān diǎn le!","It’s already three!",2],["不好意思，我们现在才出来。","Bù hǎo yì si, wǒ men xiàn zài cái chū lái.","Sorry, we’ve only just come out.",0],["没事儿！","Méi shìr!","No worries!",1]],"grammar":["等很久了吗？","就和才表示早晚","“就”表示比预想早，“才”表示比预想晚。","不好意思，我们现在才出来。","Bù hǎo yì si, wǒ men xiàn zài cái chū lái. · Sorry, we’ve only just come out.","没事儿！","Méi shìr! · No worries!"],"practice":{"question":["不好意思，我们现在____出来。","Bù hǎo yì si, wǒ men xiàn zài ____ chū lái.","Sorry, we’ve only just come out."],"opts":[["Cái",""],["Jiù",""]]},"opts":["才","就"],"answer":0,"words":[["等","Děng","to wait"],["就","Jiù","right away"],["才","Cái","only just"],["出来","Chū lái","to come out"]],"episode":"","structure":"时间+就+V / 时间+才+V","examples":[1,3],"pos":["v.","adv.","adv.","v."]},
{"id":"19-11","room":"pickupTaxi","placeId":"airport","location":"飞机场","scene":"机场上车点","title":"行李放哪儿？","topic":"把＋物品＋放在＋处所","level":"HSK 3","role":["男生","朋友","女生"],"lines":[["行李放哪儿？","Xíng li fàng nǎr?","Where should the luggage go?",0],["把行李放在后备箱里吧。","Bǎ xíng li fàng zài hòu bèi xiāng lǐ ba.","Put the luggage in the trunk.",1],["把这个包也放进去吗？","Bǎ zhè ge bāo yě fàng jìn qù ma?","Should I put this bag in too?",2],["不用，你拿着吧。","Bú yòng, nǐ ná zhe ba.","No, keep it with you.",1]],"grammar":["行李放哪儿？","把＋物品＋放在＋处所","“放在”后面说清楚物品最后的位置。","把行李放在后备箱里吧。","Bǎ xíng li fàng zài hòu bèi xiāng lǐ ba. · Put the luggage in the trunk.","把这个包也放进去吗？","Bǎ zhè ge bāo yě fàng jìn qù ma? · Should I put this bag in too?"],"practice":{"question":["把行李____后备箱里吧。","Bǎ xíng li ____ hòu bèi xiāng lǐ ba.","Put the luggage in the trunk."],"opts":[["Fàng zài",""],["Fàng jìn",""]]},"opts":["放在","放进"],"answer":0,"words":[["后备箱","Hòu bèi xiāng","car trunk"],["行李","Xíng li","luggage"],["放进去","Fàng jìn qù","to put inside"],["拿着","Ná zhe","to hold on to"]],"episode":"","structure":"把+N+放在+P","examples":[1],"pos":["n.","n.","v.","v.phr."]},
{"id":"20-02","room":"plane","placeId":"plane","location":"飞机","scene":"飞机机舱","title":"飞机上喝点儿什么？","topic":"杯和瓶","level":"HSK 1","role":["空乘","男生","女生"],"lines":[["您想喝点什么？","Nín xiǎng hē diǎn shén me?","What would you like to drink?",0],["我要一杯橙汁。","Wǒ yào yì bēi chéng zhī.","I'd like some orange juice.",1],["您呢？","Nín ne?","And for you?",0],["我要一瓶水。","Wǒ yào yì píng shuǐ.","I'd like a bottle of water.",2],["给您，这是橙汁，这是水。","Gěi nín, zhè shì chéng zhī, zhè shì shuǐ.","Here you go. Here's the orange juice and here's the water.",0],["谢谢！","Xiè xie!","Thank you!",2]],"grammar":["飞机上喝点儿什么？","杯和瓶","倒进杯子里的饮料用“杯”，整瓶送来用“瓶”。听清两位乘客分别要什么。","我要一杯橙汁。","Wǒ yào yì bēi chéng zhī. · I'd like some orange juice.","我要一瓶水。","Wǒ yào yì píng shuǐ. · I'd like a bottle of water."],"practice":{"question":["我要一____橙汁。","Wǒ yào yì ____ chéng zhī.","I'd like some orange juice."],"opts":[["běn",""],["bēi",""]]},"opts":["本","杯"],"answer":1,"words":[["喝","Hē","to drink"],["橙汁","Chéng zhī","orange juice"],["水","Shuǐ","water"],["杯","Bēi","cup"],["瓶","Píng","bottle"]],"episode":"","structure":"一+杯+N / 一+瓶+N","examples":[1,3],"pos":["v.","n.","n.","mw.","mw."]},
{"id":"20-01","room":"plane","placeId":"plane","location":"飞机","scene":"飞机机舱","title":"可以换个座位吗？","topic":"可以……吗","level":"HSK 2","role":["女生","男生"],"lines":[["请问，我可以跟您换个座位吗？","Qǐng wèn, wǒ kě yǐ gēn nín huàn gè zuò wèi ma?","Excuse me, could I switch seats with you?",0],["您坐哪儿？","Nín zuò nǎr?","Where are you sitting?",1],["我坐过道边，我朋友就坐在您旁边。","Wǒ zuò guò dào biān, wǒ péng you jiù zuò zài nín páng biān.","On the aisle. My friend is right next to you.",0],["可以，我正想坐过道边。","Kě yǐ, wǒ zhèng xiǎng zuò guò dào biān.","Sure, I was hoping for an aisle seat.",1]],"grammar":["可以换个座位吗？","可以……吗","用“可以……吗”向对方征求同意。","请问，我可以跟您换个座位吗？","Qǐng wèn, wǒ kě yǐ gēn nín huàn gè zuò wèi ma? · Excuse me, could I switch seats with you?","您坐哪儿？","Nín zuò nǎr? · Where are you sitting?"],"practice":{"question":["请问，我____跟您换个座位吗？","Qǐng wèn, wǒ ____ gēn nín huàn gè zuò wèi ma?","Excuse me, could I switch seats with you?"],"opts":[["Kě yǐ",""],["Yīng gāi",""]]},"opts":["可以","应该"],"answer":0,"words":[["座位","Zuò wèi","seat"],["靠窗","Kào chuāng","by the window",["我想坐靠窗的座位。","Wǒ xiǎng zuò kào chuāng de zuò wèi.","I'd like a window seat."]],["过道","Guò dào","aisle"],["换","Huàn","change"]],"episode":"","structure":"可以+V+吗？","examples":[0],"pos":["n.","v.phr.","n.","v."]},
{"id":"20-03","room":"plane","placeId":"plane","location":"飞机","scene":"飞机机舱","title":"快到了吗？","topic":"快……了","level":"HSK 2","role":["男生","女生"],"lines":[["我们快到了吗？","Wǒ men kuài dào le ma?","Are we almost there?",0],["快到了，你看窗外。","Kuài dào le, nǐ kàn chuāng wài.","Almost. Look out the window.",1],["下面是海吗？","Xià miàn shì hǎi ma?","Is that the sea down there?",0],["是，机场就在海边。","Shì, jī chǎng jiù zài hǎi biān.","Yes, the airport is right by the sea.",1]],"grammar":["快到了吗？","快……了","“快……了”表示事情即将发生。","快到了，你看窗外。","Kuài dào le, nǐ kàn chuāng wài. · Almost. Look out the window.","下面是海吗？","Xià miàn shì hǎi ma? · Is that the sea down there?"],"practice":{"question":["____到了，你看窗外。","____ dào le, nǐ kàn chuāng wài.","Almost. Look out the window."],"opts":[["Kuài",""],["Yǐ jīng",""]]},"opts":["快","已经"],"answer":0,"words":[["到","Dào","to arrive"],["快","Kuài","almost / soon"],["窗外","Chuāng wài","outside the window"],["看见","Kàn jiàn","see",["我看见大海了！","Wǒ kàn jiàn dà hǎi le!","I can see the sea!"]]],"episode":"","structure":"快+V+了","examples":[1],"pos":["v.","adv.","loc.","v."]},
{"id":"20-04","room":"plane","placeId":"plane","location":"飞机","scene":"飞机机舱","title":"该下飞机了","topic":"该＋动词＋了","level":"HSK 3","role":["女生","男生"],"lines":[["醒醒，我们到了！","Xǐng xǐng, wǒ men dào le!","Wake up, we’re here!",0],["这么快？","Zhè me kuài?","So soon?",1],["该下飞机了。","Gāi xià fēi jī le.","It’s time to get off the plane.",0],["我的手机呢？","Wǒ de shǒu jī ne?","Where’s my phone?",1],["在你手上呢！","Zài nǐ shǒu shàng ne!","It’s in your hand!",0]],"grammar":["该下飞机了","该＋动词＋了","“该……了”提醒对方做某事的时间到了。","该下飞机了。","Gāi xià fēi jī le. · It’s time to get off the plane.","我的手机呢？","Wǒ de shǒu jī ne? · Where’s my phone?"],"practice":{"question":["____下飞机了。","____ xià fēi jī le.","It’s time to get off the plane."],"opts":[["Gāi",""],["Gāng",""]]},"opts":["该","刚"],"answer":0,"words":[["该","Gāi","it’s time to"],["醒","Xǐng","wake up"],["手机","Shǒu jī","mobile phone"],["下飞机","Xià fēi jī","to get off the plane"]],"episode":"","structure":"该+V+了","examples":[2],"pos":["modal","v.","n.","v.phr."]},
{"id":"20-05","room":"plane","placeId":"plane","location":"飞机","scene":"飞机机舱","title":"你坐过高铁吗？","topic":"从来没＋动词＋过","level":"HSK 3","role":["小雅","阿泰"],"lines":[["回去的时候，我们坐高铁吧。","Huí qù de shí hou, wǒ men zuò gāo tiě ba.","Let's take the high-speed train back.",0],["我从来没坐过高铁，怎么买票？","Wǒ cóng lái méi zuò guo gāo tiě, zěn me mǎi piào?","I've never taken a high-speed train. How do we buy tickets?",1],["手机上就能买。","Shǒu jī shàng jiù néng mǎi.","We can do it on a phone.",0],["那回去的票你教我买吧。","Nà huí qù de piào nǐ jiào wǒ mǎi ba.","Show me how to buy the return tickets, then.",1]],"grammar":["你坐过高铁吗？","从来没＋动词＋过","“从来没……过”表示到现在一次这样的经历也没有。","我从来没坐过高铁，怎么买票？","Wǒ cóng lái méi zuò guo gāo tiě, zěn me mǎi piào? · I've never taken a high-speed train. How do we buy tickets?","手机上就能买。","Shǒu jī shàng jiù néng mǎi. · We can do it on a phone."],"practice":{"question":["我____坐过高铁，怎么买票？","Wǒ ____ zuò guo gāo tiě, zěn me mǎi piào?","I've never taken a high-speed train. How do we buy tickets?"],"opts":[["Zhèng zài",""],["Cóng lái méi",""]]},"opts":["正在","从来没"],"answer":1,"words":[["高铁","Gāo tiě","high-speed train"],["坐","Zuò","ride"],["从来","Cóng lái","ever (with a negative)"],["回程","Huí chéng","return journey",["回程的票买好了吗？","Huí chéng de piào mǎi hǎo le ma?","Have you bought the return tickets?"]]],"episode":"","structure":"从来没+V+过","examples":[1],"pos":["n.","v.","adv.","n."]},
{"id":"21-01","room":"river","placeId":"river","location":"河边","scene":"河边","title":"河上有桥吗？","topic":"处所＋有＋名词","level":"HSK 1","role":["小雅","玛丽"],"lines":[["我想去河那边。","Wǒ xiǎng qù hé nà biān.","I want to go to the other side of the river.",1],["河上有桥吗？","Hé shang yǒu qiáo ma?","Is there a bridge across the river?",0],["有，你看左边。","Yǒu, nǐ kàn zuǒ bian.","Yes. Look to the left.",1],["看见了，我们走吧。","Kàn jiàn le, wǒ men zǒu ba.","I see it. Let's go.",0]],"grammar":["河上有桥吗？","处所＋有＋名词","“河上有桥吗”问有没有桥。“桥在哪儿”才是问桥的位置。听到回答后，决定往哪边走。","河上有桥吗？","Hé shang yǒu qiáo ma? · Is there a bridge across the river?","有，你看左边。","Yǒu, nǐ kàn zuǒ bian. · Yes. Look to the left."],"practice":{"question":["河上____桥吗？","Hé shang ____ qiáo ma?","Is there a bridge across the river?"],"opts":[["yǒu",""],["zài",""]]},"opts":["有","在"],"answer":0,"words":[["河","Hé","river"],["桥","Qiáo","bridge"],["左边","Zuǒ biān","on the left"],["有","Yǒu","there is"]],"episode":"","structure":"P+有+N","examples":[1],"pos":["n.","n.","loc.","v."]},
{"id":"21-02","room":"fish","placeId":"river","location":"河边","scene":"河边钓鱼","title":"钓到鱼了吗？","topic":"结果补语“到”","level":"HSK 3","role":["女生","男生"],"lines":[["你钓到鱼了吗？","Nǐ diào dào yú le ma?","Have you caught any fish?",0],["还没呢。你呢？","Hái méi ne. Nǐ ne?","Not yet. How about you?",1],["我钓到了一条小鱼。","Wǒ diào dào le yì tiáo xiǎo yú.","I caught a little fish.",0],["快看，你的鱼竿又动了！","Kuài kàn, nǐ de yú gān yòu dòng le!","Look, your fishing rod is moving again!",1]],"grammar":["钓到鱼了吗？","结果补语“到”","“钓”说动作，“钓到”说有了收获。","你钓到鱼了吗？","Nǐ diào dào yú le ma? · Have you caught any fish?","还没呢。你呢？","Hái méi ne. Nǐ ne? · Not yet. How about you?"],"practice":{"question":["你钓____鱼了吗？","Nǐ diào ____ yú le ma?","Have you caught any fish?"],"opts":[["Dào",""],["Zài",""]]},"opts":["到","在"],"answer":0,"words":[["钓","Diào","fish with a rod"],["鱼","Yú","fish"],["条","Tiáo","measure word for fish"],["鱼竿","Yú gān","fishing rod"]],"episode":"","structure":"V+到","examples":[0],"pos":["v.","n.","mw.","n."]},
{"id":"21-03","room":"fish","placeId":"river","location":"河边","scene":"河边钓鱼","title":"一条鱼也没钓到","topic":"一＋量词＋也没＋动词","level":"HSK 3","role":["女生","男生"],"lines":[["你在这儿坐多久了？","Nǐ zài zhèr zuò duō jiǔ le?","How long have you been sitting here?",0],["一个小时了，一条鱼也没钓到。","Yí gè xiǎo shí le, yì tiáo yú yě méi diào dào.","An hour, and I haven't caught a single fish.",1],["要不要换个地方？","Yào bu yào huàn gè dì fāng?","Want to try another spot?",0],["好，去桥那边试试。","Hǎo, qù qiáo nà biān shì shì.","Sure, let's try over by the bridge.",1]],"grammar":["一条鱼也没钓到","一＋量词＋也没＋动词","“一条鱼也没钓到”强调收获为零。","一个小时了，一条鱼也没钓到。","Yí gè xiǎo shí le, yì tiáo yú yě méi diào dào. · An hour, and I haven't caught a single fish.","要不要换个地方？","Yào bu yào huàn gè dì fāng? · Want to try another spot?"],"practice":{"question":["一个小时了，一条鱼____没钓到。","Yí gè xiǎo shí le, yì tiáo yú ____ méi diào dào.","An hour, and I haven't caught a single fish."],"opts":[["Dōu",""],["Yě",""]]},"opts":["都","也"],"answer":1,"words":[["一条","Yì tiáo","one (fish)"],["钓到","Diào dào","catch"],["小时","Xiǎo shí","hour"],["换地方","Huàn dì fāng","change spots",["我们要换地方吗？","Wǒ men yào huàn dì fāng ma?","Should we move to a different spot?"]]],"episode":"","structure":"一+MW+N+也没+V","examples":[1],"pos":["phr.","v.","mw.","v.phr."]},
{"id":"21-04","room":"river","placeId":"river","location":"河边","scene":"河边","title":"你小时候也来这儿吗？","topic":"每次……都……","level":"HSK 3","role":["玛丽","女生"],"lines":[["你怎么知道这条小路？","Nǐ zěn me zhī dào zhè tiáo xiǎo lù?","How do you know this little path?",0],["我小时候就住在附近。","Wǒ xiǎo shí hou jiù zhù zài fù jìn.","I lived nearby as a child.",1],["那你常来河边吗？","Nà nǐ cháng lái hé biān ma?","Did you come to the river often?",0],["对，每次心情不好，我都来这儿走走。","Duì, měi cì xīn qíng bù hǎo, wǒ dōu lái zhèr zǒu zǒu.","Yes, I came for a walk here whenever I felt down.",1]],"grammar":["你小时候也来这儿吗？","每次……都……","每次出现这种情况，都会做同一件事。","对，每次心情不好，我都来这儿走走。","Duì, měi cì xīn qíng bù hǎo, wǒ dōu lái zhèr zǒu zǒu. · Yes, I came for a walk here whenever I felt down.","那你常来河边吗？","Nà nǐ cháng lái hé biān ma? · Did you come to the river often?"],"practice":{"question":["对，每次心情不好，我____来这儿走走。","Duì, měi cì xīn qíng bù hǎo, wǒ ____ lái zhèr zǒu zǒu.","Yes, I came for a walk here whenever I felt down."],"opts":[["Dōu",""],["Gāng",""]]},"opts":["都","刚"],"answer":0,"words":[["小时候","Xiǎo shí hou","childhood"],["河边","Hé biān","riverside"],["散步","Sàn bù","take a walk",["我们去河边散步吧。","Wǒ men qù hé biān sàn bù ba.","Let's go for a walk by the river."]],["心情","Xīn qíng","mood"]],"episode":"","structure":"每次……都……","examples":[3],"pos":["n.","n.","v.","n."]},
{"id":"22-08","room":"trail","placeId":"mountain","location":"山","scene":"山脚","title":"哪条路近？","topic":"A比B＋形容词","level":"HSK 2","role":["女生","男生"],"lines":[["去山顶，哪条路近？","Qù shān dǐng, nǎ tiáo lù jìn?","Which path is shorter to the top?",0],["左边这条路比右边那条近。","Zuǒ bian zhè tiáo lù bǐ yòu bian nà tiáo jìn.","The path on the left is shorter than the one on the right.",1],["那为什么大家都走右边？","Nà wèi shén me dà jiā dōu zǒu yòu bian?","Then why is everyone taking the path on the right?",0],["右边远一点儿，但是好走。","Yòu bian yuǎn yì diǎnr, dàn shì hǎo zǒu.","It's a little longer but easier to walk.",1],["那我们走右边吧。","Nà wǒ men zǒu yòu bian ba.","Let's take the one on the right, then.",0],["好，慢慢走。","Hǎo, màn man zǒu.","Sure, let's take it slow.",1]],"grammar":["哪条路近？","A比B＋形容词","说两条路的长短，用“这条路比那条路近”。说自己的选择，用“走这条路”。","左边这条路比右边那条近。","Zuǒ bian zhè tiáo lù bǐ yòu bian nà tiáo jìn. · The path on the left is shorter than the one on the right.","那为什么大家都走右边？","Nà wèi shén me dà jiā dōu zǒu yòu bian? · Then why is everyone taking the path on the right?"],"practice":{"question":["左边这条路____右边那条近。","Zuǒ bian zhè tiáo lù ____ yòu bian nà tiáo jìn.","The path on the left is shorter than the one on the right."],"opts":[["gēn",""],["bǐ",""]]},"opts":["跟","比"],"answer":1,"words":[["路","Lù","path"],["近","Jìn","shorter in distance"],["远","Yuǎn","far"],["走","Zǒu","walk"]],"episode":"","structure":"A+比+B+Adj","examples":[1],"pos":["n.","adj.","adj.","v."]},
{"id":"22-01","room":"trail","placeId":"mountain","location":"山","scene":"山脚","title":"一边走一边聊","topic":"一边……一边……","level":"HSK 3","role":["女生","男生"],"lines":[["你走得太快了，我跟不上。","Nǐ zǒu de tài kuài le, wǒ gēn bu shàng.","You're walking too fast. I can't keep up.",0],["那咱们慢点儿走。","Nà zán men màn diǎnr zǒu.","Let's slow down, then.",1],["你上次去海边玩得怎么样？","Nǐ shàng cì qù hǎi biān wán de zěn me yàng?","How was your last trip to the seaside?",0],["说来话长，咱们一边走一边聊吧。","Shuō lái huà cháng, zán men yì biān zǒu yì biān liáo ba.","It's a long story. Let's talk as we walk.",1]],"grammar":["一边走一边聊","一边……一边……","两个人走路的同时聊天，用“一边……一边……”。","说来话长，咱们一边走一边聊吧。","Shuō lái huà cháng, zán men yì biān zǒu yì biān liáo ba. · It's a long story. Let's talk as we walk.","你上次去海边玩得怎么样？","Nǐ shàng cì qù hǎi biān wán de zěn me yàng? · How was your last trip to the seaside?"],"practice":{"question":["说来话长，咱们一边走____吧。","Shuō lái huà cháng, zán men yì biān zǒu ____ ba.","It's a long story. Let's talk as we walk."],"opts":[["Zài liáo",""],["Yì biān liáo",""]]},"opts":["再聊","一边聊"],"answer":1,"words":[["爬山","Pá shān","to hike up a mountain",["我周末喜欢爬山。","Wǒ zhōu mò xǐ huan pá shān.","I like to hike on weekends."]],["跟不上","Gēn bu shàng","cannot keep up"],["走","Zǒu","walk"],["聊","Liáo","chat"]],"episode":"","structure":"一边+V₁+一边+V₂","examples":[3],"pos":["v.","v.phr.","v.","v."]},
{"id":"22-02","room":"mountain","placeId":"mountain","location":"山","scene":"半山腰","title":"越爬越累","topic":"越……越……","level":"HSK 3","role":["女生","男生"],"lines":[["你怎么越走越慢了？","Nǐ zěn me yuè zǒu yuè màn le?","Why are you walking slower and slower?",0],["我越爬越累。","Wǒ yuè pá yuè lèi.","The more I climb, the more tired I get.",1],["快到山顶了！","Kuài dào shān dǐng le!","We’re almost at the summit!",0],["你刚才也是这么说的！","Nǐ gāng cái yě shì zhè me shuō de!","That’s what you said earlier!",1]],"grammar":["越爬越累","越……越……","“越”放在两个部分前面，后一种变化跟着前一种变化发生。","我越爬越累。","Wǒ yuè pá yuè lèi. · The more I climb, the more tired I get.","快到山顶了！","Kuài dào shān dǐng le! · We’re almost at the summit!"],"practice":{"question":["我越爬____。","Wǒ yuè pá ____.","The more I climb, the more tired I get."],"opts":[["Yuè lèi",""],["Hěn lèi",""]]},"opts":["越累","很累"],"answer":0,"words":[["爬","Pá","climb"],["慢","Màn","slowly"],["累","Lèi","tired"],["山顶","Shān dǐng","mountaintop"]],"episode":"","structure":"越+V+越+Adj","examples":[1],"pos":["v.","adj.","adj.","n."]},
{"id":"22-03","room":"mountain","placeId":"mountain","location":"山","scene":"半山腰","title":"先坐一会儿吧","topic":"形容词＋得＋具体表现","level":"HSK 3","role":["男生","女生"],"lines":[["休息一下吧。","Xiū xi yí xià ba.","Let’s take a break.",0],["你怎么了？","Nǐ zěn me le?","What’s wrong?",1],["我累得走不动了。","Wǒ lèi de zǒu bu dòng le.","I’m so tired I can’t walk anymore.",0],["那我们坐一会儿吧。","Nà wǒ men zuò yí huìr ba.","Then let’s sit for a while.",1]],"grammar":["先坐一会儿吧","形容词＋得＋具体表现","“得”后面说出具体表现，让人知道有多累。","我累得走不动了。","Wǒ lèi de zǒu bu dòng le. · I’m so tired I can’t walk anymore.","那我们坐一会儿吧。","Nà wǒ men zuò yí huìr ba. · Then let’s sit for a while."],"practice":{"question":["我累____走不动了。","Wǒ lèi ____ zǒu bu dòng le.","I’m so tired I can’t walk anymore."],"opts":[["de",""],["de",""]]},"opts":["得","的"],"answer":0,"words":[["累","Lèi","tired"],["走不动","Zǒu bu dòng","too tired to walk"],["坐","Zuò","ride"],["休息","Xiū xi","to rest"]],"episode":"","structure":"Adj+得+V+不+动","examples":[2],"pos":["adj.","v.phr.","v.","v."]},
{"id":"22-04","room":"mountain","placeId":"mountain","location":"山","scene":"半山腰","title":"选哪张照片？","topic":"量词重叠＋都","level":"HSK 3","role":["女生","男生"],"lines":[["你给我拍了几张？","Nǐ gěi wǒ pāi le jǐ zhāng?","How many photos did you take of me?",0],["五张，你想要哪张？","Wǔ zhāng, nǐ xiǎng yào nǎ zhāng?","Five. Which one do you want?",1],["张张都好看，我选不出来。","Zhāng zhāng dōu hǎo kàn, wǒ xuǎn bu chū lái.","Every one looks great. I can't choose.",0],["那我都发给你。","Nà wǒ dōu fā gěi nǐ.","Then I'll send you all of them.",1]],"grammar":["选哪张照片？","量词重叠＋都","“张张”相当于“每一张”，常跟“都”一起用。","张张都好看，我选不出来。","Zhāng zhāng dōu hǎo kàn, wǒ xuǎn bu chū lái. · Every one looks great. I can't choose.","那我都发给你。","Nà wǒ dōu fā gěi nǐ. · Then I'll send you all of them."],"practice":{"question":["____都好看，我选不出来。","____ dōu hǎo kàn, wǒ xuǎn bu chū lái.","Every one looks great. I can't choose."],"opts":[["Jǐ zhāng",""],["Zhāng zhāng",""]]},"opts":["几张","张张"],"answer":1,"words":[["照片","Zhào piàn","photo",["这张照片很好看。","Zhè zhāng zhào piàn hěn hǎo kàn.","This photo looks great."]],["张","Zhāng","measure word for photos"],["选","Xuǎn","choose"],["发","Fā","send"]],"episode":"","structure":"MW+MW+都+Adj","examples":[2],"pos":["n.","mw.","v.","v."]},
{"id":"22-06","room":"summit","placeId":"mountain","location":"山","scene":"山顶","title":"等一等，先别拍","topic":"处所＋动词＋趋向补语＋了＋数量短语","level":"HSK 3","role":["玛丽","大卫"],"lines":[["站这儿拍一张吧。","Zhàn zhèr pāi yì zhāng ba.","Let's take a photo here.",0],["等一下，后面走过来了两个人。","Děng yí xià, hòu mian zǒu guo lái le liǎng ge rén.","Wait, two people have just walked into the shot behind you.",1],["他们走了，现在可以拍了吗？","Tā men zǒu le, xiàn zài kě yǐ pāi le ma?","They're gone now. Can we take the photo?",0],["可以了，看这边！","Kě yǐ le, kàn zhè biān!","Yes, look this way!",1]],"grammar":["等一等，先别拍","处所＋动词＋趋向补语＋了＋数量短语","“后面走过来了两个人”先交代地点，再说谁进入了画面。这是说话时刚出现的情况。","等一下，后面走过来了两个人。","Děng yí xià, hòu mian zǒu guo lái le liǎng ge rén. · Wait, two people have just walked into the shot behind you.","他们走了，现在可以拍了吗？","Tā men zǒu le, xiàn zài kě yǐ pāi le ma? · They're gone now. Can we take the photo?"],"practice":{"question":["等一下，后面____两个人。","Děng yí xià, hòu mian ____ liǎng ge rén.","Wait, two people have just walked into the shot behind you."],"opts":[["zǒu bu guò qu",""],["zǒu guo lái le",""]]},"opts":["走不过去","走过来了"],"answer":1,"words":[["拍","Pāi","take a photo"],["后面","Hòu miàn","behind"],["走过来","Zǒu guò lái","walk over"],["等","Děng","to wait"]],"episode":"","structure":"P+V+过来+了+Num+MW+N","examples":[1],"pos":["v.","loc.","v.","v."]},
{"id":"22-07","room":"summit","placeId":"mountain","location":"山","scene":"山顶","title":"怎么拍才自然？","topic":"形容词＋地＋动词","level":"HSK 3","role":["小雅","玛丽"],"lines":[["我一看镜头就紧张，怎么办？","Wǒ yí kàn jìng tóu jiù jǐn zhāng, zěn me bàn?","I get nervous when I look at the camera. What should I do?",0],["你先看远处的山，再慢慢地转过来。","Nǐ xiān kàn yuǎn chù de shān, zài màn màn de zhuǎn guò lái.","Look at the mountains in the distance first, then turn around slowly.",1],["这样吗？","Zhè yàng ma?","Like this?",0],["对，这张拍得很自然。","Duì, zhè zhāng pāi de hěn zì rán.","Yes, you look very natural in this photo.",1]],"grammar":["怎么拍才自然？","形容词＋地＋动词","“慢慢地”放在动作前面，说明动作的方式。","你先看远处的山，再慢慢地转过来。","Nǐ xiān kàn yuǎn chù de shān, zài màn màn de zhuǎn guò lái. · Look at the mountains in the distance first, then turn around slowly.","这样吗？","Zhè yàng ma? · Like this?"],"practice":{"question":["你先看远处的山，再慢慢____转过来。","Nǐ xiān kàn yuǎn chù de shān, zài màn màn ____ zhuǎn guò lái.","Look at the mountains in the distance first, then turn around slowly."],"opts":[["de",""],["de",""]]},"opts":["得","地"],"answer":1,"words":[["自然","Zì rán","natural"],["镜头","Jìng tóu","camera lens"],["慢慢","Màn màn","slowly"],["转","Zhuǎn","turn"]],"episode":"","structure":"Adj+地+V","examples":[1],"pos":["adj.","n.","adv.","v."]},
{"id":"22-05","room":"summit","placeId":"mountain","location":"山","scene":"山顶","title":"终于到山顶了","topic":"只要……就……","level":"HSK 3","role":["女生","男生"],"lines":[["我们终于到了！","Wǒ men zhōng yú dào le!","We finally made it!",0],["这里真漂亮！","Zhè lǐ zhēn piào liang!","It’s beautiful here!",1],["只要坚持，就能到山顶。","Zhǐ yào jiān chí, jiù néng dào shān dǐng.","As long as we keep going, we can reach the summit.",0],["下次我们坐缆车吧！","Xià cì wǒ men zuò lǎn chē ba!","Let’s take the cable car next time!",1]],"grammar":["终于到山顶了","只要……就……","“只要”说出足够的条件，后面用“就”说明结果。","只要坚持，就能到山顶。","Zhǐ yào jiān chí, jiù néng dào shān dǐng. · As long as we keep going, we can reach the summit.","下次我们坐缆车吧！","Xià cì wǒ men zuò lǎn chē ba! · Let’s take the cable car next time!"],"practice":{"question":["____坚持，就能到山顶。","____ jiān chí, jiù néng dào shān dǐng.","As long as we keep going, we can reach the summit."],"opts":[["Zhǐ yào",""],["Zhǐ yǒu",""]]},"opts":["只要","只有"],"answer":0,"words":[["终于","Zhōng yú","finally"],["坚持","Jiān chí","to keep going"],["山顶","Shān dǐng","mountaintop"],["缆车","Lǎn chē","cable car"]],"episode":"","structure":"只要……就……","examples":[2],"pos":["adv.","v.","n.","n."]},
{"id":"23-01","room":"railway","placeId":"railway","location":"火车站","scene":"火车站","title":"几点开车？","level":"HSK 1","topic":"几点+V","role":["小雅","大卫"],"lines":[["到火车站了，我们的车几点开？","Dào huǒ chē zhàn le, wǒ men de chē jǐ diǎn kāi?","We’re at the station. When does our train leave?",0],["十点开车。","Shí diǎn kāi chē.","It leaves at ten.",1],["现在几点？","Xiàn zài jǐ diǎn?","What time is it now?",0],["九点半。","Jiǔ diǎn bàn.","Nine thirty.",1]],"words":[["火车站","Huǒ chē zhàn","railway station"],["几点","Jǐ diǎn","what time"],["开车","Kāi chē","depart"],["现在","Xiàn zài","now"]],"grammar":["几点开车？","几点+V","","到火车站了，我们的车几点开？","Dào huǒ chē zhàn le, wǒ men de chē jǐ diǎn kāi? · We’re at the station. When does our train leave?"],"practice":{"question":["到火车站了，我们的车____开？","Dào huǒ chē zhàn le, wǒ men de chē ____ kāi?","We’re at the station. When does our train leave?"],"opts":[["jǐ diǎn",""],["jǐ ge",""]]},"opts":["几点","几个"],"answer":0,"episode":"","structure":"几点+V","examples":[0],"pos":["n.","time","v.","time"]},
{"id":"24-01","room":"platform","placeId":"platform","location":"站台","scene":"站台","title":"从哪个口进？","level":"HSK 2","topic":"从+P+V","role":["大卫","小雅"],"lines":[["我们从哪个检票口进？","Wǒ men cóng nǎ ge jiǎn piào kǒu jìn?","Which ticket gate do we go through?",0],["从二号检票口进。","Cóng èr hào jiǎn piào kǒu jìn.","Go through gate two.",1],["是中间那个吗？","Shì zhōng jiān nà ge ma?","Is it the one in the middle?",0],["对，我们走吧。","Duì, wǒ men zǒu ba.","Yes, let’s go.",1]],"words":[["检票口","Jiǎn piào kǒu","ticket gate"],["二号","Èr hào","number two"],["中间","Zhōng jiān","middle"],["进","Jìn","enter"]],"grammar":["从哪个口进？","从+P+V","","从二号检票口进。","Cóng èr hào jiǎn piào kǒu jìn. · Go through gate two."],"practice":{"question":["____二号检票口进。","____ èr hào jiǎn piào kǒu jìn.","Go through gate two."],"opts":[["Bǎ",""],["Cóng",""]]},"opts":["把","从"],"answer":1,"episode":"","structure":"从+P+V","examples":[1],"pos":["n.","phr.","loc.","v."]},
{"id":"25-01","room":"sea","placeId":"sea","location":"海边","scene":"海边","title":"你看见那条船了吗？","level":"HSK 2","topic":"V+见","role":["大卫","小雅"],"lines":[["你看见海上那条船了吗？","Nǐ kàn jiàn hǎi shang nà tiáo chuán le ma?","Can you see that boat out at sea?",0],["哪儿？","Nǎr?","Where?",1],["就在前面，白色的那条。","Jiù zài qián miàn, bái sè de nà tiáo.","Straight ahead, the white one.",0],["我看见了！","Wǒ kàn jiàn le!","I see it now!",1]],"words":[["海","Hǎi","sea"],["船","Chuán","boat"],["看见","Kàn jiàn","see"],["白色","Bái sè","white"]],"grammar":["你看见那条船了吗？","V+见","","我看见了！","Wǒ kàn jiàn le! · I see it now!"],"practice":{"question":["我看____了！","Wǒ kàn ____ le!","I see it now!"],"opts":[["zhe",""],["jiàn",""]]},"opts":["着","见"],"answer":1,"episode":"","structure":"V+见","examples":[3],"pos":["n.","n.","v.","n."]},
{"id":"26-01","room":"beach","placeId":"beach","location":"沙滩","scene":"沙滩","title":"去伞下坐一会儿吧","level":"HSK 2","topic":"V+一会儿","role":["小雅","大卫"],"lines":[["沙滩上太热了。","Shā tān shang tài rè le.","It’s so hot on the beach.",0],["去伞下坐一会儿吧。","Qù sǎn xià zuò yí huìr ba.","Let’s sit under the umbrella for a bit.",1],["那儿只有一把椅子。","Nàr zhǐ yǒu yì bǎ yǐ zi.","There’s only one chair there.",0],["你坐吧，我去海边走一会儿。","Nǐ zuò ba, wǒ qù hǎi biān zǒu yí huìr.","You take the chair. I’ll walk along the shore for a bit.",1]],"words":[["沙滩","Shā tān","beach"],["热","Rè","hot"],["伞","Sǎn","umbrella"],["一会儿","Yí huìr","a little while"],["椅子","Yǐ zi","chair"]],"grammar":["去伞下坐一会儿吧","V+一会儿","","去伞下坐一会儿吧。","Qù sǎn xià zuò yí huìr ba. · Let’s sit under the umbrella for a bit."],"practice":{"question":["去伞下坐____吧。","Qù sǎn xià zuò ____ ba.","Let’s sit under the umbrella for a bit."],"opts":[["yì bǎ",""],["yí huìr",""]]},"opts":["一把","一会儿"],"answer":1,"episode":"","structure":"V+一会儿","examples":[1],"pos":["n.","adj.","n.","time","n."]},
{"id":"27-01","room":"zoo","placeId":"zoo","location":"动物园","scene":"动物园","title":"长颈鹿在哪儿？","level":"HSK 1","topic":"S + 在 + V + O","role":["玛丽","阿泰"],"lines":[["长颈鹿在哪儿？","Cháng jǐng lù zài nǎr？","Where are the giraffes?",0],["在那边的树下。","Zài nà biān de shù xià。","Under the tree over there.",1],["你看，小长颈鹿在吃什么？","Nǐ kàn， xiǎo cháng jǐng lù zài chī shén me？","Look, what’s the baby giraffe eating?",0],["它在吃树叶。","Tā zài chī shù yè。","It’s eating leaves.",1]],"words":[["长颈鹿","Cháng jǐng lù","giraffe"],["那边","Nà biān","over there"],["吃","Chī","eat"],["树叶","Shù yè","leaves"]],"grammar":["长颈鹿在哪儿？","S + 在 + V + O","","它在吃树叶。","Tā zài chī shù yè。 · It’s eating leaves."],"practice":{"question":["它____吃树叶。","Tā ____ chī shù yè。","It’s eating leaves."],"opts":[["hěn",""],["zài",""]]},"opts":["很","在"],"answer":1,"episode":"","structure":"S + 在 + V + O","examples":[3],"pos":["n.","pron.","v.","n."]},
{"id":"27-02","room":"circus","placeId":"zoo","location":"动物园","scene":"马戏团","title":"马戏几点开始？","level":"HSK 2","topic":"还 + 有 + Num + M","role":["阿泰","玛丽"],"lines":[["马戏几点开始？","Mǎ xì jǐ diǎn kāi shǐ？","What time does the circus show start?",0],["三点半。","Sān diǎn bàn。","At half past three.",1],["现在几点了？","Xiàn zài jǐ diǎn le？","What time is it now?",0],["三点二十，还有十分钟。","Sān diǎn èr shí， hái yǒu shí fēn zhōng。","It’s 3:20. We have ten minutes left.",1],["我们先进去吧。","Wǒ men xiān jìn qù ba。","Let’s go inside first.",0],["好，入口在那边。","Hǎo， rù kǒu zài nà biān。","Okay, the entrance is over there.",1]],"words":[["马戏","Mǎ xì","circus show"],["半","Bàn","half"],["分钟","Fēn zhōng","minute"],["入口","Rù kǒu","entrance"]],"grammar":["马戏几点开始？","还 + 有 + Num + M","","三点二十，还有十分钟。","Sān diǎn èr shí， hái yǒu shí fēn zhōng。 · It’s 3:20. We have ten minutes left."],"practice":{"question":["三点二十，____十分钟。","Sān diǎn èr shí， ____ shí fēn zhōng。","It’s 3:20. We have ten minutes left."],"opts":[["hái yǒu",""],["hái zài",""]]},"opts":["还有","还在"],"answer":0,"episode":"","structure":"还 + 有 + Num + M","examples":[3],"pos":["n.","num.","m.","n."]},
{"id":"28-01","room":"gym","placeId":"gym","location":"健身房","scene":"健身房","title":"跑步机怎么用？","level":"HSK 3","topic":"先 + V₁ …，再 + V₂ …","role":["小雅","大卫"],"lines":[["这台跑步机怎么用？","Zhè tái pǎo bù jī zěn me yòng？","How do I use this treadmill?",0],["先按这个绿键，再调速度。","Xiān àn zhè ge lǜ jiàn， zài tiáo sù dù。","Press this green button first, then adjust the speed.",1],["怎么调慢一点儿？","Zěn me tiáo màn yì diǎnr？","How do I slow it down?",0],["按这个减号。","Àn zhè ge jiǎn hào。","Press the minus button.",1],["你今天跑多久？","Nǐ jīn tiān pǎo duō jiǔ？","How long are you running today?",0],["我跑二十分钟。","Wǒ pǎo èr shí fēn zhōng。","I’m running for twenty minutes.",1]],"words":[["跑步机","Pǎo bù jī","treadmill"],["按","Àn","press"],["调","Tiáo","adjust"],["速度","Sù dù","speed"],["减号","Jiǎn hào","minus sign"]],"grammar":["跑步机怎么用？","先 + V₁ …，再 + V₂ …","","先按这个绿键，再调速度。","Xiān àn zhè ge lǜ jiàn， zài tiáo sù dù。 · Press this green button first, then adjust the speed."],"practice":{"question":["先按这个绿键，____调速度。","Xiān àn zhè ge lǜ jiàn， ____ tiáo sù dù。","Press this green button first, then adjust the speed."],"opts":[["yòu",""],["zài",""]]},"opts":["又","再"],"answer":1,"episode":"","structure":"先 + V₁ …，再 + V₂ …","examples":[1],"pos":["n.","v.","v.","n.","n."]},
{"id":"29-01","room":"museum","placeId":"museum","location":"博物馆","scene":"博物馆","title":"这里可以拍照吗？","level":"HSK 2","topic":"S + 可以 + V + 吗？","role":["玛丽","阿泰"],"lines":[["这里可以拍照吗？","Zhè lǐ kě yǐ pāi zhào ma？","Can we take photos here?",0],["可以，别开闪光灯。","Kě yǐ， bié kāi shǎn guāng dēng。","Yes, but leave the flash off.",1],["帮我拍一张吧。","Bāng wǒ pāi yì zhāng ba。","Could you take a photo of me?",0],["你想站在哪儿？","Nǐ xiǎng zhàn zài nǎr？","Where do you want to stand?",1],["我想站在恐龙旁边。","Wǒ xiǎng zhàn zài kǒng lóng páng biān。","I’d like to stand next to the dinosaur.",0],["好，看这边。","Hǎo， kàn zhè biān。","Okay, look this way.",1]],"words":[["可以","Kě yǐ","may"],["拍照","Pāi zhào","take a photo"],["闪光灯","Shǎn guāng dēng","flash"],["恐龙","Kǒng lóng","dinosaur"],["旁边","Páng biān","beside"]],"grammar":["这里可以拍照吗？","S + 可以 + V + 吗？","","这里可以拍照吗？","Zhè lǐ kě yǐ pāi zhào ma？ · Can we take photos here?"],"practice":{"question":["这里____拍照吗？","Zhè lǐ ____ pāi zhào ma？","Can we take photos here?"],"opts":[["kě yǐ",""],["hěn",""]]},"opts":["可以","很"],"answer":0,"episode":"","structure":"S + 可以 + V + 吗？","examples":[0],"pos":["v.","v.","n.","n.","n."]}
];

scenes.push({id:'park',zh:'公园',en:'Park',icon:'⛲',color:'#c1ebd6',roof:'#378775',pos:[0,-15],level:'HSK 1 / 2',topic:'喷泉旁边见 · 公园里有什么？'});
ecCourses.push(...[
 {
  "id": "19-15",
  "placeId": "airport",
  "room": "techo",
  "scene": "柬埔寨德崇国际机场大厅",
  "location": "飞机场",
  "title": "问询处在哪儿？",
  "level": "HSK 2",
  "role": [
   "玛丽",
   "阿泰"
  ],
  "words": [
   [
    "大厅",
    "Dà tīng",
    "hall"
   ],
   [
    "佛像",
    "Fó xiàng",
    "Buddha statue"
   ],
   [
    "问询处",
    "Wèn xún chù",
    "information desk"
   ],
   [
    "后面",
    "Hòu miàn",
    "behind"
   ],
   [
    "换钱",
    "Huàn qián",
    "exchange money"
   ]
  ],
  "lines": [
   [
    "德崇国际机场的大厅真大！",
    "Dé chóng guó jì jī chǎng de dà tīng zhēn dà！",
    "The hall at Techo International Airport is huge!",
    0
   ],
   [
    "你看，中间有一尊佛像。",
    "Nǐ kàn， zhōng jiān yǒu yì zūn fó xiàng。",
    "Look, there’s a Buddha statue in the middle.",
    1
   ],
   [
    "我想换钱，问询处在哪儿？",
    "Wǒ xiǎng huàn qián， wèn xún chù zài nǎr？",
    "I want to exchange money. Where’s the information desk?",
    0
   ],
   [
    "问询处在佛像后面。",
    "Wèn xún chù zài fó xiàng hòu miàn。",
    "The information desk is behind the statue.",
    1
   ],
   [
    "我们去问问吧。",
    "Wǒ men qù wèn wèn ba。",
    "Let’s go ask.",
    0
   ],
   [
    "好，往这边走。",
    "Hǎo， wǎng zhè biān zǒu。",
    "Okay, this way.",
    1
   ]
  ],
  "pos": [
   "n.",
   "n.",
   "n.",
   "方位词",
   "v."
  ],
  "grammar": [
   "问询处在哪儿？",
   "地点 + 在 + 参照物 + 方位词",
   "",
   "问询处在佛像后面。",
   "Wèn xún chù zài fó xiàng hòu miàn。 · The information desk is behind the statue."
  ],
  "structure": "地点 + 在 + 参照物 + 方位词",
  "topic": "地点 + 在 + 参照物 + 方位词",
  "examples": [
   3
  ],
  "practice": {
   "question": [
    "问询处在佛像____。",
    "Wèn xún chù zài fó xiàng ____ 。",
    "The information desk is behind the statue."
   ],
   "opts": [
    [
     "Hòu miàn",
     ""
    ],
    [
     "Shí hòu",
     ""
    ]
   ]
  },
  "opts": [
   "后面",
   "时候"
  ],
  "answer": 0,
  "episode": ""
 },
 {
  "id": "25-02",
  "placeId": "sea",
  "room": "cruise",
  "scene": "邮轮甲板",
  "location": "海边",
  "title": "你看见海豚了吗？",
  "level": "HSK 2",
  "role": [
   "玛丽",
   "阿泰"
  ],
  "words": [
   [
    "邮轮",
    "Yóu lún",
    "cruise ship"
   ],
   [
    "甲板",
    "Jiǎ bǎn",
    "deck"
   ],
   [
    "海豚",
    "Hǎi tún",
    "dolphin"
   ],
   [
    "看见",
    "Kàn jiàn",
    "see"
   ],
   [
    "救生圈",
    "Jiù shēng quān",
    "lifebuoy"
   ]
  ],
  "lines": [
   [
    "我们去邮轮的甲板上看看吧。",
    "Wǒ men qù yóu lún de jiǎ bǎn shàng kàn kàn ba。",
    "Let’s go out on the cruise ship’s deck.",
    0
   ],
   [
    "好，站在救生圈旁边吧。",
    "Hǎo， zhàn zài jiù shēng quān páng biān ba。",
    "Sure, let’s stand by the lifebuoy.",
    1
   ],
   [
    "你看见海豚了吗？",
    "Nǐ kàn jiàn hǎi tún le ma？",
    "Did you see the dolphins?",
    0
   ],
   [
    "看见了，有两只！",
    "Kàn jiàn le， yǒu liǎng zhī！",
    "Yes, there are two!",
    1
   ],
   [
    "它们在哪儿？",
    "Tā men zài nǎr？",
    "Where are they?",
    0
   ],
   [
    "在左边，刚跳出水面！",
    "Zài zuǒ biān， gāng tiào chū shuǐ miàn！",
    "On the left. They just jumped out of the water!",
    1
   ]
  ],
  "pos": [
   "n.",
   "n.",
   "n.",
   "v.",
   "n."
  ],
  "grammar": [
   "你看见海豚了吗？",
   "主语 + 动词 + 见 + 宾语 + 了吗？",
   "",
   "你看见海豚了吗？",
   "Nǐ kàn jiàn hǎi tún le ma？ · Did you see the dolphins?"
  ],
  "structure": "主语 + 动词 + 见 + 宾语 + 了吗？",
  "topic": "主语 + 动词 + 见 + 宾语 + 了吗？",
  "examples": [
   2
  ],
  "practice": {
   "question": [
    "你____海豚了吗？",
    "Nǐ ____ Hǎi tún le ma？",
    "Did you see the dolphins?"
   ],
   "opts": [
    [
     "Kàn shū",
     ""
    ],
    [
     "Kàn jiàn",
     ""
    ]
   ]
  },
  "opts": [
   "看书",
   "看见"
  ],
  "answer": 1,
  "episode": ""
 },
 {
  "id": "13-14",
  "placeId": "apartment",
  "room": "cook",
  "scene": "公寓厨房 · 厨具",
  "location": "公寓",
  "title": "锅放在哪儿？",
  "level": "HSK 2",
  "role": [
   "玛丽",
   "阿泰"
  ],
  "words": [
   [
    "锅",
    "Guō",
    "pot"
   ],
   [
    "厨房",
    "Chú fáng",
    "kitchen"
   ],
   [
    "冰箱",
    "Bīng xiāng",
    "refrigerator"
   ],
   [
    "旁边",
    "Páng biān",
    "beside"
   ],
   [
    "菜刀",
    "Cài dāo",
    "kitchen knife"
   ],
   [
    "砧板",
    "Zhēn bǎn",
    "cutting board"
   ]
  ],
  "lines": [
   [
    "我想做饭，锅放在哪儿？",
    "Wǒ xiǎng zuò fàn， guō fàng zài nǎr？",
    "I want to cook. Where’s the pot?",
    0
   ],
   [
    "锅在厨房的架子上。",
    "Guō zài chú fáng de jià zi shàng。",
    "The pot is on the kitchen shelf.",
    1
   ],
   [
    "菜刀和砧板呢？",
    "Cài dāo hé zhēn bǎn ne？",
    "How about the knife and cutting board?",
    0
   ],
   [
    "都在冰箱旁边。",
    "Dōu zài bīng xiāng páng biān。",
    "Both are next to the fridge.",
    1
   ],
   [
    "你能帮我洗菜吗？",
    "Nǐ néng bāng wǒ xǐ cài ma？",
    "Could you wash the vegetables for me?",
    0
   ],
   [
    "当然可以。",
    "Dāng rán kě yǐ。",
    "Of course.",
    1
   ]
  ],
  "pos": [
   "n.",
   "n.",
   "n.",
   "方位词",
   "n.",
   "n."
  ],
  "grammar": [
   "锅放在哪儿？",
   "物品 + 在 + 地点 + 方位词",
   "",
   "都在冰箱旁边。",
   "Dōu zài bīng xiāng páng biān。 · Both are next to the fridge."
  ],
  "structure": "物品 + 在 + 地点 + 方位词",
  "topic": "物品 + 在 + 地点 + 方位词",
  "examples": [
   3
  ],
  "practice": {
   "question": [
    "都在冰箱____。",
    "Dōu zài bīng xiāng ____ 。",
    "Both are next to the fridge."
   ],
   "opts": [
    [
     "Páng biān",
     ""
    ],
    [
     "Duō jiǔ",
     ""
    ]
   ]
  },
  "opts": [
   "旁边",
   "多久"
  ],
  "answer": 0,
  "episode": ""
 },
 {
  "id": "30-01",
  "placeId": "park",
  "room": "park",
  "scene": "喷泉广场",
  "location": "公园",
  "title": "我们在哪儿见？",
  "level": "HSK 1",
  "role": [
   "玛丽",
   "阿泰"
  ],
  "words": [
   [
    "公园",
    "Gōng yuán",
    "park"
   ],
   [
    "喷泉",
    "Pēn quán",
    "fountain"
   ],
   [
    "见",
    "Jiàn",
    "meet"
   ],
   [
    "旁边",
    "Páng biān",
    "next to"
   ],
   [
    "下午",
    "Xià wǔ",
    "afternoon"
   ]
  ],
  "lines": [
   [
    "下午去公园吗？",
    "Xià wǔ qù gōng yuán ma？",
    "Shall we go to the park this afternoon?",
    0
   ],
   [
    "好啊，几点去？",
    "Hǎo a， jǐ diǎn qù？",
    "Sure. What time?",
    1
   ],
   [
    "三点。我们在哪儿见？",
    "Sān diǎn。 wǒ men zài nǎr jiàn？",
    "At three. Where shall we meet?",
    0
   ],
   [
    "我们在喷泉旁边见。",
    "Wǒ men zài pēn quán páng biān jiàn。",
    "Let’s meet by the fountain.",
    1
   ],
   [
    "好，下午三点见！",
    "Hǎo， xià wǔ sān diǎn jiàn！",
    "Great, see you at three!",
    0
   ],
   [
    "一会儿见！",
    "Yí huìr jiàn！",
    "See you soon!",
    1
   ]
  ],
  "pos": [
   "n.",
   "n.",
   "v.",
   "方位词",
   "n."
  ],
  "grammar": [
   "我们在哪儿见？",
   "主语 + 在 + 地点 + 动词",
   "",
   "我们在喷泉旁边见。",
   "Wǒ men zài pēn quán páng biān jiàn。 · Let’s meet by the fountain."
  ],
  "structure": "主语 + 在 + 地点 + 动词",
  "topic": "主语 + 在 + 地点 + 动词",
  "examples": [
   3
  ],
  "practice": {
   "question": [
    "我们____喷泉旁边见。",
    "Wǒ men ____ Pēn quán páng biān jiàn。",
    "Let’s meet by the fountain."
   ],
   "opts": [
    [
     "Hěn",
     ""
    ],
    [
     "Zài",
     ""
    ]
   ]
  },
  "opts": [
   "很",
   "在"
  ],
  "answer": 1,
  "episode": ""
 },
 {
  "id": "30-02",
  "placeId": "park",
  "room": "park",
  "scene": "公园散步",
  "location": "公园",
  "title": "公园里有什么？",
  "level": "HSK 2",
  "role": [
   "玛丽",
   "阿泰"
  ],
  "words": [
   [
    "散步",
    "Sàn bù",
    "take a walk"
   ],
   [
    "花",
    "Huā",
    "flower"
   ],
   [
    "树",
    "Shù",
    "tree"
   ],
   [
    "长椅",
    "Cháng yǐ",
    "bench"
   ],
   [
    "休息",
    "Xiū xi",
    "rest"
   ]
  ],
  "lines": [
   [
    "你常来公园散步吗？",
    "Nǐ cháng lái gōng yuán sàn bù ma？",
    "Do you often take walks here?",
    0
   ],
   [
    "对，这里有很多花。",
    "Duì， zhè lǐ yǒu hěn duō huā。",
    "Yes, there are lots of flowers here.",
    1
   ],
   [
    "走累了，我们休息一下吧。",
    "Zǒu lèi le， wǒ men xiū xi yí xià ba。",
    "I’m tired. Let’s take a break.",
    0
   ],
   [
    "树下有一张长椅。",
    "Shù xià yǒu yì zhāng cháng yǐ。",
    "There’s a bench under the tree.",
    1
   ],
   [
    "我们去那儿坐吧。",
    "Wǒ men qù nàr zuò ba。",
    "Let’s sit there.",
    0
   ],
   [
    "好，还能看喷泉。",
    "Hǎo， hái néng kàn pēn quán。",
    "Good, we can see the fountain too.",
    1
   ]
  ],
  "pos": [
   "v.",
   "n.",
   "n.",
   "n.",
   "v."
  ],
  "grammar": [
   "公园里有什么？",
   "地点 + 有 + 数量 + 名词",
   "",
   "树下有一张长椅。",
   "Shù xià yǒu yì zhāng cháng yǐ。 · There’s a bench under the tree."
  ],
  "structure": "地点 + 有 + 数量 + 名词",
  "topic": "地点 + 有 + 数量 + 名词",
  "examples": [
   3
  ],
  "practice": {
   "question": [
    "树下____一张长椅。",
    "Shù xià ____ Yì zhāng cháng yǐ。",
    "There’s a bench under the tree."
   ],
   "opts": [
    [
     "Yǒu",
     ""
    ],
    [
     "Shì de",
     ""
    ]
   ]
  },
  "opts": [
   "有",
   "是的"
  ],
  "answer": 0,
  "episode": ""
 },
 {
  "id": "23-02",
  "placeId": "railway",
  "room": "railway",
  "scene": "火车站门口",
  "location": "火车站",
  "title": "现在几点了？",
  "level": "HSK 1",
  "role": [
   "玛丽",
   "阿泰"
  ],
  "words": [
   [
    "现在",
    "Xiàn zài",
    "now"
   ],
   [
    "几点",
    "Jǐ diǎn",
    "what time"
   ],
   [
    "半",
    "Bàn",
    "half"
   ],
   [
    "分钟",
    "Fēn zhōng",
    "minute"
   ],
   [
    "开",
    "Kāi",
    "leave"
   ]
  ],
  "lines": [
   [
    "现在几点了？",
    "Xiàn zài jǐ diǎn le？",
    "What time is it now?",
    0
   ],
   [
    "现在八点半。",
    "Xiàn zài bā diǎn bàn。",
    "It’s eight thirty.",
    1
   ],
   [
    "火车几点开？",
    "Huǒ chē jǐ diǎn kāi？",
    "When does the train leave?",
    0
   ],
   [
    "九点开，还有三十分钟。",
    "Jiǔ diǎn kāi， hái yǒu sān shí fēn zhōng。",
    "At nine. There are thirty minutes left.",
    1
   ],
   [
    "我们进去吧。",
    "Wǒ men jìn qù ba。",
    "Let’s go in.",
    0
   ],
   [
    "好，走吧。",
    "Hǎo， zǒu ba。",
    "Okay, let’s go.",
    1
   ]
  ],
  "pos": [
   "n.",
   "疑问短语",
   "数词",
   "n.",
   "v."
  ],
  "grammar": [
   "现在几点了？",
   "现在 + 数字 + 点 + 半",
   "",
   "现在八点半。",
   "Xiàn zài bā diǎn bàn。 · It’s eight thirty."
  ],
  "structure": "现在 + 数字 + 点 + 半",
  "topic": "现在 + 数字 + 点 + 半",
  "examples": [
   1
  ],
  "practice": {
   "question": [
    "现在八点____。",
    "Xiàn zài bā diǎn ____ 。",
    "It’s eight thirty."
   ],
   "opts": [
    [
     "Gè",
     ""
    ],
    [
     "Bàn",
     ""
    ]
   ]
  },
  "opts": [
   "个",
   "半"
  ],
  "answer": 1,
  "episode": ""
 },
 {
  "id": "24-02",
  "placeId": "platform",
  "room": "coach",
  "scene": "火车里 · 选座",
  "location": "站台",
  "title": "你想坐哪儿？",
  "level": "HSK 2",
  "role": [
   "玛丽",
   "阿泰"
  ],
  "words": [
   [
    "车厢",
    "Chē xiāng",
    "carriage"
   ],
   [
    "第一",
    "Dì yī",
    "first"
   ],
   [
    "第二排",
    "Dì èr pái",
    "second row"
   ],
   [
    "靠窗",
    "Kào chuāng",
    "by the window"
   ],
   [
    "过道",
    "Guò dào",
    "aisle"
   ]
  ],
  "lines": [
   [
    "我们的座位在哪儿？",
    "Wǒ men de zuò wèi zài nǎr？",
    "Where are our seats?",
    0
   ],
   [
    "在第一节车厢的第二排。",
    "Zài dì yī jié chē xiāng de dì èr pái。",
    "In the second row of the first carriage.",
    1
   ],
   [
    "你想坐哪儿？",
    "Nǐ xiǎng zuò nǎr？",
    "Where would you like to sit?",
    0
   ],
   [
    "我想坐靠窗的座位。",
    "Wǒ xiǎng zuò kào chuāng de zuò wèi。",
    "I’d like the window seat.",
    1
   ],
   [
    "那我坐靠过道的座位。",
    "Nà wǒ zuò kào guò dào de zuò wèi。",
    "Then I’ll take the aisle seat.",
    0
   ],
   [
    "好，行李放在上面吧。",
    "Hǎo， xíng li fàng zài shàng miàn ba。",
    "Okay, let’s put the luggage above.",
    1
   ]
  ],
  "pos": [
   "n.",
   "序数词",
   "数量短语",
   "短语",
   "n."
  ],
  "grammar": [
   "你想坐哪儿？",
   "第 + 数字 + 量词",
   "",
   "在第一节车厢的第二排。",
   "Zài dì yī jié chē xiāng de dì èr pái。 · In the second row of the first carriage."
  ],
  "structure": "第 + 数字 + 量词",
  "topic": "第 + 数字 + 量词",
  "examples": [
   1
  ],
  "practice": {
   "question": [
    "在第一节车厢的____。",
    "Zài dì yī jié chē xiāng de ____ 。",
    "In the second row of the first carriage."
   ],
   "opts": [
    [
     "Dì èr pái",
     ""
    ],
    [
     "Liǎng gè",
     ""
    ]
   ]
  },
  "opts": [
   "第二排",
   "两个"
  ],
  "answer": 0,
  "episode": ""
 },
 {
  "id": "15-11",
  "placeId": "hotel",
  "room": "lift",
  "scene": "酒店电梯",
  "location": "酒店",
  "title": "您去几楼？",
  "level": "HSK 1",
  "role": [
   "玛丽",
   "阿泰"
  ],
  "words": [
   [
    "电梯",
    "Diàn tī",
    "elevator"
   ],
   [
    "几楼",
    "Jǐ lóu",
    "which floor"
   ],
   [
    "八楼",
    "Bā lóu",
    "eighth floor"
   ],
   [
    "按",
    "Àn",
    "press"
   ]
  ],
  "lines": [
   [
    "电梯来了，请进。",
    "Diàn tī lái le， qǐng jìn。",
    "The elevator is here. Please go ahead.",
    0
   ],
   [
    "谢谢，您去几楼？",
    "Xiè xiè， nín qù jǐ lóu？",
    "Thanks. What floor are you going to?",
    1
   ],
   [
    "我去八楼。",
    "Wǒ qù bā lóu。",
    "I’m going to the eighth floor.",
    0
   ],
   [
    "我帮您按八楼。",
    "Wǒ bāng nín àn bā lóu。",
    "I’ll press eight for you.",
    1
   ],
   [
    "谢谢，您呢？",
    "Xiè xiè， nín ne？",
    "Thank you. And you?",
    0
   ],
   [
    "我去十二楼。",
    "Wǒ qù shí èr lóu。",
    "I’m going to the twelfth floor.",
    1
   ]
  ],
  "pos": [
   "n.",
   "疑问短语",
   "数量短语",
   "v."
  ],
  "grammar": [
   "您去几楼？",
   "主语 + 去 + 数字 + 楼",
   "",
   "我去八楼。",
   "Wǒ qù bā lóu。 · I’m going to the eighth floor."
  ],
  "structure": "主语 + 去 + 数字 + 楼",
  "topic": "主语 + 去 + 数字 + 楼",
  "examples": [
   2
  ],
  "practice": {
   "question": [
    "我去____。",
    "Wǒ qù ____ 。",
    "I’m going to the eighth floor."
   ],
   "opts": [
    [
     "Bā suì",
     ""
    ],
    [
     "Bā lóu",
     ""
    ]
   ]
  },
  "opts": [
   "八岁",
   "八楼"
  ],
  "answer": 1,
  "episode": ""
 }
]);

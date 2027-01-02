// Photos and watercolours from 水果特辑. The numbers refer to the source media.
const fruitFeature = [
 ['常见水果',`苹果/apple/98 158
香蕉/banana/99 157
西瓜/watermelon/78 194
草莓/strawberry/85
葡萄/grapes/16 173
橙子/orange/92 192
梨子/pear/93 160
桃子/peach/24 169
橘子/mandarin/90 91
樱桃/cherry/110 161
蓝莓/blueberry/84 155
猕猴桃/kiwifruit/83 190/奇异果
柚子/pomelo/88 89 183
柠檬/lemon/114 150
哈密瓜/Hami melon/77
甜瓜/melon/74 75 76/香瓜`],
 ['热带水果',`芒果/mango/50 171
青芒果/green mango/49 176
榴莲/durian/51 204
火龙果/dragon fruit/44 45 46 168 200
菠萝/pineapple/53
椰子/coconut/54 55 159 214
木瓜/papaya/79 178 198
荔枝/lychee/27 177
龙眼/longan/28 29/桂圆
山竹/mangosteen/80 167 179
菠萝蜜/jackfruit/52 211
百香果/passion fruit/41 181
红毛丹/rambutan/26
番石榴/guava/68 69 202/芭乐
莲雾/wax apple/70
杨桃/star fruit/25 170
牛油果/avocado/47 154 221
释迦果/sugar apple/48 220
蛇皮果/snake fruit/42 43 205
酸角/tamarind/1 207 215`],
 ['果园采摘',`青提/green grapes/17 18 174
红枣/red date/5
青枣/green jujube/4
冬枣/winter jujube/7
杨梅/Chinese bayberry/19
西梅/prune plum/20 21
李子/plum/22 186
杏儿/apricot/23
无花果/fig/40 213
枇杷/loquat/65
石榴/pomegranate/67 166
桑葚/mulberry/81 82 175
柿子/persimmon/64 209
橄榄/olive/12 13 14 15
小番茄/cherry tomato/94/圣女果
番茄/tomato/95 96/西红柿`],
 ['特色果蔬',`甘蔗/sugar cane/2 3
核桃/walnut/6 163
余甘果/Indian gooseberry/8/油甘果
酸扁果/tart fruit/9 10
羊角果/horn-shaped fruit/11
龙贡果/langsat/30 31 32
蛋黄果/canistel/33 34
黄金果/golden fruit/35
牛奶果/star apple/36
燕窝果/yellow dragon fruit/37
人心果/sapodilla/38
人参果/pepino melon/39
亚达子/attap seed/56 57
海底椰/sea coconut/58 59 60 61
雪莲果/yacón/62
凉薯/jicama/63/地瓜
枇杷芒/marian plum/66
恶魔果/devil fruit/71 72 73
槟榔/areca nut/86 87`]
].flatMap(([category,data])=>data.split('\n').map(line=>{
 const [z,en,pics,alias]=line.split('/');
 return [z,en,'',pics.split(' '),alias,category]
}));

// Pin a word to the visible object, its zoomed inset or the speaker using it.
const lifePoints=(()=>{
 let layer;
 function clear(){layer?.replaceChildren()}
 function render(pin,slots=[],frame){
  clear();
  if(!active||!(page<0))return;
  if(!layer){layer=document.createElement('div');layer.id='lifePoints';sceneCan.parentElement.append(layer)}
  const l=active,i=l.words.length+page,W=sceneCan.clientWidth,H=sceneCan.clientHeight;
  const [w]=l.words[i],prop=wordArt.prop(l,w),node=prop&&$('object-word-'+prop);
  if(node?.offsetWidth){const a=node.getBoundingClientRect(),c=sceneCan.getBoundingClientRect();pin=[a.left-c.left+.78*a.width,a.top-c.top+.72*a.height]}
  const used=[];
  function mark(j,[x,y],selected){
   if(!selected&&(x<23||y<24||x>W-25||y>H-32||used.some(p=>Math.hypot(x-p[0],y-p[1])<65)))return;
   x=Math.max(25,Math.min(W-25,x));y=Math.max(26,Math.min(H-28,y));used.push([x,y]);
   const [zh,py,en]=l.words[j],button=document.createElement('button'),label=document.createElement('span');
   button.setAttribute('aria-label','朗读 '+zh);button.setAttribute('aria-pressed',selected);
   button.style.cssText='left:'+x+'px;top:'+y+'px';label.textContent=show.zh?zh:show.py?py:show.en?en:'';
   if(y<70)label.style.cssText='bottom:auto;top:40px';
   button.onclick=()=>{if(j!==i){go(j-l.words.length);if(!show.auto)playWord()}else playWord()};
   button.append(label);layer.append(button);
   label.style.marginLeft=(Math.max(0,label.offsetWidth/2+6-x)-Math.max(0,label.offsetWidth/2+6+x-W))+'px'
  }
  if(!pin){
   const speaker=l.lines.find(t=>t[0].includes(w))?.[3],a=slots.find(s=>s.c===speaker);
   pin=a?[a.x+(a.x<W/2?1:-1)*a.wd*.53,a.top+a.ht*.18]:[W*.5,H*.16]
  }
  mark(i,pin,true);
  if(frame)l.words.forEach(([word],j)=>{
   const a=wordArt.anchor(l,word);if(j===i||!a||a[2]>.56)return;
   const x=frame[0]+a[0]*frame[2],y=frame[1]+a[1]*frame[3];
   if(!slots.some(s=>Math.abs(s.x-x)<s.wd*.5&&y>s.top&&y<s.end))mark(j,[x,y],false)
  })
 }
 return {render,clear}
})();

const themeStudy=(()=>{
 const units=[];
 // Place, lesson context, topic, model sentence, illustrated vocabulary.
 function add(place,room,title,model,data){
  const entries=data.split('|').map(pair=>pair.split('/'));
  units.push({place,room,title,model:model.split('/'),entries})
 }
 add('fruit','fruit','水果与热带水果','我想买一斤香蕉。/I’d like half a kilo of bananas.','苹果/apple/🍎|香蕉/banana/🍌|西瓜/watermelon/🍉|草莓/strawberry/🍓|火龙果/dragon fruit|榴莲/durian|芒果/mango/🥭|椰子/coconut/🥥|菠萝/pineapple/🍍|木瓜/papaya|荔枝/lychee|龙眼/longan|山竹/mangosteen|百香果/passion fruit|香蕉干/dried banana|橙子/orange/🍊|橘子/mandarin|葡萄/grapes/🍇|梨/pear/🍐|桃子/peach/🍑|柠檬/lemon/🍋|樱桃/cherry/🍒|猕猴桃/kiwi/🥝|柚子/pomelo|蓝莓/blueberry/🫐|水果/fruit|果皮/peel|果汁/juice')
 add('fruit','scale','数量与量词','一个西瓜太大了，我要半个。/A whole watermelon is too big. I’d like half.','一个/one item|半个/half|一斤/500 grams in mainland China|一公斤/one kilogram|克/gram|两斤苹果/one kilo of apples|半个西瓜/half a watermelon|盒/box|一盒草莓/a box of strawberries|根/classifier for long items|一根香蕉/a banana|串/bunch|一串葡萄/a bunch of grapes|袋/bag|一袋橘子/a bag of mandarins|箱/crate|一箱芒果/a crate of mangoes|两个火龙果/two dragon fruits|一共/in total|多少/how much|重量/weight|价格/price|零钱/change|现金/cash|小票/receipt')
 add('zoo','zoo','动物','长颈鹿旁边有两头大象。/There are two elephants beside the giraffe.','猫/cat/🐈|狗/dog/🐕|鸟/bird/🐦|大象/elephant/🐘|熊猫/panda/🐼|长颈鹿/giraffe/🦒|猴子/monkey/🐒|老虎/tiger/🐅|狮子/lion/🦁|马/horse/🐎|牛/cow/🐄|羊/sheep/🐑|兔子/rabbit/🐇|鸡/chicken/🐓|鸭子/duck/🦆|猪/pig/🐖|熊/bear/🐻|蛇/snake/🐍|鹿/deer/🦌|斑马/zebra/🦓|鳄鱼/crocodile/🐊|蝴蝶/butterfly/🦋|蜜蜂/bee/🐝|鼻子/nose|尾巴/tail|动物/animal')
 add('zoo','circus','马戏团','表演几点开始？/When does the show start?','马戏/circus act|马戏团/circus|小丑/clown/🤡|演员/performer|观众/audience|表演/performance|节目/show|音乐/music|舞台/stage|掌声/applause|门票/admission ticket|入口/entrance|出口/exit')
 add('sea','cruise','海洋动物','海豚正在船的左边游泳。/Dolphins are swimming to the left of the ship.','鲸鱼/whale/🐋|海豚/dolphin/🐬|鲨鱼/shark/🦈|鱼/fish/🐟|海龟/sea turtle/🐢|章鱼/octopus/🐙|水母/jellyfish/🪼|海星/starfish|螃蟹/crab/🦀|虾/shrimp/🦐|企鹅/penguin/🐧|海鸥/seagull|珊瑚/coral/🪸|贝壳/seashell/🐚')
 add('sea','cruise','邮轮出行','甲板上有救生圈。/There are lifebuoys on deck.','邮轮/cruise ship/🛳️|船/boat|码头/pier|港口/port|甲板/deck|船长/captain|船票/boat ticket|船舱/cabin|救生衣/life jacket|救生圈/lifebuoy/🛟|海浪/waves|海水/seawater|海岛/island|方向/direction|海岸/coast|日落/sunset')
 add('breakfast','breakfast','中式早餐','我要两根油条和一杯豆浆。/I’d like two fried dough sticks and a cup of soy milk.','包子/steamed stuffed bun|饺子/dumplings/🥟|烧麦/shumai|油条/fried dough stick|豆浆/soy milk|茶叶蛋/tea egg|面条/noodles/🍜|鸡蛋饼/egg pancake|肉夹馍/meat-filled flatbread|凉皮/cold skin noodles|粥/congee|鸡蛋/egg/🥚|馒头/steamed bun|米粉/rice noodles|小笼包/soup dumplings|煎饼/jianbing|豆腐脑/soft tofu pudding|馄饨/wontons|早饭/breakfast|碗/bowl')
 add('restaurant','restaurant','火锅店','来一份虾滑，再加一盘牛肉卷。/One order of shrimp paste and a plate of beef rolls, please.','火锅/hot pot|锅底/soup base|鸳鸯锅/split hot pot|虾滑/shrimp paste|牛肉卷/beef rolls|羊肉串/lamb skewers|鸡肉/chicken|鱼豆腐/fish tofu|小酥肉/crispy fried pork|冰粉/ice jelly|羊肉/lamb|猪肉/pork|牛肉/beef|鱼丸/fish balls|豆腐/tofu|白菜/Chinese cabbage|土豆/potato/🥔|蘑菇/mushroom/🍄|金针菇/enoki mushrooms|生菜/lettuce|辣椒/chili pepper/🌶️|蘸料/dipping sauce|香菜/cilantro|大蒜/garlic|清汤/clear broth|麻酱/sesame paste')
 add('restaurant','payFood','餐厅与餐具','服务员，请给我一双筷子。/May I have a pair of chopsticks, please?','饭馆/restaurant|菜单/menu|服务员/server|客人/guest|厨师/chef|午饭/lunch|晚饭/dinner|米饭/cooked rice/🍚|菜/dish|汤/soup|烤鸭/roast duck|啤酒/beer|葡萄酒/wine|筷子/chopsticks/🥢|盘子/plate|勺子/spoon/🥄|叉子/fork|刀/knife|杯子/cup|餐巾纸/napkin|账单/bill|发票/invoice|味道/flavor|习惯/habit')
 add('cafe','cafe','咖啡店','我要一杯热拿铁，不加糖。/A hot latte with no sugar, please.','咖啡/coffee/☕|美式/Americano|卡布奇诺/cappuccino|拿铁/latte|热巧克力/hot chocolate|浓缩咖啡/espresso|摩卡/mocha|冰咖啡/iced coffee|茶/tea|茶馆/teahouse|咖啡豆/coffee beans|牛奶/milk|奶泡/milk foam|糖/sugar|冰块/ice cubes|小杯/small cup|中杯/medium cup|大杯/large cup|吸管/straw|杯盖/lid|座位/seat|窗户/window|无线网络/Wi-Fi')
 add('bubble','bubble','奶茶与甜度','一杯珍珠奶茶，少冰，半糖。/One bubble tea with less ice and half sugar.','珍珠奶茶/bubble tea/🧋|柠檬红茶/lemon black tea|抹茶/matcha|茉莉奶绿/jasmine green milk tea|绿茶/green tea/🍵|红茶/black tea|水果茶/fruit tea|珍珠/tapioca pearls|椰果/coconut jelly|布丁/pudding|芋圆/taro balls|甜度/sweetness|全糖/full sugar|半糖/half sugar|无糖/no sugar|少冰/less ice|去冰/no ice|常温/room temperature|打包/to go')
 add('mart','mart','便利店','冰箱里还有两瓶牛奶。/There are two bottles of milk left in the fridge.','三明治/sandwich/🥪|牛奶/milk/🥛|可乐/cola|雪碧/Sprite|薯片/potato chips|寿司/sushi/🍣|饮料/drink|矿泉水/mineral water|橙汁/orange juice|酸奶/yogurt|巧克力/chocolate/🍫|糖果/candy/🍬|冰淇淋/ice cream/🍦|方便面/instant noodles|火腿肠/sausage|饭团/rice ball/🍙|口香糖/chewing gum|零食/snacks|瓶子/bottle|货架/shelf|收银台/checkout')
 add('mart','mart','日用品','请问，牙刷放在哪一排？/Which aisle are the toothbrushes in?','牙刷/toothbrush|牙膏/toothpaste|毛巾/towel|肥皂/soap|洗发水/shampoo|卫生纸/toilet paper|塑料袋/plastic bag|购物袋/shopping bag|电池/battery|充电器/charger|雨伞/umbrella|口罩/mask|纸巾/tissues|垃圾袋/trash bag|洗衣粉/laundry powder|香皂/scented soap|东西/things|日用品/daily necessities')
 add('bakery','bakery','烘焙点心','我想买六个蛋挞。/I’d like six egg tarts.','面包/bread/🍞|蛋糕/cake/🍰|蛋挞/egg tart|饼干/biscuit|曲奇/cookie/🍪|吐司/toast|牛奶面包/milk bread|牛角包/croissant/🥐|三明治/sandwich|甜甜圈/doughnut/🍩|奶油/cream|黄油/butter|芝士/cheese|面粉/flour|蜂蜜/honey|巧克力/chocolate|生日蛋糕/birthday cake/🎂')
 add('mall','mall','商场楼层','电影院在服装店的楼上。/The cinema is upstairs from the clothing shop.','商场/shopping mall|商店/shop|饭店/restaurant|服装店/clothing shop|电影院/cinema|超市/supermarket|书店/bookstore|药店/pharmacy|咖啡店/café|银行/bank|洗手间/restroom|楼梯/stairs|电梯/elevator|服务台/information desk|地下停车场/underground parking|楼上/upstairs|楼下/downstairs|一层/first floor')
 add('mall','clothing','服装与配饰','这双鞋有大一点儿的吗？/Do these shoes come in a larger size?','衣服/clothes|衬衫/shirt|裤子/pants|裤腿/trouser leg|裙子/skirt|外套/coat|毛衣/sweater|西装/suit|短裤/shorts|帽子/hat|鞋/shoes|袜子/socks|手套/gloves|围巾/scarf|皮带/belt|眼镜/glasses|手表/watch|包/bag|口袋/pocket|试衣间/fitting room|件/classifier for garments|条/classifier for trousers|双/pair')
 add('mall','clothing','颜色','我喜欢那件浅蓝色的衬衫。/I like that light blue shirt.','颜色/color|红色/red/🔴|黄色/yellow/🟡|蓝色/blue/🔵|绿色/green/🟢|白色/white/⚪|黑色/black/⚫|橙色/orange/🟠|紫色/purple/🟣|粉色/pink/🩷|棕色/brown/🟤|灰色/gray|深色/dark color|浅色/light color')
 add('mall','fitting','大小与态度','颜色我很喜欢，但是有点儿小。/I love the color, but it’s a little small.','大/big|小/small|长/long|短/short|宽/wide|紧/tight|松/loose|小号/small size|中号/medium size|大号/large size|大一点儿/a little bigger|太小了/too small|合适/fits|正好/just right|一般/so-so|不喜欢/dislike|喜欢/like|很喜欢/really like|还可以/pretty good|不太合适/not quite right|太贵了/too expensive|便宜一点儿/a little cheaper')
 add('mall','tickets','电影院','我要两张今晚的电影票。/Two tickets for tonight’s film, please.','电影/movie|电影票/movie ticket|售票处/box office|场次/showtime|座位/seat|中间/middle|前排/front row|后排/back row|小桶/small tub|爆米花/popcorn/🍿|套餐/combo|影厅/auditorium|屏幕/screen|故事/story|演员/actor|导演/director|观众/audience|照片/photo|声音/sound')
 add('school','school','教室用品','桌子上有一本中文书。/There is a Chinese book on the desk.','铅笔/pencil/✏️|书/book/📕|本子/notebook|黑板/blackboard|桌子/desk|椅子/chair|课程表/class schedule|笔/pen|钢笔/fountain pen|圆珠笔/ballpoint pen|橡皮/eraser|尺子/ruler|书包/schoolbag/🎒|词典/dictionary|纸/paper|地图/map|粉笔/chalk|门/door|窗户/window|灯/light|电脑/computer|教室/classroom|作业/homework|试卷/test paper')
 add('school','school','课程表','星期一上午有中文课和数学课。/We have Chinese and math on Monday morning.','中文/Chinese|数学/math|物理/physics|生物/biology|化学/chemistry|艺术/art|语文/Chinese language arts|英语/English|音乐/music|体育/physical education|历史/history|地理/geography|科学/science|星期一/Monday|星期二/Tuesday|星期三/Wednesday|星期四/Thursday|星期五/Friday|周末/weekend|上午/morning|下午/afternoon|第一节课/first period')
 add('school','school','方位','书在桌子上，书包在椅子旁边。/The book is on the desk and the bag is beside the chair.','上/above/⬆️|下/below/⬇️|左/left/⬅️|右/right/➡️|里/inside|外/outside|前/front|后/back|旁边/beside|中间/middle|对面/opposite|上面/on top|下面/underneath|左边/on the left|右边/on the right|前面/in front|后面/behind|里面/inside|外面/outside|附近/nearby|东/east|南/south|西/west|北/north')
 add('school','office','校园生活','下课以后，我去办公室找老师。/I’ll see the teacher in the office after class.','学校/school|老师/teacher|学生/student|同学/classmate|校长/principal|同桌/deskmate|朋友/friend|班级/class|年级/grade|办公室/office|操场/sports field|食堂/canteen|宿舍/dormitory|小学/primary school|中学/secondary school|大学/university|考试/exam|成绩/grade or score|问题/question|答案/answer|比赛/competition|活动/activity|假期/vacation|专业/major')
 add('track','track','足球场与球类','星期六我们一起踢足球吧。/Let’s play soccer on Saturday.','球/ball|足球/soccer/⚽|篮球/basketball/🏀|网球/tennis/🎾|乒乓球/table tennis/🏓|羽毛球/badminton/🏸|排球/volleyball/🏐|棒球/baseball/⚾|球拍/racket|球门/goal|球场/playing field|球员/player|队/team|教练/coach|裁判/referee|观众/spectator|比分/score|冠军/champion')
 add('track','track','运动','你喜欢打篮球还是跑步？/Do you prefer playing basketball or running?','运动/sport|踢足球/play soccer|打篮球/play basketball|打羽毛球/play badminton|打网球/play tennis|打乒乓球/play table tennis|跑步/run|跳远/long jump|跳高/high jump|跳绳/skip rope|骑自行车/ride a bike|游泳/swim|滑雪/ski|跳舞/dance|散步/take a walk|爬山/climb a mountain|锻炼/exercise|运动会/sports day|第一名/first place')
 add('hotel','lift','电梯里的数字','请帮我按十五楼。/Please press fifteen for me.','零/0|一/1|二/2|三/3|四/4|五/5|六/6|七/7|八/8|九/9|十/10|十一/11|十二/12|十五/15|二十/20|二十一/21|三十/30|五十/50|一百/100|一千/1,000|一万/10,000|两个人/two people|一楼/first floor|二楼/second floor|地下一层/basement level one|几楼/which floor')
 add('hotel','hotel','酒店与客房','请给我一张房卡。/May I have a key card, please?','酒店/hotel|宾馆/guesthouse|前台/front desk|房间/room|房卡/key card|钥匙/key|护照/passport|身份证/identity card|行李/luggage|电梯/elevator|楼层/floor|单人间/single room|双人间/twin room|大床房/double room|空调/air conditioner|浴室/bathroom|毛巾/towel|拖鞋/slippers|牙刷/toothbrush|热水/hot water|早餐/breakfast|房费/room charge|押金/deposit|地址/address')
 add('railway','railway','站前看时间','现在八点半，九点一刻开车。/It’s 8:30. The train leaves at 9:15.','时间/time|现在/now|几点/what time|点/o’clock|分/minute|秒/second|分钟/minute of duration|小时/hour|半小时/half an hour|一刻/a quarter hour|八点/eight o’clock|八点半/8:30|九点一刻/9:15|九点三刻/9:45|差五分十点/9:55|上午八点/8 a.m.|下午三点/3 p.m.|早上/morning|中午/noon|晚上/evening|今天/today|明天/tomorrow|昨天/yesterday|后天/day after tomorrow|星期/week|日期/date|月/month|年/year')
 add('railway','railway','火车站','请到二号窗口买票。/Please buy tickets at window two.','火车站/railway station|高铁站/high-speed rail station|站名/station name|火车/train|高铁/high-speed rail|售票处/ticket office|车票/train ticket|窗口/window|售票员/ticket agent|候车室/waiting room|入口/entrance|出口/exit|站台/platform|车次/train number|目的地/destination|旅客/passenger|行李箱/suitcase|时刻表/timetable|车站/station|往返/round trip|单程/one way|票价/fare')
 add('platform','coach','序数词与选座','我在第一节车厢，第二排靠窗。/I’m in the first carriage, second row by the window.','第一/first|第二/second|第三/third|第一车厢/carriage one|第一节车厢/first carriage|二号车厢/carriage two|第一排/first row|第二排/second row|第三排/third row|最后一排/last row|靠窗/by the window|靠过道/on the aisle|中间/middle|座位/seat|窗户/window|过道/aisle|行李架/luggage rack|座位号/seat number|乘务员/train attendant|下一站/next stop')
 add('platform','platform','站台检票','我们从二号检票口进。/We go through gate two.','检票口/ticket gate|站台/platform|检票员/ticket inspector|车票/ticket|证件/ID document|广播/announcement|列车/train|动车/multiple-unit train|安全线/safety line|出站口/station exit|一号/number one|二号/number two|三号/number three')
 add('airport','techo','天气','今天金边是晴天，下午可能下雨。/It’s sunny in Phnom Penh. It may rain this afternoon.','天气/weather|天气预报/weather forecast|晴天/sunny day/☀️|阴天/overcast sky/☁️|多云/cloudy/⛅|下雨/rain/🌧️|下雪/snow/❄️|刮风/windy|大风/strong wind|雾/fog|雷雨/thunderstorm|太阳/sun|空气/air|雨季/rainy season|旱季/dry season|季节/season|春天/spring|夏天/summer|秋天/autumn|冬天/winter')
 add('airport','techo','温度','今天最高气温是三十二度。/Today’s high is 32 degrees.','温度/temperature|气温/air temperature|度/degree|摄氏度/degrees Celsius|零度/zero degrees|零下五度/minus five degrees|二十五度/25 degrees|三十二度/32 degrees|最高气温/high temperature|最低气温/low temperature|冷/cold|热/hot|暖和/warm|凉快/cool|干燥/dry|湿润/humid')
 add('airport','techo','汇率与换钱','请问，一美元能换多少瑞尔？/How many riel can I get for one US dollar?','钱/money|货币/currency|汇率/exchange rate|换钱/exchange money|银行/bank|兑换处/exchange counter|人民币/Chinese yuan|美元/US dollar|瑞尔/Cambodian riel|基普/Lao kip|泰铢/Thai baht|欧元/euro|现金/cash|信用卡/credit card|银行卡/bank card|手续费/service fee|金额/amount|元/yuan|角/one tenth of a yuan|分/one hundredth of a yuan|块/kuai|小数点/decimal point')
 add('airport','airport','机场大厅','您可以在佛像后面找问询处。/You can find the information desk behind the statue.','机场/airport|飞机/airplane/✈️|航班/flight|机票/air ticket|护照/passport|签证/visa|登机牌/boarding pass|登机口/gate|柜台/counter|行李/luggage|行李箱/suitcase|安检/security check|大厅/hall|佛像/Buddha statue|问询处/information desk|海关/customs|出口/exit|航站楼/terminal|国家/country|城市/city|柬埔寨/Cambodia|金边/Phnom Penh|老挝/Laos|万象/Vientiane|中国/China')
 add('hospital','ward','身体部位','我的头有点儿疼。/I have a slight headache.','头/head|头发/hair|脸/face|眼睛/eyes|耳朵/ears|鼻子/nose|嘴/mouth|牙齿/teeth|舌头/tongue|脖子/neck|喉咙/throat|肩膀/shoulder|胳膊/arm|手/hand|手指/finger|胸口/chest|背/back|腰/waist|肚子/belly|胃/stomach|心脏/heart|腿/leg|膝盖/knee|脚/foot|脚趾/toe|皮肤/skin|身体/body|血/blood')
 add('hospital','register','看病与挂号','我想挂一个上午的号。/I’d like a morning appointment.','医院/hospital|医生/doctor|护士/nurse|病人/patient|药/medicine|药房/pharmacy|病房/ward|挂号处/registration desk|体温/temperature|体温计/thermometer|感冒/cold|发烧/fever|咳嗽/cough|头疼/headache|肚子疼/stomachache|检查/examination|健康/health|口罩/mask|症状/symptom|病历/medical record')
 add('apartment','cook','厨房与厨具','把洗好的菜放在砧板上。/Put the washed vegetables on the cutting board.','厨房/kitchen|锅/pot|炒锅/wok|平底锅/frying pan|锅盖/lid|锅铲/spatula|菜刀/kitchen knife|砧板/cutting board|勺子/spoon|汤勺/ladle|筷子/chopsticks|碗/bowl|盘子/plate|杯子/cup|水壶/kettle|冰箱/fridge|电饭锅/rice cooker|微波炉/microwave|烤箱/oven|炉子/stove|水槽/sink|水龙头/faucet|围裙/apron|抹布/cleaning cloth')
 add('apartment','kitchen','食材与调料','先放油，再放鸡蛋。/Add oil first, then the eggs.','大米/rice|面粉/flour|鸡蛋/egg|肉/meat|蔬菜/vegetables|西红柿/tomato|黄瓜/cucumber|胡萝卜/carrot|土豆/potato|洋葱/onion|玉米/corn|南瓜/pumpkin|白菜/Chinese cabbage|青菜/leafy greens|辣椒/chili|葱/scallion|姜/ginger|蒜/garlic|油/oil|盐/salt|糖/sugar|醋/vinegar|酱油/soy sauce|牛奶/milk')
 add('apartment','apartment','房间与家具','沙发对面有一台电视。/There’s a TV opposite the sofa.','家/home|房子/house|公寓/apartment|客厅/living room|卧室/bedroom|卫生间/bathroom|阳台/balcony|墙/wall|地板/floor|门/door|窗户/window|沙发/sofa|桌子/table|椅子/chair|电视/TV|电脑/computer|电话/telephone|手机/mobile phone|洗衣机/washing machine|空调/air conditioner|灯/lamp|柜子/cabinet|床/bed|被子/quilt|枕头/pillow|镜子/mirror|闹钟/alarm clock|钥匙/key')
 add('apartment','bedroom','家人与朋友','这是我姐姐和她的孩子。/This is my older sister and her child.','爸爸/dad|妈妈/mom|哥哥/older brother|姐姐/older sister|弟弟/younger brother|妹妹/younger sister|爷爷/paternal grandfather|奶奶/paternal grandmother|外公/maternal grandfather|外婆/maternal grandmother|儿子/son|女儿/daughter|孩子/child|丈夫/husband|妻子/wife|父母/parents|叔叔/uncle|阿姨/aunt|亲戚/relative|邻居/neighbor|朋友/friend|同事/colleague|家人/family member|名字/name|年龄/age|生日/birthday')
 add('park','park','公园风景','我们在喷泉旁边见吧。/Let’s meet by the fountain.','公园/park|喷泉/fountain/⛲|树/tree/🌳|花/flower/🌷|草/grass|树叶/leaf|草地/lawn|长椅/bench|小路/path|湖/lake|石头/stone|花园/garden|风筝/kite/🪁|小孩/child|自行车/bike|垃圾桶/trash can|广场/square|风景/scenery|环境/environment|阳光/sunshine')
 add('beach','beach','海边度假','孩子们在沙滩上放风筝。/Children are flying kites on the beach.','沙滩/beach|海/sea|海边/seaside|大海/sea|沙子/sand|太阳镜/sunglasses|帽子/hat|伞/umbrella|躺椅/deck chair|泳衣/swimsuit|风筝/kite|游乐场/amusement park|摩天轮/Ferris wheel|秋千/swing|游客/tourist|假期/holiday')
 add('street','street','公交车站','去学校坐几路车？/Which bus goes to school?','公交车站/bus stop|公共汽车/bus|汽车/car|出租车/taxi|自行车/bicycle|摩托车/motorbike|司机/driver|乘客/passenger|红绿灯/traffic lights|路口/intersection|马路/road|街道/street|斑马线/crosswalk|路边/roadside|站牌/bus sign|车站/station|下一站/next stop|终点站/last stop|交通/traffic|路线/route')
 add('subway','train','地铁出行','在下一站换乘二号线。/Change to line two at the next stop.','地铁/subway|地铁站/metro station|线路/line|一号线/line one|二号线/line two|换乘站/transfer station|站台/platform|车厢/carriage|扶梯/escalator|出口/exit|入口/entrance|方向/direction|车门/train door|车票/ticket|交通卡/transit card|地图/map')
 add('road','road','坐出租车','师傅，请在前面的路口右转。/Please turn right at the intersection ahead.','司机/driver|师傅/polite address for a driver|出租车/taxi|车费/fare|地址/address|目的地/destination|公里/kilometer|千米/kilometer|米/meter|距离/distance|左转/turn left|右转/turn right|一直走/go straight|停车场/parking lot|安全带/seat belt|后备箱/trunk|高速公路/highway|加油站/gas station')
 add('plane','plane','飞机客舱','请系好安全带。/Please fasten your seat belt.','飞机/airplane|机长/pilot|空乘/flight attendant|乘客/passenger|座位/seat|安全带/seat belt|行李架/overhead bin|靠窗/window seat|过道/aisle|毛毯/blanket|耳机/headphones|餐车/meal cart|饮料/drink|咖啡/coffee|果汁/juice|洗手间/restroom|经济舱/economy class|商务舱/business class')
 add('mountain','mountain','山林与自然','山顶的风景真美！/The view from the summit is beautiful!','山/mountain|山脚/foot of the mountain|山顶/summit|半山腰/halfway up|森林/forest|树木/trees|大自然/nature|天空/sky|云/cloud|星星/star|月亮/moon|太阳/sun|地球/Earth|世界/world|地方/place|石头/rock|路/path|背包/backpack|相机/camera|水瓶/water bottle')
 add('river','river','河边','河上有一座桥。/There is a bridge over the river.','河/river|河边/riverbank|水/water|桥/bridge|船/boat|小鱼/little fish|鱼竿/fishing rod|渔民/fisherman|水草/water plants|石头/stone|树/tree|柳树/willow|村子/village|农村/countryside|风/wind|雨/rain')
 add('gym','gym','健身房','我每天在跑步机上跑二十分钟。/I run on the treadmill for twenty minutes each day.','健身房/gym|跑步机/treadmill|哑铃/dumbbell|杠铃/barbell|瑜伽垫/yoga mat|器材/equipment|教练/coach|会员卡/membership card|体重/weight|身高/height|公斤/kilogram|肌肉/muscle|毛巾/towel|运动鞋/sneakers|计划/plan|动作/movement|速度/speed')
 add('pool','pool','游泳池','请先戴好泳帽。/Please put on your swimming cap first.','游泳池/swimming pool|泳衣/swimsuit|泳裤/swim trunks|泳帽/swimming cap|泳镜/goggles|救生圈/lifebuoy|救生员/lifeguard|浅水区/shallow end|深水区/deep end|毛巾/towel|更衣室/changing room|柜子/locker|拖鞋/slippers|水温/water temperature')
 add('library','library','图书与阅读','我想借一本中文小说。/I’d like to borrow a Chinese novel.','图书馆/library|书架/bookshelf|图书管理员/librarian|借书证/library card|小说/novel|杂志/magazine|报纸/newspaper|词典/dictionary|意思/meaning|文章/article|新闻/news|作者/author|故事/story|语言/language|汉语/Mandarin|汉字/Chinese character|拼音/pinyin|生词/new word|句子/sentence|语法/grammar|课本/textbook|笔记/notes|页/page|办法/method|知识/knowledge|文化/culture')
 add('museum','museum','博物馆与文化','这个展厅里可以拍照吗？/Can I take photos in this gallery?','博物馆/museum|门票/ticket|展厅/gallery|展览/exhibition|恐龙/dinosaur|化石/fossil|文物/artifact|历史/history|文化/culture|艺术/art|画/painting|照片/photo|相机/camera|闪光灯/flash|导游/guide|参观者/visitor|礼物/gift|建筑/building|年代/era|传统/tradition')
 add('school','office','办公室与工作','我们下午两点在会议室开会。/We have a meeting in the conference room at two.','公司/company|经理/manager|老板/boss|同事/colleague|秘书/secretary|员工/employee|办公室/office|会议室/meeting room|会议/meeting|文件/document|材料/materials|表格/form|通知/notice|小组/group|任务/task|项目/project|工作/job|职业/profession|工资/salary|奖金/bonus|收入/income|生意/business|客户/client|合同/contract|电脑/computer|打印机/printer|笔记本电脑/laptop|名片/business card')
 add('library','library','手机与网络','请把照片发到我的邮箱。/Please send the photos to my inbox.','手机/mobile phone|号码/number|手机号/mobile number|电话卡/SIM card|网络/network|互联网/internet|网站/website|网页/web page|电子邮件/email|邮箱/mailbox|密码/password|短信/text message|消息/message|信息/information|图片/picture|照片/photo|录像/video recording|屏幕/screen|键盘/keyboard|鼠标/mouse|软件/software|新闻/news|广告/advertisement|电视台/TV station|广播/radio broadcast')
 add('park','park','节日与日历','春节的时候，我们一起去公园看灯。/During Spring Festival we go see the lanterns in the park.','节日/festival|新年/New Year|元旦/New Year’s Day|春节/Spring Festival|除夕/Lunar New Year’s Eve|春晚/Spring Festival Gala|红包/red envelope|灯笼/lantern|礼物/gift|元宵节/Lantern Festival|端午节/Dragon Boat Festival|中秋节/Mid-Autumn Festival|国庆节/National Day|儿童节/Children’s Day|周末/weekend|星期六/Saturday|星期日/Sunday|上周/last week|下周/next week|每天/every day|去年/last year|今年/this year|明年/next year|月份/month|日历/calendar')
 add('museum','museum','职业与人物','那位记者正在采访一位画家。/That reporter is interviewing a painter.','人/person|男人/man|女人/woman|老人/elderly person|年轻人/young person|孩子/child|先生/Mr.|女士/Ms.|小姐/Miss|大家/everyone|记者/reporter|作家/writer|画家/painter|歌手/singer|演员/actor|警察/police officer|司机/driver|工程师/engineer|工人/worker|农民/farmer|律师/lawyer|教授/professor|翻译/interpreter|运动员/athlete|服务员/server|售货员/shop assistant')
 add('airport','arrivals','国家与语言','请问，您会说中文吗？/Do you speak Chinese?','中国/China|老挝/Laos|柬埔寨/Cambodia|泰国/Thailand|越南/Vietnam|日本/Japan|韩国/South Korea|英国/United Kingdom|法国/France|美国/United States|德国/Germany|外国/foreign country|首都/capital|北京/Beijing|中文/Chinese|英语/English|老挝语/Lao|泰语/Thai|法语/French|母语/native language|语言/language|普通话/Mandarin|留学生/international student')
 add('mall','beads','手工与形状','先用红色的豆子拼一个圆。/First make a circle with red beads.','拼豆/fuse beads|豆子/beads|盒子/box|图案/pattern|形状/shape|圆/circle|半圆/semicircle|正方形/square|长方形/rectangle|三角形/triangle|线/line|角/corner|小猫/kitten|星星/star|工具/tool|剪刀/scissors|胶水/glue')
 add('school','school','数学与单位','一米等于一百厘米。/One meter equals one hundred centimeters.','数字/number|加号/plus sign|减号/minus sign|乘号/multiplication sign|除号/division sign|等号/equals sign|一半/half|倍/times|百分之十/ten percent|米/meter|厘米/centimeter|公里/kilometer|公斤/kilogram|斤/jin|千克/kilogram|数量/quantity|长度/length|高度/height|面积/area|题/question|结果/result')
 add('fruit','payFruit','称重与结账','请把红苹果放在秤上。/Please put the red apples on the scale.','红苹果/red apple|青苹果/green apple|秤/scale|托盘/tray|箱子/box|袋子/bag|单价/unit price|总价/total price|折扣/discount|原价/original price|收银员/cashier|现金/cash|零钱/change|付款码/payment code|小票/receipt')
 add('mountain','summit','拍照与旅行','在山顶能拍到很美的照片。/You can take beautiful pictures at the summit.','旅行/travel|旅游/tourism|旅馆/inn|景点/attraction|缆车/cable car|摄影/photography|镜头/lens|照相机/camera|照片/photograph|行李/luggage|护照/passport|回程/return journey|纪念品/souvenir|心情/mood|经历/experience|印象/impression')
 const spell=z=>({橙子:'chéng zi',梨子:'lí zi',桃子:'táo zi',橘子:'jú zi',柚子:'yòu zi',椰子:'yē zi',李子:'lǐ zi',番石榴:'fān shí liu',酸角:'suān jiǎo',杏儿:'xìngr',桑葚:'sāng shèn',番茄:'fān qié',小番茄:'xiǎo fān qié',人参果:'rén shēn guǒ',葡萄:'pú tao',枇杷:'pí pa',石榴:'shí liu',羊角果:'yáng jiǎo guǒ',一:'yī',率:'lǜ',角:'jiǎo',得:'dé',长方形:'cháng fāng xíng',单价:'dān jià',大夫:'dài fu',秘书:'mì shū',背:'bèi',血:'xuè',长:'cháng',行李:'xíng li',银行:'yín háng',还可以:'hái kě yǐ',几楼:'jǐ lóu',着陆:'zhuó lù',差五分十点:'chà wǔ fēn shí diǎn',地下一层:'dì xià yì céng',第一车厢:'dì yī chē xiāng',第一节车厢:'dì yī jié chē xiāng',第一排:'dì yī pái',第一名:'dì yī míng',一斤:'yì jīn',一个:'yí ge',一公斤:'yì gōng jīn',一盒草莓:'yì hé cǎo méi',一根香蕉:'yì gēn xiāng jiāo',一袋橘子:'yí dài jú zi',一箱芒果:'yì xiāng máng guǒ',一串葡萄:'yí chuàn pú tao',一般:'yì bān',不喜欢:'bù xǐ huan',暖和:'nuǎn huo',头发:'tóu fa',东西:'dōng xi',长椅:'cháng yǐ',教室:'jiào shì',空调:'kōng tiáo',背包:'bēi bāo',铁道:'tiě dào',一刻:'yí kè',一共:'yí gòng'}[z]||pinyinPro.pinyin(z).replace(/ ([，。？！])/g,'$1').replaceAll('yī gè','yí ge').replaceAll('nǎ ér','nǎr').replaceAll('nà ér','nàr').replaceAll('huì er','huìr'));
 const feature={place:'fruit',room:'fruit',title:'水果特辑',entries:fruitFeature,model:['这是什么水果？','What fruit is this?']};
 units.unshift(feature);
 let modal,unit,group,exam,category='';
 const cards=()=>unit===feature&&category?fruitFeature.filter(p=>p[5]===category):unit.entries;
 const node=(tag,cls,txt)=>{const el=document.createElement(tag);el.className=cls;if(txt)el.textContent=txt;return el};
 function action(label,fn,cls=''){const b=node('button',cls,label);b.type='button';b.onclick=fn;return b}
 // 生词道具：单物件、无文字、透明底的插图，按词取图
 const propPics={酒店:'props/hotel/jiudian',宾馆:'props/hotel/binguan',前台:'props/hotel/qiantai',
  房间:'props/hotel/fangmen',房卡:'props/hotel/fangka',钥匙:'props/hotel/yaoshi',
  护照:'passport',身份证:'props/hotel/shenfenzheng',行李:'suitcase',
  电梯:'props/hotel/dianti',单人间:'props/hotel/danrenjian',双人间:'props/hotel/shuangrenjian',
  大床房:'props/hotel/dachuangfang',空调:'props/hotel/kongtiao',浴室:'props/hotel/yushi',
  毛巾:'props/hotel/maojin',拖鞋:'props/hotel/tuoxie',牙刷:'props/hotel/yashua',
  热水:'props/hotel/reshui',早餐:'props/hotel/zaocan',
  地图:'props/hotel/ditu',冰箱:'props/hotel/bingxiang',照片:'props/hotel/zhaopian',
  相机:'props/hotel/xiangji',窗户:'props/hotel/chuanghu',桌子:'props/hotel/zhuozi',杯子:'props/hotel/beizi',
  洗衣机:'props/home/xiyiji',
  电视:'props/home/dianshi',
  电饭锅:'props/home/dianfanbao',
  微波炉:'props/home/weibolu',
  吹风机:'props/home/chuifengji',
  电风扇:'props/home/dianfengshan',
  台灯:'props/home/taideng',
  灯:'props/home/taideng',
  充电器:'props/home/chongdianqi',
  插线板:'props/home/chaxianban',
  吸尘器:'props/home/xichenqi',
  菜刀:'props/home/caidao',
  砧板:'props/home/zhenban',
  炒锅:'props/home/chaoguo',
  平底锅:'props/home/pingdiguo',
  锅铲:'props/home/guochan',
  汤勺:'props/home/tangshao',
  筷子:'props/home/kuaizi',
  碗:'props/home/wan',
  盘子:'props/home/panzi',
  保鲜盒:'props/home/baoxianhe',
  沥水篮:'props/home/lishuilan',
  洗碗海绵:'props/home/xiwanhaimian',
  牙膏:'props/home/yagao',
  洗发水:'props/home/xifashui',
  沐浴露:'props/home/muyulu',
  香皂:'props/home/xiangzao',
  肥皂:'props/home/xiangzao',
  梳子:'props/home/shuzi',
  雨伞:'props/home/yusan',
  钱包:'props/home/qianbao',
  背包:'props/home/beibao',
  纸巾:'props/home/zhijin',
  衣架:'props/home/yijia',
  垃圾桶:'props/home/lajitong',
  眼镜:'props/home/yanjing',
  购物袋:'props/clothing/gowudai',
  伞:'props/home/yusan',
  服装店:'props/clothing/fuzhuangdian',
  衬衫:'props/clothing/chenshan',
  T恤:'props/clothing/txu',
  裤子:'props/clothing/kuzi',
  牛仔裤:'props/clothing/niuziku',
  裙子:'props/clothing/qunzi',
  连衣裙:'props/clothing/yilianqun',
  外套:'props/clothing/waitao',
  毛衣:'props/clothing/maoyi',
  帽子:'props/clothing/maozi',
  围巾:'props/clothing/weijin',
  手套:'props/clothing/shoutao',
  袜子:'props/clothing/wazi',
  鞋:'props/clothing/xie',
  试衣间:'props/clothing/shiyijian',
  镜子:'props/clothing/jingzi',
  收银台:'props/clothing/shouyintai',
  吊牌:'props/clothing/diaopai',
  人台:'props/clothing/rentai',
  锅:'props/kitchen/guo',
  锅盖:'props/kitchen/guogai',
  勺子:'props/kitchen/shaozi',
  水壶:'props/kitchen/shuihu',
  烤箱:'props/kitchen/kaoxiang',
  炉子:'props/kitchen/luzi',
  水槽:'props/kitchen/shuicao',
  水龙头:'props/kitchen/shuilongtou',
  围裙:'props/kitchen/weiqun',
  抹布:'props/kitchen/mabu',
  沙发:'props/furniture/shafa',
  椅子:'props/furniture/yizi',
  电脑:'props/furniture/diannao',
  电话:'props/furniture/dianhua',
  手机:'props/furniture/shouji',
  柜子:'props/furniture/guizi',
  床:'props/furniture/chuang',
  被子:'props/furniture/beizi',
  枕头:'props/furniture/zhentou',
  闹钟:'props/furniture/naozhong',
  西装:'props/clothing/xizhuang',
  短裤:'props/clothing/duanku',
  皮带:'props/clothing/pidao',
  手表:'props/clothing/shoubiao',
  包:'props/clothing/shoutibao',
  卫生纸:'props/home/weishengzhi',
  塑料袋:'props/home/suliaodai',
  电池:'props/home/dianchi',
  口罩:'props/home/kouzhao',
  垃圾袋:'props/home/lajidai',
  衣服:'props/clothing/yifu',
  包子:'props/breakfast/baozi',
  饺子:'props/breakfast/jiaozi',
  烧麦:'props/breakfast/shaomai',
  油条:'props/breakfast/youtiao',
  豆浆:'props/breakfast/doujiang',
  茶叶蛋:'props/breakfast/chayedan',
  面条:'props/breakfast/miantiao',
  鸡蛋饼:'props/breakfast/jidanbing',
  肉夹馍:'props/breakfast/roujiamo',
  凉皮:'props/breakfast/liangpi',
  粥:'props/breakfast/zhou',
  鸡蛋:'props/breakfast/jidan',
  馒头:'props/breakfast/mantou',
  米粉:'props/breakfast/mifen',
  小笼包:'props/breakfast/xiaolongbao',
  煎饼:'props/breakfast/jianbing',
  豆腐脑:'props/breakfast/doufunao',
  馄饨:'props/breakfast/huntun',
  裤腿:'props/clothing/kutui',
  口袋:'props/clothing/koudai',
  跑步机:'props/gym/paobuji',
  哑铃:'props/gym/yaling',
  杠铃:'props/gym/gangling',
  瑜伽垫:'props/gym/yujiadian',
  器材:'props/gym/qicai',
  会员卡:'props/gym/huiyuanka',
  体重:'props/gym/tizhong',
  面包:'props/bakery/mianbao',
  蛋糕:'props/bakery/danggao',
  蛋挞:'props/bakery/danta',
  饼干:'props/bakery/binggan',
  曲奇:'props/bakery/quqi',
  吐司:'props/bakery/tusi',
  牛奶面包:'props/bakery/niunaimianbao',
  牛角包:'props/bakery/niujiaobao',
  三明治:'props/bakery/sanmingzhi',
  甜甜圈:'props/bakery/tiantianquan',
  奶油:'props/bakery/nailao',
  黄油:'props/bakery/huangyou',
  芝士:'props/bakery/zhishi',
  面粉:'props/bakery/mianfen',
  蜂蜜:'props/bakery/fengmi',
  巧克力:'props/bakery/qiaokeli',
  生日蛋糕:'props/bakery/shengridanggao',
  火锅:'props/hotpot/huoguo',
  锅底:'props/hotpot/guodi',
  鸳鸯锅:'props/hotpot/yuanyangguo',
  虾滑:'props/hotpot/xiahua',
  牛肉卷:'props/hotpot/niuroujuan',
  羊肉串:'props/hotpot/yangrouchuan',
  鸡肉:'props/hotpot/jirou',
  鱼豆腐:'props/hotpot/yudoufu',
  小酥肉:'props/hotpot/xiaosurou',
  冰粉:'props/hotpot/bingfen',
  羊肉:'props/hotpot/yangrou',
  猪肉:'props/hotpot/zhurou',
  牛肉:'props/hotpot/niurou',
  鱼丸:'props/hotpot/yuwan',
  豆腐:'props/hotpot/doufu',
  白菜:'props/hotpot/baicai',
  土豆:'props/hotpot/tudou',
  蘑菇:'props/hotpot/mogu',
  金针菇:'props/hotpot/jinzhengu',
  生菜:'props/hotpot/shengcai',
  辣椒:'props/hotpot/lajiao',
  蘸料:'props/hotpot/zhanliao',
  香菜:'props/hotpot/xiangcai',
  大蒜:'props/hotpot/dasuan',
  清汤:'props/hotpot/qingtang',
  麻酱:'props/hotpot/majiang',

  铅笔:'props/school/qianbi',
  书:'props/school/shu',
  本子:'props/school/benzi',
  黑板:'props/school/heiban',
  课程表:'props/school/kechengbiao',
  笔:'props/school/bi',
  钢笔:'props/school/gangbi',
  圆珠笔:'props/school/yuanzhubi',
  橡皮:'props/school/xiangpi',
  尺子:'props/school/chizi',
  书包:'props/school/shubao',
  词典:'props/school/cidian',
  纸:'props/school/zhi',
  粉笔:'props/school/fenbi',
  门:'props/school/men',
  试卷:'props/school/shijuan',
  上:'props/dir/shang',
  上面:'props/dir/shang',
  下:'props/dir/xia',
  下面:'props/dir/xia',
  左:'props/dir/zuo',
  左边:'props/dir/zuo',
  右:'props/dir/you',
  右边:'props/dir/you',
  里:'props/dir/li',
  里面:'props/dir/li',
  外:'props/dir/wai',
  外面:'props/dir/waimian',
  前:'props/dir/qian',
  前面:'props/dir/qianmian',
  后:'props/dir/hou',
  后面:'props/dir/hou',
  旁边:'props/dir/pangbian',
  中间:'props/dir/zhongjian',
  对面:'props/dir/duimian',
  附近:'props/dir/fujin',
  东:'props/dir/dong',
  南:'props/dir/nan',
  西:'props/dir/xi',
  北:'props/dir/bei',
  沙滩:'props/beach/shatan',
  海:'props/beach/hai',
  海边:'props/beach/haibian',
  大海:'props/beach/dahai',
  沙子:'props/beach/shazi',
  太阳镜:'props/beach/taiyangjing',
  躺椅:'props/beach/tangyi',
  泳衣:'props/beach/yongyi',
  风筝:'props/beach/fengzheng',
  秋千:'props/beach/qiuqian',
  摩天轮:'props/beach/motianlun',
  游泳池:'props/pool/youyongchi',
  泳裤:'props/pool/yongku',
  泳帽:'props/pool/yongmao',
  泳镜:'props/pool/yongjing',
  救生圈:'props/pool/jiushengquan',
  浅水区:'props/pool/qianshuiqu',
  深水区:'props/pool/shenshuiqu',
  牛奶:'props/mart/niunai',
  可乐:'props/mart/kele',
  雪碧:'props/mart/xuebi',
  薯片:'props/mart/shupian',
  寿司:'props/mart/shousi',
  饮料:'props/mart/yinliao',
  矿泉水:'props/mart/kuangquanshui',
  橙汁:'props/mart/chengzhi',
  酸奶:'props/mart/suannai',
  糖果:'props/mart/tangguo',
  冰淇淋:'props/mart/bingqilin',
  方便面:'props/mart/fangbianmian',
  火腿肠:'props/mart/huotuichang',
  饭团:'props/mart/fantuan',
  零食:'props/mart/lingshi',
  瓶子:'props/mart/pingzi',
  货架:'props/mart/huojia',
  圆:'props/shape/yuan',
  半圆:'props/shape/banyuan',
  正方形:'props/shape/zhengfangxing',
  长方形:'props/shape/changfangxing',
  三角形:'props/shape/sanjiaoxing',
  线:'props/shape/xian',
  角:'props/shape/jiao',
  星星:'props/shape/xingxing',
  盒子:'props/shape/hezi',
  拼豆:'props/shape/pindou',
  豆子:'props/shape/douzi',
  图案:'props/shape/tuan',
  形状:'props/shape/xingzhuang',
  小猫:'props/shape/xiaomao',
  工具:'props/shape/gongju',
  剪刀:'props/shape/jianzhi',
  胶水:'props/shape/jiaoshui',
};
 function write(el,[z,en,icon,pics,alias],answer=false){
  if(!answer&&!pics&&propPics[z]){
   const img=node('img','fruit-photo');img.alt='';
   img.src='art/'+propPics[z]+'.webp';
   el.append(img)
  }
  if(pics){
   const img=node('img','fruit-photo');img.alt='';img.loading='lazy';img.src='art/fruits/'+pics[0]+'.webp';el.append(img);
   if(!answer&&pics.length>1)el.append(node('span','variants','1 / '+pics.length));
  }
  if(!answer&&icon)el.append(node('span','picture',icon));
  if(show.py)el.append(node('span','roman',spell(z)));
  if(show.zh||(!show.py&&(answer||!show.en)))el.append(node('b','',z));
  if(alias&&show.zh&&!answer)el.append(node('small','fruit-alias','也叫'+alias));
  if(show.en&&!answer)el.append(node('span','gloss',en));
 }
 function open(fruits=false){
  stopSpeech();
  if(!modal){
   modal=node('dialog','themes');modal.setAttribute('aria-label','主题词汇学习单元');document.body.append(modal);
   modal.onclose=stopSpeech;
  }
  modal.showModal();category='';choose(active.placeId,fruits?'fruit':active.room)
 }
 function choose(place,room){
  group=units.filter(u=>u.place===place);unit=group.find(u=>u.room===({popcorn:'tickets',cinema:'tickets',hall:'school',elevator:'lift',room:'hotel',security:'airport',gate:'airport',baggage:'airport',pharmacy:'register',fitting:'fitting'})[room])||group.find(u=>u.room===room)||group[0];study()
 }
 function study(){exam=null;draw()}
 function shuffled(a){
  let arr=a.slice();for(let i=arr.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr
 }
 function test(){exam={order:shuffled(cards()).slice(0,5),index:0,wrong:[]};draw()}
 function draw(){
  stopSpeech();modal.replaceChildren();
  const head=node('header','topic-head'),list=node('select','');list.setAttribute('aria-label','切换词汇地点');
  scenes.forEach(s=>list.add(new Option(s.id==='fruit'?'水果店 · 水果特辑':s.zh,s.id,false,unit.place===s.id)));list.onchange=()=>choose(list.value);
  head.append(list,node('strong','','主题词汇学习单元'),action('×',()=>modal.close(),'dismiss'));head.lastChild.setAttribute('aria-label','关闭');modal.append(head);
  const nav=node('nav','topic-tabs');
  group.forEach(u=>nav.append(action(u.title,()=>{unit=u;study()},u===unit?'current':'')));
  modal.append(nav);
  const bar=node('div','topic-bar');bar.append(node('b','',exam?'听词选择 · '+Math.min(5,exam.index+1)+' / 5':unit.title+' · '+cards().length+' 词'),action(exam?'返回词卡':'听词练习',exam?study:test,'current'));modal.append(bar);
  if(unit===feature&&!exam){
   const filter=node('select','');filter.setAttribute('aria-label','水果分类');
   for(const cat of ['',...new Set(fruitFeature.map(p=>p[5]))])filter.add(new Option(cat||'全部分类',cat,false,cat===category));
   filter.onchange=()=>{category=filter.value;study()};bar.insertBefore(filter,bar.lastChild)
  }
  const grid=node('div','theme-grid'+(unit===feature?' fruit-grid':''));
  function speakCard(pair,cls){
   const b=action('',()=>{modal.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'));b.classList.add('lit');
    if(pair[3]?.length>1){
     const i=((+b.dataset.picture||0)+1)%pair[3].length;b.dataset.picture=i;
     b.querySelector('img').src='art/fruits/'+pair[3][i]+'.webp';b.querySelector('.variants').textContent=(i+1)+' / '+pair[3].length
    }
    readMandarin(pair[0],b)},cls);write(b,pair);return b
  }
  if(!exam){
   modal.append(speakCard(unit.model,'model-line'));
   if(unit===feature)modal.append(node('p','fruit-tip','点击词卡听读，有多张图片的词卡会同时换图。'));
   cards().forEach(pair=>grid.append(speakCard(pair,'topic-card')));
  }else if(exam.index===5){
   modal.append(node('h3','',exam.wrong.length?'首次答对 '+(5-exam.wrong.length)+' / 5 · 再听一听':'全部答对！'),action('再练一组',test));
   exam.wrong.forEach(pair=>grid.append(speakCard(pair,'topic-card')))
  }else{
   const target=exam.order[exam.index],repeat=action('听一听，选出对应的词',()=>readMandarin(target[0],repeat),'model-line'),feedback=node('div','response');
   feedback.setAttribute('aria-live','polite');modal.append(repeat,feedback);
   shuffled([target,...shuffled(cards().filter(p=>p!==target)).slice(0,3)]).forEach(pair=>{
    const b=action('',()=>{
     if(pair!==target){
      if(!exam.wrong.includes(target))exam.wrong.push(target);
      b.classList.add('wrong');b.disabled=true;feedback.textContent='再听一次';repeat.click();return
     }
     b.classList.add('lit');Array.from(grid.children).forEach(c=>c.disabled=true);
     feedback.textContent='✓ '+target[0]+(show.en?' · '+target[1]:'');
     feedback.append(action(exam.index===4?'看结果':'下一题',()=>{exam.index++;draw()},'current'))
    },'topic-card');write(b,pair,true);grid.append(b)
   });
   repeat.click()
  }
  modal.append(grid);modal.scrollTop=0;
 }
 return {open,units}
})();

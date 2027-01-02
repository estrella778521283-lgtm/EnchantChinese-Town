// Each lesson has one home. Rooms select the illustration and the reusable cast layout.
const rooms={
 zoo:['Dòngwùyuán','动物园','Zoo'],circus:['Mǎxìtuán','马戏团','Circus'],
 gym:['Jiànshēnfáng','健身房','Gym'],museum:['Bówùguǎn','博物馆','Museum'],
 tickets:['Diànyǐng shòupiàochù','电影售票处','Cinema box office'],
 popcorn:['Bàomǐhuā guìtái','爆米花柜台','Popcorn counter'],
 cinema:['Diànyǐngyuàn · Yǐngtīng','电影院 · 影厅','Cinema auditorium'],
 cafe:['Diǎndān guìtái','点单柜台','Order counter'],coffeeSeat:['Zuòwèi qū','座位区','Seating area'],pickup:['Qǔcān qū','取餐区','Pick-up counter'],
 fruit:['Shuǐguǒ qū','水果挑选区','Fruit display'],scale:['Chēngzhòng qū','称重区','Weighing station'],payFruit:['Shuǐguǒdiàn shōuyíntái','水果店收银台','Fruit checkout'],
 breakfast:['Zǎocāndiàn','早餐店','Breakfast shop'],bubble:['Nǎichádiàn','奶茶店','Bubble tea shop'],mart:['Biànlìdiàn','便利店','Convenience store'],
 clothing:['Fúzhuāngdiàn','服装店','Clothing shop'],beads:['Pīndòudiàn','拼豆店','Bead studio'],fitting:['Shìyījiān','试衣间','Fitting room'],mall:['Shāngchǎng dàtīng','商场大厅','Mall lobby'],
 school:['Jiàoshì','教室','Classroom'],hall:['Zǒuláng','走廊','Corridor'],office:['Bàngōngshì','办公室','Office'],
 apartment:['Gōngyù kètīng','公寓客厅','Living room'],kitchen:['Chúfáng','厨房','Kitchen'],bedroom:['Wòshì','卧室','Bedroom'],
 hotel:['Jiǔdiàn dàtīng','酒店大堂','Hotel lobby'],elevator:['Diàntī kǒu','电梯口','Elevator lobby'],room:['Jiǔdiàn kèfáng','酒店客房','Hotel room'],
 airport:['Zhíjī guìtái','值机柜台','Check-in counter'],security:['Ānjiǎn chù','安检处','Security checkpoint'],gate:['Dēngjīkǒu','登机口','Boarding gate'],baggage:['Xíngli tíqǔ chù','行李提取处','Baggage claim'],arrivals:['Dàodá dàtīng','到达大厅','Arrivals hall'],pickupTaxi:['Jīchǎng shàngchē diǎn','机场上车点','Airport taxi pick-up'],
 road:['Chūzūchē nèi','出租车内','Inside a taxi'],ward:['Bìngfáng','病房','Hospital ward'],register:['Guàhào chù','挂号处','Registration'],pharmacy:['Yàofáng','药房','Pharmacy'],hospital:['Zhěnshì','诊室','Consultation room'],
 restaurant:['Cāntīng · Yòngcān qū','餐厅 · 用餐区','Dining area'],payFood:['Cāntīng shōuyíntái','餐厅收银台','Restaurant checkout'],
 trail:['Shānjiǎo','山脚','Trailhead'],mountain:['Bànshānyāo','半山腰','Mountainside'],summit:['Shāndǐng','山顶','Summit'],fish:['Hébiān diàoyú','河边钓鱼','Fishing by the river'],
 train:['Dìtiě chēxiāng','地铁车厢','Metro train'],exit:['Dìtiě chūkǒu','地铁出口','Metro exit'],subway:['Dìtiě rùkǒu','地铁入口','Metro entrance']
};

Object.assign(rooms,{
 techo:['Déchóng Guójì Jīchǎng','柬埔寨 · 德崇国际机场','Techo International Airport'],
 cruise:['Yóulún jiǎbǎn','邮轮甲板','Cruise deck'],cook:['Gōngyù chúfáng','公寓厨房','Apartment kitchen'],
 coach:['Lièchē chēxiāng','列车车厢','Train carriage'],lift:['Jiǔdiàn diàntī','酒店电梯','Hotel elevator'],
 park:['Gōngyuán','公园','Park']
});

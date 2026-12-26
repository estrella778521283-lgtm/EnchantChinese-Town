// Stable art IDs also identify the transparent portraits in the EC-Leads library.
// Staff casting is scoped to a room. A new job never inherits a uniform by title.
const townStaff=[
 [2,'barista','cafe pickup','店员','咖啡师','Kāfēishī','Barista'],
 [8,'airport_staff','airport gate','工作人员','机场地勤','Jīchǎng dìqín','Airport ground staff'],
 [11,'mall_guide','mall','工作人员','商场咨询员','Shāngchǎng zīxúnyuán','Mall guide'],
 [12,'stylist','clothing','店员','服装导购','Fúzhuāng dǎogòu','Clothing sales associate'],
 [13,'bead_tutor','beads','拼豆老师','拼豆老师','Pīndòu lǎoshī','Bead craft instructor'],
 [14,'fitting','fitting','店员','试衣间店员','Shìyījiān diànyuán','Fitting room attendant'],
 [15,'tea','bubble','店员','奶茶店员','Nǎichá diànyuán','Bubble tea maker'],
 [16,'greengrocer','fruit scale','店员','水果店员','Shuǐguǒ diànyuán','Fruit seller'],
 [17,'mart','mart','店员','便利店店员','Biànlìdiàn diànyuán','Convenience store clerk'],
 [18,'baker','bakery','店员','面包师','Miànbāoshī','Baker'],
 [19,'breakfast','breakfast','店员','早餐店老板','Zǎocāndiàn lǎobǎn','Breakfast shop owner'],
 [20,'restaurant','payFood','店员','餐厅收银员','Cāntīng shōuyínyuán','Restaurant cashier'],
 [21,'concierge','hotel','前台','酒店前台','Jiǔdiàn qiántái','Hotel receptionist'],
 [22,'metro','subway','工作人员','地铁站务员','Dìtiě zhànwùyuán','Metro station attendant'],
 [23,'cabin','plane','空乘','空乘','Kōngchéng','Flight attendant'],
 [24,'pharmacist','pharmacy','药师','药师','Yàoshī','Pharmacist'],
 [25,'security','security','安检员','安检员','Ānjiǎnyuán','Security officer'],
 [26,'fruit_checkout','payFruit','店员','水果店收银员','Shuǐguǒdiàn shōuyínyuán','Fruit shop cashier']
].map(([id,key,areas,source,zh,py,en])=>({id,key,areas:areas.split(' '),source,zh,py,en,src:id<11?'c'+id+'_listen':'staff/ec'+id+'_'+key}));
function assignTownStaff(lessons){
 for(const lesson of lessons){
  const staff=townStaff.find(c=>c.areas.includes(lesson.room)&&lesson.role.includes(c.source));
  if(!staff)continue;
  lesson.staff=staff;
  lesson.role=lesson.role.map(z=>z===staff.source?staff.zh:z);
 }
}

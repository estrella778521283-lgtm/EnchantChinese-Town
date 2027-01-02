// Existing lesson indices are saved in local progress. New paths append after R22.
function installIndustries(){
 const fields={I:[10,'技术员','同事'],G:[0,'导游','游客'],H:[1,'前台','客人'],B:[2,'业务员','客户'],L:[3,'仓管员','同事'],A:[8,'维修员','车主'],M:[9,'师傅','学徒']};
 const pictures={
  it0:['电脑',46,69],it1:['路由器',44,73],it2:['表格',53,38],it3:['打印机',49,66],
  tour:['导游',33,42],gscene4:['导游',52,38],gscene5:['游客',68,44],gscene6:['博物馆',38,16],gscene7:['钱包',46,68],
  call:['电话',39,38],suite:['床',63,58],bell:['行李箱',49,79],reception:['房卡',47,51],
  business:['样品',44,57],quote:['样品',44,57],online:['电脑',55,67],camera:['相机',55,49],
  warehouse:['货架',17,44],packing:['胶带',35,63],delivery:['包裹',54,62],logistics:['扫码器',40,61],
  service:['工单',44,65],auto:['发动机',46,46],wheel:['轮胎',42,30],mecha:['机械臂',52,29],design:['齿轮',80,83],safety:['安全帽',31,19],
  hfront:['前台',44,55],hserve:['客人',84,52],hwake:['前台',42,45],hmsg:['前台',30,52],hout:['房费',28,72],hdept:['工程部',55,40],hroom:['毛巾',40,70]
 };
 function words(data){
  return data.split('|').map(s=>{
   const [w,lo,en,th,fr,kind]=s.split('/');
   if(lo)lex[w]=[lo,th,fr,en];
   if(!wordTypes[w])wordTypes[w]=kind||'名词';
   return w
  })
 }
 words('导游/ຜູ້ນຳທ່ຽວ/guide/มัคคุเทศก์/guide|游客/ນັກທ່ອງທ່ຽວ/tourist/นักท่องเที่ยว/touriste|前台/ພະນັກງານຕ້ອນຮັບ/receptionist/พนักงานต้อนรับ/réceptionniste|客人/ແຂກ/guest/แขก/client|业务员/ພະນັກງານຂາຍ/sales representative/พนักงานขาย/commercial|客户/ລູກຄ້າ/customer/ลูกค้า/client|仓管员/ພະນັກງານສາງ/storekeeper/เจ้าหน้าที่คลัง/magasinier|维修员/ຊ່າງສ້ອມ/technician/ช่างซ่อม/technicien|车主/ເຈົ້າຂອງລົດ/car owner/เจ้าของรถ/propriétaire|师傅/ນາຍຊ່າງ/supervisor/ช่างใหญ่/chef d’atelier|学徒/ຜູ້ຝຶກງານ/apprentice/ผู้ฝึกงาน/apprenti')
 words('床/ຕຽງ/bed/เตียง/lit|电话/ໂທລະສັບ/telephone/โทรศัพท์/téléphone|相机/ກ້ອງຖ່າຍຮູບ/camera/กล้อง/appareil photo|货架/ຊັ້ນວາງສິນຄ້າ/rack/ชั้นวาง/étagère|胶带/ສະກັອດ/packing tape/เทปกาว/ruban adhésif|包裹/ພັດສະດຸ/parcel/พัสดุ/colis|扫码器/ເຄື່ອງສະແກນ/scanner/เครื่องสแกน/lecteur de codes|工单/ໃບງານ/work order/ใบงาน/ordre de travail|发动机/ເຄື່ອງຈັກ/engine/เครื่องยนต์/moteur|轮胎/ຢາງລົດ/tire/ยางรถ/pneu|机械臂/ແຂນກົນ/robotic arm/แขนกล/bras robotisé|齿轮/ເຟືອງ/gear/เฟือง/engrenage')
 function lesson(id,img,heading,objective,choices,dialogue){
  const [category,staff,guest]=id==='L10'?[3,'快递员','收货人']:fields[id[0]], [title,lao,en,th,fr]=heading.split('/');
  const [goal,goalLo]=objective.split('/');
  const opts=words(choices), [noun,x,y]=pictures[img];
  art[img]='images/'+img+'.webp?v=g4';scenePoints[id]=[[noun,x,y]];
  titleText[id]=[lao,th,fr,en];tasks.push(goal);taskLo.push(goalLo);
  const lines=dialogue.split('|').map(pair=>pair.split('/'));
  lessons.push({id,img,category,staff,guest,title,opts,extra:opts,words:[...new Set([noun,...opts,staff,guest])],lines});
 }
 lesson('G6','gscene4','集合时间/ເວລານັດພົບ/Meeting time/เวลานัดพบ/Heure du rendez-vous','约好集合时间/ນັດເວລາພົບກັນ','九点/ເກົ້າໂມງ/nine/เก้าโมง/neuf heures/时间词|九点半/ເກົ້າໂມງເຄິ່ງ/nine thirty/เก้าโมงครึ่ง/neuf heures et demie/时间词|十点/ສິບໂມງ/ten/สิบโมง/dix heures/时间词','参观以后在哪儿集合？/ຫຼັງຈາກຢ້ຽມຊົມແລ້ວນັດພົບຢູ່ໃສ?|请回到大门口。/ກະລຸນາກັບມາທີ່ປະຕູໃຫຍ່|我们@集合吗？/ພວກເຮົານັດພົບກັນຕອນ@ບໍ?|对，请在@以前回来。/ແມ່ນ ກະລຸນາກັບມາກ່ອນ@')
 lesson('G7','gscene5','参观礼仪/ມາລະຍາດໃນການຢ້ຽມຊົມ/Visitor etiquette/มารยาทในการเข้าชม/Règles de visite','说明参观规则/ອະທິບາຍລະບຽບ','拍照/ຖ່າຍຮູບ/take photos/ถ่ายรูป/photographier/动词|录像/ຖ່າຍວິດີໂອ/film/ถ่ายวิดีโอ/filmer/动词|打电话/ໂທລະສັບ/make a call/โทรศัพท์/téléphoner/动词','进大殿要注意什么？/ເຂົ້າສິມຕ້ອງລະວັງຫຍັງ?|请先看门口的提示。/ກະລຸນາເບິ່ງປ້າຍຢູ່ປະຕູກ່ອນ|里面可以@吗？/ຢູ່ຂ້າງໃນ@ໄດ້ບໍ?|这里不行，请到外面@。/ຢູ່ນີ້ບໍ່ໄດ້ ກະລຸນາອອກໄປ@ຢູ່ຂ້າງນອກ')
 lesson('G8','gscene6','路线安排/ແຜນການເດີນທາງ/Planning a route/จัดเส้นทาง/Itinéraire','商量下一站/ປຶກສາຈຸດຕໍ່ໄປ','博物馆/ຫໍພິພິທະພັນ/museum/พิพิธภัณฑ์/musée|夜市/ຕະຫຼາດກາງຄືນ/night market/ตลาดกลางคืน/marché de nuit|河边/ແຄມນ້ຳ/riverside/ริมแม่น้ำ/bord du fleuve','下午有自由活动吗？/ຕອນບ່າຍມີເວລາອິດສະຫຼະບໍ?|有，您想去哪儿？/ມີ ທ່ານຢາກໄປໃສ?|我想去@。/ຂ້ອຍຢາກໄປ@|去@可以坐公交车。/ໄປ@ສາມາດຂຶ້ນລົດເມໄດ້')
 lesson('G9','gscene7','寻找失物/ຊອກຫາຂອງເສຍ/Lost property/ตามหาของหาย/Objets perdus','描述丢失的物品/ບອກລັກສະນະຂອງທີ່ເສຍ','钱包/ກະເປົາເງິນ/wallet/กระเป๋าเงิน/portefeuille|手机|护照','不好意思，我丢东西了。/ຂໍໂທດ ຂ້ອຍເຮັດຂອງເສຍ|您丢了什么？/ທ່ານເສຍຫຍັງ?|我的@不见了。/ຂ້ອຍຊອກຫາ@ບໍ່ເຫັນ|我帮您去服务台找@。/ຂ້ອຍຈະຊ່ວຍໄປຊອກຫາ@ຢູ່ບ່ອນບໍລິການ')
 lesson('G10','bell','送团服务/ສົ່ງຄະນະທ່ອງທ່ຽວ/Seeing the group off/ส่งคณะทัวร์/Départ du groupe','确认送客地点/ຢືນຢັນຈຸດສົ່ງແຂກ','机场|火车站/ສະຖານີລົດໄຟ/railway station/สถานีรถไฟ/gare|酒店/ໂຮງແຮມ/hotel/โรงแรม/hôtel','行李都放好了吗？/ຈັດກະເປົາຄົບແລ້ວບໍ?|放好了。您在哪儿下车？/ແລ້ວ ທ່ານຈະລົງລົດຢູ່ໃສ?|请送我去@。/ກະລຸນາໄປສົ່ງຂ້ອຍທີ່@|好，到了@我叫您。/ໄດ້ ຮອດ@ແລ້ວຂ້ອຍຈະບອກ')
 // Hotel front office · 课程顺序对照《中文＋酒店管理（初级）》10 课
 lesson('H1','hfront','酒店前厅/ຫ້ອງໂຖງໂຮງແຮມ/Hotel lobby/ล็อบบี้โรงแรม/Hall de l’hôtel','认识前厅岗位/ຮູ້ຈັກຕຳແໜ່ງວຽກ','礼宾员/ນາຍປະຕູ/concierge/พนักงานยกกระเป๋า/concierge|大堂副理/ຜູ້ຊ່ວຍຜູ້ຈັດການຫ້ອງໂຖງ/assistant lobby manager/ผู้ช่วยผู้จัดการล็อบบี้/adjoint du chef de hall|前台接待员/ພະນັກງານຕ້ອນຮັບ/receptionist/พนักงานต้อนรับ/réceptionniste','您好，我第一次来这里。/ສະບາຍດີ ຂ້ອຍມານີ້ເທື່ອທຳອິດ|欢迎光临，我帮您拿行李。/ຍິນດີຕ້ອນຮັບ ຂ້ອຍຈະຊ່ວຍຖືກະເປົາ|谢谢，请问@在哪儿？/ຂອບໃຈ ຂໍຖາມແດ່ @ຢູ່ໃສ?|他在大厅右边，我帮您叫@。/ລາວຢູ່ຂວາມືຂອງຫ້ອງໂຖງ ຂ້ອຍຈະຊ່ວຍເອີ້ນ@')
 lesson('H2','hserve','服务用语/ປໂຍກບໍລິການ/Service expressions/ประโยคบริการ/Formules de service','使用前台礼貌用语/ໃຊ້ປໂຍກບໍລິການທີ່ສຸພາບ','出示证件/ສະແດງເອກະສານ/show your ID/แสดงเอกสาร/présenter une pièce d’identité/动词短语|签名确认/ລົງຊື່ຢືນຢັນ/sign to confirm/เซ็นยืนยัน/signer pour confirmer/动词短语|留个电话/ໃຫ້ເບີໂທ/leave a phone number/ให้เบอร์โทร/laisser un numéro/动词短语','你好，我预订了今天的双床房。/ສະບາຍດີ ຂ້ອຍຈອງຫ້ອງສອງຕຽງມື້ນີ້ໄວ້|欢迎光临，请先核对预订信息。/ຍິນດີຕ້ອນຮັບ ກະລຸນາກວດຂໍ້ມູນການຈອງກ່ອນ|好的，需要我@吗？/ໄດ້ ຕ້ອງການໃຫ້ຂ້ອຍ@ບໍ?|是的，请@。/ແມ່ນ ກະລຸນາ@')
 lesson('H3','suite','房间类型/ປະເພດຫ້ອງ/Types of hotel rooms/ประเภทห้องพัก/Types de chambres','介绍房型/ແນະນຳປະເພດຫ້ອງ','单人间/ຫ້ອງດ່ຽວ/single room/ห้องเดี่ยว/chambre simple|双床房/ຫ້ອງສອງຕຽງ/twin room/ห้องสองเตียง/chambre à deux lits|大床房/ຫ້ອງຕຽງໃຫຍ່/double room/ห้องเตียงใหญ่/chambre double','我能先看一下房间吗？/ຂ້ອຍຂໍເບິ່ງຫ້ອງກ່ອນໄດ້ບໍ?|可以，您想看哪种？/ໄດ້ ທ່ານຢາກເບິ່ງຫ້ອງແບບໃດ?|我想看看@。/ຂ້ອຍຢາກເບິ່ງ@|这边就是@，请进。/ນີ້ແມ່ນ@ ເຊີນເຂົ້າ')
 lesson('H4','call','预订房间/ຈອງຫ້ອງ/Room reservation/จองห้องพัก/Réservation','确认入住晚数/ຢືນຢັນຈຳນວນຄືນ','一晚/ໜຶ່ງຄືນ/one night/หนึ่งคืน/une nuit/数量短语|两晚/ສອງຄືນ/two nights/สองคืน/deux nuits/数量短语|三晚/ສາມຄືນ/three nights/สามคืน/trois nuits/数量短语','我想订明天的双床房。/ຂ້ອຍຢາກຈອງຫ້ອງສອງຕຽງສຳລັບມື້ອື່ນ|请问您住几晚？/ທ່ານຈະພັກຈັກຄືນ?|我住@。/ຂ້ອຍພັກ@|好的，为您预订@，请留个电话。/ໄດ້ ຈອງໃຫ້@ ຂໍເບີໂທແດ່')
 lesson('H5','reception','入住登记/ລົງທະບຽນເຂົ້າພັກ/Check-in/เช็กอิน/Enregistrement','核对预订信息/ກວດຂໍ້ມູນການຈອງ','姓名/ຊື່/name/ชื่อ/nom|订单号/ເລກຄຳສັ່ງຊື້/order number/เลขคำสั่งซื้อ/numéro de commande|手机号/ເບີໂທລະສັບ/mobile number/เบอร์มือถือ/numéro de portable','我来办理入住。/ຂ້ອຍມາແຈ້ງເຂົ້າພັກ|请出示护照，我查一下预订。/ຂໍເບິ່ງໜັງສືຜ່ານແດນ ຂ້ອຍຈະກວດການຈອງ|还需要我的@吗？/ຕ້ອງການ@ຂອງຂ້ອຍອີກບໍ?|是的，请在这里填写@。/ແມ່ນ ກະລຸນາຂຽນ@ຢູ່ນີ້')
 lesson('H6','bell','迎送宾客/ຕ້ອນຮັບ ແລະ ສົ່ງແຂກ/Meeting and seeing off guests/ต้อนรับและส่งแขก/Accueil et départ','迎接客人并寄存行李/ຕ້ອນຮັບແຂກ ແລະ ຝາກກະເປົາ','一件/ໜຶ່ງອັນ/one item/หนึ่งชิ้น/un article/数量短语|两件/ສອງອັນ/two items/สองชิ้น/deux articles/数量短语|三件/ສາມອັນ/three items/สามชิ้น/trois articles/数量短语','我早到了，现在能办入住吗？/ຂ້ອຍມາກ່ອນເວລາ ລົງທະບຽນໄດ້ບໍ?|十二点以后才能办，我先帮您寄存行李。/ຫຼັງສິບສອງໂມງຈຶ່ງໄດ້ ຂ້ອຍຈະຊ່ວຍຝາກກະເປົາກ່ອນ|好的，一共@。/ໄດ້ ທັງໝົດ@|收到，@行李，请拿好行李牌。/ຮັບແລ້ວ ກະເປົາ@ ກະລຸນາເກັບປ້າຍໄວ້')
 lesson('H7','hwake','叫早服务/ບໍລິການປຸກ/Wake-up call/บริการปลุก/Appel de réveil','记录叫早时间/ບັນທຶກເວລາປຸກ','六点/ຫົກໂມງ/six/หกโมง/six heures/时间词|六点半/ຫົກໂມງເຄິ່ງ/six thirty/หกโมงครึ่ง/six heures et demie/时间词|七点/ເຈັດໂມງ/seven/เจ็ดโมง/sept heures/时间词','明早能叫醒我吗？/ມື້ອື່ນຕອນເຊົ້າປຸກຂ້ອຍໄດ້ບໍ?|可以，您想几点起床？/ໄດ້ ທ່ານຢາກຕື່ນຈັກໂມງ?|请@给我打电话。/ກະລຸນາໂທຫາຂ້ອຍຕອນ@|好的，明早@叫您。/ໄດ້ ຈະປຸກທ່ານມື້ອື່ນເຊົ້າຕອນ@')
 lesson('H8','hmsg','留言服务/ຝາກຂໍ້ຄວາມ/Message service/บริการฝากข้อความ/Service de messages','转告见面地点/ບອກສະຖານທີ່ພົບກັນ','大厅/ຫ້ອງໂຖງ/lobby/ล็อบบี้/hall|餐厅/ຮ້ານອາຫານ/restaurant/ห้องอาหาร/restaurant|门口/ປະຕູ/entrance/หน้าประตู/entrée','我想给李先生留言。/ຂ້ອຍຢາກຝາກຂໍ້ຄວາມໃຫ້ທ່ານຫຼີ|请说，我记一下。/ເຊີນເວົ້າ ຂ້ອຍຈະຈົດໄວ້|请告诉他，我在@等他。/ຊ່ວຍບອກລາວວ່າຂ້ອຍລໍຖ້າຢູ່@|好的，您在@等他，对吗？/ໄດ້ ທ່ານລໍຖ້າລາວຢູ່@ ແມ່ນບໍ?')
 lesson('H9','hout','退房服务/ຄືນຫ້ອງ/Checking out/เช็กเอาต์/Départ','解释账单项目/ອະທິບາຍໃບບິນ','房费/ຄ່າຫ້ອງ/room charge/ค่าห้อง/prix de la chambre|早餐费/ຄ່າອາຫານເຊົ້າ/breakfast charge/ค่าอาหารเช้า/frais de petit déjeuner|洗衣费/ຄ່າຊັກເຄື່ອງ/laundry charge/ค่าซักรีด/frais de blanchisserie','我来退房，这是房卡。/ຂ້ອຍມາຄືນຫ້ອງ ນີ້ບັດຫ້ອງ|请看一下账单。/ກະລຸນາເບິ່ງໃບບິນ|这里包括@吗？/ລວມ@ແລ້ວບໍ?|是的，这一项就是@。/ແມ່ນ ລາຍການນີ້ແມ່ນ@')
 lesson('H10','hdept','部门沟通/ຕິດຕໍ່ພະແນກ/Interdepartmental communication/ติดต่อแผนก/Communication entre services','转接电话/ໂອນສາຍ','客房部/ພະແນກຫ້ອງພັກ/housekeeping/แผนกแม่บ้าน/service des étages|工程部/ພະແນກຊ່າງ/maintenance/แผนกช่าง/service technique|餐饮部/ພະແນກອາຫານ/food and beverage/แผนกอาหาร/restauration','您好，可以帮我转电话吗？/ຊ່ວຍໂອນສາຍໃຫ້ໄດ້ບໍ?|请问找哪个部门？/ຕ້ອງການພະແນກໃດ?|请帮我转@。/ຂໍໂອນໄປ@|请稍等，正在为您转接@。/ກະລຸນາລໍຖ້າ ກຳລັງໂອນໄປ@')
 lesson('H11','hroom','客房服务/ບໍລິການຫ້ອງພັກ/Room service/บริการห้องพัก/Service en chambre','礼貌回应需求/ຕອບຮັບຢ່າງສຸພາບ','毛巾/ຜ້າເຊັດຕົວ/towel/ผ้าเช็ดตัว/serviette|拖鞋/ເກີບແຕະ/slippers/รองเท้าแตะ/chaussons|牙刷/ແປງຖູແຂ້ວ/toothbrush/แปรงสีฟัน/brosse à dents','您好，我住六零八。/ສະບາຍດີ ຂ້ອຍຢູ່ຫ້ອງ 608|您好，您需要什么？/ສະບາຍດີ ທ່ານຕ້ອງການຫຍັງ?|麻烦送@到房间来。/ລົບກວນເອົາ@ມາໃຫ້ແດ່|好的，马上给您送@。/ໄດ້ ຈະສົ່ງ@ໃຫ້ທັນທີ')
 // Compact scenario rows share a bilingual exchange only when the communicative task is the same.
 const frames={
  check:'现在可以提交了吗？/ຕອນນີ້ສົ່ງໄດ້ແລ້ວບໍ?|请先核对一下信息。/ກະລຸນາກວດຂໍ້ມູນກ່ອນ|需要核对@吗？/ຕ້ອງກວດ@ບໍ?|对，@必须准确。/ແມ່ນ @ຕ້ອງຖືກຕ້ອງ',
  send:'我还没收到资料。/ຂ້ອຍຍັງບໍ່ໄດ້ຮັບເອກະສານ|您还缺什么？/ທ່ານຍັງຂາດຫຍັງ?|请把@发给我。/ກະລຸນາສົ່ງ@ໃຫ້ຂ້ອຍ|好的，我马上发@。/ໄດ້ ຂ້ອຍຈະສົ່ງ@ທັນທີ',
  find:'我刚来，不太熟悉这里。/ຂ້ອຍຫາກໍມາ ຍັງບໍ່ຄຸ້ນບ່ອນນີ້|你要找什么？/ເຈົ້າຊອກຫາຫຍັງ?|@在哪儿？/@ຢູ່ໃສ?|@就在右边，我带你去。/@ຢູ່ເບື້ອງຂວາ ຂ້ອຍຈະພາໄປ',
  count:'这批货都清点了吗？/ນັບສິນຄ້າຊຸດນີ້ໝົດແລ້ວບໍ?|清点了。你那边有多少？/ນັບແລ້ວ ທາງເຈົ້າມີເທົ່າໃດ?|我数了一下，有@。/ຂ້ອຍນັບແລ້ວ ມີ@|我这里也是@，数量对得上。/ຂ້ອຍກໍໄດ້@ ຈຳນວນກົງກັນ',
  tool:'今天要准备什么？/ມື້ນີ້ຕ້ອງກຽມຫຍັງ?|先看看清单。/ເບິ່ງລາຍການກ່ອນ|需要准备@吗？/ຕ້ອງກຽມ@ບໍ?|需要，请把@拿来。/ຕ້ອງການ ກະລຸນາເອົາ@ມາ',
  record:'工作记录还没写完。/ບັນທຶກວຽກຍັງຂຽນບໍ່ແລ້ວ|哪一项还没填？/ຍັງບໍ່ໄດ້ຕື່ມລາຍການໃດ?|还没填@。/ຍັງບໍ່ໄດ້ຕື່ມ@|请把@写清楚。/ກະລຸນາຂຽນ@ໃຫ້ຊັດເຈນ'
 };
 const aims={
  B1:'请求介绍公司和产品/ຂໍໃຫ້ແນະນຳບໍລິສັດແລະສິນຄ້າ',B2:'请求发送报价单/ຂໍໃຫ້ສົ່ງໃບສະເໜີລາຄາ',B3:'询问样品颜色/ຖາມສີຂອງຕົວຢ່າງ',B4:'补齐开店资料/ກຽມເອກະສານໃຫ້ຄົບ',B5:'核对申请人的信息/ກວດຂໍ້ມູນຜູ້ສະໝັກ',B6:'说明运输需求/ບອກວິທີຂົນສົ່ງທີ່ຕ້ອງການ',B7:'区分退货、换货和退款/ແຍກການຄືນສິນຄ້າ ປ່ຽນສິນຄ້າ ແລະ ຄືນເງິນ',B8:'索取商品图片和说明/ຂໍຮູບແລະຄຳອະທິບາຍສິນຄ້າ',B9:'核对收货地址和数量/ກວດທີ່ຢູ່ແລະຈຳນວນ',B10:'协商发货日期/ນັດມື້ສົ່ງສິນຄ້າ',
  L1:'询问货架的位置/ຖາມບ່ອນຕັ້ງຊັ້ນວາງ',L2:'指明收货区和发货区/ຊີ້ບອກເຂດຮັບແລະເຂດສົ່ງ',L3:'核对数量、重量和批次/ກວດຈຳນວນ ນ້ຳໜັກ ແລະ ຊຸດສິນຄ້າ',L4:'确认搬运用品/ຢືນຢັນເຄື່ອງໃຊ້ຂົນຍ້າຍ',L5:'找到清洁用品/ຊອກຫາອຸປະກອນທຳຄວາມສະອາດ',L6:'复核货物箱数/ກວດຈຳນວນກ່ອງຄືນ',L7:'读出货架编号/ອ່ານເລກຊັ້ນວາງ',L8:'选择合适的包装/ເລືອກຫີບຫໍ່ທີ່ເໝາະສົມ',L9:'填写出库记录/ບັນທຶກການອອກສາງ',L10:'约定签收地点/ນັດບ່ອນຮັບສິນຄ້າ',
  A1:'核对车主和车辆信息/ກວດຂໍ້ມູນເຈົ້າຂອງແລະລົດ',A2:'记录车辆异常/ບັນທຶກອາການຜິດປົກກະຕິ',A3:'说清轮胎的位置/ບອກຕຳແໜ່ງຂອງລໍ້',A4:'询问配件和工时费/ຖາມຄ່າອາໄຫຼ່ແລະຄ່າແຮງງານ',A5:'索取维修单据/ຂໍເອກະສານການສ້ອມ',
  M1:'报告防护用品损坏/ແຈ້ງອຸປະກອນປ້ອງກັນເສຍ',M2:'按清单准备工具/ກຽມເຄື່ອງມືຕາມລາຍການ',M3:'用毫米描述零件尺寸/ບອກຂະໜາດເປັນມິນລິແມັດ',M4:'确认元件名称和型号/ຢືນຢັນຊື່ແລະຮຸ່ນອຸປະກອນ',M5:'补全设备异常记录/ຕື່ມບັນທຶກຂໍ້ຂັດຂ້ອງ'
 };
 words('房卡/ບັດຫ້ອງ/key card/คีย์การ์ด/carte de chambre|样品/ຕົວຢ່າງ/sample/ตัวอย่าง/échantillon|电脑/ຄອມພິວເຕີ/computer/คอมพิวเตอร์/ordinateur|办公室/ຫ້ອງການ/office/สำนักงาน/bureau|同事/ເພື່ອນຮ່ວມງານ/colleague/เพื่อนร่วมงาน/collègue|重量/ນ້ຳໜັກ/weight/น้ำหนัก/poids|安全帽/ໝວກນິລະໄພ/hard hat/หมวกนิรภัย/casque de sécurité')
 function row(id,img,title,options,script){
  const prompts={
   A1:'我约了今天来修车。/ຂ້ອຍນັດມາສ້ອມລົດມື້ນີ້|您好，请先核对维修工单。/ສະບາຍດີ ກະລຸນາກວດໃບງານສ້ອມກ່ອນ',
   A5:'今天可以取车了吗？/ມື້ນີ້ມາຮັບລົດໄດ້ບໍ?|可以，您还需要什么单据？/ໄດ້ ທ່ານຕ້ອງການເອກະສານຫຍັງອີກ?',
   L5:'下班前要打扫工作区。/ກ່ອນເລີກວຽກຕ້ອງອະນາໄມບ່ອນເຮັດວຽກ|你在找什么？/ເຈົ້າຊອກຫາຫຍັງ?',
   L8:'这批玻璃杯怎么打包？/ຈອກແກ້ວຊຸດນີ້ຫຸ້ມຫໍ່ແນວໃດ?|先看看包装材料清单。/ເບິ່ງລາຍການວັດສະດຸຫຸ້ມຫໍ່ກ່ອນ',
   M5:'设备报警了，我正在写交接记录。/ເຄື່ອງແຈ້ງເຕືອນ ຂ້ອຍກຳລັງບັນທຶກການສົ່ງວຽກ|哪一项还没填？/ຍັງບໍ່ໄດ້ຕື່ມລາຍການໃດ?'
  };
  let dialogue=frames[script]||script;
  if(prompts[id])dialogue=[prompts[id],...dialogue.split('|').slice(2)].join('|');
  lesson(id,img,title,aims[id],options,dialogue)
 }
 row('B1','business','洽谈合作/ເຈລະຈາຮ່ວມມື/Business meeting/เจรจาธุรกิจ/Négociation','公司/ບໍລິສັດ/company/บริษัท/entreprise|产品/ຜະລິດຕະພັນ/product/ผลิตภัณฑ์/produit|品牌/ຍີ່ຫໍ້/brand/แบรนด์/marque','很高兴认识您。/ຍິນດີທີ່ຮູ້ຈັກ|欢迎来我们公司。/ຍິນດີຕ້ອນຮັບມາບໍລິສັດພວກເຮົາ|能介绍一下你们的@吗？/ຊ່ວຍແນະນຳ@ຂອງທ່ານໄດ້ບໍ?|当然，这是我们的@介绍。/ໄດ້ ນີ້ແມ່ນຂໍ້ມູນ@ຂອງພວກເຮົາ')
 row('B2','quote','索取报价/ຂໍໃບສະເໜີລາຄາ/Request a quote/ขอใบเสนอราคา/Demander un devis','报价单/ໃບສະເໜີລາຄາ/quotation/ใบเสนอราคา/devis|产品目录/ລາຍການສິນຄ້າ/catalog/แค็ตตาล็อก/catalogue|合同/ສັນຍາ/contract/สัญญา/contrat','send')
 row('B3','quote','挑选样品/ເລືອກຕົວຢ່າງ/Select samples/เลือกตัวอย่าง/Choisir un échantillon','蓝色|红色|白色','这个样品还有别的颜色吗？/ຕົວຢ່າງນີ້ມີສີອື່ນບໍ?|有，您喜欢什么颜色？/ມີ ທ່ານມັກສີຫຍັງ?|我想看@的。/ຂ້ອຍຢາກເບິ່ງ@|好的，这是@的样品。/ໄດ້ ນີ້ແມ່ນຕົວຢ່າງ@')
 row('B4','online','准备开店资料/ກຽມເອກະສານເປີດຮ້ານ/Prepare shop documents/เตรียมเอกสารเปิดร้าน/Documents de boutique','营业执照/ໃບທະບຽນວິສາຫະກິດ/business license/ใบทะเบียนการค้า/licence commerciale|公司地址/ທີ່ຢູ່ບໍລິສັດ/company address/ที่อยู่บริษัท/adresse de l’entreprise|店铺名称/ຊື່ຮ້ານ/shop name/ชื่อร้าน/nom de boutique','send')
 row('B5','online','提交申请/ຍື່ນຄຳຮ້ອງ/Submit application/ยื่นใบสมัคร/Déposer une demande','姓名|手机号|店铺名称','check')
 row('B6','business','商定运输方式/ຕົກລົງວິທີຂົນສົ່ງ/Shipping method/วิธีจัดส่ง/Mode de transport','海运/ຂົນສົ່ງທາງເຮືອ/sea freight/ทางเรือ/transport maritime|空运/ຂົນສົ່ງທາງອາກາດ/air freight/ทางอากาศ/transport aérien|陆运/ຂົນສົ່ງທາງບົກ/land freight/ทางบก/transport terrestre','这批货怎么发？/ສິນຄ້າຊຸດນີ້ສົ່ງແນວໃດ?|您想用哪种运输方式？/ທ່ານຕ້ອງການຂົນສົ່ງແບບໃດ?|请帮我安排@。/ຊ່ວຍຈັດ@ໃຫ້ຂ້ອຍ|好的，我先查一下@的费用。/ໄດ້ ຂ້ອຍຈະກວດຄ່າ@ກ່ອນ')
 row('B7','online','回复售后需求/ຕອບລູກຄ້າຫຼັງການຂາຍ/After-sales service/บริการหลังการขาย/Service après-vente','退货/ສົ່ງສິນຄ້າຄືນ/return goods/คืนสินค้า/retourner/动词|换货/ປ່ຽນສິນຄ້າ/exchange goods/เปลี่ยนสินค้า/échanger/动词|退款/ເງິນຄືນ/get a refund/ขอเงินคืน/remboursement/动词','收到的商品有问题。/ສິນຄ້າທີ່ໄດ້ຮັບມີບັນຫາ|很抱歉，您希望怎么处理？/ຂໍອະໄພ ທ່ານຢາກໃຫ້ແກ້ໄຂແນວໃດ?|我想申请@。/ຂ້ອຍຢາກຂໍ@|我帮您提交@申请。/ຂ້ອຍຈະຊ່ວຍຍື່ນຄຳຮ້ອງ@')
 row('B8','camera','发布商品/ລົງສິນຄ້າ/List a product/ลงสินค้า/Publier un produit','商品图片/ຮູບສິນຄ້າ/product photos/ภาพสินค้า/photos du produit|尺寸表/ຕາຕະລາງຂະໜາດ/size chart/ตารางขนาด/guide des tailles|产品说明/ຄຳອະທິບາຍສິນຄ້າ/product description/รายละเอียดสินค้า/fiche produit','send')
 row('B9','online','核对订单/ກວດຄຳສັ່ງຊື້/Review order/ตรวจคำสั่งซื้อ/Vérifier la commande','订单号|收货地址/ທີ່ຢູ່ຮັບສິນຄ້າ/shipping address/ที่อยู่จัดส่ง/adresse de livraison|数量/ຈຳນວນ/quantity/จำนวน/quantité','check')
 row('B10','business','确认交期/ຢືນຢັນວັນສົ່ງສິນຄ້າ/Delivery date/วันส่งสินค้า/Date de livraison','周一/ວັນຈັນ/Monday/วันจันทร์/lundi/时间词|周三/ວັນພຸດ/Wednesday/วันพุธ/mercredi/时间词|周五/ວັນສຸກ/Friday/วันศุกร์/vendredi/时间词','订单已经确认了。/ຢືນຢັນຄຳສັ່ງຊື້ແລ້ວ|您希望什么时候发货？/ຕ້ອງການໃຫ້ສົ່ງມື້ໃດ?|能在@发货吗？/ສົ່ງ@ໄດ້ບໍ?|可以，我把发货日期改到@。/ໄດ້ ຂ້ອຍຈະປ່ຽນມື້ສົ່ງເປັນ@')
 row('L1','warehouse','认识仓库/ຮູ້ຈັກສາງ/Warehouse tour/รู้จักคลังสินค้า/Visite de l’entrepôt','仓库/ສາງ/warehouse/คลังสินค้า/entrepôt|货架|办公室','find')
 row('L2','warehouse','区分库区/ແຍກເຂດສາງ/Warehouse zones/พื้นที่คลัง/Zones de stockage','收货区/ເຂດຮັບສິນຄ້າ/receiving area/จุดรับสินค้า/réception|存储区/ເຂດເກັບສິນຄ້າ/storage area/พื้นที่จัดเก็บ/stockage|发货区/ເຂດສົ່ງສິນຄ້າ/dispatch area/จุดส่งสินค้า/expédition','find')
 row('L3','logistics','验收入库/ກວດຮັບເຂົ້າສາງ/Receiving goods/ตรวจรับสินค้า/Réception des marchandises','数量|重量|批次/ຊຸດສິນຄ້າ/batch/รุ่นสินค้า/lot','货到了，可以入库了吗？/ສິນຄ້າມາແລ້ວ ເຂົ້າສາງໄດ້ບໍ?|先看验收单。/ເບິ່ງໃບກວດຮັບກ່ອນ|我来核对@吧。/ຂ້ອຍຈະກວດ@|好，核对完@再登记。/ດີ ກວດ@ແລ້ວຈຶ່ງລົງທະບຽນ')
 row('L4','warehouse','搬运准备/ກຽມຂົນຍ້າຍ/Handling equipment/เตรียมขนย้าย/Manutention','推车/ລໍ້ຍູ້/trolley/รถเข็น/chariot|托盘/ພາເລດ/pallet/พาเลท/palette|手套/ຖົງມື/gloves/ถุงมือ/gants','tool')
 row('L5','packing','整理工作区/ຈັດບ່ອນເຮັດວຽກ/Workplace organization/จัดพื้นที่ทำงาน/Ranger le poste','工具箱/ກ່ອງເຄື່ອງມື/toolbox/กล่องเครื่องมือ/boîte à outils|垃圾桶/ຖັງຂີ້ເຫຍື້ອ/bin/ถังขยะ/poubelle|清洁用品/ອຸປະກອນທຳຄວາມສະອາດ/cleaning supplies/อุปกรณ์ทำความสะอาด/produits de nettoyage','find')
 row('L6','warehouse','清点库存/ກວດນັບສິນຄ້າ/Stocktaking/นับสต็อก/Inventaire','十箱/ສິບກ່ອງ/ten cartons/สิบกล่อง/dix cartons/数量短语|十二箱/ສິບສອງກ່ອງ/twelve cartons/สิบสองกล่อง/douze cartons/数量短语|二十箱/ຊາວກ່ອງ/twenty cartons/ยี่สิบกล่อง/vingt cartons/数量短语','count')
 row('L7','logistics','按单拣货/ເກັບສິນຄ້າຕາມໃບສັ່ງ/Order picking/หยิบสินค้า/Préparation de commande','一号货架/ຊັ້ນວາງເລກໜຶ່ງ/rack one/ชั้นหนึ่ง/rayon un|二号货架/ຊັ້ນວາງເລກສອງ/rack two/ชั้นสอง/rayon deux|三号货架/ຊັ້ນວາງເລກສາມ/rack three/ชั้นสาม/rayon trois','这件货放在哪儿？/ສິນຄ້ານີ້ວາງຢູ່ໃສ?|看一下拣货单。/ເບິ່ງໃບເກັບສິນຄ້າ|单子上写的是@。/ໃນໃບຂຽນວ່າ@|好，去@扫码确认。/ດີ ໄປ@ແລ້ວສະແກນຢືນຢັນ')
 row('L8','packing','准备包装材料/ກຽມອຸປະກອນຫຸ້ມຫໍ່/Packing materials/วัสดุบรรจุ/Emballage','纸箱/ກ່ອງເຈ້ຍ/carton/กล่องกระดาษ/carton|胶带|气泡膜/ພາດສະຕິກກັນກະແທກ/bubble wrap/แผ่นกันกระแทก/film à bulles','tool')
 row('L9','logistics','办理出库/ເບີກສິນຄ້າ/Dispatch goods/เบิกสินค้า/Sortie de stock','运单号/ເລກໃບສົ່ງສິນຄ້າ/waybill number/เลขพัสดุ/numéro de suivi|出库时间/ເວລາອອກສາງ/dispatch time/เวลาออกจากคลัง/heure de sortie|收货人/ຜູ້ຮັບ/recipient/ผู้รับ/destinataire','record')
 row('L10','delivery','送货签收/ສົ່ງແລະລົງຊື່ຮັບ/Delivery confirmation/เซ็นรับสินค้า/Livraison','门口|前台|办公室','您好，我的包裹到了吗？/ພັດສະດຸຂອງຂ້ອຍມາແລ້ວບໍ?|到了，您在哪儿签收？/ມາແລ້ວ ທ່ານຈະເຊັນຮັບຢູ່ໃສ?|我在@等您。/ຂ້ອຍລໍຖ້າທ່ານຢູ່@|我马上送到@，请当面签收。/ຂ້ອຍຈະສົ່ງຮອດ@ທັນທີ ກະລຸນາເຊັນຮັບດ້ວຍຕົນເອງ')
 row('A1','service','接车登记/ລົງທະບຽນຮັບລົດ/Vehicle intake/รับรถ/Réception du véhicule','车牌号/ເລກທະບຽນລົດ/license plate number/ทะเบียนรถ/immatriculation|手机号|车型/ຮຸ່ນລົດ/car model/รุ่นรถ/modèle','check')
 row('A2','auto','描述故障/ອະທິບາຍອາການລົດ/Describe a fault/แจ้งอาการรถ/Décrire une panne','异响/ສຽງຜິດປົກກະຕິ/unusual noise/เสียงผิดปกติ/bruit anormal|抖动/ອາການສັ່ນ/vibration/การสั่น/vibration|漏油/ນ້ຳມັນຮົ່ວ/oil leak/น้ำมันรั่ว/fuite d’huile/动词','我的车最近有点儿问题。/ລົດຂອງຂ້ອຍມີບັນຫາ|能说说具体情况吗？/ອະທິບາຍລາຍລະອຽດໄດ້ບໍ?|我发现有@的情况。/ຂ້ອຍພົບວ່າມີ@|好的，我把@记在工单上。/ໄດ້ ຂ້ອຍຈະບັນທຶກ@ໃນໃບງານ')
 row('A3','wheel','检查轮胎/ກວດຢາງລົດ/Tire inspection/ตรวจยาง/Contrôle des pneus','左前轮/ລໍ້ໜ້າຊ້າຍ/front left wheel/ล้อหน้าซ้าย/roue avant gauche|右前轮/ລໍ້ໜ້າຂວາ/front right wheel/ล้อหน้าขวา/roue avant droite|左后轮/ລໍ້ຫຼັງຊ້າຍ/rear left wheel/ล้อหลังซ้าย/roue arrière gauche','轮胎好像没气了。/ຢາງລົດຄືຈະແບນ|是哪一个轮子？/ລໍ້ໃດ?|是@。/ແມ່ນ@|好，我先检查@的胎压。/ໄດ້ ຂ້ອຍຈະກວດຄວາມດັນຢາງ@ກ່ອນ')
 row('A4','auto','保养报价/ສະເໜີລາຄາບຳລຸງຮັກສາ/Maintenance quote/ราคาบำรุงรักษา/Devis d’entretien','机油/ນ້ຳມັນເຄື່ອງ/engine oil/น้ำมันเครื่อง/huile moteur|雨刮片/ໃບປັດນ້ຳຝົນ/wiper blade/ใบปัดน้ำฝน/balai d’essuie-glace|空气滤芯/ໄສ້ກອງອາກາດ/air filter/ไส้กรองอากาศ/filtre à air','我想问一下保养的费用。/ຂໍຖາມຄ່າບຳລຸງຮັກສາ|您打算换什么？/ທ່ານຈະປ່ຽນຫຍັງ?|换@多少钱？/ປ່ຽນ@ເທົ່າໃດ?|我查一下@的价格和工时费。/ຂ້ອຍຈະກວດລາຄາ@ແລະຄ່າແຮງງານ')
 row('A5','service','交车结算/ສົ່ງລົດແລະຊຳລະເງິນ/Vehicle handover/ส่งมอบรถ/Restitution du véhicule','维修记录/ບັນທຶກການສ້ອມ/repair history/ประวัติซ่อม/historique des réparations|发票/ໃບເກັບເງິນ/invoice/ใบแจ้งหนี้/facture|费用明细/ລາຍລະອຽດຄ່າໃຊ້ຈ່າຍ/cost breakdown/รายการค่าใช้จ่าย/détail des frais','send')
 row('M1','safety','进入车间/ເຂົ້າໂຮງຊ່າງ/Workshop entry/เข้าโรงงาน/Entrée en atelier','安全帽|护目镜/ແວ່ນຕາປ້ອງກັນ/safety goggles/แว่นนิรภัย/lunettes de protection|工作服/ຊຸດເຮັດວຽກ/workwear/ชุดทำงาน/tenue de travail','进车间前要做什么？/ກ່ອນເຂົ້າໂຮງຊ່າງຕ້ອງເຮັດຫຍັງ?|先按规定检查防护用品。/ກວດອຸປະກອນປ້ອງກັນຕາມລະບຽບກ່ອນ|我的@坏了。/@ຂອງຂ້ອຍເສຍ|请先更换@，不要进车间。/ກະລຸນາປ່ຽນ@ກ່ອນ ຢ່າເຂົ້າໂຮງຊ່າງ')
 row('M2','design','认识工具/ຮູ້ຈັກເຄື່ອງມື/Workshop tools/รู้จักเครื่องมือ/Outillage','扳手/ກະແຈຂັນ/wrench/ประแจ/clé|螺丝刀/ໄຂຄວງ/screwdriver/ไขควง/tournevis|游标卡尺/ເວີເນຍ/caliper/เวอร์เนียร์/pied à coulisse','tool')
 row('M3','design','读取尺寸/ອ່ານຂະໜາດ/Read dimensions/อ่านขนาด/Lire les cotes','直径/ເສັ້ນຜ່າກາງ/diameter/เส้นผ่านศูนย์กลาง/diamètre|长度/ຄວາມຍາວ/length/ความยาว/longueur|厚度/ຄວາມໜາ/thickness/ความหนา/épaisseur','这张图纸用什么单位？/ແບບນີ້ໃຊ້ຫົວໜ່ວຍຫຍັງ?|毫米。你要看哪个尺寸？/ມິນລິແມັດ ເຈົ້າຈະເບິ່ງຂະໜາດໃດ?|我要看零件的@。/ຂ້ອຍຢາກເບິ່ງ@ຂອງຊິ້ນສ່ວນ|图上标的@是十毫米。/@ທີ່ລະບຸໃນແບບແມ່ນສິບມິນລິແມັດ')
 row('M4','mecha','识别元件/ຈຳແນກອຸປະກອນ/Identify components/ระบุส่วนประกอบ/Identifier les composants','传感器/ເຊັນເຊີ/sensor/เซนเซอร์/capteur|电动机/ມໍເຕີໄຟຟ້າ/electric motor/มอเตอร์ไฟฟ้า/moteur électrique|控制器/ເຄື່ອງຄວບຄຸມ/controller/ตัวควบคุม/contrôleur','图纸上这个符号是什么意思？/ສັນຍາລັກນີ້ໃນແບບໝາຍເຖິງຫຍັງ?|先查一下元件表。/ກວດລາຍການອຸປະກອນກ່ອນ|这是@吗？/ນີ້ແມ່ນ@ບໍ?|对，再读一遍@的型号。/ແມ່ນ ອ່ານລຸ້ນຂອງ@ອີກເທື່ອ')
 row('M5','mecha','故障交接/ສົ່ງມອບວຽກຂັດຂ້ອງ/Fault handover/ส่งมอบปัญหา/Transmission des incidents','故障时间/ເວລາຂັດຂ້ອງ/time of fault/เวลาขัดข้อง/heure de panne|设备编号/ເລກອຸປະກອນ/equipment ID/รหัสอุปกรณ์/identifiant de machine|报警信息/ຂໍ້ຄວາມເຕືອນ/alarm message/ข้อความเตือน/message d’alarme','record')

 words('快递员/ພະນັກງານສົ່ງພັດສະດຸ/courier/พนักงานส่งของ/livreur')
 // IT support and workplace communication
 words('技术员/ຊ່າງເຕັກນິກ/technician/ช่างเทคนิค/technicien|同事/ເພື່ອນຮ່ວມງານ/colleague/เพื่อนร่วมงาน/collègue|表格/ຕາຕະລາງ/spreadsheet/ตาราง/tableau|打印机/ເຄື່ອງພິມ/printer/เครื่องพิมพ์/imprimante')
 lesson('I1','it0','认识电脑设备/ຮູ້ຈັກອຸປະກອນຄອມພິວເຕີ/Computer equipment/รู้จักอุปกรณ์คอมพิวเตอร์/Le matériel informatique','说出设备名称/ບອກຊື່ອຸປະກອນ','鼠标/ເມົາສ໌/mouse/เมาส์/souris|键盘/ແປ້ນພິມ/keyboard/แป้นพิมพ์/clavier|显示器/ຈໍພາບ/monitor/จอภาพ/écran','我的电脑有点儿问题。/ຄອມພິວເຕີຂອງຂ້ອຍມີບັນຫາໜ້ອຍໜຶ່ງ|什么地方出了问题？/ບັນຫາຢູ່ບ່ອນໃດ?|@坏了。/@ເສຍແລ້ວ|我帮你换个@。/ຂ້ອຍຈະປ່ຽນ@ໃຫ້ເຈົ້າ')
 lesson('I2','it1','怎么连不上网？/ເປັນຫຍັງຕໍ່ເນັດບໍ່ໄດ້?/Getting connected/ทำไมต่อเน็ตไม่ได้/Problème de connexion','请同事检查网络设备/ຂໍໃຫ້ເພື່ອນກວດອຸປະກອນເຄືອຂ່າຍ','网线/ສາຍແລນ/network cable/สายแลน/câble réseau|路由器/ເຣົາເຕີ/router/เราเตอร์/routeur|交换机/ສະວິດເຄືອຂ່າຍ/network switch/สวิตช์เครือข่าย/commutateur réseau','我的电脑连不上网。/ຄອມຂອງຂ້ອຍຕໍ່ເນັດບໍ່ໄດ້|旁边的电脑呢？/ຄອມຂ້າງໆເດ?|也不行，能帮我检查一下@吗？/ບໍ່ໄດ້ຄືກັນ ຊ່ວຍກວດ@ໃຫ້ຂ້ອຍໄດ້ບໍ?|好，我先看看@。/ໄດ້ ຂ້ອຍຈະເບິ່ງ@ກ່ອນ')
 lesson('I3','it0','文件存在哪儿？/ເກັບໄຟລ໌ໄວ້ຢູ່ໃສ?/Saving files/บันทึกไฟล์ไว้ที่ไหน/Où enregistrer le fichier ?','确认文件的保存位置/ຢືນຢັນບ່ອນເກັບໄຟລ໌','桌面/ໜ້າຈໍຫຼັກ/desktop/เดสก์ท็อป/bureau|共享文件夹/ໂຟນເດີທີ່ແຊຮ່/shared folder/โฟลเดอร์ที่แชร์/dossier partagé|移动硬盘/ຮາດດິສພົກພາ/portable drive/ฮาร์ดดิสก์พกพา/disque dur externe','报告写好了。/ຂຽນບົດລາຍງານແລ້ວ|你保存了吗？/ບັນທຶກແລ້ວບໍ?|还没，存到@可以吗？/ຍັງ ເກັບໄວ້ໃນ@ໄດ້ບໍ?|可以，先存到@吧。/ໄດ້ ເກັບໄວ້ໃນ@ກ່ອນ')
 lesson('I4','it2','请核对表格/ກະລຸນາກວດຕາຕະລາງ/Check a spreadsheet/ตรวจสอบตาราง/Vérifier le tableau','指出需要修改的数据/ບອກຂໍ້ມູນທີ່ຕ້ອງແກ້ໄຂ','日期/ວັນທີ/date/วันที่/date|数量/ຈຳນວນ/quantity/จำนวน/quantité|单价/ລາຄາຕໍ່ໜ່ວຍ/unit price/ราคาต่อหน่วย/prix unitaire','表格里的数据不对。/ຂໍ້ມູນໃນຕາຕະລາງບໍ່ຖືກ|哪一列有问题？/ຖັນໃດມີບັນຫາ?|@这一列。/ຖັນ@|好，我再核对一下@。/ໄດ້ ຂ້ອຍຈະກວດ@ອີກເທື່ອ')
 lesson('I5','it3','打印文件/ພິມເອກະສານ/Printing documents/พิมพ์เอกสาร/Imprimer un document','确认打印份数/ຢືນຢັນຈຳນວນຊຸດທີ່ຈະພິມ','一份/ໜຶ່ງຊຸດ/one copy/หนึ่งชุด/un exemplaire/数量短语|两份/ສອງຊຸດ/two copies/สองชุด/deux exemplaires/数量短语|三份/ສາມຊຸດ/three copies/สามชุด/trois exemplaires/数量短语','能帮我打印这份文件吗？/ຊ່ວຍພິມເອກະສານນີ້ໃຫ້ຂ້ອຍໄດ້ບໍ?|可以，要几份？/ໄດ້ ເອົາຈັກຊຸດ?|请打印@。/ກະລຸນາພິມ@|好的，@，请稍等。/ໄດ້ @ ກະລຸນາລໍຖ້າຈັກໜ້ອຍ')
}

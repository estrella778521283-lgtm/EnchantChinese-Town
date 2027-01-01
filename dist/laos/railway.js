if(id==='railway'){
 let D=d/2
 block(0,0,0,w+.2,.23,d+.4,'#ccbfa9','#adad9b','#f6dfba')
 block(0,.23,-.38,w-.3,3.2,d-.9,'#366377','#386278','#b0d7ce')
 if(co>0){
 for(let i=-3;i<=3;i++){
  block(i,.26,D-.80,.94,2.77,.09,Math.abs(i)<=1?'#25495c':'#76b8c5','#244e59','#f9e8bd')
  block(i,.4,D-.72,.83,1.68,.06,Math.abs(i)<=1?'#42788a':'#9bd3cf','#517985','#9dc4bb')
  block(i,.96,D-.68,.86,.09,.05,'#ffe9b1','#efdcb0','#f2c57f')
 }
 for(let i of [-3.27,-1.45,1.45,3.27])block(i,.1,D-.28,.23,3.05,.39,'#ffddb2','#ae705e','#ffedc6')
 block(0,2.39,D-.24,6.7,.24,1.35,'#db7c48','#ba674b','#ffe19a')
 }
 block(0,3.15,0,w+.38,.37,d+.28,'#925139','#844938','#d97c56')
 for(let i=0;i<6;i++)block(0,3.52+i*.12,0,w+.45-i*.14,.15,d+.34-i*.76,'#b9583c','#a24835','#e89161')
 if(co>0){
 panel([-2.44,3.62,D+.24],[2.44,3.62,D+.24],[-2.44,2.64,D+.24],sprite('railway-name',560,112,()=>{box(0,0,560,112,'#fae1a6',14);box(5,5,550,102,'#174355',12);g.fillStyle='#fff7d8';g.font='bold 66px sans-serif';g.textAlign='center';g.fillText('万 象 站',280,80)}))
 panel([-.57,4.81,D+.09],[.57,4.81,D+.09],[-.57,3.67,D+.09],sprite('railway-clock',180,180,()=>clock(90,90,79)))
 }
 return
}
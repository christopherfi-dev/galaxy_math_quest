// Guest only. Heat Scan retains its original equipment ID, species.
const scan=s.heat=GMQHeat.restore(s.heat)||GMQHeat.fresh();
const coolReport='Water is flowing. All four pipes are cool.';
function coolingFace(){
 const cool=GMQHeat.cool(scan),rim=cool?ice:'#f1ae67';
 const colors=['#7bc5ff','#ffcc6c','#71e3bc','#ff9fc5'];
 return rect(0,0,100,100,'#21374b',8,'#97b2c1',3)+rect(5,5,90,90,'#081b30',6)+
   path('M13 12V88M87 12V88','none','#8e9dad',8)+
   many(4,i=>{
     const y=20+i*20;
     return rect(10,y-6,80,12,cool?'#146587':'#965432',3,rim,1)+
       rect(10,y-5,80,3,cool?'#4edff1':'#ecab6e',2,'none')+
       rect(8,y-7,7,14,colors[i],2)+rect(85,y-7,7,14,'#7193af',2)+
       (cool?many(3,k=>path('M'+(30+k*16)+' '+(y-3)+'l4 3-4 3','none',white,2)):
         GMQHeat.positions(scan,i).map(j=>circle(20+8.5*j,y,3.4,'#ff7826','#fff0ac',1.4)).join(''));
   })+rect(34,3,32,7,cool?ice:'#ff9559',3);
}
function inspectHeat(){
 const ready=GMQHeat.cool(scan);
 const label=scan.stage==='double'?'Continue optional test':ready?'Look back':scan.started?'Keep scanning':'Scan pipes';
 say(ready?coolReport:'The engine is too hot. Each orange spot on a pipe needs one drop of water. How much water does each pipe need?',[
   [label,()=>{
     scan.started=true;save();drawStatus();say('Heat scan');
     mountHeat($('actions'),scan,changed=>{
       save();
       if(!changed)return;
       refresh();
       if(scan.stage==='cool'){
         creditEngine();
         lines=[...lines.slice(-3),{text:coolReport}];drawLog();
       }
     });
   },true],leave]);
}

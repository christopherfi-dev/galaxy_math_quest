// A separate training circuit. Does not consume supplies from the radio crew,
// change the floor fuse or award a ship part.
let spareView,spareAtEntry;
function spareStatus(){
 return spare.stage===6?'The ribbon is flying. The air pumps work on spare power.':
   spare.sent.length?'Life support is on. The air pumps are still off.':
   'Lamp Bot says, “If the power fails, we still need clean air. Help me test the spare batteries for life support and the air pumps.”';
}
function leaveSpare(){
 if(!spareView)return;
 spareView.stop();spareView=null;
 // Tally keeps the last spoken line in the room. Update it once if a system
 // came on while the cadet was working. Keep the ordinary reading guard.
 if(spareAtEntry===spare.sent.length)return;
 if(spare.stage!==6)return tSay(spareStatus());
 // The cadet just read the result. Keep it under the card without
 // interrupting collection with another reading window.
 lines=[...lines.slice(-3),{text:'Emergency Power passed! '+spareStatus()}];
 drawLog();
}
const spare=s.emergencyPower=GMQAir.restore(s.emergencyPower)||GMQAir.fresh();
function spareFace(){
 const life=spare.sent.length>0,air=spare.sent.length>1;
 const fan=at(70,49,1,'<g class="'+(air?'airFan':'')+'">'+
   many(6,k=>'<path transform="rotate('+k*60+')" d="M0 0Q-16 -19 -4 -21Q7 -21 3 -11Z" fill="'+(air?ice:'#80a3c0')+'"/>')+'</g>');
 return rect(0,1,100,98,'#183255',7,'#93bed4',2)+rect(4,7,92,77,'#081c36',6)+
   rect(11,19,25,52,life?'#159e98':'#284a6b',7,'#88b2d5',2)+rect(8,13,31,9,'#85abc6',3)+
   rect(8,67,31,9,'#85abc6',3)+path('M17 45H30M23.5 35V55','none',life?'#bfffa9':'#84acda',5)+
   circle(70,49,26,ink,air?ice:'#557aab',2)+fan+circle(70,49,6,sun)+
   path(air?'M70 16Q81 4 95 12L90 16L95 21Q83 14 70 22Z':'M68 11L75 11L76 31L72 28L68 31Z',red,'#151d38',1)+
   rect(10,87,29,7,life?ice:'#091e37',3)+rect(55,87,29,7,air?ice:'#091e37',3);
}
function inspectSpare(){
 const done=spare.stage===6,started=spare.stage||spare.input||spare.history.length||spare.seen;
 say(spareStatus(),[
   [done?'Look back':started?'Keep testing':'Test spare power',()=>{
     say('Emergency Power');
     spareAtEntry=spare.sent.length;
     spareView=mountAir(panel(),spare,()=>{
       save();drawFurniture('power',host.engine.roomEls.ks_power);
       if(spare.stage===6){creditPower();drawStatus()}
     },false,box=>powerFinish(box,'blocks'));
   },true],leave]);
}

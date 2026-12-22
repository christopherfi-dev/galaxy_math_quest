// The walking study uses the same find, Bag and guest card state as its other
// objects. The paper storyboard remains independently buildable.
function withWorkshop(spec){
 Object.assign(labels,{wrench:'Wrench',ventchip:'Dock star chip'});
 for(const [id,name,item] of [['wing','small door','wrench'],['dockvent','vent','ventchip']]){
   spec.rooms.dock.spots.push({id,name,item,label:labels[item],empty:'Empty.',
     text:name,box:[1,1,25,25],stand:[300,420]});
 }
 return spec;
}
Object.assign(things,{
 wrench:'The open end of this wrench fits around a bolt.',
 ventchip:'A little star to remember the vent you opened at the dock.'
});
const wrenchIcon=roomArt.sizes?stamp('C5_3'):path('M58 18Q67 7 82 11L68 26L72 37L83 41L95 27Q99 53 73 55L42 86Q28 100 15 87Q3 74 18 61L51 34Q51 23 58 18Z','#bbe0eb',ink,4)+
 path('M26 72L56 45','none','#487493',7)+circle(23,78,6,ink);
const chipIcon=circle(50,50,44,'#16425e',sun,6)+path('M50 14L60 37L87 40L67 58L72 82L50 69L27 82L32 58L14 40L40 37Z',sun,'#ffeb9c',2);
const nut=path('M26 7H74L99 50L74 93H26L1 50Z','#fcb64d',ink,6)+circle(50,50,19,'#673a23',ink,3);
const robotHome={room:'ks_shield',x:352,y:816,h:196,img:'robot'};
const repairReason='For repairing the robot’s arm.';
const ventReason='For opening the vent with the wrench.';
function awardOnce(why){
 // Use the guest deck, including its reveal and acknowledgement. Repeated
 // taps or a return visit must never roll another card for the same job.
 if(!S.cards.some(c=>c.why===why))giveCard(null,why);
}
function findTool(id,line){
 const item=world.here(id).item, name=labels[item].toLowerCase();
 say(line,[
   ['Take the '+name,()=>{
     if(!world.take(id))return idle();
     save();say('You put the '+name+' in your bag.');
   },true],
   ['Leave it here',()=>say('You leave it here. You can come back for it.')]
 ]);
}
function wingDoor(){
 if(!s.wingOpen){
   say(shipIdentity()+'A small door is under the wing.',[
     ['Open the small door',()=>{s.wingOpen=true;save();wingDoor()}],leave]);
   return;
 }
 if(s.taken.wrench)return say(shipIdentity()+'The little space under the wing is empty.');
 findTool('wing',shipIdentity()+'There’s a wrench inside. Do you want to take it?');
}
function inspectVent(){
 if(s.ventOpen){
   if(s.taken.ventchip)return say('The vent is open. Cool air blows out.');
   return findTool('dockvent','A star chip shines inside. Do you want to take it?');
 }
 say('Something shines behind the bars.',[
   ['Try to open it',()=>say('The bolt is tight. You can’t turn it with your fingers.',[leave])],leave]);
}
function talkRobot(){
 if(s.armFixed)return say('“Look! I can wave again!”',[
   ['How does it feel?',()=>say('“Much better! I can bend my arm now.”')],leave]);
 say('The robot beeps. “Hello! My arm won’t lift.”',[
   ['Look at the arm',()=>say('The arm hangs down. A bolt sticks out at the top.',[
     ['Can you move?',()=>say('“I can roll. I can’t wave.”')],leave])],
   ['What happened to your arm?',()=>say('“I waved at every ship today. Then my arm went clunk!”')],leave]);
}
function workshopAction(id){
 const action={wing:wingDoor,dockvent:inspectVent,robot:talkRobot}[id];
 if(!action)return false;
 const tool=selected;
 clearPick();
 present(()=>{
   if(!tool)return action();
   if(tool!=='wrench'||id==='wing')return use(tool,id);
   if(!held(tool))return idle();
   if(id==='robot'){
     if(s.armFixed)return say('The bolt is tight. The robot waves.');
     s.armFixed=true;save();
     const a=host.world.state;
     // Start an empty trail right here. Replaying footsteps from before the
     // repair would drag the robot back towards the door.
     host.engine.place(a.room,a.x,a.y,a.face);
     a.robotAwake=true;host.store();
     say('You tighten the bolt. The robot lifts its arm. “Thanks! I’ll come with you.”');
     awardOnce(repairReason);
     return;
   }
   if(s.ventOpen)return inspectVent();
   s.ventOpen=true;save();inspectVent();
   awardOnce(ventReason);
 });
 return true;
}
function drawWorkshop(id,place){
 if(id!=='dock')return;
 const panel=rect(0,0,100,100,'#132b3b',9,'#cedcdf',4);
 const door=s.wingOpen?panel+(s.taken.wrench?'':at(6,3,.92,wrenchIcon)):
   rect(2,3,96,92,'#a1b3b4',9,'#433a30',5)+rect(13,18,74,57,'#4b5960',8)+rect(23,29,54,19,sun,6,'#fff1a8',3);
 place('wing',1342,770,98,51,867,door);
 const cover=s.ventOpen?'':many(4,i=>rect(6,9+22*i,88,10,'#709caf',3,ink,2))+at(64,33,.34,nut);
 place('dockvent',393,98,151,111,406,panel+(s.taken.ventchip?'':at(14,8,.74,chipIcon))+cover);
}
function paintArm(){
 const a=host.world.state;
 if(a.robotRoom!==a.room)return;
 const sprite=host.engine.roomEls[a.room].querySelector('[data-art="robot"]');
 if(!sprite)return;
 host.engine.wakeRobot(); // Keep the face lit before, during and after repair.
 let parts=sprite.querySelector('.repair-parts');
 if(!parts){
   sprite.insertAdjacentHTML('beforeend','<svg class="repair-parts" viewBox="0 0 100 100">'+
     '<circle class="power-lamp" cx="45" cy="6" r="5" fill="#74ffb7" stroke="#133c42" stroke-width="2"/>'+
     '<g class="arm">'+rect(83,63,36,11,'#79a9c6',4,ink,3)+
     path('M114 62L122 57L128 59L122 65V72L128 77L122 80L114 75Z','#f9c665',ink,2)+'</g>'+
     at(74,57,.23,nut)+'</svg>');
   parts=sprite.querySelector('.repair-parts');
 }
 parts.classList.toggle('fixed',!!s.armFixed);
}

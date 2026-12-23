// The guest keeps the room story and pilot separately. Reconcile proven
// encounters in both new and older stories without guessing from inventory
// counts or rolling a replacement for an acknowledged card.
const discoveryCards={
 vent:ventReason,bot:repairReason,chest:'For opening the chest in the Old Store.',
 bolt:'For finding the lost bolt in Navigation Bay.',
 junk:'For helping the rusty drone fly again.',
 plate:'For lifting the loose floor plate in Power Bay.'
};
function restoreFinds(){
 const found={
   wrench:s.wingOpen||s.taken.wrench,locker:s.open||s.taken.magnet,gap:s.moved,
   vent:s.ventOpen||s.taken.ventchip,keycard:s.up||s.taken.card,bot:s.armFixed,
   poster:s.light,drawer:s.drawer||s.taken.chart,course:s.scanned,
   store:s.seen.includes('store'),chest:s.chest||s.taken.badge,
   bolt:s.taken.bolt,valve:s.valve,toolbox:s.taken.oil,junk:s.junk,
   ammo:s.taken.fuse,fusebox:s.fuse,plate:s.taken.platechip
 };
 for(const [id,done] of Object.entries(found))if(done){
   recordFind(id);
   if(discoveryCards[id])awardOnce(discoveryCards[id]);
 }
}
function finishFind(id){
 save();
 recordFind(id);
 refresh();
 if(discoveryCards[id])awardOnce(discoveryCards[id]);
}
Object.assign(things,{
 bolt:'A small silver bolt. One side is scratched.',
 oil:'There’s a drop of oil on the tip of this can.',
 fuse:'A short wire runs from one end of the glass tube to the other.',
 platechip:'A blue chip with a gold star on it. You brushed the dust off it.'
});

// Keep pairing a general experiment, even if the string or magnet is missing.
function pairActions(k){
 if(s.tied&&k==='magnet')return {untie:()=>{
   s.tied=false;save();invOpen('kis:magnet');
 }};
 const others=s.pocket.filter(x=>x!==k&&!(s.tied&&['string','magnet'].includes(x)));
 if(!others.length)return {};
 return {join:()=>present(()=>{
   say('What would you like to join to the '+title(k).toLowerCase()+'?',[
     ...others.map(x=>[title(x),()=>{
       if(!held(k)||!held(x)||s.tied&&[x,k].includes('magnet'))return idle();
       const pair=[k,x];
       if(pair.includes('magnet')&&pair.includes('string')){
         s.tied=true;save();
         say('You tie the string to the loop on the magnet.',[
           ['Use',()=>{selected='magnet'}],['Bag',bag],leave]);
         return;
       }
       const line=pair.includes('magnet')&&pair.some(x=>['wrench','bolt','key','card'].includes(x))?
         'Clink! The magnet sticks. You pull it off again.':
         pair.includes('string')?'The string slips off when you pull it tight.':
         pair.includes('magnet')?'You press them together. They pull apart too easily.':
         'You try to fit them together. They won’t stay put.';
       say(line+' You still have both.',[['Bag',bag],leave]);
     }]),['Cancel',bag]
   ]);
 })};
}

// All geometry is in the native 2000 × 1125 walking room. The chair and
// parked cargo have real footprints. A dropped bolt stays where it fell.
const findProps={
 chair:['nav','chair',['seat','stool'],[1384,663,190,228],[1330,680]],
 bolt:['nav','bolt',['screw','silver bolt'],[1394,805,162,112],[1324,739],()=>s.chair&&!s.taken.bolt],
 valve:['engine','valve',['wheel','pipe','steam','red wheel'],[1335,669,245,250],[1254,731]],
 toolbox:['engine','toolbox',['tool box','red box'],[374,728,222,175],[689,766]],
 junk:['weapons','rusty drone',['drone','junk','wreck','old drone','rotor'],[1386,712,259,192],[1307,785],()=>!s.junk],
 ammo:['weapons','ammo box',['box','ammunition box','ammo'],[339,718,242,182],[681,758]],
 fusebox:['power','fuse box',['fusebox','switch box','box'],[98,313,192,249],[427,657]],
 plate:['power','floor plate',['plate','tile','loose plate'],[1468,746,240,148],[1360,795],()=>!!s.fuse]
};
const roomSpot=(p,r,id)=>p.rooms[destination(r)].spots.find(x=>x.id===id);
function installFinds(p){
 for(const [id,[rid,name,words,[x,y,w,h],stand,when]] of Object.entries(findProps)){
   p.rooms[destination(rid)].spots.push({id,name,words,stand,box:[x,y,x+w,y+h],when,
     face:rid==='power'&&id==='fusebox'?'left':x>900?'right':'left',text:name});
 }
 roomSpot(p,'nav','cargo').words=['cargo','cargo trolley','crate','crates','scale','lift','cargo lift'];
 setFindFloor(p);
 // Move only an older save resting inside a new solid object, including a
 // companion that was next to those boots when the player last stopped.
 const t=S.tally;
 if(!t)return;
 for(const [rid,x,y] of [[t.room,'x','y'],[t.robotRoom,'rx','ry']]){
   if(p.rooms[rid]?.furniture.some(([l,u,r,b])=>t[x]>=l-35&&t[x]<=r+35&&t[y]>=u-5&&t[y]<=b+6)
      &&['ks_nav','ks_engine','ks_weapons'].includes(rid)){
     t[x]=x==='x'?1020:862;t[y]=683;
   }
 }
}
const findFloor=new WeakMap();
function setFindFloor(p){
 const c=roomSpot(p,'nav','cargo'), gate=roomSpot(p,'nav','nav_power');
 const back=roomSpot(p,'power','power_nav').exit;
 const chair=roomSpot(p,'nav','chair'), cx=s.chair?1610:1384;
 chair.box=[cx,663,cx+190,891];
 chair.stand=s.chair?[1505,685]:[1330,680];
 c.box=s.loaded?[176,781,597,938]:[589,740,1338,938];
 c.stand=s.loaded?[685,762]:[1083,687];
 c.face=s.loaded?'left':'front';
 gate.box=[808,s.loaded?903:939,1192,1125];
 // Keep the blocked door's approach on the near side of the trolley.
 gate.stand=back.enter=s.loaded?[1000,975]:[1083,687];
 back.walkIn=s.loaded?[1000,851]:[1050,600];
 const obstacles={
   nav:[s.loaded?[189,851,573,932]:[618,828,1328,965],[cx+22,837,cx+170,893]],
   engine:[[382,830,588,906],[1355,828,1562,917]],
   weapons:[[345,830,577,902],...(s.junk?[]:[[1406,827,1625,898]])]
 };
 for(const [rid,boxes] of Object.entries(obstacles)){
   const room=p.rooms[destination(rid)];
   const last=findFloor.get(room), key=JSON.stringify(boxes);
   if(last?.key===key)continue;
   const prior=last?.count||0;
   room.furniture.splice(0,prior,...boxes);
   room.blocks.splice(0,prior,...boxes.map(([l,t,r,b])=>[[l,t],[r,t],[r,b],[l,b]]));
   delete room._grid; // The walker caches occupied floor. Rebuild after a move.
   findFloor.set(room,{key,count:boxes.length});
 }
}
const noMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function moveFind(rid,id,frames,ms){
 const el=host.engine.roomEls[destination(rid)]?.querySelector('[data-prop="'+id+'"]');
 if(el?.animate&&!noMotion())el.animate(frames,{duration:ms,easing:'ease-in-out'});
}
function rollChair(){
 if(s.chair)return tSay('The wheels bump against the wall.');
 s.chair=true;save();refresh();
 moveFind('nav','chair',[{transform:'translateX(-226px)'},{transform:'none'}],610);
 tSay('The chair rolls away. A little silver bolt lies on the floor.');
}
function spinChair(){
 moveFind('nav','chair',[1,.12,-1,-.12,1].map(x=>({transform:'scaleX('+x+')'})),730);
 tSay('You sit down and spin round. Whee! The stars whizz past the window.');
}
function takeBolt(){
 if(!s.chair||!world.take('bolt'))return;
 finishFind('bolt');
 tSay('You put the lost bolt in your bag.');
}
function turnValve(){
 if(s.valve)return tSay('The wheel won’t turn any further.');
 s.valve=true;finishFind('valve');
 tSay('The steam stops. You can read the note now. “We keep spare fuses with the ammo.”');
}
function openBox(id){
 const tool=id==='toolbox';
 if(!world.take(id))return tryObject({id});
 finishFind(id);
 tSay(tool?'The lid flips up. You put a little oil can in your bag.':
   'You lift out a tray of counters. There’s a spare fuse underneath! You put it in your bag.');
}
function liftPlate(){
 if(!s.fuse||!world.take('plate'))return tSay('Only dust is left under the plate.');
 finishFind('plate');
 tSay('You lift the plate. A gold star shines through the dust! You put the star chip in your bag.');
}
function findOptions(id){
 const again=text=>()=>tryObject({id},'',text);
 switch(id){
 case 'chair':
   return ['A blue chair stands on little wheels.',{
     'Sit down':spinChair,Push:rollChair,'Look under':s.chair?again('The wheels have left tracks in the dust.'):rollChair,
     Take:again('You can roll the chair, but it won’t fit in your bag.')
   }];
 case 'bolt':return ['The little bolt has a scratch on one side.',{Take:takeBolt}];
 case 'valve':return s.valve?['The red wheel is tight. The steam has stopped.',{
   Read:again('The note says, “We keep spare fuses with the ammo.”'),Turn:turnValve
 }]:['Steam hisses from a pipe with a red wheel.',{
   'Look closer':again('Steam hides most of a note on the pipe.'),Turn:turnValve,
   Take:again('The wheel is fixed to the pipe.')
 }];
 case 'toolbox':return s.taken.oil?['The red toolbox is empty.',{}]:
   ['Two silver clips hold a red toolbox shut.',{
     Open:()=>openBox(id),Shake:again('Something sloshes inside.'),
     Take:again('The toolbox is bolted to the floor.')
   }];
 case 'junk':return ['A rusty drone lies on the floor. One blade is bent.',{
   'Look closer':again('The blades won’t spin. Rust fills the gaps.'),
   Push:again('Squeak! The blades are stuck.'),Take:again('The drone is too heavy to lift.'),
   Open:again('The little lid has rusted shut.')
 }];
 case 'ammo':return s.taken.fuse?['The open ammo box holds a tray of counters in five colours.',{}]:
   ['A row of dots runs along the lid of the ammo box.',{
     Open:()=>openBox(id),Shake:again('You hear lots of little things rattling.'),
     Take:again('The box is too heavy. You set it down again.')
   }];
 case 'fusebox':return s.fuse?['The new fuse glows. The floor lights are on.',{}]:
    ['One light is off on the fuse box.',{
      'Look closer':again('One glass tube is black inside. The light above it is red.'),
      Open:again('One fuse has burnt out. The lights by the floor are off.'),
      Press:again('The switch clicks, but the lights stay off.')
    }];
 case 'plate':return s.taken.platechip?['Only dust is left under the plate.',{}]:
    ['One corner of this floor plate sticks up.',{Lift:liftPlate,Push:liftPlate}];
 }
}
function tryFindCommand(text){
 const m=text.match(/^(?:(?:sit(?: on)?|spin|roll|turn|use|look under|open|take|lift|push) (?:the )?)?(.+)$/);
 if(!m)return false;
 const p=room().spots.find(p=>findProps[p.id]&&(!p.when||p.when())&&[p.name,...p.words].includes(m[1]));
 if(!p)return false;
 const verb=text.split(' ')[0];
 const action={
   chair:{sit:spinChair,spin:spinChair,roll:rollChair,use:spinChair},
   valve:{turn:turnValve,push:turnValve,use:turnValve,open:turnValve},
   plate:{open:liftPlate,take:liftPlate,use:liftPlate,look:liftPlate},
   ammo:{use:()=>openBox('ammo')},toolbox:{use:()=>openBox('toolbox')}
 }[p.id]?.[verb];
 if(!action)return false;
 host.engine.walkTo(...p.stand,()=>{
   if(READ.open||widget||modal.open||host.world.here(p.id)!==p||p.when&&!p.when())return;
   rememberObject(p);host.world.state.face=p.face;action();
 });
 return true;
}
function useOnFind(k,id){
 if(id==='junk'){
   if(s.junk)return say('The drone has flown away.');
   if(k!=='oil')return say(k==='wrench'?'The wrench slips on the rusty metal. You keep it.':
     'You try the '+title(k).toLowerCase()+'. The blades still won’t turn.');
   s.junk=true;
   const drone=host.engine.roomEls.ks_weapons.querySelector('[data-prop="junk"]');
   const flying=drone&&!noMotion()?drone.cloneNode(true):null;
   finishFind('junk');
   if(flying){
     flying.classList.remove('fixture');flying.style.zIndex=1170;
     host.engine.roomEls.ks_weapons.append(flying);
     const flight=flying.animate([{transform:'translate(0,0)'},{transform:'translate(-50px,-322px) rotate(-12deg)'},
       {transform:'translate(-663px,-516px) rotate(-22deg)'},{transform:'translate(-1150px,-345px)'},
       {transform:'translate(-850px,-175px) rotate(15deg)'},{transform:'translate(-455px,-843px)'}],
       {duration:2150,easing:'ease-in-out'});
     flight.onfinish=()=>flying.remove();
   }
   return say('One drop of oil and the blades spin! The drone swoops around the room and flies away.');
 }
 if(id==='fusebox'){
   if(s.fuse)return say('The lights are on. You leave the new fuse in place.');
   if(k!=='fuse')return say('The '+title(k).toLowerCase()+' won’t fit between the two clips.');
   const fit=world.propose('fuse',id,'put','in');
   if(!fit.commit?.())return say('The old fuse stays in place. You keep the spare.');
   s.fuse=true;finishFind('fusebox');
   return say('Click! The lights along the floor come on. One tile casts a little shadow.');
 }
 if(id==='bolt'&&k==='magnet'&&s.chair&&world.take('bolt')){
   finishFind('bolt');return say('Clink! The bolt sticks to the magnet. You put both in your bag.');
 }
 if(id==='plate'&&k==='wrench'&&!s.taken.platechip){
   if(s.fuse&&world.take('plate')){
     finishFind('plate');return say('You lift the corner with the wrench. You brush off a star chip and put it in your bag.');
   }
 }
 return say(({
   chair:'The chair rolls a little. You catch it before it gets away.',
   valve:'The wheel has smooth spokes. There’s nowhere to fit that.',
   toolbox:'The clips have no keyhole.',ammo:'The lid has no keyhole.',
   bolt:'The bolt stays where it is.',plate:'The plate stays where it is.'
 })[id]+' You keep the '+title(k).toLowerCase()+'.');
}

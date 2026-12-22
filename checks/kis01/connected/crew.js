// Local blocking study only. Reuse the station classmate renderer for people
// at work. Their stand-ins never change a real classmate or their rewards.
const cast={
 store:{name:'Tess',look:6,x:790},
 power:{name:'Lamp Bot',look:1,x:1190,answers:[]},
 shield:{name:'Coach Rae',look:6,x:764},
 dock:{name:'Cadet Sam',look:2,x:888,question:'“I still feel like I’m flying!”',answers:[
   ['Why?', '“My feet are on the floor. My tummy is still on the shuttle!”'],
   ['Your first day?', '“Yes! I was on your shuttle. I held on to my seat the whole way here!”']]},
 engine:{name:'Pip',look:5,x:1100,question:'“My tin rolled away again. I could hear everything inside it rattling as it went!”',answers:[
   ['Have you ever lost anything?', '“My tin of bolts rolled away once. I found it by following the rattle!”'],
   ['What lights up the engine panel?',()=>plugs.lit?(GMQHeat.cool(scan)?'“The test light is on! The plugs fit and the pipes are cool.”':'“The test light is on! Every plug fits. The pipes still need cooling.”'):'“The test light comes on when every socket has a plug that fits. I count one shape at a time.”'],
   ['What are the pipes for?', ()=>GMQHeat.cool(scan)?'“Feel that? The water cooled all four pipes. Thanks!”':'“The engine gets hot. Water in the pipes cools it.”']],
   memory:()=>s.newPhoto?'“My old helmet still fits. Just! Bea caught me trying to get it off.”':'“That’s me in a helmet. I fixed our ship with a spoon from Jo’s kitchen.”'},
 weapons:{name:'Nia',look:3,x:1300,answers:[
   ['Where’s the ammo?', ()=>racks.locked?'“You packed it on the racks left of the door. Tap them to see your pairs.”':'“See the coloured racks left of the door? Each dot is a practice shot. Each colour needs an EVEN number of shots. Each row feeds both cannons.”'],
   ['Why fire together?', '“One cannon pushes the ship sideways. Fire both together and it stays straight. Try it on my model by the door.”'],
   ['Why a model?', '“We can try things here without hurting a real ship. Each dot on the racks stands for one practice shot. The target wall powers the model.”'],
   ['What else needs testing?',()=>s.cannon?.tested?'“Two gold stars! You spotted the ODD targets and let our ships with EVEN codes fly past. You know when to hold your fire.”':
     '“Our ships have EVEN codes. Practice targets have ODD codes. Try Weapons Coding in Launch Bay. Can you keep our ships safe?”'],
   ['Why 32 to 40 points?', '“Each cannon needs at least 16 points and can hold 20. They need equal power, so stop on an even total.”'],
   ['What should I watch?', ()=>s.cannonTrial?'“The wall gave both cannons power. Watch how the ship moves when you fire one, then both.”':'“Watch which way the ship turns when one cannon fires.”']],
   memory:()=>s.newPhoto?'“Jo was laughing so hard that she shut her eyes. I’m glad Bea was flying the ship!”':'“Pip and I got the helmets. Jo got the pot. Every time she nodded, it went CLANG!”'},
 mess:{name:'Cadet Lou',look:4,x:1280}
};
function meetLou(){
 if(s.boot==='told')return tSay('Lou grins. “I’ll check the dock. I hope that boot fits!”');
 if(s.boot==='found')return tSay('Lou stamps twice. “Two boots! Thanks to you, I can run all the way to class without slipping.”',[
   ['Where was it?',()=>tSay('“It was under my seat on the shuttle. You’ll never guess what I found inside it. A piece of toast!”')],['Leave',()=>{}]]);
 const news=s.boot==='heard'?[['They found a boot at the dock!',()=>{
   s.boot='told';save();
   tSay('“That sounds like my boot! I’ll run over to the dock. Well, maybe I’ll hop.”');
 }]]:[];
 tSay('Lou looks down at one blue sock. “Have you seen my other boot? I had two when I left home.”',[...news,
   ['Where did you leave it?',()=>tSay('“I took it off on the shuttle to get a stone out. My right boot has a red lace.”')],
   ['What happened?',()=>tSay('“I was late for breakfast. I got here in one boot and one sock!”')],
   ['Leave',()=>{}]]);
}
let paceTimer,paceHeld=false;
function startShift(id){
 clearInterval(paceTimer);paceHeld=false;
 // Let Lou go to the dock between visits. Reloading in Dining keeps the current conversation.
 if(id!=='mess'&&s.boot==='told'){s.boot='found';save()}
 const crew=cast[id], engine=host.engine;
 engine.setMates([]);
 if(!crew)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let ticks=0;
 const step=()=>{
   const look=crew.look===myCadet()?1:crew.look;
   const stopped=READ.open||modal.open||coachOpen()||exhibitOpen()||widget||engine.busy||paceHeld||deckDialog?.open;
   if(stopped && ticks)return;
   // Pip waits at the workbench once the cadet has earned the core.
   const waiting=(id==='nav'&&navigationCourse.count()===3&&!navigationCourse.state().added)||
     (id==='engine'&&engineCourse.count()===3&&!engineCourse.state().added)||
     (id==='weapons'&&weaponsCourse.count()===3&&!weaponsCourse.state().added);
   const t=reduced||waiting?0:ticks%120;
   const walking=(t>=20&&t<48)||(t>=77&&t<105);
   // With a companion, keep the approach to the ship clear. The cadet
   // takes a short walk beside the nose instead of through the pair.
   const nose=id==='dock' && s.armFixed;
   // Nia tests the model ship. Even at the back of her path, her name
   // must clear the wall and she must leave the rack approach open.
   const start=id==='shield'?640:id==='power'?795:nose?840:id==='dock'?759:id==='weapons'?734:640;
   const stride=id==='engine'?3:id==='shield'?2:nose?3:(id==='dock'||id==='weapons')?5:7;
   const still=roomArt.sizes&&id!=='mess';
   const y=id==='store'?760:still?start: start+stride*(t<20?0:t<48?t-20:t<77?28:t<105?105-t:0);
   const face=!still&&t>=77&&t<105?'back':'front';
   engine.setMates([{id:'worker',look,name:crew.name,room:destination(id),x:nose?1710:crew.x,y,face}]);
   const sprite=engine.roomEls[destination(id)].querySelector('.mate img');
   if(roomArt.sizes)dressWorker(sprite,onDuty(id,t,face,walking));
   else if(sprite){
     const key='cadet_'+look+'_'+(walking?'walk_'+(face==='front'?'F':'B')+'_'+(1+Math.floor(t/2)%4):face);
     if(roomArt[key]&&sprite.dataset.pose!==key){sprite.src=roomArt[key];sprite.dataset.pose=key}
   }
   ticks++;
 };
 step();
 if(!reduced)paceTimer=setInterval(step,70);
}
function greet(){
 const crew=cast[mouth()],engine=host.engine;
 const person=engine.matesAt().find(m=>m.id==='worker');
 if(!crew||!person||engine.busy||READ.open)return;
 const nose=mouth()==='dock' && s.armFixed;
 const x=person.x+(person.x>1000?-168:168);
 paceHeld=true;
 engine.walkTo(x,nose?918:person.y,()=>{
   paceHeld=false;
   host.world.state.face=person.x>x?'right':'left';
   if(roomArt.sizes)dressWorker(engine.roomEls[person.room||destination(mouth())].querySelector('.mate img'),onDuty(mouth(),0,'front',false,true));
   if(mouth()==='power')return visitLamp();
   if(mouth()==='shield'){visitRae();return}
   if(mouth()==='store')return visitTess();
   if(mouth()==='mess')return tessLou(meetLou);
   const answers=crew.answers.slice();
   if(s.seenPhoto&&crew.memory)answers.push([s.newPhoto?'Our new photo':'The old photo',crew.memory]);
   if(mouth()==='engine')return visitPip(answers);
   if(mouth()==='nav')return visitSal(crew,answers);
   if(mouth()==='weapons'){
     if(!s.metNia){s.metNia=true;save();drawStatus()}
     const ask=()=>{
       const choices=answers.map(([q,a])=>[q,()=>tSay(typeof a==='function'?a():a,[
         ['Ask Nia again',ask],['Leave',()=>{}]
       ])]);
       const a=weaponsCourse.state();
       if(weaponsCourse.count()===3){
         const offer=replay=>offerPart(weaponsCourse,roomArt.A5_3||roomArt.cadet_3_front,weaponsReport,replay);
         const action=a.added?(a.choice.how==='draw'?[['Watch again',()=>offer(true)]]:[]):
           [[a.choice?'See my Weapons':'Choose my Weapons',()=>offer(false)]];
         const news=a.choice?weaponsReport():'You gave both cannons equal shots and power. Then you spotted our EVEN codes and held your fire. Our ships got home safely! Choose your Weapons.';
         return tSay('Nia says, “'+news+'”',[...action,['Why did I earn them?',()=>tSay('“If one cannon runs out, your ship turns. You kept both firing together. And you knew when to stop so our ships could get home.”',[['Back to Nia',ask],['Leave',()=>{}]])],['Other questions',()=>tSay('“What would you like to know?”',[...choices,['Leave',()=>{}]])],['Leave',()=>{}]]);
       }
       if(racks.locked&&S.done.target){
         const back=[['Back to Nia',ask],['Leave',()=>{}]];
         const line='Our ships fly past the practice targets. Can you hit the targets and keep our ships safe? Try Weapons Coding in Launch Bay.';
         return tSay('Nia says, “'+line+'”',[
           ['How can I tell them apart?',()=>tSay('“On my screen they all look like dots. Check the number each one sends. Our ships send EVEN codes. Only shoot the ODD ones. Those are targets.”',back)],
           ['Where do I go?',()=>tSay('“Go up to Shield Bay. Go right twice, then up to Launch Bay. Tap the practice cannons on the right.”',back)],
           ['What do I earn?',()=>tSay('“Pass my safety test for your third Weapons card. Come back here and choose the Weapons for your ship!”',back)],
           ['Other questions',()=>tSay('“What would you like to know?”',[...choices,['Leave',()=>{}]])],['Leave',()=>{}]]);
       }
       const news=S.done.drones?'Those two gold stars tell me you know when to hold your fire. '+weaponsReport():
         s.testedCannons?'Did you see it fly straight? Both cannons pushed just as hard! '+(racks.locked?'The ammo is packed too.':'Can you pack the ammo next?'):s.cannonTrial?'You passed Target Practice! Each cannon has '+s.cannonTrial.power+' points. Try both on the model. '+(racks.locked?'Your ammo is ready too.':'Can you pack the ammo next?'):
         racks.locked?'Ammo ready! Power my model at the target wall on the right. Stop on an even total from 32 to 40 to share it equally.':
         'Can you help with Ammo Count? My model spun when one cannon ran out! Pack an EVEN number of each colour so both can fire together.';
       tSay('Nia says, “'+news+'”',[...choices,['Leave',()=>{}]]);
     };
     return ask();
   }
   const choices=answers.map(([q,a])=>[q,()=>tSay(typeof a==='function'?a():a)]);
   tSay(crew.name+' '+crew.question,[...choices,['Leave',()=>{}]]);
 });
}

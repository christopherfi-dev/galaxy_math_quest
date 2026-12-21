// Local blocking study only. Reuse the station classmate renderer for people
// at work. Their stand-ins never change a real classmate or their rewards.
const cast={
 shield:{name:'Coach Rae',look:6,x:764},
 dock:{name:'Cadet Sam',look:2,x:888,question:'“I still feel like I’m flying!”',answers:[
   ['Why?', '“My feet are on the floor. My tummy is still on the shuttle!”'],
   ['Your first day?', '“Yes! I came on the same shuttle as you.”']]},
 engine:{name:'Pip',look:2,x:1100,question:'“My tin rolled away again.”',answers:[
   ['What was inside?', '“Bolts. Now I have to find them all.”'],
   ['What about the light?',()=>plugs.lit?(GMQHeat.cool(scan)?'“It’s on! The plugs fit and the pipes are cool.”':'“It’s on! Every plug fits. Now I can check the pipes.”'):'“The sockets need plugs. I count one shape at a time.”'],
   ['What are the pipes for?', ()=>GMQHeat.cool(scan)?'“Feel that? The water cooled all four pipes. Thanks!”':'“The engine gets hot. Water in the pipes cools it.”']]},
 weapons:{name:'Nia',look:3,x:1300,question:'“Ready to test the model ship?”',answers:[
   ['Why a model?', '“We can try things here without hurting a real ship.”'],
   ['The cannons in Launch Bay?',()=>s.cannon?.tested?'“Two gold stars! You hit both targets. Thanks, Cadet!”':
     s.cannon?.open?'“You opened the lock! Want to test the cannons?”':
     '“I need to test them. Can you open the lock on the practice cannons?”'],
   ['What should I watch?', '“Watch which way the ship turns when one cannon fires.”']]},
 mess:{name:'Cadet Lou',look:4,x:1280,question:'“Have you seen my other boot?”',answers:[
   ['Where did you leave it?', '“On the shuttle. I think.”'],
   ['What happened?', '“I was late for breakfast. I got here in one boot and one sock!”']]}
};
let paceTimer,paceHeld=false;
function startShift(id){
 clearInterval(paceTimer);paceHeld=false;
 const crew=cast[id], engine=host.engine;
 engine.setMates([]);
 if(!crew)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let ticks=0;
 const step=()=>{
   const look=crew.look===myCadet()?1:crew.look;
   const stopped=READ.open||modal.open||coachOpen()||exhibitOpen()||widget||engine.busy||paceHeld||deckDialog?.open;
   if(stopped && ticks)return;
   const t=reduced?0:ticks%120;
   const walking=(t>=20&&t<48)||(t>=77&&t<105);
   // With a companion, keep the approach to the ship clear. The cadet
   // takes a short walk beside the nose instead of through the pair.
   const nose=id==='dock' && s.armFixed;
   // Nia tests the model ship. Even at the back of her path, her name
   // must clear the wall and she must leave the rack approach open.
   const start=id==='shield'?640:nose?840:id==='dock'?759:id==='weapons'?734:640;
   const stride=id==='shield'?2:nose?3:(id==='dock'||id==='weapons')?5:7;
   const y=start+stride*(t<20?0:t<48?t-20:t<77?28:t<105?105-t:0);
   const face=t>=77&&t<105?'back':'front';
   engine.setMates([{id:'worker',look,name:crew.name,room:destination(id),x:nose?1710:crew.x,y,face}]);
   const sprite=engine.roomEls[destination(id)].querySelector('.mate img');
   if(sprite){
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
   if(mouth()==='shield'){visitRae();return}
   tSay(crew.name+' '+crew.question,[...crew.answers.map(([q,a])=>[q,()=>tSay(typeof a==='function'?a():a)]),['Leave',()=>{}]]);
 });
}

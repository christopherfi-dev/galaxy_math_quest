// Every surface reads the same three jobs and the same equipment reservation.
// A starter belongs to the pilot even if the desk closes before its reveal.
const trainingPack={
 cards:GMQCards,rnd,onCards(){drawCards(S.cards.length-1);cardsSoon()}
};
const shieldCourse=shieldAward(S,pvBag,storeShip,Math.random,trainingPack);
const engineCourse=engineAward(S,pvBag,storeShip,Math.random,trainingPack);
const weaponsCourse=weaponsAward(S,pvBag,storeShip,Math.random,trainingPack);
function creditWeapons(){
 // Older guests may have restarted the wall after powering the model.
 const round=WallRules.restore(s.targetRound);
 const charged=round?.phase==='charged';
 const trial=s.cannonTrial;
 const powered=trial&&Number.isInteger(trial.power)&&trial.power>=16&&trial.power<=20&&typeof trial.shown==='boolean';
 return weaponsCourse.credit({racks:racks.locked,target:charged||powered},
   {racks,target:charged?round:null});
}
function ammoClue(){
 if(S.done.target)return racks.locked?'Both cannons have power. Tap the model ship beside Nia and fire both.':'Target Practice passed! Pack the ammo on the coloured racks left of the door.';
 if(!racks.locked)return racks.started||s.metNia?'Tap the coloured racks left of the door. Pack an EVEN number of shots in each colour.':'Talk to Nia by the model ship. She needs help packing ammo.';
 return 'The ammo is packed. Tap the target wall on the right to power both cannons.';
}
function creditEngine(){
 return engineCourse.credit({core:plugs.lit,species:GMQHeat.cool(scan),starmap:trip.log.length===3},
    {core:plugs,species:scan,starmap:trip});
}
function creditShield(){
 return shieldCourse.credit({
   calib:ShuttleRepair.complete(repair),
   battle:drills.battle.step===formations.length,
   grid:drills.grid.step===3||drills.grid.job===1
 },{calib:repair,battle:drills.battle,grid:drills.grid});
}
function coachPortrait(){return roomArt.B6_5||roomArt['cadet_'+(myCadet()===6?1:6)+'_front']}
function coachOpen(){return !!window.document.querySelector('#coach[open]')}
function shieldReport(){
 const n=shieldCourse.count(),a=shieldCourse.state();
 if(a.added)return PVER.Shield[a.choice.i][0]+' protects your ship from rocks.';
 if(a.choice)return 'Your '+PVER.Shield[a.choice.i][0]+' is ready. Tap your ship at the Arrival Dock to add it.';
 if(n===3)return 'Shield Generator · 3 of 3 tasks complete. Choose your shield with Coach Rae in Shield Bay.';
 return 'Shield Generator · '+n+' of 3 tasks complete.';
}
function engineReport(){
 const n=engineCourse.count(),a=engineCourse.state();
 if(a.added)return PVER['Engine Core'][a.choice.i][0]+' starts your engine.';
 if(a.choice)return 'Your '+PVER['Engine Core'][a.choice.i][0]+' is ready. Tap your ship at the Arrival Dock to add it.';
 if(n===3)return 'Engine Core · 3 of 3 tasks complete. Choose your core with Pip in Engine Bay.';
 return 'Engine Core · '+n+' of 3 tasks complete.';
}
function engineClue(){
 if(engineCourse.state().added)return 'Your engine is ready. Tap your ship at the Arrival Dock to test it.';
 const here=s.room==='engine';
 if(engineCourse.count()===3)return here&&!engineCourse.state().choice?'Talk to Pip to choose your Engine Core.':engineReport();
 if(!S.done.core)return here?'Find the panel with shapes on the left. Fit the plugs to turn on the test light.':
   'Find the panel with shapes in Engine Bay. Fit the plugs to turn on the test light.';
 if(!S.done.species)return here?'Check the pipes on the right. How much water will cool them?':
   'In Engine Bay, look for hot spots on the pipes. Can you cool them?';
 if(here)return 'Test the engine near stars. Go right through the Dining Hall to the Star Map in the Survey Room.';
 if(s.room==='mess')return 'Go right to the Survey Room. Tap the Star Map beside the jar.';
 if(s.room==='survey')return 'Pip is in Engine Bay. Tap the Star Map beside the jar to talk by radio.';
 return 'Try the Star Map in the Survey Room to test the engine in flight.';
}
function missionText(){
 const shield=shieldCourse.count(),engine=engineCourse.count();
 const weapons=weaponsCourse.count();
 if(!shield&&!engine&&!weapons)return nextStep();
 const progress=(name,course,n)=>name+' '+(course.state().added?'fitted':n+' of 3');
 const totals=progress('Shield',shieldCourse,shield)+' · '+progress('Engine',engineCourse,engine)+(weapons?' · Weapons '+weapons+' of 3':'');
 return totals+'. '+nextStep();
}
function nextStep(){
 if(s.room==='weapons')return ammoClue();
 const a=shieldCourse.state(),b=engineCourse.state(),n=engineCourse.count();
 const lastEngine=S.kisLastPart==='Engine Core';
 if(a.added&&b.added&&!S.done.racks)return 'Meet Nia in Weapons Bay. Follow the down arrows in Shield Bay.';
 if(a.added&&b.added)return 'Your engine and shield are ready. You can test them at the Arrival Dock.';
 if(b.choice&&!b.added&&(lastEngine||!a.choice||a.added))return engineReport();
 if(a.choice&&!a.added)return shieldReport();
 if(s.room==='engine'&&!b.added){
   if(!n&&!s.metPip&&!plugs.started&&!scan.started)return 'Talk to Pip about the Engine Core.';
   return engineClue();
 }
 if(n===3&&!b.added){
   if(s.room==='survey')return 'Go left through the Dining Hall to see Pip in Engine Bay.';
   if(s.room==='mess')return 'Go left to Engine Bay. Talk to Pip about your Engine Core.';
   return 'Choose your core with Pip in Engine Bay.';
 }
 if(shieldCourse.count()===3&&!a.added)return 'Choose your shield with Coach Rae in Shield Bay.';
 if(a.added&&!n&&(s.metPip||plugs.started))return engineClue();
 if(a.added&&!n)return '1 of 5 parts added. Meet Pip in Engine Bay to earn your Engine Core.';
 if(b.added&&!shieldCourse.count())return '1 of 5 parts added. '+rescueClue();
 if(n&&!b.added&&(lastEngine||a.added||!shieldCourse.count()))return engineClue();
 if(shieldCourse.count())return shieldClue();
 return rescueClue();
}
function shieldClue(){
 if(shieldCourse.count()===3)return shieldReport();
 if(!S.done.calib)return rescueClue();
 if(!S.done.battle&&!S.done.grid)return 'In Shield Bay, look for the screen with rocks and the grid of lights.';
 if(!S.done.battle)return 'Can you stop the rocks? Look for the rock screen in Shield Bay.';
 return 'A mechanic needs backup power. Look for the grid of lights in Shield Bay.';
}
function announceAward(){
 if(!S.kisShield?.notice&&!S.kisEngine?.notice&&!S.kisWeapons?.notice)return;
 if(READ.open||widget||window.document.querySelector('dialog[open]')||MENU.open||GMQCards.isOpen()){
   clearTimeout(announceAward.timer);
   announceAward.timer=setTimeout(announceAward,300);return;
 }
 const engine=!!S.kisEngine?.notice;
 const weapons=!engine&&!S.kisShield?.notice;
 const n=(weapons?weaponsCourse:engine?engineCourse:shieldCourse).acknowledge();
 if(!n)return;
 drawStatus();
 const part=weapons?'Weapons':engine?'Engine Core':'Shield Generator';
 const plugCard=engine&&n===1&&S.cards.some(c=>c.task==='core'&&c.unseen);
 const heatCard=engine&&n<3&&S.cards.some(c=>c.task==='species'&&c.unseen);
 const targetCard=S.cards.some(c=>c.task==='target'&&c.unseen);
 const news=weapons?(targetCard?'You passed Target Practice and earned a battle card!':'You earned a battle card for packing the ammo!'):heatCard?'You earned a battle card!':plugCard?'You earned a battle card for turning on the test light!':n===3?'Congratulations! You earned your '+part+'. See '+(engine?'Pip in Engine Bay.':'Coach Rae in Shield Bay.'):
   engine?engineClue():n===2?'One more task to earn this part.':'Two more tasks to earn this part.';
 // A recovered notice may already be in the reading history. Show the
 // acknowledged milestone before the new card even on that return path.
 if(READ.on)READFORCE=true;
 tSay(part+' · '+n+' of 3 tasks complete. '+news);
 if(S.kisShield?.notice||S.kisEngine?.notice||S.kisWeapons?.notice)setTimeout(announceAward,500);
}
function offerPart(course,portrait,report,replay=false){
 course.acknowledge();
 showCoach({...course,atBay:true,portrait,replay,onClose:()=>{
   refresh();drawStatus();
   lines=[...lines.slice(-3),{text:report()}];drawLog();
 }});
}
function visitRae(){
 const a=shieldCourse.state();
 if(a.added){
   const news='“Your '+PVER.Shield[a.choice.i][0]+' is on your ship. Now you can test it at the dock!”';
   if(a.choice.how==='draw')tSay(news,[
     ['Watch again',()=>offerPart(shieldCourse,coachPortrait(),shieldReport,true)],
     ['Leave',()=>{}]
   ]);
   else tSay(news);
   return;
 }
 if(shieldCourse.count()===3){
   offerPart(shieldCourse,coachPortrait(),shieldReport);
   return;
 }
 tSay('Coach Rae says, “A shield stops rocks from hitting your ship.” '+shieldReport(),[
   ['Can I help?',()=>tSay(shieldClue())],
   ['What are those pictures?',()=>tSay('“Those are four kinds of shields. Tap the pictures on the left to compare them before you choose.”')],
   ['Leave',()=>{}]
 ]);
}
function courseEntry(box){
 const list=window.document.createElement('section');
 list.className='kis-course';
 const total=window.document.createElement('strong');
 total.textContent=engineCourse.state().count+' of 5 parts added';
 list.append(total);
 for(const [course,title,report,clue] of [
   [engineCourse,'Engine Core',engineReport,engineClue],
   [shieldCourse,'Shield Generator',shieldReport,shieldClue],
   ...(weaponsCourse.count()?[[weaponsCourse,'Weapons',null,()=>[S.done.racks&&'Ammo Count',S.done.target&&'Target Practice'].filter(Boolean).join(' and ')+' complete in Weapons Bay.']]:[])
 ]){
   const a=course.state(),n=course.count();
   const row=window.document.createElement('div');
   if(a.choice)row.innerHTML=exhibitIcon(course.part,a.choice.i);
   const copy=window.document.createElement('div');
   const heading=window.document.createElement('strong');
   heading.textContent=title+' · '+(a.added?'On your ship':n+' of 3 tasks complete');
   copy.append(heading,window.document.createElement('br'));
   copy.append(a.choice?report():n===3?(course===engineCourse?'Choose your core with Pip in Engine Bay.':'Choose your shield with Coach Rae in Shield Bay.'):clue());
   row.append(copy);list.append(row);
 }
 box.append(list);
 const lead=window.document.getElementById('nextLead');
 if(lead)lead.textContent=missionText();
}
creditShield();
creditEngine();
creditWeapons();

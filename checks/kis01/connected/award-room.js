// Every surface reads the same three jobs and the same equipment reservation.
// A starter belongs to the pilot even if the desk closes before its reveal.
const trainingPack={
 cards:GMQCards,rnd,onCards(){drawCards(S.cards.length-1);cardsSoon()}
};
const shieldCourse=shieldAward(S,pvBag,storeShip,Math.random,trainingPack);
const engineCourse=engineAward(S,pvBag,storeShip,Math.random,trainingPack);
const weaponsCourse=weaponsAward(S,pvBag,storeShip,Math.random,trainingPack);
const navigationCourse=navigationAward(S,pvBag,storeShip,Math.random,trainingPack);
const powerCourse=powerAward(S,pvBag,storeShip,Math.random,trainingPack);
function creditPower(){
 // Restore functions validate the recorded work. A practice swap or a
 // partly filled tray cannot earn the mark, even after leaving the room.
 const completed={board:circuit?.solved===2,alloc:powerPlan.done&&!!radioCrew.reply,blocks:spare.stage===6};
 powerCourse.credit(completed,{board:circuit,alloc:{practice:powerPlan,radio:radioCrew},blocks:spare});
}
function powerReport(){
 const a=powerCourse.state();
 if(a.added)return 'Your Power Module keeps the lights and radio on.';
 if(a.choice)return 'Tap your orange ship at Arrival Dock to add your Power Module.';
 if(powerCourse.count()===3)return 'Talk to Lamp Bot in Power Bay to choose your Power Module.';
 return [S.done.board?'The pilot landed safely.':'',S.done.alloc?'Earth heard the radio call.':'',S.done.blocks?'Both air systems work.':''].filter(Boolean).join(' ');
}
function powerStep(){
 const a=powerCourse.state();
 if(a.added)return powerReport();
 if(a.choice)return 'Go up to Navigation Bay, then left to Arrival Dock. Tap your ship.';
 if(powerCourse.count()===3)return powerReport();
 if(spare.stage>0&&spare.stage<6)return 'Tap the fan on the right to finish testing the spare batteries.';
 if(!S.done.board)return (circuit?.solved?'One row is lit.':'A pilot can’t see the runway.')+' Tap the wire board on the left to '+(circuit?.solved?'light the other side.':'light both sides.');
 if(!S.done.alloc)return 'Tap the yellow robot screen by the door to help the robots call Earth.';
 return 'Tap the fan on the right. Can the spare batteries keep air moving?';
}
function powerFinish(box,task){
 const n=powerCourse.count(),doc=window.document;
 const result=doc.createElement('div');
 result.className='powerResult';
 result.textContent='Power · '+n+' of 3 tasks complete'+(n===3?'! '+powerReport():'');
 box.append(result);
 if(!S.cards.some(c=>c.task===task&&c.unseen))return;
 const collect=doc.createElement('button');
 collect.className='collectPower gold';collect.textContent='Collect my battle card';
 collect.onclick=()=>{powerCourse.acknowledge();closeLook()};
 box.append(collect);
}
function visitLamp(){
 const a=powerCourse.state();
 const ask=()=>{
   const more=[['Ask again',ask],['Leave',()=>{}]];
   const answer=text=>()=>salSays('Lamp Bot says, “'+text+'”',more);
   const actions=[];
   if(powerCourse.count()===3){
     const offer=()=>offerPart(powerCourse,roomArt.lampBot,powerReport,!!a.added);
     if(!a.added)actions.push([a.choice?'See my Power Module':'Choose my Power Module',offer,true]);
     else if(a.choice.how==='draw')actions.push(['Watch again',offer]);
   }
   const message=powerCourse.count()===3&&!a.choice?'Congratulations! You lit the runway, called Earth and kept the air moving. Choose your Power Module.':powerStep();
   salSays('Lamp Bot says, “'+message+'”',[...actions,
     ['Why spare batteries?',answer('If the main power fails, life support needs spare power to clean our air. The pumps move that air around the ship.')],
     ['How do I help?',answer(S.done.blocks?'You started both systems. The moving ribbon shows air is flowing.':'Tap the fan on the right. Read the numbers on the batteries. I’ll pack the tray and you can help me finish it.')],
     ['Leave',()=>{}]]);
 };
 ask();
}
function creditNavigation(){
 // An open passage alone is not a shipment. Check the actual saved crates.
 const cargo=!!s.loaded&&manifest.ready(s.load);
 const fuel=fuelPlan.winner!==null,hop=!GMQSignal.remaining(signalLog);
 if(cargo&&!S.done.cargo)S.kisNavigation.latest='cargo';
 else if(hop&&!S.done.hop)S.kisNavigation.latest='hop';
 else if(fuel&&!S.done.fuel)S.kisNavigation.latest='fuel';
 navigationCourse.credit({fuel,hop,cargo},{fuel:fuelPlan,hop:signalLog,cargo:s});
}
function navigationReport(){
 const a=navigationCourse.state();
 if(a.added)return PVER.Navigation[a.choice.i][0]+' guides your ship to Voltara.';
 if(a.choice)return 'Tap your orange ship at the Arrival Dock to add your Navigator.';
 if(navigationCourse.count()===3)return 'Talk to Sal in Navigation Bay to choose your Navigator.';
 return [S.done.fuel?fuelReport():'',S.done.hop?scoutReport:'',S.done.cargo?'30 tons aboard. Power Bay is open.':''].filter(Boolean).join(' ');
}
function navigationClue(){
 const a=navigationCourse.state();
 if(a.added)return 'Your Navigator is fitted. '+(s.room==='dock'?'Go right to Navigation Bay, then down to Power Bay.':'Go down to Power Bay.');
 if(navigationCourse.count()===3)return navigationReport();
 if(!S.done.cargo&&(S.done.fuel&&S.done.hop||s.load?.length))
   return 'Tap the trolley on the right. Voltara needs both starred crates to fix its power tower.';
 if(S.done.hop)return 'Try the fuel gauge by the back door.';
 if(S.done.fuel||signalLog.opened)return 'Tap the flight map left of the back door to '+(signalLog.opened?'finish':'trace')+' Scout’s trail.';
 if(fuelPlan.active===null&&!fuelPlan.flights.some(f=>f.attempts.length))
   return 'Scout’s map is on the left. The fuel gauge and cargo trolley are on the right.';
 return fuelClue();
}
function navigationNews(n){
 const task=S.kisNavigation.latest;
 const award=S.cards.some(c=>c.task===task&&c.unseen)?'You earned a battle card! ':'';
 if(n===3)return 'Congratulations! '+award+navigationReport();
 if(task==='cargo')return 'Cargo Load passed! '+award+'The lift is clear. Power Bay is open.';
 if(task==='hop')return scoutMappedOnArrival?scoutMessage:award||scoutReport;
 return 'Fuel Calculation passed! '+award+fuelReport();
}
function creditWeapons(){
 // In the previous guest, open meant the cadet had already identified
 // every target. The separate firing button added no further decision.
 if(s.cannon?.open&&!s.cannon.tested){s.cannon.tested=true;save()}
 // Older guests may have restarted the wall after powering the model.
 const round=WallRules.restore(s.targetRound);
 const charged=round?.phase==='charged';
 const trial=s.cannonTrial;
 const powered=trial&&Number.isInteger(trial.power)&&trial.power>=16&&trial.power<=20&&typeof trial.shown==='boolean';
 return weaponsCourse.credit({racks:racks.locked,target:charged||powered,drones:s.cannon?.open&&s.cannon.tested},
   {racks,target:charged?round:null});
}
function weaponsReport(){
 const a=weaponsCourse.state();
 if(a.added)return 'Your two cannons fire together to keep your ship straight.';
 if(a.choice)return 'Tap your orange ship at the Arrival Dock to add your Weapons.';
 if(weaponsCourse.count()===3)return 'Congratulations! See Nia in Weapons Bay to choose your Weapons.';
 if(!S.done.racks)return 'Pack the ammo on the coloured racks in Weapons Bay.';
 if(!S.done.target)return 'Power both cannons at the target wall in Weapons Bay.';
 return 'Try Weapons Coding at the practice cannons in Launch Bay.';
}
function ammoClue(){
 if(weaponsCourse.count()===3)return weaponsReport();
 if(S.done.target&&racks.locked)return (s.testedCannons?'The model flew straight! ':'')+weaponsReport();
 if(S.done.target)return 'Target Practice passed! Pack the ammo on the coloured racks left of the door.';
 if(!racks.locked)return racks.started||s.metNia?'Tap the coloured racks left of the door. Pack an EVEN number of shots in each colour.':'Meet Nia for Ammo Count. Tap the lights on the right for Target Practice.';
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
 const weapons=weaponsCourse.count(),nav=navigationCourse.count();
 const power=powerCourse.count();
 if(!shield&&!engine&&!weapons&&!nav&&!power)return nextStep();
 const progress=(name,course,n)=>name+' '+(course.state().added?'fitted':n+' of 3');
 const totals=progress('Shield',shieldCourse,shield)+' · '+progress('Engine',engineCourse,engine)+(weapons?' · '+progress('Weapons',weaponsCourse,weapons):'')+(nav?' · '+progress('Navigation',navigationCourse,nav):'')+(power?' · '+progress('Power',powerCourse,power):'');
 return totals+'. '+nextStep();
}
function nextStep(){
 if(s.room==='power')return powerStep();
 const module=powerCourse.state();
 if(module.added&&module.count===5)return 'All five parts are fitted! Your ship has power.';
 if(module.choice&&!module.added){
   if(s.room==='dock')return powerReport();
   if(s.room==='nav')return 'Go left to Arrival Dock. Tap your ship to add the Power Module.';
 }
 if(powerCourse.count()===3&&!module.choice&&['nav','dock'].includes(s.room))return powerReport();
 if(s.room==='nav'){
   // A pilot walking back from Launch Bay still needs directions to Nia.
   if(S.kisLastPart==='Weapons'&&weaponsCourse.count()===3&&!weaponsCourse.state().added&&
      fuelPlan.active===null&&!fuelPlan.flights.some(f=>f.attempts.length))return weaponsReport();
   return navigationClue();
 }
 if(s.room==='dock'&&navigationCourse.count()===3&&(!navigationCourse.state().added||S.kisLastPart==='Navigation'))return navigationClue();
 if(s.room==='weapons')return ammoClue();
 const a=shieldCourse.state(),b=engineCourse.state(),n=engineCourse.count();
 const w=weaponsCourse.state();
 if(s.room==='launch'&&!S.done.drones)return 'Tap the yellow play button by the targets on the right to start Nia’s safety test.';
 if(weaponsCourse.count()&&!w.added&&(S.kisLastPart==='Weapons'||s.room==='launch'||(a.added&&b.added)))return weaponsReport();
 if(w.added&&a.added&&b.added&&navigationCourse.state().added)
   return '4 of 5 parts added. '+(s.room==='power'?'You made it to Power Bay.':'The way to Power Bay is open from Navigation Bay.');
 if(w.added&&a.added&&b.added)return w.count+' of 5 parts added. '+(S.done.hop?'Visit Sal in Navigation Bay.':S.done.fuel?'Find Scout’s flight map in Navigation Bay.':'Meet Sal in Navigation Bay to plan a flight to Voltara.');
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
 if(a.added&&!n)return a.count+' of 5 parts added. Meet Pip in Engine Bay to earn your Engine Core.';
 if(b.added&&!shieldCourse.count())return b.count+' of 5 parts added. '+rescueClue();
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
function weaponsNews(n){
 const unseen=task=>S.cards.some(c=>c.task===task&&c.unseen);
 if(n===3)return (unseen('drones')?'You earned the Weapons Coding battle card! ':'You earned a battle card! ')+weaponsReport();
 if(unseen('drones'))return 'You passed Weapons Coding and earned a battle card! '+weaponsReport();
 if(unseen('target'))return 'You passed Target Practice and earned a battle card!';
 return 'You earned a battle card for packing the ammo!';
}
function announceAward(){
 const pending=()=>S.kisShield?.notice||S.kisEngine?.notice||S.kisWeapons?.notice||S.kisNavigation?.notice||S.kisPower?.notice;
 if(!pending())return;
 if(READ.open||widget||window.document.querySelector('dialog[open]')||MENU.open||GMQCards.isOpen()){
   clearTimeout(announceAward.timer);
   announceAward.timer=setTimeout(announceAward,300);return;
 }
 const engine=!!S.kisEngine?.notice;
 const shield=!engine&&!!S.kisShield?.notice;
 const weapons=!engine&&!shield&&!!S.kisWeapons?.notice;
 const nav=!engine&&!shield&&!weapons&&!!S.kisNavigation?.notice;
 const power=!engine&&!shield&&!weapons&&!nav;
 const n=(power?powerCourse:nav?navigationCourse:weapons?weaponsCourse:engine?engineCourse:shieldCourse).acknowledge();
 if(!n)return;
 drawStatus();
 const part=power?'Power':nav?'Navigation':weapons?'Weapons':engine?'Engine Core':'Shield Generator';
 const plugCard=engine&&n===1&&S.cards.some(c=>c.task==='core'&&c.unseen);
 const heatCard=engine&&n<3&&S.cards.some(c=>c.task==='species'&&c.unseen);
 const news=power?(n===3?'Congratulations! ':'')+powerReport():nav?navigationNews(n):weapons?weaponsNews(n):heatCard?'You earned a battle card!':plugCard?'You earned a battle card for turning on the test light!':n===3?'Congratulations! You earned your '+part+'. See '+(engine?'Pip in Engine Bay.':'Coach Rae in Shield Bay.'):
   engine?engineClue():n===2?'One more task to earn this part.':'Two more tasks to earn this part.';
 // A recovered notice may already be in the reading history. Show the
 // acknowledged milestone before the new card even on that return path.
 if(READ.on)READFORCE=true;
 const speak=nav||power?salSays:tSay;
 speak(part+' · '+n+' of 3 tasks complete. '+news);
 if(nav&&READ.open){
   const latest=S.kisNavigation.latest;
   if(n===3||latest==='cargo'){
     lines=[...lines.slice(-3),{text:n===3?'See Sal for your Navigator.':'30 tons aboard! Power Bay is open.'}];drawLog();
   }else if(latest==='hop')showScoutResult();
 }
 if(pending())setTimeout(announceAward,500);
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
   ...(weaponsCourse.count()?[[weaponsCourse,'Weapons',weaponsReport,weaponsReport]]:[]),
   ...(navigationCourse.count()?[[navigationCourse,'Navigation',navigationReport,navigationReport]]:[]),
   ...(powerCourse.count()?[[powerCourse,'Power',powerReport,powerReport]]:[])
 ]){
   const a=course.state(),n=course.count();
   const row=window.document.createElement('div');
   if(a.choice)row.innerHTML=exhibitIcon(course.part,a.choice.i);
   const copy=window.document.createElement('div');
   const heading=window.document.createElement('strong');
   heading.textContent=title+' · '+(a.added?'On your ship':n+' of 3 tasks complete');
   copy.append(heading,window.document.createElement('br'));
   copy.append(a.choice||course===weaponsCourse||course===navigationCourse?report():n===3?(course===engineCourse?'Choose your core with Pip in Engine Bay.':'Choose your shield with Coach Rae in Shield Bay.'):clue());
   row.append(copy);list.append(row);
 }
 box.append(list);
 const lead=window.document.getElementById('nextLead');
 if(lead)lead.textContent=missionText();
}
creditShield();
creditEngine();
creditWeapons();
creditNavigation();
creditPower();

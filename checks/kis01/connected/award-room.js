// Every surface reads the same three jobs and the same equipment reservation.
// A starter belongs to the pilot even if the desk closes before its reveal.
const trainingPack={
 cards:GMQCards,rnd,onCards(){drawCards(S.cards.length-1);cardsSoon()}
};
const shieldCourse=shieldAward(S,pvBag,storeShip,Math.random,trainingPack);
const engineCourse=engineAward(S,pvBag,storeShip,Math.random,trainingPack);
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
 if(here)return 'Go right through the Dining Hall to the Survey Room. Tap the Star Map beside the jar.';
 if(s.room==='mess')return 'Go right to the Survey Room. Tap the Star Map beside the jar.';
 if(s.room==='survey')return 'Tap the Star Map to the right of the jar. Try a flight to test the engine.';
 return 'Try the Star Map in the Survey Room to test the engine in flight.';
}
function missionText(){
 const shield=shieldCourse.count(),engine=engineCourse.count();
 if(!shield&&!engine)return nextStep();
 const progress=(name,course,n)=>name+' '+(course.state().added?'fitted':n+' of 3');
 const totals=progress('Shield',shieldCourse,shield)+' · '+progress('Engine',engineCourse,engine);
 return totals+'. '+nextStep();
}
function nextStep(){
 const a=shieldCourse.state(),b=engineCourse.state(),n=engineCourse.count();
 const lastEngine=S.kisLastPart==='Engine Core';
 if(a.added&&b.added)return 'Your engine and shield are ready. You can test them at the Arrival Dock.';
 if(b.choice&&!b.added&&(lastEngine||!a.choice||a.added))return engineReport();
 if(a.choice&&!a.added)return shieldReport();
 if(s.room==='engine'&&!b.added){
   if(!n&&!s.metPip&&!plugs.started&&!scan.started)return 'Talk to Pip about the Engine Core.';
   return engineClue();
 }
 if(n===3&&!b.added)return 'Choose your core with Pip in Engine Bay.';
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
 if(!S.kisShield?.notice&&!S.kisEngine?.notice)return;
 if(READ.open||widget||window.document.querySelector('dialog[open]')||MENU.open||GMQCards.isOpen()){
   clearTimeout(announceAward.timer);
   announceAward.timer=setTimeout(announceAward,300);return;
 }
 const engine=!!S.kisEngine?.notice;
 const n=(engine?engineCourse:shieldCourse).acknowledge();
 if(!n)return;
 drawStatus();
 const part=engine?'Engine Core':'Shield Generator';
 const plugCard=engine&&n===1&&S.cards.some(c=>c.task==='core'&&c.unseen);
 const heatCard=engine&&n<3&&S.cards.some(c=>c.task==='species'&&c.unseen);
 const news=heatCard?'You earned a battle card!':plugCard?'You earned a battle card for turning on the test light!':n===3?'Congratulations! You earned your '+part+'. See '+(engine?'Pip in Engine Bay.':'Coach Rae in Shield Bay.'):
   engine?engineClue():n===2?'One more task to earn this part.':'Two more tasks to earn this part.';
 // A recovered notice may already be in the reading history. Show the
 // acknowledged milestone before the new card even on that return path.
 if(READ.on)READFORCE=true;
 tSay(part+' · '+n+' of 3 tasks complete. '+news);
 if(S.kisShield?.notice||S.kisEngine?.notice)setTimeout(announceAward,500);
}
function offerPart(course,portrait,report,replay=false){
 course.acknowledge();
 showCoach({...course,atBay:true,portrait,replay,onClose:()=>{
   refresh();drawStatus();
   lines=[...lines.slice(-3),{text:report()}];drawLog();
 }});
}
function visitPip(answers){
 if(!s.metPip){s.metPip=true;save();drawStatus()}
 const a=engineCourse.state();
 if(engineCourse.count()===3&&!a.added){
    const choose=()=>offerPart(engineCourse,roomArt.A5_2||roomArt['cadet_'+(myCadet()===5?1:5)+'_front'],engineReport);
    return tSay(a.choice?'Pip says, “I saved your Engine Core for you.”':
      'Pip says, “You earned your Engine Core! It gives your engine the power to start.”',[
      [a.choice?'See my engine':'Choose my engine',choose,true],
      ['Talk to Pip',()=>talkToPip(answers)],['Later',()=>{}]]);
 }
 talkToPip(answers);
}
function talkToPip(answers){
 const added=engineCourse.state().added;
 const lead=added?'“Your engine can start! Try it at the dock.”':
    engineCourse.count()===3?'“You finished all three tasks. Your Engine Core is yours whenever you’re ready.”':
    S.done.core&&S.done.species?'“The engine is ready for a test flight! '+engineClue()+'”':
    (S.done.starmap?'“You kept the engine cool in flight!” ':'“The engine needs plugs to start and water to stay cool.” ')+engineReport();
 // Keep the reply in the reading card even if the child asks twice.
 const reply=text=>tSay(text,[['Ask another question',()=>talkToPip(answers)],['Leave',()=>{}]]);
 const questions=answers.map(([q,a])=>[q,()=>reply(typeof a==='function'?a():a)]);
 if(!added&&engineCourse.count()<3)questions.unshift(['What can I try?',()=>reply(engineClue())]);
 tSay('Pip says, '+lead,[...questions,['Leave',()=>{}]]);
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
   [shieldCourse,'Shield Generator',shieldReport,shieldClue]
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

// Every surface reads the same three jobs and the same equipment reservation.
// A starter belongs to the pilot even if the desk closes before its reveal.
const shieldCourse=shieldAward(S,pvBag,storeShip,Math.random,{
 cards:GMQCards,rnd,onCards(){drawCards(S.cards.length-1);cardsSoon()}
});
function creditShield(){
 return shieldCourse.credit({
   calib:ShuttleRepair.complete(repair),
   battle:drills.battle.step===formations.length,
   grid:drills.grid.step===3||drills.grid.job===1
 },{calib:repair,battle:drills.battle,grid:drills.grid});
}
function coachPortrait(){return roomArt['cadet_'+(myCadet()===6?1:6)+'_front']}
function coachOpen(){return !!window.document.querySelector('#coach[open]')}
function shieldReport(){
 const n=shieldCourse.count(),a=shieldCourse.state();
 if(a.added)return PVER.Shield[a.choice.i][0]+' protects your ship from rocks.';
 if(a.choice)return 'Your '+PVER.Shield[a.choice.i][0]+' is ready. Add it to your ship at the Arrival Dock.';
 if(n===3)return 'Shield Generator · 3 of 3 tasks complete. See Coach Rae in Shield Bay.';
 return 'Shield Generator · '+n+' of 3 tasks complete.';
}
function missionText(){
 const a=shieldCourse.state();
 if(a.added)return a.count+' of 5 parts added. Your shield can stop rocks. Try it on your ship!';
 if(a.choice||shieldCourse.count()===3)return shieldReport();
 if(shieldCourse.count())return shieldReport()+(S.done.calib?
   ' Need a clue? Ask Coach Rae in Shield Bay.':' Try your ship at the Arrival Dock for another task.');
 return 'Rebuild your ship. Today you can earn the Shield Generator. Finish three Shield tasks.';
}
function shieldClue(){
 if(shieldCourse.count()===3)return shieldReport();
 if(!S.done.calib)return 'At the Arrival Dock, tap your ship. Choose “Help Shuttle 3” to fix another ship’s shield.';
 if(!S.done.battle&&!S.done.grid)return 'In Shield Bay, look for the screen with rocks and the grid of lights.';
 if(!S.done.battle)return 'In Shield Bay, can you protect the ship on the screen with rocks?';
 return 'A mechanic needs backup power. Look for the grid of lights in Shield Bay.';
}
function announceShield(){
 if(!S.kisShield?.notice)return;
 if(READ.open||widget||window.document.querySelector('dialog[open]')||MENU.open){
   clearTimeout(announceShield.timer);
   announceShield.timer=setTimeout(announceShield,300);return;
 }
 const n=shieldCourse.acknowledge();
 if(!n)return;
 drawStatus();
 const news=n===3?'Congratulations! You earned your Shield Generator. See Coach Rae in Shield Bay.':
   n===2?'One more task to earn this part.':'Two more tasks to earn this part.';
 tSay('Shield Generator · '+n+' of 3 tasks complete. '+news);
}
function visitRae(){
 const a=shieldCourse.state();
 if(a.added){
   tSay('“Your '+PVER.Shield[a.choice.i][0]+' is on your ship. Now you can test it at the dock!”');
   return;
 }
 if(shieldCourse.count()===3){
   shieldCourse.acknowledge();
   showCoach({...shieldCourse,atBay:true,portrait:coachPortrait(),onClose:()=>{
     refresh();drawStatus();
     lines=[...lines.slice(-3),{text:shieldReport()}];drawLog();
   }});
   return;
 }
 tSay('Coach Rae says, “A shield stops rocks from hitting your ship.” '+shieldReport(),[
   ['Can I help?',()=>tSay(shieldClue())],
   ['What are those pictures?',()=>tSay('“Those are four kinds of shields. Look for the four pictures on the left.”')],
   ['Leave',()=>{}]
 ]);
}
function shieldEntry(box){
 const a=shieldCourse.state(),n=shieldCourse.count();
 const el=window.document.createElement('section');
 el.className='kis-course';
 if(a.choice)el.innerHTML=exhibitIcon('Shield',a.choice.i);
 const copy=window.document.createElement('div');
 const title=window.document.createElement('strong');
 title.textContent=a.added?'Shield Generator · '+a.count+' of 5 parts added':'Shield Generator · '+n+' of 3 tasks complete';
 copy.append(title,window.document.createElement('br'));
 copy.append(a.added||a.choice?shieldReport():n===3?'See Coach Rae in Shield Bay.':'Three tasks earn one part. You need five parts to fly.');
 el.append(copy);
 box.append(el);
 const lead=window.document.getElementById('nextLead');
 if(lead)lead.textContent=missionText();
}
creditShield();

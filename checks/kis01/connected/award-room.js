const shieldCourse=shieldAward(S,pvBag,storeShip);
function creditShield(){
 // A second grid is practice. Reaching it proves the first grid worked.
 return shieldCourse.credit({
   calib:ShuttleRepair.complete(repair),
   battle:drills.battle.step===formations.length,
   grid:drills.grid.step===3||drills.grid.job===1
 });
}
function coachPortrait(){return roomArt['cadet_'+(myCadet()===6?1:6)+'_front']}
function coachOpen(){return !!window.document.querySelector('#coach[open]')}
function shieldReport(){
 const n=shieldCourse.count();
 if(S.pv?.Shield)return PVER.Shield[S.pv.Shield.i][0]+' protects your ship from rocks.';
 if(n===3)return 'Shield Generator · 3 of 3 complete. See Coach Rae in Shield Bay.';
 return 'Shield Generator · '+n+' of 3 activities complete.';
}
function announceShield(){
 if(modal.open||READ.open||coachOpen())return;
 const n=shieldCourse.acknowledge();
 if(!n)return;
 drawStatus();
 tSay(n===3?'3 of 3 complete! Congratulations! You earned your Shield Generator. See Coach Rae in Shield Bay.':shieldReport());
}
function visitRae(){
 if(shieldCourse.count()===3){
   shieldCourse.acknowledge();
   showCoach({...shieldCourse,portrait:coachPortrait(),onClose:()=>{
     refresh();drawStatus();
     lines=[...lines.slice(-3),{text:shieldReport()}];drawLog();
   }});
   return;
 }
 const next=!S.done.calib?'A rock hit Shuttle 3. Check the pad under your ship at the dock.':
   !S.done.battle?'See the rocks on the screen? Can you keep the ship safe?':
   'The grid on the right needs power. Can you keep the shield on?';
 tSay('Coach Rae says, “A shield stops rocks from hitting your ship.” '+shieldReport(),[
   ['Can I help?',()=>tSay('“'+next+'”')],
   ['What are those pictures?',()=>tSay('“Those are four kinds of shields. Look at the wall above the robot.”')],
   ['Leave',()=>{}]
 ]);
}
function shieldEntry(box){
 const result=shieldCourse.state();
 const added=result.added;
 const el=window.document.createElement('section');
 el.className='kis-course';
 if(added)el.innerHTML=exhibitIcon('Shield',result.choice.i);
 const copy=window.document.createElement('div');
 const title=window.document.createElement('strong');
 title.textContent=added?'Shield Generator · '+result.count+' of 5 parts added':'Shield Generator · '+shieldCourse.count()+' of 3 activities complete';
 copy.append(title);
 const line=added?shieldReport():shieldCourse.count()===3?'See Coach Rae in Shield Bay.':'Coach Rae is in Shield Bay.';
 copy.append(window.document.createElement('br'),line);
 el.append(copy);
 box.append(el);
}
creditShield();

// The earlier walking study always drew 3 × 3. Preserve that puzzle for
// returning cadets. The illustrated story also defaults to the original array.
if(!s.stackRows){
 s.stackRows=old?3:2+Math.floor(Math.random()*3);
 s.stackAcross=old?3:3+Math.floor(Math.random()*2);
 save();
}
function inspectBoxes(){
 say('The boxes are stacked in neat rows against the wall.',[
   ['Describe the rows',()=>say(s.stackRows+' rows. '+s.stackAcross+' boxes in each row.',[
     ['Look again',inspectBoxes],leave])],leave]);
 picture(art('stack',s));
}
function meetJo(){
 const ship=['What was your first ship?',()=>say('“The Flying Pan! We made it out of two chairs.”',[
   ['Did it fly?',()=>say('“We pretended it could fly. My helmet was a pot!”',[['Back',meetJo],leave])],
   ['Who flew with you?',()=>say('“Pip and Nia. They got the two real helmets!”',[['Back',meetJo],leave])],
   ['Back',meetJo],leave])];
 const lesson=['How can I fly my ship?',()=>say('“You’ll need five parts to fly. Today you can earn an Engine Core and a Shield Generator. Each takes three tasks.”',[
   ['Why train here?',()=>say('“You can call me from space. But I can’t pass you a wrench through the radio! Let’s practise here together.”',[['Back',meetJo],leave])],
   ['How do I earn an engine?',()=>say(engineCourse.count()?engineClue():'“Test the plugs and cool the pipes in Engine Bay. Fly the Star Map in Survey. Those are your three tasks.”',[['Back',meetJo],leave])],
   ['What about my shield?',()=>say(shieldClue(),[['Back',meetJo],leave])],
   ['Back',meetJo],leave])];
 const knock=['Why two taps?',()=>{
   s.knowsKnock=true;save();
   say('“My pilot did that for me. It means ‘Come back safe.’”',[['Back',meetJo],leave]);
 }];
 // The card changes Jo’s greeting. Only the cadet can bring up a photo
 // they saw or an answer they heard, in either order.
 const card=joCard();
 const choices=[];
 if(card)choices.push(card.choice);
 if(s.seenPhoto)choices.push(['The old photo',joPhoto]);
 if(radioCrew.reply){
   choices.push(['Earth answered!',()=>{
     if(radioCrew.reply==='taps'){s.knowsKnock=true;save()}
     say(radioCrew.reply==='taps'?
     '“They tapped twice too? That’s how we say ‘Come back safe.’”':
     '“Good. Now you know how to call home when you reach Voltara.”',
     [['Back',meetJo],leave]);
   }]);
 }
 signalJo();
 // Remember the highest milestone even if the cadet has learnt the knock.
 // Keep both the souvenir and the radio conversation available.
 const a=shieldCourse.state(),b=engineCourse.state();
 const progress=b.added&&a.added?'“Two parts on your ship! Can you start the engine and test the shield?”':
   b.choice&&!b.added?'“Pip sent your Engine Core! Tap your ship to add it.”':
   b.added&&a.choice?'“Your Engine Core is in place! Tap your ship to add your shield too.”':
   b.added&&shieldCourse.count()===3?'“Your Engine Core is in place! Coach Rae has your shield in Shield Bay.”':
   b.added?'“Your Engine Core is in place! You can test it here on the pad.”':
   engineCourse.count()===3?'“You earned your Engine Core! Go see Pip in Engine Bay.”':
   a.added?'“I saw your shield light up! It’ll stop rocks like the one that hit Shuttle 3.”':
   a.choice?'“Let’s see that new shield! Tap your ship to add it.”':
   shieldCourse.count()===3?'“You earned your Shield Generator! See Coach Rae in Shield Bay.”':
   S.done.calib&&S.done.grid?'“You fixed Shuttle 3 and started the backup! Can you stop a whole shower of rocks?”':
   S.done.calib?'“Thanks for fixing Shuttle 3! Do you know how to keep a shield on during a repair?”':
   S.done.grid?'“The backup is running! Can you help Shuttle 3? A rock hit its shield.”':
   S.done.battle?'“You stopped those rocks! Can you fix the damage on Shuttle 3?”':'';
 // When Jo greets the cadet about the card, keep the ship news on a
 // separate turn. Even with every topic found, each page has five choices.
 if(choices.length)choices.push(['More questions',()=>say(card&&progress?progress:'“What would you like to know?”',[ship,knock,lesson,['Back',meetJo],leave])]);
 else choices.push(ship,knock,lesson);
 const greeting=card?.line||progress||(s.knocked?'“Come back safe, Cadet.”':'“Every pilot remembers their first ship.”');
 say('Jo taps her screen twice. '+greeting,[...choices,leave]);
}
function inspectPad(){
 const full=ShuttleRepair.complete(repair);
 const action=full?'Check shield':repair.phase==='find'?'Repair shield':'Continue repair';
 const message=full?'Shuttle 3 is safe. All five sections of its shield are full.':
   '“A rock hit another ship, Shuttle 3. Can you use this pad to fix its shield? One day you may need to fix yours.”';
 say(message,[[action,repairShuttle,true],['Practise sharing',inspectSharing],leave]);
}
function inspectSharing(){
 const action=mat.done?'Look back':mat.seen?'Keep practising':'Try it';
 say(S.done.calib?'You’ve already helped Shuttle 3. You can practise sharing tokens on the mat for fun.':
   'You can practise sharing tokens on the mat. Repairing Shuttle 3 counts as one Shield task.',[
   [action,openMat,true],
   ['See a practice question',()=>say('Your shield has five sections. If you share '+mat.total+' tokens equally, how many tokens go on each section?',[
     ['Back',inspectSharing],leave])],
   [S.done.calib?'Check Shuttle 3':'Help Shuttle 3',inspectPad],leave]);
}
function inspectShip(){
 const choices=[[S.done.calib?'Check Shuttle 3':'Help Shuttle 3',inspectPad],['Look under the wing',wingDoor]];
 if(s.knowsKnock)choices.push(['Knock twice',()=>{
   s.knocked=true;save();signalJo();
   say('Tap, tap. Jo smiles and taps twice, too.');
 }]);
 const a=shieldCourse.state(),b=engineCourse.state();
 if(b.choice){
   const name=PVER['Engine Core'][b.choice.i][0];
   const parts=[b.added?['Test my engine',()=>dockEngine(false)]:['Add Engine Core',()=>dockEngine(true),true]];
   if(a.choice)parts.push(a.added?['Test my shield',()=>dockShield(false)]:['Add Shield Generator',()=>dockShield(true),true]);
   const status=!b.added?'Pip saved the '+name+' for '+b.ship+'. Add it here?':
     a.choice&&!a.added?'You have your shield. Add it to '+b.ship+'?':
     (S.ship||'Your ship')+' · '+b.count+' of 5 parts added. Want to try a test on the pad?';
   if(parts.length+choices.length>4){
     return say(status,[...parts,['Shuttle 3 and more',()=>say('What else would you like to try?',[...choices,leave])],leave]);
   }
   return say(status,[...parts,...choices,leave]);
 }
 if(a.choice){
   choices.unshift(a.added?['Test my shield',()=>dockShield(false),true]:['Add to my ship',()=>dockShield(true),true]);
   return say(a.added?shieldReport()+' '+a.count+' of 5 parts added.':
      'You brought the '+PVER.Shield[a.choice.i][0]+' back to '+a.ship+'. Ready to add it?', [...choices,leave]);
 }
 say((S.ship||'Your ship')+' needs five parts to fly. '+(S.done.calib?shieldReport():'Shuttle 3 is calling for help. This pad can reach it.'),[...choices,leave]);
}

// Only a deliberate action at the hull can install the saved choice.
// A field test is optional and can be replayed without earning anything.
function dockShield(add){
 if(s.room!=='dock')return idle();
 if(add&&!shieldCourse.add())return inspectShip();
 const a=shieldCourse.state();
 if(!a.added)return inspectShip();
 const i=a.choice.i,name=PVER.Shield[i][0];
 drawStatus();
 const status=add?'You added the '+name+' to '+a.ship+'!':'The '+name+' protects '+a.ship+'.';
 lines=[...lines.slice(-3),{text:status}];drawLog();
 say(status,[[add?'Test my shield':'Test again',()=>dockShield(false),true],leave]);
 const scene=document.createElement('div');
 scene.className='kis-test '+(add?'new':'bounce');
 scene.style.setProperty('--tint',PTIER[i][1]);
 scene.innerHTML=`
  <div class="kis-test-stage" aria-hidden="true">
   <div class="kis-test-field"></div>
   <svg viewBox="0 0 100 68" class="kis-test-hull">
     <image href="${roomArt.dockShip}" width="100" height="48.34"/>
     <g transform="scale(1 .68)">${shipDecals()}</g>
   </svg>
   ${add?'':'<div class="kis-test-rock"></div>'}
  </div>
  <strong>${a.count} of 5 parts added</strong>
  <span>${add?'A shield keeps rocks away from your ship.':'The rock bounced off. Your ship is safe!'}</span>`;
 panel().prepend(scene);
}

// The core is a power source. The hull stays safely on the test stand.
function dockEngine(add){
 if(s.room!=='dock')return idle();
 if(add&&!engineCourse.add())return inspectShip();
 const a=engineCourse.state();
 if(!a.added)return inspectShip();
 const i=a.choice.i,name=PVER['Engine Core'][i][0];
 drawStatus();
 const status=add?'You added the '+name+' to '+a.ship+'!':'The engine starts! '+(S.ship||'Your ship')+' stays on the pad.';
 lines=[...lines.slice(-3),{text:status}];drawLog();
 say(status,[[add?'Test my engine':'Test again',()=>dockEngine(false),true],leave]);
 const scene=document.createElement('div');
 scene.className='kis-test '+(add?'core-in':'core-running');
 scene.style.setProperty('--tint',PTIER[i][1]);
 scene.innerHTML=`
   <div class="kis-test-stage" aria-hidden="true">
     <svg viewBox="0 0 100 68" class="kis-test-hull">
       <image href="${roomArt.dockShip}" width="100" height="48.34"/>
       <g transform="scale(1 .68)">${shipDecals()}</g>
     </svg>
     <div class="core-meter">${exhibitIcon('Engine Core',i)}
       <span>${add?'Ready':'Running'}</span>
       <div aria-hidden="true"><i></i><i></i><i></i></div>
     </div>
   </div>
   <strong>${a.count} of 5 parts added</strong>
   <span>${add?'The core gives your engine the power to start.':'Water flows through the pipes. Your engine stays cool!'}</span>`;
 panel().prepend(scene);
}

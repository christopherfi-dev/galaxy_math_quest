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
// Offer the rescue only in person. Keep work from earlier guests, including
// a saved transfer or pilot call, without asking the cadet to start again.
function rescueStarted(){
 return !!(s.joRescue||S.done.calib||repair.phase!=='find');
}
function rescueClue(){
 return rescueStarted()?'Tap the glowing monitor behind Jo at the Arrival Dock to help the Firefly.':
   'Tap Jo by the back door at the Arrival Dock. A pilot has called for help!';
}
function talkToJo(){
 if(S.done.calib)return meetJo();
 if(rescueStarted())return pointToMonitor();
 say('Jo says, “A rock hit the shield on a little spaceship called the Firefly. It’s still out in space. The pilot needs our help!”',[
   ['How can I help?',offerRescue,true],['Other questions',meetJo],leave]);
}
function offerRescue(){
 say('“You can fix the shield from here using my computer. It’s part of your pilot training. One day you may need to fix your own shield.”',[
   ['Help the Firefly',()=>{
      s.joRescue=true;save();drawStatus();
      pointToMonitor();
   },true],['Maybe later',idle]]);
}
function pointToMonitor(){
 say('Jo says, “See the monitor behind me? Tap the glowing screen with the little spaceship to talk to the pilot.”',[
   ['Got it',idle,true],['Other questions',meetJo]]);
}
function meetJo(showCheck=true){
 const ship=['What was your first ship?',()=>say('“The Flying Pan! We made it out of two chairs.”',[
   ['Did it fly?',()=>say('“We pretended it could fly. My helmet was a pot!”',[['Back',meetJo],leave])],
   ['Who flew with you?',()=>say('“Pip and Nia. They got the two real helmets!”',[['Back',meetJo],leave])],
   ['Back',meetJo],leave])];
 const lesson=['How can I fly my ship?',()=>say('“You need five parts to fly. Finish three tasks to earn each part.”',[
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
 const w=weaponsCourse.state();
 const nav=navigationCourse.state();
 const power=powerCourse.state();
 const progress=power.choice&&!power.added?'“Lamp Bot sent your Power Module! Tap your ship to fit it.”':nav.choice&&!nav.added?'“Sal sent your Navigator! Tap your ship to fit it.”':w.choice&&!w.added?'“Nia sent your Weapons! Tap your ship to fit both cannons.”':
   b.added&&a.added?'“Your engine and shield are in place! Can you start the engine and test the shield?”':
   b.choice&&!b.added?'“Pip sent your Engine Core! Tap your ship to add it.”':
   b.added&&a.choice?'“Your Engine Core is in place! Tap your ship to add your shield too.”':
   b.added&&shieldCourse.count()===3?'“Your Engine Core is in place! Coach Rae has your shield in Shield Bay.”':
   b.added?'“Your Engine Core is in place! You can test it here on the pad.”':
   engineCourse.count()===3?'“You earned your Engine Core! Go see Pip in Engine Bay.”':
   a.added?'“I saw your shield light up! It’ll stop rocks like the one that hit the Firefly.”':
   a.choice?'“Let’s see that new shield! Tap your ship to add it.”':
   shieldCourse.count()===3?'“You earned your Shield Generator! See Coach Rae in Shield Bay.”':
   S.done.calib&&S.done.grid?'“You fixed the Firefly and started the backup! Can you stop a whole shower of rocks?”':
   S.done.calib?'“Thanks for fixing the Firefly! Do you know how to keep a shield on during a repair?”':
   S.done.grid?'“The backup is running! Can you help the Firefly? A rock hit its shield.”':
   S.done.battle?'“You stopped those rocks! Can you fix the damage on the Firefly?”':'';
 // When Jo greets the cadet about the card, keep the ship news on a
 // separate turn. Even with every topic found, each page has five choices.
 if(choices.length)choices.push(['More questions',()=>say(card&&progress?progress:'“What would you like to know?”',[ship,knock,lesson,['Back',meetJo],leave])]);
 else choices.push(ship,knock,lesson);
 if(showCheck&&S.done.calib){
   if(choices.length===4)choices.splice(0,4,['Other questions',()=>meetJo(false)]);
   choices.unshift(['Check the Firefly',()=>say('Jo says, “Tap the monitor behind me. The green tick means the Firefly is safe.”',[['Got it',idle]])]);
 }
 const greeting=card?.line||progress||(s.knocked?'“Come back safe, Cadet.”':'“Every pilot remembers their first ship.”');
 say('Jo taps her screen twice. '+greeting,[...choices,leave]);
}
function inspectPad(){
 if(!rescueStarted())return say('The monitor is off. Talk to Jo beside it to find out who called for help.',[leave]);
 const full=ShuttleRepair.complete(repair);
 const action=full?'Check shield':repair.phase==='find'?'Repair shield':'Continue repair';
 const message=full?'The Firefly is safe. All five sections of its shield are full.':
   'The Firefly’s pilot calls on the radio. “We’re flying through a field of rocks. Can you fix our shield before the next rock hits?”';
 say(message,[[action,repairShuttle,true],['Practise sharing',inspectSharing],leave]);
}
function inspectSharing(){
 const action=mat.done?'Look back':mat.seen?'Keep practising':'Try it';
 say('You can practise sharing tokens on the mat for fun. This is separate from your Shield tasks.',[
   [action,openMat,true],
   ['See a practice question',()=>say('Your shield has five sections. If you share '+mat.total+' tokens equally, how many tokens go on each section?',[
     ['Back',inspectSharing],leave])],
   leave]);
}
function shipIdentity(){
 return S.ship?'This is your ship, '+S.ship+'. ':'This is your ship. You can name it in My Ship. ';
}
function inspectShip(){
 const identity=shipIdentity();
 const choices=[['Look under the wing',wingDoor],['Practise sharing',inspectSharing]];
 if(s.knowsKnock)choices.push(['Knock twice',()=>{
   s.knocked=true;save();signalJo();
   say('Tap, tap. Jo smiles and taps twice, too.');
 }]);
 const a=shieldCourse.state(),b=engineCourse.state();
 const w=weaponsCourse.state();
 const nav=navigationCourse.state();
 const power=powerCourse.state();
 if(power.choice){
   const other=[];
   if(nav.choice)other.push(nav.added?['Check my route',()=>dockNavigator(false)]:['Add Navigator',()=>dockNavigator(true)]);
   if(w.choice)other.push(w.added?['Test my Weapons',()=>dockWeapons(false)]:['Add Weapons',()=>dockWeapons(true)]);
   if(b.choice)other.push(b.added?['Test my engine',()=>dockEngine(false)]:['Add Engine Core',()=>dockEngine(true)]);
   if(a.choice)other.push(a.added?['Test my shield',()=>dockShield(false)]:['Add Shield Generator',()=>dockShield(true)]);
   const controls=[power.added?['Test my power',()=>dockPower(false)]:['Add Power Module',()=>dockPower(true),true]];
   if(other.length)controls.push(['Other ship parts',()=>say('Which part would you like to see?',[...other,leave])]);
   controls.push(['More options',()=>say('What else would you like to try?',[...choices,leave])],leave);
   return say(identity+(power.added?powerReport():'Lamp Bot sent the '+PVER.Power[power.choice.i][0]+'. Add it to your ship?'),controls);
 }
 if(nav.choice){
   const other=[];
   if(w.choice)other.push(w.added?['Test my Weapons',()=>dockWeapons(false)]:['Add Weapons',()=>dockWeapons(true)]);
   if(b.choice)other.push(b.added?['Test my engine',()=>dockEngine(false)]:['Add Engine Core',()=>dockEngine(true)]);
   if(a.choice)other.push(a.added?['Test my shield',()=>dockShield(false)]:['Add Shield Generator',()=>dockShield(true)]);
   const controls=[nav.added?['Check my route',()=>dockNavigator(false)]:['Add Navigator',()=>dockNavigator(true),true]];
   if(other.length)controls.push(['Other ship parts',()=>say('Which part would you like to see?',[...other,leave])]);
   controls.push(['More options',()=>say('What else would you like to try?',[...choices,leave])],leave);
   const status=nav.added?nav.count+' of 5 parts added. Your Navigator can show the way to Voltara.':
     'Sal sent the '+PVER.Navigation[nav.choice.i][0]+'. Add it to your ship?';
   return say(identity+status,controls);
 }
 if(w.choice){
   const parts=[w.added?['Test my Weapons',()=>dockWeapons(false)]:['Add Weapons',()=>dockWeapons(true),true]];
   if(b.choice)parts.push(b.added?['Test my engine',()=>dockEngine(false)]:['Add Engine Core',()=>dockEngine(true),true]);
   if(a.choice)parts.push(a.added?['Test my shield',()=>dockShield(false)]:['Add Shield Generator',()=>dockShield(true),true]);
   const status=w.added?w.count+' of 5 parts added. What would you like to try?':
     'Nia sent the '+PVER.Weapons[w.choice.i][0]+'. Fit both cannons to '+w.ship+'?';
   return say(identity+status,[...parts,['More options',()=>say('What else would you like to try?',[...choices,leave])],leave]);
 }
 if(b.choice){
   const name=PVER['Engine Core'][b.choice.i][0];
   const parts=[b.added?['Test my engine',()=>dockEngine(false)]:['Add Engine Core',()=>dockEngine(true),true]];
   if(a.choice)parts.push(a.added?['Test my shield',()=>dockShield(false)]:['Add Shield Generator',()=>dockShield(true),true]);
   const status=!b.added?'Pip saved the '+name+' for '+b.ship+'. Add it here?':
     a.choice&&!a.added?'You have your shield. Add it to '+b.ship+'?':
     b.count+' of 5 parts added. Want to try a test on the pad?';
   if(parts.length+choices.length>4){
     return say(identity+status,[...parts,['More options',()=>say('What else would you like to try?',[...choices,leave])],leave]);
   }
   return say(identity+status,[...parts,...choices,leave]);
 }
 if(a.choice){
   choices.unshift(a.added?['Test my shield',()=>dockShield(false),true]:['Add to my ship',()=>dockShield(true),true]);
   return say(identity+(a.added?shieldReport()+' '+a.count+' of 5 parts added.':
      'You brought the '+PVER.Shield[a.choice.i][0]+' back to '+a.ship+'. Ready to add it?'), [...choices,leave]);
 }
 say(identity+(S.done.calib?shieldReport():'It needs five parts to fly. Talk to Jo by the back door for your Shield training.'),[...choices,leave]);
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

// Both barrels face the practice lights. The shots stay on the dock simulator.
function dockWeapons(add){
 if(s.room!=='dock')return idle();
 if(add&&!weaponsCourse.add())return inspectShip();
 const a=weaponsCourse.state();
 if(!a.added)return inspectShip();
 const [name,,ap]=PVER.Weapons[a.choice.i];
 drawStatus();
 const status=add?'You added the '+name+' to '+a.ship+'!':'Both practice lights are on! Your ship stayed straight.';
 lines=[...lines.slice(-3),{text:status}];drawLog();
 say(status,[[add?'Test my Weapons':'Test again',()=>dockWeapons(false),true],leave]);
 const scene=document.createElement('div');
 scene.className='kis-test';
 scene.innerHTML=`
   <div class="kis-test-stage" aria-hidden="true">
     <svg viewBox="0 0 160 80">
       <g transform="translate(7 15)">
         <image href="${roomArt.dockShip}" width="100" height="48.34"/>
         <g transform="scale(1 .68)">${shipDecals()}</g>
       </g>
       ${[34,53].map(y=>`<g transform="translate(0 ${y})">
         <path d="M98 0H140" stroke="#417693" stroke-dasharray="2 3"/>
         <circle cx="140" r="7" fill="#102443" stroke="#70a3bc"/>
         ${add?'':'<path class="dock-pulse" d="M98 0H140" stroke="#bbffff" stroke-width="2"/><circle class="dock-hit" cx="140" r="5" fill="#ffdf77"/>'}
       </g>`).join('')}
     </svg>
   </div>
   <strong>${a.count} of 5 parts added</strong>
   <span>${add?'Fire both cannons together so your ship stays straight.':'In card battles, your Weapons give you '+ap+' attack points.'}</span>`;
 panel().prepend(scene);
}

// The route is a preview at the dock. No fuel or flight progress is spent.
function dockNavigator(add){
 if(s.room!=='dock')return idle();
 if(add&&!navigationCourse.add())return inspectShip();
 const a=navigationCourse.state();
 if(!a.added)return inspectShip();
 drawStatus();
 const name=PVER.Navigation[a.choice.i][0];
 const line=add?'You added the '+name+' to '+a.ship+'!':'Your route to Voltara';
 lines=[...lines.slice(-3),{text:line}];drawLog();
 say(line,[...(add?[['Check my route',()=>dockNavigator(false),true]]:[]),leave]);
 const scene=document.createElement('div');
 scene.className='kis-test';
 const route=fuelPlan.winner!==null?fuelReport():'Sal saved your route to Voltara.';
 scene.innerHTML=`
   <div class="kis-test-stage" aria-hidden="true">
     <svg viewBox="0 0 160 80">
       <g transform="translate(4 21) scale(.77)">
         <image href="${roomArt.dockShip}" width="100" height="48.34"/>
         <g transform="scale(1 .68)">${shipDecals()}</g>
       </g>
       <path d="M74 37L89 17L111 53L140 29" fill="none" stroke="#74fce0" stroke-width="1.6" stroke-dasharray="3 2"/>
       <circle cx="89" cy="17" r="6" fill="#f9c577"/>
       <rect x="106" y="48" width="10" height="10" rx="2" fill="#98f6db"/>
       <circle cx="140" cy="29" r="13" fill="#3b9acf" stroke="#a8fff3"/>
       <path d="M128 25l8 -7 6 5 -8 3 4 7 -6 3ZM145 30l7 -3 -2 8 -6 5 -2 -6Z" fill="#9ee86f"/>
       <text x="138" y="53" text-anchor="middle" fill="#fff" font-size="9">Voltara</text>
     </svg>
   </div>
   <strong>${a.count} of 5 parts added</strong>
   <span>${add?'Your Navigator guides you past the moon and fuel pump to Voltara.':route+' The spare parts and power cells are aboard.'}</span>`;
 panel().prepend(scene);
}

function dockPower(add){
 if(s.room!=='dock')return idle();
 if(add&&!powerCourse.add())return inspectShip();
 const a=powerCourse.state();
 if(!a.added)return inspectShip();
 drawStatus();
 const line=add?'You added the '+PVER.Power[a.choice.i][0]+' to '+a.ship+'!':'Lights on! Your radio is sending a signal.';
 lines=[...lines.slice(-3),{text:line}];drawLog();
 say(line,[...(add?[['Test my power',()=>dockPower(false),true]]:[]),leave]);
 const scene=document.createElement('div');
 scene.className='kis-test';
 scene.innerHTML=`
   <div class="kis-test-stage" aria-hidden="true"><svg viewBox="0 0 160 80">
    <g transform="translate(11 10) scale(1.22)">
     <image href="${roomArt.dockShip}" width="100" height="48.34"/>
     <g transform="scale(1 .68)">${shipDecals()}</g>
    </g>
    ${add?'':'<path d="M126 38L158 23V53Z" fill="#fff79a" opacity=".55"/><path d="M98 21Q104 14 112 21M93 17Q104 5 117 17M88 13Q104 -3 122 13" fill="none" stroke="#7ffae8" stroke-width="2.2"/>'}
   </svg></div>
   <strong>${a.count} of 5 parts added</strong>
   <span>${add?'The Power Module runs your lights and radio.':'Now you can see in the dark and call Earth.'}</span>`;
 panel().prepend(scene);
}

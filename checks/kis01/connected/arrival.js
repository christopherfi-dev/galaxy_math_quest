// The earlier walking study always drew 3 × 3. Preserve that puzzle for
// returning cadets. The illustrated story also defaults to the original array.
if(!s.stackRows){
 s.stackRows=old?3:2+Math.floor(Math.random()*3);
 s.stackAcross=old?3:3+Math.floor(Math.random()*2);
 save();
}
function inspectBoxes(){
 say('Boxes on the shelf.',[
   ['Describe the rows',()=>say(s.stackRows+' rows. '+s.stackAcross+' boxes in each row.',[
     ['Look again',inspectBoxes],leave])],leave]);
 picture(art('stack',s));
}
function meetJo(){
 const ship=['Your first ship?',()=>say('“The Flying Pan! We made it out of two chairs.”',[
   ['Did it fly?',()=>say('“We pretended it could fly. My helmet was a pot!”',[['Back',meetJo],leave])],
   ['Who flew with you?',()=>say('“Pip and Nia. They got the two real helmets!”',[['Back',meetJo],leave])],
   ['Back',meetJo],leave])];
 const lesson=['How do I fly mine?',()=>say('“Your ship needs five parts. You choose what to try first.”',[
   ['What do the lights do?',()=>say(ShuttleRepair.complete(repair)?'“Five green lights! You fixed all five sections of that shield.”':'“One light for each section of Shuttle 3’s shield. Look at the pad under your ship.”',[['Back',meetJo],leave])],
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
   choices.push(['Earth answered!',()=>say(radioCrew.reply==='taps'?
     '“They tapped twice too? That’s how we say ‘Come back safe.’”':
     '“Good. Now you know how to call home when you reach Voltara.”',
     [['Back',meetJo],leave])]);
 }
 if(choices.length)choices.push(['More questions',()=>say('“What would you like to know?”',[ship,knock,lesson,['Back',meetJo],leave])]);
 else choices.push(ship,knock,lesson);
 signalJo();
 const greeting=card?card.line:s.knocked?'“Ready when you are.”':'“Every pilot remembers their first ship.”';
 say('Jo taps her screen twice. '+greeting,[...choices,leave]);
}
function inspectPad(){
 const full=ShuttleRepair.complete(repair);
 const action=full?'Check shield':repair.phase==='find'?'Repair shield':'Continue repair';
 const message=full?'Shuttle 3 has a full shield. All five lights are green.':
   'The pad connects to Shuttle 3. Jo says, “Help fix its shield. One day you may need to fix yours.”';
 say(message,[[action,repairShuttle,true],['Practise sharing',inspectSharing],leave]);
}
function inspectSharing(){
 const action=mat.done?'Look back':mat.seen?'Keep practising':'Try it';
 say('Each light stands for one part of your shield.',[
   [action,openMat,true],
   ['Show an example',()=>say('You have 35 tokens. Share them equally across the five parts. How many tokens go on each part?',[
     ['Back',inspectSharing],leave])],leave]);
}
function inspectShip(){
 const choices=[['Look at the pad',inspectPad],['Look under the wing',wingDoor]];
 if(s.knowsKnock)choices.push(['Knock twice',()=>{
   s.knocked=true;save();signalJo();
   say('Tap, tap. Jo smiles and taps twice, too.');
 }]);
 const ship=S.ship?'The '+S.ship:'Your ship';
 if(S.pv?.Shield){
   return say(ship+' has a new shield. '+shieldReport(),[...choices,leave]);
 }
 say(ship+' is on the pad. '+(ShuttleRepair.complete(repair)?'Five green lights shine under it.':'A message from Shuttle 3 flashes on the pad.'),[...choices,leave]);
}

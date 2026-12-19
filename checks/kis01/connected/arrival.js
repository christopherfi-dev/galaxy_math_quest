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
 // A later card exchange takes priority. Jo learns about the photo only
 // when the child brings it up, even if they left the copy in the store.
 if(s.gift||world.at('jo'))return touch('jo');
 const ship=['Your first ship?',()=>say('“The Flying Pan! We made it out of two chairs.”',[
   ['Did it fly?',()=>say('“We pretended it could fly. My helmet was a pot!”',[['Back',meetJo],leave])],
   ['Who flew with you?',()=>say('“Pip and Nia. Bea took our picture.”',[['Back',meetJo],leave])],
   ['Back',meetJo],leave])];
 const lesson=['How do I fly mine?',()=>say('“Your ship needs five parts. You choose what to try first.”',[
   ['What do the lights do?',()=>say('“They show where your shield goes. Look under your ship.”',[['Back',meetJo],leave])],
   ['Back',meetJo],leave])];
 const knock=['Why two taps?',()=>{
   s.knowsKnock=true;save();
   say('“My pilot did that for me. It means ‘Come back safe.’”',[['Back',meetJo],leave]);
 }];
 const more=['More questions',()=>say('“What would you like to know?”',[knock,lesson,['Back',meetJo],leave])];
 const choices=s.seenPhoto?[['The old photo',joPhoto],ship,more]:[ship,knock,lesson];
 say(s.knocked?'Jo taps twice, too. “Ready when you are.”':'Jo taps your ship twice. “Every pilot remembers their first ship.”',[...choices,leave]);
}
function inspectShip(){
 const choices=[['Look at the mat',()=>touch('calib')]];
 if(s.knowsKnock)choices.push(['Knock twice',()=>{
   s.knocked=true;save();
   say('Tap, tap. Jo smiles and taps twice, too.');
 }]);
 say('Your ship is on the pad. Five lights shine along the edge.',[...choices,leave]);
}

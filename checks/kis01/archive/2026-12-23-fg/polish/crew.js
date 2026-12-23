// Speak as the person standing here. Keep the objective strip separate.
function joShieldAnswer(){
 const a=shieldCourse.state();
 if(a.added)return '“Your '+PVER.Shield[a.choice.i][0]+' is in place. If a rock comes your way, it’ll hit your shield first.”';
 if(a.choice)return '“Your shield is ready. Tap your ship here on the pad and we’ll fit it together.”';
 if(shieldCourse.count()===3)return '“You’ve earned it! Coach Rae has four shields to show you. Go through the door on the left.”';
 if(!S.done.calib){
   const rescue=rescueStarted()?'Use the glowing monitor beside me to help the pilot.':'I can show you how to fix it from here.';
   return '“The Firefly needs a shield too. A rock just damaged it. '+rescue+' That repair counts towards your own shield.”';
 }
 if(!S.done.battle&&!S.done.grid)return '“You saved the Firefly! Now you need to stop a shower of rocks and keep a shield running during repairs. Coach Rae is through the left door.”';
 return '“You’ve got one job left. '+(!S.done.battle?'Stop the rocks before they hit the ship.':'Help the mechanic keep the shield on during repairs.')+' Take the left door to Shield Bay.”';
}
function raeRequest(){
 const left=!S.done.battle, right=!S.done.grid;
 if(left&&right)return '“A little ship is in a shower of rocks! A mechanic needs help fixing a shield, too. Which crew will you help first?”';
 if(left)return '“The backup is running. Now look at those rocks! Can you protect the little ship before the next wave hits?”';
 if(right)return '“You stopped the rocks! Now the mechanic needs to turn off part of a shield. Can you keep the rest of it working?”';
 return rescueStarted()?'“Both ships here are safe. The Firefly still needs you! You can finish that repair on Jo’s monitor in the Arrival Dock.”':
    '“You helped both crews here! A pilot just called Jo. Go through the door on the right and ask her about the Firefly.”';
}
function helpRae(){
 const replies=[];
 if(!S.done.battle)replies.push(['The little ship',()=>tSay('“See the rocks on the left screen? Tap that screen to see how close they are. The pilot is counting on you!”')]);
 if(!S.done.grid)replies.push(['The mechanic',()=>tSay('“See those blue lights on the right? Each one powers part of the shield. Tap that screen to talk to the mechanic.”')]);
 if(replies.length)replies.push(['Leave',()=>{}]);
 tSay(raeRequest(),replies);
}
function showSam(item){
 selected=null;
 clearPick();
 const answers={
   cap:'Sam tries on the woolly hat. It slips right over Sam’s eyes. “Who turned out the lights?” Sam hands it back with a grin.',
   button:'Sam checks each shirt button. “All mine are here. Have you checked yours?”',
   spoon:'“That spoon would be great for eating soup around corners!” Sam laughs.',
   bird:'“A paper bird! I wonder how far it could fly without gravity.”',
   ball:'Sam eyes the ball. “Last time I bounced one in here, it landed in a pilot’s lunch.”',
   pencil:'“I wore out my last pencil drawing spaceships,” says Sam. “Mostly the eraser.”'
 };
 tSay(answers[item]||'Sam shakes his head. “You hang on to that.”');
}

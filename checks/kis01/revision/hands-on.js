// Opt-in classroom activities use the class client's existing instructions and
// teacher confirmation. Send accepted work to the same course as screen work.
function classroomWork(spot){
 const id=({rescue_monitor:'calib',starmap:'starmap',target:'target',alloc:'alloc'})[spot];
 if(!id || (!REALON.on && !S.kisClasswork?.[id]))return false;
 if(id==='calib'&&!rescueStarted())return false;
 if(S.done[id]){
   tSay('You already passed '+TASKS.find(t=>t[0]===id)[2]+'. Your card is in My cards.');
   return true;
 }
 const course=({calib:shieldCourse,starmap:engineCourse,target:weaponsCourse,alloc:powerCourse})[id];
 const showInstructions=()=>startSlip(id,()=>{
   if(!kisTab.current()||widget?.id!==id||S.done[id])return;
   closeToy();
   (S.kisClasswork??={})[id]=true;
   course.credit({[id]:true});
   refresh();
   drawStatus();
   announceAward();
 });
 if(id==='calib')tSay(fireflyCall,[['OK',showInstructions]]);
 else showInstructions();
 return true;
}

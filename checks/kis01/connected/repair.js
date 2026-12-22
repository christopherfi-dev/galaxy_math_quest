// A remote job on a visiting shuttle. Neither the cadet's hull nor the
// optional sharing mat is replaced or reset by completing this call.
const repair=s.shuttleRepair=s.shuttleRepair?ShuttleRepair.restore(s.shuttleRepair):ShuttleRepair.newGuest();
let stopRepair;
function repairShuttle(){
 say('Shield repair');
 const desk=document.createElement('section');
 panel().append(desk);
 stopRepair=mountRepair(desk,repair,{
   leave:closeLook,
   check:event=>shieldCourse.check('calib',event),
   write(_state,changed){
     save();
     if(!changed||!ShuttleRepair.complete(repair))return;
     creditShield();
     drawFurniture('dock',host.engine.roomEls.ks_dock);
     lines=[...lines.slice(-3),{text:repair.phase==='tested'?
       'The Firefly passed the shield test.':'The Firefly has a full shield.'}];
     drawLog();
   }
 });
}

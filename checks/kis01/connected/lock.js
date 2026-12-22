let stopRange;
function inspectCannon(){
 const grid=s.cannon||(s.cannon=makeLock());
 save();
 say('Practice cannons');
 const stand=document.createElement('section');
 panel().append(stand);
 stopRange=mountRange(stand,grid,{
   leave:closeLook,
   check:event=>weaponsCourse.check('drones',event),
   progress:()=>({count:weaponsCourse.count(),next:weaponsReport(),
     pending:S.cards.some(c=>c.task==='drones'&&c.unseen)}),
   write(_grid,changed){
     save();
     if(!changed)return;
     if(grid.open&&grid.tested){creditWeapons();drawStatus()}
     drawFurniture('launch',host.engine.roomEls.ks_launch);
     lines=[...lines.slice(-3),{text:grid.tested?'Weapons Coding passed! '+weaponsReport():'The practice cannons are unlocked.'}];
     drawLog();
   }
 });
}

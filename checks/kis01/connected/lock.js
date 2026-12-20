let stopRange;
function inspectCannon(){
 const grid=s.cannon||(s.cannon=makeLock());
 save();
 say('Practice cannons');
 const stand=document.createElement('section');
 panel().append(stand);
 stopRange=mountRange(stand,grid,{
   leave:closeLook,
   write(_grid,changed){
     save();
     if(!changed)return;
     drawFurniture('launch',host.engine.roomEls.ks_launch);
     lines=[...lines.slice(-3),{text:grid.tested?'Both practice cannons hit their targets.':'The practice cannons are unlocked.'}];
     drawLog();
   }
 });
}

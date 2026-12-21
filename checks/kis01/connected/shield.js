// Local equipment practice. Neither device requires the other or a companion.
// The four arrays stay in the same order as the flight-school study.
const drills=s.shieldPractice??={
 battle:{step:0,digits:''},grid:{step:0,digits:'',moves:[]}
};
const formations=AsteroidField.waves;
drills.battle=AsteroidField.restore(drills.battle);
let stopField;
function openField(){
 say('Asteroid Field');
 const desk=document.createElement('section');
 desk.id='shieldDesk';panel().append(desk);
 stopField=mountAsteroids(desk,drills.battle,{
   leave:closeLook,
   check:event=>shieldCourse.check('battle',event),
   write(m,changed){
     save();
     if(changed)drawFurniture('shield',host.engine.roomEls.ks_shield);
     if(changed&&m.step===formations.length){
       creditShield();
       lines=[...lines.slice(-3),{text:'The ship made it through all four waves.'}];
       drawLog();
     }
   }
 });
}
drills.grid=BackupGrid.restore(drills.grid);
let stopGrid;
function openBackup(){
 say('Energy Grid');
 const desk=document.createElement('section');
 panel().append(desk);
 stopGrid=mountGrid(desk,drills.grid,{
   leave:closeLook,
   check:event=>shieldCourse.check('grid',event),
   write(m,changed){
     save();
     if(!changed)return;
     drawFurniture('shield',host.engine.roomEls.ks_shield);
     if(m.step===3){
       creditShield();
       lines=[...lines.slice(-3),{text:m.job===1?'Cargo ship ready. All 24 cells are working.':'Backup on. All 12 shield cells are working.'}];
       drawLog();
     }
   }
 });
}
function shieldFace(id){
 const j=drills[id],frame=rect(0,0,100,100,'#0d253b',6,blue,4);
 if(id==='battle'){
   const {rows,width}=AsteroidField.field(j);
   const r=Math.min(7.5,35/width,32/rows);
   return frame+many(rows,y=>many(width,x=>{
     const u=6+88*(x+.5)/width,v=6+88*(y+.5)/rows;
     return circle(u,v,r,j.step===formations.length?ice:'#db8952',paper,1)+circle(u-r*.27,v-r*.33,r*.24,paper,'none');
   }));
 }
 return frame+many(4,i=>{
   const y=6+i*23;
   if(i===3&&j.step===3)return path('M36 83L46 91L63 73','none','#8cffcf',5);
   if(i===3&&j.step)return path('M12 82H37L42 76L49 91L56 79L62 84H88','none',red,3);
   const base=BackupGrid.spec(j).base,n=BackupGrid.count(j,i);
   const pitch=j.job===1?Math.min(10,80/n):13;
   return rect(7,y,86,18,'#335572',3,blue,1)+many(n,k=>rect(11+k*pitch,y+3,pitch-2,12,k<base?ice:sun,2,ink,1));
 });
}
function inspectShield(id){
 const j=drills[id],rocks=id==='battle';
 const done=j.step===(rocks?formations.length:3);
 if(!rocks&&done&&!j.job){
   return say('The first shield held. A cargo ship needs help too.',[
     ['Next ship',()=>{BackupGrid.next(j);save();openBackup()},true],
     ['Look back',openBackup],leave]);
 }
 if(!rocks&&j.job===1){
   return say(done?'“All 24 cells are working. We can take off!”':'The cargo ship is waiting for your backup plan.',[
     [done?'Look back':'Keep practising',openBackup,true],leave]);
 }
 const text=rocks?'Rocks are heading for a little ship on the screen.':'A mechanic calls from the test ship. “I need to fix section D. Can you keep the shield on?”';
 say(done?(rocks?'The ship made it through all four waves.':'“The backup worked! I can fix D now.”'):text,[
   [done?'Look back':j.step||j.digits?'Keep practising':'Try it',rocks?openField:openBackup,true],leave]);
}

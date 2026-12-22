// Local equipment practice. Neither device requires the other or a companion.
// Deal once per guest. Saved drills without a variant keep the original numbers.
const drills=s.shieldPractice??={
 battle:AsteroidField.draw(),grid:BackupGrid.draw()
};
const formations=AsteroidField.sequence(drills.battle);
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
       lines=[...lines.slice(-3),{text:(m.job===1?'Cargo ship ready.':'Backup on.')+' All '+BackupGrid.spec(m).total+' cells are working.'}];
       drawLog();
     }
   }
 });
}
function shieldFace(id){
 const j=drills[id],frame=rect(0,0,100,100,'#0d253b',6,blue,4);
 if(id==='battle'){
   // Keep the finished screen recognisable as Asteroid Field at phone size.
   if(j.step===formations.length){
     return frame+'<g transform="translate(38 40) scale(2.1)">'+asteroidRock()+'</g>'+
       '<g transform="translate(78 25)">'+asteroidRock()+'</g>'+
       '<g transform="translate(21 83) scale(.75)">'+asteroidRock()+'</g>'+
       path('M48 73L62 87L92 51','none',ice,9);
   }
   const {rows,width}=AsteroidField.field(j);
   const r=Math.min(7.5,35/width,32/rows);
   return frame+many(rows,y=>many(width,x=>{
     const u=6+88*(x+.5)/width,v=6+88*(y+.5)/rows;
     return circle(u,v,r,'#db8952',paper,1)+circle(u-r*.27,v-r*.33,r*.24,paper,'none');
   }));
 }
 return frame+many(4,i=>{
   const y=6+i*23;
   if(i===3&&j.step===3)return path('M36 83L46 91L63 73','none','#8cffcf',5);
   if(i===3&&j.step)return path('M12 82H37L42 76L49 91L56 79L62 84H88','none',red,3);
   const base=BackupGrid.spec(j).base,n=BackupGrid.count(j,i);
   const pitch=Math.min(j.job===1?10:13,80/n);
   return rect(7,y,86,18,'#335572',3,blue,1)+many(n,k=>rect(11+k*pitch,y+3,pitch-2,12,k<base?ice:sun,2,ink,1));
 });
}
function inspectShield(id){
 const j=drills[id],rocks=id==='battle';
 const done=j.step===(rocks?formations.length:3);
 if(!rocks&&done&&!j.job){
   return say('You finished the Energy Grid task! Want more practice? A cargo ship needs help too.',[
     ['Cargo ship practice',()=>{BackupGrid.next(j);save();openBackup()},true],
     ['See my first plan',openBackup],leave]);
 }
 if(!rocks&&j.job===1){
   return say(done?'“All '+BackupGrid.spec(j).total+' cells are working. We can take off!”':
     j.step===2?'The cargo crew has your plan. Ready to set the dial?':
     j.step===0?'The cargo crew needs a count of all the shield cells.':'The cargo ship is waiting for your backup plan.',[
     [done?'Look back':'Keep practising',openBackup,true],leave]);
 }
 const text=rocks?
   done?'The ship made it through all four waves.':
   j.review?'Your shield stopped wave '+j.step+'! Ready to see what’s coming next?':
   j.step||j.digits?'You’re on wave '+(j.step+1)+'. Can you keep the little ship safe?':
   'Rocks are heading for a little ship on the screen.':
   j.step===2?'“Your plan is ready. Can you set the dial to start the backup?”':
   j.step===1?'“D is off. Can you share its cells across the three rows that still work?”':
   j.digits?'“You started counting our shield cells. Shall we check how many we have?”':
   'A mechanic calls from the test ship. “I need to fix section D. Can you keep the shield on?”';
 say(text,[
   [done?'Look back':j.step||j.digits?'Keep practising':'Try it',rocks?openField:openBackup,true],leave]);
}

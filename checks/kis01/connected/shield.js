// Local equipment practice. Neither device requires the other or a companion.
// The four arrays and rock drawing come from the flight-school study.
const drills=s.shieldPractice??={
 battle:{step:0,digits:''},grid:{step:0,digits:'',moves:[]}
};
const waveFor=j=>formations[Math.min(j.step,formations.length-1)];
drills.grid=BackupGrid.restore(drills.grid);
let stopGrid;
function openBackup(){
 say('Energy Grid');
 const desk=document.createElement('section');
 panel().append(desk);
 stopGrid=mountGrid(desk,drills.grid,{
   leave:closeLook,
   write(m,changed){
     save();
     if(!changed)return;
     drawFurniture('shield',host.engine.roomEls.ks_shield);
     if(m.step===3){
       lines=[...lines.slice(-3),{text:m.job===1?'Cargo ship ready. All 24 cells are working.':'Backup on. All 12 shield cells are working.'}];
       drawLog();
     }
   }
 });
}
function shieldFace(id){
 const j=drills[id],frame=rect(0,0,100,100,'#0d253b',6,blue,4);
 if(id==='battle'){
   const {rows,width}=waveFor(j);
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
   [done?'Look back':j.step||j.digits?'Keep practising':'Try it',rocks?()=>shieldDesk(id):openBackup,true],leave]);
}
function shieldDesk(id,advanced=false){
 const j=drills[id],f=waveFor(j),done=j.step===formations.length;
 const question='Each rock needs one shield cell. How many cells will stop this wave?';
 say(done?'You stopped all four waves. The ship is safe.':question);
 const board=document.createElement('section');
 board.id='shieldDesk';
 $('actions').append(board);
 const stage=document.createElement('div');
 board.append(stage);
 const el=(parent,tag,text,cls)=>{
   const n=document.createElement(tag);n.className=cls||'';n.textContent=text;parent.append(n);return n;
 };
 const keyButton=(parent,label,fn,cls)=>{
   const b=el(parent,'button',label,cls);b.type='button';b.onclick=fn;return b;
 };
 el(stage,'div','Practice · Wave '+Math.min(j.step+1,formations.length)+' of '+formations.length,'pilotBar');
 if(j.step&&!done){
   const last=formations[j.step-1];
   el(stage,'div','Your shield stopped '+last.rows*last.width+' rocks.','safeWave');
 }
 const view=el(stage,'div','',advanced?'sky charge':'sky');
 view.innerHTML=stars(f,done);
 if(done){
   view.querySelectorAll('g[transform]').forEach(rock=>rock.remove());
   const history=el(stage,'div','','waveList');
   for(const q of formations)el(history,'span',q.rows+' × '+q.width+' = '+q.rows*q.width);
 }
 if(done)return;
 const pad=el(board,'div','','numberPad');
 const prompt='Cells';
 el(pad,'label',prompt).htmlFor='shieldAnswer';
 const answer=el(pad,'output',j.digits||'–');answer.id='shieldAnswer';
 const feedback=el(board,'div','','checkMessage');feedback.setAttribute('role','status');
 function tell(msg){feedback.textContent=msg}
 function type(d){
   j.digits=d==='⌫'?j.digits.slice(0,-1):(j.digits+d).replace(/^0(?=\d)/,'').slice(0,3);
   answer.textContent=j.digits||'–';save();tell('');
 }
 function hint(){
   tell('How many rocks are in one row? How many rows can you see?');
 }
 function test(){
   if(!j.digits)return tell('Tap a number first.');
   const n=Number(j.digits),{rows,width}=f;
   if(n!==rows*width){
     if(n===width)return tell('That covers one row. Count all the rows.');
     if(n===rows)return tell('That counts the rows. How many in each one?');
     if(n===rows+width)return tell('You added the two numbers. Try counting equal groups.');
     return hint();
   }
   j.step++;j.digits='';save();refresh();shieldDesk(id,true);
 }
 for(const digit of '123456789⌫0'){
   const b=keyButton(pad,digit,()=>type(digit));
   if(digit==='⌫')b.setAttribute('aria-label','Erase one digit');
 }
 keyButton(pad,'Help',hint);
 keyButton(pad,'Charge',test,'gold');
 board.tabIndex=-1;
 board.setAttribute('aria-label',question);
 requestAnimationFrame(()=>{if(board.isConnected&&modal.open)board.focus({preventScroll:true})});
 board.onkeydown=e=>{
   if(e.altKey||e.metaKey||e.ctrlKey)return;
   if(e.key==='Enter'&&e.target===board){e.preventDefault();e.stopPropagation();test();return}
   if(/^\d$/.test(e.key)||e.key==='Backspace'){
     e.preventDefault();e.stopPropagation();type(e.key==='Backspace'?'⌫':e.key);
   }
 };
}

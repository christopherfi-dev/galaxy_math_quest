// Local equipment practice. Neither device requires the other or a companion.
// The four arrays and rock drawing come from the flight-school study.
const drills=s.shieldPractice??={
 battle:{step:0,digits:''},grid:{step:0,digits:'',moves:[]}
};
const waveFor=j=>formations[Math.min(j.step,formations.length-1)];
const countIn=(j,i)=>3+j.moves.filter(k=>k===i).length;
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
   if(i===3&&j.step)return path('M12 82H37L42 76L49 91L56 79L62 84H88','none',red,3);
   return rect(7,y,86,18,'#335572',3,blue,1)+many(countIn(j,i),k=>rect(12+k*13,y+3,10,12,k<3?ice:sun,2,ink,1));
 });
}
function inspectShield(id){
 const j=drills[id],rocks=id==='battle';
 const done=j.step===(rocks?formations.length:3);
 const text=rocks?'Rocks are heading for a little ship on the screen.':'A model shield lights up. Each section holds power cells.';
 say(done?(rocks?'The ship made it through all four waves.':'The shield is holding.'):text,[
   [done?'Look back':j.step||j.digits?'Keep practising':'Try it',()=>shieldDesk(id),true],leave]);
}
function shieldDesk(id,advanced=false){
 const j=drills[id],rocks=id==='battle',f=waveFor(j);
 const done=j.step===(rocks?formations.length:3);
 const question=rocks?'Each rock needs one shield cell. How many cells will stop this wave?':[
   'How many power cells are there in all?',
   'One section broke. Tap the others to share the loose cells equally. How many in each now?',
   'Look at section A. How many more cells does it hold now?'
 ][j.step];
 say(done?(rocks?'You stopped all four waves. The ship is safe.':'All 12 cells still work. Each section has one more cell.'):question);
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
 el(stage,'div',rocks?'Practice · Wave '+Math.min(j.step+1,formations.length)+' of '+formations.length:'Practice · Shield Bay','pilotBar');
 if(rocks){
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
 }else{
   const cells=(row,n)=>{
     for(let i=0;i<n;i++)el(row,'i','',i<3?'cell':'cell extra');
   };
   if(j.step===1){
     const tray=el(stage,'div','','looseCells');
     const undo=el(tray,'button','Undo');
     const lines=[];
     const update=()=>{
       tray.querySelectorAll('i,span').forEach(n=>n.remove());
       el(tray,'span',(3-j.moves.length)+' loose');
       for(let k=j.moves.length;k<3;k++)el(tray,'i','','cell extra');
       undo.disabled=!j.moves.length;
       lines.forEach((line,i)=>{
         line.textContent='ABC'[i];
         cells(line,countIn(j,i));
         line.setAttribute('aria-label','Section '+'ABC'[i]+', '+countIn(j,i)+' cells');
       });
     };
     for(let i=0;i<3;i++)lines.push(keyButton(stage,'',()=>{
       if(j.moves.length===3)return tell('No loose cells left. Tap Undo to move one.');
       j.moves.push(i);save();update();tell('');
     },'bank'));
     undo.onclick=()=>{j.moves.pop();save();update();tell('')};
     update();
     el(stage,'div','D   ·   Broken','crack');
   }else if(j.step===0){
     for(const name of 'ABCD')cells(el(stage,'div',name,'bank'),3);
   }else{
     for(const [label,n] of [['Before',3],['Now',4]]){
       const line=el(stage,'div','','bank');
       el(line,'span',label,'rowName');
       cells(line,n);
     }
   }
 }
 if(done)return;
 const pad=el(board,'div','','numberPad');
 const prompt=rocks?'Cells': ['In all','In each','How many more?'][j.step];
 el(pad,'label',prompt).htmlFor='shieldAnswer';
 const answer=el(pad,'output',j.digits||'–');answer.id='shieldAnswer';
 const feedback=el(board,'div','','checkMessage');feedback.setAttribute('role','status');
 function tell(msg){feedback.textContent=msg}
 function type(d){
   j.digits=d==='⌫'?j.digits.slice(0,-1):(j.digits+d).replace(/^0(?=\d)/,'').slice(0,3);
   answer.textContent=j.digits||'–';save();tell('');
 }
 function hint(){
   tell(rocks?'How many rocks are in one row? How many rows can you see?':[
     'Each light is one cell. Count all four sections.',
     'The blue cells stay in place. Give each section the same number of gold cells.',
     'Match each blue cell to the one above it. What is left?'
   ][j.step]);
 }
 function test(){
   const n=Number(j.digits);
   if(!rocks&&j.step===1){
     if(j.moves.length<3)return tell('Some cells are still loose. Tap a section to move a cell.');
     if(new Set(j.moves).size!==3)return tell('One section has more. Tap Undo and share again.');
   }
   if(!j.digits)return tell('Tap a number first.');
   if(rocks||!j.step){
     const {rows,width}=rocks?f:formations[0],group=rocks?'row':'section';
     if(n!==rows*width){
       if(n===width)return tell('That covers one '+group+'. Count all the '+group+'s.');
       if(n===rows)return tell('That counts the '+group+'s. How many in each one?');
       if(n===rows+width)return tell('You added the two numbers. Try counting equal groups.');
       return hint();
     }
   }else if(j.step===1&&n!==4){
     return tell(n===1?'You counted the new cell. Count the blue cells too.':'Count all the cells in one working section.');
   }else if(j.step===2&&n!==1){
     return tell(n===4?'That is how many it holds now. How many did it gain?':'Compare the two rows. What changed?');
   }
   j.step++;j.digits='';save();refresh();shieldDesk(id,true);
 }
 for(const digit of '123456789⌫0'){
   const b=keyButton(pad,digit,()=>type(digit));
   if(digit==='⌫')b.setAttribute('aria-label','Erase one digit');
 }
 keyButton(pad,'Help',hint);
 keyButton(pad,rocks?'Charge':'Test',test,'gold');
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

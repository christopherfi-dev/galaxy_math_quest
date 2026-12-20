// The practice file and the walking station share this instrument.
function mountHeat(parent,d,persist){
 const H=GMQHeat,doc=window.document;
 const inks=['#7bc5ff','#ffcc6c','#71e3bc','#ff9fc5'];
 const board=doc.createElement('section');
 board.className='heatDesk';parent.append(board);
 let hint=false;
 function el(where,tag,cls,txt=''){
   const a=doc.createElement(tag);a.className=cls;a.textContent=txt;where.append(a);return a;
 }
 function press(where,cls,txt,task,n){
   const a=el(where,'button',cls,txt);
   a.type='button';a.dataset.action=task+(n??'');
   a.onclick=()=>handle(task,n);return a;
 }
 function handle(task,n){
   const before=d.stage;
   if(task==='help')hint=!hint;
   const msg=H.act(d,task,n);
   if(d.stage!==before)hint=false;
   render(msg);
   persist(before!==d.stage);
   if(before===d.stage)board.querySelector('[data-action="'+task+(n??'')+'"]')?.focus({preventScroll:true});
   else board.querySelector('.heatQuestion').focus({preventScroll:true});
 }
 const slots=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 function pipes(where,done){
   const rack=el(where,'div','hotRack');
   el(rack,'div','rackTitle',done?'Water flowing':'Hot spots');
   H.names.forEach((name,i)=>{
     const line=d.stage==='first'?press(rack,'copper','','first',i):el(rack,'div','copper');
     if(d.stage==='first'){
       line.dataset.action='pipe'+i;
       line.setAttribute('aria-label','Choose '+name+' pipe');
     }
     line.style.setProperty('--pipe',inks[i]);
     el(line,'strong','',name);
     const rail=el(line,'span','rail');
     if(!done)for(const j of H.positions(d,i)){
       const dot=el(rail,'i','spot');
       dot.setAttribute('role','img');dot.setAttribute('aria-label','Hot spot');
       dot.style.gridColumn=String(j+1);dot.style.gridRow='1';
     }
     else el(rail,'span','flow','›  ›  ›');
   });
 }
 function graph(where,step,first,second,done){
   const plot=el(where,'div','heatPlot');
   plot.setAttribute('role','group');plot.setAttribute('aria-label','Drops of water per pipe');
   el(plot,'div','axisTitle','Water needed in drops');
   const chart=el(plot,'div','heatChart');
   slots(9,k=>{
     const mark=el(chart,'span','tick',String(k*step));
     mark.style.bottom=12.5*k+'%';
   });
   H.names.forEach((name,i)=>{
     const reading=!['bars','first'].includes(d.stage);
     const compare=i===first||i===second;
     const col=el(chart,'div','heatCol'+(reading&&!compare?' muted':''));
     col.style.setProperty('--pipe',inks[i]);
     col.setAttribute('role','group');
     col.setAttribute('aria-label',name+', '+d.bars[i]*step+' drops');
     for(let k=8;k>=1;k--){
       const cls='level'+(k<=d.bars[i]?' filled':'')+(k===d.bars[i]?' top':'');
       if(d.stage==='bars'){
         const cell=press(col,cls,'','bar',8*i+k-1);
         cell.setAttribute('aria-label',name+' '+k+(k===1?' drop':' drops'));
         cell.setAttribute('aria-pressed',String(k===d.bars[i]));
       }else el(col,'div',cls);
     }
     if(d.stage==='first'){
       const button=press(col,'pipeName',name,'first',i);
       // A tap on the bar or in its empty track selects the same pipe.
       col.onclick=e=>{if(!button.contains(e.target))button.click()};
     }
     else el(col,'strong','pipeName',name);
     if(reading&&(hint||done)&&i===first){
       const outline=el(col,'div','gapOutline');
       outline.style.bottom=d.spots[second]*12.5+'%';
       outline.style.height=(d.spots[first]-d.spots[second])*12.5+'%';
     }
   });
   if((done||hint)&&['gap','double','cool','tested'].includes(d.stage)){
     const dash=el(chart,'div','guideLine');
     dash.style.bottom=d.spots[second]*12.5+'%';
   }
 }
 function render(msg){
   board.replaceChildren();
   const first=H.most(d),second=d.other,step=H.scale(d);
   const a=H.names[first],b=H.names[second],stage=d.stage;
   const asking=stage==='gap'||stage==='double',done=stage==='cool'||stage==='tested';
   board.dataset.stage=stage;
   const head=el(board,'div','heatHeading');
   const title=el(head,'div','');
   el(title,'span','stationLabel',step===2?'PIP’S EXTRA TEST':'ENGINE BAY');
   el(title,'strong','',step===2?'Hotter pipes':'Heat scan');
   const key=el(head,'div','heatKey');
   el(key,'i','spot');
   el(key,'span','','1 hot spot = '+step+(step===1?' drop':' drops'));
   const question=el(board,'h2','heatQuestion',stage==='bars'?'Count the hot spots. Tap the graph to build each bar.':
     stage==='first'?'Which pipe needs the most water? Tap it first.':
     asking?'How many more drops for '+a+' than for '+b+'?':
     step===1?'All four pipes are cool!':'Extra test complete. The pipes are cool!');
   question.tabIndex=-1;
   const work=el(board,'div','heatWork');
   const side=el(work,'div','pipeSide');
   pipes(side,done);
   graph(work,step,first,second,done);
   if(asking){
     const meter=el(side,'div','heatMeter');
     el(meter,'strong','','Extra drops');
     el(meter,'output','',d.draft||'–');
     press(meter,'','Erase','erase');
     const pad=el(side,'div','heatPad');
     for(const n of [1,2,3,4,5,6,7,8,9,0])press(pad,'',String(n),'digit',n);
   }else if(done){
     const answer=el(side,'div','heatResult');
     el(answer,'strong','',d.spots[first]*step+' − '+d.spots[second]*step+' = '+H.gap(d));
     el(answer,'span','',a+' needed '+H.gap(d)+(H.gap(d)===1?' more drop':' more drops')+' than '+b+'.');
   }
   const foot=el(board,'div','heatFoot');
   if(!done)press(foot,'',hint?'Hide help':'Help','help');
   const help=stage==='bars'?'Tap above Pump to set its bar. Tap the top again to go down one.':
     stage==='first'?'The tallest bar needs the most water.':
     step===2?'Count up in twos from the dotted line.':'Count up from the dotted line to the top of the tallest bar.';
   const text=stage==='bars'?'Go up one step for each hot spot.':
     stage==='first'?'Tap a bar or the name below it.':
     stage==='gap'?a+' goes first. Set the extra water.':
     stage==='double'?'Same scan. Each step is now 2 drops.':
     stage==='cool'?'Try the same scan with 2 drops per hot spot?':'You tried both settings.';
   const info=el(foot,'div','heatNote'+(msg?' warning':''),msg||(hint?help:text));
   info.setAttribute('role','status');
   if(stage==='bars')press(foot,'primary','Check bars','check');
   if(asking)press(foot,'primary',step===2?'Test pump':'Send water','send');
   if(stage==='cool')press(foot,'primary','Try 2 drops','extra');
 }
 board.addEventListener('keydown',e=>{
   if(!['gap','double'].includes(d.stage)||e.altKey||e.ctrlKey||e.metaKey)return;
   if(/^[0-9]$/.test(e.key)){e.preventDefault();handle('digit',+e.key)}
   if(e.key==='Backspace'){e.preventDefault();handle('erase')}
 });
 render();
}

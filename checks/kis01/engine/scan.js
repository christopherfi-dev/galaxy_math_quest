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
   else {
     const dialog=board.closest('dialog');
     if(dialog)dialog.scrollTop=0;
     board.querySelector('.heatQuestion').focus({preventScroll:true});
   }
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
     else el(rail,'span','flow','›  ›  ›').setAttribute('aria-hidden','true');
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
     const drops=d.bars[i]*step;
     col.setAttribute('aria-label',name+', '+drops+(drops===1?' drop':' drops'));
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
   const from='the '+a.toLowerCase(),other='the '+b.toLowerCase();
   const verb=first===3?'do':'does';
   const asking=stage==='gap'||stage==='double',done=stage==='cool'||stage==='tested';
   board.dataset.stage=stage;
   const head=el(board,'div','heatHeading');
   const title=el(head,'div','');
   el(title,'span','stationLabel',step===2?'PIP’S EXTRA TEST':'ENGINE BAY');
   el(title,'strong','',step===2?'Extra test':'Heat scan');
   const key=el(head,'div','heatKey');
   el(key,'i','spot');
   el(key,'span','','1 hot spot = '+step+(step===1?' drop':' drops'));
   const question=el(board,'h2','heatQuestion',stage==='bars'?'Count the hot spots on each pipe. Tap above its name to set the bar.':
     stage==='first'?'Which pipe needs the most water? Tap it first.':
     asking?'How many more drops of water '+verb+' '+from+' need than '+other+'?':
     step===1?'All four pipes are cool!':'You finished Pip’s extra test!');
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
     for(const i of [first,second]){
       const row=el(answer,'div','heatReading');
       el(row,'b','',H.names[i]).style.color=inks[i];
       el(row,'span','',d.spots[i]+' hot spots');
       el(row,'span','','→ '+d.spots[i]*step+' drops');
     }
     el(answer,'strong','',d.spots[first]*step+' − '+d.spots[second]*step+' = '+H.gap(d));
     el(answer,'span','','It took '+H.gap(d)+(H.gap(d)===1?' more drop':' more drops')+
       ' of water to cool '+from+' than to cool '+other+'.');
   }
   const foot=el(board,'div','heatFoot');
   if(!done)press(foot,'',hint?'Hide help':'Help','help');
   const help=stage==='bars'?'Tap inside a step to fill it. Tap the top step again to go down one.':
     stage==='first'?'The tallest bar shows which pipe needs the most water.':
     'Count up from the top of the '+b+' bar to the top of the '+a+' bar in '+(step===2?'twos.':'ones.');
   const text=stage==='bars'?'Tap just below the line you want.':
     stage==='first'?'Tap a bar or the name below it.':
     stage==='gap'?'Compare the two bright bars. Count the drops between their tops.':
     stage==='double'?'The hot spots are the same. This time each spot needs 2 drops.':
     stage==='cool'?'Task complete! Try 2 drops per hot spot?':'At 2 drops per spot, the difference doubled from '+H.gap(d)/2+' '+(H.gap(d)===2?'drop':'drops')+' to '+H.gap(d)+' drops.';
   const info=el(foot,'div','heatNote'+(msg?' warning':''),msg||(hint?help:text));
   info.setAttribute('role','status');
   if(stage==='bars')press(foot,'primary','Check bars','check');
   if(asking)press(foot,'primary',step===2?'Test pump':'Send water','send');
   if(stage==='cool')press(foot,'','Optional test','extra');
 }
 board.addEventListener('keydown',e=>{
   if(!['gap','double'].includes(d.stage)||e.altKey||e.ctrlKey||e.metaKey)return;
   if(/^[0-9]$/.test(e.key)){e.preventDefault();handle('digit',+e.key)}
   if(e.key==='Backspace'){e.preventDefault();handle('erase')}
 });
 render();
}

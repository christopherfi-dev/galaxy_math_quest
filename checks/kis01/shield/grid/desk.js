function mountGrid(root,m,{write,leave,replay,check}){
 const G=BackupGrid;
 const $=q=>root.querySelector(q);
 const audio=window.speechSynthesis;
 const stop=()=>audio?.cancel();
 let help=false;
 root.className='sr eg';
 root.tabIndex=-1;
 root.innerHTML=`<header><h2>Energy Grid</h2>
 <button type="button" class="sr-voice" aria-label="Read to me" title="Read to me"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path d="M3 9H7L12 5V19L7 15H3Z" fill="currentColor"/><path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/></svg></button>
 <button type="button" class="sr-help">Help</button></header>
 <div class="sr-display"><div class="eg-model"></div><div class="eg-rack"></div></div>
 <div class="sr-info"><p></p><h3></h3></div>
 <div class="sr-work"></div><p class="sr-feedback" role="status"></p>
 <div class="sr-actions"><button type="button" class="sr-exit">Back to Shield Bay</button><button type="button" class="sr-main"></button></div>`;
 const rack=$('.eg-rack'),work=$('.sr-work'),prompt=$('h3'),intro=$('.sr-info p'),
   notice=$('.sr-feedback'),voice=$('.sr-voice'),hint=$('.sr-help'),back=$('.sr-exit'),send=$('.sr-main');
 back.hidden=!leave;
 back.onclick=()=>{stop();leave?.()};
 voice.hidden=!audio||!window.SpeechSynthesisUtterance;
 voice.onclick=()=>{
   stop();
   const labels=Array.from(rack.children,b=>b.getAttribute('aria-label')).join('. ');
   const choosing=m.step===1&&m.method==='choose';
   const entry=m.step===2?'The dial is set to '+m.digits+'.':
     'You entered '+m.digits+(+m.digits===1?' cell':' cells')+(m.step===1?' in each working row.':' in all.');
   const words=[intro.textContent,labels+'.',prompt.textContent,
     !help&&choosing?'Move cells or enter a number.':'',
     !help&&m.digits&&(m.step!==1||m.method==='number')?entry:'',
     notice.textContent].filter(Boolean).join(' ');
   const say=new SpeechSynthesisUtterance(words);
   say.lang='en';say.rate=.88;audio.speak(say);
 };
 hint.onclick=()=>{stop();help=true;if(!m.job)check?.('help');render()};
 function button(where,label,fn,cls=''){
   const b=window.document.createElement('button');
   b.type='button';b.className=cls;b.textContent=label;b.onclick=fn;where.append(b);return b;
 }
 function choose(kind){
   stop();G.method(m,kind);write(m);render();
 }
 function updateEntry(){
   const other=m.step===1&&(m.method==='tap'?m.digits:m.method==='number'&&m.moves.length);
   notice.textContent=m.notice||(other?'Your other plan is saved. Tap Check plan to try this one.':'');
   const out=$('output');
   if(out)out.textContent=m.digits||'?';
   if(m.step===2&&!help){
     for(const b of work.querySelectorAll('button[data-value]'))b.setAttribute('aria-pressed',b.dataset.value===m.digits);
     const needle=$('.eg-needle');
     needle.style.opacity=m.digits?'1':'0';
     needle.setAttribute('transform','rotate('+(-80+40*Number(m.digits))+' 150 136)');
   }
 }
 function type(k){stop();G.key(m,k);write(m);updateEntry()}
 function submit(){
   stop();
   if(help){help=false;render();return}
   if(m.step===3){
     if(G.next(m)){write(m,true);render()}
     else if(replay)replay();
     else leave?.();
     return;
   }
   const old=m.step;
   const answered=old===1&&m.method==='tap'?!G.loose(m):!!m.digits;
   G.submit(m);
   if(!m.job&&answered)check?.(m.step===old?'wrong':'correct');
   write(m,m.step!==old);
   if(m.step!==old)render();
   else updateEntry();
 }
 send.onclick=submit;
 function drawRows(){
   const {base,gain,each}=G.spec(m);
   // Keep all three rows at the same scale, even with an uneven draft.
   const columns=Math.max(each,...[0,1,2].map(i=>G.count(m,i)));
   rack.style.setProperty('--eg-columns',columns);
   rack.classList.toggle('eg-wide',base>=6);
   rack.replaceChildren();
   function line(name,blue,gold,style='',action=null){
     const row=window.document.createElement(action?'button':'div');
     const n=blue+gold;
     row.className='eg-row '+style;
     const label=name==='D off'?'D is off. '+gold+(gold===1?' gold cell':' gold cells')+' left to move':
       name+', '+n+' cells'+(gold&&(m.step!==2||help)?', including '+gold+' gold':'')+(action?'. Add a cell':'');
     row.setAttribute('aria-label',label);
     const cells=Array.from({length:n},(_,i)=>'<i class="eg-cell'+(i>=blue?' eg-new':'')+'"></i>').join('');
     row.innerHTML='<strong>'+name+'</strong><span class="eg-cells">'+cells+'</span>'+
       (action?'<span class="eg-add">+</span>':name==='D off'&&!n?'<span class="eg-none">Empty</span>':'');
     if(action){row.type='button';row.onclick=action}
     else row.setAttribute('role','img');
     rack.append(row);
   }
   if(m.step===2){
     line('Before',base,0,'eg-before');
     // The second pilot can compare the rows unaided. Help restores the
     // original colour clue without changing the selected dial setting.
     if(m.job===1&&!help)line('Backup',each,0,'eg-plan');
     else line('Backup',base,gain,'eg-plan');
     return;
   }
   const moving=m.step===1&&m.method==='tap'&&!help;
   const tap=moving&&G.loose(m)>0;
   if(moving)prompt.textContent=!tap?'D is empty. Check your plan.':
     m.job===1?'Give each row the same amount.':'Tap a row to move a cell from D.';
   for(let i=0;i<3;i++){
     line('ABC'[i],base,G.count(m,i)-base,'',tap?()=>{
       stop();G.move(m,i);write(m);drawRows();
       $('.eg-undo').disabled=!m.moves.length;
       updateEntry();(G.loose(m)?rack.children[i]:send).focus({preventScroll:true});
     }:null);
   }
   if(!m.step)line('D',base,0,'eg-service');
   else if(m.step===1)line('D off',0,G.loose(m),'eg-loose');
   else line('D off',0,0,'eg-off');
 }
 function numberPad(){
   work.innerHTML='<div class="sr-equation"><span>'+(m.step?'Each row':'In all')+'</span><output>?</output></div><div class="sr-grid"></div>';
   $('output').setAttribute('aria-label',m.step?'Cells in each working row':'Cells in all');
   if(m.step)button($('.sr-equation'),'Move cells',()=>choose('tap'));
   for(const k of ['1','2','3','4','5','6','7','8','9','clear','0','back']){
     const b=button($('.sr-grid'),k==='back'?'⌫':k==='clear'?'Clear':k,()=>type(k));
     b.dataset.unit=k;
     if(k==='back')b.setAttribute('aria-label','Erase one digit');
   }
 }
 function dial(){
   work.innerHTML=`<div class="eg-dial" role="group" aria-label="Extra cells per section">
    <svg viewBox="0 0 300 150" aria-hidden="true">
     <path d="M38 117A114 114 0 0 1 262 117" stroke="#07172c" fill="none" stroke-width="18"/>
     <path d="M38 117A114 114 0 0 1 262 117" stroke="#68c7d8" fill="none" stroke-dasharray="3 7" stroke-width="10"/>
     <path d="M67 136A83 83 0 0 1 233 136Z" fill="#0a1a32" stroke="#527998" stroke-width="2"/>
     <path class="eg-needle" d="M142 136L150 55L158 136Z" fill="#ffcb69"/>
     <circle cx="150" cy="136" r="12" fill="#5f8da4" stroke="#a0dae4" stroke-width="3"/>
    </svg></div>`;
   const face=$('.eg-dial');
   for(let n=0;n<=4;n++){
     const angle=(n-2)*40*Math.PI/180;
     const b=button(face,String(n),()=>type(String(n)));
     b.dataset.value=String(n);
     b.style.left=(50+39*Math.sin(angle))+'%';
     b.style.top=(91-72*Math.cos(angle))+'%';
   }
 }
 function render(){
   const s=m.step,mode=s===1?m.method:'';
   const cargo=m.job===1;
   const {base,each,gain,total}=G.spec(m);
   root.dataset.stage=s;
   root.dataset.job=m.job;
   $('h2').textContent=cargo?'Cargo ship':'Energy Grid';
   root.dataset.plan=mode;
   root.classList.toggle('sr-hinting',help);
   root.classList.toggle('sr-input',!help&&(s===0||mode==='number'));
   root.classList.toggle('sr-healthy',s===3);
   const text=cargo?[
     ['“We need to fix D before we can take off.”','How many power cells in all?'],
     mode==='tap'?['D is off. Keep all '+total+' cells.','']:
     mode==='number'?['D is off. Share all the cells equally.','How many in each working row?']:
     ['D is off. Its cells still work.','Share the cells equally across A, B and C.'],
     ['Compare row A before and after.','How many extra cells for A? Set the dial.'],
     ['Each row has '+gain+' more cells. All '+total+' are working.','The cargo ship can fly!']
   ]:[
     ['D needs repairs. Can we keep the shield on?','How many power cells in all?'],
     mode==='tap'?['Share the gold cells equally.','']:
     mode==='number'?['Share all '+total+' cells equally across A, B and C.','How many cells in each row?']:
     ['D is off. Its '+base+' cells still work.','Share all '+total+' cells equally across A, B and C.'],
     ['Each row will have '+each+' cells. Look at row A.','How many extra cells for A? Set the dial.'],
     ['Each row has '+gain+' more '+(gain===1?'cell':'cells')+'. All '+total+' are working.','“The shield held! I can fix D now.”']
   ];
   const hints=[
     ['Each blue block is one cell.','Count one row at a time. Include D.'],
     mode==='tap'&&m.moves.length?
       ['Compare rows A, B and C.',G.loose(m)?'Which row needs a cell? You can go back and use Undo.':
         'Do the rows match? Go back to check your plan or use Undo.']:
       ['The blue cells stay in place.','Share D’s cells equally. How many cells will each row have?'],
     ['Look at row A.','Match the blue cells. Which cells are new?']
   ];
   const [why,what]=help?hints[s]:text[s];
   intro.textContent=why;prompt.textContent=what;
   $('.eg-model').innerHTML=gridShip(s,cargo);
   drawRows();work.replaceChildren();
   hint.hidden=help||s===3;
   send.hidden=!help&&(mode==='choose'||(s===3&&cargo&&!replay));
   send.textContent=help?'Back to grid':['Check total','Check plan','Start backup',cargo?'Try again':'Cargo ship practice'][s];
   if(help)notice.textContent='';
   else{
     if(s===0||mode==='number')numberPad();
     else if(mode==='choose'){
       button(work,'Move cells',()=>choose('tap'));
       button(work,'Enter a number',()=>choose('number'));
     }else if(mode==='tap'){
       button(work,'Undo',()=>{stop();G.undo(m);write(m);render()},'eg-undo').disabled=!m.moves.length;
       button(work,'Enter a number',()=>choose('number'));
     }else if(s===2)dial();
     else work.innerHTML='<div class="sr-result"><span>'+base+' + '+gain+' = '+each+
       '</span><span>'+G.active+' × '+each+' = '+total+'</span></div>';
     updateEntry();
   }
   requestAnimationFrame(()=>{if(root.isConnected)root.focus({preventScroll:true})});
 }
 root.onkeydown=e=>{
   if(help||m.step===3||e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==='Enter'&&e.target===root){e.preventDefault();e.stopPropagation();submit();return}
   if(m.step===1&&m.method!=='number')return;
   if(/^\d$/.test(e.key)||e.key==='Backspace'){
     e.preventDefault();e.stopPropagation();type(e.key==='Backspace'?'back':e.key);
   }
 };
 render();return stop;
}

function mountSwap(parent,d,persist){
 const M=GMQSwap,art=swapArt(),doc=window.document;
 function add(p,t,cls,text=''){
   const a=doc.createElement(t);a.className=cls;a.textContent=text;p.append(a);return a;
 }
 const root=add(parent,'section','sx');
 const speech=window.speechSynthesis;
 let speaking=false,manual=false;
 function stop(){if(speaking)speech.cancel();speaking=false}
 function read(){
   stop();
   const u=new SpeechSynthesisUtterance([...root.querySelectorAll('[data-say]')].map(a=>a.dataset.say||a.innerText).join('. '));
   u.rate=.88;u.lang='en';speech.speak(u);speaking=true;
 }
 function line(p,cls,text,voice=''){
   const a=add(p,'div',cls,text);a.dataset.say=voice;return a;
 }
 function act(key){
   if(key==='read')return read();
   stop();
   if(key==='manual'||key==='back')manual=key==='manual';
   else{
     M.act(d,key);
     persist();
   }
   render();
 }
 function btn(p,key,text,cls=''){
   const b=add(p,'button',cls,text);b.type='button';b.dataset.swap=key;
   b.onclick=()=>act(key);
   return b;
 }
 function battery(p,n,mini=false){
   return add(p,'span','sxCell sxV'+n+(mini?' sxMini':''),String(n));
 }
 function paper(){
   const p=add(root,'div','sxPaper');
   line(p,'sxQuestion','With real blocks');
   const c=M.current(d);
   line(p,'','Use real blocks with a partner.');
   line(p,'sxExplain','Build '+[...Array(c.large).fill(c.size),...Array(c.loose).fill(c.unit)].join(' + ')+'.');
   line(p,'','Can you show the same power using only the smaller blocks? Swap jobs and try another number.');
   line(p,'','Show your teacher both ways. You can stop here.');
   btn(p,'back','Back to the robot','sxGold');
 }
 function scene(p,c){
   const bay=add(p,'div','sxBay');
   const bot=add(bay,'div','sxBot');bot.innerHTML=art.robot(d.stage,d.won);
   const talk=add(bay,'div','sxSpeech');
   line(talk,'sxName',c.name);
   const b=c.unit===1?'ones':'tens';
   const ask=c.large===2?'Both 100s are too big. I need tens!':'My '+c.size+' won’t fit. I need '+b+'!';
   line(talk,'sxVoice',d.won?'Thanks! My '+c.part+' works!':ask,c.large===2&&!d.won?'Both hundreds are too big. I need tens!':'');
   const pack=add(p,'div','sxPack');
   line(pack,'sxLabel',c.name+'’s batteries');
   const row=add(pack,'div','sxBatteries');
   row.dataset.say=[...Array(c.large).fill(c.size),...Array(c.loose).fill(c.unit)].join(' plus ');
   const expanded=d.opened&&!d.won;
   for(let j=0;j<c.large;j++){
     if(!expanded){battery(row,c.size);continue}
     // Transform each large pack in its place. For two hundreds use
     // two labelled bundles rather than displaying twenty loose cells.
     const group=add(row,'span','sxGroup');
     if(c.large===1){
       for(let i=0;i<2;i++){
         const five=add(group,'span','sxFive');
         for(let k=0;k<5;k++)battery(five,c.unit,true);
       }
     }else add(group,'span','sxBands');
     add(group,'strong','sxKey','10 '+b);
   }
   if(expanded)add(row,'b','sxPlus','+');
   const small=add(row,'div','sxLoose');
   for(let j=0;j<c.loose;j++)battery(small,c.unit);
   if(!d.won){
     const look=btn(pack,'open',expanded?'Close the pack'+(c.large===2?'s':''):c.large===2?'Open both 100s':'Open the '+c.size,'sxLook');
     look.setAttribute('aria-expanded',String(expanded));
   }
 }
 function solve(p,c){
   const b=c.unit===1?'ones':'tens';
   const head=add(p,'div','sxAsk');
   line(head,'sxQuestion','How many '+b+' in all?','How many '+b+' give the same power?');
   const out=add(head,'output','sxAmount',d.input||'?');
   out.setAttribute('aria-label','Number of batteries');
   if(d.input)out.dataset.say='You chose '+d.input;
   const note=line(p,'sxNote'+(d.checked?' sxMiss':''),M.note(d));
   note.setAttribute('role','status');
   const keys=add(p,'div','sxPad');
   for(const digit of '1234567890')btn(keys,digit,digit);
   const bar=add(p,'div','sxBar');
   btn(bar,'erase','⌫').setAttribute('aria-label','Erase a digit');
   btn(bar,'send','Send power','sxGold').disabled=!d.input||d.checked;
 }
 function win(p,c){
   const title=line(p,'sxQuestion',c.win);
   title.setAttribute('role','status');
   const sum=add(p,'div','sxSummary');
   const word=c.unit===1?'ones':'tens';
   line(sum,'sxProof',c.answer+' '+word+' = '+c.power+' units');
   const parts=[...Array(c.large).fill(c.unit===1?'10 ones':'10 tens'),c.loose+' more'];
   line(sum,'sxExplain',parts.join(' + '));
   if(d.done)line(p,'sxFinish','All three robots are ready!');
   else btn(p,'next','Meet '+M.robots[d.stage+1].name+' →','sxGold');
 }
 function render(){
   const focus=doc.activeElement?.dataset.swap;
   root.replaceChildren();
   root.classList.toggle('sxDone',d.done);
   root.classList.toggle('sxExpanded',d.opened&&!d.won&&!manual);
   const bar=add(root,'div','sxHead');
   add(bar,'strong','',d.done?'✓ 3 of 3 ready':'Robot '+(d.stage+1)+' of 3');
   if(!manual&&!d.won)btn(bar,'manual','Real blocks');
   if(speech)btn(bar,'read','Read to me');
   if(manual)paper();
   else{
     const c=M.current(d),wrap=add(root,'div','sxWrap');
     scene(add(wrap,'div','sxVisual'),c);
     const side=add(wrap,'div','sxSide');
     if(d.won)win(side,c);else solve(side,c);
   }
   if(focus)root.querySelector('[data-swap="'+focus+'"]')?.focus({preventScroll:true});
 }
 root.addEventListener('keydown',e=>{
   if(manual||d.won||e.metaKey||e.ctrlKey||e.altKey)return;
   if(/^[0-9]$/.test(e.key)||e.key==='Backspace'){
     e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   }
 });
 render();return {stop};
}

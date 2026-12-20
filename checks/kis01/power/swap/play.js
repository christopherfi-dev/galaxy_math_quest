function mountSwap(parent,practice,persist,radio){
 const R=GMQRadio;
 let d=practice,justLit='';
 const current=()=>radio.started?R.task(radio):M.current(practice);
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
     justLit='';
     if(radio.started||key==='mission'&&practice.done){
       R.act(radio,key);
       if(key==='send'&&d?.won){
         justLit=R.task(radio).name;
         R.act(radio,'crew');
       }
     }else M.act(practice,key);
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
   const c=current();
   line(p,'','Use real blocks with a partner.');
   line(p,'sxExplain','Build '+[...Array(c.large).fill(c.size),...Array(c.loose).fill(c.unit)].join(' + ')+'.');
   line(p,'','Can you show the same power using only the smaller blocks? Swap jobs and try another number.');
   line(p,'','Show your teacher both ways. You can stop here.');
   btn(p,'back','Back to the robot','sxGold');
 }
 function scene(p,c){
   const bay=add(p,'div','sxBay');
   const bot=add(bay,'div','sxBot');bot.innerHTML=art.robot(radio.started?radio.active+3:d.stage,d.won);
   const talk=add(bay,'div','sxSpeech');
   line(talk,'sxName',c.name);
   const b=c.unit===1?'ones':'tens';
   const ask=c.large===2?'Both 100s are too big. I need tens!':'My '+c.size+' won’t fit. I need '+b+'!';
   if(radio.started)line(talk,'sxVoice',d.won?'I can hear you!':'My radio takes '+b+'.');
   else line(talk,'sxVoice',d.won?'Thanks! My '+c.part+' works!':ask,c.large===2&&!d.won?'Both hundreds are too big. I need tens!':'');
   const pack=add(p,'div','sxPack');
   line(pack,'sxLabel',radio.started?'Power needed':c.name+'’s batteries');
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
   if(expanded&&c.loose)add(row,'b','sxPlus','+');
   const small=c.loose?add(row,'div','sxLoose'):null;
   for(let j=0;j<c.loose;j++)battery(small,c.unit);
   if(!d.won){
     const look=btn(pack,'open',radio.started?(expanded?'Hide groups':'Show groups'):expanded?'Close the pack'+(c.large===2?'s':''):c.large===2?'Open both 100s':'Open the '+c.size,'sxLook');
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
   const note=line(p,'sxNote'+(d.checked?' sxMiss':''),radio.started?R.note(radio):M.note(d));
   note.setAttribute('role','status');
   const keys=add(p,'div','sxPad');
   for(const digit of '1234567890')btn(keys,digit,digit);
   const bar=add(p,'div','sxBar');
   btn(bar,'erase','⌫').setAttribute('aria-label','Erase a digit');
   btn(bar,'send','Send power','sxGold').disabled=!d.input||d.checked;
 }
 function win(p,c){
   const title=line(p,'sxQuestion',radio.started?c.name+' is on!':c.win);
   title.setAttribute('role','status');
   const sum=add(p,'div','sxSummary');
   const word=c.unit===1?'ones':'tens';
   line(sum,'sxProof',c.answer+' '+word+' = '+c.power+' units');
   const parts=Array(c.large).fill(c.unit===1?'10 ones':'10 tens');
   if(c.loose)parts.push(c.loose+' more');
   line(sum,'sxExplain',parts.join(' + '));
   if(radio.started)line(p,'sxFinish','✓ Radio ready');
   else if(d.done){
     line(p,'sxFinish','Practice complete!');
     btn(p,'mission','Start the mission →','sxGold');
   }
   else btn(p,'next','Meet '+M.robots[d.stage+1].name+' →','sxGold');
 }
 function board(){
   const n=R.count(radio),live=R.live(radio);
   const body=add(root,'div','sxRelay');
   const sky=add(body,'div','sxSky');
   sky.innerHTML=art.sky(radio);
   const spots=[[14.5,23],[50,23],[85.5,23],[68.5,73],[34,73]];
   R.crew.forEach(({name},i)=>{
     const ready=radio.bots[i].won;
     const tile=btn(sky,'bot'+i,'','sxNode'+(ready?' on':''));
     tile.style.left=spots[i][0]+'%';tile.style.top=spots[i][1]+'%';
     tile.setAttribute('aria-label',name+(ready?' powered, review':' needs power'));
     // Each svg uses its own gradients even on a screen with five robots.
     add(tile,'span','sxPortrait').innerHTML=art.robot(i+3,ready).replaceAll('sxShell','sxShell'+i).replaceAll('sxScreen','sxScreen'+i).replaceAll('sxGlow','sxGlow'+i);
     add(tile,'span','sxTag',(ready?'✓ ':'')+name);
   });
   const col=add(body,'div','sxRadioSide');
   const title=line(col,'sxQuestion',radio.reply?'Earth answered!':live?'All five radios are on!':'Call Earth');
   title.setAttribute('role','status');
   if(!live){
     line(col,'sxMission','Before you fly to Voltara, test your radio. Five robots carry your voice to Earth.');
     const supply=add(col,'div','sxSupply');
     const meter=add(supply,'span','sxMeter');
     add(meter,'span','').style.width=(100*R.left(radio)/R.total(radio))+'%';
     line(supply,'',R.left(radio)+' units left');
     line(col,'sxPick',(justLit?justLit+' is on! ':'')+(n?'Choose another robot.':'Choose a robot to power.'));
   }else if(!radio.reply){
     line(col,'sxMission','Your voice can reach Earth. What will you send?');
     btn(col,'voice','“Can you hear me?”','sxGold');
     btn(col,'taps','Tap twice');
   }else{
     const taps=radio.reply==='taps';
     line(col,'sxMission',taps?'You tap twice. Two taps come back from Earth.':'You ask, “Can you hear me?”');
     line(col,'sxReply',taps?'“Come back safe, Cadet.”':'“Loud and clear, Cadet! Call us when you reach Voltara.”');
     line(col,'sxPick','✓ Radio test complete');
   }
 }
 function render(){
   const focus=doc.activeElement?.dataset.swap;
   const map=radio.started&&radio.active===-1;
   d=radio.started?radio.bots[radio.active]:practice;
   root.replaceChildren();
   root.classList.toggle('sxDone',!!radio.reply);
   root.classList.toggle('sxExpanded',!!d?.opened&&!d.won&&!manual);
   const bar=add(root,'div','sxHead');
   add(bar,'strong','',radio.started?R.count(radio)+' of 5 on':'Practice '+(d.stage+1)+' of 3');
   if(radio.started&&!map)btn(bar,'crew','All robots');
   if(!manual&&!radio.started&&!d.won)btn(bar,'manual','Real blocks');
   if(speech)btn(bar,'read','Read to me');
   if(map)board();
   else if(manual)paper();
   else{
     const c=current(),wrap=add(root,'div','sxWrap');
     scene(add(wrap,'div','sxVisual'),c);
     const side=add(wrap,'div','sxSide');
     if(d.won)win(side,c);else solve(side,c);
   }
   if(focus)root.querySelector('[data-swap="'+focus+'"]')?.focus({preventScroll:true});
 }
 root.addEventListener('keydown',e=>{
   if(manual||!d||d.won||e.metaKey||e.ctrlKey||e.altKey)return;
   if(/^[0-9]$/.test(e.key)||e.key==='Backspace'){
     e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   }
 });
 render();return {stop};
}

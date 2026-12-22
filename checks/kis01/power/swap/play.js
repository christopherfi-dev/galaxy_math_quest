function mountSwap(parent,practice,persist,radio,finish){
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
   const words=[...root.querySelectorAll('[data-say]')].map(a=>a.dataset.say||a.innerText).filter(Boolean);
   const u=new SpeechSynthesisUtterance(words.map(s=>/[.!?]$/.test(s)?s:s+'.').join(' '));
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
   render(key==='open');
 }
 function btn(p,key,text,cls=''){
   const b=add(p,'button',cls,text);b.type='button';b.dataset.swap=key;
   if(!['read','erase'].includes(key)&&!/^\d$/.test(key))b.dataset.say=text.replace(' →','');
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
   line(p,'','One of you builds the robot’s batteries with blocks. The other swaps the blocks.');
   line(p,'sxExplain','Build '+[...Array(c.large).fill(c.size),...Array(c.loose).fill(c.unit)].join(' + ')+'.');
   line(p,'','Can you make the same power with only '+(c.unit===1?'ones':'tens')+'? Swap jobs and try another number.');
   line(p,'','Show someone both ways. You can stop here or go back to send power to the robot.');
   btn(p,'back','Back to the robot','sxGold');
 }
 function scene(p,c){
   const bay=add(p,'div','sxBay');
   const bot=add(bay,'div','sxBot');bot.innerHTML=art.robot(radio.started?radio.active+3:d.stage,d.won,!!d.split);
   const talk=add(bay,'div','sxSpeech');
   line(talk,'sxName',c.name);
   const b=c.unit===1?'ones':'tens';
   const ask=c.large===2?'Both 100s are too big. I need tens!':'My '+c.size+' won’t fit. I need '+b+'!';
   const split=d.split&&!d.won?d.split:null;
   if(split)line(talk,'sxVoice','My light shows I’m ready. It needs '+split.light+' '+b+'.');
   else if(radio.started)line(talk,'sxVoice',d.won?'I can hear you!':(R.count(radio)>=3?'My light and radio both take ':'My radio takes ')+b+'.');
   else line(talk,'sxVoice',d.won?'Thanks! My '+c.part+' works!':ask,c.large===2&&!d.won?'Both hundreds are too big. I need tens!':'');
   const pack=add(p,'div','sxPack');
   line(pack,'sxLabel',split?c.answer+' '+b+' in all':radio.started?'Power needed':c.name+'’s batteries');
   const row=add(pack,'div','sxBatteries'+(c.large>1?' sxMany':'')+(c.large===3?' sxTriple':''));
   const expanded=(split||d).opened&&!d.won;
   const spoken=[];
   for(let j=0;j<c.large;j++){
     if(!expanded){battery(row,c.size);spoken.push(c.size);continue}
     const group=add(row,'span','sxGroup');
     const light=j===0&&split?split.light:0;
     for(let i=0;i<2;i++){
       const five=add(group,'span','sxFive');
       for(let k=0;k<5;k++){
         const cell=battery(five,c.unit,true);
         if(i*5+k<light)cell.classList.add('sxReserved');
       }
     }
     add(group,'strong',light?'sxKey sxLight':'sxKey',light?light+' of 10 for the light':'10 '+b);
     spoken.push('10 '+b+(light?', including '+light+' for the light':''));
   }
   row.dataset.say=[...spoken,...Array(c.loose).fill(c.unit)].join(' plus ');
   if(expanded&&c.loose)add(row,'b','sxPlus','+');
   const small=c.loose?add(row,'div','sxLoose'):null;
   for(let j=0;j<c.loose;j++)battery(small,c.unit);
   if(!d.won){
     const look=btn(pack,'open',expanded?'Put back together':'Break apart','sxLook');
     look.setAttribute('aria-expanded',String(expanded));
   }
 }
 function solve(p,c){
   const b=c.unit===1?'ones':'tens';
   const head=add(p,'div','sxAsk');
   const field=d.split||d;
   if(d.split)line(head,'sxQuestion','How many '+b+' are left for the radio?');
   else line(head,'sxQuestion','How many '+b+' give the same power?');
   const out=add(head,'output','sxAmount',field.input||'?');
   const share=d.split?' for the radio':' in all';
   out.setAttribute('aria-label',(c.unit===1?'Ones':'Tens')+share);
   if(field.input)out.dataset.say='You chose '+(field.input==='1'?'one battery worth '+c.unit:field.input+' '+b)+share+'.';
   const note=line(p,'sxNote'+(field.checked?' sxMiss':''),radio.started?R.note(radio):M.note(d));
   note.setAttribute('role','status');
   const keys=add(p,'div','sxPad');
   for(const digit of '1234567890')btn(keys,digit,digit);
   const bar=add(p,'div','sxBar');
   btn(bar,'erase','⌫').setAttribute('aria-label','Erase a digit');
   const needsSplit=radio.started&&R.count(radio)>=3&&!d.split;
   btn(bar,'send',needsSplit?'Check total':'Send power','sxGold').disabled=!field.input||field.checked;
 }
 function win(p,c){
   const title=line(p,'sxQuestion',radio.started?c.name+' is on!':c.win);
   title.setAttribute('role','status');
   const sum=add(p,'div','sxSummary');
   const word=c.unit===1?'ones':'tens';
   line(sum,'sxProof',c.answer+' '+word+' = '+c.power+' units');
   const parts=Array(c.large).fill(c.unit===1?'10 ones':'10 tens');
   if(c.loose)parts.push(c.loose+' more');
   line(sum,'sxExplain',d.split?d.split.light+' '+word+' for the light + '+(c.answer-d.split.light)+' '+word+' for the radio = '+c.answer+' '+word:parts.join(' + '));
   if(radio.started)line(p,'sxFinish',d.split?'✓ Light and radio ready':'✓ Radio ready');
   else if(d.done){
     line(p,'sxFinish','Five more robots can help you call Earth.');
     btn(p,'mission','Meet the radio crew →','sxGold');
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
     tile.dataset.say=name+(ready?' is on.':' needs power.');
     // Each svg uses its own gradients even on a screen with five robots.
     add(tile,'span','sxPortrait').innerHTML=art.robot(i+3,ready,!!radio.bots[i].split).replaceAll('sxShell','sxShell'+i).replaceAll('sxScreen','sxScreen'+i).replaceAll('sxGlow','sxGlow'+i);
     add(tile,'span','sxTag',(ready?'✓ ':'')+name);
   });
   const col=add(body,'div','sxRadioSide');
   const title=line(col,'sxQuestion',radio.reply?'Earth answered!':live?'All five radios are on!':'Call Earth');
   title.setAttribute('role','status');
   if(!live){
     line(col,'sxMission',n===4?'One more! Power the light and the radio.':n===3?'Two left! Each robot needs power for a light and a radio.':'Before you fly to Voltara, test your radio. Five robots carry your voice to Earth.');
     const supply=add(col,'div','sxSupply');
     const meter=add(supply,'span','sxMeter');
     add(meter,'span','').style.width=(100*R.left(radio)/R.total(radio))+'%';
     line(supply,'',R.left(radio)+' units left');
     line(col,'sxPick',(justLit?justLit+' is on! ':'')+(n===4?'Choose the last robot.':n?'Choose another robot.':'Choose a robot to power.'));
     if(n===1)line(col,'sxReview','Tap the robot with a tick to see how it uses power.');
   }else if(!radio.reply){
     line(col,'sxMission','Your radio can reach Earth. What will you send?');
     btn(col,'voice','“Can you hear me?”','sxGold');
     btn(col,'taps','Send two taps');
   }else{
     const taps=radio.reply==='taps';
     line(col,'sxMission',taps?'You tap twice. Two taps come back from Earth.':'You ask, “Can you hear me?”');
     line(col,'sxReply',taps?'“Come back safe, Cadet.”':'“Loud and clear, Cadet! Call us when you reach Voltara.”');
     line(col,'sxPick','✓ Radio test complete');
     finish?.(col);
   }
 }
 function render(unpack=false){
   const focus=doc.activeElement?.dataset.swap;
   const map=radio.started&&radio.active===-1;
   d=radio.started?radio.bots[radio.active]:practice;
   root.replaceChildren();
   root.classList.toggle('sxUnpack',unpack);
   root.classList.toggle('sxDone',!!radio.reply);
   root.classList.toggle('sxExpanded',!!(d?.split||d)?.opened&&!d.won&&!manual);
   root.classList.toggle('sxSplit',!!d?.split&&!d.won);
   const bar=add(root,'div','sxHead');
   add(bar,'strong','',radio.started?R.count(radio)+' of 5 on':'Practice '+(d.stage+1)+' of 3').dataset.say='';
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

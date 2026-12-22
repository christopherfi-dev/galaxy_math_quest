function mountRepair(root,state,{write,leave,replay,check}){
 const R=ShuttleRepair;
 const {left,full}=state, missing=full-left, jump=full-5;
 const each=left/R.sections, extra=missing/R.sections, limit=full/R.sections;
 const $=q=>root.querySelector(q);
 const audio=window.speechSynthesis;
 let help=false,readingTimer,cancelTest;
 const radioPhase=()=>state.phase==='report'||state.phase==='radio';
 const stop=()=>audio?.cancel();
 const wording={
   find:['Jo’s computer shows the shield on Shuttle 3.','Tap the weakest section.'],
   balance:[`The shield has ${left} units in all. Share them equally among the 5 sections.`,'Tap a section that can give 1 unit.'],
   report:[`All 5 sections now have ${each} units each. The gap is closed!`,'Tell the pilot you fixed the shield.'],
   radio:['“Good news! The shield is fixed. We need full power to fly past the rocks.”',`“We have ${left} units. Can you get us up to ${full}?”`],
   order:[`Shuttle 3 needs ${full} units for full power. It has ${left}.`,'How many more units do you need?'],
   share:[`The extra ${missing} units you asked for are here!`,'Share them equally so all 5 sections can stop the rocks.'],
   fixed:['Shuttle 3’s shield is at full power!','You can test it or go back to the dock.'],
   tested:['The shield held! Shuttle 3 is safe.',`All 5 sections have ${limit} units each.`]
 };
 const hints={
   find:['Compare the numbers on the shield.','A smaller number means less protection. Where is the smallest number?'],
   balance:['Move 1 unit at a time.',`Try moving energy from a bigger number to a smaller one. You still have ${left} units in all.`],
   order:[`Count up from ${left} to ${full}.`,`How far is it from ${left} to ${jump}? How much farther is it from ${jump} to ${full}? Add both jumps.`],
   share:['Make 5 equal groups.',`You can count by fives. Each time you count 5, every section gets 1 more. Stop at ${missing}.`]
 };
 root.className='sr';
 root.tabIndex=-1;
 root.innerHTML=`<header><h2>Shield repair</h2><button type="button" class="sr-voice" aria-label="Read to me" title="Read to me"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path d="M3 9H7L12 5V19L7 15H3Z" fill="currentColor"/><path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/></svg></button><button type="button" class="sr-help">Help</button></header>
 <div class="sr-display"><div class="sr-gauge"><span><span class="sr-label"></span> <b></b></span><div><i></i></div><span>Full <strong>${full}</strong></span></div>
 <div class="sr-stock" hidden><span>Repair units</span><strong role="status"></strong></div>
 <div class="sr-scene"></div></div>
 <div class="sr-info"><div class="sr-radio" hidden><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/></svg><span></span></div><p class="sr-context"></p><h3></h3></div>
 <div class="sr-work"></div>
 <p class="sr-feedback" role="status"></p>
 <div class="sr-actions"><button type="button" class="sr-exit">Back to dock</button><button type="button" class="sr-main"></button></div>`;
 const voice=$('.sr-voice'),hint=$('.sr-help'),work=$('.sr-work'),msg=$('.sr-feedback'),main=$('.sr-main'),back=$('.sr-exit');
 const keys=['1','2','3','4','5','6','7','8','9','clear','0','back'];
 function read(){
   stop();
   const {phase,method,digits,from}=state;
   const words=[];
   if(radioPhase())words.push($('.sr-radio span').textContent+'.');
   words.push($('.sr-context').textContent);
   if(phase==='find'||(phase==='balance'&&help))words.push('The shield has '+left+' units in all.');
   if(phase==='find'||phase==='balance'||phase==='share'&&method==='tap'){
     if(phase==='share'){
       const left=R.remaining(state);
       words.push('You have '+left+(left===1?' repair unit':' repair units')+' left to share.');
     }
     for(const section of root.querySelectorAll('.sr-sector')){
       words.push(section.getAttribute('aria-label')+'.');
       if(+section.dataset.sector===from)words.push('You chose this section.');
     }
   }
   words.push($('h3').textContent);
   if(radioPhase())words.push(main.textContent+'.');
   if(!help&&phase==='share'&&method==='choose')words.push('Tap to share one unit at a time, or enter how many to add to each section.');
   if(!help&&R.entry(state)&&digits)words.push('You entered '+digits+(+digits===1?' unit':' units')+
     (phase==='order'?' for the whole shield.':' to add to each section.'));
   const equations=root.querySelectorAll('.sr-result span,.sr-changes span');
   if(equations.length){
     for(const line of equations)words.push(line.textContent.replace('×','times').replace('−','minus').replace('+','plus').replace('=','equals')+'.');
   }
   if(!msg.querySelector('.sr-changes'))words.push(msg.textContent);
   const u=new SpeechSynthesisUtterance(words.join(' '));u.lang='en';u.rate=.88;audio.speak(u);
 }
 voice.hidden=!audio||!window.SpeechSynthesisUtterance;
 voice.onclick=read;
 if(!leave)back.hidden=true;
 back.onclick=()=>{stop();leave?.()};
 hint.onclick=()=>{stop();help=true;check?.('help');draw()};
 function note(){
   const other=state.phase==='share'&&(state.method==='tap'?state.digits:state.method==='number'&&R.sum(state.groups));
   msg.textContent=state.notice||(other?'Your other plan is saved. Tap Send energy to use this one.':'');
   if(!state.notice&&state.phase==='balance'&&state.from===null&&state.moves.length){
     const [giver,receiver]=state.moves[state.moves.length-1].map(i=>state.levels[i]);
     const change=window.document.createElement('span');
     change.className='sr-changes';
     for(const equation of [(giver+1)+' − 1 = '+giver,(receiver-1)+' + 1 = '+receiver]){
       const part=window.document.createElement('span');
       part.textContent=equation;change.append(part);
     }
     msg.append(change);
   }
   const out=$('output');
   if(out)out.textContent=state.digits||'?';
 }
 function type(k){
   stop();R.key(state,k);write(state);note();
 }
 function switchTo(which){
   stop();R.method(state,which);write(state);draw();root.focus({preventScroll:true});
 }
 function tool(container,label,action,icon=''){
   const button=window.document.createElement('button');
   button.type='button';
   if(icon)button.innerHTML='<svg viewBox="0 0 48 48" width="46" height="46" fill="none" aria-hidden="true">'+icon+'</svg>';
   button.append(label);
   button.onclick=action;
   container.append(button);
   return button;
 }
 // Give the pilot time to speak. Only the new choice waits, never
 // subsequent taps on the shield, the keypad, speech or the exit.
 function pauseForReading(buttons){
   const count=$('.sr-info').innerText.trim().split(/\s+/).length;
   const delay=Math.min(3500,500+count*160);
   buttons.forEach(b=>{
     b.disabled=true;
     b.classList.add('sr-reading');
     b.style.setProperty('--reading-time',delay+'ms');
   });
   readingTimer=setTimeout(()=>{
     for(const b of buttons){b.disabled=false;b.classList.remove('sr-reading')}
   },delay);
 }
 function act(){
   if(main.disabled)return;
   stop();
   if(help){help=false;draw();return}
   const prev=state.phase;
   if(radioPhase())R.radio(state);
   else if(R.entry(state)||prev==='share'){
     const answered=R.entry(state)?!!state.digits:state.method==='tap'&&!R.remaining(state);
     R.submit(state);
     if(answered)check?.(prev===state.phase?'wrong':'correct');
   }
   else if(state.phase==='balance')R.undo(state);
   else if(prev==='tested'&&replay)return replay();
   else if(R.complete(state)){
     // The repair has already earned the card. Keep the test optional,
     // and only report the result once all five rocks have been stopped.
     main.disabled=true;main.textContent='Testing…';
     $('.sr-context').textContent=prev==='tested'?'Watch Shuttle 3 fly past the rocks again.':'Shuttle 3 is flying through the rocks!';
     $('h3').textContent='Watch each section of the shield.';
     msg.textContent='';
     $('.sr-scene').innerHTML=repairPicture(state,'test');
     cancelTest=runShieldTest($('.sr-dial'),n=>{
       msg.textContent=n+' of 5 rocks stopped.';
     },()=>{
       cancelTest=null;
       R.test(state);
       if(prev!==state.phase)write(state,true);
       draw();
     });
     return;
   }
   write(state,prev!==state.phase);
   if(prev===state.phase&&R.entry(state)){note();return}
   draw(state.phase==='fixed'?'send':'');
 }
 main.onclick=act;
 function select(i){
   stop();
   const prev=state.phase;
   R.touch(state,i);
   if(prev==='find')check?.(state.phase===prev?'wrong':'correct');
   write(state,state.phase!==prev);
   draw();
   const focus=$('[data-sector="'+i+'"][tabindex]');
   if(focus)focus.focus({preventScroll:true});
   else root.focus({preventScroll:true});
 }
 function draw(action=''){
   clearTimeout(readingTimer);
   main.classList.remove('sr-reading');
   const phase=state.phase;
   const first=['find','balance','report'].includes(phase);
   $('h2').textContent=first?'Shield repair':'Shield power';
   $('.sr-radio').hidden=!radioPhase();
   $('.sr-radio span').textContent=phase==='report'?'Radio · Shuttle 3':'Shuttle 3 pilot';
   $('.sr-label').textContent=first?'Total energy':'Now';
   $('.sr-gauge strong').parentElement.hidden=first;
   $('.sr-gauge div').hidden=first;
   const sharing=phase==='share'&&!help;
   const picking=sharing&&state.method==='choose';
   const tapping=sharing&&state.method==='tap';
   const byNumber=sharing&&state.method==='number';
   root.dataset.step=phase;
   root.dataset.method=phase==='share'?state.method:'';
   root.classList.toggle('sr-hinting',help);
   root.classList.toggle('sr-input',!help&&R.entry(state));
   root.classList.toggle('sr-healthy',R.complete(state));
   const now=R.sum(state.levels);
   $('.sr-gauge b').textContent=now;
   $('.sr-gauge i').style.width=100*now/full+'%';
   $('.sr-gauge').hidden=tapping;
   $('.sr-stock').hidden=!tapping;
   if(tapping)$('.sr-stock strong').textContent=R.remaining(state)+' left';
   const scene=$('.sr-scene');
   scene.innerHTML=repairPicture(state,action);
   scene.querySelectorAll('[role="button"]').forEach(b=>{
     if(help){b.removeAttribute('tabindex');b.removeAttribute('role');return}
     b.onclick=()=>select(+b.dataset.sector);
     b.onkeydown=e=>{
       if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();select(+b.dataset.sector)}
     };
   });
   let [intro,task]=help?hints[phase]:wording[phase];
   if(byNumber){
     intro=`Share ${missing} units equally.`;
     task='How many will you add to each of the 5 sections?';
   }
   if(tapping){
     intro=`Share the ${missing} units equally.`;
     task=state.take?'Tap a section to take 1 back.':
       R.ready(state)?'All 5 match! Send the energy.':
       R.remaining(state)===0?'The groups don’t match. Take 1 back.':'Tap a section to add 1 unit.';
   }
   $('.sr-context').textContent=intro;
   $('h3').textContent=!help&&phase==='balance'&&state.from!==null?
    'Where should that unit go? Tap a section.':task;
   work.replaceChildren();
   hint.hidden=help||radioPhase()||R.complete(state);
   main.hidden=(!help&&phase==='find')||picking;
   main.disabled=false;
   main.textContent=help?'Back to repair':({
    report:'Call the pilot',radio:'Check power',
    balance:state.from!==null?'Cancel move':'Undo move',order:'Get energy',share:'Send energy',
    fixed:'Test shield',tested:replay?'Repair again':'Test again'
   })[phase]||'';
   if(!help&&phase==='balance'&&state.from===null&&!state.moves.length)main.disabled=true;
   if(radioPhase()){
     msg.textContent='';
     pauseForReading([main]);
   }else if(help){
     msg.textContent='';
     if(phase==='order')work.innerHTML=`<div class="sr-jumps"><span>${left}</span><b>+ ?</b><span>${jump}</span><b>+ ?</b><span>${full}</span></div>`;
     if(phase==='share')work.innerHTML='<div class="sr-fives">'+Array.from({length:5},()=>'<span>+1</span>').join('')+'</div>';
   }else if(picking){
     const tap='<circle cx="24" cy="14" r="12" fill="#ffd16c"/><path d="M19 14h10m-5-5v10" stroke="#183451" stroke-width="3" stroke-linecap="round"/><path d="M21 31V20a3 3 0 0 1 6 0v7q14 0 12 9l-3 9H20L10 33q0-5 5-3l6 4Z" fill="#edfbff" stroke="#122942" stroke-width="2"/>';
     const keypad='<rect x="7" y="3" width="34" height="42" rx="6" fill="#d3faff"/><rect x="12" y="8" width="24" height="8" rx="2" fill="#153854"/>'+
       Array.from({length:9},(_,i)=>'<circle cx="'+(16+8*(i%3))+'" cy="'+(22+8*Math.floor(i/3))+'" r="2.6" fill="#1b4a68"/>').join('');
     const byTap=tool(work,'Tap to share',()=>switchTo('tap'),tap);
     const byKey=tool(work,'Enter a number',()=>switchTo('number'),keypad);
     for(const [button,text] of [[byTap,'Add 1 at a time'],[byKey,'How many to add to each']]){
       const caption=window.document.createElement('small');
       caption.textContent=text;caption.setAttribute('aria-hidden','true');
       button.append(caption);
     }
     pauseForReading([byTap,byKey]);
     note();
   }else if(tapping){
     const take=tool(work,state.take?'Cancel':'Take 1 back',()=>{
       stop();R.taking(state);write(state);draw();
     });
     take.disabled=!R.sum(state.groups);
     tool(work,'Enter a number',()=>switchTo('number'));
     note();
   }else if(R.entry(state)){
     const equation=phase==='order'?`${left} + <output aria-label="Extra units">?</output> = ${full}`:'+ <output aria-label="Units to add">?</output> each';
     work.innerHTML='<div class="sr-equation">'+equation+'</div><div class="sr-grid"></div>';
     if(byNumber)tool($('.sr-equation'),'Tap to share',()=>switchTo('tap'));
     for(const k of keys){
       const b=window.document.createElement('button');
       b.type='button';b.dataset.unit=k;
       b.textContent=k==='back'?'⌫':k==='clear'?'Clear':k;
       if(k==='back')b.setAttribute('aria-label','Delete a digit');
       b.onclick=()=>type(k);
       $('.sr-grid').append(b);
     }
     note();
   }else{
     if(R.complete(state))work.innerHTML='<div class="sr-result"><span>'+
       (phase==='fixed'?`5 × ${extra} = ${missing}</span><span>${each} + ${extra} = ${limit}`:`${each} + ${extra} = ${limit}</span><span>5 × ${limit} = ${full}`)+'</span></div>';
     note();
   }
   if(phase==='tested')msg.textContent='All five sections stopped the rocks.';
 }
 root.onkeydown=e=>{
   if(help||!R.entry(state))return;
   if(/^\d$/.test(e.key)||e.key==='Backspace'||e.key==='Delete'){
     e.preventDefault();e.stopPropagation();type(e.key==='Backspace'?'back':e.key==='Delete'?'clear':e.key);
   }else if(e.key==='Enter'&&e.target===root){
     e.preventDefault();e.stopPropagation();act();
   }
 };
 draw();
 requestAnimationFrame(()=>{if(root.isConnected)root.focus({preventScroll:true})});
 return ()=>{clearTimeout(readingTimer);cancelTest?.();stop()};
}

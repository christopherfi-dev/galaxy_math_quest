// The same personal set of numbers survives upgrades, practice and reloads.
// New groups preserve earlier correct selections and any completed test.
function mountRange(root,saved,{write,leave,check,progress}){
 // A cadet who opened the old number lock can still try the new activity.
 // Preserve any unlock, stars and the original draw during a replay.
 let grid=saved;
 const speaker=window.speechSynthesis,stop=()=>speaker?.cancel();
 const $=q=>root.querySelector(q);
 const odd=k=>grid.nums[k]%2===1;
 function shuffle(items){
   for(let i=items.length-1;i>0;i--){
     const j=Math.floor(Math.random()*(i+1));
     [items[i],items[j]]=[items[j],items[i]];
   }
   return items;
 }
 prepare();
 function prepare(){
   if(grid.open||grid.groups)return;
   const ids=grid.nums.map((_,i)=>i);
   const targets=shuffle(ids.filter(odd)),friends=shuffle(ids.filter(i=>!odd(i)));
   const counts=shuffle([2,3,3,4,4]);
   counts.splice(1+Math.floor(Math.random()*counts.length),0,0);
   grid.groups=counts.map(n=>shuffle([...targets.splice(0,n),...friends.splice(0,6-n)]));
   grid.lit=grid.lit.filter(odd);
   grid.round=0;write(grid);
 }
 let paused=grid.paused??window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let help=false,notice='',ready=!grid.open&&!grid.mistake;
 let timed=grid.timed!==false,reading=false;
 const limit=15000;
 let left=grid.remaining??limit,deadline=0,tick;
 function freeze(){
   if(!deadline)return;
   clearInterval(tick);
   grid.remaining=left=Math.max(0,deadline-performance.now());
   deadline=0;
 }
 function showTime(){
   const ms=deadline?deadline-performance.now():left;
   $('.seconds').textContent=timed?Math.max(0,Math.ceil(ms/1000))+' s left':'No timer';
   $('.clock meter').value=timed?ms:limit;
   if(deadline&&ms<=0){
     freeze();
     grid.mistake='Time’s up! Try this group again. You can turn off the timer.';
     write(grid);update();
   }
 }
 function run(){
   if(deadline||ready||help||grid.open||grid.mistake||reading||window.document.hidden)return;
   if(timed){
     deadline=performance.now()+left;
     tick=setInterval(showTime,100);
   }
   showTime();
 }
 function suspend(){freeze();write(grid)}
 function visibility(){if(window.document.hidden)suspend();else run()}
 function silence(){read.current=null;reading=false;stop()}
 function dispose(){
   freeze();silence();write(grid);
   window.document.removeEventListener('visibilitychange',visibility);
   window.removeEventListener('pagehide',suspend);
   window.removeEventListener('pageshow',run);
 }
 window.document.addEventListener('visibilitychange',visibility);
 window.addEventListener('pagehide',suspend);
 window.addEventListener('pageshow',run);
 root.className='patrol';
 root.innerHTML=`<header><h2 tabindex="-1" autofocus>Weapons Coding</h2><span></span></header>
 <p class="brief"></p>
 <div class="start" hidden><p>Each group flies past in 15 seconds. You can also play without a timer.</p>
 <button class="begin gold"></button><button class="untimed">Play without a timer</button></div>
 <div class="clock" hidden><span class="seconds" role="timer"></span><meter min="0" max="15000" low="4000" high="8000" optimum="15000" aria-hidden="true"></meter><button></button></div>
 <div class="space" role="group" aria-label="Practice flight"></div>
 <div class="lesson" hidden><p><b>6 is even.</b> Every dot has a partner.</p>
 <div aria-hidden="true">●● &nbsp; ●● &nbsp; ●●</div><p><b>7 is odd.</b> One dot is left over.</p>
 <div aria-hidden="true">●● &nbsp; ●● &nbsp; ●● &nbsp; <em>●</em></div>
 <p>Look at the last digit. An odd number ends in <b>1, 3, 5, 7 or 9</b>.</p></div>
 <button class="gold next" hidden></button>
 <p role="status" class="reply"></p>
 <div class="tools"><button class="again" hidden></button><button class="pause"></button><button class="help">Help</button><button class="voice">Read to me</button></div>
 <footer><button class="exit">Back to Launch Bay</button></footer>`;
 const space=$('.space'),reply=$('.reply'),pause=$('.pause'),assist=$('.help'),read=$('.voice'),advance=$('.next');
 const current=()=>grid.groups[grid.round];
 const count=()=>'Group '+(grid.round+1)+' of '+grid.groups.length;
 function motion(){
   space.classList.toggle('still',paused);
   pause.textContent=paused?'Move targets':'Pause motion';
 }
 function say(line,warning=false){
   reply.textContent=line;reply.classList.toggle('warn',warning);
 }
 function render(celebrate=false){
   freeze();silence();
   const won=grid.open&&grid.tested,award=won&&progress?.();
   const waiting=ready&&!help;
   space.hidden=help||waiting;$('.lesson').hidden=!help;
   $('.start').hidden=!waiting;
   $('.begin').textContent=left===limit?'Start timer':'Resume · '+Math.ceil(left/1000)+' s left';
   $('.clock').hidden=grid.open||help||waiting;
   $('.clock button').textContent=timed?'Turn timer off':'Use timer';
   advance.hidden=waiting||won;
   space.classList.toggle('results',!!won);
   space.classList.toggle('celebrate',celebrate&&!paused);
   $('.again').hidden=!grid.open;
   $('.again').textContent=saved.practice?'Resume practice':'Practise again';
   $('header span').textContent=won?'Passed!':count();
   $('.brief').textContent=help?'Which numbers are odd?':won?
    'Nia says, “You knew when to fire and when to wait. All our ships made it home!”':
    waiting?'Nia says, “Our ships fly past the practice targets. Check the code before you fire. ODD means a target. EVEN means one of our ships.”':
    'Tap each ODD code to fire. Leave EVEN codes alone.';
   pause.hidden=grid.open||help;assist.hidden=grid.open||help;
   motion();
   const pending=award?.pending;
   if(help)advance.textContent='Back to the test';
   $('.exit').textContent=pending?'Collect my battle card':'Back to Launch Bay';
   $('.exit').classList.toggle('gold',!!pending);
   if(help){say('For example, 127 ends in 7, so it’s odd.');return}
   if(waiting){say('Tap the ODD codes to fire. Tap Finished when you’re ready.');return}
   if(won){
     space.innerHTML=patrolResults(grid);
     say(award?'Weapons · '+award.count+' of 3 tasks complete. '+award.next:'You passed Nia’s safety test!');
     return;
   }
   space.replaceChildren();
   current().forEach((id,i)=>{
     const lane=window.document.createElement('div'),b=window.document.createElement('button');
     b.type='button';b.textContent=grid.nums[id];
     b.style.setProperty('--time',(3.5+.38*(i*5%6))+'s');
     b.style.animationDelay=(-.7*(i+1))+'s';
     lane.append(b);space.append(lane);
     b.addEventListener('click',event=>{
       showTime();
       if(help||grid.mistake||grid.open||b.disabled)return;
       silence();run();
       if(!odd(id)){
         freeze();check?.('wrong');
         grid.mistake=grid.nums[id]+' is even. The safety switch stopped your shot. Let that ship pass.';
         write(grid);update();if(event.detail===0)advance.focus({preventScroll:true});return;
       }
       if(!paused){
         const stage=space.getBoundingClientRect(),target=b.getBoundingClientRect();
         const dx=target.x+target.width/2-stage.x-stage.width/2,dy=target.y+target.height/2-stage.bottom;
         const flash=window.document.createElement('i');
         flash.className='shot';
         flash.style.height=Math.hypot(dx,dy)+'px';
         flash.style.transform='rotate('+Math.atan2(dx,-dy)+'rad)';
         space.append(flash);setTimeout(()=>flash.remove(),330);
       }
       grid.lit.push(id);
       notice='Hit! '+grid.nums[id]+' is odd. Check the other codes.';
       if(deadline)grid.remaining=Math.max(0,deadline-performance.now());
       write(grid);update();
       if(event.detail===0)(space.querySelector('button:not(:disabled)')||advance).focus({preventScroll:true});
     });
   });
   update();run();
 }
 function update(){
   space.querySelectorAll('button').forEach((b,i)=>{
     const id=current()[i],hit=grid.lit.includes(id);
     b.classList.toggle('hit',hit);
     b.disabled=hit||!!grid.mistake;
     if(hit)b.setAttribute('aria-label',grid.nums[id]+' hit');
   });
   space.classList.toggle('retry',!!grid.mistake);
   advance.textContent=grid.mistake?'Try this group again':
     grid.round+1===grid.groups.length?'Finish the test':'Finished! Next group';
   showTime();
   say(grid.mistake||notice||'All EVEN codes? Tap Finished without firing.',!!grid.mistake);
 }
 function begin(on){
   ready=false;grid.timed=timed=on;write(grid);render();
   $('h2').focus({preventScroll:true});
 }
 $('.begin').onclick=()=>begin(true);
 $('.untimed').onclick=()=>begin(false);
 $('.clock button').onclick=()=>{
   showTime();freeze();grid.timed=timed=!timed;
   $('.clock button').textContent=timed?'Turn timer off':'Use timer';
   write(grid);showTime();run();
 };
 $('.exit').onclick=leave;
 $('.again').onclick=()=>{
   freeze();
   if(!saved.practice)saved.practice={...makeLock(),paused};
   grid=saved.practice;left=grid.remaining??limit;
   ready=!grid.mistake;timed=grid.timed!==false;
   prepare();notice='';render();
   root.querySelector('h2').focus({preventScroll:true});
 };
 pause.onclick=()=>{paused=!paused;grid.paused=paused;motion();write(grid)};
 assist.onclick=()=>{check?.('help');help=true;render();advance.focus({preventScroll:true})};
 read.hidden=!speaker||!window.SpeechSynthesisUtterance;
 read.onclick=()=>{
   freeze();silence();reading=true;
   const words=[$('h2'),$('header span'),$('.brief'),help?$('.lesson'):ready?$('.start'):grid.open?space:null,reply,advance.hidden?$('.exit'):advance].filter(Boolean)
    .map(el=>el.innerText.replace(/●/g,'')).join('. ');
   const voice=new SpeechSynthesisUtterance(words);voice.lang='en';voice.rate=.9;
   voice.onend=voice.onerror=()=>{if(read.current===voice){reading=false;run()}};
   read.current=voice;speaker.speak(voice);
 };
 advance.onclick=event=>{
   silence();
   if(help){help=false;render();assist.focus({preventScroll:true});return}
   if(grid.open)return;
   if(!grid.mistake){showTime();if(grid.mistake)return}
   freeze();
   if(grid.mistake){
     grid.lit=grid.lit.filter(id=>!current().includes(id));
     delete grid.mistake;
     shuffle(current());notice='Try again. Fire only at odd numbers.';
   }else{
     const missed=current().find(id=>odd(id)&&!grid.lit.includes(id));
     if(missed!==undefined){
       check?.('wrong');
       grid.mistake=grid.nums[missed]+' flew past. It ends in '+grid.nums[missed]%10+', so it’s odd.';
       write(grid);update();return;
     }
     check?.('correct');
     grid.heldLast=!current().some(odd);
     notice=grid.heldLast?'You let all six ships in the last group pass safely!':
       'Our ships got through safely. Here comes the next group!';
     grid.round++;
     // The sixth safe group is the pass. Keep both flags for older guests.
     if(grid.round===grid.groups.length)grid.open=grid.tested=true;
   }
   left=limit;delete grid.remaining;
   if(grid.open&&grid!==saved){
     saved.passed=true;
     saved.paused=paused;
     saved.heldLast=grid.heldLast;
     delete saved.practice;
     grid=saved;
   }
   write(grid,grid.open);render(grid.open);
   if(grid.open)$('h2').focus({preventScroll:true});
   if(!grid.open&&event.detail===0)space.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 };
 render();return dispose;
}

// Each star reports a different decision from the completed exercise.
function patrolResults(grid){
 const numbers=grid.nums||[];
 const targets=numbers.filter(n=>n%2===1).length;
 const ships=numbers.length-targets;
 const badge=(code,result)=>`<section><svg class="rangeStar" aria-hidden="true" viewBox="0 0 80 80">
   <circle cx="40" cy="40" r="36" fill="#123550" stroke="#579ac7" stroke-width="2"/>
   <path d="M40 6L50 27L73 30L56 47L60 70L40 59L20 70L24 47L7 30L30 27Z" fill="#ffd465" stroke="#ff982c" stroke-width="3" stroke-linejoin="round"/>
   <path d="M40 11L49 30L66 32L43 40L23 61L27 46L14 32L33 30Z" fill="#fff2ab"/>
 </svg><strong>${code} codes</strong><span>${result}</span></section>`;
 return `<svg class="homeward" aria-hidden="true" viewBox="0 0 400 70">
   <path d="M-20 54Q95 54 187 35T359 35" stroke="#58b1d1" stroke-dasharray="6 7" fill="none"/>
   <circle cx="354" cy="35" r="30" fill="#2676ab" stroke="#87f4ed" stroke-width="2"/>
   <path d="M343 8L361 11L366 21L349 24L345 36L331 30L328 22ZM380 26L383 38L372 54L355 61L360 46L355 36Z" fill="#6de4b8"/>
   <path d="M325 36Q286 67 354 44T382 27" stroke="#fbd696" stroke-width="4" fill="none"/>
   ${[17,35,53].map((y,i)=>`<g transform="translate(${i===1?257:213} ${y})"><g class="returning" style="--delay:${i*.13}s">
     <path d="M0 -3L-36 0L0 3Z" fill="#4ee9ff"/>
     <path d="M2 -4L-2 -12L6 -12L18 -6Q29 -5 35 0Q29 5 18 6L6 12H-2L2 4Z" stroke="#06182e" stroke-width="2" fill="#f0f6fe"/>
     <path d="M2 -4H10V4H2Z" fill="#ffa83f"/><path d="M18 -4Q30 0 18 4Z" fill="#146194"/>
   </g></g>`).join('')}
 </svg>${badge('ODD',(targets||'All')+' targets hit')}${badge('EVEN',(ships||'All')+' ships safe')}`;
}

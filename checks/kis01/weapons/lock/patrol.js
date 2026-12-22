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
 <p role="status" class="reply"></p>
 <div class="tools"><button class="again" hidden></button><button class="pause"></button><button class="help">Help</button><button class="voice">Read to me</button></div>
 <footer><button class="exit">Back to Launch Bay</button><button class="gold next"></button></footer>`;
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
 function render(shot=false){
   freeze();silence();
   const won=grid.open&&grid.tested,award=won&&progress?.();
   const waiting=ready&&!help;
   space.hidden=help||waiting;$('.lesson').hidden=!help;
   $('.start').hidden=!waiting;
   $('.begin').textContent=left===limit?'Start timer':'Resume · '+Math.ceil(left/1000)+' s left';
   $('.clock').hidden=grid.open||help||waiting;
   $('.clock button').textContent=timed?'Turn timer off':'Use timer';
   advance.hidden=waiting;
   $('.again').hidden=!grid.open;
   $('.again').textContent=saved.practice?'Resume practice':'Practise again';
   $('header span').textContent=won?'Passed':grid.open?'Unlocked':count();
   $('.brief').textContent=help?'Which numbers are odd?':won?
    'Nia says, “Two gold stars! You hit both targets and let our ships fly home safely.”':
    grid.open?'The lane is clear! Fire both cannons together to finish Nia’s safety test.':
    waiting?'Nia says, “Our ships fly past the targets. Check each code first. ODD means a target. EVEN means one of our ships!”':
    'Tap every ODD code. Let ships with EVEN codes pass.';
   pause.hidden=grid.open||help;assist.hidden=grid.open||help;
   motion();
   const pending=award?.pending;
   advance.textContent=help?'Back to the test':won?'Fire again':'Test cannons';
   $('.exit').textContent=pending?'Collect my battle card':'Back to Launch Bay';
   $('.exit').classList.toggle('gold',!!pending);
   advance.classList.toggle('gold',!pending);
   if(help){say('For example, 127 ends in 7, so it’s odd.');return}
   if(waiting){say('Tap the ODD codes. Use the gold button to finish each group.');return}
   if(grid.open){
     space.innerHTML=rangePicture(grid,false,shot);
     say(won&&award?'Weapons · '+award.count+' of 3 tasks complete. '+award.next:
       won?'You passed Nia’s safety test!':grid.heldLast?'You let all six ships pass safely.':'All six groups are safe.');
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
       notice='Hit! '+grid.nums[id]+' is odd. Only ships left? Tap “Let the rest pass”.';
       if(deadline)grid.remaining=Math.max(0,deadline-performance.now());
       write(grid);update();
       if(event.detail===0)(space.querySelector('button:not(:disabled)')||advance).focus({preventScroll:true});
     });
   });
   update();run();
 }
 function update(){
   const hits=current().filter(id=>grid.lit.includes(id)).length;
   space.querySelectorAll('button').forEach((b,i)=>{
     const id=current()[i],hit=grid.lit.includes(id);
     b.classList.toggle('hit',hit);
     b.disabled=hit||!!grid.mistake;
     if(hit)b.setAttribute('aria-label',grid.nums[id]+' hit');
   });
   space.classList.toggle('retry',!!grid.mistake);
   advance.textContent=grid.mistake?'Try this group again':hits?'Let the rest pass':'Let them pass';
   showTime();
   say(grid.mistake||notice||'All EVEN codes? Tap “Let them pass”.',!!grid.mistake);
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
   const words=[$('h2'),$('header span'),$('.brief'),help?$('.lesson'):ready?$('.start'):null,reply,advance.hidden?null:advance].filter(Boolean)
    .map(el=>el.innerText.replace(/●/g,'')).join('. ');
   const voice=new SpeechSynthesisUtterance(words);voice.lang='en';voice.rate=.9;
   voice.onend=voice.onerror=()=>{if(read.current===voice){reading=false;run()}};
   read.current=voice;speaker.speak(voice);
 };
 advance.onclick=event=>{
   silence();
   if(help){help=false;render();assist.focus({preventScroll:true});return}
   if(grid.open){grid.tested=true;write(grid,true);render(true);return}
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
     if(grid.round===grid.groups.length)grid.open=true;
   }
   left=limit;delete grid.remaining;
   if(grid.open&&grid!==saved){
     saved.passed=true;
     saved.paused=paused;
     saved.heldLast=grid.heldLast;
     delete saved.practice;
     grid=saved;
   }
   write(grid,grid.open);render();
   if(!grid.open&&event.detail===0)space.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 };
 render();return dispose;
}

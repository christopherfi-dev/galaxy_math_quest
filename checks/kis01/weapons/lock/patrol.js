// The same personal set of numbers survives upgrades, practice and reloads.
// New groups preserve earlier correct selections and any completed test.
function mountRange(root,saved,{write,leave},resume=false){
 // A cadet who opened the old number lock can still try the new activity.
 // Preserve any unlock, stars and the original draw during a replay.
 let grid=resume?saved.practice:saved;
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
 if(!grid.open&&!grid.groups){
   const ids=grid.nums.map((_,i)=>i);
   const targets=shuffle(ids.filter(odd)),friends=shuffle(ids.filter(i=>!odd(i)));
   const counts=shuffle([2,3,3,4,4]);
   counts.splice(1+Math.floor(Math.random()*counts.length),0,0);
   grid.groups=counts.map(n=>shuffle([...targets.splice(0,n),...friends.splice(0,6-n)]));
   grid.lit=grid.lit.filter(odd);
   grid.round=0;write(grid);
 }
 let paused=grid.paused??window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let help=false,notice='';
 root.className='patrol';
 root.innerHTML=`<header><h2 tabindex="-1" autofocus>Nia’s safety test</h2><span></span></header>
 <p class="brief"></p>
 <div class="space" role="group" aria-label="Practice flight"></div>
 <div class="lesson" hidden><p><b>6 is even.</b> Every dot has a partner.</p>
 <div aria-hidden="true">●● &nbsp; ●● &nbsp; ●●</div><p><b>7 is odd.</b> One dot is left over.</p>
 <div aria-hidden="true">●● &nbsp; ●● &nbsp; ●● &nbsp; <em>●</em></div>
 <p>Look at the last digit. An odd number ends in <b>1, 3, 5, 7 or 9</b>.</p></div>
 <p role="status" class="reply"></p>
 <div class="tools"><button class="again" hidden></button><button class="pause"></button><button class="help">Help</button><button class="voice">Read to me</button></div>
 <footer><button class="exit">Back to Launch Bay</button><button class="gold"></button></footer>`;
 const space=$('.space'),reply=$('.reply'),pause=$('.pause'),assist=$('.help'),read=$('.voice'),advance=$('.gold');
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
   stop();
   space.hidden=help;$('.lesson').hidden=!help;
   const passed=!!grid.groups||grid.passed;
   $('.again').hidden=!grid.open;
   $('.again').textContent=saved.practice?'Resume practice':passed?'Practise again':'Try moving targets';
   $('header span').textContent=grid.open?(passed?'Passed':'Unlocked'):count();
   $('.brief').textContent=help?'Which numbers are odd?':grid.open?
    (passed?'You kept our ships safe! ':'')+'Both practice cannons are ready.':
    'Tap every odd number to hit a practice target. Our ships have even numbers. Let them pass!';
   pause.hidden=grid.open||help;assist.hidden=grid.open||help;
   motion();
   advance.textContent=help?'Back to the test':grid.open?(grid.tested?'Fire again':'Test cannons'):
    grid.mistake?'Try this group again':'Let them pass';
   if(help){say('For example, 127 ends in 7, so it’s odd.');return}
   if(grid.open){
     space.innerHTML=rangePicture(grid,false,shot);
     say(grid.tested?(shot?'Both shots hit their targets. You got two gold stars!':'Your two gold stars are still here. Want to fire again?'):
       grid.heldLast?'You let all six ships pass safely. Try both cannons now.':'Try a test shot with both cannons.');
     return;
   }
   say(grid.mistake||notice||'Take your time. Finish each group when you’re ready.',!!grid.mistake);
   space.replaceChildren();
   current().forEach((id,i)=>{
     const lane=window.document.createElement('div'),b=window.document.createElement('button');
     b.type='button';b.textContent=grid.nums[id];
     b.style.setProperty('--time',(3.5+.38*(i*5%6))+'s');
     b.style.animationDelay=(-.7*(i+1))+'s';
     lane.append(b);space.append(lane);
     b.addEventListener('click',event=>{
       if(help||grid.mistake||grid.open||b.disabled)return;
       stop();
       if(!odd(id)){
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
       notice='Hit! '+grid.nums[id]+' is odd.';
       write(grid);update();
       if(event.detail===0)(space.querySelector('button:not(:disabled)')||advance).focus({preventScroll:true});
     });
   });
   update();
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
   say(grid.mistake||notice||'Take your time. Finish each group when you’re ready.',!!grid.mistake);
 }
 $('.exit').onclick=leave;
 $('.again').onclick=()=>{
   stop();
   if(!saved.practice)saved.practice={...makeLock(),paused};
   mountRange(root,saved,{write,leave},true);
   root.querySelector('h2').focus({preventScroll:true});
 };
 pause.onclick=()=>{paused=!paused;grid.paused=paused;motion();write(grid)};
 assist.onclick=()=>{help=true;render();advance.focus({preventScroll:true})};
 read.hidden=!speaker||!window.SpeechSynthesisUtterance;
 read.onclick=()=>{
   stop();
   const words=[$('h2'),$('header span'),$('.brief'),help?$('.lesson'):null,reply,advance].filter(Boolean)
    .map(el=>el.innerText.replace(/●/g,'')).join('. ');
   const voice=new SpeechSynthesisUtterance(words);voice.lang='en';voice.rate=.9;speaker.speak(voice);
 };
 advance.onclick=event=>{
   stop();
   if(help){help=false;render();assist.focus({preventScroll:true});return}
   if(grid.open){grid.tested=true;render(true);write(grid,true);return}
   if(grid.mistake){
     grid.lit=grid.lit.filter(id=>!current().includes(id));
     delete grid.mistake;
     shuffle(current());notice='Try again. Fire only at odd numbers.';
   }else{
     const missed=current().find(id=>odd(id)&&!grid.lit.includes(id));
     if(missed!==undefined){
       grid.mistake=grid.nums[missed]+' flew past. It ends in '+grid.nums[missed]%10+', so it’s odd.';
       write(grid);update();return;
     }
     grid.heldLast=!current().some(odd);
     notice=grid.heldLast?'You let all six ships in the last group pass safely!':
       'Our ships got through safely. Here comes the next group!';
     grid.round++;
     if(grid.round===grid.groups.length)grid.open=true;
   }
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
 render();return stop;
}

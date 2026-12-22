// Use the same wall in a standalone page or a station close-up. The
// caller owns the save and receives the observed result, never a class mark.
function mountTarget(root,store){
 const W=WallRules,$=id=>root.getElementById(id);
 const hide=(id,h)=>$(id).hidden=h;
 const put=(id,text)=>$(id).textContent=text;
 const sample=[0,2,0,5,0,8,0,9,0];
 const sockets=[];
 let s=null,paused=false,anchor=0,press=null,token=0;
 function save(){store.write(s)}
 function render(board,live=false,hit=-1){
   token++;
   sockets.forEach((btn,i)=>{
     const n=board[i];
     btn.textContent=n||'';
     btn.disabled=!live||!n;
     btn.className='socket'+(n?' on':'')+(hit===i?' hit':'');
     btn.setAttribute('aria-label',!n?'Dark':live?'Hit '+n:n+(hit===i?', last hit':''));
   });
 }
 function clock(){
   const timed=s.quick&&s.phase==='live';
   put('clock',timed?Math.ceil(s.left/1000)+' s':s.phase==='live'?'No timer':'Round over');
   put('stock',s.phase!=='live'?'':s.classic?(s.bounce?'Bouncy ball':'Nine targets'):!s.quick?'4 lights':s.refreshes?'1 wait left':'No waits left');
   $('time').style.transform='scaleX('+(timed?s.left/W.windowMs:1)+')';
   $('time').style.background=timed&&s.left<=2000?'#ff916e':'var(--ice)';
 }
 function end(){
   const total=W.total(s.hits),ok=s.reason==='stop'&&W.wins(total);
   const done=s.phase==='charged',share=s.phase==='share';
   const over=s.reason==='over',time=s.reason==='time';
   const progress=done&&store.progress?.();
   const half=total/2;
   put('result',done?'Target Practice passed!':share?total+' points!':time?'Time’s up!':over?'Past 40!':'You stopped the round.');
   put('why',done?(progress?'Weapons · '+progress.count+' of 3 tasks complete. ':'')+
      (s.revealed?'Here’s the split. ':'')+total+' points give each cannon '+half+'.'+
      (store.model?' Tap the model beside Nia and fire both.':''):
      share?'Give both cannons the same power so the ship stays straight.':
      time?(s.hits.length?'Check your hits. Next time, stop before the clock runs out.':'You waited twice. Try a round without a timer.'):
      over?'Check your hits. Next time, stop at 40 or less.':'Take your time. Add your hits to check the power.');
   hide('finish',!progress);
   if(progress)put('finish',progress.pending?'Collect my battle card':'Back to Weapons Bay');
   put('again',done?'Play again':s.phase==='finished'?'Try again':'Start over');
   hide('math',done||!s.hits.length||s.phase==='finished');
   hide('power',!done);hide('reveal',!share);
   put('question',share?'How many points for each cannon?':'What is your total?');
   $('math').querySelector('button').textContent=share?'Power both':'Check total';
   $('answer').value=share?s.share:s.answer;
   put('feedback',s.phase==='finished'?(time||over?
      'Your sum is right. Try another round.':total<32?total+' is right, but you need at least 32 points. Try again.':
      total+' is odd. One point would be left over. Try an even total.'):'');
   if(!ok && (share||done))throw Error('Invalid stop');
 }
 function display(){
   const live=s.phase==='live';
   hide('intro',true);hide('play',!live);hide('record',!live&&!s.hits.length);hide('end',live);
   hide('stop',paused||!s.hits.length);hide('resume',!paused);
   $('stop').disabled=!s.hits.length;
   const checked=['share','charged','finished'].includes(s.phase);
   put('history',s.hits.length?s.hits.join(' + ')+(checked?' = '+W.total(s.hits):''):'No hits yet');
   $('history').scrollTop=$('history').scrollHeight;
   const last=s.log.at(-1),waited=last?.slot===null;
   const previous=last&&!waited?last.slot:-1;
   const board=paused?Array(9).fill(0):s.slots.slice();
   // Keep only four digits visible on the new board.
   const review=!live&&s.log.slice().reverse().find(t=>t.slot!==null);
   if(review)render(review.board,false,review.slot);
   else render(board,live&&!paused);
   if(live&&!paused&&previous>=0&&!s.classic){
     // A short impact stays inside the used, inactive socket. It cannot
     // cover a new choice or become a fifth scoring target.
     const btn=sockets[previous];btn.textContent='✦';btn.disabled=true;btn.className='socket hit';
     btn.setAttribute('aria-label','Last hit '+s.hits.at(-1));
     const current=token;
     setTimeout(()=>{if(current===token){btn.className='socket';btn.textContent='';btn.setAttribute('aria-label','Dark')}},320);
   }
   if(live){
     put('notice',paused?'Round paused':waited?'The lights changed!':last?'Hit '+s.hits.at(-1)+'!':'Pick a light');
     const choice=s.hits.length?'Add as you go. Stop when you think you have an even total from 32 to 40.':'Tap any lit number to start.';
     put('stop',s.quick?'Stop the clock and add':'Stop and check my total');
     put('note',paused?(s.quick?'Your lights and time are just as you left them.':'Your lights are waiting.'):
       choice);
     if(s.classic&&!paused){
       put('note',s.bounce?'Count where the ball lands.':s.hits.length?choice:'Choose any target to start.');
       if(last&&last.aimed!==last.slot)put('notice','Aimed at '+last.board[last.aimed]+'. Hit '+last.board[last.slot]+'!');
       if(previous>=0)sockets[previous].classList.add('hit');
     }
   }else end();
   clock();
   if(review){
     put('clock','Last throw');put('stock','Hit '+s.hits.at(-1));
   }
   save();
   if(s.phase==='charged'&&store.progress)end();
 }
 function start(quick,fixed=false,bounce=false){
   $('options').open=false;
   s=fixed?W.fixed(bounce):W.fresh(quick);paused=false;anchor=performance.now();display();
 }
 function sync(){
   if(!s||s.phase!=='live'||paused||!s.quick)return;
   const now=performance.now(),n=s.log.length;
   W.tick(s,Math.max(0,now-anchor));anchor=now;
   if(n!==s.log.length)display();else clock();
 }
 // On the boundary, a held tap belongs to the old board, never the new one.
 for(let i=0;i<9;i++){
   const b=window.document.createElement('button');sockets.push(b);$('grid').append(b);
   b.onpointerdown=()=>{press=token};
   b.onclick=e=>{
     const old=token;sync();
     if(!s||paused||token!==old||(e.detail&&press!==null&&press!==token)||!s.slots[i]||s.phase!=='live')return;
     W.tap(s,i);anchor=performance.now();display();
   };
 }
 $('start').onclick=()=>start(true);
 $('slow').onclick=()=>start(false);
 $('classic').onclick=()=>start(false,true);
 $('bounce').onclick=()=>start(false,true,true);
 $('stop').onclick=()=>{sync();if(s.phase==='live'&&!paused){W.stop(s);display()}};
 $('answer').oninput=()=>{s[s.phase==='share'?'share':'answer']=$('answer').value;save()};
 $('answer').oninvalid=e=>{
   e.preventDefault();
   put('feedback','Enter a whole number with one or two digits.');
   $('answer').focus();
 };
 $('math').onsubmit=e=>{
   e.preventDefault();
   const total=W.total(s.hits),share=s.phase==='share',guess=Number($('answer').value);
   (s.attempts??=[]).push({kind:share?'share':'total',guess});save();
   if(guess!==(share?total/2:total)){
     put('feedback',share?'Try two equal groups.':'Check your hits again. Can you group any to make 10?');$('answer').select();return;
   }
   s.phase=share?'charged':s.reason==='stop'&&W.wins(total)?'share':'finished';
   $('answer').blur();display();
 };
 $('reveal').onclick=()=>{s.revealed=true;s.phase='charged';display()};
 function intro(){
   s=null;paused=false;press=null;
   hide('intro',false);hide('record',true);hide('play',true);hide('end',true);
   put('clock','Example');put('stock','4 lights');
   $('time').style.cssText='';$('options').open=false;
   render(sample);
 }
 $('finish').onclick=()=>store.close?.();
 $('again').onclick=()=>{intro();save()};
 function suspend(){
   if(!s||s.phase!=='live'||paused)return;
   sync();if(s.phase==='live'){paused=true;display()}
 }
 window.document.addEventListener('visibilitychange',()=>{if(window.document.hidden)suspend()});
 window.addEventListener('pagehide',suspend);
 $('resume').onclick=()=>{paused=false;anchor=performance.now();display()};
 s=W.restore(store.read());
 if(s){paused=s.phase==='live';display()}else intro();
 setInterval(sync,40);
 return {suspend};
}

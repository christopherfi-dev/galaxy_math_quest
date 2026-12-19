(()=>{
 const W=WallRules,$=id=>document.getElementById(id),key='gmq-wall-quick-study-v1';
 const hide=(id,h)=>$(id).hidden=h;
 const put=(id,text)=>$(id).textContent=text;
 const sample=[0,2,0,5,0,8,0,9,0];
 const sockets=[];
 let s=null,paused=false,anchor=0,press=null,token=0;
 function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
 function render(board,live=false,hit=-1){
   token++;
   sockets.forEach((btn,i)=>{
     const n=board[i];
     btn.textContent=n||'';
     btn.disabled=!live||!n;
     btn.className='socket'+(n?' on':'')+(hit===i?' hit':'');
     btn.setAttribute('aria-label',n?'Hit '+n:'Dark');
   });
 }
 function clock(){
   const timed=s.quick&&s.phase==='live';
   put('clock',timed?Math.ceil(s.left/1000)+' s':s.phase==='live'?'No timer':'Round over');
   put('stock',s.phase!=='live'?'':s.refreshes?'1 refresh left':'No refresh left');
   $('time').style.transform='scaleX('+(timed?s.left/W.windowMs:1)+')';
   $('time').style.background=timed&&s.left<=2000?'#ff916e':'var(--ice)';
 }
 function end(){
   const total=W.total(s.hits),ok=s.reason==='stop'&&W.wins(total);
   const done=s.phase==='charged',share=s.phase==='share';
   const over=s.reason==='over',time=s.reason==='time';
   put('result',done?'Both cannons are ready!':share?'Your total is '+total:time?'Time’s up':over?'Past 40':'You stopped');
   put('why',done?total/2+' for each cannon.':share?'Give both cannons the same power.':
      time?(s.hits.length?'Look at your last throw. What else could you hit?':'You used your refresh.'):over?'Try stopping sooner.':'The clock has stopped.');
   hide('math',done||!s.hits.length||s.phase==='finished');
   hide('power',!done);hide('reveal',!share);
   put('question',share?'How much for each cannon?':'What is your total?');
   $('answer').value=share?s.share:s.answer;
   put('feedback',s.phase==='finished'?(time||over?
      'Your sum is right. Try another round.':total<32?'Your sum is right. Aim for 32 or more.':
      'Your sum is right. Both cannons need equal shares. Try an even total.'):'');
   if(!ok && (share||done))throw Error('Invalid stop');
 }
 function display(){
   const live=s.phase==='live';
   hide('intro',true);hide('play',!live);hide('record',!live&&!s.hits.length);hide('end',live);
   hide('stop',paused);hide('resume',!paused);
   $('stop').disabled=!s.hits.length;
   put('history',s.hits.join(' + ')||'No hits yet');
   $('history').scrollTop=$('history').scrollHeight;
   const last=s.log.at(-1),waited=last?.slot===null;
   const previous=last&&!waited?last.slot:-1;
   const board=paused?Array(9).fill(0):s.slots.slice();
   // Keep only four digits visible on the new board.
   const review=!live&&s.log.slice().reverse().find(t=>t.slot!==null);
   if(review)render(review.board,false,review.slot);
   else render(board,live&&!paused);
   if(live&&!paused&&previous>=0){
     // A short impact stays inside the used, inactive socket. It cannot
     // cover a new choice or become a fifth scoring target.
     const btn=sockets[previous];btn.textContent='✦';btn.disabled=true;btn.className='socket hit';
     btn.setAttribute('aria-label','Last hit '+s.hits.at(-1));
     const current=token;
     setTimeout(()=>{if(current===token){btn.className='socket';btn.textContent='';btn.setAttribute('aria-label','Dark')}},320);
   }
   if(live){
     put('notice',paused?'Your round is saved':waited?'Last refresh!':last?'Hit '+s.hits.at(-1)+'!':'Pick a light');
     put('note',paused?'The same lights and time are waiting.':waited?'Shoot or stop before time runs out.':
       !s.quick?'Take your time. The lights stay on.':s.refreshes?'You can wait for new lights once.':'Shoot or stop. No more refreshes.');
   }else end();
   clock();
   if(review){
     put('clock','Last throw');put('stock','Hit '+s.hits.at(-1));
   }
   save();
 }
 function start(quick){
   s=W.fresh(quick);paused=false;anchor=performance.now();display();
 }
 function sync(){
   if(!s||s.phase!=='live'||paused||!s.quick)return;
   const now=performance.now(),n=s.log.length;
   W.tick(s,Math.max(0,now-anchor));anchor=now;
   if(n!==s.log.length)display();else clock();
 }
 // On the boundary, a held tap belongs to the old board, never the new one.
 for(let i=0;i<9;i++){
   const b=document.createElement('button');sockets.push(b);$('grid').append(b);
   b.onpointerdown=()=>{press=token};
   b.onclick=e=>{
     const old=token;sync();
     if(!s||paused||token!==old||(e.detail&&press!==null&&press!==token)||!s.slots[i]||s.phase!=='live')return;
     W.tap(s,i);anchor=performance.now();display();
   };
 }
 $('start').onclick=()=>start(true);
 $('slow').onclick=()=>start(false);
 $('stop').onclick=()=>{sync();if(s.phase==='live'&&!paused){W.stop(s);display()}};
 $('answer').oninput=()=>{s[s.phase==='share'?'share':'answer']=$('answer').value;save()};
 $('math').onsubmit=e=>{
   e.preventDefault();
   const total=W.total(s.hits),share=s.phase==='share',guess=Number($('answer').value);
   if(guess!==(share?total/2:total)){
     put('feedback',share?'Try two equal groups.':'Add the hits again. Try making ten.');$('answer').select();return;
   }
   s.phase=share?'charged':s.reason==='stop'&&W.wins(total)?'share':'finished';
   $('answer').blur();display();
 };
 $('reveal').onclick=()=>{s.phase='charged';display()};
 $('again').onclick=()=>{s=null;save();location.reload()};
 function suspend(){
   if(!s||s.phase!=='live'||paused)return;
   sync();if(s.phase==='live'){paused=true;display()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
 window.addEventListener('pagehide',suspend);
 $('resume').onclick=()=>{paused=false;anchor=performance.now();display()};
 try{s=JSON.parse(localStorage.getItem(key))}catch{}
 if(s){paused=s.phase==='live';display()}else render(sample);
 setInterval(sync,40);
})();

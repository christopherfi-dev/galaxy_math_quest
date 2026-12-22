function mountAsteroids(root,m,{write,leave,replay,check}){
 const A=AsteroidField,$=q=>root.querySelector(q);
 const waves=A.sequence(m),previous=waves[A.last-1],budget=A.cells(previous);
 const audio=window.speechSynthesis,stop=()=>audio?.cancel();
 let clue=false;
 root.className='sr af';root.tabIndex=-1;
 root.innerHTML=`<header><h2>Asteroid Field</h2>
 <button type="button" class="sr-voice" aria-label="Read to me" title="Read to me"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path d="M3 9H7L12 5V19L7 15H3Z" fill="currentColor"/><path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/></svg></button>
 <button type="button" class="sr-help">Help</button></header>
 <div class="sr-info"><p></p><h3></h3></div>
 <div class="sr-display"><div class="af-sky"></div><div class="af-line"><strong></strong><span></span></div></div>
 <div class="sr-work"></div><p class="sr-feedback" role="status"></p>
 <div class="sr-actions"><button type="button" class="sr-exit">Back to Shield Bay</button><button type="button" class="sr-main"></button></div>`;
 const hint=$('.sr-help'),voice=$('.sr-voice'),back=$('.sr-exit'),send=$('.sr-main'),
   work=$('.sr-work'),intro=$('.sr-info p'),prompt=$('h3'),notice=$('.sr-feedback');
 const fact=f=>f.rows+' × '+f.width+' = '+A.cells(f);
 const countText=f=>f.rows+' rows of '+f.width+'.';
 const unit=n=>n===1?' cell':' cells';
 back.hidden=!leave;
 back.onclick=()=>{stop();leave?.()};
 voice.hidden=!audio||!window.SpeechSynthesisUtterance;
 voice.onclick=()=>{
   stop();
   const state=A.mode(m);
   const layout=state==='count'||state==='fit'?$('.af-window').getAttribute('aria-label'):'';
   const plan=state==='fit'?'Your plan uses '+A.cells(m)+unit(A.cells(m))+'.':
     state==='count'&&m.digits?'You entered '+m.digits+unit(+m.digits)+'.':
     state==='safe'?'You changed '+previous.rows+' rows of '+previous.width+' into '+countText(A.field(m)):'';
   const saying=new SpeechSynthesisUtterance([intro.textContent,layout,plan,prompt.textContent,notice.textContent].filter(Boolean).join(' '));
   saying.lang='en';saying.rate=.87;audio.speak(saying);
 };
 function draw(){
   $('.af-sky').innerHTML=asteroidSky(m,clue);
   if(A.mode(m)!=='fit')return;
   for(const k of ['rows','width']){
     $('[data-number="'+k+'"]').textContent=m[k];
     $('[data-minus="'+k+'"]').disabled=m[k]===1;
     $('[data-plus="'+k+'"]').disabled=m[k]===A.limit[k];
   }
   $('.af-total').textContent='Plan · '+fact(m)+unit(A.cells(m));
   $('.af-total').classList.toggle('af-over',A.cells(m)>budget);
 }
 function help(){
   stop();clue=!clue;
   if(clue)check?.('help');
   hint.setAttribute('aria-pressed',String(clue));
   notice.textContent=!clue?'':A.mode(m)==='fit'?'Match one row first. Then check the rows below it.':
    'The gold band shows one row. Count by rows.';
   draw();
 }
 hint.onclick=help;
 function type(k){
   if(A.mode(m)!=='count')return;
   stop();A.key(m,k);write(m);
   $('#shieldAnswer').textContent=m.digits||'?';notice.textContent='';
 }
 function adjust(k,d){
   stop();A.adjust(m,k,d);write(m);notice.textContent='';draw();
 }
 function submit(){
   stop();
   if(A.mode(m)==='safe'){if(replay)replay();else leave?.();return}
   const answered=A.mode(m)==='fit'||(A.mode(m)==='count'&&m.digits);
   const why=A.test(m);
   if(answered)check?.(why?'wrong':'correct');
   write(m,!why);
   if(why){notice.textContent=why;return}
   clue=false;render();
 }
 send.onclick=submit;
 function keypad(){
   work.innerHTML='<div class="sr-equation"><label for="shieldAnswer">Cells</label><output id="shieldAnswer">'+(m.digits||'?')+'</output></div><div class="sr-grid numberPad"></div>';
   for(const k of ['1','2','3','4','5','6','7','8','9','back','0','clear']){
     const b=window.document.createElement('button');
     b.type='button';b.dataset.unit=k;
     b.textContent=k==='back'?'⌫':k==='clear'?'Clear':k;
     if(k==='back')b.setAttribute('aria-label','Erase one digit');
     b.onclick=()=>type(k);$('.numberPad').append(b);
   }
 }
 function controls(){
   work.innerHTML='<div class="af-controls"></div><div class="af-total" role="status"></div>';
   for(const [k,name] of [['rows','Rows'],['width','Cells in each row']]){
     const row=window.document.createElement('div');
     row.innerHTML='<span>'+name+'</span><button type="button" aria-label="Decrease '+name.toLowerCase()+'" data-minus="'+k+'">−</button><output aria-label="'+name+'" data-number="'+k+'"></output><button type="button" aria-label="Increase '+name.toLowerCase()+'" data-plus="'+k+'">+</button>';
     row.querySelector('[data-minus]').onclick=()=>adjust(k,-1);
     row.querySelector('[data-plus]').onclick=()=>adjust(k,1);
     $('.af-controls').append(row);
   }
 }
 function summary(){
   const mini=f=>'<div><div class="af-mini" style="--wide:'+f.width+'">'+
     '<i></i>'.repeat(A.cells(f))+'</div>'+fact(f)+'</div>';
   work.innerHTML='<div class="af-history">'+waves.slice(0,2).map(f=>'<span>'+fact(f)+'</span>').join('')+
     '</div><div class="af-compare">'+waves.slice(2).map(mini).join('')+'</div>';
 }
 function render(){
   const f=A.field(m),state=A.mode(m),safe=state==='safe',held=state==='held',fit=state==='fit';
   root.dataset.wave=state;
   hint.hidden=held||safe;hint.setAttribute('aria-pressed','false');
   $('.af-line strong').textContent='Wave '+(waves.indexOf(f)+1)+' of '+waves.length;
   $('.af-line span').textContent=safe?'Ship safe':held?'Shield held!':fit?budget+' cells ready':'Shield off';
   notice.textContent='';work.replaceChildren();
   send.hidden=safe&&!replay;
   if(safe){
     intro.textContent='You stopped all four waves!';
     prompt.textContent='Two shapes. The same '+budget+' cells.';
     summary();send.textContent='Try again';
   }else if(held){
     intro.textContent=countText(f)+' One cell for each rock.';
     prompt.textContent='You stopped '+A.cells(f)+' rocks!';
     work.innerHTML='<div class="sr-result">'+fact(f)+'</div>';
     send.textContent='Next wave';
   }else if(fit){
     intro.textContent='The last wave has longer rows.';
     prompt.textContent='Use all '+budget+' cells. Cover every rock.';
     controls();send.textContent='Test shield';
     if(m.digits)notice.textContent='Your earlier total was '+Number(m.digits)+'. Now make the rows fit.';
   }else{
     intro.textContent='One shield cell stops one rock.';
     prompt.textContent='How many cells do you need?';
     keypad();send.textContent='Charge';
   }
   draw();requestAnimationFrame(()=>{if(root.isConnected)root.focus({preventScroll:true})});
 }
 root.onkeydown=e=>{
   if(e.altKey||e.metaKey||e.ctrlKey)return;
   if(e.key==='Enter'&&e.target===root&&A.mode(m)!=='safe'){e.preventDefault();e.stopPropagation();submit();return}
   if(A.mode(m)==='count'&&(/^\d$/.test(e.key)||e.key==='Backspace')){
     e.preventDefault();e.stopPropagation();type(e.key==='Backspace'?'back':e.key);
   }
 };
 render();return stop;
}

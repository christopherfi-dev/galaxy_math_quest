function mountCargo(root,m,{write,leave,replay,check,course,manifest: C=CargoLift}){
 const $=q=>root.querySelector(q);
 const audio=window.speechSynthesis,stop=()=>audio?.cancel();
 const make=(parent,text,action)=>{
   const b=window.document.createElement('button');
   b.type='button';b.textContent=text;b.onclick=action;parent.append(b);return b;
 };
 root.tabIndex=-1;root.className='sr cl';
 root.innerHTML=`<header><h2>Cargo lift</h2>
 <button type="button" class="sr-voice" aria-label="Read to me"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path d="M3 9H7L12 5V19L7 15H3Z" fill="currentColor"/><path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/></svg></button>
 <button type="button" class="cl-help">Help</button></header>
 <div class="sr-info"><p></p><h3></h3></div>
 <div class="sr-display"><div class="cl-rack"></div><div class="cl-swap"></div></div>
 <div class="sr-work"><div class="sr-equation"><label for="cl-total">My total</label><output id="cl-total"></output> tons</div><div class="sr-grid"></div></div>
 <p role="status" class="sr-feedback"></p>
 <div class="sr-actions"><button type="button" class="sr-exit">Leave</button><button type="button" class="sr-main">Weigh</button></div>`;
 const notice=$('.sr-feedback'),swap=$('.cl-swap'),intro=$('.sr-info p'),prompt=$('h3');
 const hint=$('.cl-help'),voice=$('.sr-voice'),send=$('.sr-main');
 $('.sr-exit').hidden=!leave;
 $('.sr-exit').onclick=()=>{stop();leave?.()};
 function render(message=''){
   const a=C.diff(m),done=m.loaded,full=m.load.length===C.capacity;
   root.dataset.done=String(done);
   const missing=C.required.filter(i=>!m.load.includes(i));
   intro.textContent=done?'The spare parts and power cells are on your ship. Voltara can repair its power tower when you arrive.':
     'Spare parts fix Voltara’s power tower. Power cells start it again.';
   prompt.textContent=done?'Cargo Load passed! Power Bay is open.':'You must load both ★ crates. 7 crates in all, exactly 30 tons.';
   for(const b of root.querySelectorAll('[data-crate]')){
     const i=Number(b.dataset.crate),aboard=m.load.includes(i);
     b.disabled=done;b.setAttribute('aria-pressed',String(aboard));
     const [name,weight]=C.crates[i];
     b.setAttribute('aria-label',(done?'':aboard?'Take off ':'Load ')+(C.required.includes(i)?'starred ':'')+name+', '+weight+' tons');
   }
   $('.cl-count').innerHTML='<span>'+(done?'Sent':'On lift')+'</span><b>'+m.load.length+' / 7</b>';
   swap.classList.toggle('cl-change',!!a);
   if(done)swap.textContent='7 crates · 30 tons'+(course?' · Navigation '+course.count()+' of 3 tasks complete':'');
   else if(missing.length){
     const need=missing.length===2?'both starred crates':C.crates[missing[0]][0].toLowerCase();
     swap.textContent=(full?'Swap in ':'Still needed · ')+need+'.';
   }
   else if(a){
     // Only a previously checked load can anchor the comparison.
     const terms=(a.off?' − '+a.off:'')+(a.on?' + '+a.on:'');
     swap.textContent=terms?'New load · '+a.before+terms+' = ?':'Last load · '+a.before+' tons';
   }else swap.textContent=full?'Add the weights on the lift.':'Both stars aboard! Add '+(C.capacity-m.load.length)+' more.';
   notice.textContent=message;
   $('#cl-total').textContent=m.total||'?';
   hint.hidden=done;
   $('.sr-exit').hidden=!leave||done;
   send.textContent=!done?'Weigh':replay?'Try again':course.pending()?'Collect my battle card':'Back to the room';
   $('.sr-work').hidden=done;
 }
 function type(k){
   if(m.loaded)return;
   stop();C.key(m,k);render();write(m);
 }
 function submit(){
   stop();
   if(m.loaded){(replay||leave)?.();return}
   const result=C.weigh(m);
   if(C.full(m.load)&&m.total)check?.(m.measured&&C.tons(m.load)===Number(m.total)?'correct':'wrong');
   write(m);render(result);
   if(m.loaded)send.focus({preventScroll:true});
 }
 C.crates.forEach(([name,weight],i)=>{
   const b=make($('.cl-rack'),'',()=>{
     stop();const msg=C.toggle(m,i);render(msg);write(m);
   });
   b.dataset.crate=i;
   if(C.required.includes(i))b.classList.add('cl-required');
   b.innerHTML=cargoCrate(i)+'<span>'+name+'</span><b>'+(C.required.includes(i)?'<em>★</em> ':'')+weight+' tons</b><i aria-hidden="true">✓</i>';
 });
 const count=window.document.createElement('div');
 count.className='cl-count';$('.cl-rack').append(count);
 for(const k of ['1','2','3','4','5','6','7','8','9','back','0','clear']){
   const b=make($('.sr-grid'),k==='back'?'⌫':k==='clear'?'Clear':k,()=>type(k));
   b.dataset.unit=k;
   if(k==='back')b.setAttribute('aria-label','Erase one digit');
 }
 send.onclick=submit;
 hint.onclick=()=>{
   stop();
   check?.('help');
   const a=C.diff(m);
   notice.textContent=!C.full(m.load)?'Tap both stars and five others. Tap again to take a crate off.':
    a&&(a.off||a.on)?'Subtract what came off. Add what went on.':
    a?'Try a swap. You may need more than one.':'Add the checked weights. Look for pairs that make 10.';
 };
 voice.hidden=!audio||!window.SpeechSynthesisUtterance;
 voice.onclick=()=>{
   stop();
   const a=C.diff(m),n=m.load.length;
   const count=m.loaded?'':`You have ${n} ${n===1?'crate':'crates'} on the lift.`;
   const change=a&&(a.off||a.on)&&!m.loaded&&(n<C.capacity||C.full(m.load))?
     a.before+' tons'+(a.off?' minus '+a.off:'')+(a.on?' plus '+a.on:'')+'. How many tons now?':swap.textContent;
   const words=[intro.textContent,prompt.textContent.replace('★','starred'),count,change,notice.textContent].join(' ');
   const line=new SpeechSynthesisUtterance(words);
   line.lang='en';line.rate=.88;audio.speak(line);
 };
 root.onkeydown=e=>{
   if(e.altKey||e.metaKey||e.ctrlKey||m.loaded)return;
   if(e.key==='Enter'&&e.target===root){e.preventDefault();e.stopPropagation();submit();return}
   if(/^\d$/.test(e.key)||e.key==='Backspace'){
     e.preventDefault();e.stopPropagation();type(e.key==='Backspace'?'back':e.key);
   }
 };
 render();
 requestAnimationFrame(()=>{if(root.isConnected)root.focus({preventScroll:true})});
 return stop;
}

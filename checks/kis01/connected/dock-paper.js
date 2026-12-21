// Both ends of the clue use the same seal as the small drawings in the dock.
// Opening the paper never gates the locker or changes a cadet's progress.
function moonSeal(){
 const seal=document.createElement('span');
 seal.className='moon-seal';
 seal.innerHTML='<svg viewBox="0 0 60 60" role="img" aria-label="A yellow moon"><circle cx="30" cy="30" r="28" fill="#17426a" stroke="#e6a84a" stroke-width="3"/><path d="M33 10A20 20 0 1 0 50 36A19 19 0 0 1 33 10" fill="#ffda69"/></svg>';
 return seal;
}
function readDockPaper(){
 say('For the next cadet');
 const paper=document.createElement('div');
 paper.className='dock-paper';
 paper.textContent='I left you a surprise in my locker. I used the number of boxes stacked by the wall as my code.';
 $('msg').prepend(moonSeal());
 panel().append(paper);
}
function moonLocker(){
 // Keep the original item offer, including leaving the magnet and returning.
 if(s.open)return touch('locker');
 say('What’s the secret code?');
 $('msg').prepend(moonSeal());
 const field=document.createElement('input');
 field.inputMode='numeric';field.maxLength=2;
 field.setAttribute('aria-label','Moon locker code, one or two digits');
 field.className='moon-code';panel().append(field);
 const unlock=()=>{
   const digits=field.value.trim();
   if(!/^[0-9]{1,2}$/.test(digits))return say('The lock needs one or two digits.',[['Try again',moonLocker],leave]);
   if(Number(digits)!==s.stackRows*s.stackAcross)return say('The door stays shut. A yellow moon shines above the lock.',[['Try again',moonLocker],leave]);
   s.open=true;
   lines=[...lines.slice(-3),{text:'Click! The moon locker opens.'}];drawLog();
   show();touch('locker');
 };
 field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();present(unlock)}};
 button('Open',unlock,undefined,true);button('Leave',idle);
}

// The guest supplies its existing numbers and selections. This view never
// changes access to a room, a ship part, the target wall or a launch control.
function mountRange(root,grid,{write,leave,newCode}){
 const speaker=window.speechSynthesis;
 const stop=()=>speaker?.cancel();
 const get=selector=>root.querySelector(selector);
 const prompt='Light all the odd numbers to unlock both practice cannons.';
 const firstTip='Tap again to turn a light off.';
 let help=false;
 root.className='kis-range';
 root.innerHTML=`<header><h2>Nia’s cannon test</h2>
  <button type="button" class="rangeRead" aria-label="Read to me" title="Read to me">
   <svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" stroke-linejoin="round"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/></svg>
  </button><button type="button" class="rangeHelp">Help</button></header>
  <div class="rangeWindow"></div>
  <p class="rangeGoal"></p>
  <div id="numbers" role="group" aria-label="Cannon lock"></div>
  <section class="pairLesson" hidden></section>
  <p class="rangeNotice" role="status" aria-live="polite"></p>
  <div class="rangeActions"><button type="button" class="rangeExit"></button>
  <button type="button" class="rangeTry"></button></div>`;
 const tiles=get('#numbers'),lesson=get('.pairLesson'),read=get('.rangeRead'),explain=get('.rangeHelp'),
  screen=get('.rangeWindow'),goal=get('.rangeGoal'),notice=get('.rangeNotice'),go=get('.rangeTry'),back=get('.rangeExit');

 function showRange(shot=false){
   screen.innerHTML=rangePicture(grid,false,shot);
   goal.textContent=grid.open?(grid.tested?'Both cannons hit their targets.':'You found the V! The lock is open.'):prompt;
   notice.textContent=grid.open?(grid.tested?'Nia’s test is complete.':'Want to try a test shot?'):firstTip;
   notice.classList.remove('checkAgain');
   go.textContent=grid.open?(grid.tested?'Test again':'Test cannons'):'Try the lock';
   explain.hidden=grid.open;
   back.textContent=leave?'Back to Launch Bay':'New code';
   back.hidden=!leave&&!grid.open;
 }
 const buttons=grid.nums.map((number,i)=>{
   const b=window.document.createElement('button');
   b.type='button';b.textContent=number;
   b.onclick=()=>{
     if(help||grid.open)return;
     const k=grid.lit.indexOf(i);
     if(k<0)grid.lit.push(i);else grid.lit.splice(k,1);
     b.setAttribute('aria-pressed',k<0);
     notice.classList.remove('checkAgain');
     notice.textContent=firstTip;
     write(grid);
   };
   tiles.append(b);
   return b;
 });
 function showLights(){
   buttons.forEach((b,i)=>{
     b.disabled=grid.open;
     b.setAttribute('aria-pressed',grid.lit.includes(i));
     b.classList.toggle('sign',grid.open&&signCells.includes(i));
   });
 }
 function example(n){
   const pairs=Array.from({length:3},()=>'<span class="rangePair"><i></i><i></i></span>').join('');
   return `<div class="pairExample"><strong>${n}</strong>${pairs}${n===7?'<i class="single"></i>':''}<b>${n===7?'Odd':'Even'}</b></div>`;
 }
 function showHelp(on){
   help=on;stop();
   tiles.hidden=on;lesson.hidden=!on;
   explain.hidden=on;
   if(on){
     goal.textContent='Can you put them in pairs?';
     lesson.innerHTML=example(6)+'<p>6 makes 3 pairs.</p>'+example(7)+
       '<p>7 makes 3 pairs with 1 left over.</p><p>Look at the last digit. <strong>12<em>7</em></strong> ends in <strong>7</strong>, so it is odd.</p>';
     notice.textContent='Leave the even numbers dark.';
     notice.classList.remove('checkAgain');
     go.textContent='Back to numbers';go.focus({preventScroll:true});
   }else{
     showRange();explain.focus({preventScroll:true});
   }
 }
 explain.onclick=()=>showHelp(true);
 back.onclick=()=>{stop();if(leave)leave();else if(grid.open)newCode()};
 read.hidden=!speaker||!window.SpeechSynthesisUtterance;
 read.onclick=()=>{
   stop();
   const words=help?'Six makes three pairs. Six is even. Seven has one left over. Seven is odd. Look at the last digit. One hundred and twenty-seven ends in seven, so it is odd.':
     goal.textContent+' '+notice.textContent;
   const voice=new SpeechSynthesisUtterance(words);
   voice.lang='en';voice.rate=.9;speaker.speak(voice);
 };
 go.onclick=()=>{
   stop();
   if(help)return showHelp(false);
   if(grid.open){
     grid.tested=true;
     showRange(true);write(grid,true);
     return;
   }
   const {even,dark}=lockGaps(grid);
   if(even||dark){
     const report=(n,kind,state)=>n?n+' '+kind+' '+(n===1?'number is ':'numbers are ')+state+'.':'';
     notice.textContent=grid.lit.length?[report(even,'even','on'),report(dark,'odd','off')].filter(Boolean).join(' '):'Tap an odd number to light it up.';
     notice.classList.add('checkAgain');
     return;
   }
   grid.open=true;
   showLights();showRange();write(grid,true);
 };
 showLights();showRange();
 return stop;
}

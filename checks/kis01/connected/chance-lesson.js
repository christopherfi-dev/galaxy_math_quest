// The draw preview and the lesson show the same ten tokens, in the same slots.
function chanceTokenColours(bag){
 const colours=['red','green','blue','gold'].flatMap((colour,i)=>Array(bag[i]).fill(colour));
 return [2,8,0,3,6,7,4,5,9,1].map(i=>colours[i]);
}

function chanceTokenIcon(colour){
 const [face,rim,shine,stamp]={
   red:['#ff6454','#a22d36','#ffb293','M40 19L61 54H19Z'],
   green:['#48db87','#107061','#baffcc','M20 38L30 21H50L60 38L50 55H30Z'],
   blue:['#7fd3ff','#285da7','#d8ffff','M40 16L60 38L40 60L20 38Z'],
   gold:['#ffd25e','#b96516','#fff8ba','M40 15L47 30L64 32L51 44L55 60L40 51L25 60L29 44L16 32L33 30Z']
 }[colour];
 return `<svg width="80" height="80" viewBox="0 0 80 80" aria-hidden="true" stroke-linejoin="round">
   <circle cx="40" cy="43" r="36" fill="${rim}" stroke="#061629" stroke-width="3"/>
   <circle cx="40" cy="38" r="35" fill="${face}" stroke="${shine}" stroke-width="2"/>
   <circle cx="40" cy="38" r="32" fill="none" stroke="${rim}" stroke-width="5" stroke-dasharray="4.37 8.2" opacity=".62"/>
   <circle cx="40" cy="38" r="27" fill="none" stroke="${rim}" stroke-width="2"/>
   <path d="M17 18Q25 8 39 8" stroke="white" stroke-width="3" stroke-linecap="round" opacity=".9" fill="none"/>
   <path d="${stamp}" fill="${shine}" transform="translate(0 3)"/>
   <path d="${stamp}" fill="#0c2843" stroke="${rim}" stroke-width="1.4"/>
 </svg>`;
}

// Only the owner of the choice can save a bonus or draw a shield.
function mountChanceLesson(root,bag,onSuccess,onLeave){
 const colours=chanceTokenColours(bag), gold=bag[3], total=colours.length;
 const swap=Math.min(bag[0],2), newGold=gold+swap;
 const shapes={red:'triangle',green:'hexagon',blue:'diamond',gold:'star'};
 const board=root.ownerDocument.createElement('div');
 board.className='chance-lesson';
 board.dataset.step='fraction';
 board.innerHTML=`
  <div class="chance-board">
    <div class="chance-story">Each token has the same chance in your Shield draw.</div>
    <div class="chance-tray" role="group" aria-label="Mark tokens as you count">
      ${colours.map(colour=>`
        <button type="button" data-token="${colour}" aria-label="${colour} ${shapes[colour]}" aria-pressed="false">
         ${chanceTokenIcon(colour)}
        </button>`).join('')}
    </div>
    <div class="chance-question">What fraction are gold stars?</div>
    <div class="chance-answer">
      <button type="button" data-field="gold"><strong></strong> Gold</button>
      <span>out of</span>
      <button type="button" data-field="total"><strong></strong> Total</button>
      <button type="button" data-action="erase" aria-label="Erase last digit">
       <svg width="27" height="22" viewBox="0 0 27 22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">
        <path d="M1.5 11L9 2H25V20H9ZM12 7L20 15M20 7L12 15"/>
       </svg>
      </button>
    </div>
    <div class="chance-feedback" role="status" aria-atomic="true"></div>
    <div class="chance-pad" role="group" aria-label="Number pad">
      ${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button type="button" data-key="${n}">${n}</button>`).join('')}
    </div>
    <div class="chance-tools">
      <button type="button" data-action="leave">Go back</button>
      <button type="button" data-action="hint">Hint</button>
      <button type="button" data-action="check">Check</button>
    </div>
  </div>`;
 root.replaceChildren(board);
 const find=q=>board.querySelector(q);
 const answer=find('.chance-answer'), feedback=find('.chance-feedback');
 const values={gold:'',total:'',percent:''};
 const labels={gold:'Gold',total:'Total',percent:'Chance of gold'};
 let active='gold', replace=false, done=false;

 function show(){
   answer.querySelectorAll('[data-field]').forEach(button=>{
     const key=button.dataset.field, value=values[key];
     button.setAttribute('aria-pressed',String(key===active));
     button.setAttribute('aria-label',labels[key]+', '+(value?value+(key==='percent'?' percent':''):'blank'));
     button.querySelector('strong').textContent=value||'?';
   });
 }
 function select(key,message){
   active=key;
   replace=true;
   feedback.textContent=message;
   show();
 }
 function type(digit){
   const previous=values[active];
   let value;
   if(digit==='erase')value=previous.slice(0,-1);
   else if(replace||previous==='0')value=digit;
   else value=previous+digit;
   if(value.length>(active==='percent'?3:2)){
     feedback.textContent='Tap the box to start again.';
     return;
   }
   replace=false;
   values[active]=value;
   show();
   const other=active==='gold'?'total':'gold';
   const prompt=active!=='percent'&&value&&!values[other]?' Tap '+labels[other]+' next.':'';
   feedback.textContent=labels[active]+' '+(value||'blank')+(active==='percent'&&value?'%':'')+'.'+prompt;
 }
 function changeTray(){
   board.dataset.step='percent';
   const praise=`Yes! ${gold} out of ${total} is ${gold*10}%.`;
   const news=swap===1?'I turned one red token gold!':'I turned two red tokens gold!';
   find('.chance-story').innerHTML=`<strong>${praise}</strong> ${news}`;
   let remaining=swap;
   for(const token of board.querySelectorAll('[data-token]')){
     token.setAttribute('aria-pressed','false');
     if(token.dataset.token!=='red'||!remaining)continue;
     remaining--;
     token.dataset.token='gold';
     token.dataset.changed='';
     token.setAttribute('aria-label','Gold star, was a red triangle');
     token.innerHTML=chanceTokenIcon('gold')+chanceTokenIcon('red');
   }
   const question='What’s the chance of gold now?';
   find('.chance-question').textContent=question;
   answer.querySelector('[data-field="gold"]').remove();
   answer.querySelector('span').remove();
   const percent=answer.querySelector('[data-field="total"]');
   percent.dataset.field='percent';
   percent.innerHTML='Gold <strong></strong>%';
   select('percent','Give your answer as a percent.');
   // Announce the changed tray, including the old chance, without giving the new one.
   percent.setAttribute('aria-description',praise+' '+news+' '+question);
   percent.focus();
 }
 function check(){
   if(active==='percent'){
     if(values.percent==='')return select('percent','What percent is gold now?');
     if(values.percent===String(newGold))
       return select('percent','Yes, that’s how many stars. What percent is that?');
     if(values.percent!==String(newGold*10))
       return select('percent','Try again. Count all the stars, even the new ones.');
     done=true;
     onSuccess();
     return;
   }
   if(values.gold==='')return select('gold','How many gold stars do you see?');
   if(values.total==='')return select('total','How many tokens are there in all?');
   if(values.gold!==String(gold))return select('gold','Try Gold again. Count just the stars.');
   if(values.total!==String(total)){
     // Make a fresh entry visible, preserving the child's star marks and numerator.
     values.total='';
     return select('total','Try Total again. Count both rows. Type the whole number.');
   }
   changeTray();
 }
 board.onclick=event=>{
   const button=event.target.closest('button');
   if(!button||done)return;
   const {token,field,key,action}=button.dataset;
   if(token){
     const marked=button.getAttribute('aria-pressed')!=='true';
     button.setAttribute('aria-pressed',String(marked));
     feedback.textContent=`${token[0].toUpperCase()+token.slice(1)} ${shapes[token]} ${marked?'marked':'unmarked'}.`;
   }else if(field)select(field,'Enter '+labels[field].toLowerCase()+'.');
   else if(key!==undefined)type(key);
   else if(action==='erase')type('erase');
   else if(action==='hint')feedback.textContent=active==='percent'?
     '1 out of 10 is 10%. Count by tens for the gold stars.':
     'Count stars for Gold. Count both rows for Total.';
   else if(action==='check')check();
   else if(action==='leave'){
     done=true;
     onLeave();
   }
 };
 select('gold','Tap a token to mark it as you count.');
}

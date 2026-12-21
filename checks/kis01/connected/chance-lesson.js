// The draw preview and the lesson show the same ten cards, in the same slots.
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
 // The KIS draw cards have white borders and a rainbow shine on gold.
 return `<svg width="80" height="112" viewBox="0 0 80 112" aria-hidden="true" stroke-linejoin="round">
   <rect x="3" y="3" width="74" height="106" rx="10" fill="${face}" stroke="#f8fcff" stroke-width="4"/>
   <path d="M6 40V13Q6 6 13 6H61Z" fill="${shine}"/>
   <path d="M74 73V99Q74 106 67 106H19Z" fill="${rim}" opacity=".39"/>
   ${colour==='gold'?'<path d="M6 81L74 35V51L6 97Z" fill="#ff9db0"/><path d="M7 98L74 52V67L17 106H13Q7 106 7 98Z" fill="#9fd3ff"/>':''}
   <rect x="10" y="10" width="60" height="92" rx="5" fill="none" stroke="${rim}" stroke-width="2"/>
   <path d="M17 22V17H27M53 95H63V90" fill="none" stroke="#0c2843" stroke-width="3" stroke-linecap="round"/>
   <path d="${stamp}" transform="translate(0 18)" fill="#0c2843" stroke="${shine}" stroke-width="3"/>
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
    <div class="chance-story">In a Lucky Draw, each of these ten cards has the same chance.</div>
    <div class="chance-tray" role="group" aria-label="Mark cards as you count">
      ${colours.map(colour=>`
        <button type="button" data-token="${colour}" aria-label="${colour} ${shapes[colour]}" aria-pressed="false">
         ${chanceTokenIcon(colour)}
        </button>`).join('')}
    </div>
    <div class="chance-question">What fraction of these cards are gold?</div>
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
      <button type="button" data-action="leave">Back to shields</button>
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
   // The challenge is only available with red and gold in the ten cards.
   // Gold is always a single digit. Either box can still be edited directly.
   if(digit==='erase'&&active==='total'&&!values.total&&values.gold)active='gold';
   const previous=values[active];
   let value;
   if(digit==='erase')value=previous.slice(0,-1);
   else if(replace||previous==='0')value=digit;
   else value=previous+digit;
   if(value.length>(active==='percent'?3:2)){
     feedback.textContent='Tap a number to change it. Then type a new one.';
     return;
   }
   replace=false;
   values[active]=value;
   if(active==='gold'&&value&&!values.total){
     select('total',value+' gold. How many cards in all?');
     return;
   }
   show();
   const other=active==='gold'?'total':'gold';
   const prompt=active!=='percent'&&value&&!values[other]?' Tap '+labels[other]+' next.':'';
   feedback.textContent=labels[active]+' '+(value||'blank')+(active==='percent'&&value?'%':'')+'.'+prompt;
 }
 function example(equal=false){
   board.dataset.step='example';
   find('.chance-story').textContent=equal?
     'Yes! '+values.gold+' out of '+values.total+' is the same chance. Here are our cards.':
     'Yes! Here’s your chance of gold.';
   find('.chance-question').innerHTML=`<div class="chance-equation"><span>${gold} out of ${total}</span> = <strong>${gold*10}%</strong></div>`;
   feedback.textContent='10 cards make 100%. Each card is worth 10%.';
   const turn=root.ownerDocument.createElement('button');
   turn.type='button';
   turn.dataset.action='turn';
   turn.textContent=swap===1?'Turn 1 red card gold':'Turn 2 red cards gold';
   turn.setAttribute('aria-description',`${gold} out of ${total} equals ${gold*10} percent.`);
   find('.chance-tools').append(turn);
   turn.focus();
 }
 function changeTray(){
   board.dataset.step='percent';
   const before=root.ownerDocument.createElement('small');
   before.textContent='Before ';
   find('.chance-equation span').prepend(before);
   find('[data-action="turn"]').remove();
   const question='What percent of the cards are gold now?';
   find('.chance-story').textContent=question;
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
   answer.querySelector('[data-field="gold"]').remove();
   answer.querySelector('span').outerHTML='<span>Gold now</span> = ';
   const percent=answer.querySelector('[data-field="total"]');
   percent.dataset.field='percent';
   percent.innerHTML='<strong></strong>%';
   select('percent','Get it right to keep the new chances.');
   // Announce the changed tray, including the old chance, without giving the new one.
   percent.setAttribute('aria-description',`Before, ${gold} out of ${total} was ${gold*10} percent. ${question}`);
   percent.focus();
 }
 function check(){
   if(active==='percent'){
     if(values.percent==='')return select('percent','What percent is gold now?');
     if(values.percent===String(newGold))
       return select('percent','Yes, that’s how many stars. What percent is that?');
     if(values.percent!==String(newGold*10))
       return select('percent','Count all the gold cards. Each one is worth 10%.');
     done=true;
     onSuccess();
     return;
   }
   if(values.gold==='')return select('gold','How many gold stars do you see?');
   if(values.total==='')return select('total','How many cards are there in all?');
   if(Number(values.total)>0&&values.total!==String(total)&&Number(values.gold)*total===Number(values.total)*gold)return example(true);
   if(values.gold!==String(gold))return select('gold','Try Gold again. Count just the stars.');
   if(values.total!==String(total)){
     // Make a fresh entry visible, preserving the child's star marks and numerator.
     values.total='';
     return select('total','Try Total again. Count all the cards in both rows.');
   }
   example();
 }
 board.onclick=event=>{
   const button=event.target.closest('button');
   if(!button||done)return;
   const {token,field,key,action}=button.dataset;
   if(board.dataset.step==='example'&&action!=='leave'&&!token){
     if(action==='turn')changeTray();
     return;
   }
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
 select('gold','You can tap each card as you count.');
}

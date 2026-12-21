// Rae reads the same saved choice as My ship. Looking at a shield never chooses it.
function showCoach(api){
 const page=window.document;
 if(page.getElementById('coach'))return;
 const parts=PVER.Shield, colours=['red','green','blue','gold'];
 const panel=page.createElement('dialog');
 panel.id='coach';
 panel.setAttribute('aria-labelledby','coach-title');
 const find=q=>panel.querySelector(q);
 const action=(name,fn)=>{find('[data-coach="'+name+'"]').onclick=fn};
 const key='<span class="rae-key">HP = health points · AP = attack points</span>';
 const stats=i=>`<span class="rae-stats">${parts[i][1]} HP <span>·</span> ${parts[i][2]} AP</span>`;
 const button=(name,label)=>`<button type="button" data-coach="${name}">${label}</button>`;
 function screen(stage,title,html){
   panel.dataset.stage=stage;
   panel.innerHTML=`
    <div class="rae-head">
     <img alt="">
     <div><span>Coach Rae${stage==='choose'?' · 3 of 3 <span class="rae-wide">activities </span>complete':''}</span>
      <h2 id="coach-title" tabindex="-1" autofocus>${title}</h2></div>
     ${stage==='added'?'':button('later','Later')}
    </div>${html}`;
   find('.rae-head img').src=api.portrait||roomArt.cadet_6_front;
   if(stage!=='added')action('later',()=>panel.close());
   if(panel.open)find('#coach-title').focus({preventScroll:true});
   panel.scrollTop=0;
 }
 function tray(bag,remaining){
   // Preserve the exact slots that changed in Rae’s lesson.
   const tokens=chanceTokenColours(bag).map(c=>{
     if(c!=='red'||!remaining)return c;
     remaining--;
     return 'gold';
   });
   return `<div class="rae-bag">
    <svg aria-hidden="true" viewBox="0 0 240 152" preserveAspectRatio="none">
     <path d="M58 35L37 7Q42 0 76 7Q103 13 116 6Q124 1 152 8Q170 12 204 5L184 35Q234 56 236 112Q240 149 197 149H42Q1 149 4 112Q7 56 58 35Z"
      fill="#724336" stroke="#efbc75" stroke-width="4" stroke-linejoin="round"/>
     <path d="M58 35L19 73Q40 57 75 43L64 34 52 9ZM184 35L224 73Q200 55 165 44L176 34 186 9ZM90 35L99 13 104 35 96 47ZM133 35L144 9 152 35 149 45Z" fill="#b57947"/>
     <path d="M56 32Q120 44 184 32Q205 20 204 35T186 34Q199 41 207 54" stroke="#ffd583" stroke-width="6" stroke-linecap="round" fill="none"/>
    </svg>
    <b>Draw bag</b>
    <div class="rae-tokens">${tokens.map(c=>`<span data-token="${colours.indexOf(c)}" role="img" aria-label="${c} token">${chanceTokenIcon(c)}</span>`).join('')}</div>
   </div>`;
 }
 function chances(bag){
   const outcomes=[];
   if(bag[0])outcomes.push('weaker');
   if(bag[1])outcomes.push('the same');
   if(bag[2]||bag[3])outcomes.push('stronger');
   const last=outcomes.pop();
   return outcomes.length?outcomes.join(', ')+' or '+last:last;
 }
 function choose({bag,boosted,canBoost,changed=2,originalBag}){
   const swap=(boosted?changed:Math.min(2,bag[0]))===1?'1 red token':'2 red tokens';
   const offer=boosted&&!bag[0]&&bag[1]&&(bag[2]||bag[3])?
     'No red left! You can draw <b>Standard</b> or a stronger shield. You can still take Standard.':
     'Take <b>Standard</b> for sure. Or draw a token. Your shield could be '+chances(bag)+'.';
   const bonus=boosted?`<div id="coach-bonus" role="status"><b>Nice work!</b> You turned ${swap} gold. Now ${bag[3]} out of 10 are gold. That’s a ${bag[3]*10}% chance for this Shield draw only.</div>`:
     canBoost?`<div class="rae-try">${button('challenge','Try a challenge')}<span>Turn ${swap} gold for this draw only.</span></div>`:'';
   screen('choose','You earned a shield!',`
    <div class="rae-rack">${parts.map(([name,hp,ap],i)=>`
     <button type="button" data-shield="${i}" style="--tier:${PTIER[i][1]}" aria-pressed="false"
      aria-label="Inspect ${name}, ${colours[i]}${bag[i]?'':', out of this draw'}, ${hp} health points, ${ap} attack points">
      <span class="rae-coin${bag[i]?'':' rae-none'}">${chanceTokenIcon(colours[i])}</span>
      ${exhibitIcon('Shield',i)}
      <strong>${name}</strong>${stats(i)}
     </button>`).join('')}</div>
    ${key}
    <div class="rae-read" role="status">Tap a shield to compare.</div>
    <div class="rae-offer">${boosted&&originalBag?tray(originalBag,changed):tray(bag)}
     <div>${offer}${bag[3]?' <strong>Gold gets you the Nova Shield!</strong>':''}</div>
    </div>
    ${bonus}
    <div class="rae-choices">${button('safe','Take Standard')}${button('draw','Lucky Draw')}</div>`);
   const cards=panel.querySelectorAll('[data-shield]');
   cards.forEach((card,i)=>{
     card.onclick=()=>{
       cards.forEach(other=>other.setAttribute('aria-pressed',String(other===card)));
       const delta=(a,b)=>a===b?'same':Math.abs(a-b)+(a>b?' more':' fewer');
       const [,hp,ap,info]=parts[i];
       const detail=i===3?'The strongest shield.':info;
       const [,h,a]=parts[1];
       const compare=i===1?'Guaranteed if you take Standard.':`${delta(hp,h)} HP, ${delta(ap,a)} AP vs Standard.`;
       find('.rae-read').textContent=(bag[i]?detail:'Out of this draw.')+' '+compare;
     };
   });
   if(canBoost&&!boosted)action('challenge',()=>{
     screen('lesson','Shield challenge','<section id="coach-lesson"></section>');
     mountChanceLesson(find('#coach-lesson'),bag.slice(),()=>{api.boost();resume()},resume);
   });
   for(const how of ['safe','draw'])action(how,()=>{api.choose(how);resume()});
 }
 function result({choice:{i,how},ship,added,count}){
   const [name,,,info]=parts[i];
   const title=added?'Shield added!':how==='draw'?`You drew ${colours[i]}!`:'You chose Standard!';
   screen(added?'added':'reveal',title,`
    <div class="rae-result" style="--tier:${PTIER[i][1]}">
     <div class="rae-sky">${exhibitIcon('Shield',i)}</div>
     <strong>${name}</strong>${stats(i)}${key}
     <div class="rae-message">${added?
       'You added the '+name+' to <b class="rae-ship"></b>! Your shield blocks rocks in space. You can repair damaged sections.':
       info+' I’ll keep this one for <b class="rae-ship"></b>.'}</div>
     ${added?`<div class="rae-count">${count} of 5 parts added</div>${button('done','Back to bay')}`:button('add','Add to my ship')}
    </div>`);
   find('.rae-ship').textContent=ship;
   if(added)action('done',()=>panel.close());
   else action('add',()=>{api.add();resume()});
 }
 function resume(){
   const state=api.state();
   if(state.choice)result(state);
   else choose(state);
 }
 panel.addEventListener('close',()=>{panel.remove();api.onClose?.()},{once:true});
 panel.addEventListener('keydown',e=>e.stopPropagation());
 resume();
 page.body.append(panel);
 panel.showModal();
}

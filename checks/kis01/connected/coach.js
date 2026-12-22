// Rae reads the same saved choice as My ship. Looking at a shield never chooses it.
function showCoach(api){
 const page=window.document;
 if(page.getElementById('coach'))return;
 const part=api.part||'Shield',engine=part==='Engine Core',weapons=part==='Weapons',nav=part==='Navigation',power=part==='Power';
 const noun=power?'Power Module':nav?'Navigator':weapons?'Weapons':engine?'engine':'shield';
 const parts=PVER[part], colours=['red','green','blue','gold'];
 const panel=page.createElement('dialog');
 let fitDraw;
 panel.id='coach';
 panel.setAttribute('aria-labelledby','coach-title');
 const find=q=>panel.querySelector(q);
 const action=(name,fn)=>{find('[data-coach="'+name+'"]').onclick=fn};
 const key='<span class="rae-key">In battle, HP helps you last longer. AP helps you hit harder.</span>';
 const stats=i=>`<span class="rae-stats">${parts[i][1]} HP <span>·</span> ${parts[i][2]} AP</span>`;
 const button=(name,label)=>`<button type="button" data-coach="${name}">${label}</button>`;
 function screen(stage,title,html){
   panel.dataset.stage=stage;
   panel.innerHTML=`
    <div class="rae-head">
     <img alt="">
     <div><span>${power?'Lamp Bot':nav?'Sal':weapons?'Nia':engine?'Pip':'Coach Rae'}${stage==='choose'?' · 3 of 3 <span class="rae-wide">tasks </span>complete':''}</span>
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
   return `<div class="rae-cards">${tokens.map(c=>`<span data-token="${colours.indexOf(c)}" role="img" aria-label="${c} card">${chanceTokenIcon(c)}</span>`).join('')}</div>`;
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
   const swap=(boosted?changed:Math.min(2,bag[0]))===1?'1 red card':'2 red cards';
   const offer=boosted&&!bag[0]&&bag[1]&&(bag[2]||bag[3])?
     'Take <b>Standard</b> or draw once for Standard or a stronger shield.':
     nav||power?'Take <b>Standard</b> or draw once. You might gain or lose HP or AP.':
     weapons?'Take <b>Standard</b> or draw once. Your weapon could be '+chances(bag)+'.':
     engine?'Take <b>Standard</b> or draw one card. You might gain HP but lose AP, or gain AP but lose HP.':
     'Take <b>Standard</b> or draw once. Your shield could be '+chances(bag)+'.';
   const bonus=boosted?`<div id="coach-bonus" role="status"><b>${bag[3]} out of 10 = ${bag[3]*10}% chance of gold.</b> ${10-bag[3]} cards aren’t gold.</div>`:
     canBoost?`<div class="rae-try">${button('challenge','Try a challenge')}<span>Finish to turn ${swap} gold for this draw only.</span></div>`:'';
   screen('choose',power?'Choose your Power Module':nav?'Choose your Navigator':weapons?'Choose your Weapons':engine?'Choose your Engine Core':api.atBay?'You earned a Shield Generator!':'You earned a shield!',`
    <div class="rae-rack">${parts.map(([name,hp,ap],i)=>`
     <button type="button" data-shield="${i}" style="--tier:${PTIER[i][1]}" aria-pressed="false"
      aria-label="Inspect ${name}, ${colours[i]}${bag[i]?'':', out of this draw'}, ${hp} health points, ${ap} attack points">
      <span class="rae-badge${bag[i]?'':' rae-none'}">${chanceTokenIcon(colours[i])}</span>
      ${exhibitIcon(part,i)}
      <strong>${name}</strong>${stats(i)}
     </button>`).join('')}</div>
    ${key}
    <div class="rae-read" role="status">Tap a ${power?'Power Module':nav?'Navigator':weapons?'weapon':engine?'core':'shield'} to compare. Choose once using the buttons below.</div>
    <div class="rae-offer">${boosted&&originalBag?tray(originalBag,changed):tray(bag)}
     <div>${offer}${bag[3]?' <strong>Gold wins the '+parts[3][0]+'.</strong>':''}</div>
    </div>
    ${bonus}
    <div class="rae-choices">${button('safe','Take Standard')}${button('draw','Lucky Draw')}</div>`);
   const cards=panel.querySelectorAll('[data-shield]');
   cards.forEach((card,i)=>{
     card.onclick=()=>{
       cards.forEach(other=>other.setAttribute('aria-pressed',String(other===card)));
       const delta=(a,b)=>a===b?'same':Math.abs(a-b)+(a>b?' more':' fewer');
       const [,hp,ap,info]=parts[i];
       const detail=i===3&&part==='Shield'?'The strongest shield.':info;
       const [,h,a]=parts[1];
       const compare=i===1?'Take Standard to get this one for sure.':`Compared with Standard, ${delta(hp,h)} HP and ${delta(ap,a)} AP.`;
       find('.rae-read').textContent=(bag[i]?detail:'This one is out of the draw.')+' '+compare;
     };
   });
   if(canBoost&&!boosted)action('challenge',()=>{
     screen('lesson','Shield challenge','<section id="coach-lesson"></section>');
     mountChanceLesson(find('#coach-lesson'),bag.slice(),()=>{api.boost();resume()},resume);
   });
   for(const how of ['safe','draw'])action(how,()=>{
     if(api.choose(how))reveal(api.state(),false);
   });
 }
 function reveal({choice,ship,added},returning,replay=false){
   const {i,how}=choice;
   const [name,hp,ap]=parts[i];
   panel.dataset.stage='reveal';
   panel.innerHTML=`<div class="rae-show"></div>
     <div id="pvcard" style="--tier:${PTIER[i][1]}" hidden>
       <div class="rae-outcome">${exhibitIcon(part,i)}
         <div><h2 id="coach-title" aria-live="polite" tabindex="-1"></h2>
           <div class="rae-battle">In a card battle · ${hp} HP · ${ap} AP</div>
         </div>
       </div>
       <div class="rae-destination">${added?'On':'Saved for'} <b class="rae-ship"></b>.${api.atBay&&!added?'<br>Tap your ship at the Arrival Dock to add this part.':''}</div>
       <div class="rae-place">${api.atBay?(how==='draw'?button('replay','Watch again'):'')+button('carry','Back to the bay'):button('later','Later')+button('add','Add to my ship')}</div>
     </div>`;
   panel.setAttribute('aria-label',how==='safe'?'Your '+noun:'Lucky Draw');
   panel.removeAttribute('aria-labelledby');
   panel.scrollTop=0;
   const stage=find('.rae-show');
   const result=find('#pvcard');
   find('.rae-ship').textContent=ship;
   if(api.atBay){
     action('carry',()=>panel.close());
     if(how==='draw')action('replay',()=>reveal(api.state(),false,true));
   }
   else{
     action('later',()=>panel.close());
     action('add',()=>{if(api.add())resume()});
   }
   const ready=()=>{
     if(!result.hidden)return;
     result.hidden=false;
     panel.removeAttribute('aria-label');
     panel.setAttribute('aria-labelledby','coach-title');
     find('#coach-title').textContent=name;
     if(choice.how==='draw'&&i===3&&!returning)find('#coach-title').setAttribute('aria-label','Gold! You got the '+name+'!');
     find('#coach-title').focus({preventScroll:true});
   };
   // Measure only when the dialog is visible. A resumed choice has no second spin.
   requestAnimationFrame(()=>{
     if(!stage.isConnected||!panel.open)return;
     playPartDraw(stage,part,choice,returning,ready,replay);
     // Fit the same live animation when mobile browser controls slide or
     // the phone rotates. Reopening a saved result here skipped the draw.
     const fx=stage.querySelector('#pvfx'),w=stage.clientWidth,h=stage.clientHeight;
     fx.style.width=w+'px';fx.style.height=h+'px';
     fitDraw?.disconnect();
     fitDraw=new ResizeObserver(()=>{
       const x=stage.clientWidth,y=stage.clientHeight;
       fx.style.transform='translate('+((x-w)/2)+'px,'+((y-h)/2)+'px) scale('+Math.min(x/w,y/h)+')';
     });
     fitDraw.observe(stage);
   });
 }
 function installed({choice:{i},ship,count}){
   const [name]=parts[i];
   screen('added',power?'Power Module added!':nav?'Navigator added!':weapons?'Weapons added!':engine?'Engine added!':'Shield added!',`
    <div class="rae-result" style="--tier:${PTIER[i][1]}">
     <div class="rae-sky">${exhibitIcon(part,i)}</div>
     <strong>${name}</strong>${stats(i)}${key}
     <div class="rae-message">You added the ${name} to <b class="rae-ship"></b>! ${power?'It powers your lights and radio.':nav?'It guides your ship to Voltara.':weapons?'Your cannons fire together.':engine?'It powers your engine.':'It blocks rocks in space.'} All five parts help your ship in card battles.</div>
     <div class="rae-count">${count} of 5 parts added</div>${button('done','Back to bay')}
    </div>`);
   find('.rae-ship').textContent=ship;
   action('done',()=>panel.close());
 }
 function resume(){
   const state=api.state();
   if(api.replay&&state.choice?.how==='draw')reveal(state,false,true);
   else if(state.added)installed(state);
   else if(state.choice)reveal(state,true);
   else choose(state);
 }
 panel.addEventListener('close',()=>{fitDraw?.disconnect();panel.remove();api.onClose?.()},{once:true});
 panel.addEventListener('keydown',e=>e.stopPropagation());
 resume();
 page.body.append(panel);
 panel.showModal();
}

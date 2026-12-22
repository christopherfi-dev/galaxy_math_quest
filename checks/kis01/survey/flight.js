function mountStarMap(parent,d,ship,persist,engineProgress){
 const R=GMQRoutes,art=routeSky(),doc=window.document;
 const box=doc.createElement('section');
 box.className='starPilot';parent.append(box);
 let guide=false,help=false,playing=false,stamp=0;
 function el(p,tag,cls,text=''){
   const v=doc.createElement(tag);
   v.className=cls;v.textContent=text;p.append(v);return v;
 }
 function button(p,cls,text,task,n){
   const k=el(p,'button',cls,text);k.type='button';
   k.dataset.flight=task+(n??'');k.onclick=()=>act(task,n);
   return k;
 }
 function points(n){return n+(n===1?' point':' points')}
 function pathName(i){return 'Path '+(i?'B':'A')}
 const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function cue(){
   if(d.phase==='home')return 'Add the three numbers on the right.';
   const route=R.selected(d);
   if(!route)return 'Follow one dotted line. Which stars will you pass?';
   return route.join(' + ')+' = ? '+(d.leg===2?'Limit 40.':'Count each star once.');
 }
 function explain(run){
   const entered=Number(R.answer(d)),route=R.selected(d);
   const total=route.reduce((a,b)=>a+b,0);
   if(entered===total&&total>R.limit)return entered+' is right! Try a cooler path.';
   if(run.result==='land')return '';
   return (entered<total?'Too low. ':'Too high. ')+(d.leg===2?'Check all five stars.':'Count each star once.');
 }
 let panel,cockpit,info,meter,reading;
 function heat(n){
   meter.value=n;
   reading.textContent=n;
 }
 function prompt(home,land){
   if(home)return d.filled?'All three flights are in your log. Great work, pilot!':'Flight test complete! Can you add all three heat totals?';
   if(land){
     if(d.leg===0)return 'Pip says, “You got it! The pipes cool the engine back to zero before the next flight.”';
     if(d.leg===1)return 'Pip says, “I saw you take '+pathName(d.choice)+'. Let’s cool down to zero for the trip home.”';
     const count=engineProgress?.();
     return 'Pip says, “You made it home on '+pathName(d.choice)+' with '+points(Number(R.answer(d)))+'!” Star Map complete.'+
       (count?' Engine Core · '+count+' of 3 tasks.':'');
   }
   if(d.leg===0)return 'Each star heats your engine. Add the heat points on your path.';
   if(d.leg===1)return 'Choose a path. How much heat will its stars add?';
   return 'Above 40 is too hot. Which path gets you home safely?';
 }
 function render(note=''){
   box.replaceChildren();
   const dialog=box.closest("dialog");
   if(dialog)dialog.scrollTop=0;
   const home=d.phase==='home',land=d.phase==='land';
   const route=R.selected(d),picked=!!route;
   const top=el(box,'header','pilotHead');
   const title=el(top,'div','');
   el(title,'span','tag',home?'KIS STATION':'STAR MAP   /   FLIGHT '+(d.leg+1)+' OF 3');
   el(title,'h1','',home?'Flight log':'To '+(d.leg===0?'the satellite':d.leg===1?'the telescope':'KIS Station'));
   if(!home)button(top,'guideKey',guide?'Close guide':'Star guide','guide');
   box.dataset.view=guide?'guide':home?'log':land?'land':'plan';
   const q=el(box,'p','pilotTask',guide?'Hotter stars add more heat on this practice flight.':prompt(home,land));
   q.tabIndex=-1;
   if(guide&&!home){
     const legend=el(box,'div','starGuide');
     for(const v of R.stars){
       const card=el(legend,'div','guideRow');
       card.innerHTML=`<svg viewBox="-40 -40 80 80" aria-hidden="true">${art.star(v)}</svg>`;
       const detail=el(card,'div','');
       el(detail,'strong','',art.names[v]+' · '+points(v));
       el(detail,'span','',art.facts[v]);
     }
     return;
   }
   if(home){
     const rows=el(box,'div','tripRows');
     d.log.forEach((path,i)=>{
       const row=el(rows,'div','tripRow');
       row.innerHTML=`<svg viewBox="-65 -70 130 140" aria-hidden="true">${art.port(i)}</svg>`;
       const detail=el(row,'div','');
       el(detail,'strong','',R.ports[i]+(i?' · '+pathName(path):''));
       el(detail,'span','',d.maps[i][path].join(' + '));
       el(row,'b','addend',String(R.cost(d)[i]));
     });
   }else{
     panel=el(box,'div','orbital');
     cockpit=art.draw(panel,d,ship);
     if(d.leg!==0&&!land)d.maps[d.leg].forEach((r,i)=>{
       const hit=button(panel,'laneHit'+(i?' low':''),'','choose',i);
       hit.setAttribute('aria-label',pathName(i)+', '+r.join(' plus '));
       hit.setAttribute('aria-pressed',String(d.choice===i));
     });
   }
   if(!home){
     const readout=el(box,'div','heatBand');
     el(readout,'span','','Engine heat');
     reading=el(readout,'b','');
     meter=el(readout,'progress','');
     meter.max=R.limit;
     meter.setAttribute('aria-label','Engine heat');
     el(readout,'span','','Limit 40');
     heat(land?Number(R.answer(d)):0);
   }
   const row=el(box,'div','pilotMath');
   if(!home&&d.leg>0&&!land){
     const options=el(row,'div','picks');
     for(let i=0;i<2;i++){
       const key=button(options,'',pathName(i),'choose',i);
       key.setAttribute('aria-pressed',String(d.choice===i));
     }
   }
   const eq=el(row,'div','starSum');
   if(land){
     route.forEach((v,i)=>{
       if(i)el(eq,'span','operator','+');
       el(eq,'span','',String(v)).style.color=art.colors[v];
     });
     el(eq,'span','operator','=');
     el(eq,'strong','result',R.answer(d));
   }else if(picked||home){
     el(eq,'span','unit',home?'Total heat':d.leg?'Heat':'My prediction');
     const out=el(eq,'output','amount',R.answer(d)||'?');
     out.setAttribute('aria-label','Predicted heat points');
   }else el(eq,'strong','','Tap a path.');
   if(!land&&!d.filled&&(picked||home)){
     const digits=el(box,'div','skyKeys');
     for(const n of [1,2,3,4,5,6,7,8,9,0])button(digits,'',String(n),'digit',n);
     button(digits,'backKey','Erase','erase');
   }
   const foot=el(box,'div','flightFooter');
   if(!land&&!d.filled)button(foot,'',help?'Hide help':'Help','help');
   info=el(foot,'div','pilotInfo'+(note?' notice':''),note||(help?cue():
     home?(d.filled?'You counted every flight!':'This part is optional.') :
     land?d.leg===2?(!engineProgress?'Practice complete. Your flight is in the log.':'Tap Back to the room to get your card.'):'Ready for the next flight?':
     !picked?'Start at the ship. Follow one dotted line.':'Enter the heat at the end of the path.'));
   info.setAttribute('role','status');
   if(land){
     button(foot,'',reduced()?'Heat steps':'Watch again','replay');
     button(foot,'flyNow',d.leg===2?'Flight log':'Next flight','next');
   }else if(!d.filled&&(picked||home))button(foot,'flyNow',home?'Check total':'Fly','fly');
 }
 function act(task,n){
   if(playing)return;
   if(task==='guide')guide=!guide;
   if(task==='help')help=!help;
   if(task==='choose'||task==='next'||task==='fly')help=false;
   const entry=Number(R.answer(d));
   const run=task==='replay'?R.outcome(R.selected(d),entry):R.act(d,task,n);
   if(task!=='replay')persist();
   if(run&&typeof run==='object'){
     if(run.result!=='land')render(explain(run));
     else fly(run);
     return;
   }
   render(run);
   if(task==='next')box.querySelector('.pilotTask')?.focus({preventScroll:true});
   else box.querySelector(`[data-flight="${task+(n??'')}"]`)?.focus({preventScroll:true});
 }
 function fly(run){
   const points=cockpit.points[d.choice],route=R.selected(d),version=++stamp;
   const terms=[...box.querySelectorAll('.orbital .addend')];
   const trail=R.heatTrail(route);
   const legs=route.length+1;
   let step=0,paused=false,elapsed=0,last=0;
   playing=true;
   box.dataset.flying='true';
   box.querySelectorAll('button').forEach(b=>b.disabled=true);
   const foot=box.querySelector('.flightFooter');
   foot.replaceChildren();
   heat(0);
   cockpit.move(63,166);
   box.querySelector('.pilotTask').textContent='Watch the heat rise as you pass each star.';
   info=el(foot,'div','pilotInfo','Engine heat starts at 0.');
   info.setAttribute('role','status');
   const stop=el(foot,'button','','Pause');stop.type='button';
   stop.onclick=()=>{paused=!paused;stop.textContent=paused?'Resume':'Pause'};
   const skip=el(foot,'button','','Show result');skip.type='button';skip.onclick=finish;
   function finish(){
     if(version!==stamp)return;
     stamp++;playing=false;delete box.dataset.flying;
     render(explain(run));
   }
   if(reduced()){
     finish();
     const steps='0 → '+trail.join(' → ');
     if(d.leg===2)el(info,'div','',steps);
     else info.textContent=steps;
     return;
   }
   function tick(t){
     if(version!==stamp||!box.isConnected)return;
     if(last&&!paused)elapsed+=Math.min(80,t-last);
     last=t;
     const a=points[step],b=points[step+1];
     const end=step===route.length;
     const u=Math.min(1,elapsed/450),v=u*u*(3-2*u);
     const x1=a[0]-(step?58:0),y1=a[1],x2=b[0]-(end?96:58),y2=b[1];
     const angle=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
     cockpit.move(x1+(x2-x1)*v,y1+(y2-y1)*v,angle*(1-u*.65));
     if(u===1&&!end&&!terms[step].classList.contains('passed')){
       terms[step].classList.add('passed');
       heat(trail[step]);
       info.textContent=(trail[step-1]||0)+' + '+route[step]+' = '+trail[step];
     }
     if(elapsed>=(end?610:1170)){
       if(++step>=legs){finish();return}
       elapsed=0;
     }
     requestAnimationFrame(tick);
   }
   requestAnimationFrame(tick);
 }
 function suspend(){stamp++;playing=false}
 box.addEventListener('keydown',e=>{
   if(guide||playing||e.altKey||e.ctrlKey||e.metaKey)return;
   if(/^[0-9]$/.test(e.key)){e.preventDefault();act('digit',+e.key)}
   if(e.key==='Backspace'){e.preventDefault();act('erase')}
 });
 render();
 return {suspend};
}

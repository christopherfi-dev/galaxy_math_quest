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
 function hydration(n){return n+(n===1?' drop':' drops')}
 function pathName(i){return 'Path '+(i?'B':'A')}
 const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function readings(run,start){
   const route=R.selected(d);
   return run.used.map((left,i)=>(i?run.used[i-1]:start)+' − '+route[i]+' = '+left).join(' · ');
 }
 function cue(){
   if(d.phase==='home')return 'Add the first two trips. Then add the trip home.';
   if(d.choice===null)return 'Tap a path to try it. You can change paths.';
   if(d.leg===0)return `Start at ${d.maps[0][0][1]}. Count on ${d.maps[0][0][0]} more.`;
   if(d.leg===2)return 'Can you spot a 10 or make one? Will 40 drops be enough?';
   return 'Add the drops for two stars. Then add the drops for the last star.';
 }
 function explain(run){
   if(run.result==='over'){
     const entered=Number(R.answer(d));
     return entered===R.selected(d).reduce((a,b)=>a+b,0)?
       entered+' is right! You only have 40 drops. Try the other path.':
       'You only have 40 drops. Check your sum or change paths.';
   }
   if(run.result==='short')return `${hydration(run.left)} left. Your engine needs ${hydration(run.need)} to pass the ${art.names[run.need].toLowerCase()}.`;
   if(run.result==='spare')return `You landed with ${hydration(run.left)} to spare. Try again with just enough water.`;
   return '';
 }
 let panel,cockpit,tank;
 function render(note=''){
   box.replaceChildren();
   const home=d.phase==='home',land=d.phase==='land';
   const route=R.selected(d),picked=!!route;
   const top=el(box,'header','pilotHead');
   const title=el(top,'div','');
   el(title,'span','tag',home?'KIS STATION':'STAR MAP   /   FLIGHT '+(d.leg+1)+' OF 3');
   el(title,'h1','',home?'Flight log':'To '+(d.leg===0?'the satellite':d.leg===1?'the telescope':'KIS Station'));
   if(!home)button(top,'guideKey',guide?'Close guide':'Star guide','guide');
   const q=el(box,'p','pilotTask',home?(d.filled?'You replaced the water from all three flights!':'All three flights are complete! Want to replace the water you used?'):
     land?(d.leg===2?(engineProgress?'Home safe! Star Map complete. Engine Core · '+engineProgress()+' of 3 tasks.':'Home safe! The engine stayed cool.'): 'You made it! The engine stayed cool.'):
     d.leg===0?`Stars heat your engine. Pack just enough water to land with none left. You need ${hydration(route[0])}, then ${route[1]} more.`:
     d.leg===1?'Choose a path. How many drops will cool your engine with none left over?':
     'You have 40 drops. Which path can you fly? Pack just enough water to land with none left.');
   q.tabIndex=-1;
   if(guide&&!home){
     const legend=el(box,'div','starGuide');
     el(legend,'div','','On these practice flights, hotter stars heat your engine more. The drops of water keep it cool.');
     for(const v of R.stars){
       const card=el(legend,'div','guideRow');
       card.innerHTML=`<svg viewBox="-40 -40 80 80" aria-hidden="true">${art.star(v)}</svg>`;
       const detail=el(card,'div','');
       el(detail,'strong','',art.names[v]+' · '+hydration(v));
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
       el(row,'b','',hydration(R.cost(d)[i]));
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
   const row=el(box,'div','pilotMath');
   const eq=el(row,'div','starSum');
   if(!home&&d.leg>0&&!land){
     const options=el(row,'div','picks');
     for(let i=0;i<2;i++){
       const key=button(options,'',pathName(i),'choose',i);
       key.setAttribute('aria-pressed',String(d.choice===i));
     }
   }
   if(picked||home){
     if(d.leg>0&&!home&&!land)eq.classList.add('withPaths');
     const values=home?R.cost(d):route;
     values.forEach((v,i)=>{
       if(i)el(eq,'span','operator','+');
       const cell=el(eq,'span','addend',String(v));
       if(!home)cell.style.color=art.colors[v];
     });
     el(eq,'span','operator','=');
     const out=el(eq,'output','amount',R.answer(d)||'?');
     out.setAttribute('aria-label','Water in drops');
     el(eq,'span','unit','drops');
   }else el(eq,'strong','',d.leg===2?'Find a path that needs 40 drops or fewer.':'Tap a path to see which numbers to add.');
   if(!home&&!land&&d.leg===0)el(row,'div','tankLabel','Water for the engine');
   if(!land&&!d.filled&&(picked||home)){
     const digits=el(box,'div','skyKeys');
     for(const n of [1,2,3,4,5,6,7,8,9,0])button(digits,'',String(n),'digit',n);
     button(digits,'backKey','Erase','erase');
   }
   const foot=el(box,'div','flightFooter');
   if(!land&&!d.filled)button(foot,'',help?'Hide help':'Help','help');
   tank=el(foot,'div','pilotInfo'+(note?' notice':''),note||(help?cue():
     home?(d.filled?'Welcome home, pilot!':'How many drops did you use in all?') :
     land?'You used exactly '+hydration(Number(R.answer(d)))+'.':
     !picked?'Only the stars on your path count.':'How many drops do you need?'));
   tank.setAttribute('role','status');
   if(land){
     button(foot,'',reduced()?'Water used':'Watch again','replay');
     button(foot,'flyNow',d.leg===2?'Flight log':'Next flight','next');
   }else if(!d.filled&&(picked||home))button(foot,'flyNow',home?'Replace water':'Fly','fly');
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
     if(run.result==='over')render(explain(run));
     else fly(run,entry,task==='replay');
     return;
   }
   render(run);
   if(task==='next')box.querySelector('.pilotTask')?.focus({preventScroll:true});
   else box.querySelector(`[data-flight="${task+(n??'')}"]`)?.focus({preventScroll:true});
 }
 function fly(run,start,replay){
   const points=cockpit.points[d.choice],route=R.selected(d),version=++stamp;
   const terms=[...box.querySelectorAll('.addend')];
   const legs=run.used.length+1;
   let step=0,paused=false,elapsed=0,last=0;
   playing=true;
   box.dataset.flying='true';
   box.querySelectorAll('button').forEach(b=>b.disabled=true);
   const foot=box.querySelector('.flightFooter');
   foot.replaceChildren();
   tank=el(foot,'div','pilotInfo',hydration(start)+' on board.');
   tank.setAttribute('role','status');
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
     const steps=readings(run,start);
     if(steps&&(replay||run.result!=='land'))el(tank,'div','waterSteps',steps);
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
       const water=step?run.used[step-1]:start;
       tank.textContent=step<run.used.length?
         water+' − '+route[step]+' = '+hydration(run.used[step])+' left.':explain(run);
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

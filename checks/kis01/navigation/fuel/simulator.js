function mountFuel(parent,d,ship,persist,options={}){
 const M=GMQFuel,art=fuelInstruments(),doc=window.document;
 function el(p,tag,cls,txt=''){
   const a=doc.createElement(tag);a.className=cls;a.textContent=txt;p.append(a);return a;
 }
 const box=el(parent,'section','fuelDesk');
 let flightTimer,helping=false,notice='',leaving=false,speaking=false;
 const read=window.speechSynthesis;
 const landed='Reached Voltara',shortage='Not enough fuel';
 const units=n=>n+(n===1?' unit':' units');
 let reading='';
 const current=()=>d.flights[d.active];
 function stop(){
   if(speaking&&read)read.cancel();
   speaking=false;
 }
 function say(){
   if(!read)return;
   stop();
   const words=[box.querySelector('.fuelName').textContent,M.count(d)+' of 5 tested',reading,box.querySelector('.fuelMessage')?.textContent].filter(Boolean).join('. ');
   const line=new SpeechSynthesisUtterance(words);
   line.lang='en';line.rate=.9;speaking=true;read.speak(line);
 }
 function button(p,cls,text,action,v){
   const b=el(p,'button',cls,text);
   b.type='button';b.dataset.fuel=action+(v??'');
   b.onclick=()=>action==='listen'?say():act(action,v);
   return b;
 }
 function act(action,n){
   if(leaving)return;
   stop();
   if(action==='collect'||action==='exit'){options.leave();return}
   const prev=M.stage(d),from=current()?.leg;
   if(action==='help')helping=!helping;
   notice=M.act(d,action,n)||'';
   const phase=M.stage(d);
   if(prev!==phase||notice)helping=false;
   persist();
   if(prev==='ask'&&phase==='left'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
     // A correct decision is durable before the short trip begins.
     leaving=true;
     box.querySelectorAll('button').forEach(b=>b.disabled=true);
     box.querySelector('.fuelHeading').textContent='Flying…';
     box.querySelector('.flightSprite').style.left=(12.5+(from+1)*25)+'%';
     flightTimer=window.setTimeout(()=>{
       if(!box.isConnected)return;
       leaving=false;render();focus();
     },610);
     return;
   }
   render();
   if(prev!==phase)focus();
   else box.querySelector(`[data-fuel="${action+(n??'')}"]`)?.focus({preventScroll:true});
 }
 function focus(){box.querySelector('.fuelHeading')?.focus({preventScroll:true})}
 function title(p,text){
   const h=el(p,'h2','fuelHeading',text);h.tabIndex=-1;
 }
 function icon(p,cls,artwork){const a=el(p,'span',cls);a.innerHTML=artwork;return a}
 function gauge(p,name,n,fill){
   const block=el(p,'div','fuelRead');
   const head=el(block,'div','reading');
   el(head,'span','',name);el(head,'strong','',String(n));
   const tube=el(block,'div','fuelTube');
   tube.setAttribute('aria-hidden','true');
   tube.style.setProperty('--level',n+'%');tube.style.setProperty('--fill',fill);
   el(tube,'i','needle');
 }
 function flightList(p,phase){
   const best=phase==='best',done=phase==='done';
   const training=options.pending&&!options.practice;
   title(p,done?(training?'Fuel Calculation passed!':'Practice plan ready!'):
     best?'Which route leaves the most fuel?':'Test routes to Voltara');
   const result=done?(training?'Sal saved the ':'You chose the ')+M.names[d.winner]+' route. With '+units(d.flights[d.winner].tank)+' left, we can keep flying until the pad is free!':'';
   const sub=el(p,'p','fuelSub',done?result:
     best?'Two routes reached Voltara. Tap the one that gives us more fuel to wait.':
     'Try all five routes. Each starts with 100 units of fuel.');
   reading=p.querySelector('.fuelHeading').textContent+' '+sub.textContent;
   const list=el(p,'div','flightList');
   d.flights.forEach((f,i)=>{
     const tested=f.stage==='filed',safe=tested&&f.leg===3;
     const can=best?safe:!tested;
     const b=can?button(list,'fuelPath','','route',i):el(list,'div','fuelPath logged');
     b.style.setProperty('--planet',art.paints[i]);
     if(done&&i===d.winner)b.classList.add('winner');
     icon(b,'miniMoon',art.moon(i));
     const text=el(b,'span','routeName');
     el(text,'strong','',M.names[i]);
     const active=f.attempts.length>0||f.helps.length>0;
     const status=tested?(safe?landed:shortage):active?'In progress':'To moon · '+units(d.routes[i].cost[0]);
     el(text,'span','',status);
     reading+=' '+M.names[i]+'. '+status.replace('·','')+'.';
     if(tested&&!safe)reading+=f.leg===1?' Still at the moon.':' Still at the pump.';
     if(tested){
       const measure=el(b,'span','miniTrack');
       measure.setAttribute('aria-hidden','true');
       if(safe){
         const bar=el(measure,'i','');
         bar.style.width=f.tank+'%';
       }
       const balance=safe?units(f.tank)+' left':units(f.short)+' short';
       el(b,'strong',safe?'arrived':'halted',balance);
       reading+=' '+balance+'.';
     }else{
       const line=el(b,'span','tinyFlight');
       icon(line,'tinyPump',art.pump);
       el(b,'strong','openPath',active?'Resume':'Test');
     }
     el(b,'span','pointer',can?'›':done&&i===d.winner?'✓':'');
   });
   if(!best&&!done)reading+=' '+el(p,'p','fuelTip','We may need to keep flying until the landing pad is free.').textContent;
   if(done&&training){
     const reward=el(p,'div','fuelReward');
     reading+=' '+el(reward,'strong','','Navigation · '+options.count()+' of 3 tasks complete').textContent;
     if(options.pending())button(reward,'fuelGold fuelClaim','Collect my battle card','collect');
   }
   if(notice)message(p,notice);
 }
 function scene(p,phase,i,r,f,stops){
   const map=el(p,'div','fuelSky');
   icon(map,'skySpecks',art.stars);
   const marker=el(map,'img','flightSprite');
   marker.alt='Ship at '+stops[f.leg];marker.src=ship;
   marker.style.left=(12.5+25*f.leg)+'%';
   const missed=M.stopped(f);
   [art.station,art.moon(i),art.pump,art.world].forEach((item,j)=>{
     const stop=el(map,'div','portStop'+(j===f.leg?' here':''));
     icon(stop,'portArt',item);
     el(map,'span','portLabel'+(j===f.leg?' here':''),stops[j]);
     if(j===2&&missed&&f.leg===1)stop.classList.add('unreached');
     if(j===3)return;
     const known=j<f.leg||j===f.leg&&(phase==='ask'||missed);
     const line=el(map,'span','jetTrail'+(j<f.leg?' flown':j===f.leg&&missed?' blocked':''));
     line.style.left=12.5+25*j+'%';
     el(line,'span','jetCost',known?String(r.cost[j]):'···');
   });
   el(map,'span','fuelLegend',phase==='mark'?'Fuel needed in units':'Fuel needed in units. Dots hide later costs.');
 }
 function message(p,text){
   const n=el(p,'div','fuelMessage',text);n.setAttribute('role','status');
 }
 function trip(p,phase){
   const i=d.active,r=d.routes[i],f=current();
   const stops=['KIS',M.names[i]+' Moon','Pump','Voltara'],place=stops[f.leg];
   const prompts={ask:'Can you reach the next stop?',left:'How much fuel is left?',fill:'How much fuel is in the tank?',short:'How much fuel is missing?',mark:'What should Sal write in the flight log?'};
   const help={ask:'Is the number in your tank the same as the fuel you need, or more?',left:'Start with the fuel you had. Count back by the amount you used.',
     fill:'You keep the fuel you had. The pump gives you more.',short:'Count up from what you have to what the flight needs.',
     mark:'Check the map. Did you reach Voltara or need more fuel?'};
   const line=phase==='ask'?place+' → '+stops[f.leg+1]:
     phase==='left'?'You landed at '+place+'.':phase==='short'?'Your ship is still at '+place+'.':
     phase==='fill'?'The pump added fuel.':
     f.leg===3?`Voltara · ${f.tank} ${f.tank===1?'unit':'units'} left`:
     `${place} · ${f.short} ${f.short===1?'unit':'units'} short`;
   title(p,prompts[phase]);
   reading=phase==='ask'?'You’re at '+place+'. Your next stop is '+stops[f.leg+1]+'.':line.replace('·',',');
   const meta=el(p,'div','fuelLocation');
   el(meta,'span','',line);
   button(meta,'mapButton','All routes','map');
   scene(p,phase,i,r,f,stops);
   if(phase!=='mark'){
     const gauges=el(p,'div','fuelMeters');
     const tank=phase==='left'?'Before flight':phase==='fill'?'Before refill':'In tank';
     const cost=phase==='fill'?'From pump':phase==='left'?'Fuel used':'Fuel needed';
     gauge(gauges,tank,f.tank,'#67edd5');
     gauge(gauges,cost,M.need(r,f),phase==='fill'?'#78c9ff':'#ffca71');
     reading+=' '+tank+', '+units(f.tank)+'. '+cost+', '+units(M.need(r,f))+'.';
   }
   reading+=' '+prompts[phase];
   if(M.numeric(f)){
     const input=el(p,'div','fuelEntry');
     const label=phase==='short'?'Extra fuel needed':phase==='fill'?'New fuel level':'Fuel left';
     if(f.draft)reading+=' You entered '+units(Number(f.draft))+'.';
     el(input,'span','',label);
     const amount=el(input,'output','',f.draft||'?');
     amount.setAttribute('aria-label',label+' in units');
     el(input,'span','','units');
     const keys=el(p,'div','fuelNumbers');
     for(const v of [1,2,3,4,5,6,7,8,9,0])button(keys,'',String(v),'digit',v);
     button(keys,'back','Erase','erase');
   }
   const controls=el(p,'div','fuelControls');
   button(controls,'',helping?'Hide help':'Help','help');
   if(phase==='ask'||phase==='mark'){
     const mark=phase==='mark';
     button(controls,'decision',mark?landed:'Yes','decide',true);
     button(controls,'decision',mark?shortage:'No','decide',false);
   }else{
     if(options.leave)button(controls,'fuelExit','Back to room','exit');
     button(controls,'fuelGold','Check','check');
   }
   const helpText=notice||(helping?help[phase]:'');
   message(p,helpText);
 }
 function render(){
   box.replaceChildren();
   const phase=M.stage(d),f=current();
   box.dataset.phase=phase;
   const head=el(box,'header','fuelHead');
   const where=f?M.names[d.active]+' route':options.practice?'Practice':'Fuel Calculation';
   el(head,'strong','fuelName',where);
   el(head,'span','fuelTally',M.count(d)+' of 5 tested');
   if(read)button(head,'listen','Read to me','listen');
   const body=el(box,'div','fuelBody');
   if(f)trip(body,phase);else flightList(body,phase);
 }
 box.addEventListener('keydown',e=>{
   const f=current();
   if(!f||!M.numeric(f)||e.ctrlKey||e.altKey||e.metaKey)return;
   if(/^[0-9]$/.test(e.key)){e.preventDefault();act('digit',Number(e.key))}
   if(e.key==='Backspace'){e.preventDefault();act('erase')}
 });
 render();
 return {stop(){window.clearTimeout(flightTimer);stop()}};
}

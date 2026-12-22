// One course owns its tasks, evidence, cards, reservation and installation.
// All courses share a single pilot, starter pack and installation order.
const engineJobs={
 core:{what:'Engine Plugs',oldTitle:'Alien Artifacts',room:'Engine Bay',skill:'Count sockets by shape',
   why:'For matching every plug to a socket in Engine Bay.'},
 species:{what:'Heat Scan',oldTitle:'Alien Species',room:'Engine Bay',skill:'Make a bar graph and compare two quantities',
   why:'For finding the hottest pipe and cooling the engine in Engine Bay.'},
 starmap:{what:'Star Map',room:'Survey Room',skill:'Predict engine heat and choose a safe route',
   previousWhy:'For keeping the engine cool on all three Star Map flights in the Survey Room.',
   why:'For predicting the heat near stars and flying home safely.'}
};
// Read only validated models. Extra tests and refill help must never
// rewrite the child's first result, even when a card is recovered later.
function engineEvidence(id,d){
 let attempts,details;
 if(id==='core'){
   attempts=d.attempts;
   details={plugs:d.order.slice()};
 }else if(id==='species'){
   attempts=d.tries.filter(a=>a.stage!=='double');
   details={bars:d.bars.slice(),comparedPipe:d.other,difference:attempts.at(-1)?.value};
 }else{
   attempts=d.tries;
   const over=attempts.filter(a=>a.result==='over'&&a.water===d.maps[a.leg][a.path].reduce((x,y)=>x+y,0)).length;
   details={flights:d.log.length,paths:d.log.slice(),overLimitWithCorrectSum:over};
 }
 const misses=attempts.length-(id==='core'?1:3);
 const help=attempts.some(t=>t.helped);
 return {...details,tries:attempts.length,misses,help};
}
function engineAward(...args){
 return equipmentAward('Engine Core','kisEngine',engineJobs,...args);
}
function powerAward(...args){
 return equipmentAward('Power','kisPower',{
   board:{what:'Circuit Connection',room:'Power Bay',skill:'Connect each digit to its place value',
     why:'For lighting both sides of the runway so the pilot could land safely.',
     evidence:d=>{
       // The optional four-digit practice is separate from the two landing circuits.
       const attempts=d.boards.flatMap(b=>b.attempts);
       return {rows:d.boards.map(b=>b.n),tries:attempts.length,misses:attempts.length-2,
         help:d.boards.some(b=>b.helped)};
     }},
   alloc:{what:'Power Allocation',room:'Power Bay',skill:'Exchange equal amounts of battery power',
     why:'For powering five robot radios and calling Earth.',
     evidence:({practice,radio})=>{
       const rounds=[...practice.attempts,...radio.bots.flatMap(b=>b.split?[b.attempts,b.split.attempts]:[b.attempts])];
       const a=rounds.flat();
       return {radios:radio.bots.length,tries:a.length,misses:a.length-rounds.length,help:a.some(t=>t.seen)};
     }},
   blocks:{what:'Emergency Power',room:'Power Bay',skill:'Regroup hundreds, tens and ones to power two systems',
     why:'For using spare batteries to keep air moving through the ship.',
     evidence:d=>{
       const trays=d.trays.filter(Boolean),a=d.history.concat(trays.flatMap(t=>t.attempts));
       return {tries:a.length,misses:a.length-6-trays.length,help:a.some(t=>t.seen),
         sent:d.sent.map(r=>r.load.slice())};
     }}
 },...args);
}
function navigationAward(...args){
 return equipmentAward('Navigation','kisNavigation',{
   cargo:{what:'Cargo Load',room:'Navigation Bay',skill:'Add seven weights and compare the total with 30 tons',
     why:'For loading 30 tons, including the spare parts and power cells for Voltara’s tower.'},
   hop:{what:'Coordinate Plotting',room:'Navigation Bay',skill:'Plot coordinate pairs from zero',
     why:'For tracing Scout’s photos to a star in Galaxy Patternox.',
     evidence:d=>{
       let i=0,misses=0;
       for(const tap of d.events){
         if(!Array.isArray(tap))continue;
         const [x,y]=d.signals[i];
         if(tap[0]===x&&tap[1]===y)i++;
         else if(tap[0]!==x||tap[1]!==0)misses++;
       }
       return {photos:d.stops.length,star:d.stops.at(-1).slice(),tries:d.stops.length+misses,
         misses,help:d.helps.length>0};
     }},
   fuel:{what:'Fuel Calculation',room:'Navigation Bay',skill:'Compare fuel amounts, subtract flight costs and add refills',
     why:'For finding the route to Voltara with the most fuel left.',
     evidence:d=>{
       const attempts=d.flights.flatMap(f=>f.attempts);
       return {routes:d.flights.length,route:d.winner,land:d.flights[d.winner].tank,
         tries:attempts.length+d.choices.length,misses:attempts.filter(a=>!a.ok).length+d.choices.length-1,
         help:d.flights.some(f=>f.helps.length>0)};
     }}
 },...args);
}
function weaponsAward(...args){
 return equipmentAward('Weapons','kisWeapons',{
   drones:{what:'Weapons Coding',room:'Launch Bay',skill:'Tell odd and even numbers apart',
     why:'For hitting the practice targets and letting our ships pass safely.'},
   racks:{what:'Ammo Count',room:'Weapons Bay',skill:'Find odd numbers and make pairs',
     why:'For packing one shot for each cannon in every row.',
     evidence:d=>({counts:d.counts.slice(),spares:d.add.slice(),tries:d.attempts.length,
       misses:d.attempts.length-1,help:d.helped})},
   target:{what:'Target Practice',room:'Weapons Bay',skill:'Add hits and share an even total equally',
     why:'For powering both cannons on the model ship.',
     evidence:d=>{
       const attempts=d.attempts||[];
       return {hits:d.hits.slice(),total:Number(d.answer),shown:!!d.revealed,help:!!d.revealed,
         share:d.revealed?null:Number(d.share),tries:attempts.length,
         misses:attempts.filter(t=>t.guess!==Number(d.answer)/(t.kind==='share'?2:1)).length};
     }}
 },...args);
}
function shieldAward(pilot,bagFor,savePilot,random=Math.random,training){
 // Keep the KIS 07 task keys and log titles even when the work moves.
 // The visible reason belongs to the room where the work was done.
 const course={
   calib:{what:'Shield Calibration',room:'Arrival Dock',skill:'Balance and share energy equally',
     previousWhy:'For repairing Shuttle 3’s shield at the Arrival Dock.',
     why:'For repairing the Firefly’s shield at the Arrival Dock.'},
   battle:{what:'Asteroid Field',room:'Shield Bay',skill:'Count cells and match rows and columns',
     why:'For stopping all four waves in the Asteroid Field in Shield Bay.'},
   grid:{what:'Energy Grid',room:'Shield Bay',skill:'Share cells equally and compare the change',
     why:'For restoring backup power to the Energy Grid in Shield Bay.'}
 };
 return equipmentAward('Shield','kisShield',course,pilot,bagFor,savePilot,random,training);
}
function equipmentAward(part,slot,course,pilot,bagFor,savePilot,random=Math.random,training){
 const shield=part==='Shield';
 const jobs=Object.keys(course);
 const record=pilot[slot]??={};
 const saved=()=>pilot.pv?.[part];
 const count=()=>jobs.filter(id=>pilot.done?.[id]).length;
 // Only submitted decisions and help count. No digits, teacher codes,
 // practice rounds or extra attempts after a job has earned its mark.
 function check(id,event){
   if(!jobs.includes(id)||pilot.done?.[id]||!['help','correct','wrong'].includes(event))return;
   const history=pilot.kisChecks??={};
   const h=history[id]??={tries:0,misses:0,help:false};
   if(event==='help')h.help=true;
   else{
     h.tries=(h.tries||0)+1;
     if(event==='wrong')h.misses=(h.misses||0)+1;
   }
   savePilot();
 }
 function logJob(id,work){
   const {what,room,skill}=course[id];
   const log=pilot.log??=[];
   // Never replace earlier evidence, including a teacher's confirmation.
   if(log.some(l=>l&&(l.task===id||l.what===what||(!l.task&&course[id].oldTitle&&l.what===course[id].oldTitle))))return;
   const row={task:id,what,room,skill,result:'Completed'};
   const evidence=work&&(part==='Engine Core'?engineEvidence(id,work):course[id].evidence?.(work));
   if(evidence)Object.assign(row,evidence);
   const h=evidence||pilot.kisChecks?.[id];
   if(h){
     for(const key of ['tries','misses','help','example'])if(h[key]!==undefined)row[key]=h[key];
     if(h.misses)row.result+=' after '+h.misses+(h.misses===1?' correction':' corrections');
     if(h.help)row.result+=' · help opened';
     if(h.example)row.result+=' · example opened';
   }
   // Snapshot only the outcome. The optional test and second grid must
   // never overwrite the first completion. Old marks may lack a model.
   if(work){
     if(id==='cargo')row.crates=work.load.slice();
     if(id==='calib')row.sections=work.levels.slice();
     if(id==='battle')row.waves=work.step;
     if(id==='grid'&&work.job===0)row.steps=work.step;
   }
   log.push(row);
 }
 function deal(id){
   const {what,why}=course[id];
   const owned=pilot.cards??=[];
   const oldWhy='For the '+(course[id].oldTitle||what)+' task, in the '+(part==='Engine Core'?'Engine':part)+' Bay.';
   if(owned.some(c=>c?.st&&(c.task===id||c.why===oldWhy||c.why===why||(course[id].previousWhy&&c.why===course[id].previousWhy))))return;
   const {cards,rnd}=training;
   // Count starter slots, not finds. During recovery all three marks may
   // already exist despite none of their cards having been dealt.
   const left=cards.starter().size-owned.filter(c=>c?.st).length;
   if(left<=0)return;
   if(!pilot.packSeed)pilot.packSeed=rnd(2147483646)+1;
   const card=cards.starterNext(rnd(2147483647),owned,left,pilot.packSeed);
   owned.push(cards.record(card,why,{st:1,task:id}));
 }
 function credit(completed,work={}){
   const before=count();
   const logs=pilot.log?.length||0,cards=pilot.cards?.length||0;
   for(const job of jobs){
     if(completed[job]&&!pilot.done?.[job])(pilot.done??={})[job]=true;
     if(training&&pilot.done?.[job]){
       logJob(job,completed[job]&&work[job]);
       deal(job);
     }
   }
   const n=count();
   const earned=n===3&&!pilot.parts.includes(part);
   if(earned)pilot.parts.push(part);
   if(n!==before){
     record.notice=n;
     pilot.kisLastPart=part;
   }
   const dealt=pilot.cards?.length>cards;
   if(n!==before||earned||pilot.log?.length>logs||dealt)savePilot();
   // One pilot write includes the card, mark and log. If the player leaves
   // before the reveal, the guest's cardsStart() will find it still unseen.
   if(dealt)training.onCards?.();
   return n;
 }
 function acknowledge(){
   const n=record.notice;
   if(n){delete record.notice;savePilot()}
   return n;
 }
 function state(){
   const choice=saved()||record.choice||null;
   const boosted=shield&&pilot.kisGoldLesson==='Shield';
   const bag=(record.bag||bagFor(part)).slice();
   return {bag,originalBag:record.originalBag||bag,changed:record.changed||0,boosted,choice,added:!!saved(),ship:pilot.ship||'your ship',
     count:Object.keys(pilot.pv||{}).filter(id=>pilot.pv[id]).length,
     canBoost:shield&&count()===3&&!choice&&!pilot.kisGoldLesson&&bag[0]>0&&bag[3]>0};
 }
 function boost(){
   const {bag,canBoost}=state();
   if(!canBoost)return false;
   const change=Math.min(2,bag[0]);
   record.originalBag=bag.slice();record.changed=change;
   bag[0]-=change;bag[3]+=change;
   record.bag=bag;
   pilot.kisGoldLesson='Shield';
   savePilot();
   return true;
 }
 function choose(how){
   const {choice,bag}=state();
   if(choice||count()!==3||!['draw','safe'].includes(how))return false;
   // Draw a single physical token with equal probability, without floating
   // point boundaries. Keep the legacy bag order, gold, blue, red, green.
   let i=1;
   if(how==='draw'){
     let slot=Math.floor(random()*10);
     for(const colour of [3,2,0,1]){if(slot<bag[colour]){i=colour;break}slot-=bag[colour]}
   }
   record.choice={i,how};
   record.bag=bag;
   savePilot(); // A reload during the reveal must never give another roll.
   return true;
 }
 function add(){
   if(saved()||!record.choice||count()!==3)return false;
   pilot.pvN=(pilot.pvN||0)+1;
   (pilot.pv??={})[part]={...record.choice,n:pilot.pvN};
   savePilot();
   return true;
 }
 return {part,check,credit,count,acknowledge,state,boost,choose,add};
}
if(typeof module!=='undefined'&&module.exports)module.exports=Object.assign(shieldAward,{engineAward,weaponsAward,navigationAward,powerAward});

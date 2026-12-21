// This guest offers one real equipment choice. Reuse the ship's own save,
// bag and part numbers. The teaching bonus belongs to the Shield draw only.
function shieldAward(pilot,bagFor,savePilot,random=Math.random,training){
 // Keep the KIS 07 task keys and log titles even when the work moves.
 // The visible reason belongs to the room where the work was done.
 const course={
   calib:{what:'Shield Calibration',room:'Arrival Dock',skill:'Balance and share energy equally',
     why:'For repairing Shuttle 3’s shield at the Arrival Dock.'},
   battle:{what:'Asteroid Field',room:'Shield Bay',skill:'Count cells and match rows and columns',
     why:'For stopping all four waves in the Asteroid Field in Shield Bay.'},
   grid:{what:'Energy Grid',room:'Shield Bay',skill:'Share cells equally and compare the change',
     why:'For restoring backup power to the Energy Grid in Shield Bay.'}
 };
 const jobs=Object.keys(course);
 const record=pilot.kisShield??={};
 const saved=()=>pilot.pv?.Shield;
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
   if(log.some(l=>l&&(l.task===id||l.what===what)))return;
   const row={task:id,what,room,skill,result:'Completed'};
   const h=pilot.kisChecks?.[id];
   if(h){
     for(const key of ['tries','misses','help','example'])if(h[key]!==undefined)row[key]=h[key];
     if(h.misses)row.result+=' after '+h.misses+(h.misses===1?' correction':' corrections');
     if(h.help)row.result+=' · help opened';
     if(h.example)row.result+=' · example opened';
   }
   // Snapshot only the outcome. The optional test and second grid must
   // never overwrite the first completion. Old marks may lack a model.
   if(work){
     if(id==='calib')row.sections=work.levels.slice();
     if(id==='battle')row.waves=work.step;
     if(id==='grid'&&work.job===0)row.steps=work.step;
   }
   log.push(row);
 }
 function deal(id){
   const {what,why}=course[id];
   const owned=pilot.cards??=[];
   const oldWhy='For the '+what+' task, in the Shield Bay.';
   if(owned.some(c=>c?.st&&(c.task===id||c.why===oldWhy||c.why===why)))return;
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
   const earned=n===3&&!pilot.parts.includes('Shield');
   if(earned)pilot.parts.push('Shield');
   if(n!==before)record.notice=n;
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
   const boosted=pilot.kisGoldLesson==='Shield';
   const bag=(record.bag||bagFor('Shield')).slice();
   return {bag,originalBag:record.originalBag||bag,changed:record.changed||0,boosted,choice,added:!!saved(),ship:pilot.ship||'your ship',
     count:Object.keys(pilot.pv||{}).filter(id=>pilot.pv[id]).length,
     canBoost:count()===3&&!choice&&!pilot.kisGoldLesson&&bag[0]>0&&bag[3]>0};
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
   (pilot.pv??={}).Shield={...record.choice,n:pilot.pvN};
   savePilot();
   return true;
 }
 return {check,credit,count,acknowledge,state,boost,choose,add};
}
if(typeof module!=='undefined'&&module.exports)module.exports=shieldAward;

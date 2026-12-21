// This guest offers one real equipment choice. Reuse the ship's own save,
// bag and part numbers. The teaching bonus belongs to the Shield draw only.
function shieldAward(pilot,bagFor,savePilot,random=Math.random){
 const jobs=['calib','battle','grid'];
 const record=pilot.kisShield??={};
 const saved=()=>pilot.pv?.Shield;
 const count=()=>jobs.filter(id=>pilot.done?.[id]).length;
 function credit(completed){
   const before=count();
   for(const job of jobs)if(completed[job])(pilot.done??={})[job]=true;
   const n=count();
   if(n===3 && !pilot.parts.includes('Shield'))pilot.parts.push('Shield');
   if(n!==before){
     record.notice=n;
     savePilot();
   }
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
 return {credit,count,acknowledge,state,boost,choose,add};
}
if(typeof module!=='undefined'&&module.exports)module.exports=shieldAward;

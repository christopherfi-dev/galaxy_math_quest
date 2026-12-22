// Cargo IDs and load ordering are shared with existing station saves.
// A prediction belongs to one selection. A verified total remains useful
// for comparing other selections, including a change of several crates.
// Rotate the same weights among the nine optional crates. Keep both
// required crates, all eleven valid loads (permuted), and the lift limit.
function cargoManifest(offset=0){
 const crates=[['Food',3],['Air filters',7],['Science kit',5],['Water',6],['Radio',4],['Spare parts',4],['Wheels',2],['Power cells',4],['Suits',2],['Charts',3],['Extra food',3]];
 const required=[5,7],goal=30,capacity=7;
 const optional=crates.map((_,i)=>i).filter(i=>!required.includes(i));
 const weights=optional.map(i=>crates[i][1]);
 if(Number.isInteger(offset)&&offset>0&&offset<optional.length){
   optional.forEach((id,i)=>{crates[id][1]=weights[(i+offset)%optional.length]});
 }
 const valid=a=>Array.isArray(a)&&a.length<=capacity&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&!!crates[i]);
 const full=a=>valid(a)&&a.length===capacity&&required.every(i=>a.includes(i));
 const tons=a=>a.reduce((n,i)=>n+crates[i][1],0);
 const ready=a=>full(a)&&tons(a)===goal;
 const example=[5,7,0,2,3,6,9];
 function restore(raw={}){
   const load=valid(raw?.load)?raw.load.slice():[];
   const total=typeof raw?.total==='string'&&/^\d{0,2}$/.test(raw.total)?raw.total:'';
   const measured=full(raw?.measured)?raw.measured.slice():null;
   return {load,total,measured,replace:raw?.replace===true,loaded:raw?.loaded===true&&ready(load)&&total===String(goal)};
 }
 function diff(m){
   const old=m.measured;
   if(!old)return null;
   return {before:tons(old),off:tons(old.filter(i=>!m.load.includes(i))),on:tons(m.load.filter(i=>!old.includes(i)))};
 }
 function toggle(m,i){
   if(m.loaded||!Number.isInteger(i)||!crates[i])return;
   const k=m.load.indexOf(i);
   if(k!==-1)m.load.splice(k,1);
   else if(m.load.length<capacity)m.load.push(i);
   else return 'Take a crate off the lift first.';
   m.total='';m.replace=false;
 }
 function key(m,k){
   if(m.loaded)return;
   if(k==='back')m.total=m.total.slice(0,-1);
   else if(k==='clear')m.total='';
   else if(/^\d$/.test(k)){
     if(m.replace||m.total.length===2||m.total==='0')m.total='';
     m.total+=k;
   }
   m.replace=false;
 }
 function weigh(m){
   if(m.loaded)return;
   if(m.load.length!==capacity)return 'Fill all 7 places first.';
   if(!full(m.load))return 'Put both starred crates on the lift.';
   if(!m.total)return 'Enter your total for this load.';
   const actual=tons(m.load);
   if(m.total!==String(actual)){
     m.replace=true;
     return 'Check the weights of the crates on the lift.';
   }
   m.measured=m.load.slice();m.replace=true;
   if(actual===goal){m.loaded=true;return}
   return 'Yes, '+actual+' tons! Try a '+(actual<goal?'heavier':'lighter')+' load.';
 }
 return {crates,required,capacity,goal,example,full,tons,ready,restore,toggle,key,weigh,diff};
}
const CargoLift=cargoManifest();
if(typeof module==='object'&&module.exports)module.exports={...CargoLift,cargoManifest};

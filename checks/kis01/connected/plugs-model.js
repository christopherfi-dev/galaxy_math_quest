// KIS 07's nine by four panel. Seven positions are occupied by the case.
// A child's pencil marks and a plug order are independent records.
const GMQPlugs=(()=>{
 const spaces=Array.from({length:36},(_,i)=>i).filter(i=>![1,4,5,7,27,29,35].includes(i));
 const types=[0,1,2,3],valid=i=>types.includes(i);
 const digit=n=>Number.isInteger(n)&&n>=0&&n<=9;
 function shuffle(a,random){
   for(let i=a.length-1;i>0;i--){
     const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];
   }
   return a;
 }
 function fresh(random=Math.random){
   const slots=Array(36).fill(null),free=shuffle(spaces.slice(),random);
   const counts=shuffle([2,3,4,5,6,7],random).slice(0,4);
   counts.forEach((n,k)=>{for(let j=0;j<n;j++)slots[free.pop()]=k});
   return {slots,order:types.map(()=>null),marks:[],active:0,covered:false,helped:false,
     attempts:[],started:false,tested:false,lit:false};
 }
 const totals=d=>types.map(k=>d.slots.filter(n=>n===k).length);
 const equal=(a,b)=>types.every(i=>a[i]===b[i]);
 const orderOK=(a,blank)=>Array.isArray(a)&&a.length===4&&types.every(i=>digit(a[i])||(blank&&a[i]===null));
 function restore(d){
   if(!d||!Array.isArray(d.slots)||d.slots.length!==36||
     !d.slots.every((v,i)=>v===null||(valid(v)&&spaces.includes(i)))||
     !orderOK(d.order,true)||!valid(d.active)||!Array.isArray(d.marks)||
     !d.marks.every(i=>Number.isInteger(i)&&valid(d.slots[i]))||
     new Set(d.marks).size!==d.marks.length||!Array.isArray(d.attempts)||
     ![d.covered,d.helped,d.started,d.tested,d.lit].every(x=>typeof x==='boolean'))return null;
   const counts=totals(d);
   if(new Set(counts).size!==4||!counts.every(n=>n>=2&&n<=7))return null;
   if(!d.started&&(d.marks.length||d.covered||d.helped||d.attempts.length||d.order.some(n=>n!==null)))return null;
   let sawHelp=false;
   for(const [i,a] of d.attempts.entries()){
     if(!a||!orderOK(a.order,false)||typeof a.helped!=='boolean'||(sawHelp&&!a.helped)||
       equal(a.order,counts)!==(d.lit&&i===d.attempts.length-1))return null;
     sawHelp=a.helped;
   }
   if((sawHelp&&!d.helped)||(d.lit&&!d.tested)||
      (d.tested&&(!d.attempts.length||!equal(d.order,d.attempts.at(-1).order))))return null;
   return d;
 }
 function mark(d,i){
   if(!d.started||d.covered||d.lit||!Number.isInteger(i)||!valid(d.slots[i]))return;
   const index=d.marks.indexOf(i);
   if(index===-1)d.marks.push(i);else d.marks.splice(index,1);
 }
 function enter(d,n){
   if(!d.started||d.lit||!(n===null||digit(n)))return;
   if(d.order[d.active]!==n){d.order[d.active]=n;d.tested=false}
 }
 function test(d){
   if(!d.started||d.lit||!orderOK(d.order,false))return false;
   d.attempts.push({order:d.order.slice(),helped:d.helped});
   d.tested=true;d.lit=equal(d.order,totals(d));return true;
 }
 // The visible test uses the order only. It never fills by following marks.
 function result(d){
   const left=d.tested?d.order.slice():[0,0,0,0];
   const filled=d.slots.map(k=>{
     if(k===null||!left[k])return false;
     left[k]--;return true;
   });
   return {filled,spares:left};
 }
 return {fresh,restore,mark,enter,test,result};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQPlugs;

// The shared practice and quick trials use the same offers. Slots 0–8 are
// physical positions, not scores. A dark socket is 0 and cannot score.
const WallRules=(()=>{
 const sets=[];
 for(let a=1;a<=6;a++)for(let b=a+1;b<=7;b++)for(let c=b+1;c<=8;c++)for(let d=c+1;d<=9;d++)sets.push([a,b,c,d]);
 const wins=total=>total>=32 && total<=40 && total%2===0;
 const total=hits=>hits.reduce((s,n)=>s+n,0);
 const finishes=score=>[1,2,3,4,5,6,7,8,9].filter(n=>wins(score+n));
 function offers(score){
   // Before the first crossing, offer a way to stop if one is in reach.
   // Once a player crosses 32, draws are unassisted. Even 39 may miss.
   const end=score<32?finishes(score):[];
   return sets.filter(nums=>!end.length||nums.some(n=>end.includes(n)));
 }
 function next(score,previous=[],last=-1,random=Math.random){
   const pick=list=>list[Math.floor(random()*list.length)];
   const pool=offers(score).filter(nums=>!nums.every(n=>previous.includes(n)));
   const numbers=pick(pool).slice();
   for(let i=3;i>0;i--){
     const j=Math.floor(random()*(i+1));
     [numbers[i],numbers[j]]=[numbers[j],numbers[i]];
   }
   const slots=Array(9).fill(0);
   const free=slots.map((_,i)=>i).filter(i=>i!==last);
   // At least five positions are still free for the final digit. Leave
   // one previous socket dark and never repeat a digit in its old socket.
   for(const [i,n] of numbers.entries()){
     const pos=pick(free.filter(j=>previous[j]!==n &&
       (i!==0||!previous[j])));
     slots[pos]=n;free.splice(free.indexOf(pos),1);
   }
   return slots;
 }
 const windowMs=6000;
 function fresh(quick,random){
   return {quick,phase:'live',hits:[],slots:next(0,[],-1,random),left:windowMs,
     refreshes:quick?1:0,log:[],answer:'',share:'',reason:''};
 }
 function stop(s,reason='stop'){
   if(s.phase!=='live'||(reason==='stop'&&!s.hits.length))return;
   s.phase='over';s.reason=reason;
 }
 function tap(s,i,random){
   if(s.phase!=='live'||!Number.isInteger(i)||!s.slots[i])return;
   const number=s.slots[i];
   s.log.push({board:s.slots.slice(),slot:i,left:s.left});
   s.hits.push(number);
   const score=total(s.hits);
   if(score>40)stop(s,'over');
   else{s.slots=next(score,s.slots,i,random);s.left=windowMs}
 }
 function tick(s,ms,random){
   if(s.phase!=='live'||!s.quick||!(ms>0))return;
   s.left=Math.max(0,s.left-ms);
   if(s.left)return;
   s.log.push({board:s.slots.slice(),slot:null,left:0});
   if(!s.refreshes){stop(s,'time');return}
   s.refreshes=0;s.slots=next(total(s.hits),s.slots,-1,random);s.left=windowMs;
 }
 return {sets,wins,total,finishes,offers,next,fresh,stop,tap,tick,windowMs};
})();
if(typeof module==='object')module.exports=WallRules;

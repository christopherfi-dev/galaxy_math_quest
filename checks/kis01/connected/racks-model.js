// Each practice rack can receive exactly one spare, including an even rack.
// Keep the original counts immutable. Test the whole arrangement on request.
const GMQRacks=(()=>{
 const five=(a,ok)=>Array.isArray(a)&&a.length===5&&a.every(ok);
 const validCounts=a=>five(a,n=>Number.isInteger(n)&&n>=3&&n<=9)&&
   a.filter(n=>n%2).length>=2&&a.some(n=>n%2===0);
 const choices=a=>five(a,n=>n===0||n===1);
 const paired=(counts,add)=>counts.every((n,i)=>(n+add[i])%2===0);
 function fresh(random=Math.random){
   let counts;
   do{counts=Array.from({length:5},()=>3+Math.floor(random()*7))}while(!validCounts(counts));
   return {counts,add:[0,0,0,0,0],started:false,helped:false,attempts:[],locked:false};
 }
 function restore(d){
   if(!d||!validCounts(d.counts)||!choices(d.add)||!Array.isArray(d.attempts)||
     ![d.started,d.helped,d.locked].every(x=>typeof x==='boolean'))return null;
   if(!d.started&&(d.add.some(Boolean)||d.attempts.length||d.helped||d.locked))return null;
   let sawHelp=false;
   for(const [i,t] of d.attempts.entries()){
     if(!t||!choices(t.add)||typeof t.helped!=='boolean'||(sawHelp&&!t.helped)||
        paired(d.counts,t.add)!==(d.locked&&i===d.attempts.length-1))return null;
     sawHelp=t.helped;
   }
   if(sawHelp&&!d.helped)return null;
   if(d.locked&&(!d.attempts.length||!paired(d.counts,d.add)))return null;
   return d;
 }
 function toggle(d,i){
   if(d.started&&!d.locked&&Number.isInteger(i)&&i>=0&&i<5)d.add[i]=1-d.add[i];
 }
 function lock(d){
   if(!d.started||d.locked)return;
   d.attempts.push({add:d.add.slice(),helped:d.helped});
   d.locked=paired(d.counts,d.add);
   if(!d.locked)return d.add.some((a,i)=>a&&d.counts[i]%2===0)?
     'A counter has no partner. Did a spare start a new row?':
     'One or more counters need a partner. Where could a spare finish a pair?';
 }
 return {fresh,restore,toggle,lock};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQRacks;

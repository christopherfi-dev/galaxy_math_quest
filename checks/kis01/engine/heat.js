// Each column records the number of hot spots. Convert to drops only with the
// scale of the current test. The optional trial cannot change cooled pipes.
const GMQHeat=(()=>{
 const names=['Pump','Coil','Core','Jets'];
 const integers=(xs,min,max)=>Array.isArray(xs)&&xs.length===4&&xs.every(x=>Number.isInteger(x)&&x>=min&&x<=max);
 const choose=(xs,r)=>xs.splice(Math.floor(r()*xs.length),1)[0];
 function fresh(random=Math.random){
   const pool=[2,3,4,5,6,7,8],spots=names.map(()=>choose(pool,random));
   const other=choose([0,1,2,3].filter(i=>spots[i]!==Math.max(...spots)),random);
   return {spots,other,bars:[0,0,0,0],stage:'bars',draft:'',help:[],tries:[],started:false};
 }
 const example=()=>({...fresh(()=>0),spots:[7,4,2,8],other:2,started:true});
 const most=d=>d.spots.indexOf(Math.max(...d.spots));
 const scale=d=>['double','tested'].includes(d.stage)?2:1;
 const cool=d=>['cool','double','tested'].includes(d.stage);
 const gap=d=>(d.spots[most(d)]-d.spots[d.other])*scale(d);
 const matches=d=>d.spots.filter((n,i)=>d.bars[i]===n).length;
 // Dots are spread across the length of each pipe. Never infer a count
 // from the position of its last dot.
 const positions=(d,i)=>Array.from({length:d.spots[i]},(_,j)=>(3*j+5*i)%8);
 function act(d,task,n){
   const stage=d.stage,asking=['gap','double'].includes(stage);
   function record(value){
     d.tries.push({stage,value,helped:d.help.includes(stage)});
   }
   if(task==='help'&&(!cool(d)||asking)&&!d.help.includes(stage))d.help.push(stage);
   if(task==='bar'&&stage==='bars'&&Number.isInteger(n)&&n>=0&&n<32){
     const i=Math.floor(n/8),h=n%8+1;
     d.bars[i]=d.bars[i]===h?h-1:h;
   }
   if(task==='check'&&stage==='bars'){
     if(d.bars.includes(0))return 'Make a bar for each pipe first.';
     record([...d.bars]);
     const count=matches(d);
     if(count!==4)return count+' of the 4 bars '+(count===1?'matches':'match')+'. Count the spots again.';
     d.stage='first';
   }
   if(task==='first'&&stage==='first'&&Number.isInteger(n)&&names[n]){
     record(n);
     if(n!==most(d))return 'That pipe can wait. Look for the tallest bar.';
     d.stage='gap';
   }
   if(asking){
     if(task==='digit'&&Number.isInteger(n)&&n>=0&&n<=9){
       if(d.draft.length===2)return 'Tap Erase to change the number.';
       d.draft=(d.draft==='0'?'':d.draft)+String(n);
     }
     if(task==='erase')d.draft=d.draft.slice(0,-1);
     if(task==='send'){
       if(!d.draft)return 'Enter the extra drops first.';
       const value=Number(d.draft);
       record(value);
       if(value!==gap(d))return value>gap(d)?
         'Too much water. How many drops are between the tops of the two bars?':
         'Too little water. How many drops does each step stand for?';
       d.stage=stage==='gap'?'cool':'tested';
     }
   }
   if(task==='extra'&&stage==='cool'){d.stage='double';d.draft=''}
 }
 // A corrupted or stale guest cannot silently skip a step. Replay each
 // scored action, preserving whether that child had asked for help yet.
 function restore(d){
   if(!d||!integers(d.spots,2,8)||new Set(d.spots).size!==4||
      !Number.isInteger(d.other)||d.other<0||d.other>3||d.other===most(d)||
      !integers(d.bars,0,8)||typeof d.started!=='boolean'||!Array.isArray(d.help)||
      !Array.isArray(d.tries)||typeof d.draft!=='string'||!/^([1-9]?[0-9])?$/.test(d.draft))return null;
   const r={...d,bars:[0,0,0,0],stage:'bars',draft:'',tries:[],help:[]};
   const advance=()=>{
     if(r.stage==='cool'&&scale(d)===2)act(r,'extra');
   };
   for(const t of d.tries){
     advance();
     if(!t||r.stage!==t.stage||typeof t.helped!=='boolean')return null;
     if(t.helped)act(r,'help');
     if(t.helped!==r.help.includes(t.stage))return null;
     const v=t.value;
     if(t.stage==='bars'&&integers(v,1,8)){r.bars=v;act(r,'check')}
     else if(t.stage==='first'&&Number.isInteger(v)&&v>=0&&v<=3)act(r,'first',v);
     else if(['gap','double'].includes(t.stage)&&Number.isInteger(v)&&v>=0&&v<=99){
       r.draft=String(v);act(r,'send');
     }else return null;
   }
   advance();
   if(d.stage!==r.stage)return null;
   if(d.help.includes(r.stage))act(r,'help');
   if(JSON.stringify(d.help)!==JSON.stringify(r.help))return null;
   if(!d.started&&(d.tries.length||d.help.length||d.bars.some(Boolean)))return null;
   if(d.stage!=='bars'&&matches(d)!==4)return null;
   if(!['gap','double'].includes(d.stage)&&r.draft!==d.draft)return null;
   return d;
 }
 return {names,fresh,example,most,matches,positions,scale,cool,gap,act,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQHeat;

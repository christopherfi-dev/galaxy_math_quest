// Keep the generator used by KIS 07 at 048902c.
const GMQFuel=(()=>{
function fuelChart(random=Math.random) {
  const integer=(lo,hi)=>lo+Math.floor(random()*(hi-lo+1));
  const rows=[],second=integer(2,12),best=second+integer(2,6);
  for(let i=0;i<5;i++){
    const first=integer(33,54), add=integer(31,52);
    const pump=i===2 ? -integer(1,6) : integer(0,17);
    // The tempting third plan looks competitive if the pilot counts fuel too early.
    const balance=i===0?best:i===1?second:i===2?integer(3,18):-integer(1,6);
    rows.push({cost:[first,100-first-pump,add+pump-balance],add});
  }
  for(let i=4;i>0;i--){
    const j=integer(0,i);
    [rows[i],rows[j]]=[rows[j],rows[i]];
  }
  return rows;
}

 const names=['Coral','Jade','Amber','Iris','Azure'];
 const stopped=f=>f.stage==='short'||(f.leg<3&&['mark','filed'].includes(f.stage));
 const numeric=f=>['left','fill','short'].includes(f.stage);
 const count=d=>d.flights.filter(f=>f.stage==='filed').length;
 const stage=d=>d.winner!==null?'done':count(d)===5?'best':d.active===null?'choose':d.flights[d.active].stage;
 const blank=()=>({stage:'ask',leg:0,tank:100,short:0,draft:'',helps:[],attempts:[]});
 function start(routes){
   return {routes,active:null,flights:routes.map(blank),choices:[],winner:null};
 }
 const fresh=(r=Math.random)=>start(fuelChart(r));
 // Includes a tempting but inaccessible pump, and a landing at zero.
 const example=()=>start([
   {cost:[38,51,37],add:36},{cost:[43,60,22],add:32},
   {cost:[48,52,29],add:43},{cost:[53,37,46],add:35},{cost:[50,41,52],add:39}
 ]);
 function validMap(rows){
   if(!Array.isArray(rows)||rows.length!==5)return false;
   const good=[];
   let blocked=0;
   for(const r of rows){
     if(!r||!Array.isArray(r.cost)||r.cost.length!==3||
        ![...r.cost,r.add].every(x=>Number.isInteger(x)&&x>0&&x<=100))return false;
     const [a,b,c]=r.cost,atPump=100-a-b,left=atPump+r.add-c;
     if(a>=100||atPump+r.add>100)return false;
     if(atPump<0)blocked++;
     else if(left>=0)good.push(left);
   }
   return blocked===1&&good.length===2&&good[0]!==good[1];
 }
 const task=f=>f.stage+'-'+f.leg;
 const need=(r,f)=>f.stage==='fill'?r.add:r.cost[f.stage==='left'?f.leg-1:f.leg];
 function expected(r,f){
   const v=need(r,f);
   switch(f.stage){
     case 'ask':return f.tank>=v;
     case 'left':return f.tank-v;
     case 'fill':return f.tank+v;
     case 'short':return v-f.tank;
     case 'mark':return f.leg===3;
   }
 }
 function submit(r,f,value){
   if(f.stage==='filed'||(numeric(f)?!Number.isInteger(value)||value<0||value>999:typeof value!=='boolean'))return;
   const id=task(f),correct=expected(r,f),ok=value===correct;
   f.attempts.push({task:id,value,ok,helped:f.helps.includes(id)});
   if(!ok){
     if(f.stage==='ask')return f.tank===need(r,f)?'You can land with an empty tank.':'Compare “In tank” with “Fuel needed”. Is there enough?';
     if(f.stage==='mark')return 'Where did your ship stop? Check the map.';
     if(f.stage==='short')return 'Count up from your fuel to the amount you need.';
     if(f.stage==='fill')return 'The pump puts fuel into your tank. Check the two amounts.';
     return 'The ship used fuel on the way. Check how much is left.';
   }
   f.draft='';
   if(f.stage==='mark'){f.stage='filed';return}
   if(f.stage==='ask'){
     if(value){f.leg++;f.stage='left'}
     else f.stage='short';
     return;
   }
   if(f.stage==='short'){f.short=value;f.stage='mark';return}
   f.tank=value;
   f.stage=f.leg===3?'mark':f.leg===2&&f.stage==='left'?'fill':'ask';
 }
 function act(d,action,v){
   const phase=stage(d),f=d.flights[d.active],r=d.routes[d.active];
   if(phase==='done')return;
   if(action==='map'){d.active=null;return}
   if(action==='route'&&Number.isInteger(v)&&d.flights[v]){
     const flight=d.flights[v];
     if(phase==='choose'&&flight.stage!=='filed')d.active=v;
     if(phase==='best'&&flight.leg===3){
       d.choices.push(v);
       if(d.flights.some(t=>t.leg===3&&t.tank>flight.tank))return 'You can land there. Which tank has more fuel left?';
       d.winner=v;
     }
     return;
   }
   if(!f)return;
   if(action==='help'&&!f.helps.includes(task(f)))f.helps.push(task(f));
   if(numeric(f)){
     if(action==='digit'&&Number.isInteger(v)&&v>=0&&v<=9){
       if(f.draft.length>=3)return 'Tap Erase to change your answer.';
       f.draft=(f.draft==='0'?'':f.draft)+v;
     }
     if(action==='erase')f.draft=f.draft.slice(0,-1);
     if(action!=='check')return;
     if(!f.draft)return 'Enter the fuel amount first.';
     return submit(r,f,Number(f.draft));
   }
   if(action!=='decide'||typeof v!=='boolean')return;
   const msg=submit(r,f,v);
   if(f.stage==='filed')d.active=null;
   return msg;
 }
 // Restore the tank from the child's submissions, never from a saved
 // balance or verdict alone. Each route has its own work in progress.
 function restore(d){
   if(!d||!validMap(d.routes)||!Array.isArray(d.flights)||d.flights.length!==5||
      !Array.isArray(d.choices))return null;
   const recovered=start(d.routes);
   for(let i=0;i<5;i++){
     const src=d.flights[i],f=recovered.flights[i];
     if(!src||!Array.isArray(src.attempts)||!Array.isArray(src.helps))return null;
     for(const a of src.attempts){
       if(!a||a.task!==task(f)||f.stage==='filed')return null;
       if(a.helped&&!f.helps.includes(a.task))f.helps.push(a.task);
       const len=f.attempts.length;
       submit(d.routes[i],f,a.value);
       if(f.attempts.length!==len+1||f.attempts[len].ok!==a.ok||f.attempts[len].helped!==a.helped)return null;
     }
     if(f.stage!=='filed'&&src.helps.includes(task(f))&&!f.helps.includes(task(f)))f.helps.push(task(f));
     if(JSON.stringify(f.helps)!==JSON.stringify(src.helps)||
        !['leg','tank','stage','short'].every(k=>src[k]===f[k])||
        typeof src.draft!=='string'||! /^(0|[1-9][0-9]{0,2})?$/.test(src.draft)||
        (src.draft&&!numeric(f)))return null;
     f.draft=src.draft;
   }
   if(d.active!==null)act(recovered,'route',d.active);
   if(recovered.active!==d.active||recovered.choices.length)return null;
   for(const pick of d.choices){
     const n=recovered.choices.length;
     act(recovered,'route',pick);
     if(recovered.choices.length===n)return null;
   }
   return recovered.winner===d.winner?recovered:null;
 }
 return {names,fresh,example,validMap,restore,need,stopped,count,stage,numeric,act};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQFuel;

// The stored field names and outcome IDs predate the heat gauge. Keep them
// so that saved drafts, landings and optional totals replay unchanged.
// Commit each prediction before the flight so closing the window cannot
// change a result. Replaying a flight never counts as a new attempt.
const GMQRoutes=(()=>{
 const limit=40;
 const stars=[1,5,10,25];
 const ports=['Satellite','Telescope','KIS Station'];
 const sum=values=>values.reduce((a,v)=>a+v,0);
 const pick=(xs,r)=>xs[Math.floor(r()*xs.length)];
 function shuffle(a,r){
   a=a.slice();
   for(let i=a.length-1;i>0;i--){
     const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];
   }
   return a;
 }
 function fresh(r=Math.random){
   const two=pick([[[1,5,10],[25,1,5]],[[5,5,10],[1,1,25]],[[1,10,10],[25,5,5]]],r);
   const five=pick([[[25,5,1,1,5],[25,10,1,1,5]],[[10,10,10,5,5],[25,10,5,5,1]],
                    [[25,1,1,1,10],[10,10,10,10,1]],[[1,10,10,5,10],[10,5,1,25,5]]],r);
   return start([[[5,10]],shuffle(two,r).map(x=>shuffle(x,r)),shuffle(five,r).map(x=>shuffle(x,r))]);
 }
 function start(maps){
   return {maps,leg:0,phase:'plan',choice:0,answers:[[''],['',''],['','']],help:[],
     tries:[],log:[],refill:'',checks:[],filled:false};
 }
 const example=()=>start([[[5,10]],[[10,1,5],[5,25,1]],[[25,1,5,10,1],[10,5,10,5,10]]]);
 function heatTrail(route){
   let total=0;
   return route.map(value=>total+=value);
 }
 const available=d=>d.leg===2?limit:Infinity;
 const selected=d=>d.maps[d.leg]?.[d.choice]||null;
 const cost=d=>d.log.map((index,i)=>sum(d.maps[i][index]));
 const answer=d=>d.phase==='home'?d.refill:d.answers[d.leg][d.choice]??'';
 function outcome(values,water,cap=Infinity){
   if(water>cap)return {result:'over',left:water,used:[]};
   const used=[];
   for(const v of values){
     if(water<v)return {result:'short',left:water,used,need:v};
     water-=v;used.push(water);
   }
   return {result:water?'spare':'land',left:water,used};
 }
 function act(d,action,n){
   if(action==='next'&&d.phase==='land'){
     d.leg++;d.choice=null;d.phase=d.leg===3?'home':'plan';return;
   }
   if(d.phase==='land'||d.filled)return;
   if(action==='choose'&&d.phase==='plan'&&Number.isInteger(n)&&d.maps[d.leg][n]){
     d.choice=n;return;
   }
   if(action==='help'&&!d.help.includes(d.leg))d.help.push(d.leg);
   const home=d.phase==='home';
   if(!home&&!selected(d))return;
   const save=v=>{if(home)d.refill=v;else d.answers[d.leg][d.choice]=v};
   const entry=answer(d);
   if(action==='erase')save(entry.slice(0,-1));
   if(action==='digit'&&Number.isInteger(n)&&n>=0&&n<=9){
     if(entry.length===3)return 'Tap Erase to change the number.';
     save((entry==='0'?'':entry)+n);
   }
   if(action!=='fly')return;
   if(!entry)return 'Enter the heat total first.';
   const water=Number(entry),helped=d.help.includes(d.leg);
   if(home){
     d.checks.push({water,helped});
     d.filled=water===sum(cost(d));
     return d.filled?undefined:'Add the three flight totals. Count each flight once.';
   }
   const run=outcome(selected(d),water,available(d));
   d.tries.push({leg:d.leg,path:d.choice,water,helped,result:run.result});
   if(run.result==='land'){
     d.log.push(d.choice);
     d.phase='land';
   }
   return run;
 }
 function restore(d){
   if(!d||!Array.isArray(d.maps)||d.maps.length!==3||
      !d.maps.every((m,i)=>Array.isArray(m)&&m.length===(i?2:1)&&m.every(a=>
       Array.isArray(a)&&a.length===[2,3,5][i]&&a.every(v=>stars.includes(v))))||
      d.maps[2].filter(x=>sum(x)<=limit).length!==1||
      !Array.isArray(d.help)||!Array.isArray(d.tries)||!Array.isArray(d.checks)||
      !Array.isArray(d.answers)||d.answers.length!==3||!Array.isArray(d.log))return null;
   const ok=v=>typeof v==='string'&&/^(?:0|[1-9][0-9]{0,2})?$/.test(v);
   if(!ok(d.refill)||!d.answers.every((a,i)=>Array.isArray(a)&&a.length===d.maps[i].length&&a.every(ok)))return null;
   const s=start(d.maps);
   const advance=()=>{if(s.phase==='land')act(s,'next')};
   function attempt(t){
     if(!t||!Number.isInteger(t.water)||!ok(String(t.water)))return false;
     if(t.helped)act(s,'help');
     if(t.helped!==s.help.includes(s.leg))return false;
     if(s.phase==='home'){
       if(s.filled)return false;
       s.refill=String(t.water);act(s,'fly');return true;
     }
     if(t.leg!==s.leg||!Number.isInteger(t.path)||!s.maps[s.leg][t.path])return false;
     act(s,'choose',t.path);s.answers[s.leg][s.choice]=String(t.water);
     return act(s,'fly').result===t.result;
   }
   for(const t of d.tries){
     advance();
     if(s.phase!=='plan'||!attempt(t))return null;
   }
   if(d.phase!=='land')advance();
   if(s.leg!==d.leg||s.phase!==d.phase||String(d.log)!==String(s.log)||
      !d.log.every((v,i)=>v===s.log[i]&&Number(d.answers[i][v])===sum(d.maps[i][v])))return null;
   if(d.phase==='home'){
     for(const t of d.checks)if(!attempt(t))return null;
   }else if(d.checks.length||d.refill)return null;
   if(s.filled!==d.filled||(s.filled&&s.refill!==d.refill))return null;
   if(d.help.includes(s.leg))act(s,'help');
   if(s.help.length!==d.help.length||!d.help.every((v,i)=>v===s.help[i]))return null;
   if(d.phase==='plan'&&Number.isInteger(d.choice))act(s,'choose',d.choice);
   if(s.choice!==d.choice||d.answers.some((a,i)=>i>d.leg&&a.some(Boolean)))return null;
   return d;
 }
 return {heatTrail,limit,stars,ports,fresh,example,restore,act,answer,available,selected,cost,outcome};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQRoutes;

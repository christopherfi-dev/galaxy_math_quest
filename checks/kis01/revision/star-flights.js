// Five practice flights. The last three are close calls that need both sums.
const GMQRoutes=(()=>{
 const limit=40, FIRST_RISK=2;
 const stars=[1,5,10,25];
 const ports=['Satellite','Telescope','Radio beacon','Space camera','KIS Station'];
 const sum=values=>values.reduce((a,v)=>a+v,0);
 const pick=(xs,r)=>xs[Math.floor(r()*xs.length)];
 // A trip saved before 23 December has three flights. Home is always last.
 const place=(d,i)=>i===d.maps.length-1?4:i;
 const portName=(d,i)=>ports[place(d,i)];
 const last=d=>d.leg===d.maps.length-1;
 const risky=d=>d.leg>=FIRST_RISK;
 const flown=d=>d.log.length===d.maps.length;
 function shuffle(a,r){
   a=a.slice();
   for(let i=a.length-1;i>0;i--){
     const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];
   }
   return a;
 }
 // Every group of this many stars whose heat falls between two totals.
 function groups(count,low,high,from=0,made=[]){
   if(made.length===count)return sum(made)>=low&&sum(made)<=high?[made]:[];
   return stars.slice(from).flatMap((v,i)=>groups(count,low,high,from+i,[...made,v]));
 }
 const pairs=(safe,hot,ok=()=>true)=>safe.flatMap(a=>hot.filter(b=>ok(a,b)).map(b=>[a,b]));
 const mixed=g=>new Set(g).size>1;
 const pool=[
   [[[5,10]]],
   [[[1,5,10],[25,1,5]],[[5,5,10],[1,1,25]],[[1,10,10],[25,5,5]]],
   pairs(groups(5,35,38),groups(5,42,46)),
   // One star more or less than the other path, so counting stars doesn't tell.
   pairs([...groups(6,39,40),...groups(7,39,40)],[...groups(6,41,41),...groups(7,41,41)],(a,b)=>a.length+b.length<14),
   pairs([...groups(7,39,40),...groups(8,39,40).filter(mixed)],[...groups(7,41,41),...groups(8,41,41)],(a,b)=>a.length+b.length>14)
     // Make the longer path the safe one as often as the shorter one.
     .flatMap(m=>m[0].length>m[1].length?[m,m,m]:[m])
 ];
 const key=map=>map.map(p=>p.slice().sort((a,b)=>a-b).join()).sort().join('|');
 function maps(r,old){
   return pool.map((choices,i)=>{
     if(old&&i<FIRST_RISK)return old[i];
     const fresh=old?choices.filter(m=>key(m)!==key(old[i])):choices;
     return i?shuffle(pick(fresh,r),r).map(p=>shuffle(p,r)):[[5,10]];
   });
 }
 // A later round starts at Flight 3. The first two flights stay flown.
 function start(maps,round=0,from){
   const d={maps,round,leg:0,phase:'plan',choice:0,answers:maps.map(m=>m.map(()=>'')),help:[],
     tries:[],log:[],refill:'',checks:[],filled:false};
   if(round){
     Object.assign(d,{leg:FIRST_RISK,choice:null,log:from.log.slice(0,FIRST_RISK),help:from.help.filter(v=>v<FIRST_RISK)});
     for(let i=0;i<FIRST_RISK;i++)d.answers[i]=from.answers[i].slice();
   }
   return d;
 }
 const fresh=(r=Math.random)=>start(maps(r));
 function heatTrail(route){
   let total=0;
   return route.map(value=>total+=value);
 }
 const available=d=>risky(d)?limit:Infinity;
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
 const misses=d=>d.tries.filter(t=>t.leg===d.leg&&(t.round??0)===d.round&&t.result!=='land').length;
 // The miss this child is checking again, if there is one.
 const recheck=d=>d.maps.length===5&&risky(d)&&d.phase==='plan'&&misses(d)?d.tries.at(-1):null;
 function act(d,action,n,r=Math.random){
   if(action==='next'&&d.phase==='land'){
     d.leg++;d.choice=null;d.phase=d.leg===d.maps.length?'home':'plan';return;
   }
   if(action==='next'&&d.phase==='back'){
     // Keep every try. Flights 3 to 5 get different numbers.
     const tries=d.tries;
     Object.assign(d,start(maps(r,d.maps),d.round+1,d),{tries});return;
   }
   if(d.phase==='land'||d.phase==='back'||d.filled)return;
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
   // One digit is a slip of the finger on the longer flights, not a guess.
   if(!entry||(!home&&risky(d)&&entry.length<2))return 'Enter the heat total first.';
   const water=Number(entry),helped=d.help.includes(d.leg);
   if(home){
     d.checks.push({water,helped});
     d.filled=water===sum(cost(d));
     return d.filled?undefined:'Try again. Type a new total.';
   }
   const run=outcome(selected(d),water,available(d));
   d.tries.push({leg:d.leg,path:d.choice,water,helped,result:run.result,round:d.round,total:sum(selected(d))});
   if(run.result==='land'){
     d.log.push(d.choice);
     d.phase='land';
   }else if(d.maps.length===5&&risky(d)){
     // One chance to check the sums. A second miss on this flight goes back.
     if(misses(d)>1)d.phase='back';
     else save('');
   }
   return run;
 }
 const okMaps=maps=>Array.isArray(maps)&&[3,5].includes(maps.length)&&
   maps.every((m,i)=>Array.isArray(m)&&m.length===(i?2:1)&&m.every(a=>Array.isArray(a)&&a.every(v=>stars.includes(v))&&
     (i<3?a.length===[2,3,5][i]:a.length>=i+3&&a.length<=i+4)))&&
   maps.slice(FIRST_RISK).every(m=>m.filter(x=>sum(x)<=limit).length===1);
 function restore(d){
   if(!d||!okMaps(d.maps)||!Array.isArray(d.help)||!Array.isArray(d.tries)||!Array.isArray(d.checks)||
      !Array.isArray(d.answers)||d.answers.length!==d.maps.length||!Array.isArray(d.log))return null;
   const ok=v=>typeof v==='string'&&/^(?:0|[1-9][0-9]{0,2})?$/.test(v);
   if(!ok(d.refill)||!d.answers.every((a,i)=>Array.isArray(a)&&a.length===d.maps[i].length&&a.every(ok)))return null;
   const round=d.round??0;
   if(!Number.isInteger(round)||round<0||(round&&d.maps.length!==5))return null;
   if(round&&(d.log.length<FIRST_RISK||!d.log.every((v,i)=>d.maps[i]?.[v])))return null;
   const s=start(d.maps,round,d);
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
     return act(s,'fly')?.result===t.result;
   }
   for(const t of d.tries){
     if(!t||(t.round??0)>round)return null;
     if((t.round??0)<round)continue;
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
   d.round=round;
   return d;
 }
 // A finished three-flight trip keeps its log and card. An unfinished one
 // keeps its first two flights and gets the new flights ahead of it.
 function upgrade(d,r=Math.random){
   if(!d||d.maps.length!==3||flown(d))return d;
   const n=start([d.maps[0],d.maps[1],...maps(r).slice(2)]);
   n.answers[0]=d.answers[0];n.answers[1]=d.answers[1];
   n.tries=d.tries.filter(t=>t.leg<2);
   n.help=d.help.filter(v=>v<2);
   return Object.assign(n,{log:d.log,leg:d.leg,phase:d.phase,choice:d.leg<2?d.choice:null});
 }
 return {heatTrail,limit,stars,ports,portName,place,last,risky,flown,fresh,maps,pool,sum,restore,upgrade,recheck,act,answer,available,selected,cost,outcome};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQRoutes;

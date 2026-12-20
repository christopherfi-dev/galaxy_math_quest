const assert=require('node:assert/strict'),test=require('node:test'),F=require('./fuel.js');
const copy=d=>JSON.parse(JSON.stringify(d));
function held(d){assert.deepEqual(F.restore(copy(d)),d)}
function see(d,s){assert.equal(F.stage(d),s)}
function number(d,n){
 for(const c of String(n))F.act(d,'digit',+c);
 F.act(d,'check');
}
// Solve from the numbers on the map, independently of the transition code.
function trip(d,i,errors=false){
 const r=d.routes[i];let tank=100;
 F.act(d,'route',i);
 for(let j=0;j<3;j++){
   see(d,'ask');
   const can=tank>=r.cost[j];
   if(errors){F.act(d,'decide',!can);see(d,'ask');held(d)}
   F.act(d,'decide',can);
   if(!can){
     see(d,'short');number(d,r.cost[j]-tank);break;
   }
   see(d,'left');tank-=r.cost[j];number(d,tank);
   if(j===1){see(d,'fill');tank+=r.add;number(d,tank)}
 }
 see(d,'mark');
 const possible=r.cost[0]+r.cost[1]<=100&&100+r.add>=r.cost.reduce((a,b)=>a+b);
 if(errors){F.act(d,'decide',!possible);see(d,'mark')}
 F.act(d,'decide',possible);
 if(errors)held(d);
 return possible?tank:-1;
}
test('10,000 charts, every row can win, one missed pump and two failed final legs per chart',()=>{
 let seed=52101;
 const rng=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 let zero=0;const winners=new Set();
 for(let k=0;k<10000;k++){
   const d=F.fresh(rng);assert.ok(F.validMap(d.routes));
   const left=[];
   for(const i of [4,1,3,2,0])left[i]=trip(d,i);
   see(d,'best');assert.equal(F.count(d),5);
   assert.equal(d.flights.filter(f=>f.leg===1).length,1);
   assert.equal(d.flights.filter(f=>f.leg===2).length,2);
   const max=Math.max(...left),winner=left.indexOf(max);
   assert.equal(left.filter(n=>n===max).length,1);
   winners.add(winner);
   for(const r of d.routes)if(r.cost[0]+r.cost[1]===100)zero++;
   for(let i=0;i<5;i++)if(i!==winner){F.act(d,'route',i);see(d,'best')}
   F.act(d,'route',winner);assert.equal(d.winner,winner);see(d,'done');
   if(k%100===0)held(d);
 }
 assert.equal(winners.size,5);assert.ok(zero>0);
});
test('reach a pump with zero, reject an unreachable refill and keep the larger landing',()=>{
 const d=F.example();
 const left=d.routes.map((_,i)=>trip(d,i,true));
 assert.deepEqual(left,[10,-1,14,-1,-1]);
 assert.equal(d.flights[1].short,3);
 assert.equal(d.flights[1].tank,57);
 assert.ok(!d.flights[1].attempts.some(a=>a.task==='fill-2'));
 assert.ok(d.flights[2].attempts.some(a=>a.task==='left-2'&&a.value===0&&a.ok));
 F.act(d,'route',0);see(d,'best');held(d);
 F.act(d,'route',2);see(d,'done');held(d);
 assert.deepEqual(d.choices,[0,2]);
});
test('two interrupted routes retain different drafts, retries and help',()=>{
 const d=F.example();
 for(const i of [0,1]){
   F.act(d,'route',i);F.act(d,'decide',true);number(d,23+i);held(d);
   F.act(d,'help');F.act(d,'map');held(d);
 }
 assert.deepEqual(d.flights.slice(0,2).map(f=>f.draft),['23','24']);
 F.act(d,'route',0);F.act(d,'erase');F.act(d,'erase');number(d,62);held(d);
 assert.deepEqual(d.flights[0].attempts.map(a=>a.helped),[false,false,true]);
});
test('corrupt tank, refill, submission, early label and winner cannot earn a plan',()=>{
 const d=F.example();trip(d,0);
 for(const mutate of [s=>s.winner=0,s=>s.routes[0].add=200,s=>s.flights[0].tank++,
 s=>s.flights[0].attempts[0].value=false,s=>s.flights[1].stage='filed',s=>s.flights[0].draft='3']){
   const invalid=copy(d);mutate(invalid);assert.equal(F.restore(invalid),null);
 }
 held(d);
});

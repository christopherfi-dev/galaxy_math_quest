const {test}=require('node:test'),assert=require('node:assert/strict'),R=require('./routes');
const copy=d=>JSON.parse(JSON.stringify(d));
const saved=d=>assert.deepEqual(R.restore(copy(d)),d);
const enter=(d,n)=>{while(R.answer(d))R.act(d,'erase');for(const c of String(n))R.act(d,'digit',+c)};
const send=(d,n)=>{enter(d,n);return R.act(d,'fly')};
const sum=values=>values.reduce((a,b)=>a+b,0);

test('An estimate of 12 is too low. Changing one digit reaches the satellite',()=>{
 const d=R.example();
 assert.deepEqual(send(d,12),{result:'short',used:[7],left:7,need:10});saved(d);
 R.act(d,'help');assert.equal(send(d,16).left,1);
 R.act(d,'erase');R.act(d,'digit',5);assert.equal(R.act(d,'fly').result,'land');
 saved(d);const before=copy(d);
 R.act(d,'fly');R.act(d,'digit',8);assert.deepEqual(d,before);
 assert.deepEqual(d.tries.map(x=>x.helped),[false,true,true]);
});
test('two drafts, right sum but too hot, then an optional flight log total',()=>{
 const d=R.example();send(d,15);R.act(d,'next');saved(d);
 R.act(d,'choose',1);enter(d,31);R.act(d,'choose',0);enter(d,16);saved(d);
 assert.deepEqual(d.answers[1],['16','31']);
 R.act(d,'fly');R.act(d,'next');R.act(d,'choose',0);
 assert.equal(send(d,42).result,'over');assert.equal(send(d,40).result,'short');saved(d);
 R.act(d,'choose',1);assert.equal(send(d,40).result,'land');saved(d);
 assert.equal(d.log.length,3);assert.deepEqual(R.cost(d),[15,16,40]);
 R.act(d,'next');send(d,70);assert.ok(!d.filled);saved(d);
 send(d,71);assert.ok(d.filled);saved(d);
});
test('1,000 trips, every heat prediction up to 125 on every path, both choices of second flight',()=>{
 let seed=12;
 const rnd=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 const caps=new Set();
 for(let i=0;i<1000;i++){
   const base=R.fresh(rnd);
   base.maps.forEach((m,leg)=>m.forEach(path=>{
     assert.equal(path.length,[2,3,5][leg]);
     const total=sum(path),cap=leg===2?40:Infinity;
     const trail=R.heatTrail(path);
     assert.equal(trail.length,path.length);
     trail.forEach((reading,index)=>assert.equal(reading,sum(path.slice(0,index+1))));
     assert.equal(trail.at(-1),total);
     if(leg<2)assert.ok(total<=R.limit);
     for(let water=0;water<=125;water++){
       const result=R.outcome(path,water,cap);
       assert.equal(result.result,water>cap?'over':water<total?'short':water>total?'spare':'land');
       result.used.forEach((left,k)=>assert.equal(left,water-sum(path.slice(0,k+1))));
     }
   }));
   const options=base.maps[2].map(sum);
   assert.equal(options.filter(n=>n<=40).length,1);
   const choice=options.findIndex(n=>n<=40);
   caps.add(choice);
   assert.notEqual(sum(base.maps[1][0]),sum(base.maps[1][1]));
   for(const fork of [0,1]){
     const d=copy(base);
     for(const p of [0,fork,choice]){
       R.act(d,'choose',p);send(d,sum(R.selected(d)));saved(d);R.act(d,'next');
     }
     const spent=sum(d.log.flatMap((pick,k)=>d.maps[k][pick]));
     send(d,spent);assert.ok(d.filled);saved(d);
   }
 }
 assert.equal(caps.size,2);
});
test('reject invalid completed trips and negative heat',()=>{
 const d=R.example();send(d,15);
 for(const bad of [{phase:'home'},{filled:true},{leg:1},{log:[1]},{tries:[]},{answers:[['-1'],['',''],['','']]}]){
   assert.equal(R.restore({...d,...bad}),null);
 }
});

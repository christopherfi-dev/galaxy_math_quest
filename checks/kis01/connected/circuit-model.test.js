const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('./circuit-model.js');
const roundtrip=d=>C.restore(JSON.parse(JSON.stringify(d)));
const solve=b=>[...String(b.n)].map((d,i)=>+d*10+i);

test('every three-digit board with distinct non-zero digits accepts exactly its own three place values',()=>{
 let numbers=0,checks=0;
 for(let n=123;n<=987;n++){
   if(String(n).includes('0')||new Set(String(n)).size!==3)continue;
   numbers++;
   const choices=[...String(n)].flatMap(d=>[0,1,2].map(i=>+d*10+i));
   const d={solved:0,boards:[{n,attempts:[],helped:false}]};
   let accepted=0;
   for(let mask=0;mask<512;mask++){
     checks++;
     const b=d.boards[0];
     b.on=choices.filter((_,i)=>mask&(1<<i));b.attempts.length=0;
     C.test(d);
     if(d.solved){
       assert.equal(b.on.length,3);
       assert.equal(new Set(b.on.map(x=>x%10)).size,3);
       assert.equal(b.on.reduce((sum,id)=>sum+Math.floor(id/10)*10**(2-id%10),0),n);
       accepted++;d.solved=0;
     }
   }
   assert.equal(accepted,1);
 }
 assert.equal(numbers,504);assert.equal(checks,258048);
});
test('the two boards move two digits, use each label once and start unplugged',()=>{
 let seed=19;
 for(let i=0;i<200;i++){
   const d=C.fresh(()=>((seed=seed*16807%2147483647)/2147483647));
   assert.deepEqual(roundtrip(d),d);
   const [a,b]=d.boards;
   assert.equal(solve(a).filter(x=>solve(b).includes(x)).length,1);
   for(const item of [a,b]){
     assert.equal(new Set(item.order.map(C.label)).size,9);
     assert.equal(item.on.length,0);
   }
 }
 assert.deepEqual([10,11,12,20,21,22].map(C.label),['1 hundred','1 ten','1 one','2 hundreds','2 tens','2 ones']);
});
test('a wrong answer remains editable and later help stays separate',()=>{
 const d=C.fresh(),b=C.current(d);
 const chosen=solve(b);
 const extra=b.order.find(id=>!chosen.includes(id));
 for(const x of [extra,chosen[1],chosen[2]])C.toggle(d,x);
 C.test(d);b.helped=true;
 assert.deepEqual(roundtrip(d),d);assert.equal(b.attempts[0].helped,false);
 C.toggle(d,extra);C.toggle(d,chosen[0]);
 assert.equal(b.attempts[0].on[0],extra);
 assert.equal(C.test(d),'');assert.equal(d.solved,1);
 assert.equal(b.attempts[1].helped,true);
 assert.equal(C.current(d).helped,false);
 assert.deepEqual(roundtrip(d),d);
});
test('board two retains every intermediate selection, including an incorrect one',()=>{
 const d=C.fresh();d.boards[0].on=solve(d.boards[0]);C.test(d);
 const b=C.current(d);
 for(let mask=0;mask<512;mask++){
   b.on=b.order.filter((_,i)=>mask&(1<<i));
   assert.deepEqual(roundtrip(d),d);
 }
 b.on=solve(b);C.test(d);
 const complete=roundtrip(d);
 C.toggle(d,b.on[0]);C.test(d);assert.deepEqual(d,complete);
});
test('never derive completion from three selections or an invalid draft',()=>{
 const d=C.fresh(),b=C.current(d);
 b.on=solve(b);assert.equal(roundtrip(d).solved,0);
 for(const change of [x=>x.solved=1,x=>x.boards[0].order.fill(0),x=>x.boards[1].n=707,
   x=>x.boards[0].on.push(333),x=>x.boards[0].attempts=[{}],x=>x.boards[1].helped=true]){
   const other=structuredClone(d);change(other);assert.equal(roundtrip(other),null);
 }
});

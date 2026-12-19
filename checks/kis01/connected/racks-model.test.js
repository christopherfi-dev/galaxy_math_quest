const test=require('node:test');
const assert=require('node:assert/strict');
const R=require('./racks-model');
function start(){
 const d=R.fresh();d.started=true;
 d.counts=[5,3,3,8,8];
 return d;
}
function roundtrip(d){return R.restore(JSON.parse(JSON.stringify(d)))}

test('one arrangement locks each legal set of five racks, only on request',()=>{
 let deals=0,checks=0;
 const d=start();
 for(let code=0;code<7**5;code++){
   d.counts=Array.from({length:5},(_,i)=>3+Math.floor(code/7**i)%7);
   const odd=d.counts.reduce((sum,n)=>sum+(n%2),0);
   if(odd<2||odd===5)continue;
   deals++;
   let success=0;
   for(let mask=0;mask<32;mask++){
     checks++;
     d.add=d.counts.map((_,i)=>(mask>>i)&1);
     d.attempts=[];d.locked=false;
     const answer=R.lock(d);
     if(d.locked){
       assert.equal(answer,undefined);
       assert.deepEqual(d.add,d.counts.map(n=>n%2));
       success++;
     }else assert.ok(answer);
   }
   assert.equal(success,1);
 }
 assert.equal(deals,13920);assert.equal(checks,445440);
});

test('every partial arrangement survives, including unmatched spares',()=>{
 for(let mask=0;mask<32;mask++){
   const d=start();
   d.add=d.counts.map((_,i)=>(mask>>i)&1);
   assert.deepEqual(roundtrip(d),d);
   assert.equal(d.locked,false);
   R.lock(d);assert.deepEqual(roundtrip(d),d);
 }
});

test('reversing one mistake preserves the others and the earlier unassisted attempt',()=>{
 const d=start();
 R.toggle(d,3);R.toggle(d,0);assert.match(R.lock(d),/new row/);
 d.helped=true;
 const after=roundtrip(d);
 R.toggle(after,3);assert.deepEqual(after.add,[1,0,0,0,0]);
 assert.match(R.lock(after),/finish a pair/);
 R.toggle(after,1);R.toggle(after,2);R.lock(after);
 assert.equal(after.locked,true);
 assert.deepEqual(after.attempts.map(a=>a.helped),[false,true,true]);
 assert.deepEqual(after.attempts[0].add,[1,0,0,1,0]);
 const final=roundtrip(after);
 R.toggle(final,0);R.lock(final);assert.deepEqual(final,after);
});

test('new racks have the old mix and impossible saves do not award a lock',()=>{
 for(let i=0;i<120;i++){
   const d=R.fresh();
   assert.deepEqual(roundtrip(d),d);
   assert.ok(d.counts.filter(n=>n%2).length>=2&&d.counts.some(n=>!(n%2)));
 }
 for(const change of [d=>d.add[1]=2,d=>d.counts=[3,3,5,7,9],d=>d.counts[1]=10,
   d=>d.locked=true,d=>d.attempts=[{}],d=>d.attempts=[{add:[1,1,1,0,0],helped:false}],
   d=>{d.started=false;d.add[0]=1},d=>d.counts.pop()]){
   const d=start();change(d);assert.equal(roundtrip(d),null);
 }
});

const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('./model.js');
const fresh=()=>C.restore({load:C.example});
function enter(m,n){
 for(const k of String(n))C.key(m,k);
 return C.weigh(m);
}
function swap(m,...ids){
 for(const i of ids)C.toggle(m,i);
}

test('the original supplies and every valid 30-ton solution still work',()=>{
 let combinations=0,thirties=0,measured=0,sent=0;
 for(let mask=0;mask<2048;mask++){
   const load=C.crates.map((_,i)=>i).filter(i=>mask&(1<<i));
   if(load.length!==7)continue;
   combinations++;
   const m=C.restore({load});
   const actual=[3,7,5,6,4,4,2,4,2,3,3].reduce((n,w,i)=>n+((mask&(1<<i))?w:0),0);
   if(actual===30)thirties++;
   enter(m,30);
   assert.equal(m.loaded,actual===30&&load.includes(5)&&load.includes(7));
   if(m.loaded)sent++;
   else if(actual!==30)assert.equal(m.measured,null);
   enter(m,actual);
   if(m.measured)measured++;
   assert.equal(!!m.measured,load.includes(5)&&load.includes(7));
 }
 assert.deepEqual([combinations,thirties,measured,sent],[330,33,126,11]);
});

test('a correct 27 survives an incorrect answer and two changed drafts',()=>{
 let m=fresh();
 assert.match(enter(m,27),/Yes, 27/);
 assert.match(enter(m,30),/Check/);
 swap(m,2,1);assert.equal(m.total,'');assert.match(C.weigh(m),/Enter/);
 assert.deepEqual(C.diff(m),{before:27,off:5,on:7});
 C.key(m,'2');m=C.restore(m);assert.equal(m.total,'2');
 assert.match(enter(m,9),/Yes, 29/);
 swap(m,0,4);assert.deepEqual(C.diff(m),{before:29,off:3,on:4});
 assert.equal(m.total,'');enter(m,30);assert.ok(m.loaded);
 assert.deepEqual(C.restore(m),m);
});

test('none of the 20 legal one-crate changes from 27 finishes the trip',()=>{
 let attempts=0;
 for(const out of C.example.filter(i=>!C.required.includes(i)))for(const next of [1,4,8,10]){
   const m=fresh();enter(m,27);swap(m,out,next);
   const {before,off,on}=C.diff(m);
   assert.equal(before-off+on,C.tons(m.load));
   enter(m,30);assert.equal(m.loaded,false);attempts++;
 }
 assert.equal(attempts,20);
});

test('the pilot can make both swaps without measuring in between',()=>{
 const m=fresh();enter(m,27);swap(m,3,6,1,4);
 assert.deepEqual(C.diff(m),{before:27,off:8,on:11});
 enter(m,30);assert.ok(m.loaded);
});

test('every two-stage plan compares the changed weights with the checked load',()=>{
 let n=0;
 for(let a=0;a<2048;a++){
   const ids=C.crates.map((_,i)=>i).filter(i=>a&(1<<i));
   if(!C.full(ids))continue;
   for(let b=0;b<2048;b++){
     const load=C.crates.map((_,i)=>i).filter(i=>b&(1<<i));
     if(!C.full(load))continue;
     const {before,off,on}=C.diff({load,measured:ids});
     assert.equal(before-off+on,C.tons(load));n++;
   }
 }
 assert.equal(n,126*126);
});

test('a valid draft only clears on a real change, including removing a star',()=>{
 const m=C.restore({load:C.example,total:'2'});
 assert.match(C.toggle(m,1),/first/);assert.equal(m.total,'2');
 C.toggle(m,5);assert.equal(m.total,'');C.toggle(m,4);
 assert.match(enter(m,27),/both/);assert.equal(m.measured,null);
});
test('malformed selections never create a duplicate crate or a checked total',()=>{
 const m=C.restore({load:[1,1],measured:[1,2,3,4,5,6,15],total:'x',loaded:true});
 assert.deepEqual(m,C.restore());C.toggle(m,11);assert.deepEqual(m,C.restore());
});
test('a completed shipment cannot be altered from the review',()=>{
 const m=C.restore({load:[0,1,2,4,5,7,9]});
 enter(m,30);assert.ok(m.loaded);
 const previous=C.restore(m);C.toggle(m,9);C.key(m,'9');C.weigh(m);assert.deepEqual(m,previous);
});

test('each guest rotation keeps the same star gate and eleven valid loads',()=>{
 const deals=new Set();
 for(let offset=0;offset<9;offset++){
   const lift=C.cargoManifest(offset);
   deals.add(JSON.stringify(lift.crates));
   assert.deepEqual(lift.required,[5,7]);
   let count=0;
   for(let mask=0;mask<2048;mask++){
     const ids=lift.crates.map((_,i)=>i).filter(i=>mask&(1<<i));
     if(!lift.ready(ids))continue;
     const m=lift.restore({load:ids,total:'30'});
     lift.weigh(m);
     assert.equal(m.loaded,true);
     count++;
   }
   assert.equal(count,11);
 }
 assert.equal(deals.size,9);
});

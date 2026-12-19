const test=require('node:test'),assert=require('node:assert/strict'),W=require('./rules.js');
let seed=417;
const random=()=>((seed=seed*16807%2147483647)/2147483647);
test('every first crossing of 32 offers a legal stop, no special help after crossing',()=>{
 assert.equal(W.sets.length,126);
 const goal=[32,34,36,38,40];
 for(let score=0;score<=40;score++){
   const offers=W.offers(score);
   assert.ok(offers.length>1);
   if(score>=23&&score<32){
     for(const set of offers)assert.ok(set.some(n=>goal.includes(score+n)));
   }else assert.equal(offers.length,126);
 }
 assert.equal(W.offers(39).filter(set=>set.includes(1)).length,56);
 assert.equal(W.offers(37).filter(set=>!set.includes(1)&&!set.includes(3)).length,35);
});
test('four different digits change places, no repeat set and no repeat shot at the same socket',()=>{
 let board=[];
 for(let k=0;k<5000;k++){
   const last=board.findIndex(Boolean),next=W.next(k%41,board,last,random);
   const lit=next.filter(Boolean);
   assert.equal(next.length,9);assert.equal(lit.length,4);
   assert.equal(new Set(lit).size,4);
   assert.ok(lit.every(n=>Number.isInteger(n)&&n>=1&&n<=9));
   assert.ok(lit.some(n=>!board.includes(n)));
   assert.ok(next.some((n,i)=>n&&!board[i]));
   assert.ok(next.every((n,i)=>!n||n!==board[i]));
   if(last>=0)assert.equal(next[last],0);
   board=next;
 }
});
test('one refresh in the entire round, a hit cannot buy it back',()=>{
 let s=W.fresh(true,random);
 W.tick(s,5999);assert.equal(s.left,1);W.tap(s,s.slots.indexOf(0));assert.equal(s.left,1);
 const old=s.slots.slice();W.tick(s,1,random);
 assert.equal(s.refreshes,0);assert.notDeepEqual(s.slots,old);
 W.tap(s,s.slots.findIndex(Boolean),random);
 W.tick(s,3210);s=JSON.parse(JSON.stringify(s));W.tick(s,2789);
 assert.equal(s.phase,'live');W.tick(s,1);assert.equal(s.reason,'time');
 const saved=JSON.stringify(s);
 W.tap(s,s.slots.findIndex(Boolean));W.tick(s,12000);
 assert.equal(JSON.stringify(s),saved);
});
test('39 can be stranded. One extra board can help or fail',()=>{
 const s=W.fresh(true,random);
 s.hits=[9,7,6,8];s.slots=[0,2,0,5,0,8,0,9,0];W.tap(s,7,random);
 assert.equal(W.total(s.hits),39);
 const both=new Set();
 for(let i=0;i<150;i++){
   const a=JSON.parse(JSON.stringify(s));a.slots=[4,0,0,7,2,0,0,3,0];
   W.tick(a,6000,random);both.add(a.slots.includes(1));
   if(a.slots.includes(1)){W.tap(a,a.slots.indexOf(1));W.stop(a);assert.equal(W.total(a.hits),40)}
   else{W.tick(a,6000,random);assert.equal(a.reason,'time')}
 }
 assert.equal(both.size,2);
});
test('practice has no time limit or reroll. Only the pilot stops. Overshooting ends the run',()=>{
 const s=W.fresh(false,random),old=JSON.stringify(s);
 W.tick(s,90000);W.stop(s);assert.equal(JSON.stringify(s),old);
 s.hits=[9,8,7];s.slots=[1,3,8,0,0,0,9,0,0];W.tap(s,2,random);
 assert.equal(s.phase,'live');assert.ok(W.wins(W.total(s.hits)));
 W.stop(s);assert.equal(s.reason,'stop');
 const d=W.fresh(true,random);d.hits=[8,8,8,8,8];W.tap(d,d.slots.findIndex(Boolean));assert.equal(d.reason,'over');
});

test('classic throws land exactly and the bouncy ball can land only one circle away',()=>{
 const adjacent=[[1,3],[0,2],[1,5],[0,6],[1,3,5,7],[2,8],[3,7],[6,8],[5,7]];
 for(let i=0;i<9;i++){
   const straight=W.fixed();
   W.tap(straight,i);
   assert.equal(straight.hits[0],straight.slots[i]);
   const seen=new Set();
   for(let k=0;k<200;k++){
     const b=W.fixed(true);W.tap(b,i,random);seen.add(b.log[0].slot);
     assert.equal(b.log[0].aimed,i);assert.equal(b.hits[0],b.slots[b.log[0].slot]);
     assert.ok(W.restore(b));
   }
   assert.deepEqual(seen,new Set([i,...adjacent[i]]));
 }
});

test('resume retains all fields, rejects invalid clocks and never manufactures a charge',()=>{
 const fresh=W.fresh(true,random);
 W.tick(fresh,6000,random);W.tap(fresh,fresh.slots.findIndex(Boolean),random);
 W.tick(fresh,1417);
 const read=d=>W.restore(JSON.parse(JSON.stringify(d)));
 assert.deepEqual(read(fresh),fresh);
 for(const patch of [{refreshes:1},{hits:[0]},{phase:'charged'},{left:6010},{left:0},{slots:[0]}])
   assert.equal(read({...fresh,...patch}),null);
 W.tick(fresh,6000,random);assert.deepEqual(read(fresh),fresh);
 const stopped=W.fixed();
 for(const n of [9,8,7,8])W.tap(stopped,stopped.slots.indexOf(n));
 W.stop(stopped);stopped.answer='32';stopped.phase='share';stopped.share='1';
 assert.deepEqual(read(stopped),stopped);
 stopped.phase='charged';assert.equal(read(stopped),null);
 stopped.share='16';assert.deepEqual(read(stopped),stopped);
});

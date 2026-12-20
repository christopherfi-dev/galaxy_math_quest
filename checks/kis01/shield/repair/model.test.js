const {test}=require('node:test');
const assert=require('node:assert/strict');
const R=require('./model.js');

function enter(m,n){
 for(const k of String(n))R.key(m,k);
 R.submit(m);
}
function move(m,a,b){
 R.touch(m,a);R.touch(m,b);
 assert.equal(R.sum(m.levels),60);
}
function even(offset=0){
 const m=R.fresh(offset);
 R.touch(m,m.levels.indexOf(8));
 for(let i=0;i<4;i++){
   move(m,m.levels.indexOf(Math.max(...m.levels)),m.levels.indexOf(Math.min(...m.levels)));
 }
 assert.equal(m.phase,'order');
 assert.deepEqual(m.levels,[12,12,12,12,12]);
 return m;
}
test('Every orientation needs a diagnosis, four transfers, one request and a per-section amount',()=>{
 for(let i=0;i<5;i++){
   const m=R.fresh(i);
   R.touch(m,m.levels.indexOf(14));enter(m,35);R.test(m);
   assert.equal(m.phase,'find');
   const repaired=even(i);
   enter(repaired,35);
   assert.equal(repaired.reserve,35);
   assert.equal(R.sum(repaired.levels),60);
   enter(repaired,7);
   assert.deepEqual(repaired.levels,[19,19,19,19,19]);
   assert.equal(repaired.reserve,0);
   assert.equal(R.sum(repaired.levels),95);
   assert.equal(repaired.phase,'fixed');
   R.test(repaired);R.test(repaired);enter(repaired,7);R.undo(repaired);
   assert.equal(repaired.phase,'tested');
   assert.equal(R.sum(repaired.levels),95);
   assert.deepEqual(R.restore(JSON.parse(JSON.stringify(repaired))),repaired);
 }
});
test('Moves are reversible. Selection can be cancelled and saved separately.',()=>{
 let m=R.fresh();
 R.touch(m,2);R.touch(m,0);R.touch(m,0);
 assert.equal(m.from,null);
 move(m,2,0);
 R.touch(m,3);
 m=R.restore(JSON.parse(JSON.stringify(m)));
 assert.equal(m.from,3);
 R.undo(m);assert.equal(m.from,null);
 assert.deepEqual(m.levels,[15,12,7,14,12]);
 R.undo(m);assert.deepEqual(m.levels,R.fresh().levels);
 for(let i=0;i<5;i++)move(m,2,0);
 move(m,2,0);assert.equal(m.from,2);
 R.touch(m,1);move(m,2,1);move(m,2,1);
 assert.equal(m.levels[2],0);
 R.touch(m,2);assert.equal(m.from,null);
 assert.deepEqual(m.levels,[19,15,0,14,12]);
});
test('No incorrect two-digit answer spends a unit. Full and extra are distinct.',()=>{
 for(let n=0;n<100;n++){
   const m=even();
   if(n!==35){
     enter(m,n);assert.equal(m.phase,'order');assert.equal(m.reserve,0);
   }
   enter(m,35);
   if(n!==7){
     enter(m,n);assert.equal(m.phase,'share');assert.equal(m.reserve,35);
     if(n===19)assert.match(m.notice,/12/);
     assert.deepEqual(m.levels,[12,12,12,12,12]);
   }
   enter(m,7);assert.equal(m.phase,'fixed');
 }
});
test('Keep partial entries. Reject impossible saves and preserve an untouched start for old guests.',()=>{
 let m=even();R.key(m,'3');m=R.restore(m);R.key(m,'6');R.key(m,'back');R.key(m,'5');R.submit(m);
 assert.equal(m.phase,'share');assert.equal(m.reserve,35);
 R.key(m,'7');R.key(m,'clear');R.submit(m);assert.equal(m.reserve,35);
 for(const v of [null,undefined,{...m,phase:'tested'},{...m,reserve:70},{...m,levels:[1,2]}, {...m,levels:[9,14,12,12,13]}]){
   assert.deepEqual(R.restore(v),R.fresh());
 }
});

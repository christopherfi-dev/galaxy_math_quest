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
 assert.equal(m.phase,'report');
 R.radio(m);R.radio(m);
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

function share(){
 const m=even();enter(m,35);
 assert.equal(m.method,'choose');
 R.method(m,'tap');
 return m;
}
function place(m,i,n){
 for(let j=0;j<n;j++)R.touch(m,i);
 assert.equal(R.sum(m.levels),60);
 assert.equal(R.remaining(m)+R.sum(m.groups),35);
}
test('All 35 taps can be placed before the child decides to send',()=>{
 const m=share();
 for(let round=0;round<7;round++){
   for(let i=0;i<5;i++){
     R.submit(m);
     assert.equal(m.phase,'share');
     place(m,i,1);
     assert.equal(R.remaining(m),34-round*5-i);
   }
 }
 assert.ok(R.ready(m));
 R.touch(m,1);assert.deepEqual(m.groups,[7,7,7,7,7]);
 R.submit(m);R.submit(m);R.touch(m,2);
 assert.deepEqual(m.levels,[19,19,19,19,19]);
 assert.equal(m.reserve,0);
 assert.equal(R.sum(m.groups),0);
});
test('An uneven plan can be corrected, even with all 35 on one section',()=>{
 const m=share();
 place(m,0,35);place(m,1,1);R.submit(m);
 assert.equal(m.phase,'share');assert.equal(R.remaining(m),0);
 R.taking(m);R.touch(m,1);
 assert.ok(m.take);assert.equal(R.remaining(m),0);
 R.taking(m);assert.equal(m.take,false);
 for(let i=1;i<5;i++)for(let k=0;k<7;k++){
   R.taking(m);R.touch(m,0);
   assert.equal(R.remaining(m),1);place(m,i,1);
 }
 R.submit(m);assert.equal(m.phase,'fixed');
});
test('Number and dots are separate saved plans and only one can be sent',()=>{
 let m=share();
 place(m,2,4);R.method(m,'number');enter(m,6);
 assert.equal(m.phase,'share');
 R.method(m,'tap');R.taking(m);m=R.restore(JSON.parse(JSON.stringify(m)));
 assert.equal(m.take,true);R.touch(m,2);
 assert.deepEqual(m.groups,[0,0,3,0,0]);
 R.method(m,'number');assert.equal(m.digits,'6');
 R.key(m,'clear');R.key(m,'7');R.method(m,'tap');R.submit(m);
 assert.equal(m.phase,'share');assert.equal(R.remaining(m),32);
 R.method(m,'number');R.submit(m);assert.deepEqual(m.levels,[19,19,19,19,19]);
 R.method(m,'tap');R.touch(m,0);R.submit(m);assert.equal(R.sum(m.levels),95);
});
test('Older keypad saves keep the digit. Bad drafts leave the original 60 and 35 intact.',()=>{
 const old=share();delete old.method;delete old.groups;delete old.take;
 old.digits='1';const m=R.restore(old);
 assert.equal(m.method,'number');assert.equal(m.digits,'1');
 for(const groups of [[0,1,1],[-1,0,0,0,0],[0,0,0,0,36],[.5,0,0,0,0],null]){
   const copy=R.restore({...m,groups});
   assert.equal(R.remaining(copy),35);assert.equal(R.sum(copy.levels),60);
 }
 assert.equal(R.restore({...old,digits:''}).method,'choose');
});
test('all guest plans stay stable, with distinct practice, wrong attempts and either method',()=>{
 const mat=require('../../connected/mat-model.js').fresh();
 const variants=new Set();
 for(let i=0;i<5;i++)for(let j=0;j<6;j++){
   const draws=[i/5,j/6];
   let m=R.newGuest(()=>draws.shift());
   const restore=()=>{
     const copy=R.restore(JSON.parse(JSON.stringify(m)));
     assert.deepEqual(copy,m);
     m=copy;
   };
   restore();
   const {left,full}=m, missing=full-left;
   assert.notEqual(missing,mat.total);
   const low=m.levels.indexOf(Math.min(...m.levels));
   variants.add([low,left,full].join());
   R.touch(m,(low+1)%5);assert.equal(m.phase,'find');
   R.touch(m,low);
   for(let k=0;k<4;k++){
     R.touch(m,m.levels.indexOf(Math.max(...m.levels)));
     restore();
     R.touch(m,low);
     assert.equal(R.sum(m.levels),left);
   }
   for(const phase of ['report','radio']){
     assert.equal(m.phase,phase);
     enter(m,missing);R.touch(m,0);R.test(m);
     assert.equal(m.phase,phase);
     assert.equal(R.complete(m),false);
     restore();R.radio(m);
   }
   assert.equal(m.phase,'order');
   enter(m,missing-1);assert.equal(m.phase,'order');
   enter(m,missing);assert.equal(m.phase,'share');
   enter(m,full/5);
   assert.equal(m.phase,'share');
   assert.ok(m.notice.includes(full/5+' is full'));
   R.method(m,'tap');
   R.touch(m,low);restore();
   const typed=R.restore(m);
   R.method(typed,'number');
   enter(typed,missing/5);assert.equal(typed.phase,'fixed');
   for(let k=1;k<missing;k++)R.touch(m,(low+k)%5);
   R.submit(m);assert.equal(m.phase,'fixed');
   assert.deepEqual(typed,m);
   assert.equal(R.sum(m.levels),full);
   restore();R.test(m);restore();
 }
 assert.equal(variants.size,30);
});
test('a version 1 draft without totals reopens on the original 60 to 95 repair',()=>{
 const m=share();
 R.touch(m,3);
 const {left,full,...draft}=m;
 assert.deepEqual(R.restore(draft),m);
 assert.deepEqual(R.restore({...m,full:100}),R.fresh());
});

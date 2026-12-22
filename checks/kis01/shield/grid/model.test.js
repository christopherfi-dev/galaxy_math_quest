const test=require('node:test');
const assert=require('node:assert/strict');
const G=require('./model.js');
function enter(m,n){
 for(const k of String(n))G.key(m,k);
 G.submit(m);
}
function plan(){
 const m=G.fresh();
 enter(m,12);assert.equal(m.step,1);
 return m;
}
function checkTotal(m){
 assert.equal([0,1,2].reduce((s,i)=>s+G.count(m,i),0)+G.loose(m),12);
}
test('First count includes D. A row and a count of rows are different attempts.',()=>{
 const m=G.fresh();
 enter(m,3);assert.match(m.notice,/one row/);
 enter(m,4);assert.match(m.notice,/Four rows/);
 assert.equal(m.step,0);
 enter(m,12);checkTotal(m);assert.equal(m.step,1);
});
test('All 27 complete placements conserve 12 and exactly the six even orders work',()=>{
 let wins=0;
 for(let i=0;i<27;i++){
   const m=plan();
   G.method(m,'tap');
   for(const k of [i%3,Math.floor(i/3)%3,Math.floor(i/9)]){
     G.submit(m);assert.equal(m.step,1);
     G.move(m,k);checkTotal(m);
   }
   G.move(m,2);assert.equal(m.moves.length,3);
   const ok=new Set(m.moves).size===3;
   G.submit(m);assert.equal(m.step,ok?2:1);
   if(ok)wins++;
   else{
     G.undo(m);G.undo(m);G.undo(m);checkTotal(m);
     for(const n of [1,2,0])G.move(m,n);
     G.submit(m);assert.equal(m.step,2);
   }
   checkTotal(m);
 }
 assert.equal(wins,6);
});
test('Number alone can solve the plan, including after an uneven draft',()=>{
 for(let n=0;n<100;n++){
   const m=plan();
   if(n!==4){G.move(m,2);G.move(m,2)}
   G.method(m,'number');checkTotal(m);
   enter(m,n);
   if(n!==4){assert.equal(m.step,1);enter(m,4)}
   assert.equal(m.step,2);assert.deepEqual(m.moves,[0,1,2]);checkTotal(m);
 }
});
test('The extra dial rejects the total, keeps the comparison and accepts only 1',()=>{
 for(let d=0;d<=4;d++){
   let m=plan();G.method(m,'number');enter(m,4);
   G.submit(m);assert.equal(m.step,2);
   G.key(m,String(d));m=G.restore(JSON.parse(JSON.stringify(m)));
   G.submit(m);
   if(d===4)assert.match(m.notice,/new total/);
   if(d!==1){assert.equal(m.step,2);enter(m,1)}
   assert.equal(m.step,3);checkTotal(m);
   G.move(m,1);enter(m,4);G.undo(m);assert.deepEqual(G.restore(m),m);
 }
});
test('The original guest can have moves and digits at the same time',()=>{
 let m=G.restore({step:1,moves:[0,2],digits:'1'});
 assert.equal(m.method,'tap');assert.equal(G.loose(m),1);
 G.method(m,'number');assert.equal(m.digits,'1');checkTotal(m);
 G.submit(m);assert.match(m.notice,/extra cell/);
 G.method(m,'tap');m=G.restore(JSON.parse(JSON.stringify(m)));
 assert.deepEqual(m.moves,[0,2]);G.method(m,'number');enter(m,4);
 assert.equal(m.step,2);checkTotal(m);
 const done=G.restore({step:3,digits:'',moves:[1,2,0]});
 assert.equal(done.step,3);checkTotal(done);
});
test('Only the visible method can pass. Undo and return retain each draft.',()=>{
 let m=plan();
 G.method(m,'number');G.key(m,'4');G.method(m,'tap');G.move(m,1);
 G.submit(m);assert.equal(m.step,1);assert.equal(m.digits,'4');
 G.move(m,0);G.move(m,2);G.method(m,'number');G.key(m,'clear');
 G.submit(m);assert.equal(m.step,1);
 G.method(m,'tap');G.submit(m);assert.equal(m.step,2);
 assert.deepEqual(G.restore({step:17}),G.fresh());
 m=G.restore({step:1,moves:[5,-1,'0',2,1,1,1],digits:'x'});
 assert.deepEqual(m.moves,[2,1,1]);assert.equal(m.digits,'');checkTotal(m);
});

function cargoPlan(){
 const m=G.fresh(1);
 enter(m,24);assert.equal(m.step,1);
 return m;
}
function cargoTotal(m){
 const counts=[0,1,2].map(i=>G.count(m,i));
 assert.equal(counts.reduce((a,b)=>a+b,0)+G.loose(m),24);
}
test('One-ship saves resume at their result. The child starts the next job exactly once.',()=>{
 const first=G.fresh();
 assert.equal(G.next(first),false);
 const saved=G.restore({step:3,digits:'',moves:[1,2,0]});
 assert.equal(saved.job,0);checkTotal(saved);
 assert.equal(G.next(saved),true);
 assert.deepEqual(saved,G.fresh(1));
 assert.equal(G.next(saved),false);
 for(const [answer,step] of [[12,0],[24,1]]){enter(saved,answer);assert.equal(saved.step,step)}
 G.method(saved,'number');enter(saved,4);assert.equal(saved.step,1);
 enter(saved,8);assert.equal(saved.step,2);
 enter(saved,1);assert.equal(saved.step,2);
 enter(saved,2);assert.equal(saved.step,3);
 assert.equal(G.next(saved),false);
 assert.deepEqual(G.restore(saved),saved);cargoTotal(saved);
});
test('All 729 cargo placements conserve 24 and only 90 equal splits pass',()=>{
 let wins=0;
 for(let i=0;i<3**6;i++){
   const m=cargoPlan();
   G.method(m,'tap');
   const extras=[0,0,0];
   for(let pos=0;pos<6;pos++){
     const row=Math.floor(i/3**pos)%3;
     G.submit(m);assert.equal(m.step,1);
     G.move(m,row);extras[row]++;cargoTotal(m);
   }
   G.move(m,1);assert.equal(m.moves.length,6);
   const ok=extras.every(n=>n===2);
   G.submit(m);assert.equal(m.step,ok?2:1);
   if(ok)wins++;
   else{
     for(let pos=0;pos<6;pos++)G.undo(m);
     assert.equal(G.loose(m),6);
     for(const row of [0,1,2,2,1,0])G.move(m,row);
     G.submit(m);assert.equal(m.step,2);
   }
   assert.deepEqual([0,1,2].map(r=>G.count(m,r)),[8,8,8]);
   cargoTotal(m);
 }
 assert.equal(wins,90);
});
test('Cargo accepts only 8 as a share, then only 2 as the increase',()=>{
 for(let n=0;n<100;n++){
   const m=cargoPlan();G.method(m,'number');enter(m,n);
   if(n!==8){assert.equal(m.step,1);enter(m,8)}
   assert.equal(m.step,2);cargoTotal(m);
   const dial=n%5;enter(m,dial);
   if(dial!==2){assert.equal(m.step,2);enter(m,2)}
   assert.equal(m.step,3);cargoTotal(m);
 }
});
test('After returning to cargo, a placement in all three rows can still be uneven',()=>{
 let m=cargoPlan();G.method(m,'tap');
 for(const i of [0,1,2,0,0,2])G.move(m,i);
 G.submit(m);assert.equal(m.step,1);
 G.method(m,'number');enter(m,4);
 m=G.restore(JSON.parse(JSON.stringify(m)));
 G.method(m,'tap');assert.deepEqual(m.moves,[0,1,2,0,0,2]);
 G.undo(m);G.undo(m);G.move(m,2);G.move(m,1);
 G.submit(m);assert.equal(m.step,2);cargoTotal(m);
 enter(m,1);m=G.restore(m);assert.equal(m.digits,'1');
 enter(m,2);assert.equal(m.step,3);cargoTotal(m);
});

test('both grid pairs work by touch or number and keep the harder cargo task on return',()=>{
 for(const variant of [0,1])for(const method of ['tap','number']){
   let m=G.draw(()=>(variant+.5)/2);
   for(let job=0;job<2;job++){
     const {total,each,base,gain}=G.spec(m);
     assert.equal(total,(1+variant+job)*12);
     enter(m,0);assert.equal(m.step,0);
     enter(m,total);assert.equal(m.step,1);
     G.method(m,method);
     if(method==='tap'){
       for(let i=0;i<base;i++)G.move(m,0);
       G.submit(m);assert.match(m.notice,/uneven/);
       for(let i=0;i<base;i++)G.undo(m);
       for(let i=0;i<base;i++)G.move(m,i%3);
       m=G.restore(JSON.parse(JSON.stringify(m)));
       G.submit(m);
     }else{
       enter(m,base);assert.equal(m.step,1);
       enter(m,each);
     }
     assert.equal(m.step,2);
     for(let i=0;i<3;i++)assert.equal(G.count(m,i),each);
     enter(m,gain-1);assert.equal(m.step,2);assert.doesNotMatch(m.notice,/too many/);
     enter(m,gain);assert.equal(m.step,3);
     assert.equal(G.next(m),!job);
     m=G.restore(JSON.parse(JSON.stringify(m)));
     assert.equal(m.variant,variant);
   }
 }
});

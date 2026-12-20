const assert=require('node:assert/strict');
const M=require('./model.js');
const check=d=>assert.deepEqual(M.restore(JSON.parse(JSON.stringify(d))),d);
const rows=target=>{
 const fits=[];
 for(let a=0;a<=2;a++)for(let b=0;b<=22;b++)for(let c=0;c<=24;c++){
   const units=target-1000*a-100*b-10*c;
   if(units>=0&&units<=20)fits.push([a,b,c,units]);
 }
 return fits;
};
assert.equal(M.value(M.stock),4460);
assert.equal(M.targets.reduce((a,b)=>a+b),4460);
const solutions=[];
function search(layout,available){
 if(layout.length===4){
   assert.ok(available.every(n=>n===0));solutions.push(layout);return;
 }
 for(const r of rows(M.targets[layout.length])){
   const rest=available.map((n,i)=>n-r[i]);
   if(rest.every(n=>n>=0))search([...layout,r],rest);
 }
}
search([],M.stock);
assert.equal(solutions.length,3);
const owners=[];
for(const solution of solutions){
 const d=M.fresh();
 for(const [row,piles] of solution.entries()){
   M.step(d,'pick',row);
   piles.forEach((n,k)=>{
     if(!n)return;
     M.step(d,'qty',n);M.step(d,'move',-1,k);
     assert.ok(M.left(d).every(x=>x>=0));check(d);
   });
   M.step(d,'pass');
 }
 assert.equal(d.done,false);
 M.step(d,'send');assert.ok(d.done);check(d);
 const i=M.exchange(d);owners.push(i);assert.ok(d.trays[i][1]>=10);
 const copy=JSON.stringify(d);
 for(const a of ['clear','undo','pass','send','move'])M.step(d,a,0,0);
 assert.equal(copy,JSON.stringify(d));
 console.log('PASS ten hundreds for',M.systems[i],JSON.stringify(d.trays));
}
assert.deepEqual(owners.sort(),[0,1,2]);
const d=M.fresh(),step=(...args)=>{const result=M.step(d,...args);check(d);return result};
assert.match(step('move',-1,0),/system/);
step('pick',3);step('qty',3);
assert.match(step('move',-1,0),/fewer/);assert.equal(d.moves.length,0);
step('qty',2);step('move',-1,0);assert.match(step('move',-1,0),/empty/);
assert.match(step('send'),/Too much power for Weapons/);assert.equal(d.row,3);assert.deepEqual(d.reports,[-1,-1,-1,1]);
step('pass');step('qty',1);step('move',3,0);
assert.equal(d.reports[3],null);assert.equal(d.moves.at(-1)[0],2);
step('undo');assert.equal(d.trays[3][0],2);
assert.equal(M.restore({...d,done:true}),null);
assert.equal(M.restore({...d,trays:M.fresh().trays}),null);
assert.equal(M.restore({...d,moves:[[1,2,0,3]]}),null);
assert.equal(M.restore({...d,lesson:[5,4]}),null);
assert.equal(M.restore({...d,reports:[0,0,0,0]}),null);
step('gem',1);assert.deepEqual(d.lesson,[5,0]);
for(let j=0;j<6;j++)step('gem',0);
for(let j=0;j<5;j++)step('gem',1);
assert.deepEqual(d.lesson,[10,4]);assert.equal(d.trays[3][0],2);
step('clear');assert.deepEqual(M.left(d),M.stock);
console.log('PASS scarce piles, both feedback directions, undo, attribution, replay, lesson isolation, clear');
let seed=12345;
const draw=n=>Math.floor((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296*n);
for(let run=0;run<100;run++){
 const board=M.fresh();
 for(let n=0;n<100;n++){
   M.step(board,'pick',draw(4));M.step(board,'qty',1+draw(12));
   M.step(board,'move',draw(2)?-1:draw(4),draw(4));
   if(!draw(5))M.step(board,'pass');
   if(!draw(7))M.step(board,'undo');
   if(!draw(8))M.step(board,'send');
   assert.ok(M.left(board).every((c,i)=>c>=0&&c<=M.stock[i]));
   assert.equal(M.value(M.left(board))+board.trays.reduce((s,r)=>s+M.value(r),0),4460);
 }
 check(board);
}
console.log('PASS 10,000 trials preserve 4,460 across the supply and four rows');

// A pupil strategy supplied by Marc. Never calculate or compare the last target.
const assert=require('node:assert/strict');
const Old=require('../bench/model.js'),Swap=require('./model.js');
for(let owner=0;owner<3;owner++){
 const d=Old.fresh();
 function give(row,parts){
   Old.step(d,'pick',row);
   parts.forEach((n,k)=>{
     if(n){Old.step(d,'qty',n);Old.step(d,'move',-1,k)}
   });
 }
 [[1,2,3,7],[1,1,9,3],[1,0,9,7]].forEach((parts,i)=>{
   if(i===owner){parts[0]--;parts[1]+=10}
   give(i,parts);
 });
 give(3,Old.left(d));
 Old.step(d,'send');
 assert.ok(d.done);
 console.log('Prior bench accepted all remaining blocks for Weapons after ten hundreds went to',Old.systems[owner]);
}
const d=Swap.example();
function enter(n){
 for(const digit of String(n))Swap.act(d,digit);
 Swap.act(d,'send');
}
enter(13);Swap.act(d,'next');enter(12);Swap.act(d,'next');
assert.equal(d.input,'');assert.equal(d.won,false);
assert.equal(d.done,false);assert.equal(d.attempts[2].length,0);
Swap.act(d,'send');assert.equal(d.done,false);
enter(12);assert.equal(d.done,false);
enter(21);assert.ok(d.done);
console.log('New practice requires a new decision for the second hundred. Repeating 12 or sending an empty answer does not finish.');

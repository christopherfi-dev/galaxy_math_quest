const assert=require('node:assert/strict'),M=require('./model.js');
const copy=d=>JSON.parse(JSON.stringify(d));
const check=d=>assert.deepEqual(M.restore(copy(d)),d);
function act(d,k){M.act(d,k);check(d)}
function send(d,n){
 for(const k of String(n))act(d,k);
 act(d,'send');
}
const old=M.example();
assert.equal(M.restore({...old,done:true}),null);
assert.equal(M.restore({...old,stage:2}),null);
assert.equal(M.restore({...old,loose:[2,2,1]}),null);
assert.equal(M.restore({v:1,trays:[]}),null);
send(old,4);assert.match(M.note(old),/counted batteries/);
act(old,'open');act(old,'open');act(old,'1');act(old,'3');act(old,'erase');act(old,'3');act(old,'send');
assert.deepEqual(old.attempts[0],[{n:4,seen:false},{n:13,seen:true}]);
act(old,'next');send(old,120);assert.match(M.note(old),/power/);
act(old,'open');send(old,12);act(old,'next');send(old,11);assert.match(M.note(old),/both/);
send(old,21);assert.ok(old.done);
const complete=copy(old);
for(const k of ['next','send','clear','erase','open','3'])act(old,k);
assert.deepEqual(old,complete);
complete.attempts[1][1].n=99;assert.equal(M.restore(complete),null);
console.log('PASS 4 pieces, 120 total units, missed second hundred, two kinds of evidence, resume and bad saves');
const variations=new Set();
for(let a=0;a<4;a++)for(let b=0;b<3;b++)for(let c=0;c<2;c++){
 const picks=[a/4,b/3,c/2],d=M.fresh(()=>picks.shift());
 variations.add(d.loose.join());
 for(let i=0;i<3;i++){
   const total=[10,100,200][i]+d.loose[i]*[1,10,10][i];
   const need=total/[1,10,10][i];
   for(let k=0;k<=250;k++){
     const trial=copy(d);
     for(const digit of String(k))M.act(trial,digit);
     M.act(trial,'send');
     assert.equal(trial.won,k===need);
   }
   if(i===2)act(d,'open');
   send(d,need);act(d,'next');
 }
 assert.ok(d.done);
}
assert.equal(variations.size,24);
console.log('PASS 24 practice combinations, all guesses 0–250 at each robot, three independent responses required');

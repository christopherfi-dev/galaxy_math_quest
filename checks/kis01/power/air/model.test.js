const A=require('./model.js'),assert=require('node:assert/strict');
const clone=d=>JSON.parse(JSON.stringify(d));
const restore=d=>assert.deepEqual(A.restore(clone(d)),d);
function hit(d,...keys){for(const key of keys){A.act(d,key);restore(d)}}
function read(d,n){hit(d,...String(n),'send')}
function independentValue([h,t,o]){return h*100+t*10+o}
const cases=new Set();
for(let run=0;run<A.runs.length;run++){
 const d=A.fresh(run);
 let store=A.task(d).base,remaining=independentValue(store);
 const needs=[];
 for(let r=0;r<2;r++){
   const t=A.task(d),unit=r?10:1;
   assert.deepEqual(t.store,store);
   assert.equal(t.step,'read');assert.equal(t.r,r);
   assert.equal(t.unit,unit);
   needs.push(t.need);
   if(!r)assert.ok(t.need%10>store[2]);
   else assert.ok(Math.floor(t.need/10)>store[1]);
   for(let v=0;v<=999;v++){
     const q=clone(d);for(const k of String(v))A.act(q,k);
     A.act(q,'send');assert.equal(q.stage===d.stage+1,v===remaining);
   }
   read(d,store.reduce((a,b)=>a+b));
   assert.match(A.clue(d),/how many batteries/);
   hit(d,'help');assert.match(A.clue(d),/hundreds/);hit(d,'help','erase');
   for(let i=0;i<3;i++)hit(d,'erase');
   read(d,remaining);
   assert.equal(A.task(d).step,'break');
   hit(d,r?'break10':'break100');
   assert.equal(A.task(d).step,'break');assert.deepEqual(A.task(d).store,store);
   hit(d,r?'break100':'break10');
   assert.equal(A.prompt(d).step,'tray');
   assert.match(A.clue({...d,stage:d.stage-1,checked:true}),/10 (ones|tens)/);
   for(let v=0;v<=999;v++){
     const q=clone(d);for(const k of String(v))A.act(q,k);
     A.act(q,'send');
     assert.equal(A.prompt(q).step==='load',v===independentValue(t.tray));
     assert.deepEqual(q.sent,d.sent);
   }
   read(d,t.tray.reduce((a,b)=>a+b));assert.match(A.clue(d),/how many batteries/);
   hit(d,'help','9','erase');
   read(d,independentValue(t.tray));
   assert.equal(A.prompt(d).step,'load');
   assert.equal(A.prompt(d).packed,independentValue(t.tray));
   assert.equal(d.input,'');
   hit(d,'10','send');
   assert.ok(A.clue(d).includes('Start at '+independentValue(t.tray)));
   assert.equal(A.prompt(d).step,'load');
   const opened=store.slice();
   opened[1-r]--;opened[2-r]+=10;
   assert.equal(independentValue(opened),remaining);
   assert.ok(t.tray.every((n,i)=>n>=0&&n<=opened[i]));
   const valid=[];
   for(let n=1;n<=10;n++){
     const q=clone(d);
     hit(q,String(n),'send');
     if(q.stage>d.stage)valid.push(n);
     else{
       assert.deepEqual(q.sent,d.sent);
       assert.deepEqual(A.task(q).store,store);
     }
   }
   const answer=(t.need-independentValue(t.tray))/unit;
   assert.deepEqual(valid,[answer]);
   assert.ok(answer>=2&&answer<=7);
   hit(d,'1','send','help',String(answer),'send');
   assert.equal(d.sent.length,r+1);
   const used=d.sent[r].load;
   assert.equal(independentValue(used),t.need);
   store=opened.map((v,i)=>v-used[i]);
   remaining-=t.need;
   assert.ok(store.every(n=>n>=0));
   assert.equal(independentValue(store),remaining);
   assert.deepEqual(A.task(d).store,store);
 }
 assert.ok(remaining>0);assert.equal(d.stage,6);
 const complete=clone(d);
 hit(d,'send','1','help','erase','break10','break100');
 assert.deepEqual(d,complete);
 for(const corrupt of [
   q=>q.sent[1].load[1]++,q=>q.sent[0].unit=10,q=>q.history[0].step=3,
   q=>q.history.pop(),q=>q.trays[1]=null,q=>q.trays[0].input="0",q=>q.stage=0,q=>q.run=99,q=>q.input='abc'
 ]){
   const bad=clone(complete);corrupt(bad);assert.equal(A.restore(bad),null);
 }
 const key=[independentValue(A.task(d).base),...needs,remaining].join(' / ');
 cases.add(key);
 console.log('PASS start / life support / air pumps / left',key);
}
assert.equal(cases.size,6);
console.log('PASS 12,000 reserve readings, 12,000 tray readings, all ten possible loads per tray, unique answers, physical stock, assistance, draft recovery and invalid saves');

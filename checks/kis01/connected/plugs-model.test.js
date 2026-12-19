const P=require('./plugs-model.js'),test=require('node:test'),assert=require('node:assert/strict');
const restore=d=>P.restore(JSON.parse(JSON.stringify(d)));
const deal=()=>({...P.fresh(),started:true});
const counts=d=>[0,1,2,3].map(n=>d.slots.filter(k=>k===n).length);
test('for all 360 legal deals, every one-digit edit conserves the plugs and sockets',()=>{
 let deals=0;
 for(let n=0;n<6**4;n++){
   const want=[0,1,2,3].map(i=>2+Math.floor(n/(6**i))%6);
   if(new Set(want).size!==4)continue;
   deals++;
   const d=deal();
   let pos=0;
   d.slots.fill(null);
   want.forEach((size,k)=>{for(let j=0;j<size;j++){
     while([1,4,5,7,27,29,35].includes(pos))pos++;
     d.slots[pos++]=k;
   }});
   for(let k=0;k<4;k++)for(let value=0;value<=9;value++){
     const trial={...d,order:want.slice(),attempts:[],active:k};
     P.enter(trial,value);P.test(trial);
     const {filled,spares}=P.result(trial);
     assert.equal(trial.lit,value===want[k]);
     assert.equal(spares[k],Math.max(value-want[k],0));
     assert.equal(filled.filter((v,i)=>v&&d.slots[i]===k).length,Math.min(value,want[k]));
     assert.ok(restore(trial));
   }
 }
 assert.equal(deals,360);
});
test('marks, order, attempt history and help do not overwrite each other',()=>{
 const d=deal(),i=d.slots.findIndex(x=>x!==null);
 P.mark(d,i);P.mark(d,i);assert.equal(d.marks.length,0);
 d.slots.forEach((k,i)=>P.mark(d,i));
 assert.equal(d.marks.length,counts(d).reduce((a,b)=>a+b));
 assert.equal(P.test(d),false);assert.deepEqual(d.order,[null,null,null,null]);
 d.order=counts(d);d.active=1;P.enter(d,0);P.test(d);d.covered=true;d.helped=true;
 const trial=restore(d);P.mark(trial,i);assert.deepEqual(trial,d);
 P.enter(trial,counts(d)[1]);assert.equal(trial.tested,false);P.test(trial);
 assert.equal(trial.lit,true);assert.equal(trial.attempts[0].order[1],0);
 assert.deepEqual(trial.attempts.map(a=>a.helped),[false,true]);
 const done=restore(trial);P.mark(done,i);P.enter(done,null);assert.deepEqual(trial,done);
});
test('reject impossible layouts, duplicate marks and unearned lights',()=>{
 const d=deal();d.order=counts(d);
 assert.ok(restore(d));
 for(const update of [a=>a.lit=true,a=>a.tested=true,a=>a.marks=[0,0],a=>a.slots[4]=1,
   a=>a.order[2]=10,a=>a.slots.fill(3),a=>a.attempts=[{}]]){
   const bad=structuredClone(d);update(bad);assert.equal(restore(bad),null);
 }
});

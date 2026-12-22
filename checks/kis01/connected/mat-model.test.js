const test=require('node:test');
const assert=require('node:assert/strict');
const M=require('./mat-model.js');
const state=()=>({...M.fresh(35),seen:true});
const reopen=m=>M.restore(JSON.parse(JSON.stringify(m)));
test('same supply on the test shuttle and the pad, two weak sections',()=>{
 for(const m of [M.fresh(),state()]){
   const sample=M.sample(m);
   assert.equal(sample.reduce((a,b)=>a+b),m.total);
   assert.equal(sample.filter(n=>n*5<m.total).length,2);
 }
});
test('leave an incorrect idea in place with any tool, including an empty entry',()=>{
 for(const tool of M.tools)for(const digits of ['6','','0','07','35']){
   const m={...state(),groups:[1,4,0,2,0],tool,digits};
   assert.deepEqual(reopen(m),m);
 }
});
test('a group replaces only the tapped section, with no overdraft',()=>{
 const m=state();
 for(const n of [35,6,7,11]){
   m.digits=String(n);
   M.place(m,0);assert.deepEqual(m.groups,[n,0,0,0,0]);
 }
 m.digits='25';assert.ok(M.place(m,1));assert.equal(M.left(m),24);
 m.digits='24';M.place(m,1);assert.equal(M.left(m),0);
});
test('a child may deal first, correct one section and then change a guess',()=>{
 const m=state();m.tool='Add 1';
 for(let i=0;i<35;i++)M.place(m,i===34?0:i%5);
 assert.ok(M.place(m,1));assert.ok(M.feedback(m));
 m.tool='Take 1 back';M.place(m,0);assert.equal(M.left(m),1);
 m.tool='Add 1';M.place(m,4);assert.ok(M.feedback(m));
 m.digits='6';assert.ok(M.feedback(m));
 m.digits='7';assert.equal(M.feedback(m),'');
 const done=reopen({...m,done:true});
 M.place(done,2);assert.deepEqual(done,{...m,done:true});
});
test('no unequal or unfinished distribution passes with a correct prediction',()=>{
 const m=state();m.digits='7';
 let accepted=0;
 for(let a=0;a<=35;a++)for(let b=0;b<=35-a;b++)for(let c=0;c<=35-a-b;c++)
 for(let d=0;d<=35-a-b-c;d++)for(let e=0;e<=35-a-b-c-d;e++){
   m.groups=[a,b,c,d,e];
   if(!M.feedback(m)){assert.deepEqual(m.groups,[7,7,7,7,7]);accepted++}
 }
 assert.equal(accepted,1);
});
test('stale or broken drafts cannot invent tokens or complete the practice',()=>{
 const m={...state(),done:true,digits:'7'};
 assert.equal(reopen(m).done,false);
 for(const bad of [{total:40},{tool:'x'},{digits:'1e1'},{groups:[1,2,3]},{groups:[36,0,0,0,0]},
   {groups:[-1,2,2,2,2]},{groups:[1,.5,0,0,0]}])assert.deepEqual(reopen({...m,...bad}),M.fresh());
});
test('a new practice set uses its own 25 tokens and restores a partial plan',()=>{
 let m={...M.fresh(),seen:true,digits:'5'};
 assert.equal(m.total,25);
 for(let i=0;i<5;i++){
   M.place(m,i);
   m=reopen(m);
   assert.equal(M.left(m),20-5*i);
 }
 assert.equal(M.feedback(m),'');
 assert.equal(reopen({...m,done:true}).done,true);
});

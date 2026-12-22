const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path');
const A=require('./model.js');
const fit=()=>A.restore({step:3});
function type(m,n){for(const k of String(n))A.key(m,k)}

test('retain the four flight school formations and the two different thirties',()=>{
 const html=fs.readFileSync(path.join(__dirname,'../../flight-checks/index.html'),'utf8');
 const arrays=Array.from(html.matchAll(/\{rows:(\d+),width:(\d+),/g),([,r,w])=>({rows:+r,width:+w}));
 assert.deepEqual(A.waves,arrays);
 assert.deepEqual(A.waves.map(A.cells),[12,6,30,30]);
 assert.notDeepEqual(A.previous,A.waves[A.last]);
});

test('a row, row count and sum each receive a different clue, preserving the answer',()=>{
 for(const [step,f] of A.waves.slice(0,3).entries()){
   const m=A.restore({step});
   for(const [n,clue] of [[f.width,/one row/],[f.rows,/the rows/],[f.rows+f.width,/every row/]]){
     type(m,n);assert.match(A.test(m),clue);
     assert.equal(m.digits,String(n));assert.equal(m.step,step);
     assert.deepEqual(A.restore(m),m);
   }
   type(m,A.cells(f));A.test(m);
   assert.equal(A.mode(m),'held');
 }
});

test('only the exact total shields each early wave',()=>{
 for(let step=0;step<3;step++){
   for(let n=0;n<100;n++){
     const m=A.restore({step});type(m,n);A.test(m);
     assert.equal(A.mode(m)==='held',n===A.cells(A.waves[step]));
   }
 }
});

test('leaving on the success screen keeps the correct picture until Next wave',()=>{
 let m=A.restore();
 for(const total of [12,6,30]){
   type(m,total);A.test(m);
   m=A.restore(m);assert.equal(A.mode(m),'held');
   assert.equal(A.cells(A.field(m)),total);
   type(m,8);assert.equal(m.digits,'');
   A.test(m);
 }
 assert.deepEqual(m,fit());
 assert.equal(A.field(m).rows,3);
});

test('30, 6 by 5 and 5 by 6 all fail without losing the plan',()=>{
 const m=fit();
 type(m,30);assert.deepEqual(m,fit());assert.match(A.test(m),/outside/);
 A.adjust(m,'rows',-1);A.adjust(m,'width',1);
 assert.match(A.test(m),/outside/);assert.deepEqual(A.restore(m),m);
});

test('one of 84 supported plans matches. Covering all rocks with spare cells fails',()=>{
 const successes=[];
 for(let rows=1;rows<=A.limit.rows;rows++)for(let width=1;width<=A.limit.width;width++){
   const m=A.restore({step:3,rows,width});
   const why=A.test(m);
   if(m.step===4)successes.push([rows,width]);
   else {assert.ok(why);assert.deepEqual(m,A.restore({step:3,rows,width}))}
 }
 assert.deepEqual(successes,[[3,10]]);
});

test('the pilot may change either setting first, including an over-budget draft',()=>{
 for(const first of ['width','rows']){
   let m=fit();
   for(const k of [first,first==='width'?'rows':'width']){
     while(m[k]!==A.field(m)[k])A.adjust(m,k,k==='width'?1:-1);
     m=A.restore(m);
   }
   assert.equal(A.test(m),undefined);assert.equal(A.mode(m),'safe');
   assert.deepEqual(A.restore(m),m);A.test(m);assert.equal(m.step,4);
 }
});

test('older totals remain drafts, older completions stay complete',()=>{
 const m=A.restore({step:3,digits:'30'});
 assert.equal(m.digits,'30');assert.match(A.test(m),/outside/);
 assert.deepEqual(A.restore(m),m);
 const done=A.restore({step:4,digits:''});
 assert.equal(A.mode(done),'safe');assert.equal(A.field(done).width,10);
});

test('invalid dimensions fall back safely and controls stop at the display edges',()=>{
 const m=A.restore({step:3,rows:-4,width:999});
 assert.deepEqual(m,fit());
 for(let i=0;i<30;i++){A.adjust(m,'width',1);A.adjust(m,'rows',-1)}
 assert.equal(m.rows,1);assert.equal(m.width,12);
 A.adjust(m,'step',1);A.adjust(m,'rows',0.25);
 assert.equal(m.step,3);assert.equal(m.rows,1);
});

test('each new wave set survives reload and has one possible final shield',()=>{
 const totals=[];
 for(let variant=0;variant<4;variant++){
   let m=A.draw(()=>(variant+.5)/4);
   assert.equal(m.variant,variant);
   const waves=A.sequence(m);
   totals.push(waves.map(A.cells));
   for(const f of waves.slice(0,3)){
     type(m,f.width);assert.match(A.test(m),/one row/);
     m=A.restore(JSON.parse(JSON.stringify(m)));
     type(m,A.cells(f));A.test(m);
     assert.equal(A.mode(m),'held');
     assert.deepEqual(A.field(m),f);
     A.test(m);
   }
   assert.equal(A.cells(m),A.cells(A.field(m)));
   assert.ok(A.field(m).width>m.width);
   assert.match(A.test(m),/outside/);
   let wins=0;
   for(let rows=1;rows<=A.limit.rows;rows++)for(let width=1;width<=A.limit.width;width++){
     const attempt=A.restore({...m,rows,width});
     A.test(attempt);
     if(A.mode(attempt)==='safe'){
       assert.deepEqual({rows,width},waves[3]);
       assert.deepEqual(A.restore(attempt),attempt);
       wins++;
     }
   }
   assert.equal(wins,1);
 }
 for(let step=0;step<4;step++)assert.equal(new Set(totals.map(t=>t[step])).size,4);
});

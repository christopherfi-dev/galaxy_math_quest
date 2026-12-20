const test=require('node:test'),assert=require('node:assert/strict');
const H=require('./heat.js'),copy=d=>JSON.parse(JSON.stringify(d));
const enter=(d,n)=>{for(const c of String(n))H.act(d,'digit',Number(c))};
function build(d){
 d.spots.forEach((n,i)=>H.act(d,'bar',8*i+n-1));H.act(d,'check');
}
function held(d){assert.deepEqual(H.restore(copy(d)),d)}
test('all 840 readings and all 2,520 ordered comparisons, including one drop and crossing ten',()=>{
 let scans=0,pairs=0;
 for(let k=0;k<7**4;k++){
   const spots=[0,1,2,3].map(i=>2+Math.floor(k/7**i)%7);
   if(new Set(spots).size!==4)continue;
   scans++;
   const top=spots.indexOf(Math.max(...spots));
   for(let other=0;other<4;other++){
     if(top===other)continue;
     pairs++;
     const d={...H.example(),spots,other};
     spots.forEach((n,i)=>{
       const dots=H.positions(d,i);
       assert.equal(new Set(dots).size,n);assert.ok(dots.every(x=>x>=0&&x<=7));
     });
     build(d);assert.equal(d.stage,'first');
     H.act(d,'first',other);assert.equal(d.stage,'first');
     H.act(d,'first',top);assert.equal(d.stage,'gap');
     const delta=spots[top]-spots[other];
     enter(d,spots[top]);H.act(d,'send');assert.ok(!H.cool(d));
     H.act(d,'erase');enter(d,delta);H.act(d,'send');assert.equal(d.stage,'cool');
     held(d);
     H.act(d,'extra');assert.ok(H.cool(d));assert.equal(H.scale(d),2);
     enter(d,delta);H.act(d,'send');assert.equal(d.stage,'double');
     H.act(d,'erase');enter(d,2*delta);H.act(d,'send');assert.equal(d.stage,'tested');
     held(d);
   }
 }
 assert.equal(scans,840);assert.equal(pairs,2520);
});
test('one misread bar stays editable and a wrong draft survives reload and Help',()=>{
 const d=H.example();
 H.act(d,'check');assert.deepEqual(d.tries,[]);
 H.act(d,'bar',5);H.act(d,'bar',11);H.act(d,'bar',17);H.act(d,'bar',31);
 H.act(d,'check');assert.equal(d.stage,'bars');held(d);
 H.act(d,'bar',6);H.act(d,'check');H.act(d,'first',3);
 enter(d,8);held(d);H.act(d,'send');H.act(d,'help');held(d);
 H.act(d,'erase');enter(d,6);H.act(d,'send');held(d);
 assert.deepEqual(d.tries.map(t=>t.helped),[false,false,false,false,true]);
 assert.deepEqual(d.tries[0].value,[6,4,2,8]);
 assert.equal(d.tries[3].value,8);
 H.act(d,'extra');enter(d,1);held(d);enter(d,2);H.act(d,'send');held(d);
 assert.equal(d.stage,'tested');assert.equal(d.tries.at(-1).helped,false);
});
test('no early water, changed readings, hidden credit or new test after success',()=>{
 const d=H.example();H.act(d,'send');H.act(d,'extra');held(d);
 for(const bad of [{stage:'cool'},{spots:[2,3,3,4]},{other:3},{bars:[1,2,3,9]},{draft:'-1'}]){
   assert.equal(H.restore({...d,...bad}),null);
 }
 build(d);H.act(d,'first',3);enter(d,6);H.act(d,'send');
 const saved=copy(d);
 for(const act of ['digit','erase','send','bar','first','help'])H.act(d,act,1);
 assert.deepEqual(d,saved);assert.equal(H.restore({...d,other:0}),null);
 assert.equal(H.restore({...d,tries:[]}),null);
 assert.equal(H.restore({...d,started:false}),null);
 assert.equal(H.restore({...d,draft:'5'}),null);
});
test('guest reader accepts generated scans and interrupted edits',()=>{
 for(let k=0;k<100;k++){
   const d=H.fresh();held(d);d.started=true;
   for(let i=0;i<32;i++){H.act(d,'bar',i);if(i%7===0)H.act(d,'check');held(d)}
 }
});

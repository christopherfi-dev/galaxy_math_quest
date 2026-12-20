const test=require('node:test'),assert=require('node:assert/strict'),S=require('./route.js');
const clone=d=>JSON.parse(JSON.stringify(d));
const held=d=>assert.deepEqual(S.restore(clone(d)),d);
function act(d,key,n){return S.act(d,key,n)}
function plot(d,m,p=m){
 act(d,'mark',m);act(d,'field',0);act(d,'value',p[0]);act(d,'value',p[1]);
 return act(d,'check');
}
test('The star locates a photo. No later encounter can be triggered.',()=>{
 const d=S.example();act(d,'open');
 for(const p of [[3,4],[6,2],[8,5],[5,8]]){
   assert.ok(!plot(d,p));assert.deepEqual(S.here(d),p);held(d);
 }
 assert.equal(S.day(d),0);
 const saved=clone(d);
 act(d,'aim');act(d,'window');assert.deepEqual(d,saved);
 assert.equal(d.story,'missing');
});
test('Forward, swapped, mismatched, erased, undone and partial answers stay distinct',()=>{
 const d=S.example();act(d,'open');
 assert.match(act(d,'check'),/crossing/);
 assert.match(plot(d,[7,6]),/other way/);
 assert.match(plot(d,[3,4],[4,3]),/across first/);
 act(d,'undo');assert.deepEqual(d.marks,[[7,6]]);
 assert.match(plot(d,[3,4],[3,2]),/up number/);
 assert.match(plot(d,[3,5],[3,4]),/up or down/);
 act(d,'help');act(d,'clear');held(d);
 assert.deepEqual(d.entry,[3,null]);assert.equal(S.day(d),4);
 assert.ok(!plot(d,[3,4]));assert.ok(d.tries.at(-1).helped);held(d);
});
test('10,000 plans checked forward end at KIS after four or five stops',()=>{
 let seed=117;const rng=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 const lengths=new Set();
 for(let n=0;n<10000;n++){
   const d=S.fresh(rng);act(d,'open');
   lengths.add(d.days.length);
   let p=d.home;
   for(let i=d.days.length-1;i>=0;i--){
     const [a,b]=d.days[i];p=[p[0]-a,p[1]-b];
     assert.ok(p.every(v=>v>=1&&v<=9));
     assert.ok(p[0]!==p[1]);assert.ok(!plot(d,p));
   }
   assert.equal(S.day(d),0);
   const stops=[d.home,...d.stops].reverse();
   assert.equal(new Set(stops.map(x=>x.join())).size,d.days.length+1);
   d.days.forEach(([a,b],i)=>assert.deepEqual([stops[i][0]+a,stops[i][1]+b],stops[i+1]));
   if(n%50===0)held(d);
 }
 assert.deepEqual([...lengths].sort(),[4,5]);
});
test('A changed stop, bogus photo or edited flight cannot grant progress',()=>{
 const d=S.example();act(d,'open');plot(d,[3,4]);
 for(const fn of [s=>s.stops[0][0]++,s=>s.days[3][1]++,s=>s.tries[0].mark[0]++,
    s=>s.entry[1]=11,s=>s.story='found',s=>s.tries[0].correct=false,s=>s.tries=[],s=>s.marks.push([-1,1])]){
   const bad=clone(d);fn(bad);assert.equal(S.restore(bad),null);
 }
});
test('Camera and return-story saves retain marks, entries and completed plans only',()=>{
 const legacy=(d,flags)=>{
   const {story,...old}=clone(d);
   return {...old,...flags};
 };
 for(const flags of [{received:true,blue:true},{observed:true,pilot:true}]){
   const d=S.example();act(d,'open');plot(d,[3,4]);
   act(d,'help');act(d,'mark',[6,2]);act(d,'value',6);
   const draft=S.restore(legacy(d,flags));
   assert.equal(draft.opened,false);held(draft);act(draft,'open');
   assert.deepEqual(draft,d);
   for(const p of [[6,2],[8,5],[5,8]])plot(d,p);
   const recovered=S.restore(legacy(d,flags));held(recovered);
   assert.equal(S.day(recovered),0);assert.equal(recovered.opened,false);
   act(recovered,'open');assert.deepEqual(recovered,d);
 }
});

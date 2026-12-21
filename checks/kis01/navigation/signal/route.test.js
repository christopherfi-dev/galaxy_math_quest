const assert=require('node:assert/strict');
const M=require('./route.js');
const copy=d=>JSON.parse(JSON.stringify(d));
const replay=d=>assert.deepEqual(M.restore(copy(d)),d);
const d=M.example();
assert.deepEqual(d.signals,[[3,2],[8,3],[4,6],[7,9]]);
function act(a,v){M.act(d,a,v);replay(d)}
function tap(x,y){act('tap',[x,y])}
tap(3,2);assert.equal(d.stops.length,0);
act('open');tap(8,3);
assert.equal(M.feedback(d),'You tapped 8 across. Look for 3 across.');
act('undo');tap(3,0);tap(3,3);
assert.ok(d.across);
assert.equal(M.feedback(d),'You went 3 up. Count up from the bottom of the blue line.');
act('undo');assert.ok(d.across);
act('undo');assert.ok(!d.across);
tap(3,0);tap(2,2);assert.match(M.feedback(d),/blue line/);
tap(3,2);assert.ok(d.waiting);
tap(8,3);assert.equal(d.stops.length,1);
act('next');tap(8,3);act('next');assert.ok(!M.guided(d));
tap(6,4);assert.match(M.feedback(d),/Start with 4 across/);
act('help');act('help');assert.deepEqual(d.helps,[2]);assert.ok(M.guided(d));
tap(4,6);act('next');tap(7,9);
assert.deepEqual(d.stops,d.signals);assert.equal(d.story,'missing');
const complete=copy(d);tap(7,9);act('help');assert.deepEqual(d,complete);
for(const invalid of [{...d,events:[]},{...d,stops:[]},{...d,story:'home'},{...d,waiting:true},
   {...d,signals:Array(4).fill([3,3])},{...d,events:[...d.events,[11,2]]},null,{}]){
 assert.equal(M.restore(invalid),null);
}
console.log('PASS practice, guided and direct plots, wrong axis, undo, help, replay and invalid progress');
const old={home:[5,5],days:[[3,-3],[-2,-3],[-3,2],[2,1]],stops:[],tries:[],marks:[[8,3]],entry:[8,3]};
const clean=M.restore(old);
assert.deepEqual(clean.previous,{mark:[8,3],entry:[8,3]});
assert.deepEqual(clean.signals,M.example().signals);
assert.deepEqual(clean.stops,[]);assert.equal(clean.opened,false);replay(clean);
const points=[[3,4],[6,2],[8,5],[5,8]];
for(const p of points){
 old.tries.push({day:4-old.stops.length,correct:true,mark:p,entry:p});
 old.stops.push(p);old.marks=[];old.entry=[null,null];
 const next=M.restore(old);
 assert.deepEqual(next.stops,old.stops);assert.deepEqual(next.signals,points);replay(next);
}
old.tries[0].entry=[8,3];assert.equal(M.restore(old),null);
console.log('PASS old (8, 3) draft separated, all confirmed stops kept, mismatched history rejected');
let seed=120;
const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const counts={};
for(let i=0;i<10000;i++){
 const s=M.fresh(rng);
 counts[s.signals.length]=(counts[s.signals.length]||0)+1;
 assert.ok([4,5].includes(s.signals.length));
 M.act(s,'open');
 for(const [x,y] of s.signals){
   assert.deepEqual(M.goal(s),[x,y]);
   if(i%2)M.act(s,'tap',[x,0]);
   M.act(s,'tap',[x,y]);M.act(s,'next');
 }
 assert.equal(M.remaining(s),0);assert.equal(s.story,'missing');replay(s);
}
assert.ok(counts[4]&&counts[5]);
console.log('PASS 10,000 generated trails, plot all and restore',counts);

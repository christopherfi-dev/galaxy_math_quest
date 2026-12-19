const test = require('node:test');
const assert = require('node:assert/strict');
const {create,verifyRoutes} = require('./world.js');
const spec = () => structuredClone(require('./example.json'));
const copy = w => JSON.parse(JSON.stringify(w.state));

test('declining keeps the gate locked, taking once opens it and survives reload',()=>{
  const data=spec(), w=create(data);
  assert.equal(w.canPass('hallway'),false);
  assert.equal(w.here('logbook').item,'pass');
  assert.equal(w.canPass('hallway'),false);
  assert.equal(w.take('logbook'),true);
  assert.equal(w.take('logbook'),false);
  assert.equal(create(data,copy(w)).canPass('hallway'),true);
});
test('an old offer, exit or setback cannot act in another room',()=>{
  const w=create(spec());
  assert.equal(w.fail('training'),false);
  w.state.room='labhall';
  assert.equal(w.take('logbook'),false);
  assert.equal(w.canPass('hallway'),false);
  assert.equal(w.canPass('backtodock'),true);
});
test('practice recovery survives reload, resolves once and keeps inventory',()=>{
  for (const choice of ['retry','leave']) {
    const w=create(spec());
    w.take('logbook');
    w.state.room='labhall';
    assert.equal(w.fail('training'),true);
    assert.equal(w.fail('training'),false);
    const fresh=create(spec(),copy(w));
    assert.equal(fresh.canPass('backtodock'),false);
    assert.equal(fresh.resolve('delete'),null);
    assert.deepEqual(fresh.resolve(choice),{choice,id:'training'});
    assert.equal(fresh.resolve(choice),null);
    assert.equal(fresh.canPass('backtodock'),true);
    assert.deepEqual(fresh.state.taken,{pass:true});
  }
});
test('bad room definitions fail before play',()=>{
  for(const change of [
    (a,b)=>b.exit.enter[1]++,
    a=>a.exit.to='nowhere',
    a=>a.exit.walkIn=a.exit.enter,
    (a,b,rooms)=>rooms.labdock.doors.back.arriveAt[0]++,
    a=>a.requires='missing',
    (a,b,rooms)=>rooms.labdock.view=true,
    (a,b,rooms)=>rooms.labdock.floor=[],
    (a,b,rooms)=>rooms.labdock.spots.push(b),
    (a,b,rooms)=>rooms.labhall.spots.push(...rooms.labdock.spots.splice(
      rooms.labdock.spots.findIndex(s=>s.item),1))
  ]){
    const s=spec(), {labdock,labhall}=s.rooms;
    change(labdock.spots.find(s=>s.exit),labhall.spots.find(s=>s.exit),s.rooms);
    assert.throws(()=>create(s));
  }
});
test('reject blocked feet, missing paths and snapped endpoints',()=>{
  const w=create(spec());
  const ok={walkable:()=>true,findPath:(r,p,q)=>[q]};
  verifyRoutes(w,ok);
  assert.throws(()=>verifyRoutes(w,{...ok,walkable:(r,x,y)=>y!==975}),/blocked feet/);
  for(const path of [null, [], [[0,0]]])
    assert.throws(()=>verifyRoutes(w,{...ok,findPath:()=>path}),/unreachable/);
});
test('incompatible progress is refused without being rewritten',()=>{
  for(const patch of [{world:'other'},{version:2},{room:'nowhere'},{taken:{pass:2}},{recovery:'training'}]){
    const bad={...copy(create(spec())),...patch}, saved=structuredClone(bad);
    assert.throws(()=>create(spec(),bad),/Unknown save/);
    assert.deepEqual(bad,saved);
  }
});
test('a valid endpoint cannot excuse walking through a wall',()=>{
  assert.throws(()=>verifyRoutes(create(spec()),{
    walkable:(r,x)=>Math.abs(x-900)>1,findPath:(r,p,q)=>[q]
  }),/crosses a block/);
});
test('a new world uses the station profile and cannot override the gate or pause',()=>{
  const {makeEngine}=require('./world.js');
  const w=create(spec());
  let paused=false;
  const host=makeEngine(w,h=>({...h,WORLD:h.world,walkable:()=>true,findPath:(r,p,q)=>[q]}),
    {paused:()=>paused},{world:'lab',shut:()=>false});
  assert.equal(host.WORLD,'station');
  assert.equal(host.state(),w.state);
  assert.equal(host.shut('hallway'),true);
  w.take('logbook');
  assert.equal(host.shut('hallway'),false);
  paused=true;
  assert.equal(host.paused(),true);
});
test('map follows door directions, access and discoveries, including the reverse lock',()=>{
  const w=create(spec());
  const [dock,hall]=w.deck();
  assert.equal(dock.column,hall.column);
  assert.equal(dock.row,hall.row+1);
  assert.equal(dock.here,true);
  assert.equal(hall.seen,false);
  assert.deepEqual(hall.links,[{to:'labdock',dir:'south',kind:'locked'}]);
  w.take('logbook');
  assert.equal(w.deck()[1].links[0].kind,'door');
  w.state.room='labhall';
  assert.equal(w.deck()[1].here,true);
  assert.equal(w.deck()[0].here,false);
});
test('a hidden room never leaks a name or connector on the map before discovery',()=>{
  const s=spec();
  s.rooms.labdock.mapHidden=true;
  s.start='labhall';
  const w=create(s);
  assert.equal(w.deck().length,1);
  assert.deepEqual(w.deck()[0].links,[]);
  w.state.seen.push('labdock');
  assert.equal(w.deck().length,2);
});
test('reject an incomplete foreground outline',()=>{
  const s=spec();
  s.rooms.labdock.fronts[0].poly=[[3,4]];
  assert.throws(()=>create(s),/Bad foreground/);
});

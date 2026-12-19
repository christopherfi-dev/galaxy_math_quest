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

function carrying() {
  const w=create(spec());
  w.take('logbook');
  w.take('crates');
  return w;
}

test('an older save restores the original pass without creating the new find',()=>{
  const w=create(spec());
  w.take('logbook');
  const old=copy(w);
  delete old.handed;
  delete old.placed;
  const fresh=create(spec(),old);
  assert.deepEqual(fresh.state.pocket,['pass']);
  assert.equal(fresh.take('crates'),true);
  assert.equal(fresh.take('crates'),false);
});

test('no key can be lost by putting, dropping or giving it away',()=>{
  const w=carrying();
  assert.equal(w.drop('pass'),false);
  assert.ok(w.propose('pass','crates','put').error);
  assert.ok(w.propose('pass','helper','give').error);
  assert.equal(w.canPass('hallway'),true);
  const s=spec();
  s.rooms.labdock.spots.find(p=>p.exit).requires='lantern';
  assert.throws(()=>create(s),/movable key/);
});

test('one room and surface own the exact item through save, return and moving it',()=>{
  const w=carrying();
  w.state.room='labhall';
  assert.ok(w.propose('lantern','bench','put','under').error);
  assert.ok(w.propose('lantern','bench','put','in').error);
  assert.ok(w.propose('lantern','helper','give').error);
  const place=w.propose('lantern','bench','put','on');
  assert.equal(place.commit(),true);
  assert.equal(place.commit(),false);
  const p=w.at('bench');
  assert.equal(w.at('bench2'),undefined);
  w.state.room='labdock';
  assert.equal(w.retrieve(p),false);
  assert.equal(w.take('crates'),false);
  const fresh=create(spec(),copy(w));
  assert.deepEqual(fresh.state.pocket,['pass']);
  fresh.state.room='labhall';
  assert.equal(fresh.retrieve(p),false);
  const actual=fresh.at('bench');
  assert.equal(fresh.retrieve(actual),true);
  assert.equal(fresh.retrieve(actual),false);
  assert.equal(fresh.propose('lantern','bench2','put').commit(),true);
  assert.equal(fresh.at('bench'),undefined);
  assert.equal(fresh.at('bench2').thing,'lantern');
});

test('cancel, changed location and a recipient withdrawing an offer preserve ownership',()=>{
  const w=carrying();
  const give=()=>w.propose('lantern','helper','give');
  const first=give();
  w.cancel();
  assert.equal(first.commit(),false);
  assert.equal(w.held('lantern'),true);
  const second=give();
  w.state.room='labhall';
  assert.equal(second.commit(),false);
  w.state.room='labdock';
  const third=give();
  w.here('helper').recipient.accepts=[];
  assert.equal(third.commit(),false);
  assert.equal(w.held('lantern'),true);
  assert.equal(w.state.handed.length,0);
});

test('use never gives, reload never confirms, and a confirmed gift returns once',()=>{
  const w=carrying();
  assert.ok(w.propose('lantern','helper','use').error);
  const choice=w.propose('lantern','helper','give');
  assert.equal(create(spec(),copy(w)).held('lantern'),true);
  assert.equal(choice.commit(),true);
  assert.equal(choice.commit(),false);
  const f=create(spec(),copy(w));
  assert.equal(f.held('lantern'),false);
  assert.deepEqual(f.state.placed,[]);
  const record=f.at('helper');
  assert.equal(f.retrieve(record),true);
  assert.equal(f.retrieve(record),false);
  assert.deepEqual(f.state.pocket,['pass','lantern']);
});

test('putting down and recovering invalidates an earlier offer',()=>{
  const w=carrying();
  const offer=w.propose('lantern','helper','give');
  assert.equal(w.drop('lantern'),true);
  const p=w.state.placed[0];
  assert.deepEqual([p.room,p.x,p.y],['labdock',1000,760]);
  assert.equal(w.retrieve(p),true);
  assert.equal(offer.commit(),false);
  assert.equal(w.held('lantern'),true);
});

test('a conflicting or inaccessible saved location cannot silently destroy progress',()=>{
  const w=carrying();
  w.drop('lantern');
  for (const change of [
    s=>s.handed.push({thing:'lantern',at:'helper',room:'labdock'}),
    s=>s.placed[0].thing='pass',
    s=>s.placed[0].room='notaroom',
    s=>s.placed[0].x=-1,
    s=>s.placed.push({...s.placed[0]})
  ]) {
    const s=copy(w);
    change(s);
    const original=structuredClone(s);
    assert.throws(()=>create(spec(),s),/Unknown save/);
    assert.deepEqual(s,original);
  }
});

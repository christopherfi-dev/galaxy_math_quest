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

test('a hidden find occupies its box without naming the contents',()=>{
  const w=carrying();
  const result=w.propose('lantern','woodbox','put','in');
  assert.equal(result.error,'The wooden box is full.');
  assert.equal(w.held('lantern'),true);
  const s=copy(w);
  s.placed.push({thing:'lantern',room:'labdock',at:'woodbox',how:'in'});
  assert.throws(()=>create(spec(),s),/Unknown save/);
  assert.equal(w.take('woodbox'),true);
  assert.ok(w.propose('lantern','woodbox','put','on').error);
  assert.equal(w.propose('lantern','woodbox','put','in').commit(),true);
  assert.ok(w.propose('crystal','woodbox','put').error);
  const restored=create(spec(),copy(w));
  assert.deepEqual(restored.state.pocket,['pass','crystal']);
  assert.equal(restored.at('woodbox').thing,'lantern');
});

test('changing the chosen lantern invalidates earlier offers and pickups',()=>{
  const w=carrying();
  w.take('woodbox');
  const stale=w.propose('lantern','woodbox','put');
  assert.equal(w.propose('crystal','woodbox','put').commit(),true);
  assert.equal(stale.commit(),false);
  const before=w.at('woodbox');
  assert.equal(w.retrieve(before),true);
  assert.equal(w.propose('lantern','woodbox','put').commit(),true);
  assert.equal(w.retrieve(before),false);
  assert.equal(w.at('woodbox').thing,'lantern');
  assert.equal(w.held('crystal'),true);
  assert.ok(w.propose('crystal','helper','give').error);
});

test('a second drop needs room for an independent tap',()=>{
  const w=carrying();
  w.take('woodbox');
  assert.equal(w.drop('crystal'),true);
  w.state.x+=35;
  assert.equal(w.drop('lantern'),false);
  assert.equal(w.held('lantern'),true);
  w.state.x+=100;
  assert.equal(w.drop('lantern'),true);
  const restored=create(spec(),copy(w));
  assert.equal(restored.retrieve(restored.state.placed[1]),true);
  assert.equal(restored.held('lantern'),true);
  assert.equal(restored.held('crystal'),false);
});

test('similar items need distinct labels and a valid container picture',()=>{
  for (const bad of [{label:'Gold lantern'},{itemWords:['lamp',null]},
                     {surface:{how:'in',holder:'../other.png',size:50,base:[400,500]}}]) {
    const s=spec();
    Object.assign(s.rooms.labdock.spots.find(p=>p.id==='woodbox'),bad);
    assert.throws(()=>create(s),/distinct label|item words|container/);
  }
});

test('an old save under the new box keeps the lantern on reachable floor',()=>{
  const w=carrying();
  w.state.x=1280;
  w.state.y=445;
  w.drop('lantern');
  const old=copy(w);
  delete old.layout;
  const migrated=create(spec(),old);
  assert.deepEqual([migrated.state.x,migrated.state.y],[1160,513]);
  assert.deepEqual(migrated.state.placed,[{thing:'lantern',room:'labdock',at:null,how:'floor',x:1280,y:595}]);
  assert.equal(old.placed[0].y,445);
  assert.equal(migrated.held('lantern'),false);
  assert.deepEqual(create(spec(),copy(migrated)).state,migrated.state);
  old.room='labhall';
  const away=create(spec(),old);
  assert.equal(away.state.y,445);
  assert.equal(away.state.placed[0].y,595);
  assert.throws(()=>create(spec(),{...old,layout:3}),/Unknown save layout/);
});

test('a two-column map room keeps vertical links on its east square',()=>{
  const s=spec();
  s.rooms.labdock.mapWidth=2;
  const [dock,hall]=create(s).deck();
  assert.equal(dock.width,2);
  assert.equal(dock.column,2);
  assert.equal(hall.column,2);
  s.rooms.labdock.mapWidth=0;
  assert.throws(()=>create(s),/Bad map width/);
});

test('both approaches to Navigation agree and the whole wide footprint is reserved',()=>{
  const rooms={};
  for(const id of ['dock','mess','survey','launch','nav','power']){
    rooms[id]={...spec().rooms.labdock,spots:[]};
  }
  const link=(a,b,x,y)=>{
    for(const [from,to,dx,dy] of [[a,b,x,y],[b,a,-x,-y]]){
      rooms[from].spots.push({id:from+'_'+to,name:to,stand:[1000,500],box:[2,2,4,4],
        exit:{to,dx,dy,enter:[1000,500],walkIn:[1000+dx,500+dy]}});
    }
  };
  link('dock','mess',0,-1);
  link('mess','survey',1,0);
  link('survey','launch',1,0);
  link('launch','nav',0,1);
  link('nav','power',0,1);
  link('dock','nav',1,0);
  const plan={id:'test-bay',rooms,start:'dock'};
  assert.throws(()=>create(plan),/Conflicting map directions/);
  rooms.nav.mapWidth=2;
  const cells=Object.fromEntries(create(plan).deck().map(cell=>[cell.id,cell]));
  assert.equal(cells.nav.column,cells.dock.column+2);
  assert.equal(cells.nav.column,cells.launch.column);
  assert.equal(cells.nav.column,cells.power.column);
  rooms.extra={...rooms.dock,spots:[]};
  link('survey','extra',0,1);
  assert.throws(()=>create(plan),/Overlapping map rooms/);
});

test('Bag shows the current world first without changing ownership or discovery order',()=>{
  const {bagOrder}=require('./world.js');
  const rows=[
    {id:'pen',w:'tally'}, {id:'magnet',w:'kis'}, {id:'ruler',w:'tally',group:'quest'},
    {id:'mustard',w:'kis'}, {id:'card',w:'kis'}
  ];
  const ids=w=>bagOrder(rows,w).map(x=>x.id);
  assert.deepEqual(ids('kis'),['magnet','mustard','card','ruler','pen']);
  rows[3].group='quest';
  assert.deepEqual(ids('kis'),['mustard','magnet','card','ruler','pen']);
  assert.deepEqual(ids('tally'),['ruler','pen','mustard','magnet','card']);
  assert.deepEqual(rows.map(x=>x.id),['pen','magnet','ruler','mustard','card']);
});

test('a service passage needs a reciprocal sill and keeps the public map intact',()=>{
  const data=spec();
  const before=create(data).deck();
  const upper={id:'upper',name:'panel',stand:[690,658],box:[620,570,750,650],
    exit:{to:'labhall',dx:0,dy:-1,enter:[650,730],walkIn:[650,635],shortcut:true}};
  const lower={id:'lower',name:'grille',stand:[650,730],box:[617,625,730,691],
    exit:{to:'labdock',dx:0,dy:1,enter:[690,658],walkIn:[690,779],shortcut:true}};
  data.rooms.labdock.spots.push(upper);
  assert.throws(()=>create(data),/Mismatched return/);
  data.rooms.labhall.spots.push(lower);
  const trial=create(data);
  assert.deepEqual(trial.deck(),before);
  assert.equal(trial.edges.labdock.north.id,'hallway');
  lower.exit.enter[1]++;
  assert.throws(()=>create(data),/Mismatched return/);
});

test('two previous floors map independently and only once on upgrade',()=>{
  const w=carrying(), data=spec();
  w.state.x=1280;w.state.y=445;w.drop('lantern');
  const old=copy(w), room=data.rooms.labdock;
  data.layout=3;
  room.formerFloor=[room.formerFloor,
    {from:2,box:[1200,420,1350,460],feet:[1120,520],drop:[1110,559]},
    {from:2,box:[1100,500,1170,580],feet:[900,630],drop:[920,640]}];
  const moved=create(data,old);
  assert.deepEqual([moved.state.x,moved.state.y,moved.state.placed[0].x],[1120,520,1110]);
  assert.equal(moved.state.layout,3);
  assert.equal(old.x,1280);
  assert.equal(create(data,{...old,layout:1}).state.x,1160);
  assert.deepEqual(create(data,copy(moved)).state,moved.state);
  assert.throws(()=>create(data,{...old,layout:4}),/Unknown save layout/);
});

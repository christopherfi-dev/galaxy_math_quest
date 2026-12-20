const assert=require('node:assert/strict');
const R=require('./crew.js');
const copy=d=>JSON.parse(JSON.stringify(d));
function save(d){assert.deepEqual(R.restore(copy(d)),d)}
function hit(d,...keys){for(const k of keys)R.act(d,k)}
function send(d,n){hit(d,...String(n),'send')}
function* orders(items){
  if(!items.length)yield [];
  for(const i of items)for(const rest of orders(items.filter(n=>n!==i)))yield [i,...rest];
}
const defaults=R.make();
assert.deepEqual(defaults.bots.map((_,i)=>R.task(defaults,i).answer),[14,11,22,23,30]);
assert.deepEqual(defaults.bots.map((_,i)=>R.task(defaults,i).power),[14,110,22,230,30]);
assert.equal(R.total(defaults),406);
hit(defaults,'bot0','taps','1','4','send');
assert.deepEqual(defaults,R.make());
save(defaults);
const last=Array(5).fill(0);
for(const order of orders([0,1,2,3,4])){
  const d=R.make();
  hit(d,'mission');
  let balance=406;
  for(const [n,i] of order.entries()){
    const t=R.task(d,i);
    assert.equal(R.count(d),n);
    hit(d,'voice','taps');
    assert.equal(d.reply,'');
    if(n===4){
      last[i]++;
      assert.equal(balance,t.power);
      assert.equal(d.bots[i].won,false);
    }
    hit(d,'bot'+i);
    send(d,t.unit===10?t.power:t.large+t.loose);
    assert.match(R.note(d),t.unit===10?/power/:/counted/);
    assert.equal(R.left(d),balance);
    hit(d,'send','open','erase','erase','erase',String(t.answer)[0],'crew');
    save(d);
    assert.equal(d.bots[i].opened,true);
    assert.equal(R.left(d),balance);
    hit(d,'bot'+i,'open',String(t.answer)[1],'send');
    balance-=t.power;
    assert.equal(R.left(d),balance);
    assert.deepEqual(d.bots[i].attempts.map(a=>a.seen),[false,true]);
    save(d);
    hit(d,'crew','bot'+i,'erase','9','send','crew');
    assert.equal(d.bots[i].attempts.length,2);
    assert.equal(R.left(d),balance);
  }
  assert.equal(R.live(d),true);
  assert.equal(balance,0);
  save(d);
  for(const reply of ['taps','voice']){
    const end=copy(d);
    hit(end,reply,'voice','taps','bot2');
    assert.equal(end.reply,reply); save(end);
    end.bots[2].attempts=[];assert.equal(R.restore(end),null);
  }
}
assert.deepEqual(last,[24,24,24,24,24]);
console.log('PASS 120 orders, 24 finishes per robot, 406 units, retries, drafts, review, two calls, no premature credit');
const variants=new Set();
for(let a=0;a<4;a++)for(let b=0;b<3;b++)for(let c=0;c<2;c++){
  const seq=[a/4,b/3,c/2,0];
  const d=R.varied(()=>seq.shift());
  variants.add(d.loose.join());
  hit(d,'mission');
  let spent=0;
  for(const [i,bot] of R.crew.entries()){
    hit(d,'bot'+i);
    send(d,bot.large*10+d.loose[i]);
    spent+=(bot.large*10+d.loose[i])*bot.unit;
    assert.equal(R.total(d)-spent,R.left(d));
    assert.deepEqual(d.bots[i].attempts.map(a=>a.seen),[false]);
    hit(d,'crew');save(d);
  }
  assert.equal(R.left(d),0);assert.ok(R.live(d));
}
assert.equal(variants.size,24);
for(const bad of [null,{}, {...defaults,loose:[1,2,3,4,5]}, {...defaults,reply:'taps'}, {...defaults,active:4}]){
  assert.equal(R.restore(bad),null);
}
console.log('PASS 24 replay variations, unaided responses, invalid saves rejected');

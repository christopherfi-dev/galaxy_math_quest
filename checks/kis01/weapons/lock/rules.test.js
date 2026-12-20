const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {runInNewContext}=require('node:vm');
// Test the exact shared source from the pinned paper study.
const {makeLock,lockGaps,signCells}=runInNewContext(
  readFileSync(join(__dirname,'../../discoveries/lock.js'),'utf8')+'\n;({makeLock,lockGaps,signCells})');
test('A V alone never opens the lock. Even one wrong light matters.',()=>{
  const indexes=Array.from({length:36},(_,i)=>i);
  assert.deepEqual([...signCells],[0,5,6,11,13,16,19,22,26,27,32,33]);
  for(let round=0;round<10000;round++){
    const g=makeLock();
    assert.equal(g.nums.length,36);
    assert.equal(new Set(g.nums).size,36);
    assert.ok(g.nums.every(n=>Number.isInteger(n)&&n>=1&&n<=999));
    assert.equal(g.open,false);
    const odd=indexes.filter(i=>g.nums[i]%2);
    assert.equal(odd.length,16);
    g.lit=[...signCells];
    assert.deepEqual({...lockGaps(g)},{even:0,dark:4});
    g.lit=odd;
    assert.deepEqual({...lockGaps(g)},{even:0,dark:0});
    const extra=indexes.find(i=>!odd.includes(i));
    g.lit=[...odd,extra];
    assert.deepEqual({...lockGaps(g)},{even:1,dark:0});
    g.lit.shift();
    assert.deepEqual({...lockGaps(g)},{even:1,dark:1});
  }
});
test('A count of 16 lights does not prove they are odd. Checking is reversible.',()=>{
  const g=makeLock();
  g.lit=g.nums.flatMap((n,i)=>n%2?[]:[i]).slice(0,16);
  const before=JSON.stringify(g);
  assert.deepEqual({...lockGaps(g)},{even:16,dark:16});
  assert.equal(JSON.stringify(g),before);
});

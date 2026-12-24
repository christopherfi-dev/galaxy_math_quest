// The jar's rules, over many made-up children. Run: node jar-test.js Station.html
const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(process.argv[2]||__dirname+'/Station.html','utf8');
const a=html.indexOf('const GMQJar=(()=>{'),b=html.indexOf('\n})();',a)+6,J=new Function(html.slice(a,b)+';return GMQJar')();
const seen=new Set(),ids=J.ids,pairs=ids.flatMap((x,i)=>ids.slice(i+1).map(y=>[x,y]));
assert.equal(pairs.length,15);
for(let n=0;n<20000;n++){
 let d=J.fresh();seen.add(d.need.join('+'));
 const one=ids.map(x=>J.act(d,[x]));
 assert.equal(one.filter(r=>r.wake).length,0);                       // no single thing works
 assert.equal(one.filter(r=>!r.heat&&!r.light).length,4);            // four of the six do nothing
 assert.equal(pairs.filter(p=>J.act(d,p).wake).length,1);            // one pair in fifteen
 for(const t of [...ids.map(x=>[x]),...pairs])for(const w of [...J.words(d,t),J.saw(d,J.key(t))])assert(w&&!/undefined|null/.test(w),w);
 for(const k of [...ids].sort(()=>Math.random()-.5).slice(0,3+n%4))J.test(d,[k]);
 assert.equal(d.part,'try');assert(/two things at the same time/.test(J.why(d))&&!/undefined/.test(J.why(d)));
 d=J.restore(JSON.parse(JSON.stringify(d)));assert(d);
 J.test(d,[...d.need].reverse());assert.equal(d.part,'steady');
 for(const part of ['steady','growing']){
  assert.equal(d.part,part);const old=String(d.groups),next=d.groups.at(-1);
  assert.equal(J.answer(d,d.groups[0]),'copy');assert.equal(String(d.groups),old);
  let bad=next+1;assert.equal(J.answer(d,bad),'miss');assert.notEqual(String(d.groups),old);     // new numbers after a miss
  assert(J.restore(JSON.parse(JSON.stringify(d))));
  assert.equal(J.answer(d,d.groups.at(-1)),part==='steady'?'next':'done');
 }
 assert.equal(d.part,'done');assert(J.restore(JSON.parse(JSON.stringify(d))));
}
for(const g of J.steady){const k=g.slice(1).map((x,i)=>x-g[i]);assert(new Set(k).size===1&&g.at(-1)<=20,g)}
for(const g of J.growing){const k=g.slice(1).map((x,i)=>x-g[i]);assert(k.slice(1).every((x,i)=>x===k[i]+1)&&g.at(-1)<=20,g);
 const [p,q,r,t,u]=g;assert(!(p+q===r&&q+r===t),'reads as adding the last two '+g);assert(!(q===2*p&&r===2*q),'reads as doubling '+g)}
assert.equal(seen.size,6);
for(const bad of [null,{},{need:['x','red']},{need:['warm','red'],log:['zap'],part:'try'},{need:['warm','red'],log:[],part:'steady',groups:[1,2]}])assert.equal(J.restore(bad),null);
console.log('PASS 20000 children, 6 answers, 15 pairs');

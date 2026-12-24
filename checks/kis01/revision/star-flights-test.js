// Number rules, bounce, saves and old three-flight trips for Star Map.
const R=require('./star-flights.js'),assert=require('assert');
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const enter=(d,n)=>{while(R.answer(d))R.act(d,'erase');for(const c of String(n))R.act(d,'digit',+c);return R.act(d,'fly',0,rnd)};
const safe=d=>d.maps[d.leg].findIndex(p=>R.sum(p)<=40);
const saved=d=>{const c=JSON.parse(JSON.stringify(d));assert(R.restore(c),'saved '+d.phase+d.leg);assert.deepStrictEqual(c,d)};
console.log('different puzzles per flight',R.pool.map(p=>p.length));
const totals=[{}, {}, {}, {}, {}],firstPath=[0,0,0,0,0],fewerSafe=[0,0,0,0,0],unequal=[0,0,0,0,0];
for(let i=0;i<20000;i++){
  const m=R.maps(rnd);
  m.forEach((pair,leg)=>{
    pair.forEach(p=>{totals[leg][R.sum(p)]=(totals[leg][R.sum(p)]||0)+1});
    if(leg>1){
      assert.equal(pair.filter(p=>R.sum(p)<=40).length,1);
      const s=R.sum(pair[0])<=40?0:1;firstPath[leg]+=s===0;
      if(pair[0].length!==pair[1].length){unequal[leg]++;fewerSafe[leg]+=pair[s].length<pair[1-s].length}
    }
    if(leg>2)assert(pair.every(p=>R.sum(p)>=39&&R.sum(p)<=41));
  });
}
console.log('totals',totals.slice(1));console.log('path A safe',firstPath.slice(2).map(v=>v/20000),'fewer stars safe',fewerSafe.slice(3).map((v,i)=>(v/unequal[i+3]).toFixed(2)));
let once=0;
for(let i=0;i<4000;i++){
  const d=R.fresh(rnd);let bounces=0;saved(d);
  while(!R.flown(d)){
    if(d.leg)R.act(d,'choose',safe(d));
    const right=R.sum(R.selected(d));
    if(R.risky(d)&&bounces<3&&rnd()<.6){
      const miss=()=>{
        if(rnd()<.5){R.act(d,'choose',1-safe(d));enter(d,R.sum(R.selected(d)))}
        else{R.act(d,'choose',safe(d));enter(d,right===39?40:right-1)}
      };
      const leg=d.leg,same=JSON.stringify(d.maps);miss();
      // The first miss keeps the numbers and clears the box, even after a reload.
      assert.deepStrictEqual([d.phase,d.leg,R.answer(d),JSON.stringify(d.maps)],['plan',leg,'',same]);assert(R.recheck(d));saved(d);
      if(rnd()<.4){once++;R.act(d,'choose',safe(d));enter(d,right);assert.equal(d.phase,'land');assert(!R.recheck(d));saved(d);R.act(d,'next',0,rnd);assert(!R.recheck(d));saved(d);continue}
      miss();assert.equal(d.phase,'back');saved(d);
      const was=JSON.parse(JSON.stringify(d));
      R.act(d,'next',0,rnd);bounces++;
      assert.deepStrictEqual([d.leg,d.log,d.round],[2,was.log.slice(0,2),bounces]);assert(!R.recheck(d));
      assert.deepStrictEqual(d.maps.slice(0,2),was.maps.slice(0,2));
      const shape=m=>JSON.stringify(m.map(p=>p.slice().sort().join()).sort());
      d.maps.slice(2).forEach((m,k)=>assert.notEqual(shape(m),shape(was.maps[k+2])));saved(d);continue;
    }
    if(R.risky(d)){for(const c of String(right).slice(0,1))R.act(d,'digit',+c);const n=d.tries.length;assert.equal(typeof R.act(d,'fly'),'string');assert.equal(d.tries.length,n)}
    enter(d,right);assert.equal(d.phase,'land');saved(d);
    R.act(d,'next',0,rnd);saved(d);
  }
  enter(d,R.sum(R.cost(d))-1);saved(d);enter(d,R.sum(R.cost(d)));assert(d.filled);saved(d);
}
console.log('recovered on the recheck',once);
// Old saves, made by the engine in the published Station.
const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2],'utf8'),a=src.indexOf('const GMQRoutes=(()=>{'),b=src.indexOf("if(typeof module==='object'",a);
const Old=vm.runInNewContext(src.slice(a,b)+';GMQRoutes');let checked=0;
for(let i=0;i<3000;i++){
  const d=Old.fresh();const stop=i%7;let steps=0;
  const check=()=>{const c=JSON.parse(JSON.stringify(d)),v=R.restore(c);assert(v);const u=R.upgrade(v,rnd);
    if(d.log.length===3){assert.equal(u,v);assert.equal(R.portName(u,2),'KIS Station')}
    else{assert.equal(u.maps.length,5);assert.equal(u.log.length,d.log.length);assert.equal(u.leg,d.leg);const w=JSON.parse(JSON.stringify(u));assert(R.restore(w),'upgraded '+d.phase+d.leg)}checked++};
  const put=(n)=>{while(Old.answer(d))Old.act(d,'erase');for(const c of String(n))Old.act(d,'digit',+c);Old.act(d,'fly')};
  check();
  for(let leg=0;leg<3;leg++){
    if(leg)Old.act(d,'choose',leg===2&&i%2?1-safe(d):safe(d));check();
    if(i%3===0)Old.act(d,'help');put(R.sum(d.maps[leg][d.choice])+(i%5===0?1:0));check();
    if(d.phase!=='land'){Old.act(d,'choose',safe(d));put(R.sum(d.maps[leg][d.choice]))}check();
    Old.act(d,'next');check();
  }
}
console.log('PASS',checked,'old saves opened');

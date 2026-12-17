// Node 20+. Run only against the trusted local Tally source.
const fs=require('fs'),vm=require('vm');
let s=fs.readFileSync(process.argv[2]||"docs/tally-demo/index.html","utf8"); s=s.slice(s.indexOf('window.GMQ_RAN = true;'),s.lastIndexOf('</script>'));
const dummy=new Proxy(function(){return dummy},{get(t,k){if(k==='_props'||k==='_draws')return null;if(k===Symbol.toPrimitive)return ()=>'';if(k===Symbol.iterator)return function*(){};if(k==='length')return 0; if(['querySelectorAll','getElementsByTagName'].includes(k))return ()=>[];if(['getItem','getAttribute'].includes(k))return ()=>null;if(k==='value'||k==='textContent'||k==='innerHTML')return '';return dummy;},construct(){return dummy}});
const ctx={MutationObserver:dummy,CanvasRenderingContext2D:class {},document:dummy,location:{protocol:"file:",pathname:'/next/index.html',href:"file:///next/index.html",search:'',hash:''},navigator:{userAgent:'test'},innerWidth:1180,innerHeight:745,localStorage:dummy,sessionStorage:dummy,Image:dummy,Audio:dummy,performance,URLSearchParams,URL,requestAnimationFrame:()=>{},setInterval:()=>0,setTimeout:()=>0,clearTimeout(){},clearInterval(){},addEventListener(){},removeEventListener(){},console,GMQ_NO_CARDPOP:true,getComputedStyle:dummy,matchMedia:dummy,devicePixelRatio:1};ctx.emit=(x,d)=>fs.writeFileSync(x,JSON.stringify(d));ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(s,ctx,{timeout:10000});
// A full game opens at the title. Initialise only the disposable station fixture.
if(process.env.GMQ_INTEGRATED==='1')
  vm.runInContext("S.mode='tally'; TS().room='docking'; tShow();",ctx,{timeout:10000});
const check=fs.readFileSync(require('path').join(__dirname,'routes.js'),'utf8');
let rec;ctx.emit=(_,r)=>rec=r;
vm.runInContext(check,ctx,{timeout:120000});
const assert=require('node:assert/strict');
for (let key of ['clips','bad','blocked','miss','target'])assert.equal(rec[key].length,0,key+': '+JSON.stringify(rec[key].slice(0,4)));
assert.equal(rec.doors,48);assert.equal(rec.side,24);assert.equal(rec.count,775);
for(let path of [rec.walk,rec.back])assert.ok(path&&path.every(p=>p[1]<665));
assert.equal(rec.walk.at(-1).join(),'1188,612');
assert.equal(rec.back.at(-1).join(),'530,650');
assert.ok(rec.rooms.observatory.fronts.some(f=>f.base>612&&f.poly.length>30));
assert.equal(rec.rooms.listening.doors.find(d=>d[0]==='toControl')[1].join(),'1720,705');
console.log('PASS | 16 rooms | 48 exits | 24 side thresholds | 775 door-to-target routes | behind telescope both ways');

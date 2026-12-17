// Node 20+. Run only against the trusted local Tally source.
const fs=require('fs'),vm=require('vm');
let s=fs.readFileSync(process.argv[2]||"docs/tally-demo/index.html","utf8"); s=s.slice(s.indexOf('window.GMQ_RAN = true;'),s.lastIndexOf('</script>'));
const dummy=new Proxy(function(){return dummy},{get(t,k){if(k==='_wisps'||k==='_signs'||k==='_props'||k==='_draws')return null;if(k===Symbol.toPrimitive)return ()=>'';if(k===Symbol.iterator)return function*(){};if(k==='length')return 0; if(['querySelectorAll','getElementsByTagName'].includes(k))return ()=>[];if(['getItem','getAttribute'].includes(k))return ()=>null;if(k==='value')return ctx.draft||'';if(k==='textContent'||k==='innerHTML')return '';return dummy;},construct(){return dummy}});
const ctx={MutationObserver:dummy,CanvasRenderingContext2D:class {},document:dummy,location:{protocol:"file:",pathname:'/next/index.html',href:"file:///next/index.html",search:'',hash:''},navigator:{userAgent:'test'},innerWidth:1180,innerHeight:745,localStorage:dummy,sessionStorage:dummy,Image:dummy,Audio:dummy,performance,URLSearchParams,URL,requestAnimationFrame:()=>{},setInterval:()=>0,setTimeout:()=>0,clearTimeout(){},clearInterval(){},addEventListener(){},removeEventListener(){},console,GMQ_NO_CARDPOP:true,getComputedStyle:dummy,matchMedia:dummy,devicePixelRatio:1};ctx.emit=(x,d)=>fs.writeFileSync(x,JSON.stringify(d));ctx.window=ctx;vm.createContext(ctx);
// Route logical taps through actual game handler. Skip the room overlay and camera, capture target before walking.
const start=s.indexOf('  function onTap(ev) {'),end=s.indexOf('  function tapSpotId(',start);
if(start<0||end<=start)throw Error('Missing handler');
let input=s.slice(start,end).replace("if (els.close.classList.contains('show'))", "if (false)").replace("var p = toLogical(ev)", "var p = ev").replace('if (k) {','if (k) { return "@"+k;').replaceAll(/tapSpot\((table|dish|sp|part)\);\s*return/g,'return $1.id').replace('walkTo(x, y);','return "floor";').replace('function onTap(ev) {','function onTap(ev) { if(Array.isArray(ev)){busy=false;}');
s=s.slice(0,start)+input+s.slice(end);
s=s.replace('cadetSpec: mateSpec','probe:onTap,cadetSpec: mateSpec');
vm.runInContext(s,ctx,{timeout:10000});
// A full game opens at the title. Initialise only the disposable station fixture.
if(process.env.GMQ_INTEGRATED==='1')
  vm.runInContext("S.mode='tally'; TS().room='docking'; tShow();",ctx,{timeout:10000});
vm.runInContext(fs.readFileSync(__dirname+'/tests.js','utf8'),ctx,{timeout:90000});
const a=JSON.parse(fs.readFileSync('object-data.json','utf8')),e=a.behavior;
const assert=require('node:assert/strict');
assert.deepEqual(a.errors,[]);
assert.equal(a.rooms.length,16);
assert.equal(a.rooms.flatMap(r=>r.spots).length,251);
assert.equal(a.rooms.flatMap(r=>r.vis).length,302);
assert.ok(a.covers.length===7&&a.covers.every(x=>x.gone&&x.taken));
assert.ok(a.loose.length===7&&a.loose.every(x=>x.gone&&x.taken));
assert.equal(a.floor.length,49);
assert.ok(a.floor.every(x=>x.k==='firstaid'?(!x.placed&&x.bag):x.picked&&x.bag&&!x.rem));
assert.ok(a.slippers.length===2&&a.slippers.every(x=>x.given===1)&&a.slippers[1].bag.length===0);
assert.ok(e.safe.length===11&&e.safe.every(x=>x[1]===x[2]));
assert.deepEqual(e.protected,[true,true]);
assert.equal(e.gap,'drumGap');
assert.equal(e.glow[0],'glowhand');
if(process.argv.includes('--reference')){
 assert.equal(e.nok.hit,'chief');assert.equal(e.book.count,2);assert.equal(e.box.touch,false);
 assert.equal(e.look.filter(x=>!x[3].includes(x[2])).length,4);
 assert.ok(e.recover.length===22&&e.recover.every(x=>!x[2]));
 console.log('Original behavior reproduced.');
}else{
 assert.notEqual(e.nok.hit,'chief');assert.equal(e.nok.location,'food');
 assert.equal(e.oldChief,'@chief');assert.equal(e.newChief,'@chief');
 assert.equal(e.book.count,1);assert.equal(e.typedDuplicate,false);
 assert.ok(e.box.touch);assert.deepEqual(e.twice,['battery']);
 assert.ok(e.look.length===16&&e.look.every(x=>x[3].includes(x[2])));
 assert.ok(e.direct.length===4&&e.direct.every(x=>x[1]===x[2]&&x[4]&&x[5]));
 assert.equal(new Set([...e.direct.map(x=>x[3]),...e.look.map(x=>x[2])]).size,17);
 assert.ok(e.recover.length===10&&e.recover.every(x=>x[2]));
 assert.deepEqual(e.multi.bag,['slippers2']);assert.deepEqual(e.multi.left,['slippers']);assert.ok(e.resume.includes('Open the drawer'));
 console.log('Candidate behavior verified.');
}

// Node 20+. Run only against the trusted local Tally source.
const fs=require('fs'),vm=require('vm');
let s=fs.readFileSync(process.argv[2]||"docs/tally-demo/index.html","utf8"); s=s.slice(s.indexOf('window.GMQ_RAN = true;'),s.lastIndexOf('</script>'));
const dummy=new Proxy(function(){return dummy},{get(t,k){if(k==='_wisps'||k==='_signs'||k==='_props'||k==='_draws')return null;if(k===Symbol.toPrimitive)return ()=>'';if(k===Symbol.iterator)return function*(){};if(k==='length')return 0; if(['querySelectorAll','getElementsByTagName'].includes(k))return ()=>[];if(['getItem','getAttribute'].includes(k))return ()=>null;if(k==='value')return ctx.draft||'';if(k==='textContent'||k==='innerHTML')return '';return dummy;},construct(){return dummy}});
const ctx={MutationObserver:dummy,CanvasRenderingContext2D:class {},document:dummy,location:{protocol:"file:",pathname:'/next/index.html',href:"file:///next/index.html",search:'',hash:''},navigator:{userAgent:'test'},innerWidth:1180,innerHeight:745,localStorage:dummy,sessionStorage:dummy,Image:dummy,Audio:dummy,performance,URLSearchParams,URL,requestAnimationFrame:()=>{},setInterval:()=>0,setTimeout:()=>0,clearTimeout(){},clearInterval(){},addEventListener(){},removeEventListener(){},console,GMQ_NO_CARDPOP:true,getComputedStyle:dummy,matchMedia:dummy,devicePixelRatio:1};ctx.emit=(x,d)=>fs.writeFileSync(x,JSON.stringify(d));ctx.window=ctx;vm.createContext(ctx);
ctx.oldPlaces=JSON.parse(fs.readFileSync(__dirname+"/previous.json","utf8"));
ctx.assertScenario=(ok,msg)=>{if(!ok)throw Error(msg)};
vm.runInContext(s,ctx,{timeout:10000});
// A full game opens at the title. Initialise only the disposable station fixture.
if(process.env.GMQ_INTEGRATED==='1')
  vm.runInContext("S.mode='tally'; TS().room='docking'; tShow();",ctx,{timeout:10000});
ctx.baseline=process.argv.includes('--before');
vm.runInContext(fs.readFileSync(__dirname+'/interaction.js','utf8'),ctx,{timeout:90000});

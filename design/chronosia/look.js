/* Every screen of Chronosia, as the children have it now. About a minute:
     node design/chronosia/look.js FOLDER [pad | upright | phone] [evening] [lantern]
   evening: the clocks and the seventh quake are done, so the day has turned. lantern: the child has the lantern for the black cave.
   It opens the children's newest page with a made-up finished game, in a browser of its own. Nobody's game is touched, and the class server is shut out.
   It saves a picture of each screen, and all.png with all of them on one page. Build on it to play Chronosia yourself. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const OUT=process.argv[2]||'.',SIZE={phone:{width:390,height:745},upright:{width:820,height:1180}}[process.argv[3]]||{width:1180,height:745},HAS=w=>process.argv.slice(3).includes(w);
const LINK='https://christopherfi-dev.github.io/galaxy_math_quest/kis-play/',KEY='gmq-rehearsal-kis-fg-01-station-sketch-v6';
const START=JSON.parse(fs.readFileSync(path.join(__dirname,'../../checks/kis01/archive/2026-12-29-star-projector/private/starts.json')))['8'];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch(),c=await b.newContext({viewport:SIZE,hasTouch:true}),p=await c.newPage(),errors=[];p.setDefaultTimeout(15000);
  p.on('pageerror',e=>errors.push(String(e).slice(0,200)));await c.route(/constraintlayer/,r=>r.abort());
  await p.goto(LINK+'index.html',{waitUntil:'domcontentloaded'});
  await p.evaluate(([save,KEY])=>{window.name='kis-player-6';const g=JSON.parse(save[KEY]);g.t=Date.now();Object.assign(g,{mode:'space',at:'metrica',kisHome:g.tally,tally:g.kisAway||null,ended:true,launched:true});
    for(const k in save)localStorage.setItem('kis-playtest:6:'+k,k===KEY?JSON.stringify(g):save[k])},[START,KEY]);
  await p.goto(LINK+'kis/flight.html');await sleep(3000);
  {const later=p.locator('button:visible').filter({hasText:/^Not now/}).first();if(await later.count())await later.tap();await sleep(500)}   // the class log-in
  await p.evaluate(([evening,lantern])=>{landChrono();const c=C();c.seen=new Array(CW*CH).fill('1').join('');if(evening)c.done.clocks=c.done.quakes=1;if(lantern)give('lantern');save()},[HAS('evening'),HAS('lantern')]);await sleep(2500);
  const read=()=>p.evaluate(()=>{try{while(READ.open)readOk(true)}catch(e){}});await read();
  const rooms=await p.evaluate(()=>Object.keys(CPAINT.api.ROOMS).filter(k=>CPAINT.api.ROOMS[k].world==='chrono').map(k=>[k,CPAINT.api.ROOMS[k].name])),shots=[];
  for(const [r,name] of rooms){
    const ok=await p.evaluate(r=>{try{closeToy();const R=CPAINT.api.ROOMS[r],c=C();if(CPPLACE[r])c.at=CPPLACE[r];else if(CPSQ[r]){c.at='map';[c.x,c.y]=CPSQ[r]}CPS().room=r;CPAINT.api.place(r,R.start.x,R.start.y);save();return true}catch(e){return String(e)}},r);
    if(ok!==true){console.log('not opened:',r,ok);continue}
    await sleep(700);await read();await sleep(250);const f=path.join(OUT,r+'.png');await p.screenshot({path:f});shots.push([r,name,f]);
    console.log(r,'·',name,'·',await p.evaluate(r=>CPAINT.api.ROOMS[r].spots.map(s=>(s.exit?'→':'')+s.id).join(' '),r));
  }
  const s=await b.newPage({viewport:{width:1600,height:900}}),w=SIZE.width>SIZE.height?390:SIZE.width<500?190:255;
  await s.setContent('<body style="margin:8px;background:#111;color:#fff;font:14px sans-serif;display:flex;flex-wrap:wrap;gap:8px">'+shots.map(([r,n,f])=>`<figure style="margin:0;width:${w}px"><img style="width:100%" src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${n} (${r})</figcaption></figure>`).join(''));
  await s.screenshot({path:path.join(OUT,'all.png'),fullPage:true});
  console.log(shots.length,'screens. Errors:',errors.join(' | ')||'none');await b.close();
})().catch(e=>{console.log('stopped:',e.message||e);process.exit(1)});

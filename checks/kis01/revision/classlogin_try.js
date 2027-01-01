/* Does a child's whole game reach the class, and come back the same? Do two children see each other at the station? About a minute:
     node checks/kis01/revision/classlogin_try.js
     node checks/kis01/revision/classlogin_try.js trips      the same with the trips switched on, and a child who goes inside the ship in space
   It starts its own copy of the class server with a made-up class, and builds the game to talk to that copy.
   Nothing here can reach the real server. Needs PHP, Python and Playwright. */
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),http=require('http'),assert=require('assert'),{spawn,execFileSync}=require('child_process');
const TRIPS=process.argv.includes('trips'),ROOT=path.resolve(__dirname,'../../..'),T=fs.mkdtempSync(path.join(os.tmpdir(),'kis-class-')),WEB='http://127.0.0.1:3562',API='http://127.0.0.1:3561/api/gmq-world-api.php';
const KEY='gmq-rehearsal-kis-fg-01-station-sketch-v6',STORY='kis-fg-story-01',sleep=ms=>new Promise(r=>setTimeout(r,ms));
const finished=JSON.parse(fs.readFileSync(path.join(__dirname,'../archive/2026-12-29-star-projector/private/starts.json')))['8'];
const ask=async(body,token)=>(await fetch(API,{method:'POST',headers:{'Content-Type':'application/json',...(token?{'X-GMQ-Session':token}:{})},body:JSON.stringify(body)})).json();
const until=async(f,ms=12000)=>{for(const end=Date.now()+ms;Date.now()<end;await sleep(150)){const v=await f().catch(()=>0);if(v)return v}throw Error('waited too long for '+f)};
const same=(a,b)=>{const skip=new Set(['t','net','u']);return JSON.stringify(a,(k,v)=>skip.has(k)?undefined:v)===JSON.stringify(b,(k,v)=>skip.has(k)?undefined:v)};
const apart=(a,b,at='')=>['t','net','u'].includes(at.split('.').pop())||(a??null)===(b??null)?[]:a&&b&&typeof a==='object'&&typeof b==='object'?[...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k=>apart(a[k],b[k],at+'.'+k)):[at+': '+JSON.stringify([a,b]).slice(0,120)];
let php,web,browser;
(async()=>{
  fs.cpSync(path.join(ROOT,'engines/gmq-world/server/api'),T+'/server/api',{recursive:true});
  fs.copyFileSync(path.join(ROOT,'docs/battle/cards.json'),T+'/server/api/cards.json');
  fs.writeFileSync(T+'/server/api/config.php',`<?php return ['data_dir'=>'${T}/data','setup_code'=>'madeupword','session_hours'=>10,'allow_origin'=>'${WEB}','ai'=>['provider'=>'','key'=>'']];`);
  php=spawn('php',['-S','127.0.0.1:3561','-t',T+'/server'],{stdio:'ignore',env:{...process.env,PHP_CLI_SERVER_WORKERS:'4'}});
  execFileSync('python3',['-B',path.join(__dirname,'build.py'),'--out',T+'/web/kis',...(TRIPS?['--next','trips']:[])],{env:{...process.env,KIS_CLASS_API:API}});
  web=http.createServer((q,r)=>{const f=path.join(T,'web',path.normalize(new URL(q.url,WEB).pathname));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':/html$/.test(f)?'text/html; charset=utf-8':'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(3562,'127.0.0.1');
  await until(()=>ask({action:'load'}));
  await ask({action:'t_setup',setup_code:'madeupword',password:'madeup-teacher'});
  const desk=(await ask({action:'t_login',password:'madeup-teacher'})).session,code=(await ask({action:'t_new_class',name:'Made up'},desk)).code;
  const saved=name=>JSON.parse(fs.readFileSync(`${T}/data/students/${code}/${name}.json`)).state;
  browser=await chromium.launch();
  const ipad=async(seed,calm)=>{
    const c=await browser.newContext({viewport:{width:1180,height:745},hasTouch:true,reducedMotion:calm?'reduce':'no-preference'}),p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(String(e)));
    await c.route('**/*',r=>/^(http:\/\/127\.0\.0\.1:356[12]\/|data:|blob:)/.test(r.request().url())?r.continue():r.abort());
    if(seed){await p.goto(WEB+'/nothing');await p.evaluate(([v,K,seed])=>{for(const k in v)localStorage.setItem(k,v[k]);localStorage.setItem(K,JSON.stringify({...JSON.parse(v[K]),packSeed:seed}))},[finished,KEY,seed])}
    await p.goto(WEB+'/kis/Station.html');await p.waitForSelector('#kisClass[open]');return p};
  const words=p=>p.evaluate(()=>{const d=document.querySelector('#kisClass[open]');return d?d.innerText.replace(/\s+/g,' '):''}),tap=(p,re)=>p.locator('#kisClass button:visible').filter({hasText:re}).first().tap();
  const join=async(p,name)=>{await p.fill('#kcCode',code);await p.fill('#kcName',name);for(const n of '4821')await p.locator('#kisClass .keys button',{hasText:n}).tap();await tap(p,/^Join$/)};
  const game=p=>p.evaluate(([K,S])=>({g:JSON.parse(localStorage.getItem(K)),s:JSON.parse(localStorage.getItem(S))}),[KEY,STORY]),on=p=>p.evaluate(()=>NET.on);

  const one=await ipad(111),was=await game(one);
  await join(one,'Testa');await until(async()=>/You.re in, Testa/.test(await words(one)));await tap(one,/^Play/);
  assert.equal(saved('testa').cards.length,19);console.log('1. A finished game went to the class: 19 cards, five parts.');

  const two=await ipad();await join(two,'Testa');await until(()=>on(two),20000);const there=await game(two);
  assert(same(was.g,there.g)&&same(was.s,there.s));console.log('2. A second iPad has the same game: cards, ship, parts, Bag, people.');

  await one.evaluate(()=>{S.tok=(S.tok||0)+1;save()});await until(async()=>/open on another iPad/.test(await words(one)));await tap(one,/^Play here/);await until(()=>on(one),20000);
  console.log('3. The first iPad says the game is open elsewhere, and can take it back.');

  const card={id:'D04',r:'common',n:'Double-Seven Wall',why:'made up',st:1,task:'madeup'};
  await one.route(/:3561/,r=>r.abort());await one.evaluate(c=>{S.cards.push(c);save()},card);await sleep(4000);
  assert.equal((await game(one)).g.cards.length,20);assert.equal(saved('testa').cards.length,19);
  await one.unroute(/:3561/);await one.evaluate(()=>dispatchEvent(new Event('online')));await until(async()=>saved('testa').cards.length===20);
  console.log('4. A card won with no Wi-Fi stays, and reaches the class when the Wi-Fi is back.');

  const odd=await one.evaluate(()=>{const kis={room:'ks_dock',x:1},far={room:'docking',x:2},base={cards:[],t:5},st={pocket:['a']};
    const all=[{...base,mode:'tally',tally:kis},{...base,mode:'tally',tally:kis,kisAway:far},{...base,mode:'space',tally:null,kisHome:kis},{...base,mode:'tally',tally:far,kisHome:kis},{...base,mode:'planet',tally:far,kisHome:kis}];
    const sort=o=>JSON.stringify(Object.entries(o).filter(([,v])=>v!==undefined&&v!==null).sort());
    return all.filter(g=>{const u=kisClass.unpack(JSON.parse(JSON.stringify({...kisClass.pack(g,st),net:{}})));return sort(u.g)!==sort(g)||JSON.stringify(u.story)!==JSON.stringify(st)}).map(g=>g.mode)});
  assert.deepEqual(odd,[]);console.log('5. At the station, in space, on Tally and on a planet, the game comes back as it went.');

  const older=await ask({action:'join',class:code,name:'Older',pin:'4821'});await ask({action:'save',rev:0,state:{mode:'station',room:'dock',packSeed:222,done:{fuel:1},parts:[],cards:[{...card,u:'abcdefgh'}]}},older.session);const before=JSON.stringify(saved('older'));
  const three=await ipad(333);await join(three,'Older');await until(async()=>/already has a class game/.test(await words(three)));await tap(three,/^Back/);await sleep(500);
  assert.equal(JSON.stringify(saved('older')),before);assert.equal((await game(three)).g.cards.length,19);console.log('6. A game from the older class page is left alone, and so is the one on this iPad.');

  await ask({action:'t_set',class:code,near:'on',show:'cadet'},desk);
  const four=await ipad(444,true),near=p=>p.evaluate(()=>rehearsal.engine.matesAt().map(m=>kisSeen.who(m.id)||m.id));
  await four.evaluate(()=>{S.ship='';save()});await join(four,'Tomo');await until(async()=>/You.re in, Tomo/.test(await words(four)));await tap(four,/^Play/);await one.evaluate(()=>save());
  await until(async()=>(await near(one)).includes('Cadet Tomo is here too, on their own job.'),20000);await until(async()=>(await near(four)).some(m=>/^Cadet Testa is here too/.test(m)),20000);
  for(const p of [one,four])assert((await near(p)).includes('worker'));console.log('7. Two children see each other in the Dock, and Sam is still there, also with “reduce motion”.');
  if(TRIPS){
    // Testa waits in Galaxy Metrica. Tomo flies there too and goes inside the ship.
    const ready=(p,f)=>until(()=>p.evaluate(f),20000),space=`typeof S!=='undefined'&&S?.mode==='space'&&NET.on`,inside=`typeof S!=='undefined'&&!!S?.kisAboard&&NET.on`;
    for(const p of [one,four]){await p.evaluate(K=>{const g=JSON.parse(localStorage.getItem(K));Object.assign(g,{mode:'space',at:'metrica',kisHome:g.tally,tally:g.kisAway||null,launched:true,ended:true,t:Date.now()});delete g.kisAway;kisTab.store(K,JSON.stringify(g));sessionStorage.setItem(K,JSON.stringify(g));location.href='flight.html'},KEY).catch(()=>{});await ready(p,space)}
    const ship=()=>one.evaluate(()=>NEAR.mates.filter(m=>m.where==='galaxy'&&m.g===S.at).map(m=>m.cadet+(m.busy?' busy':' free')).join());
    await until(async()=>await ship()==='Cadet Tomo free',20000);await four.evaluate(()=>ktAboard()).catch(()=>{});await ready(four,inside);await until(async()=>await ship()==='Cadet Tomo busy',20000);
    console.log('8. A child inside the ship is still out in the galaxy for a classmate there, not at the station.');
    await until(async()=>saved('tomo').kisAboard);const c=saved('tomo');assert.deepEqual([c.mode,c.at,c.kis.room],['space','metrica','ks_cabin']);
    const was=await game(four),five=await ipad();await join(five,'Tomo');await ready(five,inside);assert.deepEqual(apart(was,await game(five)),[]);assert.deepEqual(five.errors,[]);console.log('9. A second iPad opens with the child inside the same ship, in the same galaxy.');
  }
  assert.deepEqual([...one.errors,...two.errors,...three.errors,...four.errors],[]);
})().then(()=>console.log('All hold.'),e=>{console.log('STOPPED:',e.message||e);process.exitCode=1}).finally(async()=>{await browser?.close();web?.close();php?.kill();fs.rmSync(T,{recursive:true,force:true})});

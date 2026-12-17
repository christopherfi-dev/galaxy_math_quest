// node classes.cjs [candidate.html] · test browser only · no server or external requests.
// The API below is a synthetic revision/identity fixture. PHP and real iPads need separate tests.
const {chromium} = require('playwright');
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const source = fs.readFileSync(process.argv[2] || 'docs/next/index.html','utf8');
const preview = 'https://class.invalid/next/index.html', game = 'https://class.invalid/play.html';
// Optional GMQ_PHP_BRIDGE=checks/tally07/php-test/test.mjs GMQ_API=.../api
// drives the same login, real PHP save, offline logout and account recovery.
const php = process.env.GMQ_PHP_BRIDGE && require('node:child_process').spawn(process.execPath,
  [process.env.GMQ_PHP_BRIDGE, process.env.GMQ_API || path.join(__dirname,'api'), '--bridge'],{stdio:['pipe','pipe','inherit']});
const replies = [];
if (php) require('node:readline').createInterface({input:php.stdout}).on('line',line=>replies.shift()(JSON.parse(line)));
const users = new Map(), tokens = new Map(), errors = [], saves = [];
const who = (code,name) => code + '/' + name;
function user(code, name) {
  const id = who(code,name);
  if (!users.has(id)) users.set(id, {id, name, code, state:null, rev:0, owner:'user' + users.size});
  return users.get(id);
}
let offline = false, lost = false, delayed = false, n = 0;
async function route(r) {
  const req = r.request(), url = req.url();
  if (url === preview || url === game) return r.fulfill({contentType:'text/html',body:source});
  if (!url.endsWith('gmq-world-api.php') || req.method() !== 'POST' || offline) return r.abort();
  const q = req.postDataJSON(), token = req.headers()['x-gmq-session'];
  const send = (j,status=200) => r.fulfill({json:j,status,headers:{'Access-Control-Allow-Origin':'*'}});
  if (php) {
    let u = tokens.get(token);
    if (q.action==='join') { u=user(q.class,q.name); q.class=q.class==='north'?'blue':'red'; }
    const result = await new Promise(resolve=>{
      replies.push(resolve);
      php.stdin.write(JSON.stringify({token:token||'',body:q})+'\n');
    });
    if (result.ok && q.action==='join') tokens.set(result.session,u);
    if (result.ok && q.action==='save') u.state=q.state;
    return send(result,result.ok?200:409);
  }
  let u = tokens.get(token);
  const data = () => ({ok:true, state:u.state, rev:u.rev, name:u.name, save_owner:u.owner, first:u.rev===0,
    class:u.code, newest:true, share:{near:'off',live:'off',show:'ship'}, tally_names:false});
  if (q.action==='join') {
    if (q.pin!=='1234') return send({ok:false,error:'Try again.'},403);
    u=user(q.class,q.name);
    u.session='test-'+(++n);
    tokens.set(u.session,u);
    return send({...data(),session:u.session});
  }
  if (!u) return send({ok:false,error:'Log in'},401);
  if (q.action==='load') return send(data());
  if (q.action==='logout') { tokens.delete(token); return send({ok:true}); }
  if (q.action==='save') {
    if (u.session!==token) return send({ok:false,moved:true},409);
    if (q.rev!==u.rev) return send({ok:false,newer:true,rev:u.rev,state:u.state},409);
    u.rev++; u.state=q.state; saves.push({id:u.id,rev:u.rev,state:u.state});
    if (lost) {lost=false;return r.abort();}
    if (delayed) {delayed=false;await new Promise(resolve=>setTimeout(resolve,450));}
    return send({ok:true,rev:u.rev});
  }
  if (q.action==='room') return send({ok:true,here:[],live:false});
  return send({ok:true});
}
(async()=>{
  const system = process.env.CHROMIUM || (fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
  const browser = await chromium.launch({executablePath:system,headless:true,args:['--disable-background-networking']});
  try {
    console.log('Chromium',browser.version());
    const context = await browser.newContext({viewport:{width:1180,height:745},hasTouch:true,serviceWorkers:'block'});
    context.setDefaultTimeout(12000);
    await context.route('**/*',route);
    context.on('weberror',e=>{errors.push(e.error().stack);console.error(e.error().stack);});
    const p=await context.newPage();
    async function login(code,name,importOld=false) {
      await p.waitForSelector('#lc');
      assert.equal(await p.inputValue('#lp'),'');
      assert.equal(await p.getAttribute('#lp','type'),'password');
      await p.fill('#lc',code); await p.fill('#ln',name); await p.fill('#lp','1234');
      await p.click('#try');
      if (importOld) await p.click('#bringold');
      await p.waitForFunction(()=>NET.on && !NETGATE.on);
      assert.equal(await p.evaluate(()=>NET.name), name);
    }
    const mark = s=>p.evaluate(async s=>{
      if(S.mode==='intro')skipIntro();
      S.secrets.push(s);S.log.push({what:'Find '+s});save();
      await netPush(true);
    },s);
    const has = s=>p.evaluate(s=>S.secrets.includes(s),s);
    const out = async () => {
      await p.evaluate(()=>$('netout').click());
      await p.waitForSelector('#lc');
      assert.equal(await p.inputValue('#ln'),'');
      assert.equal(await p.inputValue('#lc'),'');
    };
    const a=user('north','Nova'),b=user('south','Nova'),c=user('north','Orbit');
    await p.goto(game);await login('NORTH','Nova');
    await mark('wrench');
    assert(a.state.secrets.includes('wrench'));
    assert.equal(await p.evaluate(()=>localStorage.getItem('gmq-net-session')),null);
    assert.equal(await p.evaluate(()=>localStorage.getItem('gmq-station-sketch-v6')),null);
    await p.evaluate(()=>localStorage.setItem(battleSlot('gmq_battle_pdeck_v1'), JSON.stringify({bid:'practice-deck',S:{round:3,over:false}})));
    offline=true;await mark('chalk');
    const pending=await p.evaluate(()=>NET.owner);
    assert(await p.evaluate(k=>!!localStorage.getItem(k),pending));
    await p.evaluate(()=>$('netout').click());
    await p.waitForSelector('#classExit button');
    assert.equal(await p.evaluate(()=>NET.token),'');
    await p.goto(preview);
    assert.equal(await has('wrench'),false);assert.equal(await has('chalk'),false);
    await p.evaluate(()=>{skipIntro();S.secrets.push('preview');save()});
    await p.goto(game);await p.waitForSelector('#lc');assert.equal(await has('chalk'),false);
    offline=false;
    await login('SOUTH','Nova');assert.equal(await has('wrench'),false);
    assert.equal(await p.evaluate(()=>batHalf('practice')),null);
    await mark('spoon');await out();
    await login('NORTH','Orbit');assert.equal(await has('chalk'),false);
    await mark('twig');await out();
    await login('NORTH','Nova');
    await p.waitForFunction(()=>!NET.pending);
    assert(await has('chalk'));assert.equal(await has('spoon'),false);assert.equal(await has('preview'),false);
    assert.equal(await p.evaluate(()=>batHalf('practice').round),3);
    assert.deepEqual(a.state.secrets,['wrench','chalk']);assert.deepEqual(b.state.secrets,['spoon']);assert.deepEqual(c.state.secrets,['twig']);
    assert.equal(a.state.log.filter(l=>l.what==='Find chalk').length,1);
    console.log('PASS offline logout → preview → same name in another class → peer → owner, pending replay, battle isolation');
    if (php) {assert.equal(errors.length,0);console.log('PASS signed-in recovery with PHP-WASM bridge');return;}
    lost=true;await mark('brass');
    await p.reload();await login('north','Nova');
    assert(await has('brass'));assert.equal(a.state.log.filter(l=>l.what==='Find brass').length,1);
    lost=true;await mark('nickel');
    await mark('copper');
    assert(a.state.secrets.includes('nickel')&&a.state.secrets.includes('copper'));
    console.log('PASS lost save acknowledgement and return, later edits after a lost reply');
    delayed=true;
    await p.evaluate(()=>{S.secrets.push('key');save();netPush(true)});
    await p.waitForTimeout(125);
    await mark('pencil');
    assert(a.state.secrets.includes('key')&&a.state.secrets.includes('pencil'));
    console.log('PASS edit during delayed save');
    offline=true;await mark('quill');await p.reload();
    a.rev++;a.state={...a.state,_gmqWrite:'newer',secrets:['restored']};
    offline=false;await login('north','Nova');
    assert(await has('restored'));assert.equal(await has('quill'),false);
    assert(await p.evaluate(()=>Object.keys(localStorage).some(k=>k.startsWith(NET.owner+':conflict:')&&JSON.parse(localStorage.getItem(k)).state.secrets.includes('quill'))));
    console.log('PASS stale work retained separately, no overwrite of teacher restore');
    await out();
    offline=true;await p.click('#nwplay');
    await p.evaluate(()=>{skipIntro();S.secrets.push('guest');save()});
    await p.reload();await p.click('#nwplay');assert(await has('guest'));assert.equal(await has('quill'),false);
    await p.goto(preview);assert(await has('preview'));assert.equal(await has('guest'),false);
    console.log('PASS local-only offline practice across reload, independent preview');
    offline=false;await p.goto(game);await login('north','Guest',true);
    assert(await has('guest'));assert.equal(await has('preview'),false);
    await out();
    const old=await p.evaluate(()=>{const g=fresh();g.mode='station';g.secrets=['legacy'];g.storyTold=true;g.cadet=1;g.t=22;return g});
    await p.evaluate(g=>localStorage.setItem('gmq-station-sketch-v6',JSON.stringify(g)),old);
    await login('north','Legacy',true);assert(await has('legacy'));await out();
    await login('north','Next');assert.equal(await has('legacy'),false);
    console.log('PASS explicit import of unsigned offline and legacy saves, no automatic reuse');
    const other=await context.newPage();
    await other.goto(game); await other.fill('#lc','NORTH'); await other.fill('#ln','Nova');
    await other.fill('#lp','1234'); await other.click('#try');
    await other.waitForFunction(()=>NET.on);
    await p.waitForSelector('#classExit');
    assert.equal(await p.evaluate(()=>NET.token),'');
    await other.close();
    console.log('PASS opening a second signed-in tab covers the old one');
    old.packSeed=438;old.t=50;
    const upgrade=user('third','Upgrade');
    upgrade.state={...old,t:35,secrets:['before']};upgrade.rev=3;
    await p.evaluate(g=>{
      localStorage.setItem('gmq-net-session','legacy-token');
      localStorage.setItem('gmq-net-who',JSON.stringify({n:'Upgrade',c:'THIRD'}));
      localStorage.setItem('gmq-net-rev',JSON.stringify({name:'Upgrade',rev:3}));
      localStorage.setItem('gmq-station-sketch-v6',JSON.stringify(g));
    },old);
    await p.goto(game);await login('north','Upgrade');
    assert.equal(await has('legacy'),false);await out();
    await login('third','Upgrade',true);assert(await has('legacy'));await out();
    console.log('PASS older linked save only offered for matching class, name, revision and pack');
    assert.equal(errors.length,0);
    console.log('PASS',saves.length,'synthetic save responses');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{if(php)php.kill()});

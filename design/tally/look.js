/* KIS and Tally Station side by side: the room, the Bag, a thing from the Bag, and the menu. About half a minute:
     node design/tally/look.js FOLDER [phone | upright]
   It opens the children's newest page with a made-up finished game, in a browser of its own. Nobody's game is touched, and the class server is shut out. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const OUT=process.argv[2]||'.',SIZE={phone:{width:390,height:745},upright:{width:820,height:1180}}[process.argv[3]]||{width:1180,height:745};
const LINK='https://christopherfi-dev.github.io/galaxy_math_quest/kis-play/',KEY='gmq-rehearsal-kis-fg-01-station-sketch-v6';
const START=JSON.parse(fs.readFileSync(path.join(__dirname,'../../checks/kis01/archive/2026-12-29-star-projector/private/starts.json')))['8'];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function open(browser,tally){
  const c=await browser.newContext({viewport:SIZE,hasTouch:true}),p=await c.newPage(),name=tally?'tally':'kis';p.setDefaultTimeout(12000);
  p.on('pageerror',e=>console.log(name,'error:',String(e).slice(0,200)));
  await c.route(/constraintlayer/,r=>r.abort());
  await p.goto(LINK+'index.html',{waitUntil:'domcontentloaded'});
  await p.evaluate(([save,KEY,tally])=>{
    window.name='kis-player-6';const g=JSON.parse(save[KEY]);g.t=Date.now();
    if(tally)Object.assign(g,{mode:'space',at:'databa',kisHome:g.tally,tally:g.kisAway||null,ended:true,launched:true});
    for(const k in save)localStorage.setItem('kis-playtest:6:'+k,k===KEY?JSON.stringify(g):save[k]);
  },[START,KEY,tally]);
  await p.goto(LINK+(tally?'kis/flight.html':'kis/Station.html'));await sleep(3000);
  const press=async re=>{const b=p.locator('button:visible').filter({hasText:re}).first();if(!await b.count())return false;await b.tap().catch(()=>{});await sleep(900);return true};
  await press(/^Not now/);
  if(tally){await p.evaluate(()=>landTally());await sleep(3000)}
  for(let i=0;i<8&&await press(/^(Go on|OK|Read|Look around)/);i++);
  if(tally)await p.evaluate(()=>{tGive('ruler');tGive('pens')});
  const show=async what=>{await p.screenshot({path:path.join(OUT,`${name}-${what}.png`)});console.log(name,what+':',await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.replace(/\s+/g,' ').trim()).filter(Boolean).join(' · ')))};
  await show('1-room');
  await press(/^Bag$/i);await show('2-bag');
  await press(tally?/ruler/i:/Magnet|Steel key/i);await show('3-thing');
  await p.keyboard.press('Escape');for(let i=0;i<3&&await press(/^(Close|Back|Leave|Done|×|Put it back)/i);i++);
  await press(/^☰$/);await show('4-menu');
  await c.close();
}
(async()=>{fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch();await Promise.all([open(b,false),open(b,true)]);await b.close()})().catch(e=>{console.log('stopped:',e.message||e);process.exit(1)});

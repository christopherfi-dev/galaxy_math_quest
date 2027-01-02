// Writes the saved games in starts.json, made by the game itself. Run from here: node starts.js BUILD [NUMBER ...]
// Any it isn't asked for stay as they are. Number 4 came from a game that was played to the end.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const html=name=>fs.readFileSync(path.join(process.argv[2],name));
const KEY='gmq-rehearsal-kis-fg-01-station-sketch-v6',STORY='kis-fg-story-01';
// Tess has raced the child to the Dock, and the way behind the wall is still shut.
const ship={tess:{met:true,heard:true,inside:true,at:'dock',raced:true,due:false},myShip:{}};
// One Bag everywhere: things from KIS Station, Tally Station and Voltara travel together.
// In 11 Leo still waits for his lunch. In the others he has had it, and his string is tied to the magnet.
const BEFORE=['cap','button','spoon','pencil','magnet','ball','mustard'],AFTER=['cap','button','spoon','pencil','string','magnet','ball','keepsake'],TALLY=['battery','jokes','peas','firstaid','cocoa','mapA','mapB'];
// 15 and 16 are for painted Voltara: about to land there for the first time, and by the plan table with every number found.
// These begin away from KIS, in the finished ship of 8. The ship's own Bag holds nearly everything there is to carry, and two treasures stand on its shelf.
const away={
 12:{own:AFTER,inv:['burst','stone'],go:things=>{
  landTally();const t=TS();TJ().askedJ2=true;
  Object.assign(t,{told:1,metNok:1,room:'observatory',x:1000,y:800,seen:['docking','living','fuel','greenhouse','observatory'],pocket:things});for(const k of things)t.taken[k]=true}},
 13:{own:AFTER,inv:['burst','stone'],go:things=>{
  landTally();Object.assign(TS(),{told:1,pocket:things});for(const k of things)TS().taken[k]=true;
  S.mode='planet';S.at='numerix';S.hint=true;Object.assign(V(),{sc:'meadow',need:{}});PL.x=.3}},
 14:{own:[...AFTER,'key','card','oil','fuse','chart','copy','wrench','wings'],inv:['burst','stone','ckey','lantern'],ship:{open:true,light:'warm',visits:2,styled:true,shelf:['keepsake','cap']},
  tally:['battery','keycard','stick','firstaid','cocoa','badge','mapA','mapB','seeds','scissors','presents','recorder','glasses','cup','peas','diary','note','can','clipboard','suit','vitamins','tray','slippers','mug2','plant','tin2','boot','glove','bolt','sock','headphones','tape','goggles','gardenGlove','puzzles','hat','yoyo','rag','duck','spoon','rocket','jokes','handbook','ruler','pens'],
  go:things=>{landTally();Object.assign(TS(),{told:1,pocket:things});for(const k of things)TS().taken[k]=true;S.mode='space';S.at='databa'}},
 15:{own:AFTER,inv:[],go:()=>{S.mode='space';S.at='numerix'}},
 16:{own:AFTER,inv:['ckey'],go:()=>{S.mode='planet';S.at='numerix';Object.assign(V(),{sc:'hall',fed:true,crossed:true,met:true,count:true,need:{R:true,C:true,I:true},short:true});PL.x=.42}}
};
const places={
 1:{story:{moved:true,light:true,turned:true,valve:true,fuse:true,loaded:true,wingOpen:true},taken:['wrench','fuse'],placed:[{thing:'fuse',room:'power',at:'fusebox',how:'in'}],seen:['nav','shield','engine','weapons','power'],room:'power',x:1200,y:720},
 2:{story:{moved:true,light:true,turned:true,valve:true,fuse:true,loaded:true,wingOpen:true,ventOpen:true},taken:['wrench','fuse','platechip','ventchip'],placed:[{thing:'fuse',room:'power',at:'fusebox',how:'in'}],seen:['nav','shield','engine','weapons','power','tunnel','store'],room:'store',x:1000,y:640},
 // Tess and the ship. 8 starts from the finished game in 4, so every part is on the ship.
 6:{story:{moved:true,light:true,tied:true,raised:true,up:true},taken:['string','magnet','key'],pocket:['string','magnet','key'],seen:['nav','launch'],room:'launch',x:1200,y:820},
 7:{story:{moved:true,light:true,tied:true,raised:true,up:true,unlocked:true,...ship},taken:['string','magnet','key','ball','wings'],pocket:['string','magnet','key','ball','wings'],seen:['nav','launch','club'],room:'dock',x:1000,y:800},
 8:{from:4,story:{...ship},taken:['ball','wings'],pocket:['ball','wings'],seen:['dock'],room:'dock',x:1000,y:800,
  game:{pv:{Weapons:{i:2,how:'draw',n:3}},kisWeapons:{choice:{i:2,how:'draw'}}}},
 // Giving from a talk. Leo hasn't said yet what he would like. Pip has asked for his card, and the cupboard is still locked.
 9:{story:{moved:true,light:true},taken:['cap','button','spoon','pencil','ball','mustard'],pocket:['cap','button','spoon','pencil','ball','mustard'],seen:['nav','mess','survey'],room:'survey',x:1000,y:840},
 10:{story:{moved:true,light:true,open:true,metPip:true,pipAsked:true,pipHelping:true},taken:['cap','spoon','pencil','magnet','pippass'],pocket:['cap','spoon','pencil','magnet','pippass'],seen:['nav','shield','engine'],room:'engine',x:1000,y:840},
 11:{story:{moved:true,light:true},taken:BEFORE,pocket:BEFORE,seen:['nav','mess','survey'],room:'survey',x:1000,y:840,tallyOf:12,inv:['burst','stone']}
};
(async()=>{
 const file=path.join(__dirname,'starts.json'),out=JSON.parse(fs.readFileSync(file)),want=process.argv.slice(3);
 const b=await chromium.launch(),asked=n=>!want.length||want.includes(n);
 const open=async()=>{
  const c=await b.newContext({viewport:{width:1180,height:745},hasTouch:true}),p=await c.newPage();
  await p.route('**/*',r=>{const name=new URL(r.request().url()).pathname.slice(1);return ['Station.html','flight.html'].includes(name)?r.fulfill({body:html(name),contentType:'text/html; charset=utf-8'}):r.fulfill({status:404,body:''})});
  return p;
 };
 const kept=p=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])));
 await Promise.all(Object.entries(away).filter(([n])=>asked(n)).map(async([n,at])=>{
  const p=await open(),game=JSON.parse(out[8][KEY]),story=JSON.parse(out[8][STORY]);
  // The words that were open when 8 was saved are put away, and KIS keeps its own room while the child is out.
  delete game.card;for(const c of game.cards)delete c.unseen;
  Object.assign(game,{mode:'space',at:'databa',kisHome:game.tally,tally:null,ended:true,launched:true,inv:at.inv,t:Date.now()});
  for(const k of at.own)story.taken[k]=true;story.pocket=Object.keys(story.taken).filter(k=>at.own.includes(k));if(at.ship)story.myShip=at.ship;
  await p.goto('http://kis.test/none');
  await p.evaluate(rows=>{for(const [k,v] of rows)localStorage.setItem(k,v)},[[KEY,JSON.stringify(game)],[STORY,JSON.stringify(story)]]);
  await p.goto('http://kis.test/flight.html');await p.waitForTimeout(2000);
  await p.evaluate(([go,things])=>{(0,eval)('('+go+')')(things);delete S.card;save()},[String(at.go),at.tally||TALLY]);
  out[n]=await kept(p);
 }));
 await Promise.all(Object.entries(places).filter(([n])=>asked(n)).map(async([n,at])=>{
  const p=await open();
  if(at.tallyOf)at.tally=JSON.parse(out[at.tallyOf][KEY]).tally;
  if(at.from)await p.addInitScript(o=>{if(!sessionStorage.begun){sessionStorage.begun='1';for(const [k,v] of Object.entries(o))localStorage.setItem(k,v)}},out[at.from]);
  await p.goto('http://kis.test/Station.html');await p.waitForTimeout(1500);
  await p.evaluate(at=>{
   const s=rehearsal.story,k='kis-fg-story-01';Object.assign(s,at.story);for(const t of at.taken)s.taken[t]=true;
   for(const t of at.pocket||[])if(!s.pocket.includes(t))s.pocket.push(t);
   s.placed.push(...at.placed||[]);if(at.game){Object.assign(S.pv,at.game.pv);S.kisWeapons=at.game.kisWeapons}for(const r of at.seen)if(!s.seen.includes(r))s.seen.push(r);
   s.room=at.room;Object.assign(S.tally,{room:'ks_'+at.room,x:at.x,y:at.y,face:'front'});save();
   if(at.tally){S.kisAway={...at.tally,room:'docking',x:1000,y:760};S.inv=at.inv;save()}
   localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)),...JSON.parse(JSON.stringify(s))}));
  },at);
  // The cards for what is already done are put away, so nothing pops up at the start.
  await p.reload();await p.waitForTimeout(1500);
  await p.evaluate(()=>{for(const c of S.cards)delete c.unseen;save()});await p.waitForTimeout(300);
  out[n]=await kept(p);
 }));
 await b.close();
 fs.writeFileSync(file,JSON.stringify(out,null,1)+'\n');
 console.log(Object.entries(out).map(([n,o])=>n+': '+Object.keys(o).join(', ')).join('\n'));
})();

// Writes the saved games in starts.json, made by the game itself. Run from here: node starts.js BUILD [NUMBER ...]
// Any it isn't asked for stay as they are. Number 4 came from a game that was played to the end.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(process.argv[2],'Station.html'));
// Tess has raced the child to the Dock, and the way behind the wall is still shut.
const ship={tess:{met:true,heard:true,inside:true,at:'dock',raced:true,due:false},myShip:{}};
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
 10:{story:{moved:true,light:true,open:true,metPip:true,pipAsked:true,pipHelping:true},taken:['cap','spoon','pencil','magnet','pippass'],pocket:['cap','spoon','pencil','magnet','pippass'],seen:['nav','shield','engine'],room:'engine',x:1000,y:840}
};
(async()=>{
 const file=path.join(__dirname,'starts.json'),out=JSON.parse(fs.readFileSync(file)),want=process.argv.slice(3);
 const b=await chromium.launch();
 await Promise.all(Object.entries(places).filter(([n])=>!want.length||want.includes(n)).map(async([n,at])=>{
  const c=await b.newContext({viewport:{width:1180,height:745},hasTouch:true}),p=await c.newPage();
  await p.route('**/*',r=>/Station\.html/.test(r.request().url())?r.fulfill({body:html,contentType:'text/html; charset=utf-8'}):r.fulfill({status:404,body:''}));
  if(at.from)await p.addInitScript(o=>{if(!sessionStorage.begun){sessionStorage.begun='1';for(const [k,v] of Object.entries(o))localStorage.setItem(k,v)}},out[at.from]);
  await p.goto('http://kis.test/Station.html');await p.waitForTimeout(1500);
  await p.evaluate(at=>{
   const s=rehearsal.story,k='kis-fg-story-01';Object.assign(s,at.story);for(const t of at.taken)s.taken[t]=true;
   for(const t of at.pocket||[])if(!s.pocket.includes(t))s.pocket.push(t);
   s.placed.push(...at.placed||[]);if(at.game){Object.assign(S.pv,at.game.pv);S.kisWeapons=at.game.kisWeapons}for(const r of at.seen)if(!s.seen.includes(r))s.seen.push(r);
   s.room=at.room;Object.assign(S.tally,{room:'ks_'+at.room,x:at.x,y:at.y,face:'front'});save();
   localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)),...JSON.parse(JSON.stringify(s))}));
  },at);
  // The cards for what is already done are put away, so nothing pops up at the start.
  await p.reload();await p.waitForTimeout(1500);
  await p.evaluate(()=>{for(const c of S.cards)delete c.unseen;save()});await p.waitForTimeout(300);
  out[n]=await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])));
 }));
 await b.close();
 fs.writeFileSync(file,JSON.stringify(out,null,1)+'\n');
 console.log(Object.entries(out).map(([n,o])=>n+': '+Object.keys(o).join(', ')).join('\n'));
})();

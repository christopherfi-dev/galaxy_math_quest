// Writes starts.json: two saved games, made by the game itself. Run from here: node starts.js BUILD
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(process.argv[2],'Station.html'));
const places={
 1:{story:{moved:true,light:true,turned:true,valve:true,fuse:true,loaded:true,wingOpen:true},taken:['wrench','fuse'],placed:[{thing:'fuse',room:'power',at:'fusebox',how:'in'}],seen:['nav','shield','engine','weapons','power'],room:'power',x:1200,y:720},
 2:{story:{moved:true,light:true,turned:true,valve:true,fuse:true,loaded:true,wingOpen:true,ventOpen:true},taken:['wrench','fuse','platechip','ventchip'],placed:[{thing:'fuse',room:'power',at:'fusebox',how:'in'}],seen:['nav','shield','engine','weapons','power','tunnel','store'],room:'store',x:1000,y:640}
};
(async()=>{
 const b=await chromium.launch(),out={};
 await Promise.all(Object.entries(places).map(async([n,at])=>{
  const c=await b.newContext({viewport:{width:1180,height:745},hasTouch:true}),p=await c.newPage();
  await p.route('**/*',r=>/Station\.html/.test(r.request().url())?r.fulfill({body:html,contentType:'text/html; charset=utf-8'}):r.fulfill({status:404,body:''}));
  await p.goto('http://kis.test/Station.html');await p.waitForTimeout(1500);
  await p.evaluate(at=>{
   const s=rehearsal.story,k='kis-fg-story-01';Object.assign(s,at.story);for(const t of at.taken)s.taken[t]=true;
   s.placed.push(...at.placed);for(const r of at.seen)if(!s.seen.includes(r))s.seen.push(r);
   s.room=at.room;Object.assign(S.tally,{room:'ks_'+at.room,x:at.x,y:at.y,face:'front'});save();
   localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)),...JSON.parse(JSON.stringify(s))}));
  },at);
  // The cards for what is already done are put away, so nothing pops up at the start.
  await p.reload();await p.waitForTimeout(1500);
  await p.evaluate(()=>{for(const c of S.cards)delete c.unseen;save()});await p.waitForTimeout(300);
  out[n]=await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])));
 }));
 await b.close();
 fs.writeFileSync(path.join(__dirname,'starts.json'),JSON.stringify({1:out[1],2:out[2]},null,1)+'\n');
 console.log(Object.entries(out).map(([n,o])=>n+': '+Object.keys(o).join(', ')).join('\n'));
})();

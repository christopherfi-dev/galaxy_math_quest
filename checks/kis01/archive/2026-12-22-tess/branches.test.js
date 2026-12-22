// Model checks. No timer, screen or child comprehension claims here.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const api={};
const script=fs.readFileSync(__dirname+'/../../connected/tess.js','utf8');
vm.runInNewContext(script,api);
const talk=api.tessTalk;
test('Every authored node has a route, readable choices and defined destinations',()=>{
 const seen=new Set(),labels=new Set(),phrases=new Set();
 const walk=(m,id)=>{
   const p=talk(m,id);
   assert.ok(p.words&&!p.words.includes('undefined'),id);
   assert.ok(p.choices.length>0&&p.choices.length<=3,id);
   assert.equal(new Set(p.choices.map(c=>c[0])).size,p.choices.length,id);
   phrases.add(p.words);
   if(seen.has(id)&&id!=='home'&&id!=='code')return;
   seen.add(id);
   for(const [line,next,patch] of p.choices){
    assert.ok(line&&next);labels.add(line);
    if(next!=='home')walk({...m,...patch},next);
   }
 };
 for(const m of [{},{ship:true,name:'The Crumb',code:'toast',louReply:true,reported:true},{flight:'crew',place:'Earth'}])walk(m,'home');
 for(const [,id] of script.matchAll(/case '([^']+)'/g))assert.ok(seen.has(id),id);
 console.log(seen.size,'reachable scenes',labels.size,'distinct responses');
});
test('Eight combinations of audience, signal and voice survive waiting and a saved return',()=>{
 for(const audience of ['crew','quiet'])for(const signal of ['wave','tap'])for(const duet of [false,true]){
 const m={audience,signal,duet};
 let p=talk(m,'count');assert.equal(p.choices[0][0].includes('Lift off'),duet);
 assert.equal(p.choices[0][0].includes('Wave'),signal==='wave');
 const [,,patch]=p.choices[0];
 assert.equal(talk(m,'wait').choices[0][1],'count');
 Object.assign(m,patch);
 assert.equal(m.flight,audience);
 assert.equal(talk(m,'launch').words.includes('Lou'),audience==='crew');
 assert.equal(talk(JSON.parse(JSON.stringify(m)),'home').words.includes('Lou'),audience==='crew');
 }
});
test('The only way to expose a private flight would be to relaunch. No topic does that.',()=>{
 let seen=new Set();
 function step(m,id){
   if(seen.has(id)&&id!=='home'&&id!=='code')return;
   seen.add(id);
   assert.notEqual(id,'count');
   for(const [,next,patch] of talk(m,id).choices)if(next!=='home')step({...m,...patch},next);
 }
 step({flight:'quiet',met:true},'home');
});

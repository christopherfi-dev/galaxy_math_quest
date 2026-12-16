import fs from 'node:fs';
import assert from 'node:assert/strict';
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';
const php=new PHP(await loadNodeRuntime('8.3',{emscriptenOptions:{processId:1}}));
const path=process.argv[2]||'api07';
for(const d of ['/app','/db','/db/classes'])php.mkdir(d);
for(const f of fs.readdirSync(path).filter(s=>/^gmq-world-.*\.php$|^cards.json$/.test(s)))php.writeFile('/app/'+f,fs.readFileSync(path+'/'+f));
php.writeFile('/app/config.php',"<?php return ['data_dir'=>'/db'];");
function put(path,obj){php.writeFile(path,JSON.stringify(obj))}
const policy=(show='first',board=true,live='on')=>put('/db/classes/blue.json',{name:'Blue',board,show,live,near:'on'});
policy();put('/db/classes/red.json',{name:'Red',board:true,show:'first'});
async function call(s,action,params={},ok=true){
 const r=await php.run({scriptPath:'/app/gmq-world-api.php',relativeUri:'/gmq-world-api.php',method:'POST',headers:{'Content-Type':'application/json','X-GMQ-Session':s},body:Buffer.from(JSON.stringify({action,...params}))});
 let j;try{j=JSON.parse(r.text)}catch{throw Error(r.text.slice(0,155)+' '+r.errors)}
 if(r.errors)console.error(r.errors.slice(-300));
 if(ok&&!j.ok){console.log(action,j,php.fileExists('/db/logs')?php.listFiles('/db/logs').map(f=>php.readFileAsText('/db/logs/'+f).slice(-340)):null);throw Error(action)}
 return j
}
if(process.argv[3]==='--bridge'){const {createInterface}=await import('node:readline');for await(const msg of createInterface({input:process.stdin})){const {token,body}=JSON.parse(msg);const r=await call(token,body.action,body,false);console.log(JSON.stringify(r))}process.exit(0)}
const join=async(name,c='blue')=>(await call('','join',{class:c,name,pin:'2345'})).session;
const a=await join('Stacy'),b=await join('Mai'),c=await join('Alex','red');
assert.equal((await call('','tally_scores',{},false)).ok,false);
const rows=async()=> (await call(a,'tally_scores',{class:'red',live:99})).rows;
assert.equal((await rows()).length,2);
assert.equal((await call(c,'tally_scores')).rows.length,1);
const crew=[{what:'A game of cards with Ada',result:'won'},{what:'A game of cards with Teo',result:'lost'},{what:'A game of cards with Other',result:'won'}];
await call(a,'save',{state:{log:crew,cards:[],done:{},tally:{jobs:{done:{launch:true}}}}});
const mine=async()=> (await rows()).find(x=>x.me);
assert.deepEqual(await mine(),{cadet:'Cadet Stacy',me:true,crew:1,live:0});
console.log('PASS signed-in class isolation, name, crew results, minimal fields');
async function start(){
 await call(b,'room',{here:true});
 let list=await call(a,'room',{here:true});
 assert.equal(list.here[0].cadet,'Cadet Mai');
 await call(a,'invite',{kind:'practice',to:list.here[0].id});
 const inv=(await call(b,'room',{here:true})).invites[0];
 const yes=await call(b,'invite_answer',{id:inv.id,yes:true});return yes.battle.id
}
const battle=await start();
const finish=(s,win,id=battle)=>call(s,'live_end',{battle:id,result:{winner:win,rounds:5}});
await finish(a,0);
assert.equal((await mine()).live,0);
await finish(b,0);await finish(b,0);
assert.equal((await mine()).live,1);
assert.equal((await rows()).find(x=>!x.me).live,0);
const id2=await start();await finish(a,1,id2);await finish(b,0,id2);
assert.equal((await mine()).live,1);
const id3=await start();await finish(a,-1,id3);await finish(b,-1,id3);
assert.equal((await mine()).live,1);
const log='/db/live/blue/'+php.listFiles('/db/live/blue').find(x=>x.startsWith('log-'));
const original=php.readFileAsText(log);
php.writeFile(log,original+original+'junk\n');assert.equal((await mine()).live,1);
policy('ship');assert.equal((await call(b,'tally_scores')).paused,true);
policy('first',false);assert.equal((await call(a,'tally_scores')).paused,true);
console.log('PASS invite/accept, first report pending, one shared win, repeat reports, dispute, tie, duplicate logs, hidden board, ship-only mode');
process.exit(0)

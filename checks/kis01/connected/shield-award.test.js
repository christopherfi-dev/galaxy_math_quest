const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const award=require('./shield-award.js');
const all={calib:true,battle:true,grid:true};
const opening=[2,4,2,2];
const empty=()=>({done:{},parts:[],pv:{}});
const noop=()=>{};
const bag=()=>opening;

// Run the guest's real catalogue, starter algorithm and record constructor.
const guest=fs.readFileSync(path.join(__dirname,'../archive/2026-12-21-card-draw/KIS-First-Day-Shield.html'),'utf8');
const cards=vm.runInNewContext(guest.slice(guest.indexOf('window.GMQC_LIST ='),guest.indexOf('/* ===== GMQ CARDS: end'))+
  '\nGMQCards.use(window.GMQC_LIST);GMQCards',{window:{}});
const copy=value=>JSON.parse(JSON.stringify(value));
function practice(pilot){
 const saves=[],reveals=[];
 const course=award(pilot,bag,()=>saves.push(copy(pilot)),()=>assert.fail('Equipment roll'),{
   cards,rnd:limit=>Math.floor(limit*.46),
   onCards(){assert.deepEqual(saves.at(-1),copy(pilot));reveals.push(pilot.cards.length)}
 });
 return {course,saves,reveals};
}
test('A submitted repair survives a return before Test or the reveal. Help and corrections persist.',()=>{
 const draft=practice(empty());
 draft.course.check('calib','wrong');
 draft.course.check('calib','help');
 draft.course.check('calib','key');
 assert.equal(draft.course.credit({calib:false}),0);
 assert.equal(draft.saves.length,2);
 const ship=draft.saves.at(-1);
 assert.deepEqual(ship.done,{});
 assert.equal(ship.cards,undefined);
 const {course,saves,reveals}=practice(ship);
 course.check('calib','correct');
 const repair={phase:'fixed',levels:[19,19,19,19,19]};
 assert.equal(course.credit({calib:true},{calib:repair}),1);
 assert.deepEqual(reveals,[1]);
 const snapshot=saves.at(-1),entry=snapshot.log[0];
 assert.equal(snapshot.done.calib,true);
 assert.equal(entry.what,'Shield Calibration');
 assert.equal(entry.room,'Arrival Dock');
 assert.deepEqual(entry.sections,repair.levels);
 assert.deepEqual([entry.tries,entry.misses,entry.help],[2,1,true]);
 assert.match(entry.result,/1 correction · help opened/);
 const [card]=snapshot.cards;
 assert.equal(card.task,'calib');
 assert.match(card.why,/Firefly.*Arrival Dock/);
 assert.equal(card.st,1);
 assert.equal(cards.unseen(snapshot.cards)[0],card);
 assert.ok(cards.starterPack(snapshot.packSeed).includes(card.id));
 assert.deepEqual(snapshot.parts,[]);
 const again=practice(snapshot);
 again.course.check('calib','correct');
 again.course.credit({calib:true},{calib:{...repair,phase:'tested'}});
 assert.deepEqual(again.saves,[]);
 assert.deepEqual(again.reveals,[]);
 assert.equal(again.course.acknowledge(),1);
 assert.deepEqual(snapshot.cards,[card]);
});

test('All Shield orders, a discovery, a second grid and a fitted part keep the original pack and evidence',()=>{
 const work={calib:{levels:[19,19,19,19,19]},battle:{step:4},grid:{step:3,job:0}};
 for(const first of Object.keys(all))for(const second of Object.keys(all)){
   if(first===second)continue;
   const order=[first,second,Object.keys(all).find(id=>id!==first&&id!==second)];
   const find=cards.record('A01','For opening the vent with the wrench.');
   const pilot={...empty(),packSeed:4111,cards:[find]};
   const {course,reveals}=practice(pilot);
   const pack=Array.from(cards.starterPack(pilot.packSeed));
   for(const [i,id] of order.entries()){
     course.check(id,'correct');
     course.credit({[id]:true},work);
     assert.equal(pilot.cards.length,i+2);
     const card=pilot.cards.at(-1);
     assert.equal(card.task,id);
     assert.equal(card.st,1);
     assert.equal(card.n,cards.get(card.id).name);
     const slot=pack.indexOf(card.id);
     assert.ok(slot>=0);
     pack.splice(slot,1);
     assert.equal(pilot.log[i].task,id);
     assert.match(card.why,id==='calib'?/Arrival Dock/:/Shield Bay/);
   }
   assert.equal(pilot.cards[0],find);
   assert.equal(pilot.packSeed,4111);
   assert.deepEqual(reveals,[2,3,4]);
   const before=JSON.stringify([pilot.cards,pilot.log,pilot.kisChecks]);
   course.check('grid','help');
   course.credit(all,{...work,grid:{job:1,step:3}});
   assert.equal(pilot.log.find(l=>l.task==='battle').waves,4);
   assert.equal(pilot.log.find(l=>l.task==='grid').steps,3);
   assert.equal(course.state().count,0);
   assert.ok(course.choose('safe')&&course.add());
   assert.equal(course.state().count,1);
   assert.equal(JSON.stringify([pilot.cards,pilot.log,pilot.kisChecks]),before);
 }
});

test('Recover missing entries once, retaining older card reasons, teacher evidence and the saved Shield',()=>{
 const teacher={what:'Shield Calibration',skill:'Sharing',result:'Teacher confirmed'};
 const old=[{id:'A01',why:'For the Shield Calibration task, in the Shield Bay.',st:1},
   {id:'D05',task:'battle',why:'Earlier name',st:1}];
 const pilot={...empty(),done:{...all},cards:copy(old),log:[teacher],
   kisShield:{choice:{how:'draw',i:3}},kisChecks:{grid:{tries:6,misses:2,example:true}}};
 const {course,saves,reveals}=practice(pilot);
 assert.equal(course.credit({}),3);
 assert.deepEqual(pilot.log[0],teacher);
 assert.deepEqual(pilot.cards.slice(0,2),old);
 assert.equal(pilot.cards[2].task,'grid');
 assert.equal(pilot.log.length,3);
 assert.equal(pilot.log[1].tries,undefined);
 assert.match(pilot.log[2].result,/2 corrections · example opened/);
 assert.deepEqual(pilot.parts,['Shield']);
 assert.deepEqual(course.state().choice,{how:'draw',i:3});
 assert.deepEqual(reveals,[3]);
 assert.equal(saves.length,1);
 const again=practice(saves[0]);
 again.course.credit(all);
 assert.deepEqual(again.saves,[]);
 assert.deepEqual(again.reveals,[]);
});

test('Three old marks without cards recover in a single save, with no extra starter on a full pack',()=>{
 for(const full of [true,false]){
   const pilot={...empty(),done:{...all},parts:['Shield'],packSeed:52};
   if(full)pilot.cards=cards.starterPack(52).map(id=>cards.record(id,'Earlier work',{st:1}));
   const {course,saves,reveals}=practice(pilot);
   course.credit({});
   assert.equal(saves.length,1);
   assert.deepEqual(reveals,full?[]:[3]);
   assert.equal(pilot.cards.length,full?15:3);
   assert.equal(pilot.log.length,3);
   course.credit(all);
   assert.equal(saves.length,1);
 }
});

test('Three different jobs, any order, one notice per job. No early choice or extra credit.',()=>{
 for(const first of Object.keys(all))for(const second of Object.keys(all)){
   if(first===second)continue;
   const s=empty(), course=award(s,bag,noop);
   assert.equal(course.credit({[first]:true}),1);
   assert.equal(course.acknowledge(),1);
   assert.equal(course.credit({[first]:true}),1);
   assert.equal(course.acknowledge(),undefined);
   assert.equal(course.credit({[second]:true}),2);
   assert.equal(course.acknowledge(),2);
   assert.equal(course.choose('draw'),false);
   assert.equal(course.choose('safe'),false);
   assert.equal(course.boost(),false);
   assert.deepEqual(s.parts,[]);
   assert.equal(course.credit(all),3);
   assert.equal(course.acknowledge(),3);
   assert.equal(course.credit(all),3);
   assert.equal(course.acknowledge(),undefined);
   assert.deepEqual(s.parts,['Shield']);
   assert.equal(course.add(),false);
   assert.equal(course.state().count,0);
 }
});
test('One equal chance per token, save before reveal, no second roll on return or second addition',()=>{
 for(const boost of [false,true]){
   const counts=[0,0,0,0];
   for(let i=0;i<10;i++){
     let s=empty(),snapshot,rolls=0;
     function make(){return award(s,bag,()=>{snapshot=JSON.stringify(s)},()=>{rolls++;return (i+.5)/10})}
     let a=make();a.credit(all);
     if(boost){
       assert.equal(a.boost(),true);
       assert.equal(a.boost(),false);
       assert.deepEqual(a.state().originalBag,opening);
       assert.equal(s.kisGoldLesson,'Shield');
       s=JSON.parse(snapshot);a=make();
     }
     assert.equal(a.choose('draw'),true);
     s=JSON.parse(snapshot);a=make();
     assert.equal(a.state().added,false);
     assert.equal(a.choose('draw'),false);
     assert.equal(a.boost(),false);
     assert.equal(rolls,1);
     counts[a.state().choice.i]++;
     assert.equal(a.add(),true);
     s=JSON.parse(snapshot);a=make();
     assert.equal(a.add(),false);
     assert.equal(a.state().count,1);
     assert.equal(s.pv.Shield.n,1);
     assert.equal(s.pv.Shield.i,s.kisShield.choice.i);
   }
   assert.deepEqual(counts,boost?[0,4,2,4]:opening);
 }
});
test('Standard uses no random numbers and respects other installed parts and a spent lesson',()=>{
 const s=empty();s.kisGoldLesson='Engine Core';s.pv.Navigation={n:1,how:'safe',i:1};s.pvN=1;
 const a=award(s,bag,noop,()=>assert.fail('no roll for Standard'));
 a.credit(all);
 assert.equal(a.boost(),false);
 assert.equal(a.choose('safe'),true);
 assert.equal(a.choose('draw'),false);
 assert.equal(a.add(),true);
 assert.equal(a.state().count,2);
 assert.deepEqual(s.pv.Shield,{i:1,how:'safe',n:2});
 assert.equal(s.kisGoldLesson,'Engine Core');
});
test('Use the archived client rules for gold cap, red streak, last part and dynamic odds',()=>{
 const html=fs.readFileSync(path.join(__dirname,'../archive/2026-12-21-display-guide/KIS-Displays.html'),'utf8');
 const rules=html.slice(html.indexOf('function pvBag('),html.indexOf('const pvPick = '));
 const cases=[[[3,3],[3,5,2,0],false],[[0,0],[0,4,2,4],false],[[1,2,1,2],[0,0,0,10],false],[[0],[1,4,2,3],[0,4,2,4]],[[3],[2,5,2,1],[0,5,2,3]]];
 for(const [prior,expected,bonus] of cases){
   const s=empty();
   prior.forEach((i,n)=>s.pv['part'+n]={i,n:n+1,how:'draw'});
   const pvBag=vm.runInNewContext(rules+'\npvBag',{S:s});
   const a=award(s,pvBag,noop);
   a.credit(all);
   assert.deepEqual([...a.state().bag],expected);
   assert.equal(a.boost(),!!bonus);
   assert.deepEqual([...a.state().bag],bonus||expected);
   assert.deepEqual([...pvBag('Shield')],expected);
   assert.equal(a.state().canBoost,false);
 }
});

test('A saved Shield contributes its own battle stats when all five parts are on the ship, without a deck award',()=>{
 const html=fs.readFileSync(path.join(__dirname,'../archive/2026-12-21-card-draw/KIS-First-Day-Shield.html'),'utf8');
 const line=prefix=>html.split('\n').find(row=>row.startsWith(prefix));
 const rules=[
   line('const PARTS = '),
   html.slice(html.indexOf('const PVER = '),html.indexOf('const pvPick = ')),
   line('const pvOf = '),
   html.slice(html.indexOf('function batShip()'),html.indexOf('function batDone(')),
   '({batShip,PARTS,pvBag})'
 ].join('\n');
 const expected=[['Quantum Deflector',25,5],['Standard Shield',30,5],['Neutron Wall',40,5],['Nova Shield',50,10]];
 for(const bonus of [false,true])for(let slot=0;slot<10;slot++){
   const s={...empty(),cards:['existing']};
   const {batShip,PARTS,pvBag}=vm.runInNewContext(rules,{S:s});
   const a=award(s,pvBag,noop,()=>(slot+.5)/10);
   a.credit(all);
   if(bonus)assert.equal(a.boost(),true);
   assert.equal(a.choose('draw'),true);
   assert.equal(batShip(),undefined);
   assert.equal(a.add(),true);
   assert.equal(batShip(),undefined);
   // Complete only this isolated fixture, using the four other Standard parts.
   for(const id of PARTS)if(id!=='Shield')s.pv[id]={i:1,how:'safe',n:++s.pvN};
   const shield=batShip().find(v=>v.part==='Shield');
   assert.deepEqual([shield.name,shield.hp,shield.ap],expected[s.pv.Shield.i]);
   assert.deepEqual(s.cards,['existing']);
 }
});

const motor={core:true,species:true,starmap:true};
const lessons={cards,rnd:n=>Math.floor(n*.39)};
test('Engine jobs can come in all six orders, including Survey first. No reward for revisiting.',()=>{
 for(const first of Object.keys(motor))for(const last of Object.keys(motor)){
   if(first===last)continue;
   const middle=Object.keys(motor).find(k=>k!==first&&k!==last);
   const s=empty(),e=award.engineAward(s,bag,noop,()=>0,lessons);
   [first,middle,last].forEach((id,i)=>{
     assert.equal(e.choose('safe'),false);
     assert.equal(e.credit({[id]:true}),i+1);
     assert.equal(e.acknowledge(),i+1);
     assert.equal(e.credit({[id]:true}),i+1);
     assert.equal(e.acknowledge(),undefined);
     assert.equal(s.cards.length,i+1);
     assert.equal(s.log.length,i+1);
     assert.equal(s.parts.length,i===2?1:0);
   });
   assert.deepEqual(s.cards.map(c=>c.task),[first,middle,last]);
   assert.deepEqual(s.parts,['Engine Core']);
   assert.equal(e.state().canBoost,false);
   assert.equal(e.boost(),false);
 }
});
test('A find, six starter slots and two pending choices survive either installation order',()=>{
 for(const firstEngine of [false,true]){
   const s=empty();
   s.cards=[{id:7,why:'Found in a secret room'}];
   const a=award(s,bag,noop,()=>.9,lessons),e=award.engineAward(s,bag,noop,()=>0,lessons);
   a.credit(all);e.credit(motor);
   assert.equal(s.cards.length,7);
   assert.equal(s.log.length,6);
   assert.equal(a.boost(),true);
   assert.deepEqual(e.state().bag,opening);
   assert.equal(a.choose('safe'),true);
   assert.equal(e.choose('draw'),true);
   assert.deepEqual(s.pv,{});
   const resumed=copy(s);
   const sh=award(resumed,bag,noop,()=>assert.fail('reroll'),lessons);
   const en=award.engineAward(resumed,bag,noop,()=>assert.fail('reroll'),lessons);
   sh.credit(all);en.credit(motor);
   for(const item of firstEngine?[en,sh]:[sh,en]){
     assert.equal(item.choose('draw'),false);
     assert.equal(item.add(),true);
     assert.equal(item.add(),false);
   }
   assert.deepEqual(resumed.pv.Shield,{i:1,how:'safe',n:firstEngine?2:1});
   assert.deepEqual(resumed.pv['Engine Core'],{i:3,how:'draw',n:firstEngine?1:2});
   assert.equal(resumed.cards.length,7);
   assert.equal(resumed.log.length,6);
   assert.equal(resumed.kisGoldLesson,'Shield');
 }
});
test('All ten Engine draw positions use the displayed odds, including an adjusted bag',()=>{
 for(const odds of [opening,[2,3,2,3],[2,5,2,1]]){
   const counts=[0,0,0,0];
   for(let i=0;i<10;i++){
     const e=award.engineAward(empty(),()=>odds,noop,()=>(i+.5)/10);
     e.credit(motor);e.choose('draw');counts[e.state().choice.i]++;
   }
   assert.deepEqual(counts,odds);
 }
});
test('Old Engine task names do not create a duplicate card or log when recovered',()=>{
 const s=empty();
 const old=['Alien Artifacts','Alien Species','Star Map'];
 s.cards=old.map(what=>({st:1,why:'For the '+what+' task, in the Engine Bay.'}));
 s.log=old.map(what=>({what}));
 const e=award.engineAward(s,bag,noop,()=>0,lessons);
 e.credit(motor);
 assert.equal(s.cards.length,3);
 assert.equal(s.log.length,3);
});

test('A Shuttle 3 card without a task tag still counts after the Firefly rename',()=>{
 const pilot=empty();
 practice(pilot).course.credit({calib:true},{calib:{levels:[17,17,17,17,17]}});
 const [card]=pilot.cards;
 delete card.task;
 card.why='For repairing Shuttle 3’s shield at the Arrival Dock.';
 const previous=copy(pilot.cards);
 const {course,reveals}=practice(pilot);
 course.credit({calib:true});
 assert.deepEqual(copy(pilot.cards),previous);
 assert.deepEqual(reveals,[]);
});

test('Ammo Count preserves six earned cards, a find and fitted parts across interruption',()=>{
 const pilot=empty();
 pilot.cards=[{id:42,why:'A find'}];
 for(const [build,jobs] of [[award,all],[award.engineAward,motor]]){
   const course=build(pilot,bag,noop,()=>.1,lessons);
   course.credit(jobs);course.acknowledge();course.choose('draw');course.add();
 }
 const before=copy(pilot);
 let saved;
 const course=award.weaponsAward(pilot,bag,()=>saved=copy(pilot),Math.random,lessons);
 assert.equal(course.credit({racks:false}),0);
 assert.equal(saved,undefined);
 const racks={counts:[3,4,5,6,7],add:[1,0,1,0,1],attempts:[{},{}],helped:true};
 assert.equal(course.credit({racks:true},{racks}),1);
 assert.deepEqual(saved.cards.slice(0,7),before.cards);
 assert.equal(saved.cards[7].task,'racks');
 assert.equal(saved.log.at(-1).misses,1);
 assert.equal(saved.log.at(-1).help,true);
 assert.deepEqual(saved.pv,before.pv);
 assert.deepEqual(saved.parts,before.parts);
 const next=award.weaponsAward(saved,bag,noop,Math.random,lessons);
 assert.equal(next.credit({racks:true}),1);
 assert.equal(next.acknowledge(),1);
 assert.equal(next.acknowledge(),undefined);
 assert.equal(next.choose('draw'),false);
 assert.equal(next.boost(),false);
 assert.equal(saved.cards.length,8);
 assert.equal(saved.log.length,7);
 delete saved.cards[7].task;
 saved.cards[7].why='For the Ammo Count task, in the Weapons Bay.';
 next.credit({racks:true});
 assert.equal(saved.cards.length,8);
});

test('Weapons preserves both orders, assisted shares and the first card through a replay',()=>{
 for(const targetFirst of [true,false]){
   const pilot=empty();
   const course=award.weaponsAward(pilot,bag,noop,()=>assert.fail('no draw'),lessons);
   const target={hits:[9,6,5,6,6],answer:'32',share:targetFirst?'':'16',revealed:targetFirst,
     attempts:[{kind:'total',guess:31},{kind:'total',guess:32},...(targetFirst?[]:[{kind:'share',guess:16}])]};
   const racks={counts:[3,4,5,6,7],add:[1,0,1,0,1],attempts:[{}],helped:false};
   const one={target:targetFirst,racks:!targetFirst};
   assert.equal(course.credit(one,{target,racks}),1);
   const first=copy(pilot.cards[0]);
   const both={target:true,racks:true};
   assert.equal(course.credit(both,{target,racks}),2);
   assert.equal(course.acknowledge(),2);
   assert.deepEqual(copy(pilot.cards[0]),first);
   const report=pilot.log.find(l=>l.task==='target');
   assert.deepEqual([report.total,report.share,report.help,report.misses],[32,targetFirst?null:16,targetFirst,1]);
   assert.deepEqual(pilot.parts,[]);
   assert.equal(course.choose('safe'),false);
   const old=copy(pilot);
   course.credit(both,{target:{...target,answer:'34',share:'17'},racks});
   assert.deepEqual(copy(pilot),old);
 }
});

test('Weapons Coding completes the course once, in any order. Existing cards, boosts and fitted parts survive.',()=>{
 for(const order of [['drones','target','racks'],['racks','drones','target'],['racks','target','drones']]){
   for(const how of ['draw','safe']){
     const pilot=empty();
     for(const [build,jobs] of [[award,all],[award.engineAward,motor]]){
       const earlier=build(pilot,bag,noop,()=>.1,lessons);
       earlier.credit(jobs);earlier.acknowledge();earlier.choose('draw');earlier.add();
     }
     const before=copy(pilot);
     const course=award.weaponsAward(pilot,bag,noop,()=>.01,lessons);
     course.check('drones','help');course.check('drones','wrong');
     order.forEach((task,j)=>{
       assert.equal(course.credit({[task]:true}),j+1);
       assert.equal(course.acknowledge(),j+1);
       assert.equal(course.boost(),false);
       if(j<2)assert.equal(course.choose(how),false);
     });
     assert.deepEqual(copy(pilot.cards.slice(0,6)),before.cards);
     assert.deepEqual(pilot.pv,before.pv);
     assert.deepEqual(pilot.cards.slice(6).map(c=>c.task),order);
     assert.deepEqual(pilot.parts,['Shield','Engine Core','Weapons']);
     assert.equal(pilot.log.find(l=>l.task==='drones').misses,1);
     assert.equal(course.choose(how),true);
     const loaded=award.weaponsAward(pilot,bag,noop,()=>assert.fail('second spin'),lessons);
     assert.equal(loaded.choose('draw'),false);
     assert.equal(loaded.state().added,false);
     assert.equal(loaded.add(),true);
     assert.equal(loaded.state().count,3);
     assert.equal(pilot.pv.Weapons.i,how==='draw'?3:1);
     const fitted=copy(pilot);
     loaded.check('drones','wrong');
     loaded.credit({drones:true});
     assert.equal(loaded.add(),false);
     assert.deepEqual(copy(pilot),fitted);
   }
 }
});

test('Fuel earns card ten once and keeps the three installed parts and earlier awards',()=>{
 const pilot=empty();
 for(const [build,jobs] of [[award,all],[award.engineAward,motor],[award.weaponsAward,{racks:true,target:true,drones:true}]]){
   const course=build(pilot,bag,noop,()=>.1,lessons);
   course.credit(jobs);course.acknowledge();course.choose('draw');course.add();
 }
 const before=copy(pilot);
 const nav=award.navigationAward(pilot,bag,noop,()=>assert.fail('Navigation draw'),lessons);
 assert.equal(nav.credit({fuel:true}),1);
 assert.equal(nav.acknowledge(),1);
 assert.equal(nav.boost(),false);
 assert.equal(nav.choose('draw'),false);
 assert.equal(nav.add(),false);
 assert.deepEqual(copy(pilot.cards.slice(0,9)),before.cards);
 assert.deepEqual(pilot.parts,before.parts);
 assert.deepEqual(pilot.pv,before.pv);
 assert.equal(pilot.cards.length,10);
 assert.equal(pilot.cards[9].task,'fuel');
 const saved=copy(pilot);
 nav.credit({fuel:true});
 assert.deepEqual(copy(pilot),saved);
 delete saved.cards[9].task;
 saved.cards[9].why='For the Fuel Calculation task, in the Navigation Bay.';
 award.navigationAward(saved,bag,noop,Math.random,lessons).credit({fuel:true});
 assert.equal(saved.cards.length,10);
});

test('Scout and Fuel credit either order once, preserve map evidence and never unlock a part at two',()=>{
 const chart={signals:[[2,1],[7,3],[2,6],[8,9]],stops:[[2,1],[7,3],[2,6],[8,9]],
   events:[[7,3],'undo',[2,0],[2,2],'help',[2,1],'next',[7,0],[7,3],'next',[2,6],'next',[8,9]],helps:[0]};
 for(const order of [['hop','fuel'],['fuel','hop']]){
   const pilot=empty(),build=()=>award.navigationAward(pilot,bag,noop,()=>assert.fail('draw'),lessons);
   const course=build(),completed={};
   order.forEach((id,i)=>{
     completed[id]=true;
     assert.equal(course.credit(completed,{hop:chart}),i+1);
     assert.equal(course.acknowledge(),i+1);
     assert.equal(course.choose('draw'),false);
     assert.equal(course.choose('safe'),false);
     assert.equal(course.add(),false);
   });
   const row=pilot.log.find(l=>l.task==='hop');
   assert.deepEqual([row.misses,row.tries,row.help,row.photos,row.star],[2,6,true,4,[8,9]]);
   assert.deepEqual(pilot.cards.map(c=>c.task),order);
   assert.deepEqual(pilot.parts,[]);
   const before=copy(pilot);
   build().credit(completed,{hop:chart});
   assert.deepEqual(copy(pilot),before);
 }
});

test('all six Navigation orders give three cards, one Navigator and no odds boost',()=>{
 const ids=['cargo','fuel','hop'];
 const load=[0,1,2,4,5,7,9];
 for(const first of ids)for(const last of ids)if(first!==last)for(const how of ['safe','draw']){
   const pilot=empty();
   for(const [build,jobs] of [[award,all],[award.engineAward,motor],[award.weaponsAward,{racks:true,target:true,drones:true}]]){
     const course=build(pilot,bag,noop,()=>.1,lessons);
     course.credit(jobs);course.acknowledge();course.choose('draw');course.add();
   }
   const before=copy(pilot),done={};
   const order=[first,ids.find(id=>id!==first&&id!==last),last];
   let rolls=0;
   const open=()=>award.navigationAward(pilot,bag,noop,()=>{rolls++;return .05},lessons);
   order.forEach((id,i)=>{
     const nav=open();
     done[id]=true;
     assert.equal(nav.credit(done,{cargo:{load}}),i+1);
     assert.equal(nav.acknowledge(),i+1);
     assert.equal(nav.boost(),false);
     assert.equal(nav.choose(how),i===2);
     assert.equal(open().choose('draw'),false);
     assert.equal(open().add(),i===2);
     assert.equal(open().add(),false);
   });
   assert.deepEqual(copy(pilot.cards.slice(0,9)),before.cards);
   assert.deepEqual(pilot.cards.slice(9).map(c=>c.task),order);
   assert.deepEqual(pilot.log.find(l=>l.task==='cargo').crates,load);
   assert.equal(rolls,how==='draw'?1:0);
   assert.equal(pilot.pv.Navigation.n,4);
   for(const part in before.pv)assert.deepEqual(pilot.pv[part],before.pv[part]);
   const saved=copy(pilot);
   open().credit(done,{cargo:{load}});
   assert.deepEqual(copy(pilot),saved);
 }
});

test('The landing lights earn card 13 once. Optional wiring never counts twice or changes four fitted parts.',()=>{
 const pilot=empty();
 for(const [build,jobs] of [[award,all],[award.engineAward,motor],[award.weaponsAward,{racks:true,target:true,drones:true}],[award.navigationAward,{fuel:true,hop:true,cargo:true}]]){
   const c=build(pilot,bag,noop,()=>.1,lessons);
   c.credit(jobs);c.acknowledge();c.choose('draw');c.add();
 }
 const before=copy(pilot),open=()=>award.powerAward(pilot,bag,noop,()=>assert.fail('draw'),lessons);
 const c=open();
 assert.equal(c.credit({board:false}),0);
 assert.equal(pilot.cards.length,12);
 const work={boards:[{n:618,attempts:[{},{}],helped:true},{n:168,attempts:[{}]}],extra:{attempts:[{},{}]}};
 assert.equal(c.credit({board:true},{board:work}),1);
 assert.equal(open().acknowledge(),1);
 assert.equal(c.boost(),false);
 assert.equal(c.choose('draw'),false);
 assert.equal(c.choose('safe'),false);
 assert.equal(c.add(),false);
 assert.deepEqual(copy(pilot.cards.slice(0,12)),before.cards);
 assert.equal(pilot.cards[12].task,'board');
 assert.deepEqual(pilot.parts,before.parts);
 assert.deepEqual(pilot.pv,before.pv);
 const r=pilot.log.at(-1);
 assert.deepEqual([r.task,r.tries,r.misses,r.help,r.rows],['board',3,1,true,[618,168]]);
 const saved=copy(pilot);
 open().credit({board:true},{board:work});
 assert.deepEqual(copy(pilot),saved);
});

test('All six Power orders preserve prior parts, count three cards, install once and cannot boost or reroll',()=>{
 const ids=['board','alloc','blocks'];
 for(const first of ids)for(const last of ids)if(first!==last)for(const how of ['safe','draw']){
   const pilot=empty();
   for(const [build,jobs] of [[award,all],[award.engineAward,motor],[award.weaponsAward,{racks:true,target:true,drones:true}],[award.navigationAward,{fuel:true,hop:true,cargo:true}]]){
     const c=build(pilot,bag,noop,()=>.1,lessons);
     c.credit(jobs);c.acknowledge();c.choose('safe');c.add();
   }
   const before=copy(pilot),done={},order=[first,ids.find(x=>x!==first&&x!==last),last];
   let rolls=0;
   const open=()=>award.powerAward(pilot,bag,noop,()=>{rolls++;return .72},lessons);
   order.forEach((id,i)=>{
     const course=open();
     done[id]=true;
     assert.equal(course.credit(done),i+1);
     assert.equal(open().acknowledge(),i+1);
     assert.equal(course.boost(),false);
     assert.equal(course.choose(how),i===2);
     assert.equal(open().choose('draw'),false);
     assert.equal(open().add(),i===2);
     assert.equal(open().add(),false);
   });
   assert.deepEqual(copy(pilot.cards.slice(0,12)),before.cards);
   assert.deepEqual(pilot.cards.slice(12).map(c=>c.task),order);
   assert.equal(rolls,how==='draw'?1:0);
   assert.equal(pilot.pv.Power.n,5);
   assert.equal(pilot.parts.length,5);
   for(const k in before.pv)assert.deepEqual(pilot.pv[k],before.pv[k]);
   const saved=copy(pilot);
   open().credit(done);
   assert.deepEqual(copy(pilot),saved);
 }
});

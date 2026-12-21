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

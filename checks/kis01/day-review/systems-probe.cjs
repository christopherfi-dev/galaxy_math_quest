// Run inside the repository with Node. Read only the pinned Git objects.
const {execFileSync} = require('node:child_process');
const {runInNewContext} = require('node:vm');
const assert = require('node:assert/strict');
const read = ref => execFileSync('git', ['show', ref], {encoding:'utf8', maxBuffer:16e6}).split('\n');
const old = read('048902c80877b107cdb98a1eea1c03495ba662db:docs/kis-demo/index.html');
const guest = read('b6429a8de126015ad99c0ff67075023bba52ca99:checks/kis01/discoveries/rooms.js');
const slices = [[1122,1137],[1167,1198],[1209,1253],[1436,1440],[2300,2309],[2394,2434],
                [4532,4535],[4548,4577],[9857,9861],[9940,9940]].map(([a,b])=>old.slice(a-1,b).join('\n'));
slices.push('const DO={'+old.slice(2643,2647).join('\n')+'};');
const noop = ()=>{};
const context = {
  assert, print:console.log, widget:null, window:{GMQ_NO_PV:true}, musMoment:noop, rnd:noop,
  save:noop, drawCards:noop, cardsSoon:noop,
  // Capture arguments to the card engine. Do not draw or test probabilities.
  GMQCards:{isOpen:()=>false,starterNext:(_,cards,left)=>left,record:(left,why,meta)=>({left,why,...meta})}
};
runInNewContext([...slices,guest.slice(4,44).join('\n')].join('\n')+`
const moves=[];
assert.equal(TASKS.length,15);
assert.equal(Object.keys(jobs).length,15);
for(const [id,part,,,thing] of TASKS){
  assert.equal(jobs[id][0],part);
  const places=Object.keys(views).filter(k=>views[k].some(row=>row[0]===id));
  assert.equal(places.length,1);
  if(places[0]!==OBJ[thing].room)moves.push([id,OBJ[thing].room,places[0]].join(' '));
}
print('15 matching IDs and systems. Moves:',moves);
let S={room:'nav',kisFocus:'board',done:{},parts:[],cards:[]};
assert.equal(kisGoal().id,'cargo');
assert.equal(kisDirection('power'),'');
S.done.cargo=true;
assert.equal(kisGoal().id,'board');
assert.equal(kisDirection('power'),'south');
print('Power focus before and after loading: cargo, then board (south).');

S={room:'dock',kisFocus:'calib',done:{battle:true,grid:true},parts:[],cards:[]};
OBJ.mat.room='dock';
assert.equal(kisGoal().room,'dock');
taskDone('calib');
assert.equal(S.pvDue,'Shield');
assert.ok(S.parts.includes('Shield'));
assert.equal(stationCard('calib'),true);
assert.equal(stationCard('calib'),false);
print('Moved mat. Goal: dock. Part:',S.pvDue,'Card reason:',S.cards[0].why);

const original=TASKS.map(([id])=>id);
const prior=JSON.stringify({done:Object.fromEntries(original.map(id=>[id,true])),parts:PARTS,
  pv:Object.fromEntries(PARTS.map((p,i)=>[p,{i:1,n:i+1,how:'safe'}]))});
S=JSON.parse(prior);
syncParts();
assert.equal(kisFittedCount(),5);
TASKS.push(['extra','Shield','Synthetic',0,'extra','']);
syncParts();
assert.equal(kisFittedCount(),4);
assert.match(DO.console.use(),/still need to fit Shield/);
assert.ok(batOwnOk() && S.pv.Shield);
print('After adding a job to a fitted save:',kisFittedCount(),'fitted. Missing:',missing(),
      'Shield choice retained. Own deck eligible:',batOwnOk());

S.kisDraws={Shield:S.pv.Shield};
delete S.pv.Shield;
TASKS.pop();
syncParts();
assert.ok(kisAwaiting().includes('Shield'));
TASKS.push(['extra','Shield','Synthetic',0,'extra','']);
syncParts();
assert.ok(pvWaiting('Shield') && !kisAwaiting().includes('Shield'));
assert.equal(pvChoose('Shield'),undefined);
print('Deferred Shield retained but no longer listed for fitting.');

S={done:{battle:true,grid:true},parts:[],cards:[]};
const third=taskDone('calib');
assert.equal(S.pvDue,'Shield');
assert.ok(!S.parts.includes('Shield'));
assert.equal(pvChoose('Shield'),undefined);
print('Third of four:',third.trim(),'Eligible:',S.parts.includes('Shield'));
delete S.pvDue;
const fourth=taskDone('extra');
assert.ok(S.parts.includes('Shield') && !S.pvDue);
print('Fourth:',fourth.trim(),'Eligible:',S.parts.includes('Shield'),'New part prompt:',!!S.pvDue);
S=JSON.parse(prior);
S.cards=[];
taskDone('extra');
stationCard('extra');
assert.equal(S.cards[0].left,0);
print('Sixteenth job, slots passed to starterNext (including this job):',S.cards[0].left);

TASKS.pop();
const index=TASKS.findIndex(t=>t[0]==='calib');
const [retired]=TASKS.splice(index,1);
S=JSON.parse(prior);
syncParts();
assert.equal(kisFittedCount(),5);
assert.ok(!batOwnOk());
print('Removing one job from original save:',kisFittedCount(),'fitted. Own deck eligible:',batOwnOk());
TASKS.splice(index,0,retired);
TASKS.find(t=>t[0]==='cargo')[0]='replacement';
S={room:'nav',kisFocus:'board',done:{replacement:true},parts:[]};
assert.equal(kisDirection('power'),'');
assert.equal(kisGoal().id,'launch');
assert.match(DO.console.use(),/still need to fit/);
print('Changed cargo ID only. Power direction:',JSON.stringify(kisDirection('power')),
      'Goal:',kisGoal().id,'Missing parts:',missing().length);
`, context);

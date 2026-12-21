// Exercise the guest invitations and log without a player or a browser save.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const source=['power/wires','power/swap/model','power/swap/crew','connected/circuit-model','connected/circuit','connected/allocation']
 .map(file=>fs.readFileSync(path.join(root,file+'.js'),'utf8')).join('\n');
let line,options,stopped=false;
const guest={s:{},leave:['Leave',()=>{}],say:(text,menu)=>{line=text;options=menu},tSay:text=>{line=text},
 panel:()=>{},mountSwap:()=>({stop:()=>{stopped=true}})};
const run=code=>vm.runInNewContext(code,guest);
run(source);
function invitation(code,label,expect){
 run(code);
 assert.match(line,expect);assert.equal(options[0][0],label);assert.equal(options[1][0],'Leave');
}
invitation('inspectCircuit()','Wire the lights',/Pilots.*land.*number/);
options[1][1]();assert.equal(guest.s.powerWires,null);
run('circuit=GMQBridge.create(GMQCircuit.fresh())');
invitation('inspectCircuit()','Keep wiring',/Pilots/);
run('circuit.solved=1');
invitation('inspectCircuit()','Keep wiring',/still dark/);
run('circuit.solved=2');
invitation('inspectCircuit()','Look back',/Both rows/);
invitation('inspectAllocation()','Help the robots',/same power/);
run(`for(const key of ['1','3','send','next','1','2','send','next','2','1','send'])GMQSwap.act(powerPlan,key)`);
invitation('inspectAllocation()','Back to Dot',/Dot/);
run('GMQRadio.act(radioCrew,"mission")');
invitation('inspectAllocation()','Radio crew',/five radios are off/);
options[0][1]();
run(`function radio(...keys){for(const k of keys)GMQRadio.act(radioCrew,k)}
radio("bot0","1","4","send","crew");powerBenchView.stop()`);
assert.equal(stopped,true);assert.match(line,/1 of 5 radios is on/);
run(`radio("bot1","1","1","send","crew","bot2","2","2","send","crew","bot3","2","3","send","crew","bot4","3","0","send","crew")`);
invitation('inspectAllocation()','Radio crew',/3 of 5 radios are on/);
run('radio("bot4","2","3","send","crew","bot3","1","8","send","crew")');
invitation('inspectAllocation()','Radio crew',/What will you send/);
run('radio("voice")');
invitation('inspectAllocation()','Look back',/Earth heard you/);
console.log('PASS first invitation, leave, saved rows, Dot, zero, one, two waiting lights, all ready, Earth reply and log');

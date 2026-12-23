const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),{execFileSync}=require('node:child_process');
const pages=JSON.parse(execFileSync('python',['-B','-c','import json,tess_script;print(json.dumps(tess_script.read_tess()))'],{cwd:__dirname}));
const T=vm.runInNewContext(fs.readFileSync(__dirname+'/tess-memory.js','utf8')+'\nTessMemory',{tessPages:pages});
const load=m=>T.restore(JSON.parse(JSON.stringify(m)));
function play(m,...ids){for(const id of ids)T.enter(m,id);return m}
function next(m,id,boot=''){return Array.from(T.choices(m,id,{boot}),c=>c[1])}
function resume(m,boot=''){
 const id=T.first(m,{boot});
 return id===124?next(m,id,boot):[id];
}
test('124 pages, one Goodbye per box, destinations defined and guarded for either boot state',()=>{
 assert.equal(Object.keys(pages).length,124);
 for(const id of Object.keys(pages).map(Number))for(const boot of ['','heard','told','found']){
   const m=play(T.restore(),1,id);
   const rows=T.choices(m,id,{boot});
   assert.equal(rows.filter(([label])=>label.startsWith('Goodbye')).length,1,id);
   assert.equal(new Set(rows.map(c=>c[0])).size,rows.length);
   for(const [label,to] of rows){
     assert.ok(to===null||pages[to],id);
     assert.doesNotMatch(label,/only if|left at|→/);
   }
 }
});
test('Switch at each countdown step and return twice. Preserve decisions, taps and letter',()=>{
 const early={1:39,2:39,3:4,4:113,5:113,6:115,7:115,8:90,9:9,10:10,11:90,12:117,13:13,14:15,15:15,16:118,
   39:39,40:115,41:115,42:115,43:113,44:113,45:113,46:46,47:118,48:116,49:115,50:116,51:115,52:52,53:53,54:90,55:90,56:90,57:118,58:47,59:115,60:115};
 for(const [raw,expect] of Object.entries(early)){
   const id=+raw,m=play(T.restore(),id);
   assert.ok(resume(m).includes(23));
   const n=load(play(m,23,24,25));
   assert.deepEqual(resume(n).slice(0,2),[expect,110],raw);
   const restored=load(play(n,expect));
   assert.ok(resume(restored).includes(110));
   assert.ok(resume(restored).includes(expect===4?113:expect===118?19:expect===47?118:expect),raw);
 }
});
test('Every pipe pause respects new boots and an unrelated flight in progress',()=>{
 for(const id of [22,23,24,25,26,27,28,29,30,31,32,33,61,62,63,64,65,66,67,73,91,110,111,112]){
   const m=load(play(T.restore(),1,id,13));
   for(const boot of ['','heard','told','found']){
     const ids=resume(m,boot);
     assert.equal(ids[0],13);
     assert.ok(pages[ids[1]],id);
     if(boot==='found')assert.ok([92,121,33,67].includes(ids[1]),id);
   }
 }
});
test('Lou’s report and Milo’s letter can both wait, without losing access to play',()=>{
 for(const [sent,reply,report,withBoot,without] of [[33,35,36,88,37],[67,69,70,89,71]]){
   const m=play(T.restore(),1,58,47,17,sent);
   T.move(m,'store','store');assert.equal(m.letter,'sent');
   T.move(m,'store','tunnel');assert.equal(m.letter,'arrived');
   play(m,reply);
   assert.equal(T.first(load(m),{boot:'found'}),report);
   play(m,report);assert.equal(T.first(m,{}),20);
   play(m,20);assert.deepEqual(resume(load(m),'found'),[20,report,95,null]);
   assert.ok(next(m,report).includes(without));assert.deepEqual(next(m,report,'found'),[withBoot,null]);
   play(m,withBoot,20,21);assert.deepEqual(resume(m,'found'),[75]);
 }
});
test('First see Lou, respect hearing the radio and recognise both boots only after return',()=>{
 const m=play(T.restore(),1,63);
 assert.ok(!next(m,63).includes(65));m.metLou=true;assert.ok(next(m,63).includes(65));
 play(m,65,66,67,68,69,70,71);
 assert.ok(!next(m,71).includes(74));assert.ok(next(m,71,'heard').includes(74));
 assert.ok(resume(m,'told').includes(106));assert.deepEqual(resume(m,'found'),[38]);
 play(m,38);assert.ok(!resume(m,'found').includes(38));
});
test('Interrupt all repeat flights at each choice without losing the letter or pipe',()=>{
 let routes=0;
 function walk(state,id){
   const m=load(play(state,id));
   assert.equal(m.draft,57);assert.equal(m.pipe,28);
   if(!m.trip){assert.equal(m.lastTrip,id);routes++;return}
   assert.deepEqual(resume(m),[118,111,id,null]);
   for(const to of next(m,id))if(to)walk(load(m),to);
 }
 walk(play(T.restore(),1,14,15,57,28),95);
 assert.equal(routes,14);
});
test('One named ship. Keep legacy ships. No gift before the pipe discovery if started',()=>{
 const legacy=T.restore({page:'seats',ship:true,name:'My Comet',detail:'duck'});
 assert.equal(legacy.name,'My Comet');assert.equal(T.first(legacy,{}),1);
 for(const id of [78,79,80]){
   const m=play(T.restore(),1,58,47,17,20,21,27);
   assert.ok(resume(m,'found').includes(92));
   play(m,92,93);assert.deepEqual(resume(m,'found'),[75]);
   play(m,75,76);assert.deepEqual(resume(load(m),'found'),[119]);
   play(m,119,id);assert.deepEqual(resume(load(m),'found'),[120]);
   assert.equal(m.name,pages[119].choices[id-78][0].slice(0,-1));
   assert.ok(!next(m,120).includes(83));play(m,120,82);
   T.move(m,'store','survey');assert.deepEqual(resume(m,'found'),[87]);
   play(m,87,83);assert.deepEqual(resume(m,'found'),[84]);
 }
});

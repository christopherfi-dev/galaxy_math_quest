// Read-only comparison of the pinned guest, with a disposable, in-memory older save.
// No live pilot, browser storage, account, or network is used.
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {createHash}=require('node:crypto');
const {runInNewContext}=require('node:vm');
const assert=require('node:assert/strict');
function guest(file){
 const bytes=readFileSync(join(__dirname,'../2026-12-21-card-draw',file));
 console.log(file,createHash('sha256').update(bytes).digest('hex'));
 return bytes.toString('utf8');
}
const first=guest('KIS-First-Day-Shield.html'),station=guest('KIS-Shield.html');
assert.equal(first.replaceAll('gmq-rehearsal-kis-arrival-01-','gmq-rehearsal-kis-connected-01-')
    .replaceAll('kis-arrival-story-01','kis-connected-story-01')===station,true);
console.log('Same program after normalising the two storage key prefixes.');
function section(start,end){
 const i=first.indexOf(start),j=first.indexOf(end,i);
 assert(i>=0&&j>i,start);
 return first.slice(i,j);
}
const {layout,names,jobs}=runInNewContext(section("const names={dock:",'const views={')+
  section('const layout={\n dock:', 'const decor={')+'\n;({layout,names,jobs})');
console.log('Room placements, separate from any claim about rewards');
for(const [id,[system,title]] of Object.entries(jobs)){
 const rooms=Object.keys(layout).filter(room=>Object.hasOwn(layout[room],id));
 assert.equal(rooms.length,1);
 console.log(id,title,system,names[rooms[0]]);
}
console.log(Object.keys(jobs).length,'jobs,',Object.keys(layout).length,'places,',new Set(Object.values(jobs).map(job=>job[0])).size,'systems');
// A production migration would need a deliberate adapter. Passing this old state
// unchanged to the guest illustrates the danger, not a supported import route.
const award=runInNewContext(section('function shieldAward(pilot,','if(typeof module')+'\nshieldAward');
const pilot={done:{calib:true,battle:true,grid:true},parts:['Shield'],pv:{},kisDraws:{Shield:{i:3,how:'draw'}}};
const bag=runInNewContext(section('function pvBag(', 'const pvPick = ')+'\npvBag',{S:pilot});
const course=award(pilot,bag,()=>{},()=>0.93);
console.log('Older deferred Shield:',pilot.kisDraws.Shield,'Guest reads:',course.state().choice);
console.log('Would raw handoff accept another draw?',course.choose('draw'),'Result',course.state().choice);
console.log('No account imported. Compare a real migration against the invariant that a reserved result must survive.');

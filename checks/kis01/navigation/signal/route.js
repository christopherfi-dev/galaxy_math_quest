// The log is always in Scout's order. The pilot works in reverse from KIS.
const GMQSignal=(()=>{
 const point=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isInteger(n)&&n>=0&&n<=10);
 const same=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1];
 const undo=([x,y],[a,b])=>[x-a,y-b];
 const day=d=>d.days.length-d.stops.length;
 const here=d=>d.stops.at(-1)||d.home;
 const move=d=>d.days[day(d)-1];
 const words=([x,y])=>[Math.abs(x)+(x<0?' left':' right'),Math.abs(y)+(y<0?' down':' up')];
 const pair=p=>'('+p.join(', ')+')';
 function walk(home,days){
   const track=[home];
   for(const step of [...days].reverse())track.push(undo(track.at(-1),step));
   return track;
 }
 function validChart(home,days){
   if(!point(home)||!Array.isArray(days)||![4,5].includes(days.length)||
      !days.every(s=>Array.isArray(s)&&s.length===2&&s.every(n=>Number.isInteger(n)&&Math.abs(n)>=1&&Math.abs(n)<=4)))return false;
   const t=walk(home,days);
   return t.every(p=>p.every(n=>n>=1&&n<=9))&&new Set(t.map(pair)).size===t.length&&
    [0,1].every(k=>days.some(m=>m[k]<0)&&days.some(m=>m[k]>0));
 }
 function blank(home,days){
   return {home,days,opened:false,stops:[],marks:[],entry:[null,null],field:0,tries:[],helps:[],observed:false,pilot:false};
 }
 // Reaching KIS was Scout's last move. The first clue therefore belongs to Day 4.
 const example=()=>blank([5,5],[[3,-3],[-2,-3],[-3,2],[2,1]]);
 function fresh(random=Math.random){
   const n=4+Math.floor(random()*2),pick=a=>a[Math.floor(random()*a.length)];
   const deltas=[-4,-3,-2,-1,1,2,3,4];
   for(let i=0;i<100;i++){
     const home=[pick([4,5,6]),pick([4,5,6])],days=[];
     let p=home;
     for(let j=0;j<n;j++){
       const m=p.map(k=>pick(deltas.filter(d=>k-d>=1&&k-d<=9&&(!j?Math.abs(d)<=2:true))));
       days.unshift(m);p=undo(p,m);
     }
     if(validChart(home,days)&&walk(home,days).slice(1).every(([x,y])=>x!==y))return blank(home,days);
   }
   return example();
 }
 function judge(pos,step,mark,entry){
   const goal=undo(pos,step);
   if(!mark)return 'Tap a crossing on the map.';
   if(entry.includes(null))return 'Enter both numbers. Across first, then up.';
   if(!same(mark,goal)){
     if(mark.some((v,k)=>v===pos[k]+step[k]))return 'That follows Scout. Go the other way to get back.';
     return 'Check the '+(mark[0]!==goal[0]?'left or right':'up or down')+' move from '+pair(pos)+'.';
   }
   if(!same(entry,goal))return same(entry,[goal[1],goal[0]])?
     'Your mark is right. Write across first, then up.':
     'Your mark is right. Check the '+(entry[0]!==goal[0]?'across':'up')+' number.';
   return '';
 }
 function act(d,action,v){
   if(action==='open'){d.opened=true;return}
   if(!d.opened)return;
   const k=day(d);
   if(!k){
     if(action==='aim')d.observed=true;
     if(action==='window'&&d.observed)d.pilot=true;
     return;
   }
   if(action==='mark'&&point(v)&&!same(v,d.marks.at(-1))){
     d.marks.push(v);
     if(d.marks.length>25)d.marks.shift();
   }
   if(action==='undo')d.marks.pop();
   if(action==='field'&&(v===0||v===1))d.field=v;
   if(action==='value'&&Number.isInteger(v)&&v>=0&&v<=10){
     d.entry[d.field]=v;
     if(!d.field)d.field=1;
   }
   if(action==='clear')d.entry[d.field]=null;
   if(action==='help'&&!d.helps.includes(k))d.helps.push(k);
   if(action!=='check')return;
   const mark=d.marks.at(-1);
   const msg=judge(here(d),move(d),mark,d.entry);
   if(mark&&!d.entry.includes(null)){
     d.tries.push({day:k,mark,entry:[...d.entry],helped:d.helps.includes(k),correct:!msg});
   }
   if(msg)return msg;
   d.stops.push(mark);d.entry=[null,null];d.marks=[];d.field=0;
 }
 // Replay actual submitted pairs and marks. No independent "solved" switch.
 function restore(raw){
   if(!raw||!validChart(raw.home,raw.days)||![raw.stops,raw.marks,raw.tries,raw.helps].every(Array.isArray)||
     !raw.marks.every(point)||raw.marks.length>25||![0,1].includes(raw.field)||
     !Array.isArray(raw.entry)||raw.entry.length!==2||raw.entry.some(n=>n!==null&&(!Number.isInteger(n)||n<0||n>10)))return null;
   // The earlier camera trial used the same flight log. Keep the child's
   // work, introduce Scout on next open and leave the telescope unexplored.
   if(typeof raw.received==='boolean'&&typeof raw.blue==='boolean'&&raw.observed===undefined)
     raw={...raw,opened:false,observed:false,pilot:false};
   const d=blank(raw.home,raw.days);
   if(raw.opened||raw.tries.length||raw.marks.length||raw.helps.length||raw.entry.some(v=>v!==null)||raw.field)act(d,'open');
   for(const a of raw.tries){
     if(!a||!day(d)||!point(a.mark)||!point(a.entry)||a.day!==day(d)||!d.opened)return null;
     if(a.helped)act(d,'help');
     act(d,'mark',a.mark);d.entry=[...a.entry];act(d,'check');
   }
   if(raw.helps.includes(day(d)))act(d,'help');
   if(d.opened&&day(d)){
     d.entry=[...raw.entry];d.field=raw.field;d.marks=[...raw.marks];
   }
   if(raw.opened===false)d.opened=false;
   if(raw.observed)act(d,'aim');
   if(raw.pilot)act(d,'window');
   return Object.keys(d).every(k=>JSON.stringify(d[k])===JSON.stringify(raw[k]))?d:null;
 }
 return {day,here,move,words,pair,validChart,example,fresh,act,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQSignal;

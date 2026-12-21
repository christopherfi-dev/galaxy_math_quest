// Each signal gives a position on the same chart. Always measure from zero.
const GMQSignal=(()=>{
 const point=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isInteger(n)&&n>=0&&n<=10);
 const same=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[1]===b[1];
 const pair=p=>'('+p.join(', ')+')';
 const remaining=d=>d.signals.length-d.stops.length;
 const goal=d=>d.signals[d.stops.length];
 const assisted=d=>d.helps.includes(d.stops.length);
 const guided=d=>d.stops.length<2||assisted(d);
 function valid(points){
   return Array.isArray(points)&&[4,5].includes(points.length)&&points.every(p=>point(p)&&p.every(v=>v>0&&v<10))&&
     new Set(points.map(pair)).size===points.length;
 }
 function blank(signals){
   return {version:2,story:'missing',signals,opened:false,stops:[],waiting:false,across:false,miss:null,helps:[],events:[]};
 }
 const example=()=>blank([[3,2],[8,3],[4,6],[7,9]]);
 function fresh(random=Math.random){
   const pick=(a,n)=>a+Math.floor(random()*n);
   // Alternate sides so consecutive signals are separated and the trail is readable.
   const pts=[[pick(2,2),pick(1,2)],[pick(7,3),pick(2,2)],[pick(2,3),pick(5,2)],[pick(7,2),9]];
   if(random()>.5)pts.splice(3,0,[pick(1,2),pick(8,2)]);
   return blank(pts);
 }
 function act(d,a,v){
   if(a==='open'){d.opened=true;return}
   if(!d.opened||!remaining(d))return;
   if(d.waiting){
     if(a==='next'){d.waiting=false;d.events.push('next')}
     return;
   }
   const [x,y]=goal(d);
   if(a==='help'&&!assisted(d)){
     d.helps.push(d.stops.length);d.miss=null;d.events.push('help');return;
   }
   if(a==='undo'&&(d.across||d.miss)){
     if(!d.miss)d.across=false;
     d.miss=null;d.events.push('undo');return;
   }
   if(a!=='tap'||!point(v))return;
   d.events.push([...v]);
   if(same(v,[x,y])){
     d.stops.push([...v]);d.across=false;d.miss=null;d.waiting=remaining(d)>0;return;
   }
   // The bottom numbers are real controls. A correct column stays on during retries.
   if(v[0]===x)d.across=true;
   d.miss=same(v,[x,0])?null:[...v];
 }
 function feedback(d){
   if(!d.miss)return '';
   const [x,y]=goal(d),[a,b]=d.miss;
   if(a!==x&&d.across)return 'Stay on the blue line above '+x+'.';
   if(a!==x&&a===y&&b===x)return 'You found '+a+' across and '+b+' up. Start with '+x+' across.';
   if(a!==x)return 'You tapped '+a+' across. Look for '+x+' across.';
   return 'You went '+b+' up. Count up from the bottom of the blue line.';
 }
 function migrate(old){
   if(!point(old.home)||!Array.isArray(old.days)||![4,5].includes(old.days.length)||
      !old.days.every(s=>Array.isArray(s)&&s.length===2&&s.every(n=>Number.isInteger(n)&&Math.abs(n)>=1&&Math.abs(n)<=4))||
      !Array.isArray(old.stops)||!Array.isArray(old.tries))return null;
   let [x,y]=old.home;
   const points=[...old.days].reverse().map(([a,b])=>[x-=a,y-=b]);
   if(!valid(points)||old.stops.length>points.length)return null;
   const wins=old.tries.filter(t=>t&&t.correct);
   if(wins.length!==old.stops.length||!wins.every((t,i)=>t.day===points.length-i&&same(points[i],old.stops[i])&&
     same(points[i],t.mark)&&same(points[i],t.entry)))return null;
   const d=old.stops.length?blank(points):example();
   // Restore confirmed crossings only. Keep the old keypad draft separately,
   // never turn a wrong tap or a pair of typed numbers into a new signal.
   d.opened=true;
   for(const p of old.stops){act(d,'tap',p);act(d,'next')}
   if(!old.stops.length)d.opened=false;
   const mark=Array.isArray(old.marks)?old.marks.at(-1):null;
   if(Array.isArray(old.entry)&&(point(mark)||old.entry.some(v=>v!==null))){
     d.previous={mark:point(mark)?mark:null,entry:old.entry};
   }
   return d;
 }
 function restore(raw){
   if(!raw||typeof raw!=='object')return null;
   if(!raw.version)return migrate(raw);
   if(raw.version!==2||!valid(raw.signals)||!Array.isArray(raw.events))return null;
   const d=blank(raw.signals);
   if(raw.opened)act(d,'open');
   for(const e of raw.events)Array.isArray(e)?act(d,'tap',e):act(d,e);
   if(raw.previous&&(!raw.previous.mark||point(raw.previous.mark))&&Array.isArray(raw.previous.entry)&&
      raw.previous.entry.length===2&&raw.previous.entry.every(n=>n===null||(Number.isInteger(n)&&n>=0&&n<=10)))
     d.previous={mark:raw.previous.mark,entry:raw.previous.entry};
   return Object.keys(d).every(k=>JSON.stringify(d[k])===JSON.stringify(raw[k]))?d:null;
 }
 return {pair,remaining,goal,guided,assisted,feedback,act,fresh,example,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQSignal;

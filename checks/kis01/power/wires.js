// The digit socket is the source, the pad marked with its value the destination.
// A wire stores both ends. Picking the right set of plugs is insufficient.
const GMQWires=(()=>{
 const digits=b=>[...String(b.n)].map(Number);
 const values=b=>digits(b).map((n,i,a)=>n*10**(a.length-i-1));
 const match=(b,links=b.links)=>values(b).filter((n,i)=>links[i]===n).length;
 const complete=b=>match(b)===b.links.length;
 function board(n,labels){
   return {n,labels,links:digits({n}).map(()=>null),pending:null,helped:false,attempts:[],powered:false,parked:[]};
 }
 // Clockwise from the upper left edge of the 2023 drawing. The optional
 // extension has twelve contacts and adds thousands.
 const example=()=>board(634,[4,60,30,600,40,400,6,300,3]);
 const challenge=()=>board(1432,[40,1000,2,4000,20,300,30,100,4,400,3,200]);
 const key=(b,end)=>Number.isInteger(end)&&(end<0?-end<=b.links.length:b.labels.includes(end));
 const used=(b,end)=>end<0?b.links[-end-1]!==null:b.links.includes(end);
 const index=(b,end)=>end<0?-end-1:b.links.indexOf(end);
 const occupied=b=>'That end has a wire. Tap '+(b.pending<0?'digit '+digits(b)[-b.pending-1]:'value '+b.pending.toLocaleString('en-US'))+' again to cancel.';
 function tap(b,end){
   if(b.powered||!key(b,end))return;
   if(used(b,end)){
     if(b.pending!==null)return occupied(b);
     b.links[index(b,end)]=null;return;
   }
   if(b.pending===end){b.pending=null;return}
   if(b.pending===null||Math.sign(b.pending)===Math.sign(end)){b.pending=end;return}
   const n=Math.max(end,b.pending),i=-Math.min(end,b.pending)-1;
   b.links[i]=n;b.parked=b.parked.filter(v=>v!==n);b.pending=null;
 }
 function join(b,a,z){
   if(b.powered||!key(b,a)||!key(b,z)||Math.sign(a)===Math.sign(z))return;
   if(used(b,a)||used(b,z))return b.pending!==null?occupied(b):'Tap a connected end to unplug it first.';
   b.pending=a;return tap(b,z);
 }
 function test(b){
   if(b.powered)return;
   if(b.links.includes(null))return 'Connect every digit first.';
   b.attempts.push({links:b.links.slice(),helped:b.helped});
   b.powered=complete(b);
   if(!b.powered)return match(b)+' of '+b.links.length+' correct. What is each digit worth in its place?';
 }
 function valid(b){
   if(!b||!Number.isInteger(b.n)||!(/^[1-9]{3}$/.test(String(b.n))||b.n===1432))return false;
   const ds=digits(b),len=ds.length;
   if(new Set(ds).size!==len||!Array.isArray(b.labels)||b.labels.length!==3*len||
      new Set(b.labels).size!==3*len||!values(b).every(n=>b.labels.includes(n))||
      !b.labels.every(n=>ds.some(d=>ds.some((_,i)=>d*10**i===n))))return false;
   function good(a){
     return Array.isArray(a)&&a.length===len&&a.every(n=>n===null||b.labels.includes(n))&&
       new Set(a.filter(Boolean)).size===a.filter(Boolean).length;
   }
   if(!good(b.links)||!Array.isArray(b.parked)||!b.parked.every(v=>b.labels.includes(v)&&!b.links.includes(v))||
      (b.pending!==null&&(!key(b,b.pending)||used(b,b.pending)))||
      typeof b.powered!=='boolean'||typeof b.helped!=='boolean'||!Array.isArray(b.attempts))return false;
   if(b.powered&&(!b.attempts.length||!complete(b)))return false;
   return b.attempts.every((a,i)=>a&&good(a.links)&&!a.links.includes(null)&&typeof a.helped==='boolean'&&
     (!a.helped||b.helped)&&(match(b,a.links)===len)===(b.powered&&i===b.attempts.length-1));
 }
 return {board,example,challenge,digits,values,match,complete,tap,join,test,valid};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQWires;

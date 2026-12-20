// Each block has one home. The supply is always the complement of the trays.
const GMQAllocation=(()=>{
 const systems=['Engine','Navigation','Shield','Weapons'];
 const targets=[1237,1193,1097,933],stock=[2,22,24,20],units=[1000,100,10,1];
 const fmt=n=>n.toLocaleString('en-US');
 const valid=(n,lo,hi)=>Number.isInteger(n)&&lo<=n&&n<=hi;
 const fresh=()=>({v:1,trays:systems.map(()=>[0,0,0,0]),row:-1,qty:1,pilot:1,moves:[],reports:[],misses:0,done:false,lesson:[5,0]});
 const left=d=>stock.map((n,k)=>n-d.trays.reduce((s,r)=>s+r[k],0));
 const value=r=>r.reduce((s,n,k)=>s+units[k]*n,0);
 const judge=d=>d.trays.map((r,i)=>Math.sign(value(r)-targets[i]));
 const exchange=d=>d.trays.findIndex((r,i)=>targets[i]>=1000&&r[0]===0);
 function step(d,type,r,k){
   if(d.done)return;
   if(type==='pick'&&valid(r,0,3))d.row=r;
   if(type==='qty'&&valid(r,1,24))d.qty=r;
   if(type==='pass')d.pilot=3-d.pilot;
   if(type==='undo'){
     const last=d.moves.pop();
     if(last){
       const [who,i,j,n]=last;
       d.trays[i][j]-=n;d.row=i;d.reports=[];
       return 'Undid Pilot '+who+'’s move.';
     }
   }
   if(type==='move'&&valid(r,-1,3)&&valid(k,0,3)){
     const put=r===-1,i=put?d.row:r;
     if(i<0)return 'Tap a system name first.';
     const have=put?left(d)[k]:d.trays[i][k];
     if(!have)return put?'That pile is empty. Try a different block.':'No blocks here. Choose a pile at the top.';
     if(have<d.qty)return 'Too few blocks here. Move fewer at a time.';
     const n=put?d.qty:-d.qty;
     d.trays[i][k]+=n;d.moves.push([d.pilot,i,k,n]);d.row=i;
     if(d.reports.length)d.reports[i]=null;
   }
   if(type==='clear'){
     d.trays=fresh().trays;d.moves=[];d.row=-1;d.reports=[];d.qty=1;
   }
   if(type==='send'){
     if(!d.moves.length)return 'Choose a system and give it some blocks.';
     d.reports=judge(d);
     if(d.reports.every(n=>n===0)){d.done=true;d.row=-1;return}
     d.misses++;
     // Keep the pilot on the row they just tried. If that one is
     // ready, first show where they can release a surplus.
     const i=d.reports[d.row]?d.row:d.reports.includes(1)?d.reports.indexOf(1):d.reports.indexOf(-1);
     d.row=i;
     return d.reports[i]<0?'Add more power to '+systems[i]+'.':'Too much power for '+systems[i]+'. Put some back.';
   }
   if(type==='gem'&&[0,1].includes(r)){
     if(d.lesson[0]<10&&r)return 'First make 1,000 with bags of 100.';
     if(d.lesson[r]>=(r?4:10))return 'You have enough of those bags.';
     d.lesson[r]++;
   }
 }
 function restore(raw){
   if(!raw||raw.v!==1||!Array.isArray(raw.moves)||!valid(raw.row,-1,3)||
      !valid(raw.qty,1,24)||!valid(raw.pilot,1,2)||!valid(raw.misses,0,Number.MAX_SAFE_INTEGER))return null;
   const d=fresh();
   for(const a of raw.moves){
     if(!Array.isArray(a)||a.length!==4)return null;
     const [pilot,i,k,n]=a;
     if(!valid(pilot,1,2)||!valid(i,0,3)||!valid(k,0,3)||!valid(Math.abs(n),1,24))return null;
     d.pilot=pilot;d.qty=Math.abs(n);d.row=i;
     if(step(d,'move',n>0?-1:i,k))return null;
   }
   if(JSON.stringify(d.trays)!==JSON.stringify(raw.trays))return null;
   const checks=judge(d),l=raw.lesson;
   if(typeof raw.done!=='boolean'||(raw.done&&checks.some(Boolean))||
     !Array.isArray(raw.reports)||![0,4].includes(raw.reports.length)||
     raw.reports.some((x,i)=>x!==null&&x!==checks[i])||
     !Array.isArray(l)||l.length!==2||!valid(l[0],5,10)||!valid(l[1],0,l[0]===10?4:0))return null;
   for(const key of ['row','qty','pilot','reports','misses','lesson','done'])d[key]=raw[key];
   if(d.done){d.reports=checks;d.row=-1}
   return d;
 }
 return {systems,targets,stock,units,fmt,fresh,left,value,judge,exchange,step,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQAllocation;

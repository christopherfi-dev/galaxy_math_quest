// A single five-section shield. Its battery and the repair supply are
// separate. Only an even charge of exactly 95 can restore the shuttle.
const ShuttleRepair=(()=>{
 const start=[14,12,8,14,12], sections=start.length, full=95;
 const sum=values=>values.reduce((a,b)=>a+b,0);
 const left=sum(start), limit=full/sections, missing=full-left;
 const fresh=(offset=0)=>({
   version:1,phase:'find',levels:start.map((_,i)=>start[(i+offset)%sections]),
   from:null,moves:[],digits:'',reserve:0,notice:''
 });
 const index=i=>Number.isInteger(i)&&i>=0&&i<sections;
 const complete=m=>['fixed','tested'].includes(m.phase);
 const balanced=m=>m.levels.every(n=>n===left/sections);
 const entry=m=>m.phase==='order'||m.phase==='share';
 function restore(data){
   if(!data||data.version!==1||!['find','balance','order','share','fixed','tested'].includes(data.phase))return fresh();
   const m={...fresh(),...data};
   if(!Array.isArray(m.levels)||m.levels.length!==sections||
       !m.levels.every(n=>Number.isInteger(n)&&n>=0&&n<=limit)||
       sum(m.levels)!==(complete(m)?full:left)||
       (m.phase==='find'&&[...m.levels].sort().join()!==[...start].sort().join())||
       (entry(m)&&!balanced(m))||m.reserve!==(m.phase==='share'?missing:0))return fresh();
   m.levels=m.levels.slice();
   m.moves=m.phase==='balance'&&Array.isArray(m.moves)?m.moves.filter(p=>Array.isArray(p)&&p.length===2&&p.every(index)).slice(-60):[];
   if(m.phase!=='balance'||!index(m.from)||!m.levels[m.from])m.from=null;
   if(!entry(m)||typeof m.digits!=='string'||!/^\d{0,2}$/.test(m.digits))m.digits='';
   if(typeof m.notice!=='string')m.notice='';
   return m;
 }
 function fail(m,line){m.notice=line}
 function touch(m,i){
   if(!index(i))return;
   const a=m.levels;
   if(m.phase==='find'){
     if(a[i]!==Math.min(...a))return fail(m,'That section has '+a[i]+'. Find a smaller number.');
     m.phase='balance';m.notice='';return;
   }
   if(m.phase!=='balance')return;
   m.notice='';
   if(m.from===null){
     if(a[i]===0)return fail(m,'There is no energy here. Choose another section.');
     m.from=i;return;
   }
   const j=m.from;
   if(j===i){m.from=null;return}
   if(a[i]>=limit)return fail(m,'This section is full. Pick a different one.');
   a[j]--;a[i]++;m.from=null;
   m.moves.push([j,i]);
   if(m.moves.length>60)m.moves.shift();
   if(balanced(m)){
     m.phase='order';m.moves=[];
   }
 }
 function undo(m){
   if(m.phase!=='balance')return;
   m.notice='';
   if(m.from!==null){m.from=null;return}
   const move=m.moves.pop();
   if(!move)return;
   const [a,b]=move;
   if(m.levels[a]<limit&&m.levels[b]>0){m.levels[a]++;m.levels[b]--}
 }
 function key(m,k){
   if(!entry(m))return;
   if(k==='clear')m.digits='';
   else if(k==='back')m.digits=m.digits.slice(0,-1);
   else if(/^\d$/.test(k)){
     if(m.notice||m.digits.length>=2||m.digits==='0')m.digits='';
     m.digits+=k;
   }else return;
   m.notice='';
 }
 function submit(m){
   if(!entry(m))return;
   if(m.digits==='')return fail(m,'Choose a number first.');
   const n=Number(m.digits);
   if(m.phase==='order'){
     const total=left+n;
     if(total!==full)return fail(m,'That makes '+total+'. '+(total<full?'You need more.':'That is too much.'));
     m.reserve=n;m.phase='share';
   }else{
     const cost=n*sections;
     if(cost!==m.reserve){
       if(n===limit)return fail(m,'19 is full. You have 12. How much do you add?');
       return fail(m,cost<m.reserve?'That uses '+cost+'. You still have '+(m.reserve-cost)+'.':
         'That takes '+cost+'. You only have '+m.reserve+'.');
     }
     m.levels=m.levels.map(a=>a+n);
     m.reserve=0;m.phase='fixed';
   }
   m.digits='';m.notice='';
 }
 function test(m){if(complete(m))m.phase='tested'}
 return {fresh,restore,complete,entry,touch,undo,key,submit,test,sum,left,full,limit,sections,missing};
})();
if(typeof module==='object'&&module.exports)module.exports=ShuttleRepair;

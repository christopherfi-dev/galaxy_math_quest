// A single five-section shield. Its battery and the repair supply are
// separate. Every repair needs four transfers and a two-digit energy order.
const ShuttleRepair=(()=>{
 // The first pair also describes version 1 saves without explicit totals.
 const plans=[[60,95],[55,85],[65,85],[50,85],[65,95],[55,75]];
 const damage=[2,0,-4,2,0], sections=damage.length;
 const sum=values=>values.reduce((a,b)=>a+b,0);
 const fresh=(offset=0,[left,full]=plans[0])=>({
   version:1,left,full,phase:'find',
   levels:damage.map((_,i)=>left/sections+damage[(i+offset)%sections]),
   from:null,moves:[],digits:'',reserve:0,notice:'',
   method:'choose',groups:Array(sections).fill(0),take:false
 });
 function newGuest(random=Math.random){
   return fresh(Math.floor(random()*sections),plans[Math.floor(random()*plans.length)]);
 }
 const index=i=>Number.isInteger(i)&&i>=0&&i<sections;
 const complete=m=>['fixed','tested'].includes(m.phase);
 const balanced=m=>m.levels.every(n=>n===m.left/sections);
 const entry=m=>m.phase==='order'||(m.phase==='share'&&m.method==='number');
 // Both methods plan the same delivery. The shield keeps its charge until Send.
 const remaining=m=>m.reserve-sum(m.groups);
 const ready=m=>m.phase==='share'&&remaining(m)===0&&m.groups.every(n=>n===m.groups[0]);
 const fewest=n=>'That section has '+n+' units. Which has the fewest?';
 const compare='Do the amounts you added match? Check the five plus signs.';
 function method(m,which){
   if(m.phase!=='share'||!['tap','number'].includes(which))return;
   m.method=which;m.take=false;m.notice='';
 }
 function taking(m){
   if(m.phase==='share'&&m.method==='tap'&&sum(m.groups)){
     m.take=!m.take;m.notice='';
   }
 }
 function place(m,i){
   if(m.method==='number')return;
   m.method='tap';m.notice='';
   if(m.take){
     if(!m.groups[i])return fail(m,'Pick a section with a gold dot.');
     m.groups[i]--;m.take=false;
   }else if(remaining(m)>0)m.groups[i]++;
   else if(!ready(m))fail(m,'Use “Take 1 back” to move a dot.');
 }
 function restore(data){
   if(!data||data.version!==1||!['find','balance','report','radio','order','share','fixed','tested'].includes(data.phase))return fresh();
   const m={...fresh(),...data};
   const {left,full}=m;
   if(!plans.some(([a,b])=>a===left&&b===full))return fresh();
   const limit=full/sections, missing=full-left;
   const start=fresh(0,[left,full]).levels;
   if(!Array.isArray(m.levels)||m.levels.length!==sections||
       !m.levels.every(n=>Number.isInteger(n)&&n>=0&&n<=limit)||
       sum(m.levels)!==(complete(m)?full:left)||
       (m.phase==='find'&&[...m.levels].sort().join()!==[...start].sort().join())||
       (['report','radio','order','share'].includes(m.phase)&&!balanced(m))||m.reserve!==(m.phase==='share'?missing:0))return fresh();
   m.levels=m.levels.slice();
   m.moves=m.phase==='balance'&&Array.isArray(m.moves)?m.moves.filter(p=>Array.isArray(p)&&p.length===2&&p.every(index)).slice(-60):[];
   if(m.phase!=='balance'||!index(m.from)||!m.levels[m.from])m.from=null;
   if(!['order','share'].includes(m.phase)||typeof m.digits!=='string'||!/^\d{0,2}$/.test(m.digits))m.digits='';
   if(m.phase==='share'){
     // A saved entry in the original keypad-only build must still be visible.
     if(!['choose','tap','number'].includes(data.method))m.method=m.digits?'number':'choose';
     if(!Array.isArray(m.groups)||m.groups.length!==sections||
         !m.groups.every(n=>Number.isInteger(n)&&n>=0)||remaining(m)<0)m.groups=fresh().groups;
     else m.groups=m.groups.slice();
     m.take=m.method==='tap'&&m.take===true&&sum(m.groups)>0;
   }else{m.method='choose';m.groups=fresh().groups;m.take=false}
   if(typeof m.notice!=='string')m.notice='';
   if(m.phase==='find')m.notice=m.notice.replace(/^That section has (\d+)\. Find a smaller number\.$/,(_,n)=>fewest(n));
   if(m.notice==='Check the gold numbers. They need to match.')m.notice=compare;
   return m;
 }
 function fail(m,line){m.notice=line}
 function touch(m,i){
   if(!index(i))return;
   if(m.phase==='share')return place(m,i);
   const a=m.levels;
   if(m.phase==='find'){
     if(a[i]!==Math.min(...a))return fail(m,fewest(a[i]));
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
   if(a[i]>=m.full/sections)return fail(m,'This section is full. Pick a different one.');
   a[j]--;a[i]++;m.from=null;
   m.moves.push([j,i]);
   if(m.moves.length>60)m.moves.shift();
   if(balanced(m)){
     m.phase='report';m.moves=[];
   }
 }
 // Only a deliberate call starts the power request. No credit at the break.
 function radio(m){
   if(m.phase==='report')m.phase='radio';
   else if(m.phase==='radio')m.phase='order';
 }
 function undo(m){
   if(m.phase!=='balance')return;
   m.notice='';
   if(m.from!==null){m.from=null;return}
   const move=m.moves.pop();
   if(!move)return;
   const [a,b]=move;
   if(m.levels[a]<m.full/sections&&m.levels[b]>0){m.levels[a]++;m.levels[b]--}
 }
 function key(m,k){
   if(m.phase==='share'&&m.method==='choose'&&/^\d$/.test(k))method(m,'number');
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
   if(m.phase==='share'&&m.method==='tap'){
     if(remaining(m)>0)return fail(m,'You have '+remaining(m)+' left to share.');
     if(!ready(m))return fail(m,compare);
     return deliver(m,m.groups[0]);
   }
   if(!entry(m))return;
   if(m.digits==='')return fail(m,'Choose a number first.');
   const n=Number(m.digits), {left,full}=m, limit=full/sections;
   if(m.phase==='order'){
     const total=left+n;
     if(total!==full)return fail(m,'That makes '+total+'. '+(total<full?'You need more.':'That is too much.'));
     m.reserve=n;m.phase='share';
   }else{
     const cost=n*sections;
     if(cost!==m.reserve){
       if(n===limit)return fail(m,limit+' is full. You have '+left/sections+'. How much do you add?');
       return fail(m,cost<m.reserve?'That uses '+cost+'. You still have '+(m.reserve-cost)+'.':
         'That takes '+cost+'. You only have '+m.reserve+'.');
     }
     return deliver(m,n);
   }
   m.digits='';m.notice='';
 }
 function deliver(m,n){
   m.levels=m.levels.map(a=>a+n);
   m.reserve=0;m.phase='fixed';m.notice='';m.digits='';
   m.groups=fresh().groups;m.take=false;m.method='choose';
 }
 function test(m){if(complete(m))m.phase='tested'}
 return {fresh,restore,complete,entry,touch,radio,undo,key,submit,test,sum,newGuest,sections,
         remaining,ready,method,taking};
})();
if(typeof module==='object'&&module.exports)module.exports=ShuttleRepair;

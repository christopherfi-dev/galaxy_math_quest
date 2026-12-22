// The loose cells belong to D. A plan can move them, never create more.
const BackupGrid=(()=>{
 const active=3;
 // The four rows must share evenly among three. Start with either
 // three or six per row, then ask for the next harder plan.
 const jobs=[3,6,9].map(base=>{
   const total=(active+1)*base,each=total/active;
   return {base,total,each,gain:each-base};
 });
 const spec=m=>jobs[(m.job===1?1:0)+(m.variant===1?1:0)];
 const draw=(random=Math.random)=>fresh(0,random()<.5?0:1);
 const fresh=(job=0,variant=0)=>({variant:variant===1?1:0,job:job===1?1:0,step:0,digits:'',moves:[],method:'choose',notice:'',replace:false});
 // Only a completed test leads to the independent cargo job. Keep the
 // same state object in the guest save and the open control panel.
 function next(m){
   if(m.job!==0||m.step!==3)return false;
   Object.assign(m,fresh(1,m.variant));return true;
 }
 const distribution=m=>Array.from({length:spec(m).base},(_,i)=>i%active);
 const valid=i=>Number.isInteger(i)&&i>=0&&i<active;
 function restore(raw){
   const m=fresh(0,raw?.variant);
   if(!raw||!Number.isInteger(raw.step)||raw.step<0||raw.step>3)return m;
   // Older saves contain just the original ship, including its completed state.
   m.job=raw.job===1?1:0;
   const {base}=spec(m);
   m.step=raw.step;
   if(m.step!==3&&typeof raw.digits==='string'&&/^\d{0,3}$/.test(raw.digits))m.digits=raw.digits;
   if(m.step===1){
     if(Array.isArray(raw.moves))m.moves=raw.moves.filter(valid).slice(0,base);
     // The earlier desk recorded both drafts at once.
     m.method=['number','tap'].includes(raw.method)?raw.method:
       m.moves.length?'tap':m.digits?'number':'choose';
   }
   if(m.step>=2)m.moves=distribution(m);
   if(m.step===2&&Number(m.digits)>4)m.digits='';
   m.replace=raw.replace===true&&m.step<2;
   if(m.step!==3&&typeof raw.notice==='string')m.notice=raw.notice;
   if(m.notice==='One row has more. Undo a move and try again.'||
      m.notice==='That counts the extra cell. Count the blue ones too.')m.notice=issue(m);
   return m;
 }
 const showMoves=m=>m.step>=2||m.method==='tap';
 const count=(m,i)=>spec(m).base+(showMoves(m)?m.moves.filter(n=>n===i).length:0);
 const loose=m=>m.step===1?spec(m).base-(showMoves(m)?m.moves.length:0):0;
 function method(m,kind){
   if(m.step!==1||!['number','tap'].includes(kind))return;
   m.method=kind;m.notice='';
 }
 function move(m,i){
   if(m.step!==1||m.method==='number'||!valid(i))return;
   method(m,'tap');
   if(!loose(m)){m.notice='D is empty. Use Undo to move one back.';return}
   m.moves.push(i);
 }
 function undo(m){
   if(m.step!==1||m.method!=='tap')return;
   m.moves.pop();m.notice='';
 }
 function key(m,k){
   if(m.step===3||m.step===1&&m.method!=='number')return;
   if(k==='back')m.digits=m.digits.slice(0,-1);
   else if(k==='clear')m.digits='';
   else if(typeof k==='string'&&/^\d$/.test(k)){
     if(m.step===2&&Number(k)>4)return;
     if(m.step===2||m.replace||m.digits.length>=2||m.digits==='0')m.digits='';
     m.digits+=k;
   }else return;
   m.notice='';m.replace=false;
 }
 function issue(m){
   const {base,total,each,gain}=spec(m);
   if(m.step===1&&m.method==='choose')return 'Choose how to share the cells.';
   if(m.step===1&&m.method==='tap'){
     if(loose(m))return 'Move the gold cells from D first.';
     if([0,1,2].some(i=>count(m,i)!==each))return 'The rows are uneven. Use Undo as many times as you need.';
     return '';
   }
   if(!m.digits)return m.step===2?'Choose a number on the dial.':'Choose a number first.';
   const n=Number(m.digits);
   if(m.step===0&&n!==total){
     if(n===base)return 'That counts one row. Count all four rows.';
     if(n===active+1)return 'Four rows. How many cells are in each?';
     return n<total?'There are more cells. Count each row.':'Too many. Count each cell once.';
   }
   if(m.step===1&&n!==each){
     if(m.job===1){
       if(n===total)return 'That is the whole shield. How many in one row?';
       if(n===base)return 'That leaves D’s cells unused. Try again.';
       return n<each?'Some cells are left over.':'The ship needs more cells for that plan.';
     }
     if(n===gain)return 'Include the blue cells and the extra cells. How many in one row?';
     if(n===total)return 'That is the whole shield. How many in one row?';
     if(n>total)return 'That is more than the whole shield has.';
     return n*active<total?'That uses '+n*active+' cells. Use all '+total+'.':'That needs '+n*active+' cells. You have '+total+'.';
   }
   if(m.step===2&&n!==gain){
     if(m.job===1)return n<gain?'That adds too few cells. Compare the rows.':'That adds too many. Compare the rows.';
     if(n===each)return each+' is the new total for A. Count only the extra cells.';
     if(n===base)return base+' is what A had before. What did A gain?';
     return n<gain?'Look for the cells that were added.':'That adds too many. Match the blue cells.';
   }
   return '';
 }
 function submit(m){
   if(m.step===3)return;
   m.notice=issue(m);
   if(m.notice){
     // Preserve a rejected attempt for inspection across method changes.
     // The next digit starts a fresh attempt, unless the child edits it first.
     if(m.step===0||m.method==='number')m.replace=true;
     return;
   }
   m.replace=false;
   if(m.step===1&&m.method==='number')m.moves=distribution(m);
   m.step++;m.digits='';m.method='choose';
 }
 return {draw,fresh,restore,method,move,undo,key,submit,count,loose,spec,next,active};
})();
if(typeof module==='object'&&module.exports)module.exports=BackupGrid;

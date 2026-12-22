// A wave is cleared when the shield is tested. The child decides when to
// leave that result. The final projector inherits the previous shape.
const AsteroidField=(()=>{
 // Keep each sequence stable for saved drafts. The last two waves use
 // the same cells in different shapes. Sequence zero predates variants.
 const sets=[
   [[4,3],[3,2],[6,5],[3,10]],
   [[5,3],[4,2],[6,4],[3,8]],
   [[4,5],[2,5],[7,4],[4,7]],
   [[5,2],[3,4],[4,5],[2,10]]
 ].map(set=>set.map(([rows,width])=>({rows,width})));
 const waves=sets[0];
 const sequence=m=>Number.isInteger(m?.variant)&&sets[m.variant]||waves;
 const draw=(random=Math.random)=>restore({variant:Math.floor(random()*sets.length)});
 const last=waves.length-1, previous=waves[last-1], limit={rows:7,width:12};
 const cells=f=>f.rows*f.width;
 const mode=m=>m.step===waves.length?'safe':m.review?'held':m.step===last?'fit':'count';
 const field=m=>sequence(m)[mode(m)==='held'||mode(m)==='safe'?m.step-1:m.step];
 function restore(raw){
   const step=Number.isInteger(raw?.step)&&raw.step>=0&&raw.step<=waves.length?raw.step:0;
   const m={step,variant:sets.indexOf(sequence(raw)),review:!!(step&&step<=last&&raw?.review===true),digits:'',replace:false};
   // An earlier guest saved a TOTAL for wave four. Keep that prediction
   // distinct from either dimension of the shield.
   if(!m.review&&step<waves.length&&typeof raw?.digits==='string'&&/^\d{0,3}$/.test(raw.digits)){
     m.digits=raw.digits;m.replace=raw.replace===true;
   }
   if(mode(m)==='fit'){
     for(const k of ['rows','width']){
       m[k]=Number.isInteger(raw[k])&&raw[k]>0&&raw[k]<=limit[k]?raw[k]:sequence(m)[last-1][k];
     }
   }
   return m;
 }
 function key(m,k){
   if(mode(m)!=='count')return;
   if(k==='back')m.digits=m.digits.slice(0,-1);
   else if(k==='clear')m.digits='';
   else if(/^\d$/.test(k)){
     if(m.replace||m.digits==='0'||m.digits.length>=2)m.digits='';
     m.digits+=k;
   }
   m.replace=false;
 }
 function adjust(m,k,delta){
   if(mode(m)!=='fit'||!['rows','width'].includes(k)||Math.abs(delta)!==1||!Number.isInteger(delta))return;
   m[k]=Math.min(limit[k],Math.max(1,m[k]+delta));
 }
 function test(m){
   const f=field(m),action=mode(m);
   if(action==='safe')return;
   if(action==='held'){
     m.review=false;
     if(m.step===last)Object.assign(m,sequence(m)[last-1]);
     return;
   }
   if(action==='count'){
     if(!m.digits)return 'Enter the number of cells first.';
     const n=Number(m.digits);
     if(n!==cells(f)){
       m.replace=true;
       if(n===f.width)return 'That covers one row. What about the other rows?';
       if(n===f.rows)return 'That counts the rows. How many rocks are in each?';
       if(n===f.width+f.rows)return 'Every rock needs a cell. Did you include every row?';
       return n<cells(f)?'Some rocks would get through. Try more cells.':'You’d have cells left over. Try fewer cells.';
     }
   }else{
     if(m.rows!==f.rows||m.width!==f.width){
       if(cells(m)===cells(f))return 'Right number of cells. Some rocks are outside the shield.';
       if(m.rows===f.rows)return 'You have the right number of rows. Each row is too '+(m.width<f.width?'short.':'long.');
       if(m.width===f.width)return 'The row length is right. '+(m.rows<f.rows?'Some rocks still need a row.':'You have empty rows.');
       return cells(m)<cells(f)?'Some rocks still need a cell.':'That plan needs more than '+cells(f)+' cells.';
     }
     delete m.rows;delete m.width;
   }
   m.step++;m.review=m.step<=last;m.digits='';m.replace=false;
 }
 return {draw,sequence,waves,last,previous,limit,field,cells,mode,restore,key,adjust,test};
})();
if(typeof module==='object'&&module.exports)module.exports=AsteroidField;

// New practice uses a smaller supply than the original example. Keep
// a legacy mat's supply so every token already placed stays in the draft.
const GMQMat=(()=>{
 const sample=m=>m.total===35?[10,10,9,3,3]:[7,7,7,2,2];
 const tools=['Set group size','Add 1','Take 1 back'];
 const fresh=(total=25)=>({total,seen:false,groups:[0,0,0,0,0],digits:'',tool:tools[0],done:false});
 const left=m=>m.total-m.groups.reduce((sum,n)=>sum+n,0);
 function feedback(m){
   if(left(m)===m.total)return m.tool===tools[0]&&+m.digits?
     'Tap a section to set its size. Or try Add 1.':'Choose Add 1 and tap a section, or set a group size.';
   if(left(m))return 'There are still tokens in the pile. Can you use them all?';
   if(!m.groups.every(n=>n===m.groups[0]))return 'Some sections have more. How could you move a token?';
   if(!m.digits)return 'Count one section. How many are in it?';
   if(+m.digits!==m.groups[0])return 'Your groups match each other. Does your number match one group?';
   return '';
 }
 function restore(d){
   // Earlier mats stored the old button label with the child's groups.
   if(d?.tool==='My group')d={...d,tool:tools[0]};
   if(!d || ![25,35].includes(d.total) || d.seen!==true || !tools.includes(d.tool) ||
      typeof d.digits!=='string' || !/^\d{0,2}$/.test(d.digits) ||
      !Array.isArray(d.groups) || d.groups.length!==5 ||
      !d.groups.every(n=>Number.isInteger(n)&&n>=0) || left(d)<0)return fresh();
   return {...fresh(d.total),seen:true,groups:d.groups.slice(),digits:d.digits,tool:d.tool,done:d.done===true&&!feedback(d)};
 }
 function place(m,i){
   if(m.done || !m.seen || !Number.isInteger(i) || i<0 || i>=5)return;
   const n=m.groups[i], pile=left(m);
   if(m.tool===tools[0]){
     if(!+m.digits)return 'Choose a number above 0. To remove a token, use Take 1 back.';
     if(+m.digits===n)return 'That section already has your group.';
     if(+m.digits>pile+n)return 'There are too few tokens left for that group.';
     m.groups[i]=+m.digits;
   }else if(m.tool===tools[1]){
     if(!pile)return 'The pile is empty. Take 1 back to move a token.';
     m.groups[i]++;
   }else{
     if(!n)return 'That section is empty.';
     m.groups[i]--;
   }
   return '';
 }
 return {sample,tools,fresh,restore,left,feedback,place};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQMat;

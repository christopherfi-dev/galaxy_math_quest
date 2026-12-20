// KIS 07 Weapons Coding, pinned guest 048902c, wcodeMake and startDrones.
// Same 12 V cells, four extra odd numbers and range. This study has no grading.
const signCells=[0,5,6,11,13,16,19,22,26,27,32,33];
function makeLock(){
 const pick=n=>Math.floor(Math.random()*n);
 const outside=Array.from({length:36},(_,i)=>i).filter(i=>!signCells.includes(i));
 const odds=new Set(signCells);
 for(let i=0;i<4;i++)odds.add(outside.splice(pick(outside.length),1)[0]);
 const nums=[];
 for(let i=0;i<36;i++){
   let n;
   do{
     const size=pick(3);
     n=size===0?10+pick(90):size===1?100+pick(900):1+pick(9);
     if((n%2===1)!==odds.has(i))n++;
   }while(n>999||nums.includes(n));
   nums.push(n);
 }
 return {nums,lit:[],open:false};
}
function lockGaps(grid){
   const even=grid.lit.filter(i=>grid.nums[i]%2===0).length;
   const dark=grid.nums.filter((n,i)=>n%2&&!grid.lit.includes(i)).length;
   return {even,dark};
}
function cannonLock(){
 const grid=s.cannon||(s.cannon=makeLock());
 save();
 say(grid.open?'The lock is open. The lights make a V.':'Tap every odd number. Tap again to turn a light off.');
 const panel=document.createElement('div');
 panel.id='numbers';
 $('actions').append(panel);
 grid.nums.forEach((number,i)=>{
   const tile=button(number,()=>{
     if(grid.open)return;
     const index=grid.lit.indexOf(i);
     if(index<0)grid.lit.push(i);
     else grid.lit.splice(index,1);
     tile.setAttribute('aria-pressed',grid.lit.includes(i));
     $('msg').textContent='Tap every odd number. Tap again to turn a light off.';
     save();
   },panel);
   tile.setAttribute('aria-pressed',grid.open?signCells.includes(i):grid.lit.includes(i));
   tile.disabled=grid.open;
 });
 if(!grid.open)button('Try the lock',()=>{
   const {even,dark}=lockGaps(grid);
   if(even||dark){
     const line=(n,kind,status)=>n?n+' '+kind+' '+(n===1?'number is ':'numbers are ')+status+'.':'';
     $('msg').textContent=[line(even,'even','on'),line(dark,'odd','off')].filter(Boolean).join(' ');
     return;
   }
   grid.open=true;
   show();
   cannonLock();
 },undefined,true);
 button('Back to Launch Bay',idle);
}

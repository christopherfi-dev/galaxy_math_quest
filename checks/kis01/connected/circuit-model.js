// Two practice boards, each a number with three distinct non-zero digits.
// A wire ID records its digit and place. A shuffled screen position is never
// proof that a connection is correct.
const GMQCircuit=(()=>{
 const places=['hundred','ten','one'];
 const ids=n=>[...String(n)].flatMap(d=>places.map((_,i)=>10*Number(d)+i));
 const label=id=>{
   const digit=Math.floor(id/10);
   return digit+' '+places[id%10]+(digit===1?'':'s');
 };
 const validNumber=n=>Number.isInteger(n)&&/^[1-9]{3}$/.test(String(n))&&new Set(String(n)).size===3;
 const matches=(n,id)=>Number(String(n)[id%10])===Math.floor(id/10);
 function shuffle(list,random){
   for(let i=list.length-1;i>0;i--){
     const j=Math.floor(random()*(i+1));
     [list[i],list[j]]=[list[j],list[i]];
   }
   return list;
 }
 function fresh(random=Math.random){
   const digits=shuffle([1,2,3,4,5,6,7,8,9],random).slice(0,3);
   // Use the same digits in two different numbers. One place stays put.
   const a=Math.floor(random()*3),b=(a+1)%3;
   const first=Number(digits.join(''));
   [digits[a],digits[b]]=[digits[b],digits[a]];
   return {solved:0,boards:[first,Number(digits.join(''))].map(n=>({
     n,order:shuffle(ids(n),random),on:[],helped:false,attempts:[]
   }))};
 }
 const subset=(list,allowed)=>Array.isArray(list)&&new Set(list).size===list.length&&
   list.every(x=>allowed.includes(x));
 const correct=(n,on)=>on.length===3&&on.every(x=>matches(n,x));
 function validBoard(board,solved){
   if(!board||!validNumber(board.n))return false;
   const {n,order,on,helped,attempts}=board;
   if(!subset(order,ids(n))||order.length!==9||!subset(on,order)||typeof helped!=='boolean'||
     !Array.isArray(attempts))return false;
   if(!attempts.every((a,i)=>a&&subset(a.on,order)&&a.on.length===3&&typeof a.helped==='boolean'&&
        (!a.helped||helped)&&correct(n,a.on)===(solved&&i===attempts.length-1)))return false;
   return !solved||(attempts.length>0&&correct(n,on));
 }
 function restore(d){
   if(!d||![0,1,2].includes(d.solved)||!Array.isArray(d.boards)||d.boards.length!==2||
      !d.boards.every((b,i)=>validBoard(b,i<d.solved)))return null;
   const [first,second]=d.boards;
   if(!subset(first.order,second.order)||first.order.filter(id=>matches(first.n,id)&&matches(second.n,id)).length!==1)return null;
   if(!d.solved&&(second.on.length||second.attempts.length||second.helped))return null;
   return d;
 }
 const current=d=>d.boards[Math.min(1,d.solved)];
 function toggle(d,id){
   const b=current(d);
   if(d.solved===2||!b.order.includes(id))return;
   const i=b.on.indexOf(id);
   if(i===-1)b.on.push(id);else b.on.splice(i,1);
 }
 function test(d){
   if(d.solved===2)return '';
   const b=current(d);
   if(b.on.length!==3)return b.on.length<3?'Connect three wires first.':'Too many wires. Tap a wire to disconnect it.';
   b.attempts.push({on:b.on.slice(),helped:b.helped});
   const count=b.on.filter(id=>matches(b.n,id)).length;
   if(count!==3)return count+' of 3 match. Check the place of each digit.';
   d.solved++;
   return '';
 }
 return {fresh,restore,current,toggle,test,label};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQCircuit;

// Carry the two distinct-digit boards into the schematic without converting
// unfinished choices into correct links. The old record stays on the guest.
const GMQBridge=(()=>{
 const W=typeof module==='object'&&module.exports?require('../power/wires.js'):GMQWires;
 const number=id=>Math.floor(id/10)*10**(2-id%10);
 function create(old){
   return {solved:old.solved,extra:W.challenge(),boards:old.boards.map((prior,i)=>{
     const b=W.board(prior.n,prior.order.map(number));
     b.helped=prior.helped;
     if(i<old.solved){
       b.links=W.values(b);b.powered=true;
       b.attempts.push({links:b.links.slice(),helped:b.helped,legacy:true});
     }else b.parked=prior.on.map(number);
     return b;
   })};
 }
 function restore(d,legacy){
   if(d&&[0,1,2].includes(d.solved)&&Array.isArray(d.boards)&&d.boards.length===2&&
      d.boards.every((b,i)=>W.valid(b)&&b.labels.length===9&&b.powered===(i<d.solved))&&
      W.valid(d.extra)&&d.extra.n===1432)return d;
   const old=GMQCircuit.restore(legacy);
   return old?create(old):null;
 }
 return {create,restore};
})();
if(typeof module==='object'&&module.exports)module.exports.bridge=GMQBridge;

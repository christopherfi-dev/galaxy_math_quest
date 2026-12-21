// Optional guest activity. Leave the Navigation cargo check and the three
// original Power jobs separate. No class marks, parts or cards here.
// Older guests stored an unordered selection. Keep its order, history
// and results. Never guess the child's intended end on an unfinished board.
let circuit=s.powerWires=GMQBridge.restore(s.powerWires,s.circuit);
function wireBoardFace(){
 const lit=circuit?.solved||0;
 return rect(0,0,100,100,'#142d42',8,'#77afbf',3)+
   rect(8,7,84,23,'#08192d',4)+many(2,i=>rect(14+i*40,12,32,12,i<lit?ice:'#566477',5,i<lit?white:'#8596a1',1))+
   many(3,i=>{
     const y=43+i*20;
     return path('M14 '+y+'H34q6 0 9 5t11 3l12 -7h20','none',lit===2?ice:[sun,'#70caf2','#ff9576'][i],5)+
       circle(13,y,6,white,ink,2)+circle(87,y,6,lit===2?ice:'#7798b1',ink,2);
   });
}
const landingStatus=[
 'Pilots need these lights to see where to land. Each board lights one row when you wire its number. Can you light both rows?',
 'One row of landing lights is on. The other is still dark.',
 'Both rows of landing lights are on.'
];
function inspectCircuit(){
 const n=circuit?.solved||0;
 say(landingStatus[n],[
   [n===2?'Look back':circuit?'Keep wiring':'Wire the lights',()=>{
     if(!circuit){s.powerWires=circuit=GMQBridge.create(GMQCircuit.fresh());save()}
     circuitDesk();
   },true],leave]);
}
function circuitDesk(extra=false){
 const solved=circuit.solved,b=extra?circuit.extra:circuit.boards[solved];
 say(landingStatus[solved]);
 const box=document.createElement('section');
 box.id='circuitDesk';$('actions').append(box);
 const add=(parent,tag,cls,text='')=>{
   const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el;
 };
 const key=(parent,cls,label,action)=>{
   const el=add(parent,'button',cls,label);el.type='button';el.onclick=action;return el;
 };
 const top=add(box,'div','circuitTop');
 const goal=add(top,'div','targetNumber');
 add(goal,'span','',extra?'Extra board':solved===2?'Both rows are lit':'Board '+(solved+1)+' of 2');
 add(goal,'strong','',extra?'Four digits':solved===2?'Pilots can see where to land!':'Landing lights');
 const runway=add(top,'div','runway');
 runway.innerHTML='<svg viewBox="0 0 320 102" role="img" aria-label="'+solved+' of 2 rows lit">'+
   rect(1,1,318,100,'#061629',12,'#38546f')+
   path('M15 31H305 M15 72H305','none','#466280',2)+
   many(10,i=>rect(18+i*30,50,14,3,'#67859c',1,'none'))+
   many(2,row=>many(9,i=>{
     const x=23+i*34,y=row?86:16;
     return row<solved?circle(x,y,12,'#155162','none')+circle(x,y,6,'#b4fff0',ice,2):
       circle(x,y,6,'#203b52','#7b95aa',1.5);
   }))+'<image href="'+roomArt.dockShip+'" x="'+(solved===2?111:12)+'" y="26" width="106" height="52"/></svg>';
 if(solved===2&&!extra){
   circuit.boards.forEach(board=>{
     const row=add(box,'div','wireReport');
     add(row,'strong','',board.n+' =');
     add(row,'span','',board.links.join(' + '));
   });
   key(box,'gold',circuit.extra.powered?'Review 1,432':'Try 1,432',()=>present(()=>circuitDesk(true)));
   return;
 }
 const first=circuit.boards[0].n;
 const swapped=solved===1&&[...String(first)].sort().join('')===[...String(b.n)].sort().join('')&&
   [...String(first)].filter((digit,i)=>digit!==String(b.n)[i]).length===2;
 mountSchematic(box,b,save,()=>{
   if(extra)return;
   circuit.solved++;save();
   lines=[...lines.slice(-3),{text:landingStatus[circuit.solved]}];
   drawLog();present(circuitDesk);
 },solved===1?'You wired '+first+'. '+(swapped?'Two digits swapped places. ':'')+'What is each digit worth now?':'');
 if(extra)key(box,'','Back to the lights',()=>present(circuitDesk));
}

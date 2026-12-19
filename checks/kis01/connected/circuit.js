// Optional guest activity. Leave the Navigation cargo check and the three
// original Power jobs separate. No class marks, parts or cards here.
let circuit=GMQCircuit.restore(s.circuit);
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
 'The landing lights are off. Two boards control them.',
 'One row of landing lights is on. The other is still dark.',
 'Both rows of landing lights are on.'
];
function inspectCircuit(){
 const n=circuit?.solved||0;
 say(landingStatus[n],[
   [n===2?'Look back':circuit?'Keep practising':'Try it',()=>{
     if(!circuit){s.circuit=circuit=GMQCircuit.fresh();save()}
     circuitDesk();
   },true],leave]);
}
function circuitDesk(){
 const solved=circuit.solved,b=GMQCircuit.current(circuit);
 say(solved===2?'Both rows are lit. A pilot can see where to land.':'Connect one wire for each digit. Tap again to disconnect.');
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
 add(goal,'span','',solved===2?'Practice complete':'Board '+(solved+1)+' of 2');
 add(goal,'strong','',solved===2?'Lights on':String(b.n));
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
 if(solved===2){
   for(const board of circuit.boards){
     const row=add(box,'div','wireReport');
     add(row,'strong','',String(board.n));
     add(row,'span','',board.on.slice().sort((x,y)=>x%10-y%10).map(GMQCircuit.label).join('  +  '));
   }
   return;
 }
 const grid=add(box,'div','circuitGrid');
 const controls=add(box,'div','switchRow');
 const count=add(controls,'span','plugCount');
 count.setAttribute('aria-live','polite');
 const feedback=add(box,'div','wireFeedback');
 const tip=add(feedback,'p','wireHint');
 tip.hidden=true;
 const note=add(feedback,'div','circuitNote',solved?'The first row is lit. Check the new number.':'');
 note.setAttribute('role','status');
 function paint(){
   count.textContent=b.on.length+' connected';
   for(const k of grid.children)k.setAttribute('aria-pressed',String(b.on.includes(Number(k.dataset.plug))));
 }
 for(const id of b.order){
   const plug=key(grid,'plug',GMQCircuit.label(id),()=>{
     GMQCircuit.toggle(circuit,id);save();paint();note.textContent='';
   });
   plug.dataset.plug=id;
   plug.setAttribute('aria-label',GMQCircuit.label(id));
 }
 paint();
 key(controls,'hintKey','Help',()=>{
   tip.hidden=!tip.hidden;
   if(!tip.hidden){
     b.helped=true;save();
     // A different set of digits models the place change without identifying
     // any wire on the actual board.
     const [x,y,z]=[2,3,4,5,6,7,8,9,1].filter(d=>!String(b.n).includes(String(d)));
     tip.textContent='In '+x+y+z+', the '+y+' means '+y+' tens. In '+x+z+y+', the '+y+' means '+y+' ones.';
   }
   controls.querySelector('.hintKey').textContent=tip.hidden?'Help':'Hide help';
 });
 key(controls,'gold','Switch on',()=>{
   const message=GMQCircuit.test(circuit);
   save();
   if(message){note.textContent=message;return}
   // The close-up already shows the change. Update Tally's room line
   // without asking for a second OK when the player closes the board.
   lines=[...lines.slice(-3),{text:landingStatus[circuit.solved]}];
   drawLog();
   present(circuitDesk);
 });
}

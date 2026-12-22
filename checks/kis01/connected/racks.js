// The wall picture, close-up and review use the same counters.
const racks=s.racks=GMQRacks.restore(s.racks)||GMQRacks.fresh();
const rackColours=[['Red','#ff827b'],['Blue','#6bc4ff'],['Green','#79dda3'],['Gold','#ffcf5d'],['White','#eef8ff']];
function rackCounters(n,add,fill){
 return many(n+add,i=>{
   const x=i%2?48:16,y=145-32*Math.floor(i/2);
   return at(x,y,1,circle(0,0,14,fill,'#091a2e',1.5)+
     (i<n?path('M-8 -5Q-6 -10 0 -10','none','#ffffff99',2.5):
       circle(0,0,14,'none',white,2)+path('M-7 0H7M0 -7V7','none',ink,4)));
 });
}
function rackFace(){
 return rect(0,0,100,100,'#16334b',6,'#75a4bb',2)+many(5,i=>
   rect(3+i*19,18,17,76,'#081c31',3,'none')+
   '<g transform="translate('+(3+i*19)+' 23) scale(.265 .418)">'+
    rackCounters(racks.counts[i],racks.add[i],rackColours[i][1])+'</g>')+
   (racks.locked?rect(3,5,93,9,ice,3,'#adfff6',1):
     many(5,i=>rect(5+i*19,6,13,7,'#45617a',2)));
}
const rackDone='All five racks are locked. Every colour has an EVEN number of shots. Both cannons have a shot in every row!';
function inspectRacks(){
 say(racks.locked?rackDone:'Nia says, “One cannon alone makes the ship turn. For Ammo Count, give each colour an EVEN number of shots so both cannons can fire together.”',[
   [racks.locked?'Look back':racks.started?'Keep practising':'Try it',()=>{
     racks.started=true;save();rackDesk();
   },true],leave]);
}
function rackDesk(){
 say(racks.locked?rackDone:'Each colour needs an EVEN number of shots. Tap a rack to add a spare. Tap again to take it back.');
 const box=document.createElement('section');
 box.id='rackDesk';$('actions').append(box);
 const add=(parent,tag,cls,text='')=>{
   const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el;
 };
 const bank=add(box,'div','counterBank');
 function paint(el,i){
   const [name,fill]=rackColours[i];
   const n=racks.counts[i],spare=racks.add[i];
   el.innerHTML=svg(rackCounters(n,spare,fill),64,162);
   add(el,'span','',name);
   if(racks.locked){
     el.setAttribute('role','img');
     el.setAttribute('aria-label',name+' rack, '+n+' shots'+(spare?' and a spare':''));
   }else{
     el.setAttribute('aria-label',name+' rack, '+n+' shots to start. '+(spare?'Remove the spare.':'Add one spare.'));
     el.setAttribute('aria-pressed',String(!!spare));
   }
 }
 const controls=add(box,'div','rackKeys');
 const reply=add(box,'div','rackReply');
 if(racks.locked)reply.hidden=true;
 const note=add(reply,'div','rackNote');
 note.setAttribute('role','status');
 for(let i=0;i<5;i++){
   const el=add(bank,racks.locked?'div':'button','supplyRack');
   paint(el,i);
   if(!racks.locked)el.onclick=()=>{
     GMQRacks.toggle(racks,i);save();paint(el,i);note.textContent='';
     // Escape goes straight back to the room, so keep the shelf current.
     drawFurniture('weapons',host.engine.roomEls.ks_weapons);
   };
 }
 if(racks.locked){
   bank.classList.add('latched');
   controls.textContent='Ammo Count complete! '+(s.cannonTrial?
     'Both cannons have power. Try firing them together on the model ship.':'Power the model ship next. Hit the lights on the right and stop on an even total from 32 to 40.');
   return;
 }
 const tip=add(reply,'div','pairTip');
 tip.hidden=true;
 tip.innerHTML=svg(circle(15,16,12,blue)+path('M37 16H63M55 9L63 16L55 23','none',white,3)+
   circle(85,16,12,blue)+circle(112,16,12,blue,white,2)+path('M105 16H119M112 9V23','none',ink,3),130,32);
 add(tip,'span','','An odd number leaves one shot alone. The + is a spare.');
 const help=add(controls,'button','','Help');
 help.setAttribute('aria-expanded','false');
 help.onclick=()=>{
   tip.hidden=!tip.hidden;
   if(!tip.hidden){racks.helped=true;save()}
   help.textContent=tip.hidden?'Help':'Hide help';
   help.setAttribute('aria-expanded',String(!tip.hidden));
 };
 add(controls,'button','gold','Lock the racks').onclick=()=>{
   const message=GMQRacks.lock(racks);save();
   if(!racks.locked){note.textContent=message;return}
   creditWeapons();
   lines=[...lines.slice(-3),{text:rackDone}];drawLog();
   present(rackDesk);
 };
}

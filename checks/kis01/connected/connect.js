// Story owns the discoveries. The guest movement host owns the current room,
// facing and feet. No paper-story navigation buttons are mounted on the deck.
const plan=floorPlan(),modal=window.document.createElement('dialog');
installDisplayWalls(plan);
const exhibitOpen=()=>!!window.document.querySelector('#exhibit[open]');
modal.id='closeLook';
modal.setAttribute('aria-label','Look closer');
window.document.body.append(modal);
modal.append(document.getElementById('box'));
const closeButton=window.document.createElement('button');
closeButton.type='button';
closeButton.textContent='Back to the room';
closeButton.className='return';
modal.append(closeButton);
let host,permit=null,travelling=false;
const mouth=()=>local(host.world.state.room);
const room=()=>plan.rooms[host.world.state.room];
const panel=()=>$('actions');
function refresh(){
 if(!host)return;
 dockBlocks(plan.rooms.ks_dock);
 paintArm();
 for(const [rid,el] of Object.entries(host.engine.roomEls)){
   if(plan.rooms[rid])drawFurniture(local(rid),el);
 }
 const rename={mine:s.mug?'my mug':'parcel',dock_tunnel:s.moved?'steps':'crate on the floor',curtain:s.curtain?'pilot’s seat':'curtain',poster:s.light?'switch':'poster'};
 for(const place of Object.values(plan.rooms))for(const p of place.spots){
   if(rename[p.id])p.name=rename[p.id];
   if(p.id==='dock_tunnel')p.words=s.moved?['stairs']:['crate','loose crate'];
 }
 drawWords();
}
function goThere(id){
 const exit=host.world.here(id);
 if(!exit?.exit)return;
 travelling=true;
 permit=id;
 host.select(exit);
}
function closeLook(){
 stopGrid?.();stopGrid=null;
 stopField?.();stopField=null;
 stopCargo?.();stopCargo=null;
 stopRepair?.();stopRepair=null;
 stopRange?.();stopRange=null;
 signalView?.stop();
 powerBenchView?.stop();
 fuelView?.stop();
 starView?.suspend();
 if(targetView&&targetHost.isConnected)targetView.suspend();
 world.cancel();
 if(modal.open)modal.close();
 selected=null;clearPick();
 leaveSpare();
 announceAward();
}
modal.oncancel=e=>{e.preventDefault();closeLook()};
closeButton.onclick=closeLook;
function present(fn){
 travelling=false;
 panel().replaceChildren();
 $('msg').textContent='';
 fn();
 refresh();
 const msg=$('msg').textContent;
 if(travelling || selected || !msg || msg==='Tap something you notice.'){
   if(modal.open)modal.close();
   if(selected)aimTool(selected);
   return;
 }
 // Use the existing dialogue control for short exchanges. Only illustrated
 // scenes and activities need a larger surface or a keyboard.
 const children=[...panel().children];
 if(children.every(b=>b.tagName==='BUTTON') && children.length<=5){
   if(modal.open)modal.close();
   const speak=fn===inspectFuel||fn===cargo||fn===inspectCircuit||fn===inspectSpare?salSays:tSay;
   speak(msg,children.map(b=>[b.textContent,()=>b.onclick(),b.classList.contains('gold')]));
 }else{
   closeButton.hidden=children.some(b=>b.tagName==='BUTTON'&&['Leave','Maybe later','Back to Launch Bay','Close'].includes(b.textContent));
   if(panel().querySelector('.collectCircuit'))closeButton.hidden=true;
   if(!modal.open)modal.showModal();
   modal.scrollTop=0;
 }
}
function grille(){
 const up=s.room==='store';
 if(s.passage)return say(up?'The ladder leads up to the Survey Room.':'The ladder leads down to the Old Store.',[
   [up?'Climb up':'Climb down',()=>goThere(s.room+'_grille')],leave]);
 if(!up)return say('The paper flutters in the breeze. You can’t reach the handle from this side.');
 say('A scrap of paper flaps beside a yellow handle.',[
   ['Lift the yellow handle',()=>{
     s.passage=true;save();
     say('Cool air rushes in. Muddy boot prints go up the ladder.',[
       ['Climb up',()=>goThere('store_grille')],leave]);
   }],leave]);
}
function aimTool(k){
 clearPick();
 world.cancel();
 selected=held(k)?k:null;
 if(!selected)return;
 const aim=window.document.getElementById('aim');
 aim.hidden=false;
 aim.textContent=title(k)+' · Tap a person or thing · Cancel ×';
}
function useFromBag(k){
 // The Bag already showed the object and asked for Use. Only interrupt
 // targeting when there is a second decision (Join with… or Untie).
 if((k==='magnet'||k==='string')&&held('magnet')&&held('string')){
   return present(()=>choose(k));
 }
 aimTool(k);
}
function heldRows(){
 const rows=s.pocket.filter(k=>!s.tied || k!=='string').map(k=>({
   id:'kis:'+k,w:'kis',name:title(k),group:k==='mustard'&&s.heardLunch&&!s.shared?'quest':'other',
   look:k==='keepsake'&&s.gift?'Jo gave you her moon card to keep.':things[k],use:()=>useFromBag(k)
 }));
 if(s.tess?.ship)rows.push(tessShip(s.tess));
 return GMQWorld.bagOrder(rows,'kis');
}
const badgeIcon=circle(50,50,41,sun)+label(50,64,'★',44);
const symbols={paperShip:'<path fill="#fdf1be" stroke="#302453" stroke-width="3" d="M5 48L94 10 59 90 39 56Z"/><path fill="#49dcd8" d="M39 56L94 10 49 65 34 79Z"/>',wrench:wrenchIcon,ventchip:chipIcon,magnet,mustard:jar,string:rect(29,20,43,63,paper,5)+rect(16,11,68,12,'#bc7745')+rect(16,78,68,12,'#bc7745')+many(6,i=>path('M22 '+(28+i*8)+'l56 4','none','#539bed',7))+path('M72 68Q96 71 92 92','none','#539bed',5),badge:badgeIcon,
 key:circle(24,45,18,'none',sun,9)+path('M42 45H91V66M75 45V64','none',sun,9),
 card:rect(6,16,88,68,ice)+rect(8,28,84,15,ink)+circle(26,64,11,white),
 copy:family(false,s),keepsake:art('lost',{taken:{}}),chart:art('sky',s)};
window.stationIcons=Object.fromEntries(Object.entries(symbols).map(([key,mark])=>['kis:'+key,
 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+mark+'</svg>')]));
if(roomArt.sizes)for(const [id,key] of Object.entries({magnet:'A2_1',string:'A1_4',key:'A2_3',card:'A2_2',mustard:'Jar',keepsake:'A2_5',wrench:'C5_3'}))window.stationIcons['kis:'+id]=roomArt[key];
if(roomArt.sizes){
 // The string is part of the magnet when tied. Keep the same item and artwork.
 const plain=roomArt.A2_1;
 const tied='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><image href="'+plain+'" width="70" height="86"/><path d="M35 78 C18 93 64 107 84 82 S65 49 68 28 Q69 19 85 14" stroke="#152c5d" stroke-width="9" fill="none"/><path d="M35 78 C18 93 64 107 84 82 S65 49 68 28 Q69 19 85 14" stroke="#61bfff" stroke-width="5" fill="none"/></svg>');
 Object.defineProperty(window.stationIcons,'kis:magnet',{enumerable:true,get:()=>s.tied?tied:plain});
}
window.stationRooms=Object.fromEntries(Object.entries(plan.rooms).map(([rid,r])=>[local(rid),roomDrawing(local(rid),r)]));
plan.rooms.ks_store.spots.find(p=>p.id==='print').when=()=>!!s.curtain;
plan.rooms.ks_club.spots.find(p=>p.id==='lost').when=()=>!s.taken.keepsake;
const connection={
 inventory:true,
 robot:robotHome,
 onRobot:()=>workshopAction('robot'),
 mateTap:greet,
 walking:()=>{paceHeld=false},
 bind(api){
   host=api;
   // The walking crew have no fixed hotspot. Offer the same approach by
   // name in the ordinary Here list, including when the actor has moved.
   const sceneryWords=hereWords;
   hereWords=()=>{
     const words=sceneryWords();
     const person=cast[mouth()];
     if(person&&!widget)words.unshift([person.name.toLowerCase(),person.name]);
     return words;
   };
   // Create the shell’s empty job record on the first visit as well as
   // on returns. A passive reopen should only refresh the save time.
   TJ();
   const a=api.world.state;
   if(plan.tessTrial){
     for(const room of ['ks_dock','ks_tunnel','ks_store'])if(!a.seen.includes(room))a.seen.push(room);
   }
   if(!s.armFixed || !plan.rooms[a.robotRoom] || !Number.isFinite(a.rx) || !Number.isFinite(a.ry)){
     Object.assign(a,{robotRoom:robotHome.room,rx:robotHome.x,ry:robotHome.y,robotFlip:false});
   }
   a.robotAwake=!!s.armFixed;
   invAll=heldRows;
   const globalId=id=>window.document.getElementById(id);
   globalId('aim').onclick=()=>{selected=null;clearPick()};
   globalId('packBtn').addEventListener('click',()=>{selected=null;permit=null},true);
   $('map').onclick=()=>showDeck();
   bag=()=>invOpen();
 },
 hidden(id){return !!gates[id]&&!s.seen.includes(id.split('_')[1])},
 paused(){return modal.open||exhibitOpen()||coachOpen()},
 arrive(rid){
   permit=null;selected=null;
   // Close the previous room’s caption without interrupting a reading card
   // or discarding a message that has another page.
   if(roomArt.sizes && !READ.open && !SAYQ.length){lines.length=0;drawLog()}
   s.room=local(rid);
   if(!s.seen.includes(s.room))s.seen.push(s.room);
   save();refresh();startShift(s.room);drawStatus();
 },
 shut(id){
   if(id===permit){permit=null;return false}
   if(id==='nav_power')return !s.loaded;
   return !!gates[id] || id.endsWith('_grille');
 },
 map(cells){
   // Two first-time visitors tried to travel by tapping a room. Leave
   // paths and secrets alone and explain how the map relates to walking.
   queueMicrotask(()=>{
     const where=window.document.querySelector('#stationMap .dm-where');
     if(!where||where.querySelector('small'))return;
     const hint=window.document.createElement('small');
     hint.textContent=cells.some(cell=>cell.star)?'★ There’s something to collect here. Close the map to walk.':'Close the map. Walk through a door.';
     if(s.passage&&['store','survey'].includes(s.room)){
       hint.textContent='The ladder joins the Old Store and Survey. Close the map and tap the grille.';
     }
     where.append(hint);
   });
   for(const cell of cells){
     const id=local(cell.id);
     if(id==='nav'&&!s.loaded)for(const link of cell.links)if(link.to==='ks_power')link.kind='locked';
     cell.star=s.scanned&&spec.rooms[id].spots.some(p=>p.item&&!s.taken[p.item]);
   }
 },
 command(text,select){
   const person=cast[mouth()];
   const who=text.replace(/^(?:talk to |speak to |ask |look at |look |inspect )/,'');
   if(person&&(person.name.toLowerCase()===who||
      person.name.toLowerCase().split(' ').includes(who)&&who!=='cadet')){
     greet();return true;
   }
   if(mouth()==='dock' && /^(?:open |look at |inspect )?(?:the )?(?:hatch|small door|wing door)$|^look under (?:the )?wing$/.test(text)){
     select(host.world.here('wing'));return true;
   }
   if(host.world.state.robotRoom===host.world.state.room && /^(?:talk to |look at |look |inspect )?(?:the )?(?:repair )?robot$/.test(text)){
     if(s.armFixed)return workshopAction('robot');
     host.engine.walkTo(robotHome.x-132,robotHome.y+40,()=>workshopAction('robot'));return true;
   }
   const m=text.match(/^(take|look at|look in|open|inspect|look) (?:the )?(.+)$/);
   if(!m)return false;
   if(displaySystems[mouth()] && ['display','wall display','parts display','pictures'].includes(m[2])){
     select(host.world.here('display_'+mouth()));return true;
   }
   const spot=room().spots.find(p=>(!p.exit||p.inspectable)&&p.name===m[2]&&(!p.when||p.when()));
   if(!spot)return false;
   select(spot);return true;
 },
 interact(p){
   // Inspection uses the usual room approach. Choosing equipment comes later.
   if(p.id==='display_'+mouth() && displaySystems[mouth()]){
     if(selected){
       const tool=selected;
       clearPick();
       present(()=>use(tool,p.id));
     }else if(!exhibitOpen()){
       showExhibit(displaySystems[mouth()]);
     }
     return true;
   }
   if(!selected && p.id==='cargo'){present(cargo);return true}
   if(!selected && p.id==='hop'){present(inspectSignal);return true}
   if(!selected && p.id==='fuel'){present(inspectFuel);return true}
   if(!selected && p.id==='starmap'){present(inspectStars);return true}
   if(!selected && p.id==='species'){present(inspectHeat);return true}
   if(!selected && p.id==='core'){present(inspectEngine);return true}
   if(!selected && p.id==='drones'){present(inspectCannon);return true}
   if(!selected && p.id==='target'){present(inspectTarget);return true}
   if(!selected && p.id==='model'){present(inspectModel);return true}
   if(!selected && p.id==='racks'){present(inspectRacks);return true}
   if(!selected && p.id==='board'){present(inspectCircuit);return true}
   if(!selected && p.id==='blocks'){present(inspectSpare);return true}
   if(!selected && p.id==='alloc'){present(inspectAllocation);return true}
   if(!selected && (p.id==='battle'||p.id==='grid')){
     present(()=>inspectShield(p.id));return true;
   }
   if(workshopAction(p.id))return true;
   if(mouth()==='dock' && p.id==='pushed'){present(()=>say(p.text));return true}
   if(!selected && mouth()==='dock'){
     const action={jo:talkToJo,rescue_monitor:inspectPad,calib:inspectShip,stack:inspectBoxes}[p.id];
     if(p.id==='note'&&typeof readDockPaper==='function'){present(readDockPaper);return true}
     if(p.id==='locker'&&typeof moonLocker==='function'){present(moonLocker);return true}
     if(action){present(action);return true}
   }
   if(p.id==='nav_power'){tSay('Load the trolley on the right to clear the lift. Both starred crates must go to Voltara.');return true}
   if(p.exit?.shortcut){present(grille);return true}
   const id=gates[p.id]||p.id;
   if(!world.here(id))return false;
   const aim=selected;clearPick();
   present(()=>aim?use(aim,id):touch(id));
   return true;
 }
};
kisIdentity.progress=courseEntry;
const rehearsal=startWorld(plan,connection);
if(S.kisOpening==='done')setTimeout(announceAward,500);
return {...rehearsal,story:s,repaint:refresh,afterCard(c){
 if(c.unseen||!['core','species'].includes(c.task)||!S.done.core||!S.done.species||S.done.starmap)return;
 if(s.room!=='engine'||READ.open||widget||modal.open||MENU.open)return;
 s.metPip=true;save();
 pipFlight(()=>talkToPip(cast.engine.answers));
},askSal(topic){
 if(topic==='hill'||topic==='water'){s.kisQuestion=topic;save()}
}};

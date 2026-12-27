// Put, Give, Use and Drop, as Tally Station does them.
//
// The child chooses a thing first and then where it goes. The hint stays until they finish or cancel. A thing is always in one
// place: the bag, a room or somebody's hands. The story save already keeps that list (world.drop and world.retrieve) and checks
// it every time the game opens. A thing on the crate or the counter is kept there with its own spot, so it can be drawn on it.
//
// Flat places a child can see in each painting. Tasks, doors, secrets and walls aren't here, and neither is anything that moves,
// except the first crate in the Dock. All four front crates give the same answer, so none of them gives the hidden steps away.
// Weapons Bay, Navigation Bay, Power Bay and the Old Store have no free flat place, and the hose fills the bench in the Crawl
// Tunnel. The floor works everywhere.
const FLAT={
 dock:[
  // A tap on the lower crate of a stack means the stack, so the thing goes on top.
  ...[['supply_a','supply_c',660],['supply_b','supply_d',764]].map(([id,under,x])=>({id,name:'crate',spot:id,under,box:[x-52,274,x+52,456],z:458,size:1,slots:[[x,285]],
    full:()=>id==='supply_a'?!s.taken.cap:!!S.kisSample})),
  ...['first','supply_e','supply_f','supply_g'].map(id=>({id,name:'crate',z:957,size:1.25,
    get spot(){return id!=='first'?id:s.moved?'pushed':'dock_tunnel'},get slots(){const [l,t,r]=roomSpot(plan,'dock',this.spot).box;return [[(l+r)/2,t+9]]}}))
 ],
 mess:[{id:'counter',name:'counter',box:[650,350,1340,464],but:[1045,366,1152,458],stand:[925,560],face:'back',z:466,size:.9,slots:[[843,357],[994,357]]},
  {id:'table',name:'table',box:[1370,686,1630,912],stand:[1290,821],face:'right',z:908,size:.72,slots:[[1472,773],[1518,773]]}],
 survey:[{id:'counter',name:'counter',box:[666,346,1200,456],stand:[1130,548],face:'back',z:451,size:1,slots:[[1104,366],[1162,366],[703,366]]}],
 launch:[{id:'counter',name:'counter',box:[498,346,743,456],stand:[728,548],face:'back',z:447,size:1,slots:[[705,366]]}],
 engine:[{id:'bench',name:'bench',box:[925,352,1115,480],stand:[1010,570],face:'back',z:492,size:.8,slots:[[1088,382],[952,382]]}],
 shield:[{id:'stool',name:'stool',spot:'stool',z:501,size:1,slots:[[1249,427]]}],
 club:[{id:'table',name:'table',box:[882,372,1118,482],stand:[792,560],face:'right',z:483,size:1,slots:[[934,398],[1067,398]]}]
};
// How wide each thing looks beside the back wall. Long thin things lie down, so each has the turn that lays it flat.
const WIDE={pippass:52,wrench:66,ventchip:44,magnet:42,mustard:36,string:58,badge:58,card:48,copy:62,keepsake:40,chart:54,oil:50,
 fuse:50,bolt:48,platechip:44,pencil:58,button:40,cap:66,ball:56,spoon:58,bird:70};
const LIES={pencil:39,spoon:40,wrench:45,fuse:37,bolt:62};
// The empty edge around a few of the pictures: left, top, right, bottom.
const EDGE={oil:[.07,.06,.95,.92],copy:[0,.163,1,.838],chart:[0,.02,1,.96]};
// Used on these, a thing already does something. Put and Give do the same as Use.
const PAIRS={copy:['bea','jo'],mustard:['kit','parcel'],keepsake:['jo','kit'],card:['drawer','launch_club'],chart:['console'],key:['launch_club'],
 magnet:['grate','well','dockvent','bolt'],string:['well'],oil:['junk'],fuse:['fusebox'],wrench:['plate','dockvent','robot'],pippass:['tools']};
const FRIENDS={jo:'Jo',bea:'Bea',kit:'Leo'};

// Every find can be put down, except the key to the blue door. The door needs it, so it stays in the bag.
function carryable(spec){
 for(const r of Object.values(spec.rooms))for(const p of r.spots)if(p.item&&p.item!=='key')Object.assign(p,{movable:true,picture:p.item});
 return spec;
}
const pairs=(k,id)=>!!PAIRS[k]?.includes(id);
const the=k=>/^[A-Z]\w*’s /.test(title(k))?title(k):'the '+title(k).toLowerCase();
const leftThings=(rid=mouth())=>s.placed.filter(p=>p.how==='floor'&&(!rid||p.room===rid));
const leftThing=k=>s.placed.find(p=>p.how==='floor'&&p.thing===k);
const cardLeft=()=>{
 const p=leftThing('pippass');
 return p?'Pip needs his key card to open the tool cupboard. You left it '+(p.room===s.room?'here.':'in the '+names[p.room]+'.'):'';
};
const flatPlace=p=>(FLAT[p.room]||[]).find(q=>q.id===p.on);
function flatAt(x,y){
 const inside=([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b;
 return (FLAT[mouth()]||[]).find(q=>inside(q.box||roomSpot(plan,mouth(),q.spot).box)&&!(q.but&&inside(q.but)));
}
// Stand beside the thing, so the cadet never hides what the child has just put there.
function standBy(q,slot){
 const p=q.spot&&roomSpot(plan,mouth(),q.spot),face=p?p.face:q.face,r=room();
 let [x,y]=p?p.stand:q.stand;
 const at=q.slots[slot],h=host.engine.depthH(r,y);
 if(at&&at[1]<y&&at[1]>y-h&&Math.abs(at[0]-x)<h*.34){
   const step=Math.round(h*.45),sides=[at[0]-step,at[0]+step].sort((a,b)=>Math.abs(a-x)-Math.abs(b-x));
   x=sides.find(a=>canReach(r,a,y))??x;
 }
 return [[x,y],face];
}
const spotAt=(x,y)=>room().spots.find(p=>(!p.when||p.when(host.world.state))&&(!p.hit||p.hit(x,y))&&
  x>=p.box[0]&&x<=p.box[2]&&y>=p.box[1]&&y<=p.box[3]);
function tapPoint(ev){
 const r=window.document.querySelector('#tallyview .rm-stage').getBoundingClientRect();
 return [(ev.clientX-r.left)*2000/r.width,(ev.clientY-r.top)*2000/r.width];
}

// Where a thing on the floor can rest: somewhere boots can reach, clear of the other things, and never over most of something
// the child may need to tap. It stays by the feet unless one of those is in the way.
const reached=new WeakMap();
function canReach(r,x,y){
 const from=[r.start.x,r.start.y],key=x+','+y;
 if(!host.engine.walkable(r,x,y))return false;
 if(!r._grid)host.engine.findPath(r,from,from);
 let known=r._grid&&reached.get(r._grid);
 if(known?.has(key))return known.get(key);
 const end=host.engine.findPath(r,from,[x,y])?.at(-1),yes=!!end&&Math.hypot(end[0]-x,end[1]-y)<1;
 if(r._grid){if(!known)reached.set(r._grid,known=new Map());known.set(key,yes)}
 return yes;
}
function covers(x,y,[l,t,r,b]){
 let hidden=0;b=Math.min(b,1000);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(Math.hypot(l+(r-l)*(i+.5)/8-x,t+(b-t)*(j+.5)/8-y+30)<48)hidden++;
 return hidden>20;
}
function restAt(rid,x,y,far,self){
 const r=plan.rooms[destination(rid)],others=leftThings(rid).filter(p=>p!==self);
 const boxes=r.spots.filter(p=>!p.when||p.when(host.world.state)).map(p=>p.box);
 const clear=(a,b)=>a>=0&&a<2000&&b>=0&&b<990&&others.every(p=>Math.hypot(p.x-a,p.on?p.y-b:p.y-b)>=(p.on?90:100))&&
   !boxes.some(box=>covers(a,b,box))&&canReach(r,a,b);
 for(let d=0;d<=far;d+=30)for(let i=0;i<(d?16:1);i++){
   const at=[Math.round(x+d*Math.cos(Math.PI/2+i*Math.PI/8*(i%2?1:-1))),Math.round(y+d*Math.sin(Math.PI/2+i*Math.PI/8*(i%2?1:-1)))];
   if(clear(...at))return at;
 }
}
// A crate can slide over a thing, a floor plate can lift, and a room can get a new floor. The thing steps clear and stays in its room.
function settleLeft(){
 const used=new Set();
 for(const p of leftThings(null)){
   if(p.on!=null){
     const q=flatPlace(p),spot=q&&!q.full?.()&&q.slots[p.slot],key=[p.room,p.on,p.slot].join();
     if(spot&&!used.has(key)){used.add(key);[p.x,p.y]=spot;continue}
     const stand=q&&(q.stand||roomSpot(plan,p.room,q.spot).stand);
     delete p.on;delete p.slot;
     if(stand)[p.x,p.y]=stand;
   }
   const at=restAt(p.room,p.x,p.y,900,p);
   if(at)[p.x,p.y]=at;
 }
}

// Tally Station rings a thing on the floor in gold. A thing on a counter or a crate stands on it, behind anyone in front.
function drawLeft(rid,room){
 room.querySelectorAll('[data-left]').forEach(el=>el.remove());
 for(const p of leftThings(rid)){
   const el=window.document.createElement('div'),q=flatPlace(p),[l,t,w,h]=leftBox(p),pic=stationIcons['kis:'+p.thing];
   el.dataset.left=p.thing;
   if(p.on==='first')el.dataset.rides='crate';
   el.setAttribute('role','img');el.setAttribute('aria-label',title(p.thing));
   el.style.cssText='position:absolute;pointer-events:none;left:'+l+'px;top:'+t+'px;width:'+w+'px;height:'+h+'px;z-index:'+(q?q.z:8000);
   const image=(x,y,w,h,fit)=>'<image href="'+pic+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="'+fit+'"/>';
   let inside='<circle cx="'+w/2+'" cy="'+h/2+'" r="43" fill="#142742" fill-opacity=".8" stroke="#ffda73" stroke-width="4"/>'+image(w/2-30,h/2-30,60,60,'xMidYMid meet');
   if(q){
     inside='<ellipse cx="'+w/2+'" cy="'+(h-2)+'" rx="'+w*.5+'" ry="5" fill="#10233d" opacity=".42"/>';
     const [a,b,c,d]=EDGE[p.thing]||[0,0,1,1],full=w/(c-a);
     inside+=LIES[p.thing]?'<g transform="translate('+w/2+' '+(h/2-1)+') scale(1 .8) rotate('+LIES[p.thing]+')">'+image(-w*.37,-w*.37,w*.74,w*.74,'xMidYMid meet')+'</g>':
       '<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+image(-a*full,h-d*(h/(d-b)),full,h/(d-b),'none')+'</svg>';
   }
   el.innerHTML='<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" style="overflow:visible;display:block">'+inside+'</svg>';
   room.append(el);
 }
}
const TALL={pippass:.638,ventchip:1,magnet:1.264,mustard:1.488,string:.728,badge:.516,card:.887,copy:.675,keepsake:1.373,chart:.94,oil:.977,
 platechip:1,button:.99,cap:.96,ball:1,bird:.817};
function leftBox(p){
 const q=flatPlace(p);
 if(!q)return [p.x-47,p.y-77,94,94];
 const w=WIDE[p.thing]*q.size,h=w*(LIES[p.thing]?.4:TALL[p.thing]);
 return [p.x-w/2,p.y-h,w,h];
}
// The nearest thing under the finger. Over a door, a task or a person, the picture itself counts, and then whichever is nearer.
function leftAt(x,y){
 const scale=window.document.querySelector('#tallyview .rm-stage').getBoundingClientRect().width/2000;
 const wide=Math.max(52,Math.min(95,23/scale));
 const spot=spotAt(x,y),[a,b,c,d]=spot?.box||[],other=spot?Math.hypot(x-(a+c)/2,y-(b+d)/2):Infinity;
 let best=null,near=Infinity;
 for(const p of leftThings()){
   const [l,t,w,h]=leftBox(p),far=Math.hypot(x-l-w/2,y-t-h/2),on=x>=l-4&&x<=l+w+4&&y>=t-4&&y<=t+h+4;
   if(far<near&&(on||far<=48&&far<other||far<=wide&&!spot)){best=p;near=far}
 }
 return best;
}

// Walk first. If the child does something else on the way, nothing happens and the thing stays where it was.
function walkOver([x,y],face,done){
 const rid=mouth(),k=selected,how=doing;
 host.engine.walkTo(x,y,()=>{
   if(mouth()!==rid||selected!==k||k&&doing!==how||READ.open||widget||modal.open||!kisTab.current())return;
   if(face)host.world.state.face=face;
   done();
 });
}
function setDown(k,at){
 const {x,y}=s,others=leftThings();
 // The story save spaces its floor things by their first spot. Give it a free one, and then the real one.
 for(let i=0;i<180;i++){
   [s.x,s.y]=[(i%18)*110,Math.floor(i/18)*110];
   if(others.every(p=>Math.hypot(p.x-s.x,p.y-s.y)>=100))break;
 }
 const done=kisTab.current()&&held(k)&&world.drop(k);
 Object.assign(s,{x,y});
 if(done){Object.assign(s.placed.at(-1),at);save();refresh();drawBag();drawStatus()}
 return done;
}
const freeSlot=q=>q.slots.findIndex((_,i)=>!leftThings().some(p=>p.on===q.id&&p.slot===i));
function putOn(k,q){
 if(k==='key')return tSay('Keep that in your bag.');
 const slot=freeSlot(q);
 if(slot<0||q.full?.())return tSay('That place is already in use.');
 const [x,y]=q.slots[slot];
 if(setDown(k,{x,y,on:q.id,slot}))tSay('You put '+the(k)+' on the '+q.name+'.');
}
function dropHere(k){
 clearPick();
 if(!held(k))return;
 if(k==='key')return tSay('Keep that in your bag.');
 const at=restAt(mouth(),S.tally.x,S.tally.y,150);
 if(at&&setDown(k,{x:at[0],y:at[1]}))tSay('You put '+the(k)+' down. Tap it to pick it up again.');
 else tSay('Walk a few steps first. There is already something here.');
}
function pickUp(p){
 if(!kisTab.current())return;
 if(!s.placed.includes(p)||p.room!==mouth()||!world.retrieve(p))return tSay('That item is no longer here.');
 save();refresh();drawBag();drawStatus();
 tSay('You take '+the(p.thing)+' back. It goes in your bag.');
}
function besideLeft(p){
 const q=flatPlace(p);
 return q?standBy(q,p.slot):[[p.x,p.y],null];
}
const fetchLeft=p=>{clearPick();walkOver(...besideLeft(p),()=>pickUp(p))};
function askLeft(p){
 clearPick();
 walkOver(...besideLeft(p),()=>{
   if(s.placed.includes(p))tSay('You left '+the(p.thing)+' here.',[['Pick up '+the(p.thing),()=>pickUp(p)],['Leave it here',()=>{}]]);
 });
}

// Actions, then Put, Give or Use: choose from the bag, as in Tally Station.
function pickFor(verb){
 clearPick();
 const rows=heldRows();
 if(!rows.length)return tSay('Your bag is empty. Tap a thing to examine it.');
 tBtns([...rows.map(row=>[row.name,()=>aimTool(row.id.slice(4),verb),1]),['Cancel',clearPick,0]]);
 // Twenty-two things don't fit on a phone. Cancel stays in sight, and the list fades above it when there is more below.
 window.document.querySelector('#toy .stationActions').classList.add('fromBag');
}
const workerName=()=>({dock:'Sam',mess:'Lou',shield:'Rae'})[mouth()]||cast[mouth()]?.name;
function people(){
 return [...room().spots.filter(p=>FRIENDS[p.id]).map(p=>()=>host.select(p)),
   ...(host.engine.matesAt().some(m=>m.id==='worker')?[()=>greet()]:[])];
}
function giveFromBag(k){
 aimTool(k,'give');
 const near=people();
 if(near.length===1)near[0]();
}
// The thing didn't suit. It stays in the bag, and the line says what to do instead.
function declined(k,how,who){
 clearPick();
 tSay(how==='give'?who?'“No thanks. You keep it.”':'Choose someone to give it to. It stays in your bag.':
   how==='put'?who?'Choose Give if you want '+who+' to have it. It stays in your bag.':
     'There’s no place to leave it there. You keep '+the(k)+' in your bag.':
   'That doesn’t work here. You keep it in your bag.');
}
// A chosen thing goes to a flat place or to the thing under the finger. Doors stay shut while the child is putting or giving.
function carryTo(p,q){
 const k=selected,how=doing;
 // Bea stands behind her counter. Putting something in front of her is for the counter.
 if(p&&pairs(k,p.id)&&!(q&&how==='put'&&FRIENDS[p.id]))return host.select(p);
 if(q&&how==='put')return walkOver(...standBy(q,freeSlot(q)),()=>{clearPick();putOn(k,q)});
 if(p?.exit&&how!=='use')return walkOver(p.stand,p.face,()=>declined(k,how));
 if(p)host.select(p);
}
// Someone standing in front of a screen or a crate is the one the child tapped, as everywhere else in the station.
const personAt=(x,y)=>host.engine.matesAt().some(m=>Math.abs(x-m.x)<m.h*.42&&y>m.y-m.h&&y<m.y+12);
function tapLeft(ev){
 const [x,y]=tapPoint(ev),p=!personAt(x,y)&&leftAt(x,y);
 if(p)askLeft(p);
 return !!p;
}
function carryTap(ev){
 if(!selected)return tapLeft(ev);
 if(doing==='use')return false;
 const [x,y]=tapPoint(ev);
 if(personAt(x,y))return false; // The room hands this tap to the person.
 const p=spotAt(x,y),q=flatAt(x,y);
 if(!p&&!(q&&doing==='put'))return false; // Bare floor: walk there. The hint stays.
 carryTo(p,q);
 return true;
}

// Typed: put the paper bird on the crate, drop it, give it to Sam, pick it up.
function carryWords(text){
 // A doubled letter doesn't matter: wooly hat, buton.
 const plain=w=>w.replace(/(.)\1+/g,'$1');
 const named=(k,w)=>{const t=plain(title(k).toLowerCase());w=plain(w);return t===w||plain(k)===w||t.split(' ').at(-1)===w||t.replace(/^\S+’s /,'')===w};
 const some=(list,w)=>{const exact=list.filter(k=>plain(title(k).toLowerCase())===plain(w));return exact.length?exact:list.filter(k=>named(k,w))};
 const choose=(list,act)=>list.length===1?act(list[0]):tSay('Which one?',[...list.map(k=>[title(k),()=>act(k)]),['Cancel',clearPick]]);
 text=text.replace(/'/g,'’');
 let m=text.match(/^(?:pick up|take|get|grab) (?:the |my )?(.+?)(?: back)?$/);
 if(m){
   const list=some(leftThings().map(p=>p.thing),m[1]);
   if(!list.length)return false;
   choose(list,k=>{const p=leftThing(k);if(p)fetchLeft(p)});
   return true;
 }
 if(m=text.match(/^(?:look at|look|examine|tap) (?:the |my )?(.+)$/)){
   const list=some(leftThings().map(p=>p.thing),m[1]);
   if(list.length===1)askLeft(leftThing(list[0]));
   return list.length===1;
 }
 const bagged=heldRows().map(row=>row.id.slice(4)),floor=/^(?:floor|ground|deck)$/;
 let verb,what,where;
 if(m=text.match(/^give (\w+) (?:the |my |a )?(.+)$/)){
   if(some(bagged,m[2]).length&&personNamed(m[1]))[verb,what,where]=['give',m[2],m[1]];
 }
 if(!verb&&(m=text.match(/^(?:drop|put down) (?:the |my )?(.+)$/)||text.match(/^put (?:the |my )?(.+) down$/)))[verb,what]=['drop',m[1].replace(/ (?:here|on the (?:floor|ground|deck))$/,'')];
 if(!verb&&(m=text.match(/^(put|place|leave|give|use) (?:the |my )?(.+?) (?:onto|into|on|in|to|with) (?:the )?(.+)$/)))[,verb,what,where]=m;
 if(!verb&&(m=text.match(/^(put|give|use) (?:the |my )?(.+)$/)))[,verb,what]=m;
 if(!verb)return false;
 if(verb==='place'||verb==='leave')verb='put';
 const list=some(bagged,what);
 if(!list.length){
   if(verb==='use'||!some(Object.keys(world.items),what).length)return false;
   tSay('Check your bag. You don’t have that item.');
   return true;
 }
 if(verb==='put'&&floor.test(where||''))verb='drop';
 choose(verb==='give'&&list.includes('pippass')&&mouth()==='engine'?['pippass']:list,k=>{
   if(verb==='drop')return dropHere(k);
   aimTool(k,verb);
   if(!where)return;
   const person=personNamed(where);
   if(person)return person();
   const places=(FLAT[mouth()]||[]).filter(q=>q.name===where);
   const spots=room().spots.filter(p=>(!p.when||p.when(host.world.state))&&[p.name.toLowerCase(),...(p.words||[])].includes(where));
   const flat=p=>(FLAT[mouth()]||[]).find(q=>q.spot===p.id||q.under===p.id);
   if(verb==='put'&&places.length===1)return carryTo(null,places[0]);
   if(spots.length===1)return carryTo(spots[0],flat(spots[0]));
   tSay(places.length>1?'Which crate? Tap the one you mean.':'Which thing? Tap it in the room.');
 });
 return true;
}
function personNamed(w){
 w=w.replace(/^(?:cadet|coach) /,'');
 const fixed=room().spots.find(p=>FRIENDS[p.id]?.toLowerCase()===w);
 if(fixed)return ()=>host.select(fixed);
 return workerName()?.toLowerCase()===w?()=>greet():null;
}

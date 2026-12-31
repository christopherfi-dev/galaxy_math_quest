// Tess, the voice behind the locked Trophy Room door. Marc, 30 December: the child finds her there first, she has the cockpit key,
// and nothing here waits for ship parts, clues or time. A child can also finish the station and launch without ever meeting her.
//
// tess.met     she has stopped pretending to be a trophy
// tess.at      where she is now: club (when nothing is saved), dock, cabin or wall
// tess.wall    the secret door is open. It opens from the Trophy Room, or from the Old Store once she isn't there to hold it shut
// mine.open    the cockpit is unlocked. Everything the child chooses inside is in mine too
const tess=s.tess??={},mine=s.myShip??={};
// On 31 December the Target Practice buttons opened this wall by mistake. Close it for anyone who hasn't been behind it or met the trophy.
if(tess.wall&&!s.seen.includes('club')&&!s.seen.includes('wall'))tess.wall=false;
const SHIP=['cabin','kitchen','bed'],aboardShip=(room=mouth())=>SHIP.includes(room);
const chat=(text,...choices)=>tSay(text,[...choices,['Leave',()=>{}]]);
// Who the child has met. Nobody talks about someone the child doesn't know as if they did.
const met=(room,name)=>!!s.examined?.[room]?.includes(name);
const knows={bea:()=>met('mess','bea'),lou:()=>met('mess','cadet lou'),sal:()=>met('nav','sal'),leo:()=>met('survey','leo'),lamp:()=>met('power','lamp bot')};
// The next line of a few each time. "stay" keeps the last one, and "round" starts again.
const stay=(key,list)=>{const i=tess[key]??0;tess[key]=i+1;save();return list[Math.min(i,list.length-1)]};
const round=(key,list)=>{const i=tess[key]??0;tess[key]=i+1;save();return list[i%list.length]};
const tessDoors={
 dock_cabin:()=>!!mine.open,cabin_dock:()=>true,
 club_wall:()=>!!tess.wall,wall_club:()=>true,store_wall:()=>!!tess.wall,wall_store:()=>true,
 cabin_kitchen:()=>true,kitchen_cabin:()=>true,kitchen_bed:()=>true,bed_kitchen:()=>true
};

// ---- The three rooms of the ship, and the place behind the wall ----
// None of them is on the map. Each is reached by a way that only it has, so the map check counts those ways.
function withTess(spec){
 const TESS_WAYS=[['dock','cabin',1,0],['club','wall',0,-1],['store','wall',1,0],['cabin','kitchen',1,0],['kitchen','bed',1,0]];
 labels.wings='Cockpit key';
 spec.rooms.club.spots.push({id:'tess_key',name:'Cockpit key',item:'wings',label:labels.wings,text:'A little key with wings.',empty:'Empty.',box:[1,1,25,25],stand:[300,420]});
 for(const [from,to,dx,dy] of TESS_WAYS){
   const way=(a,b,x,y)=>spec.rooms[a].spots.push({id:a+'_'+b,name:names[b],text:names[b],box:[1,1,25,25],stand:[310-250*x,260-150*y],
     exit:{shortcut:true,only:true,to:b,dx:x,dy:y,enter:[310+250*x,260+150*y],walkIn:[310+270*x,260+170*y]}});
   way(from,to,dx,dy);way(to,from,-dx,-dy);
 }
 // Each way comes out where its partner starts.
 for(const [a,b] of TESS_WAYS)for(const [from,to] of [[a,b],[b,a]]){
   const p=spec.rooms[from].spots.find(q=>q.id===from+'_'+to),back=spec.rooms[to].spots.find(q=>q.id===to+'_'+from);
   p.exit.enter=back.stand.slice();p.exit.walkIn=[back.stand[0]+20*p.exit.dx,back.stand[1]+20*p.exit.dy];
 }
 return spec;
}
function installTess(plan){
 const at=id=>plan.rooms[destination(id)];
 const block=(id,x,y,w,h)=>{at(id).blocks.push([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);at(id).furniture.push([x,y,x+w,y+h])};
 for(const id of [...SHIP,'wall'])at(id).mapHidden=true;
 for(const id of SHIP)at(id).floor=[[330,600],[1670,600],[1880,958],[120,958]];
 at('kitchen').start={x:700,y:800,face:'back'};at('bed').start={x:700,y:800,face:'back'};
 at('cabin').start={x:900,y:850,face:'back'};
 block('cabin',650,700,220,52);block('cabin',1130,700,220,52);
 at('wall').start={x:1000,y:850,face:'back'};
 block('club',1126,486,178,60);
 const spot=(id,p)=>at(id).spots.push({face:'back',text:p.name,...p});
 // The ways through. A tap goes straight in once a way is open. Until then it's something to try.
 const way=(from,to,name,words,box,stand,face,dx,dy,walkIn,more={})=>({id:from+'_'+to,name,words,text:name,inspectable:true,box,stand,face,exit:{shortcut:true,only:true,to:destination(to),dx,dy,walkIn},...more});
 const ways=[
   ['dock',way('dock','cabin','cockpit',['cockpit','cockpit door','glass door','ship door','keyhole'],[1436,585,1690,722],[1470,607],'right',1,0,[560,840],{inside:'calib'})],
   ['cabin',way('cabin','dock','way out',['door','dock','outside'],[70,160,440,880],[430,690],'left',-1,0,[1400,592])],
   ['cabin',way('cabin','kitchen','kitchen door',['kitchen'],[1580,160,1930,880],[1570,690],'right',1,0,[600,760])],
   ['kitchen',way('kitchen','cabin','cockpit door',['cockpit'],[70,160,420,880],[430,690],'left',-1,0,[1420,760])],
   ['kitchen',way('kitchen','bed','bedroom door',['bedroom'],[1580,160,1930,880],[1570,690],'right',1,0,[600,760])],
   ['bed',way('bed','kitchen','kitchen door',['kitchen'],[70,160,420,880],[430,690],'left',-1,0,[1420,760])],
   ['club',way('club','wall','wooden wall',['wall','panel','secret door'],[706,110,858,452],[786,560],'back',0,-1,[1000,851])],
   ['wall',way('wall','club','way to the Trophy Room',['trophy room'],[808,880,1192,1125],[1000,960],'front',0,1,[786,680])],
   ['store',way('store','wall','wall',['wall','little door','secret door'],[694,262,806,452],[752,520],'back',1,0,[640,705])],
   ['wall',way('wall','store','way to the Old Store',['old store'],[110,300,384,880],[430,720],'left',-1,0,[700,640])]
 ];
 for(const [id,p] of ways)at(id).spots.unshift(p);
 for(const [id,p] of ways){
   const back=at(p.exit.to.slice(3)).spots.find(q=>q.exit?.shortcut&&q.exit.only&&q.exit.to===destination(id));
   p.exit.enter=back.stand.slice();
 }
 // The Trophy Room
 spot('club',{id:'statue',name:'tall trophy',words:['statue','silver trophy','trophy'],box:[1118,262,1312,560],stand:[1050,628],face:'right',when:()=>!tess.met});
 spot('club',{id:'plinth',name:'empty stand',words:['stand','sign'],box:[1118,450,1312,562],stand:[1050,628],face:'right',when:()=>!!tess.met});
 // Under the blue door
 spot('launch',{id:'doornote',name:'paper ship',words:['paper','paper spaceship','note'],box:[1478,756,1626,856],stand:[1440,800],face:'right',when:()=>tess.note==='out'&&!s.unlocked});
 // Behind the wall
 spot('wall',{id:'hole_a',name:'low spy hole',words:['spy hole','hole'],box:[590,226,730,392],stand:[660,560]});
 spot('wall',{id:'hole_b',name:'middle spy hole',words:[],box:[912,190,1068,372],stand:[990,560]});
 spot('wall',{id:'hole_c',name:'high spy hole',words:[],box:[1262,172,1402,350],stand:[1330,560]});
 spot('wall',{id:'marks',name:'marks on the post',words:['marks','post','names'],box:[1126,60,1236,440],stand:[1180,560]});
 spot('wall',{id:'nest',name:'cushion',words:['cushion','crumbs','torch','jar'],box:[1330,600,1600,790],stand:[1270,760],face:'right'});
 block('wall',1350,690,230,60);
 // Your cockpit
 spot('cabin',{id:'shipname',name:'name plate',words:['name','plate'],box:[884,484,1116,548],stand:[1000,625]});
 spot('cabin',{id:'paintpot',name:'paint pot',words:['paint','brush'],box:[1384,470,1500,596],stand:[1430,650]});
 // Your kitchen
 spot('kitchen',{id:'snack',name:'bread board',words:['sandwich','snack','board','bread'],box:[880,290,1160,470],stand:[1020,650]});
 spot('kitchen',{id:'icebox',name:'fridge',words:[],box:[1366,116,1545,545],stand:[1430,640]});
 spot('kitchen',{id:'porthole',name:'round window',words:['window','earth'],box:[480,96,700,316],stand:[600,640]});
 spot('kitchen',{id:'cactus',name:'cactus',words:['plant'],box:[966,60,1078,190],stand:[1020,640]});
 spot('kitchen',{id:'jars',name:'jars',words:['jar','shelf'],box:[734,106,1306,216],stand:[900,640]});
 spot('kitchen',{id:'tiles',name:'tiles',words:['wall'],box:[740,216,1300,392],stand:[800,640]});
 spot('kitchen',{id:'cupboards',name:'cupboards',words:['cupboard','drawers'],box:[698,452,1342,598],stand:[1150,650]});
 // Your bedroom
 spot('bed',{id:'under',name:'under the bed',words:['tiny door','under bed'],box:[566,540,1040,606],stand:[880,650]});
 spot('bed',{id:'bunk_mine',name:'my bed',words:['bed','bunk','blanket','pillow'],box:[560,330,1040,540],stand:[760,650]});
 spot('bed',{id:'bunk_top',name:'top bunk',words:['ladder','top bed'],box:[560,80,1130,330],stand:[1010,650]});
 spot('bed',{id:'lamp_bed',name:'lamp',words:['light','table'],box:[1176,300,1340,566],stand:[1257,640]});
 spot('bed',{id:'poster_bed',name:'poster',words:['picture'],box:[1366,90,1530,320],stand:[1440,640]});
 spot('cabin',{id:'cord',name:'cord',words:['lights','light','string','light cord'],box:[1296,40,1384,322],stand:[1340,625]});
 spot('cabin',{id:'hanger',name:'hanging hook',words:['hook','decoration'],box:[800,40,900,236],stand:[850,625]});
 spot('cabin',{id:'seat_mine',name:'my seat',words:['seat','pilot’s seat',"pilot's seat",'chair'],box:[640,440,880,756],stand:[760,800]});
 spot('cabin',{id:'seat_other',name:'other seat',words:[],box:[1120,440,1360,756],stand:[1240,800]});
 spot('cabin',{id:'controls',name:'controls',words:['desk','buttons','switches','window','windscreen','horn','radio'],box:[600,60,1400,550],stand:[1000,625]});
 spot('cabin',{id:'wardrobe',name:'locker',words:['clothes','helmets','suit'],box:[456,196,592,520],stand:[545,625]});
 spot('cabin',{id:'shelf_mine',name:'shelves',words:['shelf','treasures'],box:[1392,86,1560,384],stand:[1470,625]});
 spot('cabin',{id:'surprise',name:'something new',words:['surprise','drawing','note'],box:[676,786,836,906],stand:[900,850],face:'left',when:()=>['milo','letter'].includes(mine.left)});
}

// ---- Sounds ----
function tone(from,to,secs,type='sine',vol=.06,wait=0){
 if(!soundOn)return;
 try{
   AC=AC||new(window.AudioContext||window.webkitAudioContext)();
   const t=AC.currentTime+wait,o=AC.createOscillator(),g=AC.createGain();
   o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+secs);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.setValueAtTime(vol,t+secs*.7);g.gain.exponentialRampToValueAtTime(.0001,t+secs);
   o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+secs+.05);
 }catch{}
}
const clang=()=>{tone(1250,1180,.5,'triangle',.08);tone(830,790,.7,'square',.03,.02);tone(1250,1200,.25,'triangle',.05,.34)};
const swish=()=>tone(900,2600,.18,'sine',.03);
const whoosh=()=>{tone(90,60,.3,'square',.05);tone(240,900,.55,'sawtooth',.03,.22);tone(900,300,.3,'sine',.04,.7)};
const clunk=()=>{tone(150,70,.18,'square',.07);tone(95,60,.25,'triangle',.09,.16)};
const hiss=()=>{for(let i=0;i<9;i++)tone(3200+i*170,2100+i*90,.7,'sawtooth',.004,i*.03)};

// ---- Pictures drawn here until there are painted ones ----
const uriOf=(inside,w=100,h=100)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'">'+inside+'</svg>');
const board=(w,h,inside)=>'<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" style="overflow:visible">'+inside+'</svg>';
const wingsArt='<path d="M50 34C36 12 14 12 4 22C12 24 14 28 10 34C18 34 20 40 18 46C30 46 42 44 50 38C58 44 70 46 82 46C80 40 82 34 90 34C86 28 88 24 96 22C86 12 64 12 50 34Z" fill="#f4d47a" stroke="#5b3a12" stroke-width="3" stroke-linejoin="round"/>'+
 '<circle cx="50" cy="32" r="11" fill="#e8b440" stroke="#5b3a12" stroke-width="3"/><circle cx="50" cy="32" r="4" fill="#5b3a12"/>'+
 '<path d="M46 43H54V84H70V92H63V97H54V92H46Z" fill="#e8b440" stroke="#5b3a12" stroke-width="3" stroke-linejoin="round"/>';
const paperShipArt='<path d="M4 62L50 6L96 62L62 58L50 74L38 58Z" fill="#cdb8f2" stroke="#4a3a78" stroke-width="3" stroke-linejoin="round"/><path d="M50 6V74L38 58Z" fill="#a98fe0" stroke="#4a3a78" stroke-width="2.500" stroke-linejoin="round"/><path d="M38 58L30 84L50 74L70 84L62 58" fill="#b9a1ea" stroke="#4a3a78" stroke-width="3" stroke-linejoin="round"/>';
const zzz='<g class="zzz" fill="#fff" stroke="#1d2c44" stroke-width="3" paint-order="stroke" font-family="Andika,sans-serif" font-weight="800"><text x="0" y="30" font-size="30">z</text><text x="24" y="8" font-size="42">Z</text><text x="58" y="-22" font-size="54">Z</text></g>';

// The painted cadets wear orange trim. The same pictures in another colour make Tess, her trophy self, and the child's own suit.
const plainArt=Object.fromEntries(Object.entries(roomArt).filter(([k,v])=>/^cadet_\d/.test(k)&&typeof v==='string'));
const suits={orange:null,red:[356,1.05,.92],gold:[45,1.05,1.12],green:[138,.72,.84],blue:[211,.82,.98],purple:[270,.62,.96],pink:[326,.62,1.12],silver:'silver'};
async function recolour(src,how,over){
 const im=new Image();im.src=src;await im.decode();
 const c=window.document.createElement('canvas'),w=c.width=im.naturalWidth,h=c.height=im.naturalHeight,x=c.getContext('2d',{willReadFrequently:true});
 // A hat needs a little room above the helmet.
 const k=over?.87:1;x.drawImage(im,w*(1-k)/2,h*(1-k),w*k,h*k);
 const px=x.getImageData(0,0,w,h),d=px.data;
 if(how)for(let i=0;i<d.length;i+=4){
   if(d[i+3]<8)continue;
   const r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255;
   if(how==='statue'){
     const l=Math.min(1,.12+.98*(.3*r+.59*g+.11*b));
     d[i]=l*226;d[i+1]=l*236;d[i+2]=l*248;continue;
   }
   const top=Math.max(r,g,b),low=Math.min(r,g,b),span=top-low;
   if(top!==r||!span)continue;
   const hue=((g-b)/span*60+360)%360,sat=span/top,y=(Math.floor(i/4/w)/h-1+k)/k;
   // The face and hair keep their own colours.
   const head=y>.07&&y<.42;
   if(hue>(head?25:31)&&hue<345||sat<(head?.72:.5)||top<(head?.62:.4))continue;
   if(how==='silver'){const l=.35+.55*top-.12*sat;d[i]=l*246;d[i+1]=l*252;d[i+2]=l*262;continue}
   const [H,S1,V1]=how,S2=Math.min(1,sat*S1),V=Math.min(1,top*V1),turn=n=>(n+H/60)%6,f=n=>V*(1-S2*Math.max(0,Math.min(turn(n),4-turn(n),1)));
   d[i]=f(5)*255;d[i+1]=f(3)*255;d[i+2]=f(1)*255;
 }
 x.putImageData(px,0,0);
 if(over){
   // Sit it on the helmet, wherever the helmet is in this picture.
   const row=Math.round(h*(1-k+.2*k))*w*4;let l=w,r=0;
   for(let i=0;i<w;i++)if(d[row+i*4+3]>200){l=Math.min(l,i);r=Math.max(r,i)}
   const hat=new Image();hat.src=hats[over].src;await hat.decode();
   const wide=(r-l)*hats[over].wide,tall=wide*hat.naturalHeight/hat.naturalWidth;
   x.drawImage(hat,(l+r-wide)/2,Math.max(0,h*(1-k+hats[over].sits*k)-tall),wide,tall);
 }
 return c.toDataURL('image/png');
}
const potHat='<path d="M18 62C14 26 34 8 60 8S106 26 102 62Z" fill="#2f4f9a" stroke="#16223f" stroke-width="4"/><path d="M28 46Q32 22 54 17" stroke="#7fa0e0" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M8 60H112V72H8Z" fill="#eef2f7" stroke="#16223f" stroke-width="4" stroke-linejoin="round"/><path d="M102 40L138 30" stroke="#16223f" stroke-width="17" stroke-linecap="round"/><path d="M104 40L137 31" stroke="#e8a33c" stroke-width="10" stroke-linecap="round"/>';
const hats={
 ears:{name:'Cat ears',wide:.86,sits:.1,src:uriOf('<path d="M12 60L18 6L52 40Z M108 60L102 6L68 40Z" fill="#3a2f3f" stroke="#16121c" stroke-width="4" stroke-linejoin="round"/><path d="M21 48L24 22L42 40ZM99 48L96 22L78 40Z" fill="#ff9fb6"/><path d="M8 62Q60 26 112 62" fill="none" stroke="#3a2f3f" stroke-width="8"/>',120,66)},
 spinner:{name:'Propeller',wide:.74,sits:.12,src:uriOf('<path d="M22 74Q22 34 60 34T98 74Z" fill="#e5483d" stroke="#16223f" stroke-width="4"/><path d="M46 74Q46 36 60 34T74 74Z" fill="#ffd35e" stroke="#16223f" stroke-width="3"/><path d="M60 34V16" stroke="#16223f" stroke-width="7"/><path d="M60 15C44 0 14 2 8 14C22 24 44 24 60 15C76 24 98 24 112 14C106 2 76 0 60 15Z" fill="#58b7d8" stroke="#16223f" stroke-width="4"/><circle cx="60" cy="15" r="6" fill="#fff" stroke="#16223f" stroke-width="3"/><path d="M14 74H106V84H14Z" fill="#2f6fb5" stroke="#16223f" stroke-width="4"/>',120,86)},
 party:{name:'Party hat',wide:.5,sits:.12,src:uriOf('<path d="M12 96L50 12L88 96Z" fill="#ff7bb0" stroke="#16223f" stroke-width="4" stroke-linejoin="round"/><path d="M36 43L66 47L71 58L28 60Z" fill="#ffe27a"/><path d="M22 74L78 72L84 86L16 88Z" fill="#7fd6c3"/><circle cx="50" cy="12" r="11" fill="#fff" stroke="#16223f" stroke-width="4"/>',100,100)},
 pot:{name:'Cooking pot',wide:.98,sits:.125,src:uriOf(potHat,146,76)}
};
// Tess's own suit is purple. Until she sneezes, she's silver and has Bea's pot on her head.
const tessArt={};
const tessReady=Promise.all(['front','left','right'].flatMap(face=>[
 recolour(plainArt['cadet_6_'+face],suits.purple).then(url=>tessArt[face]=url),
 recolour(plainArt['cadet_6_'+face],'statue','pot').then(url=>tessArt['statue_'+face]=url)
])).then(()=>{if(host)refresh();dressTess()},()=>{});

// ---- Where she is ----
// Two places in each room. If the child stops where she is, she goes to the other one.
const TESS_AT={club:[[1215,640],[1420,790]],dock:[[1000,650],[700,650]],wall:[[1120,650],[860,760]],
 cabin:[[1040,850],[1470,770]],kitchen:[[800,790],[1240,800]],bed:[[1130,800],[680,850]]};
let tessSpot=0;
// The next room is drawn before the child is in it, so the room can be named.
const tessHere=(room=mouth())=>!!tess.met&&!tess.gone&&((tess.at||'club')===room||tess.at==='cabin'&&aboardShip(room));
let tessFace='front',statueFace='front';
const tessMates=(room=mouth())=>{
 if(!tessHere(room))return [];
 const [x,y]=TESS_AT[room][tessSpot];
 return [{id:'tess',look:6,name:'Tess',room:destination(room),x,y,face:tessFace,tall:.98}];
};
function dressTess(room=mouth()){
 if(!host||!tessHere(room))return;
 const img=host.engine.roomEls[destination(room)].querySelector('.mate[data-art^="cadet_6_"] img');
 if(img&&tessArt[tessFace]&&img.dataset.pose!=='tess-'+tessFace){img.src=tessArt[tessFace];img.dataset.pose='tess-'+tessFace}
}
// She looks at the child. So does the trophy, but only when the child isn't looking.
let lookTimer=0,still=0;
function watchTess(){
 clearInterval(lookTimer);tessFace=statueFace='front';still=0;
 if(!TESS_AT[mouth()])return;
 lookTimer=setInterval(()=>{
   const a=host.world.state;
   if(mouth()==='club'&&!tess.met){
     const x=1215,toward=a.x<x?'right':'left',looking=a.face===toward||a.face==='back'&&Math.abs(a.x-x)<260;
     still=host.engine.walking||looking||READ.open?0:still+1;
     const face=still>3?(a.x<x?'left':'right'):'front';
     if(face!==statueFace){statueFace=face;host.engine.roomEls.ks_club.querySelector('[data-prop=statue] image')?.setAttribute('href',tessArt['statue_'+face]||'')}
     return;
   }
   if(!tessHere())return;
   // Standing just in front of the child hides them, too.
   const near=([x,y])=>Math.abs(a.x-x)<125&&a.y-y<120&&y-a.y<270;
   if(!host.engine.walking&&!READ.open&&near(TESS_AT[mouth()][tessSpot])&&!near(TESS_AT[mouth()][1-tessSpot])){
     tessSpot=1-tessSpot;tessFace='';
   }
   const x=TESS_AT[mouth()][tessSpot][0],face=Math.abs(a.x-x)<110?'front':a.x<x?'left':'right';
   if(face!==tessFace){
     tessFace=face;
     if(!cast[mouth()]){host.engine.setMates(tessMates());dressTess()}
   }
   dressTess();
 },260);
}
const calm=()=>!READ.open&&!widget&&!modal.open&&!MENU.open&&!coachOpen()&&!exhibitOpen()&&!GMQCards.isOpen()&&!host.engine.busy&&!host.engine.walking&&!window.document.querySelector('dialog[open]');
// Something to say on the way in waits for a quiet moment, and is dropped if the child leaves first.
let hello=0;
function whenCalm(fn,tries=40){
 clearTimeout(hello);const room=mouth();
 const go=()=>{if(mouth()!==room)return;if(calm())return fn();if(tries-->0)hello=setTimeout(go,250)};
 hello=setTimeout(go,500);
}
function tessArrives(room){
 // She waits where she said she'd be. After that she goes home the secret way while the child is somewhere else. Now and then she's at the spy holes.
 const from=tess.last;tess.last=room;tess.since=true;tessSpot=0;
 if(tess.met&&!tess.due&&!['dock','club','wall',...SHIP].includes(room)){
   tess.gone=false;
   tess.trips=(tess.trips??0)+1;
   tess.at=held('wings')&&tess.wall&&tess.trips%4===3?'wall':'club';
   save();
 }
 if(room!=='dock'&&!aboardShip(room)&&mine.visits){mine.away=true;mine.from=room;save()}
 if(room==='dock'&&mine.visits)cabinLeft();
 watchTess();
 if(room==='club'&&!tess.met&&!tess.inside){
   tess.inside=true;save();
   return whenCalm(()=>tSay('You step inside. Silver cups. Old photos. There’s nobody here. So who was counting?'));
 }
 if(room==='club'&&tess.gone)return;
 if(room==='dock'&&tess.at==='dock'&&!tess.raced){
   tess.raced=true;tess.due=false;save();
   return whenCalm(()=>raceTalk());
 }
 if(room==='wall'&&!tess.behind){
   tess.behind=true;save();
   return whenCalm(()=>tSay('It’s narrow and dusty behind the wall. Three spots of light shine through the wood.'));
 }
 if(room==='cabin')return cabinArrives(from);
 if(room==='kitchen')return kitchenArrives();
 if(room==='bed')return bedArrives();
 clothesTalk(room);
}

// ---- The blue door, before it opens ----
// The child stays at the door, as with somebody they're talking to, until they leave.
function blueDoor(){
 if(s.unlocked)return null;
 const first=!tess.door;
 const heard=(key,lines,noise)=>()=>{
   noise?.();
   const line=stay(key,lines),n=tess.door=(tess.door??0)+1;
   // The paper ship slides out while the child is reading, so the words and the picture agree.
   const out=!tess.who&&tess.note!=='out';
   if(out){tess.note='out';swish()}
   save();refresh();
   atDoor(line+(out?' Swish! A paper spaceship slides out from under the door.':''));
 };
 return ['A small cup is carved above the keyhole.'+(first?' Somebody is talking behind the door.':''),{
   ...(tess.note==='out'?{'Pick up the paper ship':paperShip}:{}),
   Listen:heard('listened',['“Five… four… three… two…” It goes quiet. “Oh, bother,” says the voice.','“Five… four… three… two… Nope!”','You hear humming. Then CRASH! Then a small voice. “I’m fine!”','Somebody is snoring. Then somebody says, “I’m not asleep, I’m practising.”']),
   Knock:heard('knocked',['Everything goes quiet. “Nobody’s in here!” says a voice.','“STILL nobody!”','“Knock, knock,” says the voice. It waits. “You’re meant to say, ‘Who’s there?’”','“This is a cupboard! It’s full of mops!”'],()=>{tone(180,120,.09,'square',.06);tone(180,120,.09,'square',.06,.2)}),
   'Peek through the keyhole':heard('peeked',['It’s very dark in there. Then the dark blinks.','You see something silver. It moves away, fast.','A tiny bit of paper is stuck over the keyhole. It says, “NO PEEKING”.'])
 }];
}
function atDoor(line){
 if(s.unlocked)return tSay(line);
 const [,choices]=blueDoor(),[paper]=Object.keys(choices);
 tSay(line,[...Object.entries(choices).map(([name,act])=>[name,act,name===paper&&paper!=='Listen']),['Leave',()=>{}]]);
}
function paperShip(){
 const send=who=>()=>{
   tess.who=who;tess.note='';save();refresh();swish();
   const back={pilot:'PILOTS DON’T KNOCK. THEY LAND.',monster:'GOOD. I LIKE MONSTERS.',nobody:'THEN WHO IS HOLDING MY CRAYON?'}[who];
   chat('You slide it back under the door. Scribble, scribble. Swish! Now it says, “'+back+'”',
     ['Write “Can I come in?”',()=>{swish();atDoor('Scribble, scribble. Swish! “SORRY. TROPHIES ONLY.”')}],['Listen',()=>blueDoor()[1].Listen()],['Knock',()=>blueDoor()[1].Knock()]);
 };
 chat('You unfold the paper ship. A purple crayon rolls out. Somebody has written, “WHO ARE YOU?”',
   ['Write “A pilot”',send('pilot')],['Write “A monster”',send('monster')],['Write “Nobody”',send('nobody')]);
}
// The steel key turns, and the blue door slides up into the wall while the child watches.
function slideDoor(){
 clunk();whoosh();
 say('CLUNK! The steel key turns. The wall starts to hum. SWOOOOSH! The blue door slides open!'+(tess.door&&!tess.met?' Behind it, the counting stops.':''),
   [['Go in!',()=>go(world.here('launch_club')),true],leave]);
 // The room is drawn again straight after this, with the door open. The shut one goes on top, and slides away.
 requestAnimationFrame(()=>{
   const room=host.engine.roomEls.ks_launch,door=window.document.createElement('div');
   door.className='slidingDoor';door.innerHTML='<img alt="" src="'+roomArt.Door_shut+'">';
   room.append(door);puff(room,1720,560,9);
   setTimeout(()=>door.remove(),noMotion()?500:1700);
 });
}
function puff(room,x,y,n){
 if(noMotion())return;
 const box=window.document.createElement('div');box.className='puffs';box.style.cssText='left:'+x+'px;top:'+y+'px';
 box.innerHTML=many(n,i=>'<i style="--a:'+Math.round(i*360/n)+'deg;--d:'+(i%3)*.12+'s"></i>');
 room.append(box);setTimeout(()=>box.remove(),2200);
}

// ---- What everyone says about her ----
// One question each. Nobody needs to be asked. After the child has met her, everyone has something new to say.
const gossip={
 dock:['What are you looking at?','“A girl called Tess went into the Old Store. I waited for her to come out. Then she tapped me on the shoulder!”','“You met Tess? Did she walk through a wall?”'],
 mess:['Who were you talking to?','“Tess! She asked me what comes after two. I said three. She said, ‘Not THAT way!’ and ran off.”','“Tess? Tell her it’s three. I checked.”'],
 bea:['Where’s your big pot?','“Tess borrowed it. She left me a note. It says, ‘GONE TO JUPITER. BACK BEFORE SOUP.’”','“You found Tess? Is my pot all right? No. Don’t tell me.”'],
 shield:['Are you looking for someone?','“Tess! We started playing hide-and-seek on Tuesday. I still haven’t found her!”','“You FOUND her? Don’t tell me where! I’m still looking.”'],
 engine:['What’s so funny?','“Tess asked how long I can stand still. I did eleven seconds. She did nine minutes! Then she asked if I had any silver paint.”','“So THAT’S where my silver paint went!”'],
 weapons:['Who dented your target?','“Tess did, with a bread roll. It was a very old bread roll.”','“Tell Tess I kept that bread roll. It broke my ruler.”'],
 nav:['Were you singing?','“You heard that? I dropped my pencil behind the wall. The wall gave it back. It said, ‘Nice song.’”','“That was TESS? I’ve been saying thank you to the wall for two weeks!”'],
 leo:['What’s that paper ship?','“It came under my door. It said, ‘DO YOU HAVE ANY CHEESE?’ I wrote yes. Now I don’t.”','“Tess has my cheese? Is there any left?”'],
 power:['Is something wrong?','“Beep. One cadet missed lunch. One sandwich is missing too. This is not a hard sum.”','“Beep. Tess found. Sandwich not found.”']
};
// Sal's wall and Leo's paper ship don't have a name yet, so they come up again when the child hears who it might be.
const namesTess=['dock','mess','bea','shield','engine','weapons'];
function tessAsk(who,tell){
 const line=gossip[who];if(!line)return [];
 const met=!!tess.met,text=line[met?2:1];
 const fn=()=>{if(namesTess.includes(who)&&!tess.heard){tess.heard=true;save()}return text};
 return [[met?'I met Tess!':line[0],tell?()=>tell(fn()):fn]];
}
function askJoInside(){
 if(mine.open)return ['I’ve been inside my ship!',()=>say('“I know! I saw you bouncing on the seat.”',[['Back',meetJo],leave])];
 if(held('wings'))return ['Look! The cockpit key!',()=>say('“You found it! Well, go on! What are you waiting for?”',[['Back',meetJo],leave])];
 return ['How do I get inside my ship?',()=>{
   tess.heard=true;save();
   say('“You need the little key with wings. Tess had it last. She was swinging it round and round her finger.”',[
     ['Who’s Tess?',()=>say('“A cadet, like you. You’ll hear her before you see her. She counts backwards.”',[['Back',meetJo],leave])],['Back',meetJo],leave]);
 }];
}

// ---- The cockpit door, from outside ----
function shipDoor(){
 if(mine.open)return null;
 const again=text=>()=>tryObject({id:'dock_cabin'},'',text);
 return ['A glass door covers the cockpit. The keyhole has two tiny wings.',{
   ...(held('wings')?{'Use the cockpit key':openShip}:{}),
   'Look inside':again('You press your nose to the glass. Two seats! Rows of switches! And one big red button that says, “DO NOT PRESS”.'),
   'Pull the handle':()=>{
     tone(140,90,.12,'square',.06);tess.heard=true;save();
     tryObject({id:'dock_cabin'},'','Clunk. It’s locked. Jo looks over. “Tess had that key last!” she calls.');
   },
   Knock:again('Tap, tap. Nobody’s home. It’s your ship, so you’re the one who should be in there.')
 }];
}
// Tapping the ship offers the cockpit first. Five buttons fit, so anything after that moves one step away.
function hullSay(text,choices){
 const door=mine.open?['Climb in',()=>present(()=>goThere('dock_cabin')),true]:held('wings')?['Use the cockpit key',()=>openShip(),true]:['Try the cockpit door',()=>tryObject({id:'dock_cabin'})];
 const back=choices[choices.length-1],rest=choices.slice(0,-1),list=[door,...rest];
 if(list.length>4){
   const more=list.find(c=>c[0]==='More options'),others=list.filter(c=>c!==more),later=others.splice(3);
   list.splice(0,9,...others,['More options',()=>later.length?say('What else would you like to try?',[...later,...(more?[['Something else',more[1]]]:[]),back]):more[1]()]);
 }
 say(text,[...list,back]);
}
function openShip(){
 mine.open=true;mine.light??='warm';save();refresh();hiss();clunk();
 requestAnimationFrame(()=>puff(host.engine.roomEls.ks_dock,1565,660,10));
 tSay('The tiny wings turn. Click! Hisssss… The glass door lifts all by itself.'+(tessHere()?' “Ooooh,” says Tess.':''),[['Climb in',()=>present(()=>goThere('dock_cabin')),true],['Not yet',()=>{}]]);
}

// ---- Inside the Trophy Room ----
function trophyCup(){
 const again=text=>()=>tryObject({id:'cups'},'',text);
 return ['Someone filled a silver trophy with pencils. There’s even a pen in there!',{
   'Look closer':again('It’s for “BEST AT KEEPING SECRETS”. The trophy is screwed to the table. That’s odd.'),
   'Take a pencil':again('Every pencil has been chewed. You put it back and wipe your fingers.'),
   'Tilt it':()=>{
     if(tess.wall)return tSay('Clunk. The trophy tilts and springs back. The wall is already open.');
     openSecretWall();
     tSay('The trophy tilts over like a handle. CLUNK! Part of the wall swings open!'+(tess.met?'':' “Oh no,” says somebody.'),
       [['Go in',()=>present(()=>goThere('club_wall'))],['Leave',()=>{}]]);
   }
 }];
}
function openSecretWall(){tess.wall=true;save();clunk();refresh();namePlaces()}
function woodenWall(){
 if(tess.wall)return null;
 const again=text=>()=>tryObject({id:'club_wall'},'',text);
 return ['The wood looks the same all the way along. But cool air is blowing out of this bit.',{
   Knock:()=>{tone(120,80,.14,'triangle',.1);tryObject({id:'club_wall'},'','BONK. It sounds hollow.')},
   Push:again('It wobbles. Something is holding it shut.'),
   Listen:again(tess.met?'You hear tiny footsteps. They’re getting further away.':'Far, far away, someone is singing about a potato.')
 }];
}
function hooksOptions(){
 const again=text=>()=>tryObject({id:'hooks'},'',text);
 return ['Three hooks hang from a metal rail. The middle one is polished smooth.',{
   'Look closer':again('Lots of hands have touched the middle hook. The other two are dusty.'),
   'Pull the middle hook':pullHook
 }];
}
function pullHook(){
 if(tess.wall){clunk();return tSay('Click! The hook moves down and springs back. The little door is already open.')}
 if(tess.met){openSecretWall();return tSay('Click! The hook tips down. CLUNK! A little door swings open in the wall!',[['Go in',()=>present(()=>goThere('store_wall'))],['Leave',()=>{}]])}
 clunk();
 const no=text=>()=>{clunk();chat(text+' The little door bangs shut.',['Pull the hook again',pullHook])};
 chat('Click! A little door opens in the wall, as wide as your thumb. Then it stops. “What’s the password?” says the wall.',
   ['“Please.”',no('“Ooh, good manners. But no.”')],['“Sausages!”',no('“So close! No.”')],['“Who are you?”',no('“That’s a very long password. No.”')]);
}
function plainWall(){
 if(tess.wall)return null;
 const again=text=>()=>tryObject({id:'store_wall'},'',text);
 return ['A thin crack runs up the wall, across and down again. It’s the shape of a little door.',{
   'Look closer':again('There’s no handle. The floor in front of it is very clean.'),
   Knock:again(tess.met?'BONK. It sounds hollow.':'“There’s nobody in this wall,” says the wall.'),
   Push:again('It won’t open from here. Something is holding it shut.')
 }];
}

// ---- Best at standing still ----
function statueOptions(){
 const tries=tess.tries??0;
 const poke=line=>()=>{
   tess.tries=tries+1;save();
   if(tries>=2)return sneeze(line);
   tryObject({id:'statue'},'',line);
 };
 return ['A tall silver trophy with a cooking pot on its head. The sign says, “BEST AT STANDING STILL”.',{
   'Look closer':poke(['The trophy’s nose twitches. You’re almost sure it did.','One silver eye looks at you. Then it looks at the ceiling.'][tries%2]),
   'Say hello':poke(['“Trophies can’t talk,” says the trophy.','“I’m made of metal,” says the trophy. “Clang.”'][tries%2]),
   Wait:poke(['You wait. The trophy waits. One of you is breathing very loudly.','The trophy’s knees are wobbling.'][tries%2]),
   'Tickle its nose':()=>sneeze('')
 }];
}
function sneeze(line){
 tess.met=true;tess.heard=true;tess.at='club';tess.gone=false;save();
 clang();refresh();host.engine.setMates(tessMates());watchTess();dressTess();
 const room=host.engine.roomEls.ks_club,img=room.querySelector('.mate[data-art^="cadet_6_"] img');
 if(img?.animate&&!noMotion()){
   img.animate([{filter:'grayscale(1) brightness(1.35)',transform:'translateY(-22%)'},{filter:'grayscale(1) brightness(1.35)',transform:'none',offset:.3},{filter:'none',transform:'none'}],{duration:1500,easing:'ease-out'});
 }
 tSay((line?line+' ':'')+'AAAA-CHOO! The pot falls off. CLANG! “Oh, bother,” says the trophy. It’s a girl!',[['“You’re not a trophy!”',firstTalk,true]]);
}
const shipKnown=()=>S.ship?'You’re the pilot of '+S.ship+'!':'You’re the pilot of the ship with no name!';
// The questions from the first meeting. Each one stays until it has been asked, and any left over can be asked later.
const FIRST=[
 {id:'shy',q:'Why didn’t you give me the key?',a:'“I wanted to! But I’m shy with new people. So I hid in here and practised being a trophy instead.”',key:true,club:true},
 {id:'inside',q:'Did you go inside my ship?',a:'“No! It’s YOUR ship. I looked through the glass. There’s a big red button in there. I looked at it a LOT.”',key:true},
 {id:'trophy',q:'Why were you a trophy?',a:'“I heard the door, so I froze! I can stand still for nine whole minutes. Then my nose itches.”'},
 {id:'ship',q:'How do you know my ship?',a:()=>'“I can see it from—” Tess puts both hands over her mouth. “Nothing. Never mind.'+(held('wings')?'':' Look! A key!')+'”'},
 {id:'locked',q:'This room was locked!',a:'“I know. Isn’t it good? Nobody comes in. Apart from you.”',club:true}
];
for(const t of FIRST)t.when=()=>!!tess.left?.includes(t.id)&&(!t.club||mouth()==='club')&&!(t.id==='inside'&&tess.invited);
function firstAsks(key,next){
 return FIRST.filter(t=>(key||!t.key)&&!wasAsked(t)).slice(0,3).map(t=>[t.q,()=>{tess.asked.push(t.id);save();next(said(t.a))}]);
}
function firstTalk(){
 tess.hello=true;save();
 const who={monster:'“Wait. Are you the MONSTER?” She looks very pleased. ',nobody:'“Oh! You’re Nobody! I’ve heard so much about you.” ',pilot:'“You’re the one who knocked!” '}[tess.who]||'';
 const twin=myCadet()===6?' Hey! You’ve got my hair!':'';
 facePart({person:true});
 const next=line=>{const asks=firstAsks(false,next);tSay(line,[...asks,['What’s that on your finger?',()=>keyTalk(),asks.length<3],['Leave',()=>{}]])};
 next(who+'“I’m Tess! '+shipKnown()+twin+'”');
}
function keyTalk(line=''){
 const next=line=>tSay(line,[...firstAsks(true,next),['Take the key',takeKey,true],['Leave',()=>{}]]);
 next(line||'A little key with wings spins round her finger. “It was stuck in your ship’s door! So I locked up and kept it safe.”');
}
function takeKey(){
 if(!held('wings')&&!world.take('tess_key'))return;
 tess.left=FIRST.filter(t=>!wasAsked(t)).map(t=>t.id);
 save();show();drawBag();chime();
 tSay('You put the cockpit key in your bag. It’s still warm. “I’ll race you to your ship!” says Tess.',[
   ['Ready, steady, GO!',()=>{
     tess.at='dock';tess.due=true;tess.gone=true;tess.raced=false;save();
     host.engine.setMates([]);clunk();
     parting.facing=null;sayCard('You look at the door. It hasn’t moved. When you turn round, Tess has gone.');
     setTimeout(()=>{tess.gone=false;save()},50);
   },true],
   ['Wait! I’ve got questions.',()=>tessHome('“Ask me anything! Well, nearly anything.”')]]);
}
// After the race. She waits by the ship, so these can still be asked there until it's open.
const RACE=[
 {id:'beat',q:'How did you beat me?',a:'“I can’t tell you. It’s a secret. It’s a very DUSTY secret.”'},
 {id:'comein',q:'Do you want to come inside?',a:'“You go first. It’s your ship.” She whispers, “Tell me if the seats bounce.”'}
];
for(const t of RACE)t.when=()=>mouth()==='dock'&&!mine.open;
function raceTalk(line='Tess is leaning on your ship. There’s a cobweb on her helmet. “What took you so long?”',clue=false){
 facePart({person:true});
 const asks=RACE.filter(t=>!wasAsked(t)).map(t=>[t.q,()=>{tess.asked.push(t.id);save();raceTalk(t.a,clue)}]);
 if(wasAsked(RACE[0])&&!clue)asks.unshift(['Give me a clue!',()=>raceTalk(CLUE,true)]);
 tSay(line,[...asks,...(mine.open?[]:[['Open my ship!',openShip,true]]),['Leave',()=>{}]]);
}
const CLUE='“I never touch the door. Ask the trophy that’s good at keeping secrets.”';

// ---- Tess, once you know her ----
// Every question stays until it has been asked, however the child gets back to it. "then" holds what an answer makes you wonder.
const TALK=[
 {id:'two',q:'Why do you stop at two?',a:'“Because that’s where Milo shouts ‘LIFT OFF!’ He can’t wait for one. So I leave him a gap.”',then:[
   {id:'milo',q:'Who’s Milo?',a:'“My little brother. He’s five. He’s at home on Earth. So now I get to two and it just goes quiet.”',run:()=>tess.milo=true,then:[
     {id:'shout',q:'I could shout it.',a:'“Would you? You’d have to be REALLY loud. Milo once scared a pigeon off a different roof.”',run:()=>tess.shout=true},
     {id:'miss',q:'Do you miss him?',a:'“Mostly at two.”'}]},
   {id:'one',q:'What’s wrong with one?',a:'“Nothing happens at one. Say it. One. See?”'}]},
 {id:'way',q:'How do you get in and out?',a:()=>tess.wall?'“You found it! Did you look in all three holes? '+(knows.sal()?'Sal sings when nobody’s looking. Sal is REALLY loud.”':'There’s a pilot who sings into a pencil. REALLY loudly.”'):CLUE,stays:()=>!tess.wall,then:[
   {id:'made',q:'Who made the tunnel?',when:()=>tess.wall,a:'“I don’t know! It was here before me. So was the cushion.”'}]},
 {id:'hide',q:()=>mouth()==='club'?'Why do you hide in here?':'Why do you hide in the Trophy Room?',a:'“I’ve been here nineteen days. On day one I practised saying hello. By the time I was ready, it was day four. Then it felt too late.”',then:[
   {id:'hello',q:'You said hello to me.',a:'“No, I sneezed at you. That’s different. It’s much easier.”'},
   {id:'late',q:'It’s not too late!',a:()=>knows.lou()?'“That’s what Lou said. Lou was wearing one boot. So maybe it’s fine not to be ready.”':'“What if I say it wrong?” She tries it. “Hello. HELLO! Hell-O.” She thinks. “No, you’re right. It’s quite easy.”'}]},
 {id:'pot',q:()=>knows.bea()?'Is that Bea’s pot?':'Why did you wear a pot?',a:()=>(knows.bea()?'“I’m testing it.':'“I borrowed it from Bea. She’s the cook. She makes soup in the Dining Hall. I’m testing it.')+' So far it’s good for rain, soup and asteroids.”',then:[
   {id:'back',q:()=>knows.bea()?'Bea wants it back.':'Does Bea know?',a:()=>knows.bea()?'“Tell her it’s nearly at Jupiter.”':'“I left her a note. It says I’ve gone to Jupiter.”'},
   {id:'hurt',q:'Does it hurt when it falls off?',a:'“Only the floor.”'}]},
 {id:'honk',q:'Did you honk back at me?',when:()=>mine.answered,a:'“That wasn’t me! I thought it was YOU.” You both look at the wall. The wall doesn’t say anything.'},
 {id:'tiny',q:'Who lives under my bed?',when:()=>mine.tiny,a:'“Someone lives UNDER YOUR BED?” Tess thinks about it. “Do they pay you?”'},
 {id:'mark',q:'Who made the highest mark?',when:()=>tess.high,a:'“You saw that? It’s taller than Jo. It’s taller than the DOOR. I always walk past that bit quickly.”'}
];
// These never run out.
const MORE=[
 {id:'about',q:'Tell me about Milo.',when:()=>tess.milo,a:()=>round('miloSaid',['“Milo puts ketchup on bananas. He says it’s space food.”','“Milo thinks the Moon follows him home. He waves at it.”','“Milo’s ship is a cardboard box. It’s got a real steering wheel. I’m only allowed to be the engine.”','“Milo can burp nearly the whole alphabet. He gets stuck at Q.”'])},
 {id:'fact',q:'Tell me a secret.',a:()=>round('fact',['“Jo says good night to your ship. Every night.”',...(knows.lamp()?['“Lamp Bot can dance. It’s very good. Don’t say I told you.”']:[]),'“If you sniff the third pencil in that silver trophy, it smells of bananas.”',...(knows.leo()?['“Leo’s cheese was delicious.”']:[]),'“I’m wearing odd socks. One of them isn’t even mine.”'])}
];
(function join(list,up){for(const t of list){t.up=up;join(t.then||[],t)}})(TALK);
const said=v=>typeof v==='function'?v():v;
const wasAsked=t=>(tess.asked??=[]).includes(t.id)&&!t.stays?.();
const stillToAsk=list=>list.filter(t=>!t.when||t.when()).flatMap(t=>wasAsked(t)?stillToAsk(t.then||[]):[t]);
const askRow=t=>[said(t.q),()=>answer(t)];
function answer(t){
 t.run?.();
 if(!MORE.includes(t)&&!tess.asked.includes(t.id))tess.asked.push(t.id);
 save();
 const line=said(t.a),next=stillToAsk(t.then||[]);
 for(let up=t.up;up;up=up.up)for(const o of stillToAsk(up.then))if(o!==t&&!next.includes(o))next.push(o);
 tSay(line,[...next.slice(0,3).map(askRow),...(MORE.includes(t)?[['Another one!',()=>answer(t)]]:[]),['Something else',()=>tessHome(round('go',['“Go on, then.”','“I know lots of things. Some of them are true.”','“What else?”']))],['Leave',()=>{}]]);
}
function tessHome(line=''){
 if(!tess.met)return;
 facePart({person:true});
 if(!held('wings')&&!world.items.wings)return;
 if(!held('wings'))return tess.hello?keyTalk(line):firstTalk();
 const room=mouth(),aboard=aboardShip(),since=tess.since;
 const together={cabin:['Sit down with me!',sitDown,true],kitchen:['Make a snack with me!',()=>makeSnack(true),true],bed:['Pillow fight!',pillowFight,true]}[room]||
   (mine.open&&mine.visits?['Come aboard my ship!',inviteTess,true]:null);
 const first=[...(together?[together]:[]),['Let’s play statues!',playStatues]],last=[['Leave',()=>{}]];
 // Milo stays near the top once the child has heard of him. The rest are one step away.
 const [about,secret]=MORE,left=stillToAsk([...FIRST,...RACE,...TALK]),topics=[...left.slice(0,1),...(about.when()?[about]:[]),...left.slice(1),secret],room4=5-first.length-last.length;
 const shown=topics.length>room4?[...topics.slice(0,room4-1).map(askRow),['More questions',()=>moreTopics(topics.slice(room4-1))]]:topics.map(askRow);
 if(!line)line=!since?round('still',['“Yes? I’m still here.”','“I was just thinking about toast.”','“Boo. Sorry. I’ve been saving that.”']):
   room==='cabin'?round('aboard',['“Does it always smell like toast in here?”','“I’m not touching anything. I’m only touching this one thing.”','“If I press nothing, can I stay for ever?”']):
   room==='kitchen'?round('hungry',['“Is it lunch? It feels like lunch.”','“What’s in the fridge? No, don’t tell me. Yes, do.”']):
   room==='bed'?round('sleepy',['“This bed is very bouncy. I’m guessing. I haven’t bounced on it. Much.”','“Do you snore? I don’t. I asked myself once, and I said no.”']):
   room==='wall'?round('peeking',[knows.sal()?'“Shh! It’s nearly the best bit of the potato song.”':'“Shh! Somebody is singing about a potato.”',knows.lamp()?'“Lamp Bot is doing a spin!”':'“There’s a robot dancing! Quick!”']):
   room==='dock'?(mine.open?'“Your ship’s got a nice face,” says Tess. “Have you noticed?”':'“Go ON! Open it!” Tess is bouncing on her toes.'):
   !tess.chats?'“You came back! I practised what to say. I’ve forgotten it.”':
   round('hi',['“I thought it was you. Your boots squeak.”','“Quick! Pretend we’re trophies! No? All right.”','“I was just counting. I got all the way to two.”','“Guess what I’m thinking. No. It’s a duck in a bath.”']);
 tess.since=false;if(since)tess.chats=(tess.chats??0)+1;save();
 tSay(line,[...first,...shown,...last]);
}
function moreTopics(list){
 const some=list.length>4?list.slice(0,3):list;
 tSay('“Ask me anything! Well, nearly anything.”',[...some.map(askRow),...(some.length<list.length?[['More questions',()=>moreTopics(list.slice(some.length))]]:[]),['Leave',()=>{}]]);
}
function inviteTess(){
 tess.at='cabin';tess.due=true;tess.invited=(tess.invited??0)+1;tess.gone=mouth()==='club'||mouth()==='wall';save();
 if(mouth()==='dock')host.engine.setMates([]),startShift('dock');
 else host.engine.setMates([]);
 tess.gone=false;save();
 parting.facing=null;sayCard(tess.invited===1?'“Me? In a REAL one?” Tess looks at her boots. Then she grins. “Last one there is a mop!” And she’s gone.':'“Last one there is a mop!” Tess has gone before you can answer.');
}
function tessGift(k){
 tessHome({wings:'“No, you keep it! I’d only lock somebody in.”',
   bird:'“It’s beautiful! Does it fly?” Tess throws it. It lands on her head. “It does!” She gives it back.',
   mustard:'“Mustard! All I need is somebody’s cheese.” She gives it back.'+(knows.leo()?' “Don’t tell Leo I said that.”':'')
 }[k]||'“For me? You keep it. My pockets are full of crumbs.”');
}
function meetTess(){
 const engine=host.engine,person=engine.matesAt().find(m=>m.id==='tess');
 if(!person||engine.busy||READ.open)return;
 rememberName('tess');facePart({person:true});
 const right=host.world.state.x>person.x&&person.x<1400,x=person.x+(right?150:-150);
 engine.walkTo(x,person.y,()=>{
   host.world.state.face=right?'left':'right';
   if(selected){const k=selected;clearPick();tellWhere(k,'Tess');return tessGift(k)}
   tessHome();
 });
}

// ---- Behind the wall ----
const HOLES={
 hole_a:{room:'dock',x:1290,y:560,r:520,who:'jo',see:'You’re looking down at the Dock. There’s your ship!',
   more:['Jo looks left. Jo looks right. Then she gives your ship a hug.','“Good ship,” Jo whispers. “Best ship.”','Jo rubs a smudge off your ship with her sleeve.'],boo:'Jo jumps. “I was checking for dust!” she tells the ship.'},
 hole_b:{room:'nav',x:930,y:600,r:430,who:'sal',see:()=>'It’s Navigation Bay. '+(knows.sal()?'Sal':'A pilot')+' is singing into a pencil.',
   more:['“Po-ta-to, po-ta-to, floating in the sky!”','“Po-ta-to, po-ta-to, please don’t ask me why!”',()=>(knows.sal()?'Sal':'The pilot')+' stops to bow to the trolley.'],boo:()=>(knows.sal()?'Sal':'The pilot')+' freezes. Then there’s a bow to the wall. “Thank you! One more song?”'},
 hole_c:{room:'power',x:1190,y:690,r:400,who:'lamp',see:()=>'It’s Power Bay. '+(knows.lamp()?'Lamp Bot':'A robot')+' is dancing!',
   more:['Step, step, spin. Step, step, beep.','The robot tries the splits. The robot gets stuck.','The robot high-fives a battery.'],boo:'The robot stops. “BEEP. I AM WORKING. THIS IS WORK.” One foot keeps tapping.'}
};
// The real room, as it is now, seen from somewhere else. The ship has the parts the child has earned.
function roomCopy(id,without=''){
 const copy=host.engine.roomEls[destination(id)].cloneNode(true);
 copy.removeAttribute('id');copy.className='roomCopy';
 copy.style.cssText='position:absolute;left:0;top:0;width:2000px;height:1125px;display:block;opacity:1;transform-origin:0 0;overflow:hidden;pointer-events:none';
 copy.querySelectorAll('.spr,.shadow,.rm-mate,canvas'+(without?','+without:'')).forEach(e=>e.remove());
 for(const im of copy.querySelectorAll('img.bg'))im.style.cssText+=';position:absolute;left:0;top:0;width:2000px;height:1125px;display:block';
 return copy;
}
function addPerson(copy,art,x,y,h,cls){
 const [w0,h0]=roomArt.sizes[art]||[184,438],node=window.document.createElement('div');
 node.className=cls||'';
 node.style.cssText='position:absolute;left:'+(x-h*w0/h0/2)+'px;top:'+(y-h)+'px;width:'+h*w0/h0+'px;height:'+h+'px;z-index:'+Math.round(y);
 node.innerHTML='<div style="position:absolute;left:14%;right:14%;bottom:-1%;height:5%;border-radius:50%;background:#0a203680"></div><img alt="" src="'+roomArt[art]+'" style="position:absolute;inset:0;width:100%;height:100%">';
 copy.append(node);return node;
}
function look(id){
 const hole=HOLES[id],page=window.document,box=page.createElement('dialog');
 box.id='spyHole';box.setAttribute('aria-label','Spy hole');
 box.innerHTML='<div class="seen"></div><div class="dark"></div><p aria-live="polite"></p><div class="row"><button type="button" class="boo">Whisper “boo”</button><button type="button" class="end">Stop looking</button></div>';
 const copy=roomCopy(hole.room,hole.who==='jo'?'[data-prop=jo]':'');
 box.querySelector('.seen').append(copy);
 const actor=hole.who==='jo'?addPerson(copy,'A5_1',1395,560,232,'hugger'):hole.who==='sal'?addPerson(copy,'B6_1',930,690,300,'swayer'):addPerson(copy,'lampBot',1190,800,190,'dancer');
 page.body.append(box);
 const fit=()=>{const w=box.clientWidth,h=box.clientHeight,R=Math.min(w*.47,h*.37),k=R/hole.r;copy.style.transform='translate('+(w/2-hole.x*k)+'px,'+(h*.4-hole.y*k)+'px) scale('+k+')';box.style.setProperty('--r',R+'px')};
 const words=box.querySelector('p');let n=0,timer=0;
 words.textContent=said(hole.see);
 const next=()=>{words.textContent=said(hole.more[n++%hole.more.length])};
 timer=setInterval(next,4200);
 box.querySelector('.boo').onclick=()=>{
   words.textContent=said(hole.boo);tone(330,240,.25,'sine',.05);
   if(actor.animate)actor.animate([{translate:'0 0'},{translate:'0 -16%'},{translate:'0 0'}],{duration:360,easing:'ease-out'});
   actor.classList.add('caught');clearInterval(timer);
   timer=setTimeout(()=>{actor.classList.remove('caught');next();timer=setInterval(next,4200)},4600);
 };
 box.querySelector('.end').onclick=()=>box.close();
 box.addEventListener('close',()=>{clearInterval(timer);clearTimeout(timer);window.removeEventListener('resize',fit);box.remove()},{once:true});
 window.addEventListener('resize',fit);box.showModal();fit();
 (tess.looked??={})[id]=true;save();
}
function wallOptions(id){
 const again=text=>()=>tryObject({id},'',text);
 if(id==='marks')return ['Someone has scratched lines on the post, with names. Jo. Pip. Nia. Bea. They used to be so small!',{
   'Look up':()=>{tess.high=true;save();again('There’s one more line, right up near the ceiling. It’s much higher than Jo. It doesn’t have a name.')()},
   ...(tess.mark?{}:{'Add my own line':()=>{tess.mark=true;save();refresh();again('You stand up very straight and scratch a line above your helmet. You come out right in the middle!')()}})
 }];
 return ['A squashed cushion, a jar and lots of crumbs. Somebody sits here a lot.',{
   'Look in the jar':again('It’s full of tiny bits of silver paint. And one very old piece of cheese.'),
   'Look under the cushion':again('A crayon drawing! Two chairs, a purple planet, and somebody very small with a very big mouth.'),
   'Sit down':again('It’s a good place to sit. From here, nobody can see you at all.')
 }];
}

// ---- Statues ----
// Two turns. First the child keeps still while Tess tries to make them tap. Then the child makes Tess laugh.
function playStatues(){
 const page=window.document,box=page.createElement('dialog');
 box.id='statues';box.setAttribute('aria-label','Statues with Tess');
 box.innerHTML='<img class="tess" alt="Tess"><div class="pop"></div><p aria-live="polite"></p><div class="row"></div><button type="button" class="end">Stop playing</button>';
 page.body.append(box);
 const pic=box.querySelector('.tess'),words=box.querySelector('p'),row=box.querySelector('.row'),pop=box.querySelector('.pop');
 const timers=[];const later=(ms,fn)=>timers.push(setTimeout(fn,ms));
 const clear=()=>{while(timers.length)clearTimeout(timers.pop());box.onpointerdown=null;pop.innerHTML='';pop.className='pop'};
 const face=(name,move='')=>{pic.src=tessArt[name]||tessArt.front;pic.className='tess '+move};
 const set=(text,buttons=[])=>{words.textContent=text;row.replaceChildren(...buttons.map(([label,fn,gold])=>{const b=page.createElement('button');b.type='button';b.textContent=label;if(gold)b.className='gold';b.onclick=ev=>{ev.stopPropagation();fn()};return b}))};
 function start(){clear();face('front');set('“You’re the trophy. If you touch ANYTHING, you’re out. I’m going to be very annoying.”',[['I’m ready!',mine1,true]])}
 function mine1(){
   clear();face('front');set('Don’t touch the screen…');
   const tricks=[
     ()=>{pop.innerHTML='<b class="press">PRESS ME!</b>';set('“Look at this lovely button.”')},
     ()=>{pop.innerHTML='<b class="fly">🪰</b>';set('“There’s a fly on your nose. There! And there!”');for(let i=0;i<5;i++)tone(420+30*i,470-20*i,.22,'sawtooth',.015,i*.24)},
     ()=>{pop.innerHTML='<b class="card">FREE BATTLE CARD<br>tap here</b>';set('“Ooh! Is that a free card?”')},
     ()=>{face('left','dance');set('Tess is doing the duck dance.');[0,.2,.4,.6].forEach(t=>tone(520,300,.12,'sawtooth',.03,t))}
   ].sort(()=>Math.random()-.5);
   let out=false;
   box.onpointerdown=ev=>{if(out||ev.target.closest('.end'))return;out=true;clear();clang();face('front','laugh');set('“You MOVED! Trophies don’t do that!”',[['Try again',mine1,true],['Now you be the trophy',hers]])};
   tricks.slice(0,3).forEach((t,i)=>later(1500+i*2700,()=>{if(!out){pop.className='pop p'+i;t()}}));
   later(1500+3*2700,()=>{
     if(out)return;clear();chime();face('front');
     tess.won=(tess.won??0)+1;save();
     set(tess.won===1?'“You didn’t even BLINK! You’re the best trophy I’ve ever met. I’ve put some of my silver paint in your ship’s locker.”':'“How do you DO that? You’ve beaten me '+tess.won+' times!”',[['Now you be the trophy',hers,true]]);
   });
 }
 function hers(){
   clear();face('statue_front');
   const jokes=[['Pull a silly face','You pull a face. The trophy’s mouth wobbles.'],['Whisper “cheese”','“Cheese,” you whisper. The trophy’s tummy rumbles.'],['Walk like Jo','You march up and down. The trophy’s shoulders shake.'],['Honk like a goose','HONK! The pot starts to rattle.'],['Tell it it’s shiny','“You’re very shiny,” you say. The trophy stands up taller.']];
   const weak=Math.floor(Math.random()*jokes.length);let tried=0;const used=new Set();
   const turn=text=>set(text,jokes.map(([label,line],i)=>[label,()=>{
     used.add(i);tried++;
     if(i===weak||tried>3){clang();face('front','laugh');return set((i===weak?'“HA HA HA!” The pot falls off. CLANG! “Not fair! That’s the one that always gets me!”':'“HA HA! Stop! STOP!” The pot falls off. CLANG!'),[['Play again',start,true]])}
     if(i===3)tone(330,250,.3,'sawtooth',.06);
     pic.classList.remove('wobble');void pic.offsetWidth;pic.classList.add('wobble');turn(line);
   }]).filter((_,i)=>!used.has(i)));
   turn('Tess stands very, very still. Can you make her laugh?');
 }
 box.querySelector('.end').onclick=()=>box.close();
 box.addEventListener('close',()=>{clear();box.remove()},{once:true});
 tessReady.then(start);box.showModal();
}

// ---- What everything new says when it's touched ----
const tessThings={
 launch_club:blueDoor,dock_cabin:shipDoor,club_wall:woodenWall,store_wall:plainWall,cups:trophyCup,hooks:hooksOptions,statue:statueOptions,
 marks:()=>wallOptions('marks'),nest:()=>wallOptions('nest'),
 plinth:()=>['The stand is empty. The sign has a new bit of paper on it. “TROPHY ON HOLIDAY.”',{}],
 seat_mine:()=>mine.left==='pot'?surpriseOptions():seatOptions('mine'),seat_other:()=>seatOptions('other'),surprise:surpriseOptions,
 shipname:()=>[S.ship?'The sign says '+S.ship.toUpperCase()+'. Somebody has polished it.':'A shiny sign with nothing on it yet. Your ship needs a name!',{[S.ship?'Change the name':'Name my ship']:()=>kisNames()}],
 icebox:fridgeOptions,porthole:portholeOptions,jars:jarOptions,cactus:cactusOptions,cupboards:cupboardOptions,under:underBed,bunk_mine:bunkMine,bunk_top:bunkTop
};
// These open at once. There's nothing to choose first.
const tessNow={hole_a:()=>look('hole_a'),hole_b:()=>look('hole_b'),hole_c:()=>look('hole_c'),doornote:paperShip,
 controls:()=>sitDown(),cord:pullCord,hanger:()=>fitOut('hang'),wardrobe:lockerDoor,shelf_mine:shelfDoor,paintpot:()=>fitOut('paint'),
 snack:()=>makeSnack(),tiles:()=>fitOut('tiles'),lamp_bed:bedLamp,poster_bed:()=>fitOut('poster')};

function namePlaces(){
 for(const [room,id,shutName,openName] of [['club','club_wall','wooden wall','secret door'],['store','store_wall','wall','secret door']]){
   const p=plan.rooms[destination(room)].spots.find(q=>q.id===id);if(p)p.name=tess.wall?openName:shutName;
 }
}
// ---- Drawing all of it in the rooms ----
function drawTess(id,place,node){
 namePlaces();
 if(id==='launch'&&tess.note==='out'&&!s.unlocked)
   place('doornote',1510,776,84,58,820,'<ellipse cx="50" cy="94" rx="44" ry="8" fill="#0a2036" opacity=".4"/>'+paperShipArt);
 if(id==='club'){
   place('stand',1122,476,186,78,545,'<ellipse cx="50" cy="96" rx="50" ry="8" fill="#0a2036" opacity=".4"/>'+stamp('H5_3',0,0,100,100,186/78));
   place('standsign',1176,514,80,30,546,board(80,30,'<rect x="1" y="1" width="78" height="28" rx="3" fill="#fbeec8" stroke="#4a3a2c" stroke-width="2.500"/>'+(tess.met?'<g transform="rotate(-5 40 15)"><rect x="3" y="4" width="74" height="21" fill="#fff" stroke="#4a3a2c" stroke-width="1.500"/><path d="M12 11H66M16 18H60" stroke="#7a5ac0" stroke-width="3"/></g>':'<path d="M10 11H70M16 20H64" stroke="#7c5b39" stroke-width="3.500"/>')));
   if(!tess.met&&tessArt.statue_front)
     place('statue',1168,282,95,216,547,'<image width="100" height="100" preserveAspectRatio="none" href="'+tessArt['statue_'+statueFace]+'"/>');
   if(tess.met)place('potfloor',1330,640,96,56,690,'<ellipse cx="46" cy="96" rx="44" ry="9" fill="#0a2036" opacity=".4"/><g transform="translate(0 4) rotate(8 50 60)">'+stamp('A3_2',0,0,100,100,96/56)+'</g>');
   if(tess.wall){
     place('secretdoor',722,120,136,332,440,board(136,332,'<path d="M0 0H136V332H0Z" fill="#120b07"/><path d="M14 332L34 250H102L122 332Z" fill="#3b2a1d"/><path d="M20 14H116V232H20Z" fill="#241710"/><circle cx="68" cy="58" r="40" fill="#ffd27a" opacity=".25"/><circle cx="68" cy="58" r="7" fill="#ffd873" stroke="#120b07" stroke-width="2"/><path d="M0 0H136V332H0Z" fill="none" stroke="#c98a4e" stroke-width="7"/>'+
       '<path d="M0 0L-58 26V356L0 332Z" fill="#8a5636" stroke="#3b2113" stroke-width="4" stroke-linejoin="round"/><path d="M-18 8V340M-38 17V348" stroke="#6b3f26" stroke-width="3"/>'));
   }
 }
 if(id==='store'){
   if(tess.wall)place('secretdoor',694,262,112,190,440,board(112,190,'<path d="M0 0H112V190H0Z" fill="#120b07"/><path d="M12 190L28 140H84L100 190Z" fill="#3b2a1d"/><circle cx="56" cy="40" r="30" fill="#ffd27a" opacity=".28"/><circle cx="56" cy="40" r="6" fill="#ffd873" stroke="#120b07" stroke-width="2"/><path d="M0 0H112V190H0Z" fill="none" stroke="#8b9db0" stroke-width="6"/><path d="M112 0L156 18V208L112 190Z" fill="#dcdcd0" stroke="#26364b" stroke-width="4" stroke-linejoin="round"/>'));
   else place('crack',694,262,112,190,3,board(112,190,'<path d="M3 190V6H109V190" fill="none" stroke="#8d8f88" stroke-width="2.500" opacity=".75"/>'));
 }
 if(id==='dock'){
   // The canopy glows with the light chosen inside.
   const glow=mine.open&&cabinLight();
   if(glow)place('shipglow',1486,612,166,112,916,'<ellipse cx="52" cy="50" rx="46" ry="40" fill="'+glow+'" opacity=".42"/><ellipse class="soft" cx="52" cy="50" rx="58" ry="54" fill="'+glow+'" opacity=".16"/>');
   place('shiplock',1470,694,38,38,917,board(38,38,'<circle cx="19" cy="19" r="16" fill="'+(mine.open?'#7fe3b0':'#f4d47a')+'" stroke="#1d2c44" stroke-width="3"/><path d="M19 17C14 8 6 9 3 12C8 14 8 18 11 21C14 22 17 21 19 19C21 21 24 22 27 21C30 18 30 14 35 12C32 9 24 8 19 17Z" fill="#fff8e0" stroke="#1d2c44" stroke-width="1.800"/><path d="M19 17V27" stroke="#1d2c44" stroke-width="4.500" stroke-linecap="round"/>'));
 }
 if(id==='wall')drawBehind(place);
 if(aboardShip(id))paintTrim(id,node);
 if(id==='cabin')drawCabin(place,node);
 if(id==='kitchen')drawKitchen(place,node);
 if(id==='bed')drawBed(place,node);
}
function drawBehind(place){
 for(const [x,y,r] of [[660,308,34],[990,280,34],[1332,262,34]]){
   place('beam'+x,x-120,y-120,240,240,430,'<defs><radialGradient id="beam'+x+'"><stop stop-color="#fff2c4" stop-opacity=".85"/><stop offset=".3" stop-color="#ffdc8a" stop-opacity=".35"/><stop offset="1" stop-color="#ffdc8a" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#beam'+x+')"/>'+
     '<circle cx="50" cy="50" r="'+r/2.4+'" fill="#fff6d8" stroke="#2a1a10" stroke-width="4"/><circle cx="50" cy="50" r="'+r/2.9+'" fill="none" stroke="#c9874a" stroke-width="2"/>');
 }
 const mark=(y,name,side,colour='#ffe9c0')=>'<path d="M'+(side?30:8)+' '+y+'h22" stroke="'+colour+'" stroke-width="4.500" stroke-linecap="round"/><text x="'+(side?64:-6)+'" y="'+(y+7)+'" text-anchor="'+(side?'start':'end')+'" font-family="Andika,sans-serif" font-weight="800" font-size="27" fill="'+colour+'" stroke="#2a1a10" stroke-width="4" paint-order="stroke">'+name+'</text>';
 place('heights',1150,60,60,380,438,board(60,380,mark(18,'?',1,'#c7b8ff')+mark(196,'Jo',0)+mark(222,'Pip',1)+mark(250,'Nia',0)+mark(276,'Bea',1)+(tess.mark?mark(250,'ME!',1,'#8ff0d0'):'')));
 place('nest',1350,630,230,130,752,board(230,130,'<ellipse cx="112" cy="116" rx="108" ry="16" fill="#060302" opacity=".5"/><path d="M18 92Q10 58 48 60H164Q202 58 194 92Q206 116 168 114H44Q6 116 18 92Z" fill="#8b5fbf" stroke="#1d1026" stroke-width="5"/><path d="M34 84Q104 66 178 84" fill="none" stroke="#b48ae0" stroke-width="6" stroke-linecap="round"/><circle cx="106" cy="88" r="7" fill="#ffd873" stroke="#1d1026" stroke-width="3"/>'+
   '<path d="M184 54H222V104Q222 112 212 112H194Q184 112 184 104Z" fill="#bfe3ea" fill-opacity=".72" stroke="#1d1026" stroke-width="4"/><path d="M180 42H226V56H180Z" fill="#d06a3a" stroke="#1d1026" stroke-width="4"/><path d="M190 92H216V104H190Z" fill="#dfe6ee"/><path d="M194 92L206 78L214 92Z" fill="#f2c14e"/>'+
   many(9,i=>'<circle cx="'+(20+i*23)+'" cy="'+(120+i*7%9)+'" r="'+(2+i%3)+'" fill="#d8a868"/>')));
}

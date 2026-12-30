// Inside your ship. Everything here is the child's to choose, and it all still works with no ship parts at all.
// Every part has a silly pretend version until the real one is earned.
//
// mine.light, hang, seat, seat2, suit, hat, shelf   what the child chose
// mine.left                                         what Tess has left for the child to find
// mine.lou                                          Lou is asleep in the other seat

// ---- Choosing things ----
const LIGHTS=[
 {id:'warm',c:'#ffd27a',say:'Click! Warm and yellow, like toast.'},{id:'blue',c:'#5fb4ff',say:'Click! Everything turns blue. Even your gloves.'},
 {id:'green',c:'#5fe08f',say:'Click! It’s like sitting inside a lime.'},{id:'purple',c:'#b184ff',say:'Click! Purple! Your ship looks very mysterious.'},
 {id:'pink',c:'#ff8cc3',say:'Click! Pink! Jo looks over and raises one eyebrow.'},{id:'party',c:'#ff8cc3',say:'Click! PARTY LIGHTS!'},
 {id:'dark',c:'',say:'Click. Dark. Then hundreds of tiny stars start to glow. Somebody has stuck them all over the walls!'}
];
const light=()=>LIGHTS.find(l=>l.id===mine.light)||LIGHTS[0];
const cabinLight=()=>light().c;
const SEATS={red:'#d8453b',orange:'#ee8436',yellow:'#f2c230',green:'#3fa869',blue:'#3578c9',purple:'#8457c7',pink:'#ee74ab',black:'#38414f'};
const PATTERNS={plain:'Plain',stripes:'Stripes',spots:'Spots',stars:'Stars',zigzag:'Zigzags',cow:'Cow'};
const starPath='M0 -10L3 -3.500L10 -3L4.500 2L6.500 9L0 5L-6.500 9L-4.500 2L-10 -3L-3 -3.500Z';
function patternArt(kind,dark){
 const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 return {plain:'',
  stripes:row(6,i=>'<path d="M'+(4+i*38)+' 0H'+(20+i*38)+'V300H'+(4+i*38)+'Z" fill="'+(dark?'#ffffff':'#fff6dc')+'" opacity=".8"/>'),
  spots:row(40,i=>'<circle cx="'+(16+i%5*46+(Math.floor(i/5)%2)*23)+'" cy="'+(16+Math.floor(i/5)*36)+'" r="11" fill="#fff6dc" opacity=".88"/>'),
  stars:row(28,i=>'<path transform="translate('+(24+i%4*58+(Math.floor(i/4)%2)*29)+' '+(24+Math.floor(i/4)*42)+') scale(1.500)" d="'+starPath+'" fill="#ffe27a"/>'),
  zigzag:row(7,i=>'<path d="M-10 '+(14+i*42)+'L20 '+(38+i*42)+'L50 '+(14+i*42)+'L80 '+(38+i*42)+'L110 '+(14+i*42)+'L140 '+(38+i*42)+'L170 '+(14+i*42)+'L200 '+(38+i*42)+'L230 '+(14+i*42)+'" fill="none" stroke="#fff6dc" stroke-width="11" opacity=".85"/>'),
  cow:'<path d="M20 20Q70 -6 84 40T40 86Q4 76 20 20ZM130 60Q190 34 196 90T150 124Q112 110 130 60ZM38 140Q96 118 104 170T56 214Q14 196 38 140ZM140 176Q200 160 192 220T140 240Q116 214 140 176Z" fill="#fff8ec"/>'
 }[kind]||'';
}
let seatN=0;
function seatArt(which){
 const {colour,pattern}={...{colour:which==='mine'?'orange':'blue',pattern:'plain'},...(which==='mine'?mine.seat:mine.seat2)},c=SEATS[colour]||SEATS.orange,id='seat'+(++seatN);
 return board(240,316,'<defs><clipPath id="'+id+'"><path d="M46 214L34 62Q34 16 82 14H158Q206 16 206 62L194 214Z"/></clipPath><linearGradient id="'+id+'g" x2="1"><stop stop-color="#000" stop-opacity=".28"/><stop offset=".28" stop-color="#fff" stop-opacity=".16"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>'+
   '<ellipse cx="120" cy="300" rx="104" ry="15" fill="#0a2036" opacity=".38"/><path d="M104 236H136V286H104Z" fill="#7c8a99" stroke="#1d2c44" stroke-width="5"/><path d="M52 292Q120 262 188 292Q120 312 52 292Z" fill="#5a6878" stroke="#1d2c44" stroke-width="5"/>'+
   '<path d="M20 150H48V226H26Q16 226 16 214V156Q16 150 20 150ZM192 150H220Q224 150 224 156V214Q224 226 214 226H192Z" fill="#46536a" stroke="#1d2c44" stroke-width="5" stroke-linejoin="round"/>'+
   '<path d="M40 204H200Q214 240 180 244H60Q26 240 40 204Z" fill="'+c+'" stroke="#1d2c44" stroke-width="5"/>'+
   '<g clip-path="url(#'+id+')"><rect width="240" height="230" fill="'+c+'"/>'+patternArt(pattern,colour==='black')+'<rect width="240" height="230" fill="url(#'+id+'g)"/></g>'+
   '<path d="M46 214L34 62Q34 16 82 14H158Q206 16 206 62L194 214Z" fill="none" stroke="#1d2c44" stroke-width="6" stroke-linejoin="round"/><path d="M58 200L48 66Q50 30 84 28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>');
}
const HANGS={
 none:{name:'Nothing',art:''},
 dice:{name:'Furry dice',art:'<path d="M50 0V34M50 18Q66 26 70 54" stroke="#39465a" stroke-width="4" fill="none"/><g stroke="#8c2f56" stroke-width="3" stroke-dasharray="4 3" stroke-linejoin="round"><rect x="16" y="34" width="50" height="50" rx="9" fill="#ff7fb0" transform="rotate(-12 41 59)"/><rect x="50" y="52" width="46" height="46" rx="9" fill="#ff9cc4" transform="rotate(14 73 75)"/></g><g fill="#fff"><circle cx="30" cy="50" r="5"/><circle cx="41" cy="60" r="5"/><circle cx="52" cy="70" r="5"/><circle cx="66" cy="66" r="5"/><circle cx="80" cy="84" r="5"/></g>'},
 ball:{name:'Disco ball',art:'<path d="M50 0V24" stroke="#39465a" stroke-width="4"/><circle cx="50" cy="60" r="36" fill="#b9c8d8" stroke="#24344d" stroke-width="4"/><g stroke="#6d8096" stroke-width="2" fill="none"><path d="M16 48H84M14 60H86M16 73H84M24 86H76M24 36H76"/><ellipse cx="50" cy="60" rx="13" ry="36"/><ellipse cx="50" cy="60" rx="26" ry="36"/></g><path d="M30 38h10v9H30zM52 50h11v9H52zM36 75h10v9H36z" fill="#fff"/><path d="M64 38h9v9h-9zM22 62h10v9H22zM60 74h10v9H60z" fill="#ffd9f0"/>'},
 planets:{name:'Planets',art:'<path d="M8 12H92M50 0V12M18 12V44M50 12V66M82 12V34" stroke="#39465a" stroke-width="4" fill="none"/><circle cx="18" cy="54" r="13" fill="#7fd6c3" stroke="#24344d" stroke-width="3"/><circle cx="50" cy="80" r="17" fill="#f29a4b" stroke="#24344d" stroke-width="3"/><ellipse cx="50" cy="80" rx="29" ry="7" fill="none" stroke="#ffe2a0" stroke-width="5"/><circle cx="82" cy="46" r="15" fill="#b184ff" stroke="#24344d" stroke-width="3"/><circle cx="77" cy="42" r="4" fill="#dcc8ff"/>'},
 duck:{name:'Lucky duck',art:'<path d="M50 0V26" stroke="#39465a" stroke-width="4"/><path d="M14 66Q12 94 48 96T90 68Q92 56 82 58Q74 66 64 60Q72 46 64 34Q54 22 40 28Q26 36 32 52Q16 50 14 66Z" fill="#ffd83d" stroke="#6b4a10" stroke-width="4" stroke-linejoin="round"/><path d="M34 44L14 48L32 54Z" fill="#ff8a34" stroke="#6b4a10" stroke-width="3" stroke-linejoin="round"/><circle cx="46" cy="40" r="4.500" fill="#1d2c44"/><path d="M44 74Q58 88 76 72" stroke="#c08a18" stroke-width="4" fill="none" stroke-linecap="round"/>'},
 sock:{name:'A sock',art:'<path d="M50 0V16M34 16H66" stroke="#39465a" stroke-width="5"/><path d="M34 18H66V60Q66 66 76 74Q92 88 76 96Q64 100 50 88L38 78Q34 74 34 66Z" fill="#4f9fe0" stroke="#1d3a5c" stroke-width="4" stroke-linejoin="round"/><path d="M34 26H66M34 38H66" stroke="#fff" stroke-width="6"/><circle cx="72" cy="86" r="5" fill="#e9b28a" stroke="#1d3a5c" stroke-width="2.500"/>'},
 ship:{name:'Paper ship',when:()=>!!(tess.who||tess.met),art:'<path d="M50 0V26" stroke="#39465a" stroke-width="4"/><g transform="translate(4 22) scale(.92)">'+paperShipArt+'</g>'}
};
const hangs=()=>Object.fromEntries(Object.entries(HANGS).filter(([,h])=>!h.when||h.when()));

// One big picture, and rows of things to tap. The picture and the ship change straight away.
function pickPanel({name,wide,picture,rows}){
 const page=window.document,box=page.createElement('dialog');
 box.id='shipPick';box.className=wide?'wide':'';box.setAttribute('aria-label',name);
 box.innerHTML='<div class="view"></div><div class="rows"></div><button type="button" class="end gold">Done</button>';
 page.body.append(box);
 const view=box.querySelector('.view'),list=box.querySelector('.rows');
 const draw=()=>{
   const top=list.scrollTop;
   Promise.resolve(picture()).then(html=>{if(html!=null)view.innerHTML=html});
   list.replaceChildren(...rows().map(r=>{
     const part=page.createElement('section'),h=page.createElement('h3'),line=page.createElement('div');
     h.textContent=r.label;line.className='picks'+(r.small?' small':'');
     for(const o of r.options){
       const b=page.createElement('button');b.type='button';b.innerHTML=o.art||'';b.setAttribute('aria-label',o.name);b.title=o.name;
       if(o.words)b.insertAdjacentHTML('beforeend','<span>'+esc(o.name)+'</span>');
       if(o.colour)b.style.background=o.colour;
       b.setAttribute('aria-pressed',!!o.on);
       b.onclick=()=>{o.pick();save();tone(520+60*r.options.indexOf(o),700+60*r.options.indexOf(o),.09,'triangle',.05);draw()};
       line.append(b);
     }
     part.append(h,line);
     if(r.note){const p=page.createElement('p');p.textContent=r.note;part.append(p)}
     return part;
   }));
   list.scrollTop=top;
 };
 box.querySelector('.end').onclick=()=>box.close();
 box.addEventListener('close',()=>{box.remove();save();refresh()},{once:true});
 box.showModal();draw();
}
const mini=(inside,w=100,h=100)=>'<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+inside+'</svg>';
const big=inside=>inside.replace('<svg width="100" height="100"','<svg');
function chooseSeat(which){
 const key=which==='mine'?'seat':'seat2',get=()=>({colour:which==='mine'?'orange':'blue',pattern:'plain',...mine[key]});
 pickPanel({name:'Choose your seat',picture:()=>big(seatArt(which)).replaceAll('preserveAspectRatio="none"',''),rows:()=>[
   {label:'Colour',small:true,options:Object.entries(SEATS).map(([id,colour])=>({name:id[0].toUpperCase()+id.slice(1),colour,on:get().colour===id,pick:()=>{mine[key]={...get(),colour:id}}}))},
   {label:'Pattern',options:Object.entries(PATTERNS).map(([id,name])=>({name,words:true,art:mini('<rect width="230" height="230" fill="'+SEATS[get().colour]+'"/>'+patternArt(id),230,180),on:get().pattern===id,pick:()=>{mine[key]={...get(),pattern:id}}}))}
 ]});
}
function chooseHang(){
 pickPanel({name:'Choose something to hang up',picture:()=>'<svg viewBox="-20 0 140 110"><path d="M-20 3H120" stroke="#7c8a99" stroke-width="9"/>'+HANGS[mine.hang||'none'].art+'</svg>',
   rows:()=>[{label:'Hang up',options:Object.entries(hangs()).map(([id,h])=>({name:h.name,words:true,art:mini(h.art||'<path d="M50 0V40" stroke="#39465a" stroke-width="4"/><path d="M50 40q-14 0-14 14t14 14" stroke="#7c8a99" stroke-width="6" fill="none" stroke-linecap="round"/>'),on:(mine.hang||'none')===id,pick:()=>{mine.hang=id}}))}]});
}

// ---- The locker. The suit and the hat go everywhere with the child ----
const suitDots={orange:'#ee7a34',red:'#d9423f',gold:'#f0b92e',green:'#4d9c67',blue:'#4a8fd4',purple:'#8f62d6',pink:'#f07fc0',silver:'linear-gradient(135deg,#f5f9ff,#9fb0c2 55%,#eef4fb)'};
const suitOpen=id=>id!=='silver'||!!tess.won,hatOpen=id=>id!=='pot'||!!mine.pot;
const wearing=()=>[myCadet(),mine.suit||'orange',mine.hat||'none'].join(' ');
let worn='',wearRun=0;
async function wear(){
 const now=wearing();if(now===worn)return;
 const n=myCadet(),run=++wearRun,how=suits[mine.suit]||null,hat=hats[mine.hat]?mine.hat:null;
 if(!worn&&!how&&!hat){worn=now;return}
 const keys=Object.keys(plainArt).filter(k=>k.startsWith('cadet_'+n+'_'));
 const made=how||hat?await Promise.all(keys.map(k=>recolour(plainArt[k],how,hat))):keys.map(k=>plainArt[k]);
 if(run!==wearRun)return;
 keys.forEach((k,i)=>roomArt[k]=made[i]);worn=now;
 host.engine.setCadet(n);
}
function lockerDoor(){
 let shown='',url='';
 pickPanel({name:'Your locker',rows:()=>[
   {label:'Flying suit',small:true,options:Object.keys(suitDots).filter(suitOpen).map(id=>({name:id[0].toUpperCase()+id.slice(1),colour:suitDots[id],on:(mine.suit||'orange')===id,pick:()=>{mine.suit=id;wear()}}))},
   {label:'Helmet',options:[['none',{name:'Just my helmet'}],...Object.entries(hats).filter(([id])=>hatOpen(id))].map(([id,h])=>({name:h.name,words:true,
     art:h.src?'<img alt="" src="'+h.src+'">':mini('<circle cx="50" cy="50" r="36" fill="#eef2f7" stroke="#24344d" stroke-width="5"/><path d="M26 44Q50 26 74 44V60Q50 74 26 60Z" fill="#9fd4ea" stroke="#24344d" stroke-width="4"/>'),
     on:(mine.hat||'none')===id,pick:()=>{mine.hat=id;wear()}}))}
 ],picture:async()=>{
   const now=wearing();
   if(now!==shown){shown=now;const got=await recolour(plainArt['cadet_'+myCadet()+'_front'],suits[mine.suit]||null,hats[mine.hat]?mine.hat:null);if(shown!==now)return null;url=got}
   return '<img class="me" alt="You" src="'+url+'">';
 }});
}
// Somebody always notices. Once each.
const NOTICE={
 dock:{ears:'“Is that part of the uniform?” asks Jo. “It should be.”',spinner:'Jo watches your propeller go round. She goes a bit dizzy.',party:'“Is it somebody’s birthday?” asks Jo. “Is it MINE?”',pot:'Jo stares at the pot on your helmet. “I used to have one just like that.”',silver:'“Very shiny!” says Jo. She checks her hair in your sleeve.'},
 mess:{ears:'Bea puts down a saucer of milk. “Just in case.”',spinner:'“No flying in the Dining Hall,” says Bea.',party:'“You’ve come for cake,” says Bea. “There isn’t any. I like the hat.”',pot:'Bea looks at your pot. She looks at her empty shelf. She looks at your pot.',silver:'Bea polishes your elbow as you walk past.'},
 engine:{ears:'“Here, kitty,” says Pip.',spinner:'“Nice engine,” says Pip. “Bit small.”',party:'Pip blows a tiny trumpet. Pip was ready for this.',pot:'“Pots are good helmets,” says Pip. “Ask Jo.”',silver:'“You look like a spare part!” says Pip.'},
 shield:{ears:'“Meow, Cadet!” says Coach Rae.',spinner:'“Propellers up!” shouts Coach Rae.',party:'Coach Rae does a very small party dance.',pot:'Coach Rae taps your pot. BONG. “Good shield!”',silver:'“I can see my face in you!” says Coach Rae.'},
 weapons:{ears:'Nia waves a bit of string at you. Then she remembers where she is.',spinner:'“That’s not aiming at anything, is it?” asks Nia.',party:'“Nobody told ME there was a party,” says Nia.',pot:'“Duck!” says Nia. BONG. “Sorry. Good pot.”',silver:'Nia puts on her sunglasses.'},
 nav:{ears:'“I once met a cat on an island,” says Sal. “It was better dressed than me, too.”',spinner:'“Which way is the wind?” asks Sal. Sal checks your hat.',party:'Sal starts to sing “Happy Birthday”. Nobody stops Sal.',pot:'“Is there soup in that?” asks Sal.',silver:'Sal bows. “Your Shininess.”'},
 power:{ears:'“Beep. Cat detected.”',spinner:'“Beep. Please do not take off indoors.”',party:'“Beep. Party detected. Dancing is not allowed. Yet.”',pot:'“Beep. One cadet. One pot. Too many handles.”',silver:'“Beep,” says Lamp Bot softly. “Cousin?”'},
 survey:{ears:'Leo adds pointy ears to his drawing of you.',spinner:'Leo ducks as your propeller goes past.',party:'Leo offers you half a crust. “Party food,” he says.',pot:'“That’s where I’d keep my lunch, too,” says Leo.',silver:'“You look like the inside of a crisp packet,” says Leo. “In a good way.”'}
};
function quiet(text){lines.length=0;lines.push({text});drawLog()}
function clothesTalk(room){
 if(worn&&worn!==wearing())wear();
 const what=[mine.hat,mine.suit].find(id=>NOTICE[room]?.[id]&&!(mine.told??=[]).includes(room+id));
 if(!what||cheerWaits())return;
 whenCalm(()=>{mine.told.push(room+what);save();quiet(NOTICE[room][what])});
}

// ---- The shelves ----
// Only things that nobody is waiting for. Anything on a shelf leaves the Bag until the child takes it back.
const photoArt={
 bea:()=>family(true,s),
 tess:()=>'<rect width="100" height="100" fill="#fff8e6"/><rect x="6" y="6" width="88" height="70" fill="#27466b"/><path d="M14 14H86V46H14Z" fill="#dfe8ee" stroke="#ee8436" stroke-width="3"/><image href="'+(tessArt.front||'')+'" x="48" y="20" width="32" height="72" clip-path="inset(0 0 22% 0)"/><image href="'+roomArt['cadet_'+myCadet()+'_front']+'" x="20" y="20" width="32" height="72" clip-path="inset(0 0 22% 0)"/><path d="M6 76H94V94H6Z" fill="#fff8e6"/><text x="50" y="90" text-anchor="middle" font-family="Andika,sans-serif" font-weight="800" font-size="13" fill="#7a5ac0">LIFT OFF!</text>',
 milo:()=>'<rect width="100" height="100" fill="#fffdf4"/><g fill="none" stroke-linecap="round" stroke-width="4"><path d="M16 78L50 18L86 76L60 70L48 84L38 70Z" stroke="#8f62d6"/><circle cx="40" cy="54" r="7" stroke="#ee7a34"/><circle cx="60" cy="54" r="7" stroke="#3578c9"/><path d="M37 56q3 4 6 0M57 56q3 4 6 0" stroke="#d9423f" stroke-width="2.500"/><path d="M34 86L30 96M48 90V98M62 84L68 95" stroke="#f0b92e"/><circle cx="86" cy="16" r="8" stroke="#f0b92e"/></g><text x="6" y="17" font-family="Andika,sans-serif" font-weight="800" font-size="12" fill="#d9423f" transform="rotate(-6 10 14)">LIFT OF!</text>'
};
function treasures(){
 const bag=[...Object.keys(belongings),'badge',...(s.gift?['keepsake']:[]),...(s.newPhoto?['copy']:[])].filter(k=>held(k)).map(k=>({id:k,name:k==='badge'?'Old badge':title(k),src:window.stationIcons['kis:'+k]}));
 const photos=[['bea',s.newPhoto,'Photo with Bea'],['tess',mine.photo,'Photo with Tess'],['milo',mine.milo,'Milo’s drawing']].filter(p=>p[1]).map(([id,,name])=>({id:'p_'+id,name,svg:photoArt[id]}));
 return [...bag,...photos];
}
const onShelf=k=>!!mine.shelf?.includes(k);
const treasureArt=t=>t.svg?mini(t.svg()):'<img alt="" src="'+t.src+'">';
function shelfDoor(){
 if(!treasures().length)return tSay('Two empty shelves, just the right size for treasure. You haven’t got any yet. Keep your eyes open!');
 pickPanel({name:'Your shelves',wide:true,picture:()=>{
   const got=(mine.shelf||[]).map(id=>treasures().find(t=>t.id===id)).filter(Boolean);
   return '<div class="shelves">'+[0,1].map(r=>'<div>'+[0,1].map(c=>'<i>'+(got[r*2+c]?treasureArt(got[r*2+c]):'')+'</i>').join('')+'</div>').join('')+'</div>';
 },rows:()=>[{label:'Tap to put it on a shelf. Tap again to take it back.',options:treasures().map(t=>({name:t.name,words:true,art:treasureArt(t),on:onShelf(t.id),pick:()=>{
   const list=mine.shelf??=[],i=list.indexOf(t.id);
   if(i>=0)list.splice(i,1);else{list.push(t.id);if(list.length>4)list.shift()}
   drawBag();
 }}))}]});
}

// ---- The room ----
let cabinView=null;
const DOCK_VIEW={x:452,y:62,w:1100,h:468};
const JO_FACE=[1256,349];
function dockCopy(){
 const copy=roomCopy('dock','[data-prop=calib],[data-prop=pad],[data-prop=shield-field],[data-prop=shipglow],[data-prop=shiplock]');
 addPerson(copy,'A4_3',890,520,178,'samfar');
 if(mine.left==='moustache'){
   const m=window.document.createElement('div');
   m.className='tache';m.style.cssText='position:absolute;left:'+(JO_FACE[0]-31)+'px;top:'+(JO_FACE[1]-9)+'px;width:62px;height:23px;z-index:9000';
   m.innerHTML='<svg viewBox="0 0 92 34" width="62" height="23"><path d="M46 10Q34 -4 20 8Q8 18 0 8Q2 30 24 29Q40 28 46 17Q52 28 68 29Q90 30 92 8Q84 18 72 8Q58 -4 46 10Z" fill="#2d1c16" stroke="#120a07" stroke-width="2"/></svg>';
   copy.append(m);
 }
 return copy;
}
function drawCabin(place,node){
 if(!host||!host.engine.roomEls.ks_dock)return;
 const tag=(prop,x,y,w,h,z,html,css='')=>{
   const d=window.document.createElement('div');d.className='fixture';d.dataset.prop=prop;
   d.style.cssText='pointer-events:none;position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;z-index:'+z+';'+css;
   if(typeof html==='string')d.innerHTML=html;else d.append(html);node.append(d);return d;
 };
 // The real Dock, outside the glass.
 const X=618,Y=70,W=764,H=316;
 // Copy it again whenever something in the Dock has come or gone.
 const now=host.engine.roomEls.ks_dock.childElementCount+' '+(mine.left==='moustache');
 if(cabinView?.now!==now)cabinView=Object.assign(dockCopy(),{now});
 const copy=cabinView,k=Math.max(W/DOCK_VIEW.w,H/DOCK_VIEW.h);
 copy.style.transform='scale('+k+') translate('+-DOCK_VIEW.x+'px,'+-DOCK_VIEW.y+'px)';
 tag('glass',X,Y,W,H,2,copy,'overflow:hidden;clip-path:polygon(4% 0,96% 0,100% 100%,0 100%);background:#0b1828');
 place('frame',X-16,Y-16,W+32,H+34,3,board(796,350,'<path d="M46 16H750L780 332H16Z" fill="none" stroke="#1d2c44" stroke-width="30" stroke-linejoin="round"/><path d="M46 16H750L780 332H16Z" fill="none" stroke="#c4d0d9" stroke-width="21" stroke-linejoin="round"/><path d="M46 16H750L780 332H16Z" fill="none" stroke="#ee7a34" stroke-width="7" stroke-linejoin="round"/>'+
   '<path d="M120 30L210 30L120 318H36ZM250 30H282L196 318H166Z" fill="#fff" opacity=".13"/>'));
 // The locker, with a door the colour of the child's suit.
 const door=suitDots[mine.suit||'orange'],paint=door.startsWith('#')?door:'#b7c4d2';
 place('wardrobe',462,186,124,326,440,board(124,326,'<ellipse cx="62" cy="318" rx="64" ry="9" fill="#0a2036" opacity=".35"/><path d="M4 10L16 0H108L120 10V318H4Z" fill="#8496a8" stroke="#1d2c44" stroke-width="5" stroke-linejoin="round"/><rect x="14" y="18" width="96" height="290" rx="6" fill="'+paint+'" stroke="#1d2c44" stroke-width="4"/><path d="M32 38H92M32 50H92M32 62H92" stroke="#1d2c44" stroke-width="5" stroke-linecap="round" opacity=".75"/><path d="M20 24V302" stroke="#fff" stroke-width="5" opacity=".35"/><rect x="24" y="82" width="76" height="30" rx="4" fill="#fff8e6" stroke="#1d2c44" stroke-width="3"/><text x="62" y="104" text-anchor="middle" font-family="Andika,sans-serif" font-weight="800" font-size="20" fill="#1d2c44">MINE</text><rect x="88" y="168" width="11" height="42" rx="5" fill="#e4ebf1" stroke="#1d2c44" stroke-width="3"/>'));
 // The light cord.
 place('cord',1316,40,48,276,398,board(48,276,'<path d="M24 0V226" stroke="#1d2c44" stroke-width="8"/><path d="M24 0V226" stroke="#e9dcc0" stroke-width="4"/><circle cx="24" cy="244" r="19" fill="'+(cabinLight()||'#46536a')+'" stroke="#1d2c44" stroke-width="4"/><path d="M16 238Q20 232 26 232" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'));
 place('hook',838,40,24,24,398,'<path d="M50 0V50Q50 92 84 80" stroke="#1d2c44" stroke-width="22" fill="none" stroke-linecap="round"/>');
 const hung=HANGS[mine.hang||'none'];
 if(hung.art)place('hanging',795,46,110,152,399,'<g class="swing">'+hung.art+'</g>');
 // The shelves hold up to four things.
 (mine.shelf||[]).map(id=>treasures().find(t=>t.id===id)).filter(Boolean).forEach((t,i)=>{
   const x=1406+(i%2)*70,y=(i>1?338:198)-64;
   tag('treasure'+i,x,y,64,64,400,t.svg?'<div style="width:64px;height:64px;box-sizing:border-box;border:4px solid #6b3f26;background:#fff">'+mini(t.svg())+'</div>':'<img alt="" src="'+t.src+'" style="width:100%;height:100%;object-fit:contain;object-position:50% 100%">');
 });
 if(!(mine.shelf||[]).length)place('dust',1430,176,90,20,400,'<path d="M10 60h20M50 40h14M76 70h16" stroke="#b9ad97" stroke-width="8" stroke-linecap="round"/>');
 place('seat_mine',640,440,240,316,752,seatArt('mine'));
 place('seat_other',1120,440,240,316,752,seatArt('other'));
 if(mine.lou==='asleep')drawLou(place,tag);
 if(mine.left==='pot')place('surprise',672,410,176,96,753,stamp('A3_2',0,0,100,100,176/96));
 if(['milo','letter'].includes(mine.left))place('surprise',690,800,130,96,860,'<ellipse cx="50" cy="90" rx="48" ry="9" fill="#0a2036" opacity=".35"/><g transform="rotate(-7 50 50)"><rect x="8" y="12" width="84" height="74" fill="#fffdf4" stroke="#4a3a78" stroke-width="3"/>'+(mine.left==='milo'?'<svg x="8" y="12" width="84" height="74" viewBox="0 0 100 100" preserveAspectRatio="none">'+photoArt.milo()+'</svg>':'<path d="M20 32H80M20 48H72M20 64H60" stroke="#8f62d6" stroke-width="5" stroke-linecap="round"/>')+'</g>');
 // The light falls on everything, the child too.
 const L=light();
 if(L.id==='dark'){
   tag('night',0,0,2000,1125,1100,'','background:rgba(5,9,38,.74)');
   place('glowstars',0,0,2000,1125,1101,board(2000,1125,many(150,i=>{const x=(i*617+90)%1960+20,y=(i*389+31)%(x>430&&x<1570?430:640)+8;return x>600&&x<1400&&y>60?'':'<path transform="translate('+x+' '+y+') rotate('+i*37+') scale('+(.6+i%4*.32)+')" d="'+starPath+'" fill="#c8ffb4"/>'})));
 }else if(L.id!=='warm')tag('tint',0,0,2000,1125,1100,'','background:'+L.c+';mix-blend-mode:multiply;opacity:.62').classList.toggle('party',L.id==='party');
}
// Lou has one sock and one boot until the other boot turns up.
const louArt=()=>roomArt[s.boot==='found'?'B1_5':'B1_1'];
const louFace=()=>'<div class="lou-face"><img alt="" src="'+louArt()+'"><svg viewBox="0 0 234 416"><g fill="#f8c5a5"><ellipse cx="93" cy="108" rx="17" ry="14"/><ellipse cx="140" cy="108" rx="17" ry="14"/><ellipse cx="117" cy="138" rx="20" ry="8"/></g><g fill="none" stroke="#4a2417" stroke-width="3.500" stroke-linecap="round"><path d="M79 108Q93 119 107 108M126 108Q140 119 154 108"/><path d="M108 136Q117 142 126 136"/></g></svg></div>';
function drawLou(place,tag){
 const art=louArt();
 tag('lou-top',1172,372,136,110,751,'<div style="width:136px;height:110px;overflow:hidden"><div style="transform:rotate(9deg);transform-origin:50% 70px">'+louFace()+'</div></div>');
 tag('lou-feet',1330,560,132,112,754,'<div style="width:112px;height:132px;overflow:hidden;position:absolute;left:10px;top:-10px;transform:rotate(-82deg)"><img alt="" src="'+art+'" style="position:absolute;width:196px;left:-42px;bottom:0"></div>');
 place('lou-zzz',1300,330,110,96,1000,zzz);
}
const louDozes=()=>mine.lou==='asleep';

// ---- Coming in ----
const NOTES=['I SAT IN YOUR SEAT. IT’S VERY GOOD. LOVE FROM NOBODY.','YOUR SHIP BURPED. I SAID PARDON YOU.','I COUNTED ALL YOUR SWITCHES. THERE ARE 41. ONE OF THEM IS A BISCUIT.',
 'JO LOOKED IN. I DID MY TROPHY FACE. SHE WENT AWAY.','THERE’S A NOISE UNDER YOUR SEAT. I SAID HELLO TO IT.','IF YOU ARE READING THIS, LOOK UP. NOT NOW. OKAY, NOW.'];
function cabinArrives(){
 mine.visits=(mine.visits??0)+1;
 const back=mine.away;mine.away=false;
 cabinView=null;
 const aboard=tess.at==='cabin'&&tess.met;
 if(aboard)tess.due=false;
 // One new thing at a time, and only after the child has been somewhere else.
 if(back&&!mine.left){
   if(mine.visits>2&&!mine.louDone&&!aboard&&mine.from!=='mess'&&s.boot!=='told'){mine.lou='asleep';mine.louDone=true}
   else if(tess.met&&!aboard){
     const next=!mine.gaveTache?'moustache':!mine.pot?'pot':mine.lift&&!mine.milo?'milo':'letter';
     mine.left=next;if(next==='moustache')mine.gaveTache=true;
   }
 }
 save();refresh();
 if(mine.visits===1)return whenCalm(()=>tSay((S.ship?'Welcome aboard '+S.ship+'! ':'')+'Two seats, a big window and rows and rows of switches. It smells new. And it’s all yours.',[['Sit in the pilot’s seat',()=>sitDown(),true],['Look around',()=>{}]]));
 whenCalm(()=>quiet(louDozes()?'Somebody is snoring.':mine.left==='moustache'?'Something is stuck to your window.':mine.left?'Somebody has been in here.':aboard?'Tess is touching everything.':round('home',['Your ship hums quietly. It’s good to be back.','One of the switches is still wobbling.','Something under the floor goes “gloop”.'])));
}
function cabinLeft(){
 if(mine.left==='moustache'&&mine.sawTache)mine.left='';
 if(mine.lou)mine.lou='';
 save();
}
function pullCord(){
 const i=LIGHTS.indexOf(light());mine.light=LIGHTS[(i+1)%LIGHTS.length].id;save();clunk();refresh();quiet(light().say);
}
function seatOptions(which){
 if(which==='other'&&louDozes())return ['It’s Lou! Lou is fast asleep in your ship.',{
   'Whisper “Lou?”':()=>tSay('“Five more minutes,” says Lou. “I’m flying.”',[['Say it louder',wakeLou],['Let Lou sleep',()=>{}]]),
   'Honk the horn':()=>{horn(mine.horn||'honk');wakeLou()},
   'Tuck Lou in':()=>{tSay('You find a blanket behind the seat. Lou smiles and snores a bit louder.')}
 }];
 const again=text=>()=>tryObject({id:'seat_'+which},'',text);
 return [which==='mine'?'The pilot’s seat. It’s just your size.':'There’s room for a friend.',{
   ...(which==='mine'?{'Sit down':()=>sitDown()}:{'Sit in it':again('You try it. It’s nice. But the horn is by the other one.')}),
   'Spin it round':()=>{
     const el=host.engine.roomEls.ks_cabin.querySelector('[data-prop=seat_'+which+']');
     if(!noMotion())el?.animate([{transform:'scaleX(1)'},{transform:'scaleX(-1)'},{transform:'scaleX(1)'},{transform:'scaleX(-1)'},{transform:'scaleX(1)'},{transform:'scaleX(-1)'},{transform:'scaleX(1)'}],{duration:1500,easing:'ease-out'});
     tone(300,900,.5,'sine',.04);tone(900,260,.9,'sine',.04,.5);
     tSay(round('spins',['Wheeee! The seat goes round three times.','Wheeee! You stop. The room doesn’t.','Wheeee! Something falls out of the seat. It’s a raisin.','Wheeee! Your tummy says that’s enough.']));
   },
   'Change how it looks':()=>chooseSeat(which)
 }];
}
function wakeLou(){
 tSay('“I’M AWAKE!” Lou sits up. “Oh! Is this YOUR ship? The door was open. It looked so comfy.”',[
   ['You can stay!',()=>tSay('“Really? I’ll be your co-pilot! I only know how to do one thing. It’s snoring.” Lou is asleep again already.')],
   ['That’s my friend’s seat.',()=>{mine.lou='';save();refresh();tSay('“Good seat. Nine out of ten.” Lou yawns and wanders off to find breakfast.')}]]);
}
function surpriseOptions(){
 const kind=mine.left,done=()=>{mine.left='';save();refresh()};
 if(kind==='pot'){mine.pot=true;chime();done();return ['Bea’s cooking pot is on your seat! A note says, “BACK FROM JUPITER. IT FITS YOU TOO.” You hang it in your locker.',{'Look in my locker':lockerDoor}]}
 if(kind==='milo'){mine.milo=true;chime();done();return ['It’s a crayon drawing of two people in a spaceship. The note says, “I told Milo about you. He drew this. He did all the shouting himself.”',{'Put it on my shelf':()=>{const l=mine.shelf??=[];if(!l.includes('p_milo')){l.push('p_milo');if(l.length>4)l.shift()}save();refresh();shelfDoor()}}]}
 const text=round('letters',NOTES);done();
 return ['It’s a note in purple crayon. “'+text+'”',{}];
}

// ---- The pilot's seat ----
const HORNS={
 honk:{name:'Honk',word:'HOOOONK!',play:(p,v,w)=>{tone(330*p,310*p,.5,'sawtooth',.05*v,w);tone(415*p,392*p,.5,'sawtooth',.04*v,w)}},
 moo:{name:'Moo',word:'MOOOOOO!',play:(p,v,w)=>{tone(120*p,185*p,.35,'sawtooth',.07*v,w);tone(185*p,105*p,1,'sawtooth',.07*v,w+.33)}},
 duck:{name:'Quack',word:'QUACK! QUACK!',play:(p,v,w)=>{for(let i=0;i<2;i++)tone(620*p,360*p,.17,'sawtooth',.06*v,w+i*.24)}},
 trombone:{name:'Trombone',word:'WAH, WAH, WAH, WAAAAH!',play:(p,v,w)=>{[[294,.28],[277,.28],[262,.28],[247,.9]].forEach(([f,d],i)=>tone(f*p,(i===3?205:f*.97)*p,d,'sawtooth',.05*v,w+i*.32))}},
 boing:{name:'Boing',word:'BOI-OI-OI-OING!',play:(p,v,w)=>{for(let i=0;i<5;i++)tone((180+i*20)*p,(620-i*90)*p,.15,'triangle',.08*v*(1-i*.14),w+i*.13)}}
};
const horn=(id,pitch=1,vol=1,wait=0)=>HORNS[id].play(pitch,vol,wait);
const fitted=part=>S.pv?.[part]?.i!=null;
let deck=null;
function sitDown(){
 if(deck)return;
 const page=window.document,box=page.createElement('dialog'),aboard=tess.at==='cabin'&&!!tess.met,lou=louDozes()&&!aboard;
 deck=box;box.id='flightDeck';box.setAttribute('aria-label','Your pilot’s seat');box.tabIndex=-1;
 const icons={
   horn:'<path d="M14 42H34L66 18V82L34 58H14Z" fill="#ffd35e"/><path d="M76 34Q86 50 76 66M86 24Q102 50 86 76" fill="none"/>',
   engine:'<path d="M50 88V46" stroke-width="13"/><circle cx="50" cy="30" r="20" fill="#e5483d"/><path d="M22 88H78" stroke-width="10"/>',
   shield:'<path d="M50 10L84 22V50Q82 76 50 92Q18 76 16 50V22Z" fill="#7fd3ff"/><path d="M50 22V78" />',
   map:'<path d="M10 24L36 14L64 26L90 16V76L64 86L36 74L10 84Z" fill="#f6e3b0"/><path d="M36 14V74M64 26V86" /><path d="M20 62Q34 40 52 56T80 36" stroke-dasharray="6 6" fill="none"/>',
   radio:'<rect x="12" y="34" width="76" height="52" rx="8" fill="#8f62d6"/><circle cx="36" cy="60" r="14" fill="#fff8e6"/><path d="M60 50H78M60 62H78M60 74H78M30 34L66 10" fill="none"/>',
   lights:'<path d="M34 62Q18 44 28 26Q38 10 50 10T72 26Q82 44 66 62V72H34Z" fill="#ffe27a"/><path d="M38 82H62M42 92H58" fill="none"/>',
   button:'',count:''
 };
 const names={horn:'Horn',engine:'Engine',shield:'Shield',map:'Map',radio:'Radio',lights:'Lights',button:'DO NOT PRESS',count:'Countdown'};
 box.innerHTML='<div class="out"><div class="world"></div><svg class="fx" aria-hidden="true"></svg><div class="shade"></div><div class="hang"></div><div class="flag" hidden></div><div class="count" aria-hidden="true"></div><div class="rail"></div>'+
   (aboard?'<img class="friend" alt="Tess">':'')+(lou?'<div class="friend lou">'+louFace()+'<svg class="snore" viewBox="0 -70 110 110">'+zzz+'</svg></div>':'')+'</div>'+
   '<div class="words"><p aria-live="polite"></p><div class="more"></div></div>'+
   '<div class="desk">'+Object.keys(names).map(id=>'<button type="button" data-do="'+id+'"'+({engine:'Engine Core',shield:'Shield',map:'Navigation',radio:'Power',button:'Weapons'}[id]&&fitted({engine:'Engine Core',shield:'Shield',map:'Navigation',radio:'Power',button:'Weapons'}[id])?' class="real"':'')+'>'+
     (id==='button'?'<i class="red"></i>':id==='count'?'<b class="num">3 2 1</b>':'<svg viewBox="0 0 100 100"><g stroke="#16223f" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">'+icons[id]+'</g></svg>')+'<span>'+names[id]+'</span></button>').join('')+'</div>'+
   '<button type="button" class="end">Get up</button>';
 page.body.append(box);
 const q=sel=>box.querySelector(sel),words=q('.words p'),more=q('.more'),fx=q('.fx'),flag=q('.flag'),count=q('.count'),friend=q('.friend'),shade=q('.shade');
 const copy=dockCopy();q('.world').append(copy);
 const jo=copy.querySelector('[data-prop=jo]'),sam=copy.querySelector('.samfar');
 let W=0,H=0,k=1,ox=0,oy=0,timers=[],busy=false,last='';
 const later=(ms,fn)=>{const t=setTimeout(()=>{timers=timers.filter(x=>x!==t);fn()},ms);timers.push(t)};
 const clear=()=>{timers.forEach(clearTimeout);timers=[];busy=false;count.textContent='';box.classList.remove('shake','warp')};
 function fit(){
   W=q('.out').clientWidth;H=q('.out').clientHeight;k=Math.max(W/DOCK_VIEW.w,H/DOCK_VIEW.h);
   const w=W/k,h=H/k;
   ox=Math.max(DOCK_VIEW.x,Math.min(DOCK_VIEW.x+DOCK_VIEW.w-w,(aboard||lou?1330:1210)-w/2));oy=Math.min(DOCK_VIEW.y+DOCK_VIEW.h-h,250);
   copy.style.transform='scale('+k+') translate('+-ox+'px,'+-oy+'px)';
   fx.setAttribute('viewBox','0 0 '+W+' '+H);
 }
 const calm=noMotion();
 const move=(el,frames,ms,o={})=>{if(el?.animate&&!calm)el.animate(frames,{duration:ms,easing:'ease-out',...o})};
 const jump=(el,by=14)=>move(el,[{translate:'0 0'},{translate:'0 -'+by+'%'},{translate:'0 0'},{translate:'0 -'+by/3+'%'},{translate:'0 0'}],520);
 const set=(text,buttons=[])=>{words.textContent=text;more.replaceChildren(...buttons.map(([label,fn,gold,on])=>{const b=page.createElement('button');b.type='button';b.textContent=label;if(gold)b.className='gold';if(on!=null)b.setAttribute('aria-pressed',on);b.onclick=fn;return b}))};
 const tessSays=(face='front')=>{if(aboard)friend.src=tessArt[face]||''};
 const paint=()=>{
   const L=light();
   shade.className='shade '+L.id;shade.style.background=L.id==='dark'||L.id==='warm'?'':L.c;
   q('.hang').innerHTML=HANGS[mine.hang||'none'].art?'<svg viewBox="0 0 100 100"><g class="swing">'+HANGS[mine.hang].art+'</g></svg>':'';
 };
 const draw=(html,ms=2600)=>{const g=page.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=html;fx.append(g);setTimeout(()=>g.remove(),calm?Math.max(ms,2600):ms);return g};
 const raise=text=>{flag.hidden=false;flag.textContent=text;move(flag,[{translate:'0 130%'},{translate:'0 -6%'},{translate:'0 0'}],480)};
 function hornRow(){return Object.entries(HORNS).map(([id,h])=>[h.name,()=>{mine.horn=id;save();run.horn()},false,(mine.horn||'honk')===id])}
 const run={
   horn(){
     const id=mine.horn||'honk',h=HORNS[id],n=mine.honks=(mine.honks??0)+1;save();
     horn(id);jump(jo,n%4===0?26:14);later(120,()=>jump(sam,8));
     if(lou&&louDozes()){mine.lou='awake';save();box.querySelectorAll('.friend.lou svg').forEach(e=>e.remove());jump(friend,12);return set(h.word+' “WHO? WHAT? I’M AWAKE!” shouts Lou.',hornRow())}
     const lines=['Jo jumps right off the floor!','“WHO IS DOING THAT?” says Jo.','Jo puts her fingers in her ears.','Sam jumps so high that Sam loses a shoe.','Jo salutes without turning round.','Jo takes out a tiny horn of her own. Peep.','“I’m telling your ship,” says Jo.','Jo doesn’t jump. Her hat does.'];
     set(h.word+' '+lines[n<=lines.length?n-1:3+(n*5)%5],hornRow());
     // Something, somewhere, honks back. Nobody ever finds out what.
     if(n>2&&!mine.answered||n%5===0)later(2300,()=>{
       if(last!=='horn')return;
       horn(id,.62,.45);mine.answered=true;save();
       later(700,()=>{tessSays('front');set('…'+h.word.toLowerCase().replace(/!/g,'')+'… Something far, far away honked back.'+(aboard?' “That wasn’t me!” says Tess. “I thought it was YOU.”':' That wasn’t you.'),hornRow())});
     });
   },
   engine(){
     if(fitted('Engine Core')){
       const c=PTIER[S.pv['Engine Core'].i][1];
       for(let i=0;i<8;i++)tone(48+i*4,60+i*7,.3,'sawtooth',.05,i*.2);
       box.classList.add('shake');later(1900,()=>box.classList.remove('shake'));
       draw('<defs><linearGradient id="hot" x2="0" y2="1"><stop stop-color="'+c+'" stop-opacity="0"/><stop offset="1" stop-color="'+c+'" stop-opacity=".85"/></linearGradient></defs><rect class="glowup" y="'+H*.5+'" width="'+W+'" height="'+H*.5+'" fill="url(#hot)"/>',1900);jump(jo,5);
       return set(round('rumble',['RRRRUMMMBLE! That’s YOUR engine. The whole ship wants to go. Jo holds on to her hat.','RRRRUMMMBLE! Your teeth buzz. So does the floor.','RRRRUMMMBLE! Jo pats the air. “Easy, tiger!”']));
     }
     tone(90,60,.12,'square',.07);tone(90,60,.12,'square',.07,.28);tone(70,30,.5,'sawtooth',.08,.62);
     later(calm?0:650,()=>draw('<g class="ring"><ellipse cx="'+W*.3+'" cy="'+H*.62+'" rx="'+W*.05+'" ry="'+H*.075+'" fill="none" stroke="#fff" stroke-width="'+H*.04+'" opacity=".85"/></g>',3200));
     set(round('putt',['Putt… putt… PTOOF! There’s no engine in there yet. But you did make a very good smoke ring.','Putt… putt… hic! Your ship has hiccups.','Putt… PTOOF! Sam waves the smoke away and coughs.']));
   },
   shield(){
     if(fitted('Shield')){
       const c=PTIER[S.pv.Shield.i][1];[523,659,784,1046].forEach((f,i)=>tone(f,f*1.01,.5,'sine',.04,i*.07));
       draw('<rect class="hum" width="'+W+'" height="'+H+'" fill="'+c+'" fill-opacity=".36"/>'+many(7,i=>'<path class="hum" d="M'+(W*(i/6)-60)+' 0Q'+(W*(i/6)+50)+' '+H/2+' '+(W*(i/6)-60)+' '+H+'" stroke="#fff" stroke-width="3" fill="none" stroke-opacity=".6"/>'),2600);
       return set(round('hum',['Mmmmmmm. Your shield glows all round the ship. A fly bounces off it, looking surprised.','Mmmmmmm. Sam throws a paper ball at your shield. It comes straight back.','Mmmmmmm. Jo knocks on your shield. Twice.']));
     }
     tone(200,900,.16,'sine',.06);tone(120,80,.12,'square',.05,.16);
     const w=Math.min(W*.8,H*1.500),x=W/2-w/2;
     draw('<g class="popdown"><path d="M'+x+' '+H*.42+'Q'+(x+w*.1)+' '+-H*.12+' '+W/2+' '+-H*.12+'T'+(x+w)+' '+H*.42+'Q'+(x+w*.875)+' '+H*.3+' '+(x+w*.75)+' '+H*.42+'Q'+(x+w*.625)+' '+H*.3+' '+W/2+' '+H*.42+'Q'+(x+w*.375)+' '+H*.3+' '+(x+w*.25)+' '+H*.42+'Q'+(x+w*.125)+' '+H*.3+' '+x+' '+H*.42+'Z" fill="#ff7bb0" stroke="#16223f" stroke-width="4"/><path d="M'+(x+w*.25)+' '+H*.42+'Q'+(x+w*.3)+' 0 '+W/2+' '+-H*.12+'Q'+(x+w*.7)+' 0 '+(x+w*.75)+' '+H*.42+'Q'+(x+w*.625)+' '+H*.3+' '+W/2+' '+H*.42+'Q'+(x+w*.375)+' '+H*.3+' '+(x+w*.25)+' '+H*.42+'Z" fill="#ffe27a" stroke="#16223f" stroke-width="4"/><path d="M'+W/2+' '+H*.4+'V'+H*.78+'q0 '+H*.09+' '+-H*.06+' '+H*.06+'" stroke="#16223f" stroke-width="9" fill="none" stroke-linecap="round"/></g>',2900);
     set(round('brolly',['FWUMP! A pink umbrella pops up. That’s not a shield. It would be very good in the rain.','FWUMP! The umbrella again. Jo looks up to see if it’s raining.']));
   },
   map(){
     const real=fitted('Navigation'),w=Math.min(W*.74,H*1.500),x=W/2-w/2,y=H*.1,h=H*.8;
     tone(700,260,.3,'triangle',.05);
     draw('<g class="unroll"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="'+(real?'#0d2346':'#f8e8bd')+'" stroke="'+(real?'#7fe3ff':'#7c5b39')+'" stroke-width="5"/>'+(real?
       many(40,i=>'<circle cx="'+(x+12+(i*97)%(w-24))+'" cy="'+(y+12+(i*61)%(h-24))+'" r="'+(1+i%3)+'" fill="#fff"/>')+[['#7fd6c3',.2,.3,.07],['#f29a4b',.45,.62,.1],['#b184ff',.74,.3,.09],['#ff8cc3',.86,.72,.05]].map(([c,a,b,r])=>'<circle cx="'+(x+w*a)+'" cy="'+(y+h*b)+'" r="'+w*r+'" fill="'+c+'" stroke="#fff" stroke-width="2"/>').join('')+'<path d="M'+(x+w*.2)+' '+(y+h*.3)+'Q'+(x+w*.3)+' '+(y+h*.9)+' '+(x+w*.45)+' '+(y+h*.62)+'T'+(x+w*.74)+' '+(y+h*.3)+'" stroke="#ffe27a" stroke-width="5" stroke-dasharray="12 9" fill="none"/>':
       '<g fill="none" stroke="#8f62d6" stroke-width="6" stroke-linecap="round"><path d="M'+(x+w*.5)+' '+(y+h*.36)+'V'+(y+h*.66)+'m-14 -16l14 16l14 -16"/><circle cx="'+(x+w*.5)+'" cy="'+(y+h*.78)+'" r="'+h*.07+'"/></g><text x="'+(x+w*.5)+'" y="'+(y+h*.25)+'" text-anchor="middle" font-family="Andika,sans-serif" font-weight="800" font-size="'+Math.min(h*.13,w*.1)+'" fill="#d9423f">YOU ARE HERE</text><text x="'+(x+w*.05)+'" y="'+(y+h*.93)+'" font-family="Andika,sans-serif" font-weight="800" font-size="'+h*.07+'" fill="#3578c9">biscuits →</text>')+'</g>',3400);
     set(real?round('route',['Your Navigator beeps. “Turn left at the moon. Turn left again. Now you’re back at the moon.”','“You are parked,” says your Navigator. “Well done.”','“At the next star, keep going,” says your Navigator. “It’s hot.”']):round('crayon',['A crayon map unrolls. It isn’t very helpful. But it is true.','The map falls down again. Somebody has added biscuits.']));
   },
   radio(){
     const real=fitted('Power'),tune=[392,494,587,494,659,587,494,440,392,494,587,784];
     tune.forEach((f,i)=>{const slow=real?i*.2:i*.2+Math.max(0,i-5)**2*.035,low=real?1:1-Math.max(0,i-5)*.055;tone(f*low,f*low*(real?1:.97),real?.18:.2+i*.012,'triangle',.07,slow);if(real&&i%2===0)tone(f/2,f/2,.16,'square',.018,slow)});
     draw(many(6,i=>'<text class="tune" style="font-size:'+H*.16+'px;animation-delay:'+i*.24+'s" x="'+W*(.2+i*.11)+'" y="'+H*.8+'" fill="'+['#ffe27a','#ff8cc3','#7fd3ff'][i%3]+'" stroke="#16223f" stroke-width="2">'+(i%2?'♪':'♫')+'</text>'),3400);
     const dance=n=>{for(let i=0;i<n;i++)later(i*400,()=>{move(jo,[{rotate:'0deg'},{rotate:(i%2?5:-5)+'deg'},{rotate:'0deg'}],390);move(sam,[{rotate:'0deg'},{rotate:(i%2?-7:7)+'deg'},{rotate:'0deg'}],390);if(real)box.classList.toggle('beat')})};
     dance(real?7:4);later(3000,()=>box.classList.remove('beat'));
     set(real?round('disco',['Music! With all that power, the lights dance too. Jo taps one foot. Now two!','Jo and Sam are dancing. They stop when they see you looking.']):round('windup',['You turn a little handle. The song starts well. Then it gets slower… and slower… and stops.','You wind the handle faster. The song sounds like a mouse. Then like a bear. Then it stops.']));
   },
   lights(){mine.light=LIGHTS[(LIGHTS.indexOf(light())+1)%LIGHTS.length].id;save();clunk();paint();set(light().say)},
   button(){
     const n=mine.presses=(mine.presses??0)+1;save();
     tone(140,90,.1,'square',.08);
     if(fitted('Weapons')&&n%2===0){
       tone(90,40,.4,'sawtooth',.1);tone(1400,500,.3,'triangle',.04,.05);jump(jo,20);jump(sam,14);
       raise('HAPPY NOW?');
       draw(many(90,i=>'<rect class="bit" style="--x:'+((i*83)%200-100)+'px;animation-delay:'+(i%7)*.03+'s" x="'+W*(.5+((i*37)%100-50)/130)+'" y="'+-H*.05+'" width="'+(8+i%5*2)+'" height="'+(12+i%4*3)+'" fill="'+['#ff5a4d','#ffd25e','#3fd06a','#7fd3ff','#ff8cc3','#b184ff'][i%6]+'"/>'),3600);
       return set('POP! POP! Your cannons are packed with confetti. Jo has to get a broom.');
     }
     const flags=['NOT IN THE DOCK!','I SAID NOT IN THE DOCK!','JO IS LOOKING AT YOU.','FINE. HAVE A BISCUIT.','NO MORE BISCUITS.','THIS FLAG IS TIRED.','WHAT DOES THE SIGN SAY?','OKAY. ONE MORE BISCUIT.'];
     const says=['A little flag pops up.','The same little flag pops up. It looks cross.','You look at Jo. She is.','A tiny drawer slides out. There really is a biscuit. It’s a good one.','The tiny drawer opens. Just crumbs.','The flag comes up slowly. It lies down again.','You read the sign. It still says DO NOT PRESS.','Ding! The tiny drawer opens. Chocolate this time!'];
     const i=(n-1)%flags.length;raise(flags[i]);if(i===2)jump(jo,3);
     set(says[i]+(aboard&&i===0?' “I KNEW it would do something!” says Tess.':''));
   },
   count(){
     clear();busy=true;
     const say5=['Five','Four','Three','Two'],show=n=>{count.textContent=n;move(count,[{transform:'scale(1.700)',opacity:.2},{transform:'scale(1)',opacity:1}],320);tone(440,440,.12,'square',.04)};
     if(!aboard){
       ['5','4','3','2','1'].forEach((n,i)=>later(i*900,()=>{show(n);set('Five… four… three… two… one…'.split(' ').slice(0,i+1).join(' '))}));
       return later(4600,()=>{count.textContent='';busy=false;tone(100,220,.6,'sine',.07);tone(220,90,.5,'sine',.07,.9);
         move(q('.out'),[{translate:'0 0'},{translate:'0 1.500%'},{translate:'0 1.500%'},{translate:'0 0'}],1700);
         set(round('alone',['Your seat goes up. One centimetre. Then it goes back down.','Nothing happens. Jo claps anyway.','Your seat goes up two centimetres! That’s a new record.']))});
     }
     say5.forEach((w,i)=>later(i*950,()=>{tessSays('front');jump(friend,3);show(String(5-i));set('“'+say5.slice(0,i+1).join('! ')+'!” says Tess.')}));
     later(4300,()=>{
       busy=false;tessSays('left');
       set('Tess stops at two. She looks at you. It’s very quiet.',[['Shout “LIFT OFF!”',liftOff,true],['Say “One.”',()=>set('“See?” says Tess. “Nothing.” She waits. “Go on. Somebody has to shout it.”',[['Shout “LIFT OFF!”',liftOff,true]])],
         ['Say nothing',()=>set('You wait. Tess waits. Outside, Sam stops walking. Everybody is waiting.',[['Shout “LIFT OFF!”',liftOff,true]])]]);
     });
   }
 };
 function liftOff(){
   clear();const first=!mine.lift;
   tone(70,320,2.200,'sawtooth',.08);tone(300,1500,2.200,'sine',.04);chime();
   box.classList.add('shake');if(!calm)box.classList.add('warp');jump(jo,30);jump(sam,22);jump(friend,18);tessSays('front');
   draw('<rect width="'+W+'" height="'+H+'" fill="#0b1540" class="dusk"/>'+many(70,i=>{const a=i*2.399,r=.1+(i%5)*.05;return '<path class="streak" pathLength="100" style="animation-delay:'+(i%9)*.09+'s" d="M'+(W/2+Math.cos(a)*W*r)+' '+(H/2+Math.sin(a)*H*r)+'L'+(W/2+Math.cos(a)*W*.75)+' '+(H/2+Math.sin(a)*H*.9)+'" stroke="'+['#fff','#ffe27a','#cfe6ff'][i%3]+'" stroke-width="'+(3+i%3*3)+'" stroke-linecap="round"/>'}),2700);
   count.textContent='LIFT OFF!';move(count,[{transform:'scale(.4)'},{transform:'scale(1.150)'},{transform:'scale(1)'}],500);
   set('“LIFT OFF!” you shout. “LIFT OFF!” shouts Tess. The whole Dock turns round.');
   later(2700,()=>{
     count.textContent='';box.classList.remove('shake','warp');mine.lift=(mine.lift??0)+1;
     if(!mine.photo){mine.photo=true;chime()}
     save();
     set(first?'Tess doesn’t say anything for a bit. “That was louder than Milo,” she says. “I’m telling him.” CLICK! She takes a photo of you both.':round('again',['“Best one yet!” says Tess. “My ears are ringing!”','“Sam fell over!” says Tess. “Did you see? Sam’s fine.”','“One day we’ll do it for real,” says Tess.']),
       [['Again!',()=>run.count(),true]]);
   });
 }
 box.addEventListener('click',ev=>{
   const b=ev.target.closest('[data-do]');if(!b)return;
   const id=last=b.dataset.do;
   if(busy&&id!=='count'&&id!=='horn')clear();
   fx.replaceChildren();
   if(id!=='button')flag.hidden=true;
   if(id!=='count')count.textContent='';
   run[id]();
 });
 q('.end').onclick=()=>box.close();
 box.addEventListener('close',()=>{clear();window.removeEventListener('resize',fit);box.remove();deck=null;
   if(mine.left==='moustache')mine.sawTache=true;
   save();refresh()},{once:true});
 window.addEventListener('resize',fit);
 box.showModal();box.focus({preventScroll:true});fit();paint();tessSays('front');
 set(lou?'Lou is snoring in the seat beside you. You could be very quiet. Or not.':mine.left==='moustache'?'Somebody has stuck a paper moustache on your window. It fits Jo perfectly.':
   aboard?'“I’m not touching anything,” says Tess. She’s touching two things.':!mine.sat?'You can see the whole Dock from up here. Jo hasn’t noticed you yet.':round('sits',['Jo is checking her list. She hasn’t seen you.','You wiggle into your seat. It remembers your shape.','What shall we press first?']));
 mine.sat=true;save();
}

// Inside your ship. Everything here is the child's to choose, and it all still works with no ship parts at all.
// Every part has a silly pretend version until the real one is earned.
//
// mine.light, paint, hang, seat, seat2, suit, hat, shelf, tiles, blanket, blanket2, toy, poster, rug   what the child chose
// mine.left                                         what Tess has left for the child to find
// mine.lou                                          Lou is asleep in the other seat
// mine.snack, cactus, tiny, fed, medal              what happens in the kitchen and under the bed

// ---- Choosing things ----
const LIGHTS=[
 {id:'warm',c:'#ffd27a',say:'Click! Warm and yellow, like toast.'},{id:'blue',c:'#5fb4ff',say:'Click! Everything turns blue. Even your gloves.'},
 {id:'green',c:'#5fe08f',say:'Click! It’s like sitting inside a lime.'},{id:'purple',c:'#b184ff',say:'Click! Purple! Your ship looks very mysterious.'},
 {id:'pink',c:'#ff8cc3',say:'Click! Pink! Jo looks over and raises one eyebrow.'},{id:'party',c:'#ff8cc3',say:'Click! PARTY LIGHTS!'},
 {id:'dark',c:'',say:'Click. Dark. Then hundreds of tiny stars start to glow. Somebody has stuck them all over the walls!'}
];
const light=()=>LIGHTS.find(l=>l.id===mine.light)||LIGHTS[0];
const cabinLight=()=>light().c;
// The orange trim in the room pictures is saved grey, so it can be any colour.
const PAINTS={orange:'#ec7238',red:'#d8453b',yellow:'#f4c22f',green:'#45b06e',blue:'#3f8fe0',purple:'#8f62d6',pink:'#f282b8',white:'#ffffff',black:'#4a5262',rainbow:'linear-gradient(90deg,#ff6b5e,#ffb03b,#ffe44d,#58c97a,#4aa8ef,#a07be6,#ff6b5e,#ffb03b,#ffe44d,#58c97a,#4aa8ef,#a07be6)'};
const paint=()=>PAINTS[mine.paint]?mine.paint:'orange',paintSolid=()=>paint()==='rainbow'?'#ff9d5c':PAINTS[paint()];
function paintTrim(id,node){
 const d=window.document.createElement('div'),mask='url("'+roomArt[{cabin:'Cabin',kitchen:'Kitchen',bed:'Bedroom'}[id]+'_trim']+'") 0 0/100% 100% no-repeat';
 d.className='fixture';d.dataset.prop='trim';
 d.style.cssText='pointer-events:none;position:absolute;left:0;top:0;width:2000px;height:1125px;z-index:1;mix-blend-mode:multiply;background:'+PAINTS[paint()];
 d.style.webkitMask=mask;d.style.mask=mask;
 node.append(d);
}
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
const WOW={cow:'Moo.',spots:'Very spotty. Very smart.',stripes:'It looks faster already.',stars:'Twinkle!',zigzag:'Zig! And also zag.',plain:'Nice and neat.'};
let seatN=0;
function cabinSeat(which){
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
// With tabs, the picture is the real room, and it moves in close to whatever the child is changing.
function pickPanel({name,wide,picture,rows,tabs,start,first,live,then}){
 const page=window.document,box=page.createElement('dialog');
 box.id='shipPick';box.className=(wide?'wide':'')+(tabs?' tabbed':'');box.setAttribute('aria-label',name);
 box.innerHTML='<div class="view"></div>'+(tabs?'<div class="tabs" role="tablist"></div>':'')+'<div class="rows"></div><p class="wow" aria-live="polite"></p><button type="button" class="end gold">Done</button>';
 page.body.append(box);
 const q=sel=>box.querySelector(sel),view=q('.view'),list=q('.rows'),wow=q('.wow'),end=q('.end');
 let tab=start;
 if(live)view.append(live.node);
 const aim=()=>{
   if(!live)return;
   const [x,y,w,h]=SHIP_PARTS[tab].box,W=view.clientWidth,H=view.clientHeight,k=Math.max(Math.min(W/w,H/h),W/2000,H/1125);
   const X=Math.max(W-2000*k,Math.min(0,W/2-(x+w/2)*k)),Y=Math.max(H-1125*k,Math.min(0,H/2-(y+h/2)*k));
   live.node.style.transform='translate('+X+'px,'+Y+'px) scale('+k+')';
 };
 const draw=()=>{
   const top=list.scrollTop;
   if(live){live.draw();aim()}else Promise.resolve(picture()).then(html=>{if(html!=null)view.innerHTML=html});
   if(tabs)q('.tabs').replaceChildren(...tabs.map(id=>{
     const b=page.createElement('button');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',id===tab);b.textContent=SHIP_PARTS[id].name;
     b.onclick=()=>show(id);return b;
   }));
   const last=!first||tab===tabs[tabs.length-1];
   end.textContent=first?last?'Finished!':'Next':'Done';
   end.onclick=()=>last?box.close():show(tabs[tabs.indexOf(tab)+1]);
   list.replaceChildren(...rows(tab).map(r=>{
     const part=page.createElement('section'),h=page.createElement('h3'),line=page.createElement('div');
     h.textContent=r.label;line.className='picks'+(r.small?' small':'');
     for(const o of r.options){
       const b=page.createElement('button');b.type='button';b.innerHTML=o.art||'';b.setAttribute('aria-label',o.name);b.title=o.name;
       if(o.words)b.insertAdjacentHTML('beforeend','<span>'+esc(o.name)+'</span>');
       if(o.colour)b.style.background=o.colour;
       b.setAttribute('aria-pressed',!!o.on);
       b.onclick=()=>{o.pick();save();tone(520+60*r.options.indexOf(o),700+60*r.options.indexOf(o),.09,'triangle',.05);wow.textContent=o.say||'';draw()};
       line.append(b);
     }
     part.append(h,line);
     return part;
   }));
   list.scrollTop=top;
 };
 const show=id=>{tab=id;wow.textContent='';list.scrollTop=0;draw()};
 window.addEventListener('resize',aim);
 box.addEventListener('close',()=>{window.removeEventListener('resize',aim);box.remove();save();refresh();then?.()},{once:true});
 box.showModal();draw();
}
const mini=(inside,w=100,h=100)=>'<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+inside+'</svg>';
const nothing='<path d="M28 28L72 72M72 28L28 72" stroke="#7c8a99" stroke-width="9" stroke-linecap="round"/>';
// Every part of the ship the child can change: its name, where to look, and what there is to choose.
const cloth=(key,colour,label='Colour')=>()=>{
 const get=()=>({colour,pattern:'plain',...mine[key]});
 return [{label,small:true,options:Object.entries(SEATS).map(([id,c])=>({name:id[0].toUpperCase()+id.slice(1),colour:c,on:get().colour===id,pick:()=>{mine[key]={...get(),colour:id}}}))},
   {label:'Pattern',options:Object.entries(PATTERNS).map(([id,name])=>({name,words:true,say:WOW[id],art:mini('<rect width="230" height="230" fill="'+SEATS[get().colour]+'"/>'+patternArt(id,get().colour==='black'),230,180),on:get().pattern===id,pick:()=>{mine[key]={...get(),pattern:id}}}))}];
};
const pictures=(key,label,set,size=[100,100])=>()=>[{label,options:Object.entries(set()).map(([id,h])=>({name:h.name,words:true,say:h.say,art:mini(h.art||nothing,...(h.art?size:[100,100])),on:(mine[key]||'none')===id,pick:()=>{mine[key]=id}}))}];
const SHIP_PARTS={
 seat:{name:'My seat',box:[590,360,380,420],rows:cloth('seat','orange')},
 seat2:{name:'Friend’s seat',box:[1050,360,380,420],rows:cloth('seat2','blue')},
 paint:{name:'Paint',box:[60,0,1500,900],rows:()=>[{label:'What colour are the edges?',small:true,options:Object.entries(PAINTS).map(([id,c])=>({name:id[0].toUpperCase()+id.slice(1),colour:c,on:paint()===id,say:{rainbow:'You couldn’t choose. So you chose everything!',black:'Very mysterious.',white:'Don’t touch it with jammy fingers.'}[id],pick:()=>{mine.paint=id}}))}]},
 light:{name:'Lights',box:[440,0,1130,760],rows:()=>[{label:'What colour is the light?',options:LIGHTS.map(l=>({name:{warm:'Warm',party:'Party',dark:'Dark'}[l.id]||l.id[0].toUpperCase()+l.id.slice(1),words:true,say:l.say,on:light()===l,pick:()=>{mine.light=l.id},
   art:mini(l.id==='dark'?'<rect width="100" height="100" rx="14" fill="#0b1540"/><g fill="#c8ffb4"><circle cx="24" cy="30" r="5"/><circle cx="62" cy="22" r="4"/><circle cx="76" cy="58" r="6"/><circle cx="38" cy="70" r="4"/></g>':'<path d="M34 62Q18 44 28 26Q38 10 50 10T72 26Q82 44 66 62V72H34Z" fill="'+l.c+'" stroke="#16223f" stroke-width="5"/><path d="M38 82H62M42 92H58" stroke="#16223f" stroke-width="6"/>'+(l.id==='party'?'<path d="M12 20L22 26M8 44H20M88 20L78 26M92 44H80" stroke="#3fa869" stroke-width="7" stroke-linecap="round"/>':''))}))}]},
 hang:{name:'Hang up',box:[640,20,480,330],rows:pictures('hang','What hangs from the hook?',hangs)},
 tiles:{name:'Tiles',box:[690,60,660,540],rows:pictures('tiles','Which tiles?',()=>Object.fromEntries(Object.entries(TILES).map(([id,x])=>[id,{...x,art:x.tile&&x.tile(0,0,0)+x.tile(1,44,0)+x.tile(1,0,44)+x.tile(2,44,44)}])),[88,88])},
 blanket:{name:'My blanket',box:[530,290,640,330],rows:cloth('blanket','red')},
 blanket2:{name:'Top bunk',box:[530,60,640,330],rows:cloth('blanket2','green')},
 toy:{name:'Cuddly toy',box:[640,300,500,280],rows:pictures('toy','Who sleeps on your bed?',()=>TOYS)},
 poster:{name:'Poster',box:[1230,40,430,360],rows:pictures('poster','What’s on the wall?',()=>Object.fromEntries(Object.entries(POSTERS).filter(([,x])=>!x.when||x.when())),[100,140])},
 rug:{name:'Rug',box:[560,560,880,400],rows:pictures('rug','What’s on the floor?',()=>RUGS,[200,60])}
};
const TABS={cabin:['seat','seat2','paint','light','hang'],kitchen:['tiles','paint','light'],bed:['blanket','blanket2','toy','poster','rug','light']};
// A second copy of the room, for the picture in the panel.
function roomPicture(id){
 const node=window.document.createElement('div');node.className='roomView';
 node.innerHTML='<img class="bg" alt="" src="'+roomArt[{cabin:'Cabin',kitchen:'Kitchen',bed:'Bedroom'}[id]]+'">';
 const glass=id==='cabin'?dockCopy():null;
 const place=(key,x,y,w,h,depth,inside)=>{
   const d=window.document.createElement('div');d.className='fixture';d.dataset.prop=key;
   d.style.cssText='position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;z-index:'+depth;
   d.innerHTML='<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style="overflow:visible">'+inside+'</svg>';node.append(d);
 };
 return {node,draw(){
   for(const e of [...node.children])if(e.className.includes('fixture'))e.remove();
   paintTrim(id,node);({cabin:drawCabin,kitchen:drawKitchen,bed:drawBed})[id](place,node,glass);
 }};
}
function fitOut(start,first=false){
 const id=mouth();if(!TABS[id])return;
 pickPanel({name:first?'Make it yours':'Choose how it looks',tabs:TABS[id].filter(t=>!first||t!=='seat2'),start,first,live:roomPicture(id),rows:t=>SHIP_PARTS[t].rows(),
   then:first?()=>tSay('You step back and look. Now it really is YOUR ship.'+(tessHere()?' “Ooooh,” says Tess. “Fancy.”':''),[['Sit in the pilot’s seat',()=>sitDown(),true],['Look around',()=>{}]]):null});
}
const makeItYours=()=>fitOut('seat',true);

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
 if(mine.medal)photos.push({id:'p_medal',name:'Tiny medal',svg:()=>'<rect width="100" height="100" fill="#fff8e6"/>'+medalArt});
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
function drawCabin(place,node,glass){
 if(!host||!host.engine.roomEls.ks_dock)return;
 const tag=tagger(node);
 // The real Dock, outside the glass.
 const X=618,Y=70,W=764,H=316;
 // Copy it again whenever something in the Dock has come or gone.
 const now=host.engine.roomEls.ks_dock.childElementCount+' '+(mine.left==='moustache');
 if(!glass&&cabinView?.now!==now)cabinView=Object.assign(dockCopy(),{now});
 const copy=glass||cabinView,k=Math.max(W/DOCK_VIEW.w,H/DOCK_VIEW.h);
 copy.style.transform='scale('+k+') translate('+-DOCK_VIEW.x+'px,'+-DOCK_VIEW.y+'px)';
 tag('glass',X,Y,W,H,2,copy,'overflow:hidden;clip-path:polygon(4% 0,96% 0,100% 100%,0 100%);background:#0b1828');
 place('frame',X-16,Y-16,W+32,H+34,3,board(796,350,'<path d="M46 16H750L780 332H16Z" fill="none" stroke="#1d2c44" stroke-width="30" stroke-linejoin="round"/><path d="M46 16H750L780 332H16Z" fill="none" stroke="#c4d0d9" stroke-width="21" stroke-linejoin="round"/><path d="M46 16H750L780 332H16Z" fill="none" stroke="'+paintSolid()+'" stroke-width="7" stroke-linejoin="round"/>'+
   '<path d="M120 30L210 30L120 318H36ZM250 30H282L196 318H166Z" fill="#fff" opacity=".13"/>'));
 // The locker, with a door the colour of the child's suit.
 const door=suitDots[mine.suit||'orange'],doorPaint=door.startsWith('#')?door:'#b7c4d2';
 place('wardrobe',462,186,124,326,440,board(124,326,'<ellipse cx="62" cy="318" rx="64" ry="9" fill="#0a2036" opacity=".35"/><path d="M4 10L16 0H108L120 10V318H4Z" fill="#8496a8" stroke="#1d2c44" stroke-width="5" stroke-linejoin="round"/><rect x="14" y="18" width="96" height="290" rx="6" fill="'+doorPaint+'" stroke="#1d2c44" stroke-width="4"/><path d="M32 38H92M32 50H92M32 62H92" stroke="#1d2c44" stroke-width="5" stroke-linecap="round" opacity=".75"/><path d="M20 24V302" stroke="#fff" stroke-width="5" opacity=".35"/><rect x="24" y="82" width="76" height="30" rx="4" fill="#fff8e6" stroke="#1d2c44" stroke-width="3"/><text x="62" y="104" text-anchor="middle" font-family="Andika,sans-serif" font-weight="800" font-size="20" fill="#1d2c44">MINE</text><rect x="88" y="168" width="11" height="42" rx="5" fill="#e4ebf1" stroke="#1d2c44" stroke-width="3"/>'));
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
 // The ship's name, on the front of the desk between the seats.
 const called=S.ship?S.ship.toUpperCase():'NAME ME!',size=Math.min(30,Math.floor(330/called.length));
 place('shipname',884,486,232,60,560,board(232,60,'<rect x="3" y="3" width="226" height="54" rx="9" fill="#f4d47a" stroke="#1d2c44" stroke-width="5"/><path d="M14 12H218" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><g fill="#8a5a34"><circle cx="14" cy="30" r="4"/><circle cx="218" cy="30" r="4"/></g><text x="116" y="'+(31+size*.36)+'" text-anchor="middle" font-family="Andika,sans-serif" font-weight="800" font-size="'+size+'" fill="#1d2c44">'+esc(called)+'</text>'));
 // Paint, for changing anything.
 const wet=paint()==='rainbow'?'url(#wet)':PAINTS[paint()];
 place('paintpot',1390,484,104,108,590,board(104,108,'<defs><linearGradient id="wet"><stop stop-color="#ff6b5e"/><stop offset=".35" stop-color="#ffe44d"/><stop offset=".65" stop-color="#58c97a"/><stop offset="1" stop-color="#a07be6"/></linearGradient></defs><ellipse cx="50" cy="100" rx="52" ry="8" fill="#0a2036" opacity=".35"/><path d="M14 40H82V92Q82 100 74 100H22Q14 100 14 92Z" fill="#cfd9e1" stroke="#1d2c44" stroke-width="4"/><ellipse cx="48" cy="40" rx="34" ry="11" fill="'+wet+'" stroke="#1d2c44" stroke-width="4"/><path d="M22 46V66Q22 74 29 74T36 66V50M52 51V60Q52 66 57 66T62 60V50" fill="'+wet+'" stroke="#1d2c44" stroke-width="3"/><path d="M52 38L84 4" stroke="#1d2c44" stroke-width="15" stroke-linecap="round"/><path d="M52 38L84 4" stroke="#d79a5f" stroke-width="8" stroke-linecap="round"/><path d="M44 46L58 32" stroke="'+(wet.startsWith('url')?'#ff6b5e':wet)+'" stroke-width="15"/>'));
 place('seat_mine',640,440,240,316,752,cabinSeat('mine'));
 place('seat_other',1120,440,240,316,752,cabinSeat('other'));
 if(mine.lou==='asleep')drawLou(place,tag);
 if(mine.left==='pot')place('surprise',672,410,176,96,753,stamp('A3_2',0,0,100,100,176/96));
 if(['milo','letter'].includes(mine.left))place('surprise',690,800,130,96,860,'<ellipse cx="50" cy="90" rx="48" ry="9" fill="#0a2036" opacity=".35"/><g transform="rotate(-7 50 50)"><rect x="8" y="12" width="84" height="74" fill="#fffdf4" stroke="#4a3a78" stroke-width="3"/>'+(mine.left==='milo'?'<svg x="8" y="12" width="84" height="74" viewBox="0 0 100 100" preserveAspectRatio="none">'+photoArt.milo()+'</svg>':'<path d="M20 32H80M20 48H72M20 64H60" stroke="#8f62d6" stroke-width="5" stroke-linecap="round"/>')+'</g>');
 shipLight(place,tag);
}
// The light falls on everything, the child too. It's the same in all three rooms.
function shipLight(place,tag){
 const L=light(),id=mouth();
 if(L.id==='dark'){
   tag('night',0,0,2000,1125,1100,'','background:rgba(5,9,38,.74)');
   place('glowstars',0,0,2000,1125,1101,board(2000,1125,many(150,i=>{const x=(i*617+90)%1960+20,y=(i*389+31)%(x>430&&x<1570?430:640)+8;return id==='cabin'&&x>600&&x<1400&&y>60?'':'<path transform="translate('+x+' '+y+') rotate('+i*37+') scale('+(.6+i%4*.32)+')" d="'+starPath+'" fill="#c8ffb4"/>'})));
 }else if(L.id!=='warm')tag('tint',0,0,2000,1125,1100,'','background:'+L.c+';mix-blend-mode:multiply;opacity:.62').classList.toggle('party',L.id==='party');
}
const tagger=node=>(prop,x,y,w,h,z,html,css='')=>{
 const d=window.document.createElement('div');d.className='fixture';d.dataset.prop=prop;
 d.style.cssText='pointer-events:none;position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;z-index:'+z+';'+css;
 if(typeof html==='string')d.innerHTML=html;else d.append(html);node.append(d);return d;
};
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
function cabinArrives(from){
 cabinView=null;
 if(SHIP.includes(from))return refresh();
 mine.visits=(mine.visits??0)+1;
 const back=mine.away;mine.away=false;
 if(back)shipWaited();
 const aboard=tess.at==='cabin'&&tess.met;
 if(aboard)tess.due=false;
 // One new thing at a time, and only after the child has been somewhere else.
 if(back&&!mine.left){
   if(mine.visits>2&&!mine.louDone&&!aboard&&knows.lou()&&mine.from!=='mess'&&s.boot!=='told'){mine.lou='asleep';mine.louDone=true}
   else if(tess.met&&!aboard){
     const next=!mine.gaveTache?'moustache':!mine.pot?'pot':mine.lift&&!mine.milo?'milo':'letter';
     mine.left=next;if(next==='moustache')mine.gaveTache=true;
   }
 }
 save();refresh();
 // Choosing how it looks is the first thing to do aboard. Nobody has to, and it can all be changed later.
 if(!mine.styled){
   mine.styled=true;save();
   return whenCalm(()=>tSay((mine.visits===1?(S.ship?'Welcome aboard '+S.ship+'! ':'')+'Two seats, a big window and rows and rows of switches. It smells new. ':'There’s a pot of paint by the shelves. ')+'It’s all yours, so what should it look like?',[['Choose my colours!',makeItYours,true],['Sit in the pilot’s seat',()=>sitDown()],['Look around',()=>{}]]));
 }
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
   'Tuck Lou in':()=>tryObject({id:'seat_other'},'','You find a blanket behind the seat. Lou smiles and snores a bit louder.')
 }];
 const again=text=>()=>tryObject({id:'seat_'+which},'',text);
 return [which==='mine'?'The pilot’s seat. It’s just your size.':'There’s room for a friend.',{
   ...(which==='mine'?{'Sit down':()=>sitDown()}:{'Sit in it':again('You try it. It’s nice. But the horn is by the other one.')}),
   'Spin it round':()=>{
     const el=host.engine.roomEls.ks_cabin.querySelector('[data-prop=seat_'+which+']');
     if(!noMotion())el?.animate([{transform:'scaleX(1)'},{transform:'scaleX(-1)'},{transform:'scaleX(1)'},{transform:'scaleX(-1)'},{transform:'scaleX(1)'},{transform:'scaleX(-1)'},{transform:'scaleX(1)'}],{duration:1500,easing:'ease-out'});
     tone(300,900,.5,'sine',.04);tone(900,260,.9,'sine',.04,.5);
     tryObject({id:'seat_'+which},'',round('spins',['Wheeee! The seat goes round three times.','Wheeee! You stop. The room doesn’t.','Wheeee! Something falls out of the seat. It’s a raisin.','Wheeee! Your tummy says that’s enough.']));
   },
   'Change how it looks':()=>fitOut(which==='mine'?'seat':'seat2')
 }];
}
function wakeLou(){
 tSay('“I’M AWAKE!” Lou sits up. “Oh! Is this YOUR ship? The door was open. It looked so comfy.”',[
   ['You can stay!',()=>sayCard('“Really? I’ll be your co-pilot! I’m very good at one bit. It’s the snoring.” Lou is asleep again already.')],
   ['That’s my friend’s seat.',()=>{mine.lou='';save();refresh();sayCard('“Good seat. Nine out of ten.” Lou yawns and wanders off to find breakfast.')}]]);
}
function surpriseOptions(){
 const kind=mine.left,done=()=>{mine.left='';save();refresh()};
 if(kind==='pot'){mine.pot=true;chime();done();return [(knows.bea()?'Bea’s':'Tess’s')+' cooking pot is on your seat! A note says, “BACK FROM JUPITER. IT FITS YOU TOO.” You hang it in your locker.',{'Look in my locker':lockerDoor}]}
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
 deck=box;box.id='flightDeck';box.style.setProperty('--paint',paintSolid());box.setAttribute('aria-label','Your pilot’s seat');box.tabIndex=-1;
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

// ---- Your kitchen ----
const line2='stroke="#1d2c44" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const tileBase=(c,x,y)=>'<rect x="'+(x+1.5)+'" y="'+(y+1.5)+'" width="41" height="41" rx="4" fill="'+c+'" stroke="#7f93a4" stroke-width="1.500"/><path d="M'+(x+7)+' '+(y+8)+'H'+(x+22)+'" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
const TILES={
 none:{name:'No tiles'},
 check:{name:'Checks',say:'Very tidy.',tile:(i,x,y)=>tileBase(i%2?'#f7f3e6':'#5fa8d8',x,y)},
 lemon:{name:'Lemons',say:'Your mouth goes a bit wobbly.',tile:(i,x,y)=>tileBase('#fff8dc',x,y)+(i%2?'':'<ellipse cx="'+(x+22)+'" cy="'+(y+24)+'" rx="13" ry="10" fill="#ffd83d" stroke="#8a6a10" stroke-width="2"/><path d="M'+(x+33)+' '+(y+18)+'q7 -7 3 -10" stroke="#3f8f4f" stroke-width="3" fill="none"/>')},
 fish:{name:'Fish',say:'One of them is swimming the wrong way.',tile:(i,x,y)=>tileBase('#a9dfe6',x,y)+(i%2?'':'<g transform="translate('+(x+22)+' '+(y+23)+') scale('+(i===22?-1:1)+' 1)"><path d="M-13 0Q0 -13 12 0Q0 13 -13 0Z" fill="#ee8436" stroke="#7a3a10" stroke-width="2"/><path d="M-11 0L-18 -7V7Z" fill="#ee8436" stroke="#7a3a10" stroke-width="2" stroke-linejoin="round"/><circle cx="6" cy="-3" r="2" fill="#1d2c44"/></g>')},
 rainbow:{name:'Rainbow',say:'Every colour. Even that one.',tile:(i,x,y)=>tileBase(['#ff8a7e','#ffc46b','#fff08a','#8fdc9f','#86c5f2','#c0a5f0'][Math.round((x+y)/44)%6],x,y)},
 faces:{name:'Faces',say:'One of them winks at you.',tile:(i,x,y)=>tileBase(['#ffe08a','#bfe6c8','#f7c1d6'][i%3],x,y)+(i===17?'<path d="M'+(x+10)+' '+(y+19)+'h8" '+line2+'/>':'<circle cx="'+(x+15)+'" cy="'+(y+18)+'" r="2.500" fill="#1d2c44"/>')+'<circle cx="'+(x+29)+'" cy="'+(y+18)+'" r="2.500" fill="#1d2c44"/><path d="M'+(x+13)+' '+(y+28)+'q9 '+(i%5===3?-5:8)+' 18 0" stroke="#1d2c44" stroke-width="2.500" fill="none" stroke-linecap="round"/>'}
};
const tileWall=()=>{const k=TILES[mine.tiles||'none'];return k.tile?board(572,176,many(52,i=>k.tile(i,(i%13)*44,Math.floor(i/13)*44))):''};

// Everything that can go in a sandwich: how tall it is, how it looks lying flat (240 wide, its top at 0), and what Tess thinks.
const FILLINGS={
 cheese:{name:'Cheese',h:15,art:'<path d="M18 2H222L232 14H200L192 34L180 14H96L88 26L78 14H8Z" fill="#ffc93d"/><circle cx="60" cy="8" r="3" fill="#e0a21c"/><circle cx="150" cy="9" r="3" fill="#e0a21c"/>',tess:'“Milo calls that yellow squeak.”'},
 tomato:{name:'Tomato',h:13,art:'<g fill="#e5483d"><rect x="16" y="1" width="68" height="13" rx="6"/><rect x="88" y="1" width="68" height="13" rx="6"/><rect x="160" y="1" width="66" height="13" rx="6"/></g>',tess:'“Good. That counts as a vegetable. Or a fruit. Or both.”'},
 lettuce:{name:'Lettuce',h:13,art:'<path d="M4 8Q14 -4 28 5T56 4T84 5T112 4T140 5T168 4T196 5T224 4Q242 4 236 12Q224 20 212 13T184 15T156 13T128 16T100 13T72 16T44 13T16 16Q2 16 4 8Z" fill="#6cc04a"/>',tess:'“It’s frilly. I like it. It can stay.”'},
 egg:{name:'Egg',h:19,art:'<path d="M10 12Q30 0 70 6T140 6T226 10Q238 18 214 19H26Q4 19 10 12Z" fill="#fffdf6"/><path d="M92 8Q120 -14 148 8Z" fill="#ffb52e"/>',tess:'“It’s looking at me.”'},
 jam:{name:'Jam',h:12,art:'<path d="M12 3H228Q236 10 224 11H206Q204 28 196 28T186 11H70Q68 22 60 22T50 11H16Q4 10 12 3Z" fill="#c4286a"/>',tess:'“Now we’re talking.”'},
 banana:{name:'Banana',h:17,art:'<g fill="#ffe680"><ellipse cx="42" cy="9" rx="28" ry="9"/><ellipse cx="102" cy="9" rx="28" ry="9"/><ellipse cx="162" cy="9" rx="28" ry="9"/><ellipse cx="212" cy="9" rx="20" ry="9"/></g><path d="M38 9h8M98 9h8M158 9h8M208 9h8" stroke="#8a6a10" stroke-width="3" stroke-linecap="round"/>',tess:'“Milo would put ketchup on that.”'},
 marsh:{name:'Marshmallows',h:24,art:'<g fill="#fff"><rect x="14" y="1" width="46" height="24" rx="9"/><rect x="66" y="1" width="46" height="24" rx="9" fill="#ffc9dd"/><rect x="118" y="1" width="46" height="24" rx="9"/><rect x="170" y="1" width="46" height="24" rx="9" fill="#ffc9dd"/></g>',tess:'“Pillows! You’ve put PILLOWS in it!”'},
 choc:{name:'Chocolate',h:15,art:'<path d="M12 2H228V16H12Z" fill="#6b3f26"/><path d="M50 2V16M90 2V16M130 2V16M170 2V16M206 2V16" stroke="#472716" stroke-width="3"/>',tess:'“Best bit. Put it near my side.”'},
 pickle:{name:'Gherkins',h:13,art:'<g fill="#5d8f2f"><rect x="18" y="1" width="42" height="12" rx="6"/><rect x="70" y="1" width="42" height="12" rx="6"/><rect x="122" y="1" width="42" height="12" rx="6"/><rect x="174" y="1" width="42" height="12" rx="6"/></g>',tess:'“Brave,” says Tess. “Very brave.”'},
 fish:{name:'A whole fish',h:26,art:'<path d="M34 14Q110 -16 206 14Q110 42 34 14Z" fill="#8fb9cf"/><path d="M40 14L4 -4V32Z" fill="#8fb9cf"/><circle cx="182" cy="9" r="6.500" fill="#fff" stroke-width="2"/><circle cx="184" cy="9" r="2.500" fill="#1d2c44" stroke="none"/><path d="M160 4Q152 14 160 24" fill="none"/>',tess:'“Is it asleep?” whispers Tess.'}
};
const loaf='<path d="M8 6Q120 -4 232 6L236 22Q120 30 4 22Z" fill="#e9bd7c"/><path d="M8 6Q120 -4 232 6L233 12Q120 4 7 12Z" fill="#fff1d2"/>',loafTop='<path d="M4 40Q-4 4 120 2T236 40Q120 48 4 40Z" fill="#dc9d52"/><path d="M36 20Q80 8 130 9" stroke="#fbe0ac" stroke-width="6" fill="none"/>';
const snackTall=k=>26+k.layers.reduce((n,id)=>n+(FILLINGS[id]?.h||0),0)+(k.lid?40:0);
// The bottom of the sandwich is at y=0. It grows upwards.
function snackArt(k){
 const slide=i=>Math.round(Math.sin(i*2.1+1)*(2+i));let y=-26;
 let out='<g '+line2+'>'+'<g transform="translate(0 -26)">'+loaf+'</g>';
 k.layers.forEach((id,i)=>{const f=FILLINGS[id];if(!f)return;y-=f.h;out+='<g transform="translate('+slide(i)+' '+y+')">'+f.art+'</g>'});
 if(k.lid)out+='<g transform="translate('+slide(k.layers.length)+' '+(y-40)+')"><path d="M120 6V-26" stroke="#c98a4e" stroke-width="5"/><path d="M122 -28L156 -18L122 -8Z" fill="'+paintSolid()+'"/>'+loafTop+'</g>';
 return out+'</g>';
}
const YUM={cheese:'cheesy',tomato:'red',lettuce:'frilly',egg:'wobbly',jam:'sticky',banana:'bendy',marsh:'squashy',choc:'chocolatey',pickle:'sour',fish:'fishy'};
function snackName(k){
 const ids=[...new Set([...k.layers].reverse())],odd=['fish','marsh','pickle'].find(id=>ids.includes(id)),main=odd||ids[0],other=ids.find(id=>id!==main);
 const cap=w=>w[0].toUpperCase()+w.slice(1),last=['Wobbler','Tower','Surprise','Monster','Splat','Skyscraper'][k.layers.length%6];
 return (other?cap(YUM[other])+' ':'')+FILLINGS[main].name.replace('A whole f','F')+' '+last;
}
function makeSnack(){
 const page=window.document,box=page.createElement('dialog'),tessIn=tessHere();
 box.id='snackBar';box.setAttribute('aria-label','Make a snack');
 box.innerHTML='<svg class="plate" viewBox="-170 -330 580 372" aria-hidden="true"></svg>'+(tessIn?'<img class="friend" alt="Tess" src="'+(tessArt.left||tessArt.front||'')+'">':'')+'<p aria-live="polite"></p><div class="picks"></div><div class="row"></div><button type="button" class="end">Done</button>';
 page.body.append(box);
 const q=sel=>box.querySelector(sel),pic=q('.plate'),words=q('p'),picks=q('.picks'),row=q('.row');
 let k=mine.snack||{layers:[]},busy=0;
 const set=text=>words.textContent=text;
 const keep=()=>{mine.snack=k.layers.length?k:null;save()};
 const btn=(label,fn,gold)=>{const b=page.createElement('button');b.type='button';b.textContent=label;if(gold)b.className='gold';b.onclick=fn;return b};
 const draw=(fell=false)=>{
   pic.innerHTML='<path d="M-60 0H300L330 34H-90Z" fill="#d79a5f" '+line2+'/><path d="M-90 34H330V42H-90Z" fill="#8a5a34"/>'+
     (fell?'<g '+line2+'>'+k.layers.map((id,i)=>'<g transform="translate('+(-110+(i*83)%360)+' '+(-8-(i%3)*9)+') rotate('+(i*47%80-40)+') scale(.6)">'+FILLINGS[id].art+'</g>').join('')+'<g transform="translate(-10 -24) rotate(-4)">'+loaf+'</g></g>':
       '<g class="tower" style="--lean:'+(k.lid?0:Math.max(0,k.layers.length-4)*1.1)+'deg">'+snackArt(k)+(k.bite?biteArt(k):'')+'</g>');
   picks.hidden=!!k.lid;box.classList.toggle('lidded',!!k.lid);
   picks.replaceChildren(...Object.entries(FILLINGS).map(([id,f])=>{
     const b=page.createElement('button');b.type='button';b.innerHTML='<svg viewBox="-10 -14 260 62" aria-hidden="true"><g '+line2+'>'+f.art+'</g></svg><span>'+f.name+'</span>';b.onclick=()=>add(id);return b;
   }));
   row.replaceChildren(...(k.lid?[...(tessIn?[btn('Share it with Tess',()=>eat(true),true)]:[]),btn('Eat it!',()=>eat(false),!tessIn),btn('Make a new one',()=>{k={layers:[]};keep();draw();set('Bread. Now what?')})]:
     k.layers.length?[btn('Take one off',()=>{if(busy)return;k.layers.pop();keep();tone(500,300,.1,'triangle',.05);draw();set(k.layers.length?'Off it comes.':'Just bread. Boring bread.')}),btn('Put the lid on',lid,true)]:[]));
 };
 const drop=()=>{if(!noMotion())q('.tower')?.animate([{transform:'translateY(-14px) scaleY(1.040)'},{transform:'none'},{transform:'scaleY(.96)'},{transform:'none'}],{duration:300})};
 function add(id){
   if(busy||k.lid)return;
   k.layers.push(id);tone(180+k.layers.length*22,110,.12,'triangle',.09);
   if(k.layers.length>9){
     busy=1;clang();draw(true);set('It leans. It leans a bit more. SPLAT!'+(tessIn?' “That was the best one yet!” says Tess.':' There’s a '+(id==='fish'?'fish':'bit')+' on your boot.'));
     row.replaceChildren(btn('Start again',()=>{busy=0;k={layers:[]};draw();set('Bread. Now what?')},true));picks.hidden=true;mine.snack=null;save();return;
   }
   keep();draw();drop();
   const n=k.layers.filter(x=>x===id).length;
   set(tessIn&&n===1?FILLINGS[id].tess:k.layers.length===7?'It’s starting to wobble…':k.layers.length===9?'Nobody move.':n>2?'MORE '+FILLINGS[id].name.replace('A whole ','').toLowerCase()+'?':
     {fish:'It fits. Nearly.',marsh:'Boing.',jam:'Drip.',egg:'Plop.',pickle:'Crunch.',lettuce:'Rustle.',cheese:'Flop.',tomato:'Squidge.',banana:'Slip, slide.',choc:'Clunk.'}[id]);
 }
 function lid(){
   if(busy)return;k.lid=true;k.name=snackName(k);keep();draw();drop();chime();
   set('Ta-da! You’ve made a '+k.name+'!'+(tessIn?' “It’s beautiful,” says Tess.':''));
 }
 function eat(both){
   const has=id=>k.layers.includes(id),sweet=['jam','banana','marsh','choc'].some(has),name=k.name||snackName(k);
   for(let i=0;i<4;i++)tone(240-i*20,90,.09,'square',.07,i*.24);
   if(!noMotion())q('.tower')?.animate([{transform:'none',opacity:1},{transform:'scale(.7)',opacity:1},{transform:'scale(.35)',opacity:1},{transform:'scale(0)',opacity:0}],{duration:1000,easing:'steps(3)'});
   k={layers:[]};keep();busy=1;picks.hidden=true;row.replaceChildren();
   set('CRUNCH! MUNCH! SQUELCH!');
   setTimeout(()=>{
     busy=0;if(!box.isConnected)return;draw();
     set(both?(has('fish')&&sweet?'“It tastes like a birthday at the beach,” says Tess. She has a very big bit.':has('choc')?'You get one half. Tess gets the half with more chocolate. Funny, that.':'“Nine out of ten,” says Tess, with her mouth full. “It needs a duck.”'):
       has('fish')&&sweet?'Fish and '+FILLINGS[['jam','banana','marsh','choc'].find(has)].name.toLowerCase()+'! Your tongue isn’t speaking to you.':has('pickle')&&sweet?'Your face goes a funny shape. You have another bite anyway.':sweet?'Mmmm! That was more like pudding.':'Mmmm! The '+name+' is gone. Burp. Pardon you.');
   },1050);
 }
 q('.end').onclick=()=>box.close();
 box.addEventListener('close',()=>{box.remove();save();refresh()},{once:true});
 box.showModal();draw();
 set(!k.lid&&k.layers.length?'It’s just how you left it. What goes on next?':k.lid?k.bite?'Your '+k.name+'. Somebody has had a very, very small bite.':'Your '+k.name+'. It’s still here!':tessIn?'“Put something silly in it,” says Tess. “No, sillier.”':'Bread. Now what?');
}
// A very, very small bite, near the bottom.
const biteArt=k=>'<g fill="#f6e7c8"><circle cx="8" cy="-18" r="7"/><circle cx="16" cy="-13" r="6"/><circle cx="5" cy="-9" r="6"/></g>';

// The cactus on the shelf. It grows a little each time it gets water and then some time on its own.
const cactus=()=>mine.cactus??={n:0};
function cactusArt(){
 const c=cactus(),h=26+c.n*9,top=74-h,big=c.n>1;
 return '<g '+line2+'><path d="M30 74H70L65 98H35Z" fill="#c8643a"/><rect x="26" y="68" width="48" height="10" rx="3" fill="#dd7a4c"/><path d="M38 68V'+(top+12)+'Q38 '+top+' 50 '+top+'T62 '+(top+12)+'V68Z" fill="#4fae62"/>'+
   (big?'<path d="M62 '+(top+34)+'H72V'+(top+18)+'" fill="none" stroke="#1d2c44" stroke-width="13"/><path d="M62 '+(top+34)+'H72V'+(top+18)+'" fill="none" stroke="#4fae62" stroke-width="7"/>':'')+
   (c.n>3?'<g transform="translate(50 '+(top-4)+')" stroke-width="2.500"><circle cx="-8" cy="0" r="6" fill="#ff8cc3"/><circle cx="8" cy="0" r="6" fill="#ff8cc3"/><circle cx="0" cy="-8" r="6" fill="#ff8cc3"/><circle cx="0" cy="0" r="5" fill="#ffe27a"/></g>':'')+'</g>'+
   '<circle cx="45" cy="'+(top+15)+'" r="5" fill="#fff"/><circle cx="56" cy="'+(top+15)+'" r="5" fill="#fff"/><circle cx="46" cy="'+(top+16)+'" r="2.500" fill="#1d2c44"/><circle cx="55" cy="'+(top+16)+'" r="2.500" fill="#1d2c44"/><path d="M46 '+(top+24)+'q5 4 9 0" stroke="#1d2c44" stroke-width="2" fill="none" stroke-linecap="round"/>'+
   (c.hat?'<path d="M36 '+(top+6)+'L50 '+(top-26)+'L64 '+(top+6)+'Z" fill="#ff7bb0" stroke="#1d2c44" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="'+(top-27)+'" r="5" fill="#fff" stroke="#1d2c44" stroke-width="2.500"/>':'');
}
function cactusOptions(){
 const c=cactus(),again=text=>()=>{save();refresh();tryObject({id:'cactus'},'',text)};
 return [c.n>3?'The cactus has a flower! It looks very pleased with itself.':c.n?'The cactus is bigger than it was. It’s still smiling.':'A tiny cactus with a smile. It’s been waiting for somebody.',{
   'Say hello':()=>again(round('cactus',['It doesn’t say anything. It’s a very good listener.','You tell it about your day. It nods. Or you do.','You say hello. You’re almost sure it leans over.']))(),
   'Give it some water':()=>{const dry=!c.wet;c.wet=true;again(dry?'Glug, glug. You could come back later and see if it’s grown.':'It’s still wet. Its smile looks a bit soggy.')()},
   [c.hat?'Take its hat off':'Give it a hat']:()=>{c.hat=!c.hat;again(c.hat?'It’s a party cactus now.':'It looks a bit cold without it.')()}
 }];
}
function fridgeOptions(){
 const again=text=>()=>{save();refresh();tryObject({id:'icebox'},'',text)};
 return mine.fridge?['The fridge is open. Your nose is getting cold.',{
   'Look inside':()=>again(round('fridge',['Milk, tomatoes and one sock. The sock is very cold.','Behind the milk, there’s a snowman. He’s as tall as your thumb.','You find half a birthday cake. It says, “HAPPY BIRTH”.','A tiny pair of skis is leaning on the milk.']))(),
   'Shut it':()=>{mine.fridge=false;clunk();again('Clunk. You’ll never know if the light goes off.')()}
 }]:['A tall green fridge. It’s humming your favourite song.',{
   'Open it':()=>{mine.fridge=true;tone(300,500,.2,'triangle',.05);again('Fwup! Cold air rolls over your boots.')()},
   'Hum along':()=>{[392,440,494,523,494,440].forEach((f,i)=>tone(f,f,.2,'sine',.05,i*.2));again('You hum. The fridge hums. You’re quite good together.')()}
 }];
}
function portholeOptions(){
 const again=text=>()=>{save();refresh();tryObject({id:'porthole'},'',text)};
 return ['Earth! Everybody you know is on there. They all look very small.',{
   Wave:()=>again(round('waves',['You wave. Nobody waves back. They’re probably having lunch.','You wave with both arms. A tiny light blinks. It might be for you.','You wave. A satellite goes past. It says, “BEEP.”']))(),
   [mine.smile?'Rub the window':'Breathe on the glass']:()=>{mine.smile=!mine.smile;again(mine.smile?'Haaaah. You draw a face in the mist. Now Earth is smiling.':'Squeak, squeak. All clean.')()}
 }];
}
function jarOptions(){
 const again=text=>()=>tryObject({id:'jars'},'',text);
 return ['Six jars. None of them has a name on it.',{
   'Open one':()=>again(round('jars',['Jam. Good.','Sprinkles. Somebody has eaten all the green ones.','It says BISCUITS inside the lid. It’s full of buttons.','You open the purple one. It sneezes. You close it again.','It’s empty. It smells of Tuesday.']))(),
   'Tap them with a spoon':()=>{const songs=[[392,440,494,523,587,659],[659,587,523,494,440,392],[392,392,587,587,659,659,587],[523,494,440,494,523,523,523]];const n=(tess.jarTune??0)%songs.length;tess.jarTune=n+1;save();songs[n].forEach((f,i)=>tone(f*2,f*2,.34,'sine',.07,i*.23));again(['Ding, dang, dong, ding, dang, DONG!','Ding, dang, dong… the other way round!','That’s nearly a real song.','You take a bow. The cactus loved it.'][n])()}
 }];
}
function cupboardOptions(){
 return ['Four cupboards. One of them isn’t quite shut.',{
   'Open one':()=>tryObject({id:'cupboards'},'',round('cups',['Forty-one spoons. No forks.','Plates. Behind them is a very small door mat. It’s the size of a stamp.','A bag of flour with two footprints in it. They’re as small as raisins.','A trumpet. In a kitchen. You put it back.','Nothing. Then something runs behind the pans.']))
 }];
}
function drawKitchen(place,node){
 const tag=tagger(node);
 const wall=tileWall();if(wall)place('tiles',736,216,572,176,2,wall);
 if(mine.smile)place('smile',508,124,164,164,3,'<circle cx="50" cy="50" r="48" fill="#fff" opacity=".45"/><g fill="none" stroke="#2b5b86" stroke-width="7" stroke-linecap="round" opacity=".85"><path d="M34 34V44M64 34V44M24 58Q50 88 76 58"/></g>');
 place('cactus',964,54,136,134,4,cactusArt());
 if(mine.fridge)place('fridgeopen',1372,122,166,414,541,'<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt['Fridge-open']+'"/>');
 place('breadboard',900,398,240,44,453,board(240,44,'<path d="M20 4H220L238 34H2Z" fill="#f0c890" '+line2+'/><path d="M2 34H238V42H2Z" fill="#c98a52" '+line2+'/>'));
 const k=mine.snack;
 if(k){const h=snackTall(k)+34;place('snackout',930,424-h*.75,180,h*.75,454,'<svg width="100" height="100" viewBox="0 '+-h+' 240 '+h+'" preserveAspectRatio="none" style="overflow:visible">'+snackArt(k)+(k.bite?biteArt(k):'')+'</svg>')}
 else place('snackout',938,378,164,46,454,'<svg width="100" height="100" viewBox="0 -46 240 66" preserveAspectRatio="none" style="overflow:visible"><g '+line2+'><g transform="translate(0 -26)">'+loaf+'</g><g transform="translate(6 -46)">'+loaf+'</g></g></svg>');
 shipLight(place,tag);
}
function kitchenArrives(){
 if(mine.bitten&&mine.snack){mine.bitten=false;save();return whenCalm(()=>quiet('Somebody has had a bite of your '+(mine.snack?.name||'sandwich')+'. It’s a very, very small bite.'))}
 if(!mine.kitchen){mine.kitchen=true;save();return whenCalm(()=>quiet('A kitchen! There’s bread on the board. It’s asking to be a sandwich.'))}
 whenCalm(()=>quiet(tessHere()?'Tess is already looking in the jars.':round('kitchens',['It smells of toast in here.','The cactus is looking at the window.','Something small scuttles under the cupboard.'])));
}

// ---- Your bedroom ----
const TOYS={
 none:{name:'Nobody'},
 bear:{name:'Bear',say:'He’s had a long day.',art:'<g '+line2+' fill="#b9794a"><circle cx="28" cy="20" r="11"/><circle cx="72" cy="20" r="11"/><ellipse cx="50" cy="74" rx="30" ry="24"/><circle cx="50" cy="36" r="27"/><ellipse cx="50" cy="45" rx="13" ry="10" fill="#f0d2ab"/></g><circle cx="40" cy="31" r="3.500" fill="#1d2c44"/><circle cx="60" cy="31" r="3.500" fill="#1d2c44"/><path d="M46 42h8l-4 5Z" fill="#1d2c44"/>'},
 duck:{name:'Big duck',say:'It takes up most of the bed.',art:'<path d="M8 62Q6 96 48 97T94 64Q96 50 84 53Q76 62 66 56Q75 40 66 27Q55 13 40 20Q25 29 31 46Q10 44 8 62Z" fill="#ffd83d" '+line2+'/><path d="M34 37L12 41L32 48Z" fill="#ff8a34" '+line2+'/><circle cx="47" cy="33" r="4.500" fill="#1d2c44"/>'},
 octopus:{name:'Octopus',say:'Eight hugs at once.',art:'<g '+line2+' fill="#a07be6"><path d="M20 66Q4 74 8 92Q18 98 24 82ZM80 66Q96 74 92 92Q82 98 76 82Z"/><path d="M34 70Q24 88 32 97Q44 96 44 78ZM66 70Q76 88 68 97Q56 96 56 78Z"/><path d="M18 52Q14 12 50 12T82 52Q82 82 50 82T18 52Z"/></g><circle cx="38" cy="44" r="8" fill="#fff"/><circle cx="62" cy="44" r="8" fill="#fff"/><circle cx="39" cy="46" r="4" fill="#1d2c44"/><circle cx="61" cy="46" r="4" fill="#1d2c44"/><path d="M42 62q8 7 16 0" stroke="#1d2c44" stroke-width="4" fill="none" stroke-linecap="round"/>'},
 potato:{name:'A potato',say:'It’s just a potato. It looks very cosy.',art:'<path d="M20 58Q12 24 44 18T84 44Q92 84 58 92T20 58Z" fill="#c99a5c" '+line2+'/><g fill="#8a6334"><circle cx="36" cy="34" r="3"/><circle cx="70" cy="70" r="3"/><circle cx="40" cy="76" r="3"/></g><path d="M38 52q6 5 12 0M58 52q6 5 12 0M46 66q8 5 14 0" stroke="#1d2c44" stroke-width="3.500" fill="none" stroke-linecap="round"/>'}
};
const letters=(x,y,size,text,fill='#1d2c44')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Andika,sans-serif" font-weight="800" font-size="'+size+'" fill="'+fill+'">'+text+'</text>';
const POSTERS={
 none:{name:'Nothing'},
 duck:{name:'Space duck',say:'To the pond! And beyond the pond!',art:'<rect width="100" height="140" fill="#1b2b5e"/><g fill="#fff"><circle cx="14" cy="20" r="2"/><circle cx="84" cy="14" r="2.500"/><circle cx="90" cy="60" r="2"/><circle cx="10" cy="76" r="2"/></g><g transform="translate(12 30) scale(.78)">'+HANGS.duck.art.replace(/^<path d="M50 0V26"[^>]*>/,'')+'<circle cx="46" cy="42" r="32" fill="#cfeaff" fill-opacity=".3" stroke="#fff" stroke-width="4"/></g>'+letters(50,126,16,'TO THE POND!','#ffe27a')},
 knock:{name:'Knock first',say:'Good rule.',art:'<rect width="100" height="140" fill="#ffd35e"/><rect x="7" y="7" width="86" height="126" fill="none" stroke="#1d2c44" stroke-width="5"/>'+letters(50,46,18,'KNOCK')+letters(50,68,18,'FIRST.')+letters(50,98,14,'THEN')+letters(50,117,14,'RUN.')},
 planet:{name:'Planet',say:'Nobody has been there yet.',art:'<rect width="100" height="140" fill="#2c1b4d"/><circle cx="50" cy="66" r="31" fill="#f29a4b" stroke="#ffd9a8" stroke-width="3"/><path d="M24 56q26 12 52 0M22 72q28 12 56 0" stroke="#d97a2c" stroke-width="5" fill="none"/><ellipse cx="50" cy="66" rx="46" ry="11" fill="none" stroke="#b7f0e2" stroke-width="5" transform="rotate(-14 50 66)"/><circle cx="18" cy="20" r="3" fill="#fff"/><circle cx="82" cy="112" r="6" fill="#7fd6c3"/><circle cx="26" cy="118" r="2.500" fill="#fff"/>'},
 potato:{name:'Potato song',say:'Po-ta-to, po-ta-to…',art:'<rect width="100" height="140" fill="#b5307c"/><circle cx="50" cy="62" r="38" fill="#ff8cc3"/><g transform="translate(18 30) scale(.64)">'+TOYS.potato.art+'</g>'+letters(50,22,15,'LIVE!','#fff')+letters(50,118,13,'THE POTATO','#ffe27a')+letters(50,133,13,'SONG','#ffe27a')},
 tess:{name:'Tess and me',when:()=>mine.photo,art:'<rect width="100" height="140" fill="#fff8e6"/>'},
 milo:{name:'Milo’s drawing',when:()=>mine.milo,art:'<rect width="100" height="140" fill="#fffdf4"/>'}
};
for(const id of ['tess','milo'])Object.defineProperty(POSTERS[id],'art',{get:()=>'<rect width="100" height="140" fill="#fff8e6"/><g transform="translate(4 24) scale(.92)">'+photoArt[id]()+'</g>',enumerable:true});
const RUGS={
 none:{name:'No rug'},
 round:{name:'Stripy',say:'Swirly.',art:['#e5483d','#fff1d2','#3f8fe0','#fff1d2','#ffd35e'].map((c,i)=>'<ellipse cx="100" cy="30" rx="'+(98-i*20)+'" ry="'+(28-i*5.600)+'" fill="'+c+'"/>').join('')},
 star:{name:'Big star',art:'<path d="M100 0L122 20H196L136 33L158 59L100 43L42 59L64 33L4 20H78Z" fill="#ffd35e" stroke="#b98316" stroke-width="2.500" stroke-linejoin="round"/>'},
 planet:{name:'Moon',say:'Walk slowly. Boing.',art:'<ellipse cx="100" cy="30" rx="98" ry="28" fill="#cfd6e2" stroke="#8b96aa" stroke-width="2.500"/><g fill="#a9b3c6"><ellipse cx="58" cy="22" rx="17" ry="5"/><ellipse cx="132" cy="38" rx="23" ry="7"/><ellipse cx="140" cy="16" rx="11" ry="3.500"/><ellipse cx="84" cy="44" rx="11" ry="3.500"/></g>'},
 splat:{name:'Splat',say:'Did somebody drop a jelly?',art:'<path d="M20 26Q-4 20 14 12Q36 14 44 8Q50 -4 76 4Q104 -4 120 5Q150 -4 154 10Q196 6 184 20Q210 34 176 38Q182 54 146 48Q132 62 104 53Q74 64 64 50Q24 58 34 42Q-2 40 20 26Z" fill="#58c97a" stroke="#2c8a49" stroke-width="2.500"/><ellipse cx="80" cy="20" rx="24" ry="4" fill="#a9ecbb"/>'}
};
const medalArt='<path d="M34 6L50 42L66 6" fill="none" stroke="#d9423f" stroke-width="10"/><g stroke="#1d2c44" stroke-width="4"><circle cx="50" cy="62" r="27" fill="#5fb4ff"/><circle cx="50" cy="62" r="18" fill="#8fcbff"/></g><g fill="#1d2c44"><circle cx="44" cy="56" r="3.500"/><circle cx="56" cy="56" r="3.500"/><circle cx="44" cy="68" r="3.500"/><circle cx="56" cy="68" r="3.500"/></g>';
function blanketArt(key,colour){
 const {colour:c,pattern}={colour,pattern:'plain',...mine[key]},id='quilt'+(++seatN);
 return board(480,104,'<defs><clipPath id="'+id+'"><path d="M112 26Q140 6 200 16T330 12T468 22Q480 60 470 100H104Q98 60 112 26Z"/></clipPath></defs>'+
   '<path d="M2 58H478V100H2Z" fill="#f3eee0" '+line2+'/><path d="M8 62Q0 24 26 20H100Q122 24 116 62Q60 74 8 62Z" fill="#fff" '+line2+'/><path d="M22 34q24 -8 52 -2" stroke="#c9d3dc" stroke-width="4" fill="none" stroke-linecap="round"/>'+
   '<g clip-path="url(#'+id+')"><rect width="480" height="104" fill="'+SEATS[c]+'"/><g transform="translate(96 0)">'+patternArt(pattern,c==='black')+'</g><g transform="translate(296 -8)">'+patternArt(pattern,c==='black')+'</g><path d="M110 88Q300 66 474 90V104H104Z" fill="#000" opacity=".16"/></g><path d="M112 26Q140 6 200 16T330 12T468 22Q480 60 470 100H104Q98 60 112 26Z" fill="none" '+line2+'/>');
}
const LAMPS=[{id:'off',say:'Click. The lamp goes to sleep.'},{id:'on',say:'Click! A cosy yellow light.'},{id:'stars',say:'Click! Stars float round your walls.'},{id:'ducks',say:'Click! Now they’re ducks. Quack.'},{id:'dinos',say:'Click! A dinosaur walks across your ceiling. It’s a friendly one.'}];
function bedLamp(){
 const i=LAMPS.findIndex(l=>l.id===(mine.lamp||'off')),next=LAMPS[(i+1)%LAMPS.length];
 mine.lamp=next.id;save();clunk();refresh();quiet(next.say);
}
const lampShapes={stars:'<path d="'+starPath+'"/>',ducks:'<path d="M-10 2Q-10 9 0 9T10 2Q8 -1 4 1Q7 -5 2 -8Q-4 -9 -4 -3L-9 -2L-4 0Q-9 -1 -10 2Z"/>',dinos:'<path d="M-12 8V2Q-14 -2 -9 -3Q0 -6 4 -3Q5 -10 11 -9Q14 -7 12 -5H8Q9 3 4 4V8H1V5H-6V8Z"/>'};
function drawBed(place,node){
 const tag=tagger(node),lamp=mine.lamp||'off';
 const rug=RUGS[mine.rug]?.art;if(rug)place('rug',660,700,680,190,2,'<svg width="100" height="100" viewBox="0 0 200 60" preserveAspectRatio="none">'+rug+'</svg>');
 place('blanket2',564,166,482,104,4,blanketArt('blanket2','green'));
 place('blanket',564,404,482,104,4,blanketArt('blanket','red'));
 // The rail and the ladder are in the picture, so the front edge of each bed goes back on top.
 const toy=TOYS[mine.toy]?.art;if(toy)place('toy',806,338,96,92,5,toy);
 const poster=POSTERS[mine.poster],art=poster&&(!poster.when||poster.when())&&poster.art;
 if(art)place('bedposter',1376,96,150,210,3,'<svg width="100" height="100" viewBox="0 0 100 140" preserveAspectRatio="none"><g transform="rotate(1.500 50 70)">'+art+'<rect width="100" height="140" fill="none" stroke="#1d2c44" stroke-width="3"/></g></svg><path d="M-4 3L10 -3M90 -2L104 4" stroke="#fff8c8" stroke-width="7" opacity=".85"/>');
 else place('pins',1386,110,130,180,3,'<g fill="#c9bca3"><circle cx="4" cy="4" r="3"/><circle cx="96" cy="4" r="3"/></g>');
 // Under the bed, right at the back.
 place('tinydoor',780,548,40,50,3,board(40,50,'<rect x="3" y="3" width="34" height="46" rx="8" fill="#c8643a" stroke="#0a1424" stroke-width="3"/><circle cx="20" cy="18" r="7" fill="#ffe27a" stroke="#0a1424" stroke-width="2.500"/><path d="M20 11V25M13 18H27" stroke="#0a1424" stroke-width="2"/><circle cx="30" cy="32" r="2.500" fill="#ffe27a"/><path d="M8 49H32" stroke="#8fdc9f" stroke-width="4"/>'));
 place('tinyglow',736,528,128,80,2,'<defs><radialGradient id="tinyglow"><stop stop-color="#ffdc8a" stop-opacity=".55"/><stop offset="1" stop-color="#ffdc8a" stop-opacity="0"/></radialGradient></defs><ellipse cx="50" cy="56" rx="50" ry="46" fill="url(#tinyglow)"/>');
 if(mine.bitten||mine.snack?.bite)place('crumbs',826,582,120,18,4,board(120,18,many(6,i=>'<circle cx="'+(8+i*19)+'" cy="'+(8+i*31%9)+'" r="'+(2.500+i%2)+'" fill="#e9bd7c"/>')));
 if(mine.thanks)place('medalout',838,556,40,44,5,medalArt);
 // The lamp
 place('lampbody',1212,318,90,108,430,board(90,108,'<ellipse cx="45" cy="104" rx="30" ry="6" fill="#0b1828" opacity=".3"/><path d="M40 58H50V96H40Z" fill="#8496a8" '+line2+'/><path d="M24 96H66V104H24Z" fill="#8496a8" '+line2+'/><path d="M22 8H68L84 62H6Z" fill="'+(lamp==='off'?'#cfc3a6':'#ffe9a8')+'" '+line2+'/>'));
 shipLight(place,tag);
 if(lamp!=='off'){
   tag('lampglow',1007,120,500,500,1102,'','background:radial-gradient(circle,#ffe9a8cc 0,#ffdc8a66 26%,transparent 68%);mix-blend-mode:screen');
   const shape=lampShapes[lamp];
   if(shape)place('lampshapes',0,0,2000,1125,1103,board(2000,1125,'<g fill="'+(light().id==='dark'?'#ffe9a8':'#e0982f')+'" opacity="'+(light().id==='dark'?.8:.45)+'">'+many(22,i=>{const x=(i*331+120)%1900+50,y=(i*173)%440+70;return x>540&&x<1160||x>1170&&x<1540&&y<430?'':'<g class="drift" style="animation-delay:-'+i%5+'s"><g transform="translate('+x+' '+y+') rotate('+(lamp==='stars'?i*37:(i%5-2)*6)+') scale('+(2.200+i%3*.7)+')">'+shape+'</g></g>'})+'</g>'));
 }
}
function bunkMine(){
 const again=text=>()=>tryObject({id:'bunk_mine'},'',text);
 return ['Your own bed! It’s just the right size.',{
   'Bounce on it':()=>{
     [0,.26,.5].forEach((w,i)=>tone(170+i*40,430+i*90,.2,'sine',.08,w));
     if(!noMotion())for(const k of ['blanket','toy'])host.engine.roomEls.ks_bed.querySelector('[data-prop='+k+']')?.animate([{transform:'none'},{transform:'scaleY(.8) translateY(12px)'},{transform:'translateY(-26px)'},{transform:'scaleY(.84) translateY(10px)'},{transform:'translateY(-14px)'},{transform:'none'}],{duration:900});
     again(round('bounces',['Boing! Boing! BOING! You nearly touch the top bunk.','Boing! Bonk. That was the top bunk.','Boing! Something falls out of the blanket. It’s your other sock.','Boing! From under the bed, a tiny voice says, “Do you MIND?”']))();
   },
   'Have a nap':nap,
   'Change my blanket':()=>fitOut('blanket')
 }];
}
function nap(){
 const veil=window.document.createElement('div');veil.id='nap';veil.innerHTML='<svg viewBox="0 -70 110 110">'+zzz+'</svg>';window.document.body.append(veil);
 tone(300,120,1.600,'sine',.04);
 const wake=()=>{veil.remove();tSay(round('dreams',['You dream you’re a potato. Everybody claps.','You dream your ship can talk. It says, “Wipe your feet.”','You dream about counting. Five, four, three, two… You wake up just in time.','You dream you’re very, very small. You live under a bed. It’s lovely.','You dream you’re flying. Your arms are a bit tired when you wake up.']),[['Go back to sleep',nap],['Get up',()=>{}]])};
 setTimeout(wake,noMotion()?900:2400);
}
function bunkTop(){
 const again=text=>()=>tryObject({id:'bunk_top'},'',text);
 return [tessHere()?'“Can that one be mine?” asks Tess. She’s already got one boot on the ladder.':'There’s a spare bed at the top of the ladder. A friend could stay.',{
   'Climb up':()=>again(round('climbs',['You can touch the ceiling from up here. It’s warm. It hums.','You find a chewed pencil and a map of the ceiling.','You look down. Your ship looks bigger from here.','It’s a good place for a secret. You leave one here.']))(),
   'Change this blanket':()=>fitOut('blanket2')
 }];
}
// Somebody very small has a home here. The child never sees who.
function underBed(){
 const first=!mine.tiny,again=text=>()=>{save();refresh();tryObject({id:'under'},'',text)};
 mine.tiny=true;save();
 return [mine.thanks?'There’s something shiny outside the tiny door.':first?'Right at the back, there’s a door. It’s as tall as your thumb. The light’s on.':'The tiny door is shut. The light’s on.',{
   ...(mine.thanks?{'Pick it up':()=>{mine.thanks=false;mine.medal=true;chime();again('It’s a medal, made from a button. The tiny writing says, “BEST GIANT.” You can keep it on your shelf.')()}}:{}),
   Knock:()=>{tone(900,700,.05,'square',.03);tone(900,700,.05,'square',.03,.14);again(round('tinyKnock',['“We’re FULL!” shouts a tiny voice.','Tiny footsteps. A tiny key turns. Then it turns back.','“Not today, thank you!”','Somebody turns up some very small music.','“Is that the giant again?” says a tiny voice.']))()},
   'Look in the window':()=>again(round('tinyLook',['A tiny sofa. A tiny lamp. A picture of a raisin in a gold frame.','Swish! Somebody shuts the tiny curtains.','So that’s where your sock went. It’s a carpet now.']))(),
   'Leave a crumb':()=>{const n=mine.fed=(mine.fed??0)+1;tone(1300,1500,.12,'sine',.03,.4);again(n===1?'The tiny door opens. The crumb goes in. The door shuts. “…Cheers,” says somebody.':round('tinyFed',['Scrape, scrape. The crumb goes in sideways.','“Ooh, a big one!” says somebody.','“Put it with the others!” says somebody.']))()}
 }];
}
function bedArrives(){
 if(mine.thanks&&!mine.sawThanks){mine.sawThanks=true;save();return whenCalm(()=>quiet('Something is shining under your bed.'))}
 if(!mine.bedroom){mine.bedroom=true;save();return whenCalm(()=>quiet('Your own bedroom! Two beds, one lamp, and a light on under the bottom bunk. That’s odd.'))}
 whenCalm(()=>quiet(tessHere()?'Tess has already bounced on something. You can tell.':round('bedrooms',['Your bed looks very comfy.','You hear tiny footsteps. Then nothing.','It’s nice and quiet in here.'])));
}
function pillowFight(){
 let n=0;
 const go=(key,list)=>()=>{
   n++;tone(260,120,.12,'triangle',.1);feathers();
   const line=round(key,list);
   if(n>3){n=0;mine.feathers=true;save();return tSay(line+' “TRUCE!” shouts Tess. She has a feather up her nose.',[['Never! Again!',start,true],['Truce',()=>tessHome('“Same time tomorrow?” says Tess. She shakes her helmet. More feathers fall out.')]])}
   next(line)();
 };
 const next=line=>()=>tSay(line,[['WHACK!',go('whack',['FLUMP! Right in the helmet! “Mmmf!” says Tess.','FLUMP! Tess spins round twice.','You miss. You hit the bed. The bed doesn’t mind.','FLUMP! “That tickles!” says Tess.']),true],['Duck!',go('ducks',['A pillow goes over your head. It hits the lamp.','You duck. So does Tess. Nobody throws anything.','You duck too late. FLUMP!'])],['Hide under the blanket',go('hides',['“Where did you go?” says Tess. “Oh. That lump’s giggling.”','It’s dark. It’s quiet. FLUMP!','You hide. A tiny voice says, “This one’s taken.”'])],['Stop',()=>tessHome('“I was winning,” says Tess. “I think.”')]]);
 const start=next('Tess picks up a pillow. She’s smiling. That’s not a good sign.');
 start();
}
function feathers(){
 if(noMotion())return;
 const room=host.engine.roomEls['ks_'+mouth()],box=window.document.createElement('div');box.className='feathers';
 box.innerHTML=many(14,i=>'<i style="left:'+(520+i*71%960)+'px;top:'+(300+i*97%260)+'px;--x:'+((i*53)%160-80)+'px;--d:'+(i%4)*.12+'s"></i>');
 room.append(box);setTimeout(()=>box.remove(),2600);
}

// ---- What happens aboard while the child is somewhere else ----
function shipWaited(){
 if(mine.snack&&!mine.snack.bite){mine.snack.bite=true;mine.bitten=true}
 const c=mine.cactus;if(c?.wet){c.wet=false;if(c.n<5)c.n++}
 if(mine.fed&&!mine.medal&&!mine.thanks){mine.thanks=true;mine.sawThanks=false}
 save();
}

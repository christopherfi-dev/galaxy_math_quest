/* ===== INSIDE THE SHIP WHILE FLYING =====
   Marc said yes on 1 January: tap your ship in space, tap Go inside, walk round the same three rooms, sit in the pilot's seat to fly on. He passed on Codex's conditions with it:
   Tess's key and the locked cockpit at KIS stay as they are, the seat stays worth sitting in, and everything a child changes or puts up stays exactly as they left it.
   trip.py puts this into KIS's page. All of it sleeps until the save has S.kisAboard { at, lit, room, x, y, face }: where the ship is, whether the lights are on there, and where the child stood at KIS before lift-off.
   ktAboard in trip.js writes that, and flyOn takes it out again. */
function inSpace(){return !!S.kisAboard}
function flyWords(){return 'Your ship'+(S.ship?', the '+S.ship:'')+'. Sit in the pilot’s seat to fly again.'}

// The big window shows the galaxy where KIS shows the Dock: the same hole, the same size. WINDOW_AT is how far across the main planet is, so the pilot's seat faces it.
// When the child has brought the power back on Tally Station, or light to Voltara's city, the window shows that too (lit: ktLit in trip.js).
const WINDOW_AT={station:.6,metrica:.31,numerix:.57,databa:.57,geometrica:.58};
function spaceView(){
 const view=window.document.createElement('div'),{x,y,w,h}=DOCK_VIEW;
 view.className='roomCopy';
 view.style.cssText='position:absolute;left:0;top:0;width:2000px;height:1125px;transform-origin:0 0;pointer-events:none';
 view.innerHTML='<img alt="" src="'+SPACE_WINDOW[S.kisAboard.at+(S.kisAboard.lit?'_lit':'')]+'" style="position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px">';
 return view;
}

// The rest of the outside. The way out is shut. In another galaxy the kitchen's round window shows stars, also when a child sees it from the bedroom.
const starry=(n,w,h,r=1)=>many(n,i=>'<circle cx="'+(i*61+17)%w+'" cy="'+(i*i*23+i*37+11)%h+'" r="'+(r*(1+i%3*.7)).toFixed(1)+'" fill="'+['#fff','#ffe9b8','#cfe3ff'][i%3]+'"/>');
const SHUT_DOOR='<svg viewBox="140 280 200 545" width="200" height="545"><g stroke="#1d2c44" stroke-linejoin="round"><path d="M151 426L166 375L292 291L330 592L152 819Z" fill="#9fb0bd" stroke-width="3"/>'+
 '<path d="M172 429L276 344L300 585L176 735Z" fill="#c5d1da" stroke-width="3"/><path d="M176 735L172 429L182 434L185 712Z" fill="#fff" opacity=".45" stroke="none"/><path d="M174.500 606L290 483.500" stroke-width="2.500" opacity=".6"/></g>'+
 '<g transform="matrix(36 -34 0 47 228 462)"><circle r="1.240" fill="#e6edf2"/><circle r="1" fill="#0b1540"/><g fill="#fff"><circle cx="-.5" cy="-.3" r=".07"/><circle cx=".1" cy="-.6" r=".05"/><circle cx=".45" cy="-.1" r=".08"/><circle cx="-.15" cy=".15" r=".05"/><circle cx="-.45" cy=".5" r=".06"/><circle cx=".3" cy=".55" r=".06"/></g></g>'+
 '<g transform="matrix(36 -34 0 47 228 462)" fill="none" stroke="#1d2c44" stroke-width="3"><circle r="1.240" vector-effect="non-scaling-stroke"/><circle r="1" vector-effect="non-scaling-stroke"/></g>'+
 '<g transform="matrix(25 -23 0 33 236 612)" fill="none"><g stroke="#1d2c44" stroke-width="11"><circle r="1" vector-effect="non-scaling-stroke"/><path d="M-1 0H1M0 -1V1" vector-effect="non-scaling-stroke"/></g><g stroke="#e5584a" stroke-width="6"><circle r="1" vector-effect="non-scaling-stroke"/><path d="M-1 0H1M0 -1V1" vector-effect="non-scaling-stroke"/></g></g></svg>';
function drawOutside(room,tag){
 if(room==='cabin')tag('wayout',140,280,200,545,2,SHUT_DOOR);
 if(S.kisAboard.at==='station')return;
 if(room==='kitchen')tag('stars',508,124,164,164,2,'<svg viewBox="0 0 164 164" width="164" height="164"><defs><clipPath id="roundGlass"><circle cx="82" cy="82" r="81"/></clipPath><radialGradient id="roundSky" cx=".4" cy=".35"><stop stop-color="#27408a"/><stop offset="1" stop-color="#080f2e"/></radialGradient></defs><g clip-path="url(#roundGlass)"><circle cx="82" cy="82" r="81" fill="url(#roundSky)"/>'+starry(38,164,164)+'</g><path d="M26 66Q40 30 76 20" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".3"/></svg>');
 if(room==='bed')tag('stars',160,392,46,98,2,'<svg viewBox="160 392 46 98" width="46" height="98"><g transform="rotate(5.500 183 440.500)"><ellipse cx="183" cy="440.500" rx="16" ry="41" fill="#101c4c"/><g fill="#fff"><circle cx="179" cy="418" r="1.400"/><circle cx="189" cy="430" r="1"/><circle cx="176" cy="442" r="1"/><circle cx="187" cy="452" r="1.500"/><circle cx="181" cy="466" r="1.100"/></g></g></svg>');
}
function starOptions(){
 const again=text=>()=>{save();refresh();tryObject({id:'porthole'},'',text)};
 return ['Stars! Earth is too far away to see.',{
   Wave:again('You wave with both arms. A tiny light blinks. It might be for you.'),
   [mine.smile?'Rub the window':'Breathe on the glass']:()=>{mine.smile=!mine.smile;again(mine.smile?'Haaaah. You draw a face in the mist. Now the stars are smiling.':'Squeak, squeak. All clean.')()}
 }];
}

// Coming in. In the cockpit at KIS, Tess leaves her surprises and the visits are counted. None of that moves on while the ship is in space. The words are the ones from cabinArrives.
function aboardArrives(room){
 const from=tess.last;tess.last=room;save();
 if(room==='kitchen')return kitchenArrives();
 if(room==='bed')return bedArrives();
 cabinView=null;
 if(SHIP.includes(from))return refresh();
 shipWaited();refresh();
 if(mine.styled)return whenCalm(()=>quiet(round('home',['Your ship hums quietly. It’s good to be back.','One of the switches is still wobbling.','Something under the floor goes “gloop”.'])));
 mine.styled=true;save();
 whenCalm(()=>tSay((S.ship?'Welcome aboard '+S.ship+'! ':'')+'Two seats, a big window and rows and rows of switches. It smells new. It’s all yours, so what should it look like?',
   [['Choose my colours!',makeItYours,true],['Sit in the pilot’s seat',()=>sitDown()],['Look around',()=>{}]]));
}

// What a child carries from the planets is in the Bag here too: the same things as in ktBag (trip.js). They can look at it. KIS's Bag has nothing else to do with it yet.
// KIS keeps only its own things on the Bag's list. INVW.all is the list as it was before that.
function planetRows(){
 const kis=S.tally,has={travels:()=>S.inv?.length,tally:()=>S.tally?.pocket?.length,tamber:()=>S.tam?.bag?.length,xylophora:()=>S.xy?.bag};
 try{
   S.tally=S.kisAway||null;
   return INVW.all.filter(w=>has[w.w]?.()).flatMap(w=>w.list()).map(({id,name,look})=>({id,name,look,w:'trip',group:'other'}));
 }catch{return []}finally{S.tally=kis}
}

// What the pilot sees first. KIS has the same two lines, about the Dock and about the seat.
function seatWords(){
 const a=mine.space??={},n=a.sits??0,at=S.kisAboard.at;a.sits=n+1;save();
 return n?['You wiggle into your seat. It remembers your shape.','What shall we press first?'][(n-1)%2]:'You can see '+(at==='station'?'KIS Station':GAL[at].name)+' from up here.';
}

// The bar. Call Control and the station's map stay at KIS (aboard.css), and the line above the buttons is about the ship.
// The page opened dark: the lights go on when the first picture is there.
function dressBar(){
 const page=window.document,root=page.documentElement;
 root.classList.toggle('inSpace',inSpace());
 requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('boarding')));
 if(!inSpace())return;
 page.querySelector('#trailBtn strong').textContent=S.ship||'Your ship';
 page.getElementById('nextLead').textContent=missionText();
}
function aboardWords(text){
 const fly=/^(?:fly|fly on|fly again|launch|lift off|take off|space)$/.test(text);
 if(!fly&&!/^(?:map|call control|battle|practice battle|training screen)$/.test(text))return false;
 fly&&mouth()==='cabin'?sitDown():tSay(flyWords());
 return true;
}

// Flying on. The same as depart(), without the film: the ship is already out here. The child is put back where they stood at KIS, so the way home still ends in Launch Bay.
function flyOn(){
 if(!kisTab.current())return;
 const {at,room,x,y,face}=S.kisAboard;
 const away={...S,kisHome:{...S.tally,room,x,y,face},tally:S.kisAway||null,ended:true,launched:true,mode:'space',at,t:Date.now()};
 delete away.kisAway;delete away.kisAboard;
 tess.last='space';save();
 const raw=JSON.stringify(away);
 try{if(!kisTab.store(KEY,raw))return}
 catch{deck?.close();return tSay('Your game couldn’t save. Ask a grown-up for help, then try again.')}
 try{sessionStorage.setItem(KEY,raw)}catch{}
 S.kisHome=S.tally;
 window.document.documentElement.classList.add('boarding');deck?.classList.add('go');
 setTimeout(()=>location.replace('flight.html'+(REALON.on?'?real':'')),noMotion()?60:480);
}
/* ==== the pilot's seat: this part goes inside sitDown, where its buttons are made ==== */
 if(inSpace()){
   // Every button keeps its own sound and picture (a ship in space always has all five parts). At KIS, Jo and Sam answer through the window. Out here the same lines stop
   // before they come in. mine.space counts the turns out here, so KIS goes on where it was.
   const turn=(key,list)=>{const a=mine.space??={},i=a[key]??0;a[key]=i+1;save();return list[i%list.length]};
   const alone=(id,key,list)=>{const was=run[id];run[id]=()=>{const n=tess[key];was();tess[key]=n;set(turn(id,list))}};
   alone('engine','rumble',['RRRRUMMMBLE! That’s YOUR engine. The whole ship wants to go.','RRRRUMMMBLE! Your teeth buzz. So does the floor.']);
   alone('shield','hum',['Mmmmmmm. Your shield glows all round the ship.']);
   alone('map','route',['Your Navigator beeps. “Turn left at the moon. Turn left again. Now you’re back at the moon.”','“At the next star, keep going,” says your Navigator. “It’s hot.”']);
   alone('radio','disco',['Music! With all that power, the lights dance too.']);
   const pop=run.button,lift=run.count;
   run.horn=()=>{
     const id=mine.horn||'honk',h=HORNS[id],back=turn('horn',[0,1,0,0,0]);
     horn(id);set(h.word,hornRow());
     if(back)later(2300,()=>{if(last!=='horn')return;horn(id,.62,.45);later(700,()=>set('…'+h.word.toLowerCase().replace(/!/g,'')+'… Something far, far away honked back. That wasn’t you.',hornRow()))});
   };
   run.button=()=>{
     if(turn('confetti',[1,0])){const n=mine.presses;mine.presses=1;pop();mine.presses=n;save();return set('POP! POP! Your cannons are packed with confetti.')}
     tone(140,90,.1,'square',.08);
     const [flag,words]=turn('flag',[['FINE. HAVE A BISCUIT.','A tiny drawer slides out. There really is a biscuit. It’s a good one.'],['NO MORE BISCUITS.','The tiny drawer opens. Just crumbs.'],['THIS FLAG IS TIRED.','The flag comes up slowly. It lies down again.'],['WHAT DOES THE SIGN SAY?','You read the sign. It still says DO NOT PRESS.'],['OKAY. ONE MORE BISCUIT.','Ding! The tiny drawer opens. Chocolate this time!']]);
     raise(flag);set(words);
   };
   run.count=()=>{const n=tess.alone;lift();later(4605,()=>{tess.alone=n;set(turn('count',['Your seat goes up. One centimetre. Then it goes back down.','Your seat goes up two centimetres! That’s a new record.']))})};
   q('.fly').onclick=flyOn;
 }

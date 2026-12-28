// Using things from the bag. Marc, 27 December: touch the thing, choose Give, Use or Join with, then touch the person or the thing.
//
// Nothing is ever put down, so nothing can be left behind. A choice waits until the child touches the right kind of thing: a person
// for Give, a person or a thing for Use. It goes through doors with the child, because the right person may be in another room.

// Used on these, a thing does something. Give does the same as Use, so a child who mixes them up still gets there.
const PAIRS={copy:['bea','jo'],mustard:['kit','parcel'],keepsake:['jo','kit'],card:['drawer','launch_club'],chart:['console'],key:['launch_club'],
 magnet:['grate','well','dockvent','bolt'],string:['well'],oil:['junk'],fuse:['fusebox'],wrench:['plate','dockvent','robot'],pippass:['tools']};
// These have their own words for a thing that doesn't fit, and so does every find.
const OWN=['loose','dockvent','wing','trainer'];
const FRIENDS={jo:'Jo',bea:'Bea',kit:'Leo'};
// Leo’s sandwich and Pip’s cupboard are ways to give a thing to Leo and Pip.
const GETS={...FRIENDS,parcel:'Leo',tools:'Pip'};
const pairs=(k,id)=>!!PAIRS[k]?.includes(id);
const the=k=>s.tied&&k==='magnet'?'the magnet and string':/^[A-Z]\w*’s /.test(title(k))?title(k):'the '+title(k).toLowerCase();
const workerName=()=>({dock:'Sam',mess:'Lou',shield:'Rae'})[mouth()]||cast[mouth()]?.name;
const someoneHere=()=>room().spots.some(p=>FRIENDS[p.id])||host.engine.matesAt().some(m=>m.id==='worker');
// Marc, 27 December: one tap, then it is finished. “You don't keep tapping.” The yellow bar says the thing is still in the bag.
const CANT='That didn’t work here.';
// Words about the chosen thing always come on a card, even if the child has read them before.
const sayCard=text=>{tSay(text);if(!READ.open)readShow(text);return true};
const noThanks=()=>{clearPick();return sayCard('“No thanks. You keep it.”')};
const askWho=()=>sayCard(someoneHere()?'Tap the person you want to give it to.':'There’s no one here. Find someone to give it to.');
function aimBar(words,cancel){
 const aim=window.document.getElementById('aim');
 aim.hidden=false;aim.textContent=words;
 if(cancel)aim.insertAdjacentHTML('beforeend',' <b class="aimx">Cancel\u00a0×</b>');
}
const aimWords=(k,verb)=>(verb==='give'?'Give ':'Use ')+the(k)+' · '+(verb!=='give'?'Tap a person or thing':someoneHere()?'Tap a person':'Find a person');
// Old words are about something else. Clear them, so the next answer is easy to see.
const freshWords=()=>{lines.length=0;drawLog()};
function begin(k,verb){freshWords();aimTool(k,verb)}

// Afterwards the yellow bar says who has the thing, always in the same place.
let telling=0;
const covered=()=>READ.open||modal.open||widget||GMQCards.isOpen()||!!window.document.querySelector('dialog[open]');
function tellWhere(k,who){
 const mine=++telling;let calm=0;
 const watch=setInterval(()=>{
   if(mine!==telling||selected)return clearInterval(watch);
   if(through&&host.engine.walking){calm=0;return}
   calm=covered()||host.engine.busy?0:calm+1;
   if(calm<3)return;
   clearInterval(watch);through=null;
   const kept=held(k),name=k==='pippass'&&!kept?'the key card':the(k);
   if(!kept&&!who)return;
   aimBar(kept?name[0].toUpperCase()+name.slice(1)+(name.endsWith('and string')?' are':' is')+' still in your bag.':who+' has '+name+' now.');
   // Six seconds in view. A battle card can open on top, and a child may take a while to read it.
   let seen=0;
   const fade=setInterval(()=>{
     if(mine!==telling||selected)return clearInterval(fade);
     if(!covered()&&++seen>66){clearInterval(fade);clearPick()}
   },90);
 },90);
}

// Actions, then Give or Use: the bag opens, and one touch on a thing chooses it.
function pickFor(verb){
 clearPick();
 if(!heldRows().length)return tSay('Your bag is empty. Tap a thing to examine it.');
 invOpen(null,{note:'Tap the thing you want to '+verb+'.',take:id=>begin(id.slice(4),verb)});
}
// Walking through a door keeps the choice. A hatch asks first. Going through takes Use along, and staying finishes it.
let through=null;
function holding(){
 const k=selected,how=doing;
 return through||(k&&(()=>aimTool(k,how)));
}
// A tap on the room or on a button while words about a waiting choice are showing closes them and counts as that tap.
function tapPast(ev){
 if(!selected||!READ.open||READ.i<READ.q.length-1||ev.target.closest('#cardbox')||window.document.querySelector('#cardrow [data-tb]'))return;
 const {clientX,clientY}=ev;
 readOk(true);
 setTimeout(()=>{
   const under=!READ.open&&window.document.elementFromPoint(clientX,clientY);
   if(under&&under.closest('#tallyview,#side button'))under.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX,clientY}));
 },60);
}

function tapPoint(ev){
 const r=window.document.querySelector('#tallyview .rm-stage').getBoundingClientRect();
 return [(ev.clientX-r.left)*2000/r.width,(ev.clientY-r.top)*2000/r.width];
}
const spotAt=(x,y)=>room().spots.find(p=>(!p.when||p.when(host.world.state))&&(!p.hit||p.hit(x,y))&&
  x>=p.box[0]&&x<=p.box[2]&&y>=p.box[1]&&y<=p.box[3]);
// Someone standing in front of a screen or a crate is the one the child tapped, as everywhere else in the station.
const personAt=(x,y)=>host.engine.matesAt().some(m=>Math.abs(x-m.x)<m.h*.42&&y>m.y-m.h&&y<m.y+12);
// Give is for people. A tap on anything else, or on your own cadet, says so at once, without a walk. Doors, the floor and people
// answer as usual.
function carryTap(ev,self){
 if(!selected||doing!=='give')return false;
 const [x,y]=tapPoint(ev),p=!personAt(x,y)&&spotAt(x,y);
 if(p?passing(p)||FRIENDS[p.id]||pairs(selected,p.id):!self)return false;
 askWho();
 return true;
}
// Until it opens, a way out is only a thing in the room, so Use gets its one answer there. The first floor crate is like every other
// crate until it moves. The other ways out say what they always say while giving.
const opened={launch_club:'unlocked',dock_tunnel:'moved',nav_power:'loaded',store_grille:'passage',survey_grille:'passage'};
const shut=p=>!!opened[p.id]&&!s[opened[p.id]];
const passing=p=>p.exit&&!(shut(p)&&(doing!=='give'||p.id==='dock_tunnel'));
// A chosen thing has reached a spot. True when this has answered. Null means the room answers.
// Open doors never get here: the child just walks through.
function carried(p){
 const k=selected;
 if(!k||pairs(k,p.id))return null;
 if(FRIENDS[p.id])return noThanks();
 if(passing(p)){clearPick();return null}
 if(doing==='give')return askWho();
 if(findProps[p.id]||OWN.includes(p.id))return null;
 clearPick();
 return sayCard(k==='wrench'?wrenchReply(p.id):CANT);
}
function interactWith(p){
 const k=selected,how=doing,keep=k&&!pairs(k,p.id)&&passing(p)&&holding(),done=connection.meet(p);
 if(keep&&how==='give')keep();
 else if(k&&!selected){through=keep||null;tellWhere(k,GETS[p.id])}
 return done;
}
function robotTap(){
 const k=selected,done=k&&doing==='give'&&!pairs(k,'robot')?noThanks():workshopAction('robot');
 if(k&&!selected)tellWhere(k,'The robot');
 return done;
}

// Typed: give the crew photo to Bea, use the wrench on the robot.
function carryWords(text){
 // A doubled letter doesn't matter: wooly hat, buton.
 const plain=w=>w.replace(/(.)\1+/g,'$1');
 const named=(k,w)=>{const t=plain(title(k).toLowerCase());w=plain(w);return t===w||plain(k)===w||t.split(' ').at(-1)===w||t.replace(/^\S+’s /,'')===w};
 const some=(list,w)=>{const exact=list.filter(k=>plain(title(k).toLowerCase())===plain(w));return exact.length?exact:list.filter(k=>named(k,w))};
 text=text.replace(/'/g,'’');
 const bagged=heldRows().map(row=>row.id.slice(4));
 let m,verb,what,where;
 if((m=text.match(/^give (\w+) (?:the |my |a )?(.+)$/))&&some(bagged,m[2]).length&&personNamed(m[1]))[verb,what,where]=['give',m[2],m[1]];
 if(!verb&&(m=text.match(/^(put|place|leave|give|use) (?:the |my )?(.+?) (?:onto|into|on|in|to|with) (?:the )?(.+)$/)))[,verb,what,where]=m;
 if(!verb&&(m=text.match(/^(put down|put|place|leave|drop|give|use) (?:the |my )?(.+?)(?: down| here)?$/)))[,verb,what]=m;
 if(!verb)return false;
 const list=some(bagged,what),away=!['give','use'].includes(verb);
 if(!list.length){
   if(verb==='use'||!some(Object.keys(world.items),what).length)return false;
   tSay('Check your bag. You don’t have that item.');
   return true;
 }
 const act=k=>{
   const person=where&&personNamed(where);
   const spots=where?room().spots.filter(p=>(!p.when||p.when(host.world.state))&&[p.name.toLowerCase(),...(p.words||[])].includes(where)):[];
   // Putting a thing where it belongs is using it. Everything else stays in the bag.
   if(away&&!(spots.length===1&&pairs(k,spots[0].id)))return tSay('Keep that in your bag.');
   begin(k,away?'use':verb);
   if(person)return person();
   if(spots.length===1)return verb==='give'&&!passing(spots[0])&&!FRIENDS[spots[0].id]&&!pairs(k,spots[0].id)?askWho():host.select(spots[0]);
   if(where)verb==='give'?askWho():tSay('Which thing? Tap it in the room.');
 };
 if(verb==='give'&&list.includes('pippass')&&mouth()==='engine')act('pippass');
 else if(list.length===1)act(list[0]);
 else tSay('Which one?',[...list.map(k=>[title(k),()=>act(k)]),['Cancel',clearPick]]);
 return true;
}
function personNamed(w){
 w=w.replace(/^(?:cadet|coach) /,'');
 const fixed=room().spots.find(p=>FRIENDS[p.id]?.toLowerCase()===w);
 if(fixed)return ()=>host.select(fixed);
 return workerName()?.toLowerCase()===w?()=>greet():null;
}

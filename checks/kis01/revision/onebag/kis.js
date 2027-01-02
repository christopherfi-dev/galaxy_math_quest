// ---- One Bag at KIS Station, and inside the ship ----
// A thing from KIS goes by its short name (mustard). A thing from another place keeps its whole id (i:burst).
const keyOf=id=>id.startsWith('kis:')?id.slice(4):id,idOf=k=>k.includes(':')?k:'kis:'+k;
// Nothing here can change what the child carries from the other places. They are read again only when one of their lists has changed.
let awaySign='',awayKept=[];
function awayThings(){
 if(bagBack(S.kisAway))save();
 const tally=S.kisAway||null,sign=[S.inv,tally?.pocket,tally?.cup,S.xy?.bag,S.tam?.bag,S.oss?.bag,S.c?.samp,S.orr?.bag].join('|');
 if(sign!==awaySign){awaySign=sign;awayKept=bagThings(INVW.all,tally,tallyNames)}
 return awayKept;
}
function away(k){return k?.includes?.(':')?awayThings().find(t=>t.id===k):null}
const everything=()=>bagInOrder([...heldRows(),...awayThings().map(t=>({...t,use:()=>begin(t.id,'use'),give:()=>begin(t.id,'give'),...pairActions(t.id)}))],BAG_PLACES[0]);

// ---- From a talk, or from something that is stuck, to the bag and back ----
// The bag opens over the talk. One touch gives the thing, and Back returns to the same words.
function openBag(note,take,back){
 const who=parting.facing,again=fn=>{parting.facing=who;fn()};
 if(modal.open)modal.close();
 invOpen(null,{note,back:()=>again(back),take:id=>again(()=>take(keyOf(id)))});
 // A quick second tap on the button must not choose the thing that is now under it.
 const things=window.document.querySelector('#stageview .invpic');
 things.style.pointerEvents='none';setTimeout(()=>{things.style.pointerEvents=''},400);
}
// These can be opened, lit or mended with something from the bag. Each one offers it until that is done. Nothing else does, so the
// button never promises help that isn't in the game. It doesn't say which thing: working that out is the child's part.
const STUCK={drawer:()=>!s.drawer,launch_club:()=>!s.unlocked,console:()=>!s.scanned,grate:()=>!s.up,well:()=>!s.raised,dockvent:()=>!s.ventOpen,
 junk:()=>!s.junk,fusebox:()=>!s.fuse,projector:()=>panChips()<2,robot:()=>!s.armFixed,dock_cabin:()=>!mine.open&&!held('wings')};
function bagButton(at,back){
 if(!invAll().length)return [];
 if(STUCK[at.id]?.())return [[BAG+'Try something from your Bag',()=>openBag('What will you try?',k=>handOver(at,k),back)]];
 const name=at.id==='robot'?'the robot':FRIENDS[at.id]||(['worker','sal','pip'].includes(at.id)?workerName():'');
 return name?[[BAG+'Give '+name+' something',()=>openBag('What will you give '+name+'?',k=>handOver(at,k),back)]]:[];
}
// It goes on the first card of a talk, just before the goodbye. Where somebody has asked for a thing by name, that button is there instead.
parting.offer=(text,options)=>{
 const at=parting.facing,i=options.findIndex(([w])=>w==='Leave');
 if(!at?.id||i<0||options.some(([w])=>/^(🎒|Give |Back\b|Ask (\w+ )?again|Ask another)/.test(w)))return options;
 return [...options.slice(0,i),...bagButton(at,()=>tSay(text,options)),...options.slice(i)];
};
// The child chose a thing for the person or the thing in front of them. It ends the same way as starting from the bag.
function handOver(at,k){
 if(at.id==='kit')return present(()=>offerLeo(k));
 if(['worker','sal','pip'].includes(at.id))return workerTakes(k);
 if(at.id==='jo'&&k==='keepsake'&&!s.gift){tellWhere(k,'Jo');return present(()=>give('jo',k,true))}
 selected=k;doing=STUCK[at.id]?.()?'use':'give';
 if(at.id==='robot')return robotTap();
 interactWith(room().spots.find(p=>p.id===at.id));
}
// While the child is at something stuck, its words come with the bag's button, before a try and after one that didn't work.
function trying(id,fn){
 parting.stuck=STUCK[id];
 try{return fn()}finally{parting.stuck=null}
}
function workerTakes(k){
 tellWhere(k,workerName());
 if(mouth()==='dock'&&belongings[k])return showSam(k);
 if(pipHere()&&k==='pippass')return givePipPass();
 const crew=cast[mouth()];
 return noThanks(crew.answers?.length||mouth()!=='launch'?()=>talk(crew):null);
}
const giveTess=back=>invAll().length?[[BAG+'Give Tess something',()=>openBag('What will you give Tess?',k=>{tellWhere(k,'Tess');tessGift(k)},back)]]:[];

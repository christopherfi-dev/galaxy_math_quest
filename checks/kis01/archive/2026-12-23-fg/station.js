// All supply crates use the same closed C5 sprite. Names identify positions,
// not contents. The four commands and their order are shared even after a push.
const stock={
  supply_a:['upper left crate','SPARE BOOTS','The crate rocks against the one below it.','Two steel clips hold the lid shut.','Eight pairs of boots weigh more than you expected.'],
  supply_b:['upper right crate','FREE SAMPLES','The crate bumps against the wall.',null,'You lift one corner. The whole crate is too heavy.'],
  supply_c:['lower left crate','BED SHEETS','The stack sways. You steady it.','There’s another crate on top.','The crate above it pins it down.'],
  supply_d:['lower right crate','BATH TOWELS','The bottom crate won’t budge.','The lid is trapped under another crate.','You can’t lift both crates at once.'],
  supply_e:['second floor crate','WATER BOTTLES','Water sloshes inside. The base stays put.','A metal band holds the lid shut.','You pull on the handles. The crate stays on the floor.'],
  dock_tunnel:['first floor crate','SPARE TUBES',null,'The clips are locked tight.','It’s too heavy to carry.'],
  supply_f:['third floor crate','LANDING PADS','The rubber feet grip the floor.','The lid is bolted down.','You can’t lift it off the floor.'],
  supply_g:['fourth floor crate','TOOL KITS','Something clanks inside. The crate stays put.','A padlock holds the clips together.','Even one end is too heavy to lift.']
};
const sampleReason='A free sample from the Arrival Dock.';
const supplyPlaces=[
 ['supply_a',610,274,100,91,655,662],['supply_b',714,274,100,91,691,668],
 ['supply_c',610,365,100,91,655,662],['supply_d',714,365,100,91,691,668],
 ['supply_e',482,836,130,119,550,763],['supply_f',622,836,130,119,685,763],
 ['supply_g',762,836,130,119,962,765]
];
function supplyOptions(id){
 const moved=id==='pushed';
 if(moved)id='dock_tunnel';
 if(id==='dock_tunnel'&&s.moved&&!moved)return null;
 const [,label,push,open,take]=stock[id];
 if(id==='supply_b'&&S.kisSample){
   if(S.kisSample==='taken')return ['You’ve had your pick. The next cadet gets a turn too.',{}];
   return ['A whole box of battle cards! A little sign says, “One per cadet.”',{
     'Take one':()=>{
       if(!kisTab.current()||mouth()!=='dock'||S.kisSample!=='open')return;
       S.kisSample='taken';
       giveCard('rare',sampleReason);
       refresh();
     }
   }];
 }
 const again=line=>tryObject({id:moved?'pushed':id},'',line);
 return ['The label says “'+label+'”.',{
   Push:moved?()=>again('It bumps against the end of the rail.'):push?()=>again(push):moveCrate,
   Open:open?()=>again(open):()=>{
     if(!kisTab.current()||S.kisSample||mouth()!=='dock')return;
     S.kisSample='open';storeShip();refresh();tryObject({id});
   },
   Take:()=>again(take)
 }];
}
// A small collection of ordinary objects. They are not clues or card sources.
const belongings={
  pencil:['survey','Striped pencil','You find a striped pencil with a blunt tip. Someone has used up almost all the eraser.',1,591,764,113,95,756,769],
  button:['shield','Green button','It’s a green button with four holes. Somewhere on this station, someone’s shirt won’t stay buttoned up.',2,1037,837,72,51,1000,747],
  cap:['dock','Woolly hat','It’s an orange woolly hat. It feels soft, and the brim is still folded up.',3,615,202,86,76,635,665],
  ball:['tunnel','Blue ball','A cream stripe runs around a blue ball. The rubber has gone a bit soft.',4,443,765,109,103,639,803],
  spoon:['mess','Bent spoon','The spoon is bent at one end. You’d spill your soup before it reached your mouth.',5,712,724,116,102,849,802],
  bird:['store','Paper bird','Someone folded a yellow paper bird. One wing is a little bent.',6,797,746,129,108,730,679]
};
const fixtures={
  shelf:['tunnel','work shelf','The shelf is low enough to sit on. The steel feels cold.',4,1197,293,314,201,1316,580],
  hooks:['store','hooks','Three hooks hang from a metal rail. The middle one is polished smooth.',5,647,157,193,73,740,556],
  stool:['shield','stool','The yellow step has tiny ridges to keep your boots from slipping.',6,1174,407,156,93,1250,603]
};
function placeObjects(plan){
 const dock=plan.rooms.ks_dock;
 // The view ends at the railing. The passage below it still goes to the Dining Hall.
 dock.spots.push({id:'earth',name:'Earth',words:['earth','window','home'],text:'Earth beyond the glass.',
   box:[843,114,1156,293],stand:[997,538],face:'back'});
 const block=(r,x,y,w,h)=>{
   r.blocks.push([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
   r.furniture.push([x,y,x+w,y+h]);
 };
 block(dock,445,430,384,102);
 for(const [id,x,y,w,h,a,b] of supplyPlaces){
   dock.spots.push({id,name:stock[id][0],text:'A supply crate.',box:[x,y,x+w,y+h],stand:[a,b],face:y<500?'back':'front'});

 }
 for(const [id,[rid,title,text,i,x,y,w,h,a,b]] of Object.entries({...belongings,...fixtures})){
   const r=plan.rooms[destination(rid)];
   const small=!!belongings[id],pad=small?18:0;
   r.spots.unshift({id,name:title.toLowerCase(),words:[id],text,box:[x-pad,y-pad,x+w+pad,y+h+pad],
     stand:[a,b],face:y<500?'back':'front',when:()=>!small||!s.taken[id]});
   if(small)things[id]=text;
   if(id==='stool')block(r,x,y+58,w,42);
 }
}
function collectOptions(id){
 const [,name,text]=belongings[id];
 return [text,{Take:()=>{
   if(!world.take(id))return;
   save();refresh();tSay('You put the '+name.toLowerCase()+' in your bag.');
 }}];
}
function drawLoose(id,place){
 const shade='<ellipse cx="50" cy="96" rx="47" ry="5" fill="#0e1c2d" opacity=".36"/>';
 for(const [key,[rid,,,i,x,y,w,h]] of Object.entries({...fixtures,...belongings})){
   if(rid!==id||s.taken[key])continue;
   const tile=(belongings[key]?'F4_':'F3_')+i;
   place(key,x,y,w,h,key==='shelf'?409:key==='cap'?457:y+h,
      key==='button'?'<g transform="translate(0 33) scale(1 .65)">'+
        '<ellipse cx="50" cy="57" rx="37" ry="49" fill="#172f29" opacity=".62"/>'+stamp(tile,0,0,100,100,w/h)+'</g>':
        (key==='hooks'?'':shade)+stamp(tile,0,0,100,100,w/h));
 }
 if(id==='dock'){
   for(const [key,x,y,w,h] of supplyPlaces){
     const opened=key==='supply_b'&&S.kisSample;
     const lift=opened?24:0;
     const cards=opened?many(3,i=>'<g transform="translate('+(17+i*23)+' 36) rotate('+(i-1)*5+')">'+rect(0,0,22,10,'#244979',2,'#fff4ba',1.5)+'</g>'):'';
     place(key,x,y-lift,w,h+lift,y+h,shade+stamp(opened?'F2_1':'C5_4',0,0,100,100,w/(h+lift))+cards);
   }
 }
}
// Reuse the sky through the painted opening, without the floor or door frame.
function lookHome(){
 present(()=>{
   say('Home. You could cover your whole town with the tip of your finger. Everyone you know is down there. That’s why you’re here, looking for a new home for them all.',[leave]);
   const view=document.createElement('div');
   view.style.cssText='width:100%;display:flex;justify-content:center';
   view.innerHTML='<svg role="img" aria-label="Clouds over the blue curve of Earth" viewBox="0 0 276 135" style="width:min(100%,420px);max-height:30dvh">'+
     rect(1,1,274,133,'#40536a',15,'#92abbf',2)+
     '<defs><clipPath id="earthGlass"><rect x="6" y="6" width="264" height="123" rx="10"/></clipPath></defs>'+
     '<g clip-path="url(#earthGlass)"><image href="'+roomArt.F1+'" width="2000" height="1125" x="-862" y="-118"/></g>'+
     rect(6,6,264,123,'none',10,'#162537',2)+'</svg>';
   $('actions').prepend(view);
 });
}
// The key and card sit inside the shaft, below its metal cover. Keep that
// cover in front of them even when the player leans in for a second look.
function drainView(deep,closer){
 const base=deep?'G4_6':'G4_5';
 const h=100*roomArt.sizes[base][1]/roomArt.sizes[base][0];
 const item=deep?stamp('A2_3',39,38,24,23):stamp('A2_2',27,13,46,35);
 const bars=deep?[10,18,27,36,50,61]:[7,12,25,32,39,46,53];
 const cover=bars.map(y=>{
   const edge=deep?15-y*.134:16.4-y*.151;
   const bar='M'+edge+' '+y+'H'+(100-edge);
   return '<g transform="translate(0 1.35)">'+path(bar,'none','#121c29',3.6)+'</g>'+
     path(bar,'none','#29384a',3.6)+path(bar,'none','#738292',2.6)+
     '<g transform="translate(0 -.9)">'+path(bar,'none','#c1cbd6',.52)+'</g>';
 }).join('');
 const panel=document.createElement('div');
 panel.style.cssText='width:100%;display:flex;justify-content:center';
 panel.innerHTML='<svg role="img" aria-label="'+(deep?'Steel key below the grate':'Clipped card below the grate')+'" viewBox="'+
   (closer?(deep?'24 30 54 37':'15 2 70 49'):'0 0 100 '+h)+'" style="width:min(100%,292px);max-height:31dvh;overflow:hidden">'+
   stamp(base,0,0,100,h)+item+'<g data-bars="closed">'+cover+'</g></svg>';
 $('actions').prepend(panel);
}
function inspectDrain(id){
 const deep=id==='well', lifted=deep?s.raised:s.up;
 if(lifted)return present(()=>touch(id));
 const look=closer=>{
   say(closer?(deep?'You spot a tiny trophy shape at the top of the steel key.':'The card is plastic. The clip holding it is made of steel.'):
     (deep?'You peer through the grate. A little steel key lies at the bottom, far beyond your reach.':'You crouch beside the grate. A plastic card hangs from a clip just under the bars.'),
     closer?[leave]:[['Look closer',()=>look(true)],leave]);
   drainView(deep,closer);
 };
 present(()=>look(false));
}

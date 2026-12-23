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
  pencil:['survey','Striped pencil','The tip is blunt. Someone has used up almost all the eraser.',1,591,764,113,95,756,769],
  button:['shield','Green button','A little chip is missing from the rim. It still has all four holes.',2,1037,837,72,51,1000,747],
  cap:['dock','Woolly hat','The orange wool feels soft. The brim still has a crease in it.',3,615,202,86,76,635,665],
  ball:['tunnel','Blue ball','A cream stripe runs around it. The rubber has gone a bit soft.',4,443,765,109,103,639,803],
  spoon:['mess','Bent spoon','One end bends up. It would be hard to eat soup with this.',5,712,724,116,102,849,802],
  bird:['store','Paper bird','One wing is a little bent. Someone folded it from a single sheet of yellow paper.',6,797,746,129,108,730,679]
};
const fixtures={
  shelf:['tunnel','work shelf','The shelf is low enough to sit on. The steel feels cold.',4,1197,293,314,201,1316,580],
  hooks:['store','hooks','Three hooks hang from a metal rail. The middle one is polished smooth.',5,647,157,193,73,740,556],
  stool:['shield','stool','The yellow step has tiny ridges to keep your boots from slipping.',6,1174,407,156,93,1250,603]
};
function placeObjects(plan){
 const dock=plan.rooms.ks_dock;
 const block=(r,x,y,w,h)=>{
   r.blocks.push([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
   r.furniture.push([x,y,x+w,y+h]);
 };
 for(const [id,x,y,w,h,a,b] of supplyPlaces){
   dock.spots.push({id,name:stock[id][0],text:'A supply crate.',box:[x,y,x+w,y+h],stand:[a,b],face:y<500?'back':'front'});
   if(y>700)block(dock,x,y+25,w,h-25);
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
function inspectDrain(id){
 const deep=id==='well', lifted=deep?s.raised:s.up;
 if(lifted)return present(()=>touch(id));
 present(()=>{
   say(deep?'A little steel key lies far below the bars. Your hand won’t reach it.':'A steel clip holds a plastic card just under the bars.',
     deep?[['Look closer',()=>say('There’s a tiny cup cut into the top of the key.')],leave]:[leave]);
   picture(stamp(deep?'G4_6':'G4_5',0,0,100,90)+stamp(deep?'A2_3':'A2_2',deep?37:27,deep?56:33,deep?26:48,deep?25:40));
 });
}

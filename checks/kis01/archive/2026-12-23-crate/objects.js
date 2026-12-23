// The object, its picture, and a typed or selected verb all use the same actions.
// Only an actual encounter earns a Here word. The key changes with the object.
function knownName(name){
 return !!s.examined?.[mouth()]?.includes(name);
}
function rememberName(name){
 if(knownName(name))return;
 s.examined??={};
 (s.examined[mouth()]??=[]).push(name);
 save();
 drawWords();
}
function rememberPerson(){
 if(cast[mouth()])rememberName(cast[mouth()].name.toLowerCase());
}
function rememberObject(p){
 if(!p.exit||p.inspectable)rememberName(p.name);
}
function recordFind(id){
 if(S.secrets.includes(id))return;
 S.secrets.push(id);
 storeShip();
 drawStatus();
}
function stairArt(){
 const tread=s.light?'#ffd890':'#53657e';
 return path('M9 22H91L100 98H0Z','#081223','#304359',3)+
   path('M11 25V93L1 96ZM89 25V93L99 96Z','#273955')+
   many(4,i=>rect(11+5*i,26+17*i,78-10*i,10,tread,1)+rect(11+5*i,34+17*i,78-10*i,4,s.light?'#b98550':'#344357',1))+
   (s.light?path('M14 23H86L69 97H31Z','#fff1a6','none',0).replace('<path ','<path opacity=".2" '):'');
}
function switchArt(){
 return rect(4,5,92,90,'#10273c',8,'#b4ced6',4)+rect(24,19,52,64,'#051229',6)+
   rect(29,s.light?21:39,42,39,s.light?'#80f9cf':'#ffd579',4)+
   rect(36,s.light?26:67,28,5,'#fdf5d5',2,'none')+
   many(2,i=>circle(14+72*i,50,4,'#9cb5c0'));
}
function showSteps(){
 tSay(s.light?'Light spills across the steps. They lead down through the floor.':
   'A row of steps leads down into the dark.',[['Go down',()=>present(()=>go(world.here('dock_tunnel')))],['Leave',()=>{}]]);
}
function moveCrate(){
 if(s.moved)return;
 s.moved=true;
 save();
 recordFind('gap');
 refresh();
 const crate=host.engine.roomEls.ks_dock.querySelector('[data-prop="crate"]');
 if(crate?.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   crate.animate([{transform:'translateX('+(layout.dock.loose[0]-crateLeft)+'px)'},{transform:'translateX(0)'}],
      {duration:680,easing:'ease-in-out'});
 }
 // Let the child see the opening and choose whether to investigate.
 tSay('The crate slides along the wall. Steps lead down behind it!',[
   ['Go down',()=>present(()=>go(world.here('dock_tunnel')))],['Leave',()=>{}]]);
}
function lookBehind(){
 s.turned=true;
 save();
 refresh();
 rememberName('switch');
 tSay('You lift the poster. There’s a switch underneath!',[
   ['Press',lightOn],['Leave',()=>{}]]);
}
function lightOn(){
 if(s.light)return tSay('The switch is already on.');
 s.light=true;
 save();
 recordFind('poster');
 refresh();
 tSay('Click! You hear a low hum somewhere far away.');
}
function openOldChest(){
 if(!s.chest){
   s.chest=true;
   save();
   recordFind('chest');
   awardOnce('For opening the chest in the Old Store.');
 }
 present(()=>offer('chest','A dusty badge lies inside the chest.'));
}
function objectChoices(id){
 const again=line=>tryObject({id},'',line);
 switch(id){
 case 'dock_tunnel':
   if(s.moved)return null;
   // fall through
 case 'pushed':
   return [s.moved?'The crate is beside the steps.':'A crate sits against the wall. You feel a cool draft.',{
     'Look closer':()=>again('You run a finger along the lid. Both clips are locked.'),
     Open:()=>again('You tug at the lid. The clips hold it shut.'),
     Take:()=>again('You try to lift the crate. It’s too heavy to carry.'),
     Push:s.moved?()=>again('The crate bumps against the wall. It won’t go any farther.'):moveCrate
   }];
 case 'wing':
   if(s.wingOpen)return null;
   return ['A small door fits under the wing.',{
     'Look closer':()=>again('There’s a little yellow handle on the door.'),
     Open:()=>{s.wingOpen=true;save();recordFind('wrench');present(wingDoor)},
     'Look behind':()=>again('You can’t see through the metal.'),
     Push:()=>again('You press on the door. It stays shut.')
   }];
 case 'dockvent':
   if(s.ventOpen)return null;
   return ['You feel cool air coming through the bars.',{
     'Look closer':()=>again('Something shines behind the bars.'),
     Open:()=>again('You can’t turn the bolt with your fingers.'),
     Listen:()=>again('Whirr! The fan rattles as it spins.'),
     Push:()=>again('The bars are bolted to the wall.')
   }];
 case 'locker':
   if(s.open)return null;
   return ['A little moon shines on the locker door.',{
     'Look closer':()=>again('You spot tiny number keys beside the handle.'),
     Open:()=>present(moonLocker),
     Knock:()=>again('Tap, tap! No one knocks back.'),
     Push:()=>again('The door rattles. The lock holds tight.')
   }];
 case 'note':
   return ['There’s a scrap of paper on the wall.',{
     Read:()=>present(readDockPaper),
     'Look behind':()=>again('You lift the corner. The back of the paper is blank.'),
     Take:()=>again('You leave the note for other cadets to read.'),
     Push:()=>again('You smooth out a wrinkle in the paper.')
   }];
 case 'stack':
   return ['The crew stacked these crates in neat rows.',{
     'Look closer':()=>present(inspectBoxes),
     Open:()=>again('Every lid is locked.'),
     Take:()=>again('You try to lift a crate. It’s full of heavy cargo.'),
     Push:()=>again('The top crate wobbles. You steady it before it falls!')
   }];
 case 'poster':
   if(s.light||s.turned)return null;
   return ['A poster of five planets hangs on the wall.',{
     'Look closer':()=>again('The planets are different colours. One corner of the poster curls up.'),
     'Look behind':lookBehind,
     Take:()=>again('The top is stuck fast. You don’t want to tear it.'),
     Push:()=>again('You press the paper flat. The corner curls up again.')
   }];
 case 'survey_grille':
   if(s.passage)return null;
   return ['A metal grille sits in the floor.',{
     'Look closer':()=>again('Dust fills the narrow gaps between the bars.'),
     Listen:()=>again('You hear the engines humming.'),
     Lift:()=>again('You pull on the bars. They stay in place.'),
     Push:()=>again('The metal feels cold under your hands. It stays put.')
   }];
 case 'chest':
   if(s.chest)return null;
   return ['Dust covers an old wooden chest.',{
     'Look closer':()=>again('You wipe the dust off a brass latch.'),
     Open:openOldChest,
     Take:()=>again('You can’t get your arms around it.'),
     Push:()=>again('It won’t move. The feet are bolted to the floor.')
   }];
 }
 return null;
}
function tryObject(p,verb='',reply=''){
 const pair=objectChoices(p.id);
 if(!pair){
   if(p.id==='poster'){
     if(s.light)tSay('The switch is on. You can still hear a faint hum.');
     else if(verb==='press')lightOn();
     else tSay('The switch is off.',[['Press',lightOn],['Leave',()=>{}]]);
   }else if(p.id==='dock_tunnel')showSteps();
   else if(p.id==='chest')openOldChest();
   else return false;
   return true;
 }
 const [line,choices]=pair;
 const buttons=Object.entries(choices);
 const action=buttons.find(([name])=>name.toLowerCase()===verb);
 if(action)action[1]();
 else tSay(reply||line,[...buttons,['Leave',()=>{}]]);
 return true;
}
function objectCommand(text){
 if(selected)return false;
 const match=text.match(/^(?:(look closer at|look at|look behind|look under|look in|look|inspect|open|take|push|move|lift|listen to|read|knock on|press) )?(?:the )?(.+)$/);
 if(!match)return false;
 const [,verb,noun]=match;
 const p=room().spots.find(p=>(!p.when||p.when(host.world.state))&&
   [p.name,...(p.words||[]),...(p.id==='poster'?['poster']:[])].includes(noun));
 if(!p||(!objectChoices(p.id)&&!['poster','dock_tunnel','chest'].includes(p.id)))return false;
 const roomId=mouth();
 host.engine.walkTo(...p.stand,()=>{
   if(mouth()!==roomId||READ.open||widget||modal.open)return;
   host.world.state.face=p.face;
   rememberObject(p);
   if(['dock_tunnel','pushed'].includes(p.id)&&!(['steps','stairs'].includes(noun))&&
       ['look under','look behind'].includes(verb)&&!s.moved){
     tryObject(p,'','The crate sits tight against the wall. You can’t see past it.');
     return;
   }
   tryObject(p,({'look closer at':'look closer','look in':'open','listen to':'listen','knock on':'knock',move:'push'})[verb]||verb);
 });
 return true;
}

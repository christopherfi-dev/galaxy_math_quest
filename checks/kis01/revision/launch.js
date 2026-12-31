// This is a floor unit. Boots can pass behind it and in front of it.
{
 const bay=plan.rooms.ks_launch;
 bay.spots.push({id:'trainer',name:'training screen',words:['battle','practice','battle screen','battles'],
   box:[1220,573,1610,881],stand:[1158,758],face:'right',text:'Training screen'});
 bay.blocks.push([[1238,785],[1590,785],[1590,882],[1238,882]]);
 bay.furniture.push([1238,785,1590,882]);
}
function trainingScreen(place){
 const rim='#10263f',gold='#ffdc83';
 const card=(x,angle,colour)=>'<g transform="translate('+x+' 26) rotate('+angle+' 12 15)">'+
   rect(0,0,24,33,colour,3,white,1.4)+rect(3,3,18,27,'#19395c',2,rim,1)+
   '<path d="M12 5L15 12L21 13L16 18L17 25L12 21L6 25L8 18L3 13L10 12Z" fill="'+colour+'"/></g>';
 place('trainer',1220,573,390,308,882,
  '<ellipse cx="50" cy="96" rx="54" ry="8" fill="#08182f" opacity=".5"/>'+
  rect(12,72,76,25,'#244363',4,rim,3)+rect(19,84,62,6,'#0e243e',2,rim,1)+
  path('M2 60H98L100 78H0Z','#7b9db5',rim,3)+
  rect(2,1,96,69,'#4b7297',6,rim,3)+rect(6,6,88,58,'#0b213b',4,'#90e8ed',1.6)+
  '<text x="50" y="22" fill="'+gold+'" text-anchor="middle" font-family="system-ui" font-weight="900" font-size="15">BATTLE</text>'+
  card(16,-12,'#63e4fa')+card(60,12,'#ff8e78')+
  '<path d="M54 27L43 43H50L46 56L58 38H51Z" fill="#ffdf84"/>'+
  rect(11,72,18,3,'#172c48',1,rim,1)+circle(79,74,3,'#78ffd2',rim,1)+circle(90,74,3,gold,rim,1));
 // The same inset lock remains behind when the door opens.
 place('door',1709,386,120,131,447,
   '<g transform="matrix(1 .6 0 1 0 -31)">'+rect(4,5,92,90,rim,10,s.unlocked?'#94f8cd':'#7ca3ca',5)+
   path('M27 22H73V42Q73 60 54 62V71H68V79H32V71H46V62Q27 60 27 42Z',s.unlocked?'#94f8cd':gold,'none')+
   path('M27 30H16Q16 51 33 51M73 30H84Q84 51 67 51','none',gold,5)+'</g>');
}
// Take real doorways. Only use a concealed passage when already leaving it.
// A tap, an open panel, or a different arrival cancels the rest of the walk.
let launchWalk=0;
function visitLaunch(target){
 const ticket=++launchWalk;
 selected=null;clearPick();
 const canUse=p=>p.exit && !p.exit.shortcut && !gates[p.id] &&
     (p.id!=='nav_power'||s.loaded);
 function step(){
   if(ticket!==launchWalk||READ.open||widget||modal.open||MENU.open||deckDialog.open)return;
   const here=host.world.state.room;
   if(here==='ks_launch')return host.select(host.world.here(target));
   const seen=new Set([here]), queue=[[here,null]];
   let first;
   while(queue.length){
     const [id,door]=queue.shift();
     if(id==='ks_launch'){first=door;break}
     for(const p of plan.rooms[id].spots){
       if(!canUse(p)||seen.has(p.exit.to))continue;
       seen.add(p.exit.to);
       queue.push([p.exit.to,door||p]);
     }
   }
   if(!first)return tSay('Go back to the main deck to reach Launch Bay.');
   goThere(first.id);
   const start=performance.now();
   function arrive(){
     if(ticket!==launchWalk||performance.now()-start>14000)return;
     if(host.engine.busy||host.engine.walking||host.world.state.room===here)return requestAnimationFrame(arrive);
     if(host.world.state.room===first.exit.to)requestAnimationFrame(step);
   }
   requestAnimationFrame(arrive);
 }
 step();
}
window.addEventListener('pointerdown',()=>{launchWalk++},true);
function flightDesk(){
 const fitted=batShip();
 const chart=s.scanned?'The desk has read your chart. A star marks a room with more to discover.':'A thin slot runs under the star.';
 const missing=PARTS.filter(p=>!S.pv?.[p]);
 const info=fitted?'Your ship is ready to fly.':'To fly, fit '+missing.join(', ')+' at the Dock.';
 const choices=[];
 if(fitted)choices.push(['Launch my ship',confirmFlight]);
 choices.push(['Practice battles',()=>batPanel()]);
 if(s.scanned)choices.push(['Map',()=>showDeck()]);
 choices.push(['Stay here',()=>{}]);
 tSay(chart+' '+info,choices);
}
function confirmFlight(){
 // Marc, 31 December: "We should be able to access tally station" from KIS. A finished ship can go straight there.
 const route='Where will you fly? Lift off to the space map and choose a galaxy.'+
   (S.kisAway?' Or fly straight to Tally Station.':' Or fly straight to Tally Station. It has gone quiet. Nobody answers its radio.');
 tSay(route,[['Lift off',()=>depart()],['Fly to Tally Station',()=>depart('tally')],['Stay at KIS',()=>{}]]);
}
function depart(to){
 if(!kisTab.current()||!batShip())return;
 // Commit the complete pilot once. A failed write must leave the room playable.
 const away={...S,kisHome:S.tally,tally:S.kisAway||null,ended:true,launched:true,
    mode:to==='tally'?'tally':'space',at:to==='tally'?'databa':'station',t:Date.now()};
 delete away.vFirst;
 delete away.card;
 delete away.kisAway;
 const raw=JSON.stringify(away);
 try {
   if(!kisTab.store(KEY,raw))return;
 }catch{
   return tSay('There is no room to save. Make some space before you fly.');
 }
 try{sessionStorage.setItem(KEY,raw)}catch{}
 S.kisHome=S.tally;
 location.replace('flight.html'+(REALON.on?'?real':''));
}

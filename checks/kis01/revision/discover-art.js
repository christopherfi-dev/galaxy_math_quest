// Drawings use the existing KIS room palette. Keep the same silhouettes in
// the Bag, on the floor, and on the closer cargo screen.
function oilArt(){
 return path('M58 30L67 20L91 15L93 21L71 28L64 49','#dbecf5',ink,4)+
  path('M30 41L12 42V76H26','none',ink,10)+path('M30 41L12 42V76H26','none','#9fc3db',4)+
  rect(35,13,23,20,'#50758d',4,ink,4)+rect(28,8,35,12,sun,5,ink,4)+
  rect(20,31,54,59,'#ee6342',10,ink,4)+rect(22,68,50,12,'#fead4e',2,'none')+
  path('M48 38Q29 64 48 64Q67 64 48 38',sun,ink,2);
}
function fuseArt(burnt=false){
 return '<g transform="rotate(-37 50 50)">'+rect(12,34,76,32,burnt?'#273342':'#cef7fa',8,ink,4)+
  path(burnt?'M18 50H34L43 44M59 55L68 50H82':'M18 50H35L41 44L59 56L65 50H82','none',burnt?red:'#23767b',4)+
  many(2,i=>rect(5+i*72,29,18,42,'#efa847',4,ink,4)+rect(9+i*72,33,9,11,paper,2,'none'))+'</g>';
}
function boltArt(){
 return '<g transform="rotate(29 50 50)">'+rect(37,25,26,63,'#c8ddea',6,ink,4)+
  many(5,i=>path('M37 '+(52+i*7)+'l26 -8','none','#526e84',4))+
  path('M25 11H75L85 25L73 40H27L15 25Z','#c6dbeb',ink,4)+
  path('M21 25H79M33 24L42 12M66 24L58 12','none','#6d8ca2',4)+
  path('M28 18L34 14H67','none',white,4)+'</g>';
}
function seatArt(){
 return path('M49 55V83M18 88L50 80L81 88M49 80V92','none',ink,9)+
   path('M49 55V83M18 88L50 80L81 88M49 80V92','none','#92b0c6',4)+
   many(3,i=>circle([18,49,81][i],i===1?93:89,6,'#344351',ink,3))+
   path('M16 15Q16 4 31 4H70Q85 4 85 17L78 55H24Z','#356296',ink,4)+
   rect(24,11,52,29,'#5396ca',9,'#7bbfe6',2)+
   path('M18 53L5 42M82 53L95 42','none',ink,7)+path('M18 51L5 40M82 51L95 40','none',sun,4)+
   rect(9,49,82,17,'#234266',7,ink,3)+path('M11 55Q4 54 12 47L25 40H75L90 47Q96 54 89 55Z','#4ca1cf',ink,3);
}
function valveArt(){
 const pipe=path('M22 97V39Q22 22 39 22H72V9','none',ink,21)+
   path('M22 97V39Q22 22 39 22H72V9','none','#9fbccb',16)+
   path('M18 91V39Q18 18 39 18H68V9','none','#e0f2f9',4)+rect(59,3,26,9,'#486981',3,ink,3)+
   rect(4,88,36,9,'#758fa6',2,ink,3)+
   path('M61 43V29M77 43L69 28','none',ink,2)+rect(51,42,40,44,'#fff3c8',3,ink,2)+
   many(4,i=>path('M57 '+(50+i*8)+'h'+[28,23,25,18][i],'none','#755532',2));
 const wheel=circle(26,51,21,'none',ink,10)+circle(26,51,21,'none','#eb5036',6)+
   path('M26 30V72M5 51H47','none','#fb6c50',5)+circle(26,51,6,sun,ink,3);
 return pipe+wheel+(s.valve?'':'<g fill="#dbf2ff" opacity=".96">'+
   [[71,17,8],[81,29,12],[68,40,12],[82,45,17],[60,55,15],[78,67,20],[58,74,13],[68,87,9]]
   .map(([x,y,r])=>circle(x,y,r,'inherit','none')).join('')+'</g>');
}
function boxArt(ammo){
 const lid=ammo?'#7da085':'#ff7454',face=ammo?'#406752':'#bd4039',opened=s.taken[ammo?'fuse':'oil'];
 return path('M31 26V15H69V26','none',ink,9)+path('M31 26V15H69V26','none','#a1bac6',4)+
  rect(5,opened?6:25,90,51,lid,7,ink,4)+rect(5,49,90,44,face,4,ink,4)+
  (opened?rect(10,12,80,28,face,5,ink,2)+path('M6 48H94L87 62H13Z','#1e3545',ink,3):
   path('M9 33H91','none','#f8ebbe',4))+
  (ammo?many(5,i=>circle(20+i*15,opened?54:70,5.5,['#ff615b',sun,ice,'#74acff','#cca1fd'][i],ink,1.7)):
    many(2,i=>rect(19+i*52,opened?61:41,11,24,'#c6dce6',3,ink,3))+
    rect(37,68,26,9,'#6c3036',2,ink,2));
}
function droneArt(){
 return path('M31 71L23 93H12M69 71L77 93H88M51 45V25','none',ink,7)+
   path('M7 21L39 13L51 20L77 6L93 15L62 27L49 23L16 31Z','#b76636',ink,4)+
   circle(50,22,7,'#fdb24c',ink,3)+rect(9,39,82,41,'#b36b4b',17,ink,4)+
   rect(19,46,62,23,'#283643',9,ink,3)+
   many(2,i=>path('M'+(29+i*32)+' 58h10','none','#8f9d9f',5))+
   path('M7 48L18 53L13 62M61 38L68 43L75 38M73 71L79 63L87 68','#df9448','none');
}
function fuseBoxArt(){
 return rect(4,4,92,92,'#46637b',8,ink,4)+rect(12,12,76,74,'#172a3d',5,ink,3)+
  many(3,i=>rect(19+i*24,33,15,43,i===2&&!s.fuse?'#051824':'#8ce5d6',4,'#a3bfd3',1)+
     rect(20+i*24,33,13,7,sun,2,'none')+rect(20+i*24,69,13,7,sun,2,'none')+
     circle(26+i*24,22,5,i===2&&!s.fuse?red:ice,ink,2));
}
function plateArt(){
 const lid=path('M18 9H88L99 78H5Z','#83a2b4',ink,4)+path('M22 14H84L92 66','none','#d4e4e9',4)+
   path('M5 78H99L94 88H2Z','#37475a',ink,3)+rect(31,27,38,13,'#39566c',4,ink,2);
 return s.taken.platechip?path('M18 9H88L99 88H5Z','#14273a',ink,4)+
    '<g transform="translate(8 -12) scale(.9 .36)">'+lid+'</g>':lid;
}
const floorShadow='<ellipse cx="50" cy="95" rx="47" ry="6" fill="#0a2036" opacity=".45"/>';
function drawFinds(id,place){
 if(id==='nav')drawLift(place);
 if(id==='power'){
   for(const x of [425,1350])place('floor-lights',x,439,225,37,459,
     rect(1,3,98,92,'#1e3447',6,ink,3)+many(4,i=>rect(5+i*24,21,18,58,s.fuse?'#fffab3':'#526c7b',2,'none')));
   if(s.fuse)for(const x of [230,1240])place('floor-glow',x,460,530,472,1,
     path('M31 0H70L98 90H2Z','#fff5a226','none'));
 }
 const paint={chair:seatArt,bolt:()=>at(14,19,.72,boltArt()),valve:valveArt,toolbox:()=>boxArt(false),
   junk:droneArt,ammo:()=>boxArt(true),fusebox:fuseBoxArt,plate:plateArt};
 for(const [key,[rid,,,,,when]] of Object.entries(findProps)){
   if(rid!==id||when&&!when())continue;
   const [x,y,u,v]=roomSpot(plan,id,key).box;
   const flat=key==='bolt'||key==='plate',wall=key==='fusebox';
   place(key,x,y,u-x,v-y,flat?3:wall?429:v,(wall?'':floorShadow)+paint[key]());
 }
}

// The same eleven identities as the approved load. Mark partial selections
// on return. The four that stay behind are the exact complement of the load.
let liftLeaving=false;
function crateSlot(i,parked){
 const keep=manifest.crates.map((_,n)=>n).filter(n=>!s.load?.includes(n));
 return parked?[214+87*keep.indexOf(i),825]:[779+(i<5?47+i*91:(i-5)*91),i<5?744:817];
}
function drawLift(place){
 const parked=s.loaded&&!liftLeaving;
 const x=parked?190:742,w=parked?402:594;
 place('cargo',x,884,w,55,951,
   floorShadow+rect(2,8,96,52,'#a9bfd0',4,ink,3)+
   path('M4 20H96','none','#e1f3ff',5)+
   many(2,i=>'<ellipse cx="'+(14+72*i)+'" cy="75" rx="'+(parked?3.95:2.72)+'" ry="30" fill="#0d263c"/>'+
     '<ellipse cx="'+(14+72*i)+'" cy="75" rx="'+(parked?1.97:1.36)+'" ry="15" fill="#98adc2"/>'));
 if(!parked)place('scale',591,750,173,184,954,
   rect(39,54,20,38,'#617c93',3,ink,4)+rect(8,84,84,12,'#a0bace',4,ink,4)+
   rect(2,4,96,65,'#a4baca',10,ink,4)+rect(9,11,82,50,'#0c2937',8,ink,2)+
   path('M21 37Q48 -2 79 37','none',ice,4)+path('M50 37L34 26','none',sun,5)+
   '<text data-load-count="true" x="50" y="57" text-anchor="middle" fill="#ffe49d" font-size="19" font-weight="800">'+(s.load?.length||0)+' / 7</text>');
 manifest.crates.forEach(([name],i)=>{
   // An older checkpoint can have the lift cleared without recording
   // a crate selection. Keep the passage open without inventing a load.
   if(parked&&(!Array.isArray(s.load)||s.load.includes(i)))return;
   const [x,y]=crateSlot(i,parked);
   const glyph=cargoCrate(i).replace('<svg ','<svg width="100" height="100" preserveAspectRatio="none" ');
   const selected='<g data-chosen="'+i+'" opacity="'+(s.load?.includes(i)?1:0)+'">'+
      circle(84,20,19,'#0e6644',white,3)+path('M74 19L82 27L94 13','none','#dbfff0',6)+'</g>';
   const star=manifest.required.includes(i)?path('M50 16L59 37L82 38L64 53L70 79L50 65L29 79L36 53L17 38L41 37Z','#fff18a','#734629',4):'';
   place('freight-'+i,x,y,91,89,y+90,
      rect(3,13,94,87,'#314c6a',5,ink,4)+glyph+star+selected);
 });
}
function paintLiftSelection(){
 const room=host.engine.roomEls.ks_nav;
 for(const mark of room.querySelectorAll('[data-chosen]')){
   mark.setAttribute('opacity',s.load?.includes(Number(mark.dataset.chosen))?'1':'0');
 }
 const count=room.querySelector('[data-load-count]');
 if(count)count.textContent=(s.load?.length||0)+' / 7';
}
function sendCrates(){
 liftLeaving=false;
 const freight=host.engine.roomEls.ks_nav;
 const leaving=s.load.map(i=>freight.querySelector('[data-prop="freight-'+i+'"]')?.cloneNode(true));
 refresh();
 if(noMotion())return;
 for(const [i,node] of leaving.entries()){
   if(!node)continue;
   node.classList.remove('fixture');
   freight.append(node);
   node.animate([{transform:'none'},{transform:'translateY(310px)',opacity:0}],
     {duration:720,delay:42*i,easing:'ease-in',fill:'forwards'}).onfinish=()=>node.remove();
 }
 manifest.crates.forEach((_,i)=>{
   if(s.load.includes(i))return;
   const [x,y]=crateSlot(i,false),[l,t]=crateSlot(i,true);
   moveFind('nav','freight-'+i,[{transform:'translate('+(x-l)+'px,'+(y-t)+'px)'},{transform:'none'}],960);
 });
 moveFind('nav','cargo',[{transform:'translateX(560px)'},{transform:'none'}],960);
}

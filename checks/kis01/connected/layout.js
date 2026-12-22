// All measurements use Tally's 2000 by 1125 room plane. A prop's last pair
// is the point where the cadet stops. Its picture and tap box share one source.
const layout={
 dock:{wing:[1331,759,120,91,1040,819],dockvent:[389,90,160,122,525,532],
   locker:[386,218,155,214,585,550],stack:[560,175,264,264,680,550],
   note:[1406,146,135,102,1470,520],loose:[574,670,182,158,840,795],
   calib:[1160,597,456,308,1040,819],jo:[1195,291,131,232,1108,535]},
 mess:{fridge:[396,114,195,331,585,555],bea:[624,152,192,279,702,552],
   mine:[867,273,154,155,1080,554],mugs:[1049,196,323,235,1230,540],
   photo:[1406,185,177,198,1450,545]},
 survey:{kit:[409,143,236,296,614,552],parcel:[676,265,190,167,777,553],
   sample:[979,182,186,253,1050,548],starmap:[1254,127,312,298,1390,657]},
 launch:{radio:[402,219,194,202,591,550],console:[683,136,326,292,862,545],
   drones:[1107,188,434,230,1324,552],door:[1642,265,235,348,1535,660]},
 nav:{hop:[407,103,366,184,611,540],drawer:[424,312,330,119,730,545],
   fuel:[1176,157,170,275,1255,664],cargo:[1354,252,266,185,1440,542]},
 shield:{battle:[391,178,257,219,570,554],poster:[676,177,146,216,739,530],
   grid:[1172,168,379,231,1380,550],grate:[492,740,245,119,825,825],
   well:[1307,727,210,146,1215,820]},
 engine:{core:[399,138,394,258,599,655],tools:[867,242,244,191,985,535],
   species:[1226,127,324,302,1410,685]},
 weapons:{racks:[415,137,387,253,625,655],model:[1177,232,203,188,1170,651],
   target:[1396,143,203,208,1490,645]},
 power:{board:[392,141,274,268,545,664],alloc:[677,207,174,222,772,557],
   blocks:[1180,167,397,260,1377,550]},
 tunnel:{lamp:[462,175,165,208,592,555],pipe:[1265,175,245,248,1331,548],
   trail:[890,758,220,147,1000,690]},
 store:{chest:[435,237,237,193,594,565],curtain:[1162,130,321,301,1248,550],
   print:[1309,207,144,157,1382,537],cable:[685,294,149,140,781,549]},
 club:{cups:[422,159,358,266,588,542],frame:[879,143,272,277,994,543],
   shore:[1276,161,276,256,1407,555],lost:[1390,726,135,141,1270,811]}
};
const decor={
 dock:['#247e98','docking','Talk to Jo by the back door about pilot training.'],
 mess:['#b86036','galley','Bea keeps a mug here for every pilot.'],
 survey:['#157f75','observatory','Kit is on a lunch break. Sal left a jar here and is calling from Navigation Bay.'],
 launch:['#385ab9','control','Nia wants to know when you’ll hold your fire. Try the practice cannons by the desk.'],
 nav:['#48479b','map','Pilots plan routes here. The lift carries supplies to Power.'],
 shield:['#1f759c','power','The crew needs to switch off part of a shield. Can you keep the ship safe?'],
 engine:['#b45032','engine','Pip checks the plugs and hot pipes. Talk to Pip or look for Pip under Actions.'],
 weapons:['#a93959','hangar','What happens if you fire just one cannon on Nia’s model ship?'],
 power:['#37775a','power','The wire board on the left controls the runway lights.'],
 club:['#8c582b','living','Look at the old photos. Who has been here before?'],
 tunnel:['#345362','entry','Small boots have been here.'],
 store:['#76475a','living','Someone kept more than spare parts here.']
};
const doors={
 north:[[855,124,1145,516],[1000,474],[1000,604],'back'],
 south:[[808,903,1192,1125],[1000,975],[1000,851],'front'],
 west:[[94,244,378,736],[442,650],[625,650],'left'],
 east:[[1622,244,1906,736],[1558,650],[1375,650],'right']
};
const gates={dock_tunnel:'loose',launch_club:'door',tunnel_store:'trail'};
const objName={mine:'parcel',parcel:'lunch',calib:'ship',photo:'photo',lost:'card',stack:'stack of boxes',jo:'jo',note:'note',poster:'poster',hop:'flight map',fuel:'fuel gauge',drones:'practice cannons',console:'desk',cargo:'trolley',sample:'jar',starmap:'star map',racks:'supply racks',alloc:'robot battery bench',blocks:'spare batteries',cups:'silver cup',frame:'crew photo',shore:'shore photo'};
const destination=id=>'ks_'+id;
const local=id=>id.slice(3);
function sill(room,dir){
 if(room==='dock'&&dir==='east')return [[1622,244,1906,736],[1558,589],[1384,589],'right'];
 if(room==='dock'&&dir==='south')return [[574,670,756,828],[840,795],[955,666],'left'];
 if(room==='tunnel'&&dir==='south')return [[890,758,1110,905],[1000,690],[1000,571],'front'];
 return doors[dir];
}
// Share the crate footprint between initial load, a push, drawing and taps.
const crateLeft=layout.dock.loose[0]-layout.dock.loose[2]-12;
function dockBlocks(r){
 const [x,y,w,h]=layout.dock.loose;
 const left=s.moved?crateLeft:x, top=y+10, right=x+w, bottom=y+h+2;
 r.blocks[0]=[[left,top],[right,top],[right,bottom],[left,bottom]];
 r.furniture[0]=[left,top,right,bottom];
}
function floorPlan(){
 const rooms={};
 for(const [id,original] of Object.entries(spec.rooms)){
   const [accent,icon,hint]=decor[id];
   const r=rooms[destination(id)]={name:names[id],dark:id,lit:id,big:2000,accent,icon,hint,
     depth:{yBack:430,hBack:175,yFront:990,hFront:300},mapHidden:original.mapHidden,mapWidth:original.mapWidth,
     start:{x:1000,y:746,face:'back'},floor:[[414,450],[1586,450],[1880,958],[1192,958],[1192,996],[808,996],[808,958],[120,958]],
     furniture:[],blocks:[],spots:[]};
   const block=(x,y,w,h)=>{
     r.blocks.push([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
     r.furniture.push([x,y,x+w,y+h]);
   };
   if(id==='dock'){
     dockBlocks(r);
     // The wall screen has its own approach, between Jo and the side door.
     r.spots.push({id:'rescue_monitor',name:'monitor',words:['screen','computer'],
       box:[1328,250,1616,507],stand:[1464,589],face:'back',text:'Jo’s monitor'});
     const [,y,w,h]=layout.dock.loose;
     r.spots.push({id:'pushed',name:'crate on the floor',words:['crate'],text:'The crate is beside the steps.',
       when:()=>!!s.moved,box:[crateLeft,y,crateLeft+w,y+h],stand:[470,617],face:'front'});
     // Both older layouts had empty floor under the landing gear and Jo.
     // An original save may also have feet where the pushed crate now rests.
     r.formerFloor=s.moved?[{from:1,box:[crateLeft-34,y+6,crateLeft+w+34,y+h+7],
       feet:[470,617],drop:[840,795]}]:[];
     for(const [l,t,right,bottom,feet] of [
       [1158,687,1617,867,[1040,819]], [1224,481,1297,526,[1108,535]]
     ]){
       block(l,t,right-l,bottom-t);
       for(const from of [1,2])r.formerFloor.push({
         from,box:[l-35,t-4,right+35,bottom+5],feet,drop:[1030,902]});
     }
   }
   if(id==='survey')block(1280,731,220,137);
   if(id==='shield')block(1307,731,210,143);
   for(const [key,[x,y,w,h,sx,sy]] of Object.entries(layout[id])){
     if(Object.values(gates).includes(key))continue;
     const label=objName[key]||original.spots.find(p=>p.id===key).name.toLowerCase();
     const p={id:key,name:label,box:[x,y,x+w,y+h],stand:[sx,sy],face:y>610?sx>x?'left':'right':'back',text:label};
     if(id==='dock' && (key==='calib'||key==='jo'))p.face='right';
     const originalLabel=original.spots.find(p=>p.id===key)?.name.toLowerCase();
     if(originalLabel&&label!==originalLabel)p.words=[originalLabel];
     // The name tag is also a target. Leave the rear door and note clear.
     if(key==='jo'){p.box=[1158,168,1326,529];p.words=['pilot']}
     if(key==='curtain')p.words=['curtain','pilot’s seat',"pilot's seat",'pilot seat'];
     if(key==='hop')p.words=['scout','flight map','star','scout’s map'];
     if(key==='fuel')p.words=['gauge','fuel','fuel calculation'];
     if(key==='drones')p.words=['cannon','cannons','lock','cannon lock','play button','weapons coding'];
     if(key==='stack')p.words=['boxes','stack','crates'];
     if(key==='wing'){p.face='right';p.words=['hatch','small door','under the wing'];p.inside='calib'}
     if(key==='mugs')p.examine={under:'The star mug says “Jo”. The one with dots says “Bea”.'};
     if(key==='print')r.spots.unshift(p);else r.spots.push(p);
   }
   const exitList=world.edges[id];
   for(const [dir,edge] of Object.entries(exitList)){
     const {dx,dy,to}=edge.exit;
     const [box,stand,,face]=sill(id,dir);
     const [,enter,walkIn]=sill(to,{north:'south',south:'north',west:'east',east:'west'}[dir]);
     const name=({loose:'crate on the floor',door:'blue door',trail:'footprints'})[gates[edge.id]]||names[to].toLowerCase();
     const spot={id:edge.id,inspectable:!!gates[edge.id],box,stand,face,name,text:'The way is closed.',exit:{to:destination(to),dx,dy,enter,walkIn}};
     if(edge.id==='dock_tunnel')spot.words=['crate','loose crate'];
     // The Dining Hall has open arches. Keep the blue lock, crawl
     // tunnel and ladder on their own story paths.
     if(!gates[edge.id]&&!gates[to+'_'+id])spot.exit.passage=true;
     if(dx && spot.exit.passage && id!=='mess'){
       const east=dx>0;
       const mid=east?1777:223;
       r.doors??={};
       r.doors[dir]={box:[mid-103,270,mid+103,704],arriveAt:stand,
         seam:[[mid,270],[mid,704]],mask:east?
           'polygon(0 0,100% 105px,100% 100%,0 237px)':
           'polygon(0 105px,100% 0,100% 237px,0 100%)'};
       spot.door=dir;
       // Give the floor arrow a fingertip of space without taking taps
       // from the ship, the monitor or the box under the locker.
       spot.box=east?[1540,202,1930,762]:[70,202,460,762];
       spot.hit=(x,y)=>{
         const u=east?2000-x:x;
         return u<=378 || (y>=536 && y<=(id==='dock'?665:720));
       };
     }
     if(dir==='north'){
       r.doors??={};
       r.doors.rear={box:[855,124,1145,450],seam:[[1000,124],[1000,450]],arriveAt:stand};
       spot.door='rear';
     }
     if(dir==='south'&&!gates[edge.id])r.edgeExit=edge.id;
     r.spots.push(spot);
   }
 }
 // A service ladder runs behind the room walls. It is not a corridor on the deck.
 const ladder={
   store:{to:'survey',box:[153,364,339,560],stand:[454,657],face:'left',dy:-1,inside:[1000,693]},
   survey:{to:'store',box:[1280,731,1500,868],stand:[1195,813],face:'right',dy:1,inside:[629,760]}
 };
 for(const [from,{to,box,stand,face,dy,inside}] of Object.entries(ladder)){
   rooms[destination(from)].spots.push({id:from+'_grille',name:'grille',words:['vent','panel'],
     text:'A metal cover with narrow gaps.',inspectable:true,box,stand,face,
     exit:{shortcut:true,to:destination(to),dx:0,dy,enter:ladder[to].stand,walkIn:inside}});
 }
 return {id:'kis-connected-01',layout:3,name:'KIS Station',rooms,start:destination('dock'),roomControls:true,
   get mission(){return (this.tessTrial&&tessReminder())||missionText()},
   get control(){
     if(this.tessTrial&&tessReminder())return tessReminder();
     if(s.room==='survey'&&s.kisQuestion&&!s.kisSalVisit)return 'Sal left a jar here. Tap it if you want to ask about the island.';
     if(s.room==='engine'||s.room==='survey')return engineClue();
     if(s.room==='shield')return shieldClue();
     if(s.room==='weapons')return ammoClue();
     if(s.room==='launch'||s.room==='nav')return nextStep();
     if(s.room==='power')return decor[s.room][2];
     if(S.kisLastPart||shieldCourse.count()||engineCourse.count())return missionText();
     return rescueClue();
   },hint:'Look around.'};
}

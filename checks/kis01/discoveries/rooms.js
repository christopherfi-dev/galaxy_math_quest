// A close-up storyboard. Coordinates below are for the paper model only.
// Use the real room survey to author standing positions and painted doorways.
const names={dock:'Arrival Dock',mess:'Dining Hall',survey:'Survey Room',launch:'Launch Bay',
  engine:'Engine Bay',shield:'Shield Bay',weapons:'Weapons Bay',nav:'Navigation Bay',power:'Power Bay',club:'Trophy Room',tunnel:'Crawl Tunnel',store:'Old Store'};
const jobs={
  calib:['Shield','Shield Calibration','Shield mat','Can you protect all five sides? Share all the tokens equally. How many go on each side?'],
  battle:['Shield','Asteroid Field','Rock screen','Each rock needs one shield cell. How many cells will stop this wave?'],
  grid:['Shield','Energy Grid','Shield sections','One section broke. Share the same cells between the working sections. How many in each now?'],
  core:['Engine Core','Engine Plugs','Engine sockets','Each socket needs a plug of the same shape. How many of each kind do we need?'],
  species:['Engine Core','Heat Scan','Cooling pipes','Make a bar for each pipe. Which one needs the most water? How many more drops than the one that needs the least?'],
  starmap:['Engine Core','Star Map','Practice sky','Paint a sky with all four kinds of stars. Draw a route past at least 10 stars. How much cooling will the engine need?'],
  drones:['Weapons','Weapons Coding','Practice cannon lock','Light every odd number. What sign appears on the lock?'],
  racks:['Weapons','Ammo Count','Supply racks','The cannons fire in pairs. Which racks need a spare?'],
  target:['Weapons','Target Practice','Target wall','Add each hit to your score. Stop on an even number from 32 to 40. Both ends count.'],
  fuel:['Navigation','Fuel Calculation','Fuel gauge','Try all five routes. Which one leaves the most fuel when you land?'],
  hop:['Navigation','Coordinate Plotting','Flight map','Follow the moves for each day. Mark where you stop. Where is the hidden star?'],
  cargo:['Navigation','Cargo Load','Cargo trolley','Pack 7 crates. Take both starred crates. The lift needs exactly 30 tons.'],
  board:['Power','Circuit Connection','Wire board','Look at the number. Connect one wire for each place. Try both boards.'],
  alloc:['Power','Power Allocation','Partner bench','You have 4,460 units. Work together. Can you give each system exactly what it needs?'],
  blocks:['Power','Emergency Power','Spare cells','How much spare power is here? Send just what life support needs.']
};
// Spot, accessible description, picture, x, y, w, h. No answer labels on the drawing.
const views={
  dock:[['locker','Locker','locker',12,40,89,180],['stack','Crates','stack',125,53,157,157],
    ['loose','Loose crate','loose',288,176,98,93],
    ['note','Scrap of paper','note',46,187,91,94],['calib','Ship and mat','ship',394,133,127,114],
    ['jo','Jo','jo',500,69,112,179]],
  mess:[['fridge','Fridge','fridge',12,20,141,234],['bea','Bea','bea',161,51,134,198],
    ['mugs','Mugs','mugs',313,49,180,102],['mine','Small parcel','mine',345,154,108,106],['photo','Photo','photo',504,55,99,102]],
  survey:[['kit','Kit','kit',24,23,182,222],['parcel','Lunch','parcel',168,168,130,94],
    ['sample','Sealed jar','sample',323,116,94,135],['starmap','Practice sky','sky',441,63,156,185]],
  launch:[['radio','Radio','radio',14,133,99,103],['console','Flight desk','console',121,67,170,171],['drones','Practice cannon lock','lock',314,96,113,141],['door','Blue door','door',454,20,142,222]],
  nav:[['hop','Flight map','sky',23,28,147,128],['drawer','Drawer','drawer',19,165,157,87],
    ['fuel','Fuel gauge','gauge',211,82,130,166],['cargo','Trolley','cart',367,80,228,173]],
  shield:[['battle','Rock screen','rocks',32,36,206,125],['poster','Poster','poster',263,23,97,133],['grid','Shield sections','grid',384,57,185,100],
    ['grate','Floor grate','grate',116,169,207,105],['well','Dark well','well',324,169,174,105]],
  engine:[['core','Engine sockets','sockets',22,65,182,177],['tools','Toolbox','tools',227,151,165,99],['species','Cooling pipes','pipes',416,46,174,194]],
  weapons:[['racks','Supply counter','racks',20,72,204,178],['model','Model ship','ship',241,135,144,113],['target','Target wall','target',416,53,174,174]],
  tunnel:[['lamp','Lamp','lamp',58,50,110,158],['pipe','Hose','pipe',229,80,155,154],['trail','Footprints','trail',418,134,152,115]],
  store:[['chest','Chest','chest',19,139,143,109],['curtain','Curtain','curtain',187,34,259,220],
    ['cable','Cable','pipe',469,131,110,116],['print','Small photograph','print',307,88,113,104]],
  club:[['cups','Trophies','cups',18,51,183,173],['frame','Old photo','frame',231,33,171,153],['shore','Trip photo','shore',431,26,134,125],['lost','On the floor','lost',454,181,99,99]],
  power:[['board','Wire board','grid',27,63,187,165],['alloc','Partner bench','blocks',242,99,154,145],['blocks','Spare cells','cells',437,56,151,184]]
};
const labels={magnet:'Magnet',mustard:'Mustard',string:'String',card:'Key card',chart:'Star chart',badge:'Badge',copy:'Photo copy',key:'Steel key',keepsake:'Moon card'};
function definition(){
 const rooms={};
 const items={locker:'magnet',fridge:'mustard',parcel:'string',grate:'card',drawer:'chart',well:'key',lost:'keepsake',chest:'badge',print:'copy'};
 for(const [id,name] of Object.entries(names)){
   const spots=views[id].map(([key,name,art,x,y,w,h])=>{
     const item=items[key];
     const spot={id:key,name,box:[x,y,x+w,y+h],stand:[x+w/2,420],text:name};
     if(item)Object.assign(spot,{item,label:labels[item],empty:'Empty.'});
     if(key==='fridge'||key==='lost')Object.assign(spot,{movable:true,picture:item});
     if(key==='jo')spot.recipient={name:'Jo',sprite:'pilot',base:[530,250],hand:[524,200],ratio:1,accepts:['keepsake']};
     if(key==='kit')spot.recipient={name:'Kit',sprite:'cadet',base:[130,250],hand:[140,200],ratio:1,accepts:['mustard']};
     return spot;
   });
   rooms[id]={name,start:{x:310,y:400},floor:[[0,0],[620,0],[620,510],[0,510]],depth:{yBack:0,yFront:510,hBack:50,hFront:60},blocks:[],furniture:[],spots};
 }
 rooms.nav.mapWidth=2;rooms.club.mapHidden=rooms.tunnel.mapHidden=rooms.store.mapHidden=true;
 function link(a,b,dx,dy){
   function one(from,to,x,y){
     const enter=[310-x*280,260-y*225];
     rooms[from].spots.push({id:from+'_'+to,name:names[to],stand:[620-enter[0],520-enter[1]],box:[1,1,25,25],
       exit:{to,dx:x,dy:y,enter,walkIn:[enter[0]+20*x,enter[1]+20*y]}});
   }
   one(a,b,dx,dy);one(b,a,-dx,-dy);
 }
 for(const [a,b] of [['engine','mess'],['mess','survey'],['survey','launch'],['shield','dock'],['dock','nav']])link(a,b,1,0);
 for(const [a,b] of [['engine','shield'],['shield','weapons'],['mess','dock'],['launch','nav'],['nav','power']])link(a,b,0,1);
 link('dock','tunnel',0,1);link('tunnel','store',0,1);
 link('launch','club',1,0);
 rooms.launch.spots.find(s=>s.id==='launch_club').requires='key';
 rooms.launch.spots.find(s=>s.id==='launch_club').text='The door is locked.';
 return {id:'kis-lunch-study',rooms,start:'dock'};
}

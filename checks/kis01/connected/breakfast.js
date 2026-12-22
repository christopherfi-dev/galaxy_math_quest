// Private art trial. All geometry uses the 2000 x 1125 Tally stage.
// The wall reaches further in than in the temporary shell. Keep the boots
// just inside the visible angled seam. Reserve the near right for the booth.
function breakfastPlan(){
 layout.mess={
  fridge:[474,170,160,298,562,557],bea:[648,150,158,234,742,564],
  mine:[852,279,143,139,925,560],mugs:[1010,293,324,124,1134,557],
  photo:[1350,200,148,173,1422,559]
 };
 cast.mess.x=1192;
 if(roomArt.sizes)Object.assign(layout.survey,{
   kit:[415,220,205,246,614,552],parcel:[707,230,145,127,777,553],sample:[998,222,100,136,1050,548]
 });
 const spec=floorPlan(), r=spec.rooms.ks_mess;
 if(roomArt.sizes){
   // The study started at breakfast. The complete game starts at the dock.
   // A previous save can have a player standing under the booth or inside
   // one of the angled walls. Only the displaced parts of this room move.
   spec.layout=4;
   for(const spot of spec.rooms.ks_survey.spots){
     if(spot.id==='parcel')spot.box=[626,228,906,456];
     if(spot.id==='sample')spot.box=[907,220,1200,456];
   }
   r.formerFloor=[1,2,3].flatMap(from=>[
     [0,0,2000,482],[0,0,540,720],[1460,0,2000,720],
     [0,720,365,1125],[1635,720,2000,1125],[1304,766,2000,1125],
     [0,910,855,1125],[1145,910,2000,1125]
   ].map(box=>({from,box,feet:[1000,840],drop:[960,810]})));
 }else spec.start='ks_mess';
 r.start={x:1000,y:840,face:'back'};
 r.floor=[[512,473],[1488,473],[1782,914],[1156,914],[1156,999],[844,999],[844,914],[218,914]];
 // A single booth against the near wall. No thin strip behind the seat.
 r.blocks.push([[1374,741],[1610,741],[1790,923],[1374,923]]);
 r.furniture.push([1374,741,1626,925]);
 // The counter face belongs to whichever object is directly above it.
 for(const [id,left,right] of [['bea',644,840],['mine',841,1003],['mugs',1004,1344]]){
   const spot=r.spots.find(p=>p.id===id);
   spot.box=[left,spot.box[1],right,464];
 }
 r.spots.push({id:'breakfast',name:'table',words:['toast','tray','bench','breakfast'],
   box:[1370,686,1630,912],stand:[1290,821],face:'right',text:'A breakfast tray.'});
 // Include the painted arch and both jambs. Keep the triangles of
 // walkable floor below the diagonal sills and the adjacent walls free.
 const hole=[[48,371],[68,309],[330,168],[395,195],[412,560],[196,891],[50,833]];
 for (const east of [false,true]){
   const door=r.spots.find(p=>p.id===(east?'mess_survey':'mess_engine'));
   door.box=east?[1588,168,1952,891]:[48,168,412,891];
   door.hit=(x,y)=>{
     if(east)x=2000-x;
     return hole.every(([a,b],i)=>{
       const [c,d]=hole[(i+1)%hole.length];
       return (c-a)*(y-b)>=(d-b)*(x-a);
     });
   };
 }
 return spec;
}
function breakfastVisit(){
 if(selected){selected=null;clearPick();return tSay('That didn’t work on the plate. You still have it.')}
 tSay('Someone took one bite of toast and left the rest on the plate.',[
   ['Look under the table',()=>tSay(s.boot==='found'?'Two boot prints sit side by side in the crumbs under the table.':'You spot a boot print in the crumbs. Right beside it is a tiny sock print!')],
   ['Leave',()=>{}]]);
}
// Provisional furniture. Every foreground object is separate from the painting.
function breakfastArt(place){
 const shadow=(cx,cy,rx,ry)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#112239" opacity=".36"/>';
 const gradient=(id,a,b)=>'<linearGradient id="'+id+'" x2=".2" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const steel='#365779',bronze='#a87644',light='#fff7e5';
 const layer=(key,z,content)=>place(key,...layout.mess[key].slice(0,4),z,content);
 const defs='<defs>'+gradient('mint','#ecfff2','#70bcb7')+gradient('steel','#688ab2','#1d3654')+
  gradient('bread','#ffdc8f','#da8844')+gradient('cream','#fff9ea','#d6c6a9')+'</defs>';
 const yellow=rect(40,46,21,14,'#ffcb45',4)+rect(39,44,23,4,'#e55b33',2)+rect(42,51,17,6,light,1,'none')+circle(50,54,3,bronze,'none');
 layer('fridge',466,defs+shadow(51,100,56,2.5)+rect(7,91,86,9,steel,2)+rect(2,2,96,96,'url(#mint)',8,ink,1.5)+
   rect(6,5,88,89,'#355269',6,steel,1)+rect(11,8,78,10,'#183248',2)+rect(28,11,44,2,ice,1,'none')+
   (s.cold?rect(10,20,80,71,'#cfe8dd',2)+path('M11 20H89V90H81V25H11Z','#8cb2b5','none')+
     rect(19,30,14,10,light,2)+rect(22,26,8,5,blue,1)+rect(66,28,12,12,light,1)+
     (s.taken.mustard?'':yellow)+many(3,i=>'<ellipse cx="'+(28+i*21)+'" cy="78" rx="9" ry="5" fill="'+(i===1?'#95c468':'#ea6946')+'" stroke="#52483b"/>')+
     many(3,i=>rect(10,40+21*i,80,2,white,1,steel,1)):
     rect(8,19,84,74,'url(#mint)',4,steel,1.5)+path('M13 24H86M14 26V84','none','#ffffff',1.5)+
     rect(19,71,62,9,steel,3)+rect(21,70,58,7,'#ffaa52',3)+many(5,i=>rect(23+i*11,86,6,2,steel,1,'none'))+
     '<g transform="translate(28 30) scale(.48 .26)">'+path('M50 6Q81 28 69 65H31Q21 30 50 6Z',light)+circle(50,36,10,steel)+path('M31 45L14 68L33 62M69 45L86 68L67 62M40 67L50 90L60 67','#e68048')+'</g>'));
 // An adult seen above the counter. The cap clears the left side of the sunrise.
 layer('bea',411,rect(15,57,70,42,light,14)+rect(29,56,41,44,'#208a81')+
    rect(41,47,18,17,'#8f5038',6)+many(5,i=>circle(22+14*i,38,14,'#abbec8'))+
    rect(18,17,64,37,'#97543c',17)+path('M22 36Q20 52 46 54Q78 56 80 37Q72 50 55 50Q30 51 22 36','#7c3c31','none')+
    circle(35,35,3,ink)+circle(65,35,3,ink)+path('M41 43Q50 49 59 43','none',ink,1.8)+
    many(6,i=>circle(17+13*i,23+Math.abs(2.5-i)*2,7,'#e1e2dc','#3d5764',1))+
    rect(11,3,77,17,'#228d87',9)+rect(15,15,70,7,'#74d9c7',3)+
    rect(35,77,30,12,'#74d9c7',2));
 place('counter',643,367,701,98,460,shadow(50,99,52,5)+rect(2,15,96,82,'url(#steel)',4,ink,.7)+
   rect(3,20,94,66,'url(#cream)',3,ink,.5)+many(4,i=>rect(5+i*23,37,21,36,'#f4e6cc',2,bronze,.3))+
   path('M3 0H97L100 18V27H0V18Z','#df9c50',ink,.55)+path('M3 0H97L100 15H0Z',light,bronze,.5)+
   many(3,i=>rect(43+i*5,50,3,8,'#376480',1,'none')));
 // One common tabletop baseline (y=378) for the four crew mugs and the parcel.
 layer('mugs',464,many(4,i=>'<g transform="translate('+(3+i*24)+' 18) scale(.24 .57)">'+mug(['Star','Stripe','Moon','Dots'][i])+'</g>'));
 layer('mine',465,s.mug?at(12,5,.76,mug(s.mug,s.full)):rect(11,13,69,58,light,7)+circle(82,42,12,'none',light,7)+
   rect(10,35,72,14,red,1)+rect(40,13,10,58,red,1)+path('M44 13C7 -6 38 -8 45 10C60 -6 79 2 47 13',red));
 // Kit's island is separate from the crew photo found elsewhere.
 layer('photo',374,shadow(54,96,49,4)+rect(2,4,98,96,steel,3)+at(0,0,.96,art('photo',s)));
 // The booth and tray are distinct so the plate can change later.
 place('breakfast',1370,686,260,224,910,shadow(54,93,53,7)+
   rect(7,3,81,32,'url(#steel)',8)+rect(11,6,73,25,'#54a8ab',6)+
   path('M11 35H87L96 89H9Z','url(#steel)')+rect(15,76,80,20,'#304359',5)+
   rect(10,67,87,23,'#286378',6)+rect(10,65,87,15,'#7ac9bd',5)+
   path('M6 28H87L99 56V63H1L0 54Z','#b98447')+path('M6 25H87L99 54H0Z','url(#cream)')+
   path('M10 28H83L92 50H5Z','#eac598',bronze,1));
 place('tray',1422,751,141,52,911,shadow(50,57,51,44)+
   '<ellipse cx="50" cy="48" rx="49" ry="45" fill="#f8faf9" stroke="#274662" stroke-width="3"/>'+
   '<ellipse cx="50" cy="48" rx="40" ry="35" fill="#e0e3df" stroke="#5a919e" stroke-width="3"/>'+
   path('M22 62L29 26Q33 2 51 16L66 26Q55 38 65 44Q58 56 71 58L64 82Z','url(#bread)','#813e17',3)+
   path('M35 39L49 33L55 51L40 59Z','#ffe997','none'));
}

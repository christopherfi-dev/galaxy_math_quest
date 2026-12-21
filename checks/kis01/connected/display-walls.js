// The illuminated cases are fixed to the unused side walls. Each whole case
// opens one comparison. Its four illustrations aren't separate controls.
const displaySystems={
 engine:'Engine Core',nav:'Navigation',shield:'Shield',weapons:'Weapons',power:'Power'
};
const displayOnRight=room=>room==='nav'||room==='power';
function installDisplayWalls(plan){
 for(const [room,system] of Object.entries(displaySystems)){
   const right=displayOnRight(room);
   const name=system.toLowerCase()+' display';
   // Keep the lower edge above the repair robot's padded tap area in Shield.
   plan.rooms[destination(room)].spots.push({
     id:'display_'+room,name,words:['display','wall display','parts display','pictures'],
     box:right?[1668,186,1984,608]:[16,186,332,608],
     stand:[right?1600:400,628],face:right?'right':'left',
     text:'Four versions of the '+system+'.'
   });
 }
}
function displayWall(room){
 const system=displaySystems[room];
 if(!system)return '';
 const right=displayOnRight(room);
 // Both walls use the same bevels and rails in reflected perspective.
 // Keep the pictures upright and red through gold in reading order.
 const side=body=>right?'<g transform="translate(2000 0) scale(-1 1)">'+body+'</g>':body;
 const frame='M24 267Q24 248 44 244L299 193Q319 189 320 212L326 402Q327 425 307 437L54 592Q24 610 24 578Z';
 const glass='M44 284Q44 266 61 262L289 213Q303 210 304 225L309 395Q310 410 295 419L63 554Q44 565 44 543Z';
 let out=side(
   path(frame,'url(#rim)','#08172b',10)+
   path('M31 281V267Q31 253 48 250L296 200','none','#d0f3fd',5)+
   path(glass,'url(#window)','#102035',9)+
   path('M45 540L45 285Q45 267 62 263L288 214','none','#49728b',5)+
   path('M185 241L188 480M48 401L305 300','none','#061932',8)+
   path('M188 240L191 476M51 405L305 304','none','#315575',3)+
   path('M91 245L252 212M93 553L260 453','none',ink,13)+
   path('M91 245L252 212M93 553L260 453','none',ice,7)+
   path('M92 244L251 211','none','#efffff',3)+
   [[45,256],[307,204],[316,413],[44,576]].map(([x,y])=>
     circle(x,y,6,'#466582',ink,3)+path('M'+(x-2)+' '+y+'l4 -2','none',white,2)).join('')
 );
 // The nearer pair is larger. Each shelf follows its own vanishing line.
 const slots=[[114,313,118,-.28],[247,270,98,-.28],[115,449,122,-.45],[249,383,104,-.45]];
 for(let i=0;i<slots.length;i++){
   const [u,y,size,slope]=slots[right?(i^1):i];
   const colour=PTIER[i][1], x=right?2000-u:u;
   const picture=exhibitIcon(system,i).replace('<svg ','<svg x="-50" y="-50" width="100" height="100" ');
   out+='<g transform="translate('+x+' '+y+') scale('+(size/100)+') matrix(1 '+(right?-slope:slope)+' 0 1 0 0)">'+
     '<g opacity=".13">'+circle(0,0,46,colour,'none')+'</g>'+
     path('M-26 44H26','none',colour,4)+picture+'</g>';
 }
 return out;
}

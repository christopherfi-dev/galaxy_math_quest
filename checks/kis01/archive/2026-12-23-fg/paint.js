// Use each return at its own aspect ratio. The contact line stays fixed
// when a cupboard, chest, drain or curtain changes state.
function paintFG(id,key,place,x,y,w,h){
 const image=(tile,X=x,Y=y,W=w,H=h,z=Y+H,shadow=false,extra='')=>{
   place(key,X,Y,W,H,z,(shadow?'<ellipse cx="50" cy="96" rx="49" ry="6" opacity=".38" fill="#0a2036"/>':'')+
     stamp(tile,0,0,100,100,W/H)+extra);
   return true;
 };
 switch(key){
   case 'stack':return true;
   case 'locker':{
     // Both sprites include their own feet. Anchor the enamel crescent
     // to the solid lower panel, clear of the vents, lock and handle.
     const badge='<g transform="translate(50,79) scale(1,.625)">'+
       path('M-4 -14 A15 15 0 1 0 14 4 A14 14 0 0 1 -4 -14Z','#ffdb61','#493b20',1.6)+'</g>';
     return image(s.open?'C5_6':'C5_5',x,y,w,h,y+h,true,!s.open?badge+pipPad():
       (!s.taken.magnet?stamp('A2_1',33,34,34,23,w/h):'')+
       (!s.taken.pippass?'<g transform="translate(25 68) scale(.50 .22)">'+passArt()+'</g>':''));
   }
   case 'poster':{
     if(!s.turned&&!s.light){
       // Tuck the whole sheet onto the left wall, short of the corner.
       place(key,x,y,w,h,420,stamp('G4_1',0,0,100,100,w/h));
       return true;
     }
     // One continuous wall plane in both states, including paper and switch.
     const fold='<svg width="100" height="23" viewBox="0 0 100 23" overflow="hidden" preserveAspectRatio="none">'+
       stamp('G4_1',0,0,100,100,w/h)+'</svg>'+
       path('M1 19L98 21L95 27L5 26Z','#ece5d0','#423956',1);
     const rocker=stamp('G4_2',13,34,74,53,w/h);
     place('poster',x,y,w,h,421,fold+(s.light?
       '<g transform="rotate(180 50 60.5)">'+rocker+'</g>'+circle(50,50,4,'#50edc1',ink,1):rocker));
     return true;
   }
   case 'grate':return image('G4_3',x,y,w,h,2,false,s.up&&!s.taken.card?stamp('A2_2',20,0,64,90,w/h):'');
   case 'well':return image('G4_4',x,y,w,h,2,false,s.raised&&!s.taken.key?stamp('A2_3',15,0,70,96,w/h):'');
   case 'lamp':return image('G5_1',x,y,w,h,400,false,'<ellipse cx="54" cy="58" rx="19" ry="16" fill="#fff5b5" opacity=".55"/>');
   case 'pipe':return image('G5_2',1238,184,225,170,415,true);
   case 'trail':
     for(let i=0;i<5;++i)place('print'+i,1020+(i%2?-47:32)-i*10,689+48*i,40+i*4,58+i*5,2,
        '<g transform="rotate('+(i%2?170:191)+' 50 50)" opacity=".82">'+stamp('G5_3',0,0,100,100,.68)+'</g>');
     return true;
   case 'cable':return image('G6_6',x,y,w,h,y+h,true);
   case 'chest':{
     const offset=s.chest?47:0;
     return image(s.chest?'G6_2':'G6_1',x,y-offset,w,h+offset,y+h,true,
       s.chest&&!s.taken.badge?stamp('G6_3',29,43,39,18):'');
   }
   case 'curtain':{
     const scene='<rect x="5" y="4" width="90" height="94" fill="#193447"/>'+
       circle(50,46,33,'#3987af','#85c4dc',2)+path('M22 40L40 21L52 34L39 43L48 59L37 72Z','#62b6ac','none')+
       stamp('A3_1',16,43,35,53)+stamp('A3_1',49,43,35,53)+stamp('A3_3',21,59,19,19);
     place(key,x,y,w,h,y+h,(s.curtain?scene:'')+stamp(s.curtain?'G6_5':'G6_4',0,0,100,100,w/h));
     return true;
   }
   case 'print':
     if(s.curtain)place(key,x,y,w,h,510,'<g transform="rotate(6 50 50)">'+albumStill('B3')+'</g>');
     return true;
 }
 return false;
}
function drawFittings(id,place){
 if(id==='shield'){
   const panel='<g transform="scale(.89 1)">'+shieldCase()+'</g>';
   place('shield-display',0,0,2000,1125,392,'<svg viewBox="0 0 2000 1125" width="100" height="100" preserveAspectRatio="none">'+panel+'</svg>');
 }
 if(id!=='dock')return;
 place('glass',864,128,272,175,30,'<g fill="#effaff" opacity=".19"><path d="M28 0H38L6 69H0V60Z M41 0H44L12 69H9Z M89 0H94L63 69H58Z"/></g>');
 place('wing',1366,762,81,56,925,'<g transform="rotate(6 50 50)">'+stamp(s.wingOpen?'F2_5':'F2_4',0,0,100,100,124/91)+
    (s.wingOpen&&!s.taken.wrench?stamp('C5_3',15,10,70,77,124/91):'')+'</g>');
 place('dockvent',458,104,142,88,406,stamp(s.ventOpen?'F3_2':'F3_1',0,0,100,100,157/98)+
    (s.ventOpen&&!s.taken.ventchip?stamp('F3_3',16,10,68,70,157/98):''));
}
// On G1 the left wall recedes downwards at the ceiling and upwards
// at the bottom rail. Fit the case inside both seams. Keep the four
// existing exhibit models and their reading order.
function shieldCase(){
 const frame='M54 173L292 230Q303 233 304 245L315 389Q316 400 306 410L69 637Q47 657 46 630L36 194Q35 168 54 173Z';
 const glass='M55 198L287 249L297 399L65 603Z';
 let casework=path(frame,'#49657d','#12253a',8)+
    path('M41 195Q40 174 55 179L293 236','none','#c6d8e3',6)+
    path(glass,'#112841','#0c1a2a',8)+
    path('M61 423L292 322M197 231L207 479','none','#05172c',9)+
    path('M62 426L293 325M201 232L211 475','none','#5b7186',3);
 const corners=[[51,188],[292,241],[304,397],[59,621]];
 for(const [x,y] of corners)casework+=circle(x,y,5,'#a3b6c4','#223849',2);
 const slots=[[125,303,126,-.09],[247,276,90,-.09],[132,464,119,-.64],[255,388,84,-.64]];
 for(const [i,[x,y,n,slope]] of slots.entries()){
   const picture=exhibitIcon(displaySystems.shield,i).replace('<svg ','<svg x="-50" y="-50" width="100" height="100" ');
   casework+='<g transform="translate('+x+' '+y+') scale('+n/100+') matrix(1 '+slope+' 0 1 0 0)">'+
      path('M-26 44H26','none',PTIER[i][1],4)+picture+'</g>';
 }
 return casework;
}

// Use the real source ratio even when the parent is a stretched 100-unit SVG.
// Anchor to the shelf or floor. An empty string means a prop has left the room.
function stamp(key,x=0,y=0,w=100,h=100,aspect=1){
 const [pw,ph]=roomArt.sizes[key],scale=Math.min(w*aspect/pw,h/ph);
 const dw=scale*pw/aspect,dh=scale*ph;
 return '<image data-tile="'+key+'" preserveAspectRatio="none" x="'+(x+(w-dw)/2)+'" y="'+(y+h-dh)+'" width="'+dw+'" height="'+dh+'" href="'+roomArt[key]+'"/>';
}
function storyProp(type,s){
 const t=s.taken||{};
 switch(type){
 case 'photo':return albumStill('A7');
 case 'shore':return albumStill('B2',path('M1076 797Q1152 776 1163 700L1200 718V800Z','#885232','none'));
 case 'frame':return albumStill('C4');
 case 'note':return stamp('A2_6')+path('M24 34L78 34M23 48H68M23 62H76','none','#785833',3);
 case 'locker':return stamp(s.open?'C5_6':'C5_5',0,0,100,100,155/214)+
   (s.open&&!t.magnet?stamp('A2_1',32,35,36,25,155/214):'');
 case 'stack':{
   const rows=s.stackRows||3,across=s.stackAcross||3;
   const w=Math.min(100/across,108/rows),h=w*.916;
   return many(rows*across,i=>stamp('C5_4',(100-w*across)/2+w*(i%across),100-h*(rows-Math.floor(i/across)),w,h+.15));
 }
 case 'lost':return t.keepsake?'':stamp('A2_5');
 case 'radio':return stamp('C5_2');
 case 'cups':return stamp('A2_4',18,0,64,100,358/266);
 case 'kit':return stamp(s.unwrapped?'A4_2':'B4_3',0,0,100,100,205/246);
 case 'parcel':return s.unwrapped?
    stamp('A1_3',0,18,96,82,190/167)+(s.shared?stamp('Jar',66,2,34,49,190/167):'')+
    (t.string?'':stamp('A1_4',3,2,50,38,190/167)):
    stamp('A1_2',0,0,100,100,190/167)+path('M31 74L48 58L68 72L56 71L50 79L44 72Z','none','#58452d',1.5);
 case 'sample':return stamp('A1_5',0,0,100,100,186/253)+(s.tilted?many(11,i=>circle(23+41*i%53,41+31*i%43,3.5,'#4d8e47','#2a6b48',1)):'');
 case 'well':return rect(0,0,100,100,ink,8,blue,4)+path('M6 2L32 68H73L94 2M32 68L4 97M73 68L94 97','none','#3e5770',3)+
   (t.key?'':s.raised?stamp('A2_3',10,0,75,89,210/146):stamp('A2_3',31,24,38,40,210/146));
 case 'grate':return rect(0,0,100,100,ink,9,blue,4)+(!s.up?stamp('A2_2',22,23,56,60,245/119):'')+
   many(7,i=>rect(5+i*14,0,4,100,'#839dab',1,'none'))+(s.up&&!t.card?stamp('A2_2',20,0,64,96,245/119):'');
 case 'curtain':if(s.curtain)return rect(1,2,98,96,'#183954',7)+circle(40,30,18,'#3679ac','#b5e1ee',1)+
   stamp('A3_1',4,38,42,58)+stamp('A3_1',52,38,42,58)+stamp('A3_3',7,40,34,39);
 }
}

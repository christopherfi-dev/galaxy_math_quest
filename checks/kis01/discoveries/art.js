// All the pictures are drawn in local coordinates. A change in the story
// changes the picture on the table, even after a reload.
const ink='#0c2439',ice='#7fece3',sun='#ffcd66',paper='#ffefd0',blue='#618ba8',red='#ff8058',white='#e1f3ff';
const rect=(x,y,w,h,fill,r=5,line=ink,l=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+line+'" stroke-width="'+l+'"/>';
const circle=(x,y,r,fill,line=ink,l=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+line+'" stroke-width="'+l+'"/>';
const path=(d,fill='none',line=ink,l=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+line+'" stroke-width="'+l+'" stroke-linejoin="round" stroke-linecap="round"/>';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const at=(x,y,s,symbol)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+symbol+'</g>';
const label=(x,y,t,size=15,col=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+col+'" font-size="'+size+'" font-weight="800">'+t+'</text>';
const svg=(a,w=100,h=100)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none">'+a+'</svg>';
function wall(id){
 if(['tunnel','store'].includes(id))return svg(rect(0,0,620,290,'#142339')+
   many(9,i=>rect(i*76-15,-4,72,225,'#31516b',8))+rect(-3,207,630,90,'#456070')+
   path('M0 35H620M0 196H620M0 258H620','none','#152c42',6)+rect(177,5,263,17,'#ffda8d',9),620,290);
 const hue={dock:'#2f6589',mess:'#37857b',survey:'#286575',nav:'#255278',launch:'#435487',shield:'#31546e',engine:'#804c46',weapons:'#814654',power:'#386552'}[id];
 return svg('<defs><linearGradient id="light" x2="0" y2="1"><stop stop-color="'+hue+'"/><stop offset="1" stop-color="#142e48"/></linearGradient></defs>'+
 rect(0,0,620,290,'url(#light)',0)+rect(67,-20,486,164,blue,32,ink,6)+rect(79,-15,462,145,'#0b203a',24,ink,4)+
 many(34,i=>circle(94+i*151%436,7+i*37%110,i%3===0?2:1,white,'none'))+
 path('M131 129Q244 8 452 129','#367caf','#85e3ed',5)+path('M171 119L203 95L251 86L271 104L265 115L305 129H171Z','#5bb1a4','none')+
 path('M0 175H620V290H0Z','#37536a')+path('M0 175H620M0 262H620M140 175L24 290M480 175L596 290','none','#1c354a',5)+
 path('M0 180H620M0 267H620','none','#6e8798',2)+rect(0,0,620,9,'#162e44',0)+rect(212,0,196,7,ice,3),620,290);
}
const jar=rect(24,28,52,59,sun,12)+rect(27,18,46,13,red)+rect(24,43,52,27,paper)+label(50,62,'M',18);
const string=path('M6 62C28 10 69 89 81 46S11 33 33 60S88 44 99 68','none','#46dff7',5);
const card=rect(18,19,66,73,ice)+circle(51,18,12,'none',white,6)+rect(26,49,50,13,ink)+circle(65,77,5,sun);
const magnet=path('M20 18V56A30 30 0 0 0 80 56V18','none',red,22)+path('M20 12V31M80 12V31','none',white,21)+circle(50,98,6,'none',white,4);
const sky=rect(1,3,98,92,blue)+rect(7,9,86,74,ink)+many(18,i=>circle(13+41*i%75,16+19*i%64,1+i%3,[sun,white,red,ice][i%4],'none'))+path('M13 16L54 35L20 54L61 73','none',white,1)+circle(48,89,3,ice);
function art(type,s){
 if(typeof storyProp==='function'){
   const asset=storyProp(type,s);
   if(asset!==undefined)return asset;
 }
 const {taken:t}=s;
 const shelf=(body)=>rect(2,3,96,96,blue,8)+rect(10,9,80,81,ink)+body+path('M12 52H88M12 85H88','none',white,2);
 const bolt=(x,y)=>circle(x,y,10,'#29465e',white)+path('M'+(x-4)+' '+y+'h8','none',sun,3);
 switch(type){
 case 'door':return rect(3,0,94,100,blue)+rect(11,6,78,94,s.unlocked?ink:'#174771')+(s.unlocked?at(21,30,.6,art('cups',s)):circle(50,30,19,ink,ice,3)+path('M42 20H58L55 30L50 33V38H55H45H50V33L45 30Z',sun)+circle(75,60,7,sun)+circle(75,60,2,ink));
 case 'jo':return rect(13,54,75,45,'#e1e7f2',15)+path('M29 57L54 86L69 57Z',blue)+circle(30,78,10,red)+label(30,83,'★',15,paper)+rect(19,7,62,53,'#643e31',21)+rect(23,20,54,42,'#b56949',18)+circle(38,40,3,ink)+circle(62,40,3,ink)+path('M43 50Q50 55 57 50')+path('M12 26L21 6H81L89 26Z','#1e4159')+rect(11,22,78,6,sun)+label(50,21,'★',16,sun);
 case 'well':return rect(0,0,100,100,ink,8,blue,4)+path('M6 2L32 68H73L94 2M32 68L4 97M73 68L95 97','none','#3e5770',3)+(t.key?'':at(s.raised?8:28,s.raised?6:31,s.raised?.87:.48,circle(27,42,18,'none',paper,7)+path('M47 42H88V61M70 42V56','none',paper,9)));
 case 'cups':return rect(0,84,100,14,'#ab6e47')+many(3,i=>at(1+i*33,i===1?13:38,.34,path('M11 10H82L72 80L49 96V116H76V135H17V116H42V96L22 80Z',[white,sun,red][i])+label(47,64,'★',42)));
 case 'shore':return rect(0,0,100,100,paper)+rect(7,7,86,85,'#82dbe8')+circle(67,26,13,sun)+path('M7 60L39 24L68 57L93 42V83H7Z','#3d755c')+path('M7 61Q30 70 56 61T93 61V92H7Z','#296dbc')+path('M17 73H45M61 79H77','none',white,3);
 case 'frame':return rect(1,1,98,98,paper)+rect(7,7,86,84,'#585677')+circle(76,25,13,sun)+many(2,i=>at(10+i*39,48,.4,path('M10 0V63H77V87M13 62V88','none',paper,9)))+path('M11 48V25H43V48ZM7 25H48M17 21H38',blue,paper,3)+label(73,70,'★',25,sun);
 case 'lost':return t.keepsake?'':at(10,0,.91,rect(4,1,78,97,sun)+rect(10,8,66,80,'#393375')+circle(47,37,21,paper)+circle(54,30,18,'#393375','none')+label(30,76,'★',19,sun)+label(55,66,'★',12,white));
 case 'locker':return s.open?shelf(t.magnet?'':at(23,17,.49,magnet)):rect(1,1,98,98,'#88a4bd')+rect(9,6,82,87,'#6388a4')+
 many(3,i=>rect(27,12+6*i,45,2,ink,1))+rect(26,38,47,35,ink)+many(9,i=>rect(32+12*(i%3),42+10*Math.floor(i/3),8,6,i===4?sun:white,2,'none'))+rect(12,45,7,17,white);
 case 'note':return '<g transform="rotate(-14 50 50)">'+rect(7,12,85,76,paper,2)+path('M23 33H74M23 47H63M23 61H72','none','#956b44',5)+rect(39,2,18,19,red,3)+'</g>';
 case 'stack':{
   const rows=s.stackRows||3,across=s.stackAcross||3,step=99/Math.max(rows,across);
   const box=rect(1,1,98,98,'#d78b41',6,ink,6)+rect(10,9,80,79,'#975830',5,'#ffe092',6)+path('M14 15L86 85M86 15L14 85','none','#ffcb6d',13);
   return many(rows*across,i=>at((100-step*across)/2+step*(i%across),99-step*(rows-Math.floor(i/across)),step/103,box));
 }
 case 'ship':return rect(5,77,90,17,'#4797b2')+path('M32 55L10 73V48L34 29Z',red)+path('M68 55L90 73V48L66 29Z',red)+path('M30 76Q18 29 50 4Q82 29 70 76Z',paper)+path('M31 34Q37 12 50 4Q63 12 69 34Z',red)+circle(50,49,11,ice,ink,4)+many(5,i=>rect(14+i*15,82,12,7,sun,1));
 case 'fridge':return s.cold?shelf(rect(15,23,12,26,white)+rect(69,19,11,30,ice)+(t.mustard?'':at(28,12,.45,jar))+many(4,i=>circle(24+i*16,74,9,i%2?red:'#9fde9b'))):
 rect(2,1,96,98,'#bbf0e9',10)+path('M3 33H97','none',ink,3)+rect(77,42,9,29,blue)+rect(22,12,23,12,ice)+path('M24 61L36 45L49 65L42 76H27Z',red)+circle(33,62,5,paper);
 case 'mugs':return many(4,i=>at(i*25,34,.24,mug(['Star','Stripe','Moon','Dots'][i])))+rect(0,60,100,10,'#d6955d');
 case 'mine':return (s.mug?at(10,10,.8,mug(s.mug,s.full)):rect(12,16,70,68,paper,9)+rect(12,39,70,16,red)+circle(84,48,11,'none',paper,6))+rect(0,84,100,10,'#d6955d');
 case 'bea':return rect(15,56,70,42,'#e4f3e3',16)+rect(29,63,42,35,'#17887f')+circle(31,40,19,'#c9d9df')+circle(71,40,19,'#c9d9df')+rect(22,16,57,46,'#95553e',15)+circle(38,40,3,ink)+circle(62,40,3,ink)+path('M42 51Q50 57 58 51')+rect(15,6,71,23,'#188982',9)+rect(20,23,60,6,ice)+rect(33,82,34,15,ice);
 case 'loose':return s.moved?rect(0,18,99,70,ink)+many(4,i=>rect(9+i*4,23+i*14,80-i*8,9,s.light?blue:'#203043',1))+at(0,-100,.95,art('loose',{})):rect(3,4,93,92,'#b86b3b')+path('M14 16L85 84M14 84L85 16','none',paper,8)+path('M1 98H99','none',sun,2);
 case 'poster':return s.light?rect(10,12,80,78,blue)+circle(50,45,21,sun)+rect(32,71,36,8,ice):rect(3,0,94,98,paper)+rect(10,6,80,81,'#463271')+many(5,i=>circle(26+31*i%48,18+i*14,7,[sun,red,white,ice,red][i]))+path('M66 96V75H97Z',white);
 case 'lamp':return rect(22,2,57,86,blue)+rect(30,16,42,53,sun)+many(3,i=>rect(24,27+i*16,52,5,ink));
 case 'pipe':return many(3,i=>circle(48,49,41-10*i,'none',i===1?blue:ice,7))+path('M47 72Q62 95 97 85','none',sun,7);
 case 'trail':return many(5,i=>at(1+i*19,56-i*13+i%2*13,.22,
   path('M13 60Q-2 14 23 7Q77 -9 81 35L72 65Z','#e6bd89',ink,5)+
   rect(13,70,57,29,'#e6bd89',7,ink,5)+path('M12 30L43 39L80 32','none','#916d4a',7)));
 case 'chest':return rect(2,17,96,81,'#985934')+rect(2,3,96,42,s.chest?ink:'#c87944')+rect(39,41,22,27,sun)+(s.chest&&!t.badge?label(50,33,'★',29,sun):'');
 case 'curtain':return rect(1,2,98,96,'#25324a')+(s.curtain?path('M9 91V65H37V91M62 91V65H88V91','none',paper,4)+circle(26,45,15,'none',sun,4):many(6,i=>rect(i*16,4,18,91,i%2?'#a14850':'#be5f5a',3)))+rect(0,0,100,5,sun);
 case 'print':return s.curtain?family(false,s):'';
 case 'photo':return rect(1,1,98,98,paper,2)+rect(8,9,84,72,'#4db3cc',1)+path('M19 70L26 41L56 28L76 31L55 43L38 43L42 61Z','#79ae56','#d3df89',4)+circle(49,7,5,red);
 case 'kit':return rect(21,60,61,38,'#ee9656',15)+rect(28,78,44,20,'#e6eef0')+circle(49,68,8,'#bd704d')+
 circle(21,46,8,'#c98357')+circle(79,46,8,'#c98357')+rect(21,14,58,50,'#db9768',20)+
 path('M19 41Q4 2 48 7Q92 0 80 41L69 25Q59 34 38 30L42 23L25 30Z','#2c2535')+
 circle(37,42,3,ink)+circle(62,42,3,ink)+path('M43 53Q50 59 57 53')+path('M25 83H36M62 83H73','none','#3a91a7',4);
 case 'parcel':return s.unwrapped?path('M4 62H90L78 83H14Z',white)+path('M10 58L55 18L82 62Z','#df984c',paper,7)+(s.shared?at(54,9,.48,jar):'')+(t.string?'':at(0,60,.53,string)):
 rect(4,17,92,72,'#ce864e',6)+path('M4 18L49 57L95 18',paper)+path('M5 51H95M50 18V88M50 49C6 14 39 11 50 49C71 5 82 41 50 49','none','#49e8ff',5);
 case 'sample':return rect(9,16,82,80,'#8eddde',14)+rect(14,5,72,20,blue)+many(13,i=>circle(21+41*i%60,41+29*i%45,4,'#49954e'));
 case 'sky':return sky;
 case 'radio':return path('M29 35L12 0','none',white,4)+rect(2,25,96,72,red)+circle(31,61,19,ink)+rect(60,40,28,13,ice)+circle(75,73,9,paper);
 case 'console':return rect(3,2,94,96,blue)+rect(11,10,78,55,ink)+label(41,52,'★',40,sun)+rect(15,76,51,9,ink)+circle(80,81,8,s.scanned?ice:red);
 case 'lock':return path(s.cannon?.open?'M28 50V25A22 20 0 0 1 72 25':'M28 50V25A22 20 0 0 1 72 25V50','none',white,10)+rect(8,37,84,61,sun)+(s.cannon?.open?label(50,84,'V',44):many(9,i=>circle(29+i%3*21,50+18*Math.floor(i/3),5,ink)));
 case 'drawer':return rect(1,1,98,98,blue)+rect(8,11,84,77,s.drawer?ink:'#b57646')+(s.drawer?(t.chart?'':at(23,13,.62,sky)):rect(24,41,52,13,ink));
 case 'gauge':return rect(8,1,84,98,blue)+circle(50,39,30,white)+path('M50 40L68 18','none',red,5)+circle(50,40,5,ink)+rect(21,78,58,10,ice);
 case 'cart':return rect(6,75,88,9,white)+path('M9 75V6H1','none',white,5)+circle(23,90,8,ink)+circle(77,90,8,ink)+(s.loaded?
   rect(17,13,76,53,ink,7,ice,3)+path('M43 27l9 9 13-16','none',ice,5)+label(55,56,'30 t',19,ice):
   many(4,i=>rect(14+40*(i%2),11+32*Math.floor(i/2),38,30,sun)+(i>1?label(33+40*(i%2),64,'★'):'')));
 case 'rocks':return rect(1,1,98,98,ink,6,blue,4)+many(12,i=>circle(15+23*(i%4),20+29*Math.floor(i/4),9,'#d58450',paper,1));
 case 'grid':return rect(0,0,100,100,blue)+many(6,i=>bolt(19+i%3*31,27+45*Math.floor(i/3)));
 case 'grate':return rect(0,0,100,100,ink,9,blue,4)+(!s.up?at(37,27,.58,card):'')+
 many(7,i=>rect(5+i*14,0,4,100,'#839dab',1,'none'))+(s.up&&!t.card?at(31,4,.86,card):'');
 case 'tools':return rect(29,5,42,30,blue)+rect(2,26,96,70,red)+rect(3,47,94,8,ink)+rect(42,42,16,22,white);
 case 'sockets':return circle(50,50,48,blue)+many(6,i=>bolt(50+31*Math.cos(i*1.047),50+31*Math.sin(i*1.047)))+circle(50,50,12,ice);
 case 'pipes':case 'cells':return many(4,i=>rect(2+25*i,2,20,96,ink)+rect(4+25*i,16+10*(i*3%4),16,78-10*(i*3%4),i===2?sun:ice));
 case 'blocks':case 'racks':return rect(0,0,100,100,ink)+many(5,i=>many([3,4,2,4,3][i],j=>rect(5+i*19,77-j*23,13,17,i%2?red:sun,3)));
 case 'target':return many(5,i=>circle(50,50,48-10*i,i%2?white:red));
 }
}
function mug(shape,full=false){
 if(typeof paintedMug==='function')return paintedMug(shape,full);
 const icon={Star:label(40,65,'★',40),Stripe:rect(4,45,70,12,red,0),Moon:circle(38,52,21,ink)+circle(47,45,18,paper,'none'),
 Dots:many(3,i=>circle(20+i*19,52,6,ink)),Fish:path('M12 52Q33 22 54 48L68 35V70L54 56Q33 81 12 52Z',ice)+circle(26,50,3,ink),
 Rocket:path('M37 20L54 46L63 72L37 60L14 72L22 46Z',red)+circle(37,43,6,white),
 Sun:many(8,i=>circle(38+23*Math.cos(.785*i),51+23*Math.sin(.785*i),3,sun))+circle(38,51,14,sun)}[shape];
 return circle(76,54,19,'none',paper,9)+rect(2,14,74,74,paper,12)+icon+
 (full?'<ellipse cx="39" cy="15" rx="34" ry="9" fill="#45d6ec" stroke="#065470" stroke-width="3"/>':'');
}
function family(now,s){
 if(typeof albumPrint==="function")return albumPrint(now);
 const count=now?5:3;
 const faces=now?['#de885b','#bf835c','#95553e','#c58352','#99533d']:['#de885b','#bf835c','#c58352'];
 return rect(0,0,100,100,paper)+rect(5,5,90,86,'#345373')+
 many(count,i=>{
   const x=50+(i-(count-1)/2)*(now?17:26);
   return at(x-9,now?22:19,now?.18:.21,
     circle(50,56,49,white)+circle(50,59,38,faces[i])+circle(37,57,4,ink)+circle(63,57,4,ink)+
     path('M38 72Q50 81 62 72')+(i===0?rect(3,-10,94,44,blue)+rect(92,0,62,15,sun)+rect(0,25,100,12,white):now&&i===2?rect(5,-3,90,35,'#38baa4'):''));})+
 rect(7,70,86,14,'#b47241')+many(4,i=>at(11+i*20,52,.19,mug(['Star','Stripe','Moon','Dots'][i])));
}

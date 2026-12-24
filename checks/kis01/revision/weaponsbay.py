"""Fit the Weapons Bay to Marc's J2 painting, with the practice equipment from J4. Build after enginebay.

No words, sums, cards, finds or save rules change here. The racks, the target lights, Nia's model, the ammo box
and the rusty drone keep every state they had.
"""
from pathlib import Path
import base64, json

from looks import on_wall

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-24-j/textures"
USED = {"J2": ART.parent / "doorways/J2.webp", "J4_1": ART / "Rack_tall.webp", "J4_3": ART / "J4_3.webp", "J4_4": ART / "J4_4.webp"}


def pictures():
    uri = lambda path: "data:image/webp;base64," + base64.b64encode(path.read_bytes()).decode()
    return "Object.assign(roomArt," + json.dumps({k: uri(p) for k, p in USED.items()}) + ");\n"


FIT = r"""function fitWeapons(plan){
 const bay=plan.rooms.ks_weapons,find=id=>bay.spots.find(p=>p.id===id);
 bay.floor=[[512,473],[1488,473],[1816,920],[184,920]];
 // The cadet stops beside each thing, so a child sees it change.
 for(const [id,face] of [['racks','back'],['model','right'],['target','back'],['ammo','left'],['junk','right']])find(id).face=face;
 // Tap the painted frame on the side wall. The wall beside it is only wall.
 const frame=[[34,296],[332,148],[342,432],[40,690]],show=find('display_weapons');
 show.box=[34,148,342,690];show.stand=[462,690];
 show.hit=(x,y)=>frame.every(([a,b],i)=>{
   const [c,d]=frame[(i+1)%frame.length];
   return (c-a)*(y-b)>=(d-b)*(x-a);
 });
 // An older save may have boots or a dropped item where a wall or a new
 // thing stands now. Step them out, level with where they were.
 plan.layout=12;
 bay.formerFloor=[1,2,3,4,5,6,7,8,9,10,11].flatMap(from=>{
   const strips=[[470,440,840,514,655,560],[1160,440,1366,514,1262,560],[222,744,488,842,506,800],[1490,810,1800,914,1466,850],
     [0,0,2000,484,1000,560],[0,906,488,1125,470,870],[488,906,860,1125,820,880],[860,906,1140,1125,1000,880],[1140,906,1480,1125,1180,880],[1480,906,2000,1125,1460,870]];
   for(let y=484;y<906;y+=30){
     const edge=512-(y+30-473)*328/447,floor=Math.min(890,Math.max(500,y+15));
     strips.push([0,y,edge+36,y+30,y>714&&y<844?506:edge+80,floor],[1964-edge,y,2000,y+30,y>780?1466:1920-edge,floor]);
   }
   return strips.map(([l,t,a,b,x,y])=>({from,box:[l,t,a,b],feet:[x,y],drop:[x,y]}));
 });
}
// Five colours of practice shots stand in the rack. The lamps join up once every colour is even.
function ammoRack(){
 return onBoard(448,379,'<ellipse cx="224" cy="376" rx="232" ry="13" fill="#0a2036" opacity=".42"/>'+painted('J4_1',0,0,448,379)+
   rackColours.map(([,fill],i)=>'<g transform="translate('+(52+i*70)+' 0)"><rect x="0" y="118" width="64" height="207" rx="6" fill="#0d2136" opacity=".82"/>'+
     '<rect x="4" y="312" width="56" height="9" rx="3" fill="'+fill+'"/><g transform="translate(0 151)">'+rackCounters(racks.counts[i],racks.add[i],fill)+'</g>'+
     '<path d="M5 124V306" stroke="#d9ecf7" stroke-width="3" opacity=".3"/>'+
     (racks.locked?'':'<rect x="17" y="89" width="30" height="11" rx="5.500" fill="#4a6076" stroke="#22364c" stroke-width="2"/>')+'</g>').join('')+
   (racks.locked?'<rect x="64" y="87" width="320" height="15" rx="7" fill="'+ice+'" stroke="#1d4a5a" stroke-width="2.500"/>':''));
}
// Nine round targets. Lit ones glow gold, or blue once both cannons have their power.
function targetBoard(){
 const lit=!!s.cannonTrial,glow=lit?['#f2fffd','#7be9e2','#2b9fa6']:['#fff8d8','#ffd35e','#d98d1e'];
 return onBoard(200,200,'<defs><linearGradient id="boardFace" x2="0" y2="1"><stop stop-color="#3d5b7c"/><stop offset="1" stop-color="#22384f"/></linearGradient>'+
     '<linearGradient id="boardRim" x2="0" y2="1"><stop stop-color="#e2e9ef"/><stop offset=".5" stop-color="#a9b7c5"/><stop offset="1" stop-color="#7a8ea3"/></linearGradient>'+
     '<radialGradient id="targetLamp" cx=".42" cy=".36"><stop stop-color="'+glow[0]+'"/><stop offset=".5" stop-color="'+glow[1]+'"/><stop offset="1" stop-color="'+glow[2]+'"/></radialGradient></defs>'+
   '<rect x="6" y="8" width="198" height="198" rx="17" fill="#0d2038" opacity=".4"/><rect x="1.500" y="1.500" width="197" height="197" rx="16" fill="url(#boardRim)" stroke="#1d2c44" stroke-width="3"/>'+
   '<rect x="10" y="10" width="180" height="180" rx="10" fill="url(#boardFace)" stroke="#1d2c44" stroke-width="2.500"/>'+
   [0,1].map(i=>'<rect x="'+(28+i*76)+'" y="17" width="68" height="11" rx="5.500" fill="'+(lit?ice:'#54708a')+'" stroke="#14263a" stroke-width="2"/>').join('')+
   Array.from({length:9},(_,i)=>{
     const x=44+56*(i%3),y=57+51*Math.floor(i/3);
     return [1,3,5,7].includes(i)?'<circle cx="'+x+'" cy="'+y+'" r="29" fill="'+glow[1]+'" opacity=".3"/><circle cx="'+x+'" cy="'+y+'" r="21.500" fill="#33261c" stroke="#d6dfe7" stroke-width="3"/><circle cx="'+x+'" cy="'+y+'" r="17" fill="url(#targetLamp)"/>':
       '<g opacity=".78">'+painted('J4_4',x-24,y-24,48,48)+'</g>';
   }).join(''));
}
// Nia's model lies on the turntable. Fire one cannon and it spins, fire both and it points ahead.
function modelTable(){
 const test=modelTest,ready=!!s.cannonTrial,edge='stroke="#1d2c44" stroke-width="2.200" stroke-linejoin="round"';modelTest='';
 const gun=i=>'<g transform="translate('+(62*i)+' 0)"><rect x="13" y="32" width="12" height="29" rx="4" fill="#5b7894" '+edge+'/><rect x="15.500" y="26" width="7" height="10" rx="2" fill="#93a9bd" '+edge+'/>'+
   '<rect x="15.500" y="42" width="7" height="8" rx="2" fill="'+(i===0||ready?ice:'#33475c')+'" stroke="#1d2c44" stroke-width="1.200"/></g>';
 const ship='<path d="M32 52L9 74V52L34 30Z" fill="url(#modelRed)" '+edge+'/><path d="M68 52L91 74V52L66 30Z" fill="url(#modelRed)" '+edge+'/>'+
   '<path d="M37 76H63L59 86H41Z" fill="#5b6f84" '+edge+'/><path d="M31 78Q18 30 50 2Q82 30 69 78Z" fill="url(#modelWhite)" '+edge+'/><path d="M31.500 33Q37 13 50 2Q63 13 68.500 33Q50 40 31.500 33Z" fill="url(#modelRed)" '+edge+'/>'+
   '<ellipse cx="50" cy="51" rx="11" ry="12" fill="#1f4c6d" '+edge+'/><path d="M42 49Q44 42 51 41" fill="none" stroke="#bdf3ff" stroke-width="3.500" stroke-linecap="round"/>'+gun(0)+gun(1);
 const flash=test?'<g class="blast">'+many(test==='both'?2:1,i=>at(19+i*62,25,1,path('M-5 0L0 -20L5 0Z',sun,white,1)))+'</g>':'';
 return onBoard(448,500,'<defs><linearGradient id="modelRed" x2="1"><stop stop-color="#ff8a5c"/><stop offset="1" stop-color="#cf4a30"/></linearGradient>'+
     '<linearGradient id="modelWhite" x2="1"><stop stop-color="#fffdf5"/><stop offset=".6" stop-color="#ece8dc"/><stop offset="1" stop-color="#b9bcc0"/></linearGradient></defs>'+
   '<ellipse cx="224" cy="492" rx="146" ry="18" fill="#0a2036" opacity=".42"/>'+painted('J4_3',0,155,448,345)+
   [0,1].map(i=>'<rect x="'+(142+i*92)+'" y="318" width="72" height="13" rx="6" fill="'+(i===0||ready?ice:'#41566b')+'" stroke="#1d2c44" stroke-width="3"/>').join('')+
   '<ellipse cx="224" cy="248" rx="112" ry="44" fill="#1b2f45" opacity=".34"/><path d="M212 246V206H236V246Z" fill="#8296a9" stroke="#1d2c44" stroke-width="3"/>'+
   '<g transform="translate(59 68) scale(3.300 2.150)"><g class="testHull '+test+'">'+ship+flash+'</g></g>');
}
// The ammo box stands by the wall, with a row of dots along its lid.
function ammoBox(){
 const open=s.taken.fuse,edge='stroke="#1d2c44" stroke-width="3" stroke-linejoin="round"',dots=['#ff615b','#ffd35e','#7de0d6','#74acff','#cca1fd'];
 const row=(y,r)=>dots.map((c,i)=>'<circle cx="'+(48+i*26)+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#1d2c44" stroke-width="2.200"/><path d="M'+(43+i*26)+' '+(y-2)+'q2 -5 6 -4" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".75"/>').join('');
 return onBoard(200,150,'<defs><linearGradient id="ammoLid" x2="0" y2="1"><stop stop-color="#a3c09a"/><stop offset="1" stop-color="#6b8f6c"/></linearGradient>'+
     '<linearGradient id="ammoFace" x2="0" y2="1"><stop stop-color="#5c8160"/><stop offset="1" stop-color="#38573f"/></linearGradient></defs>'+
   '<ellipse cx="100" cy="143" rx="106" ry="11" fill="#0a2036" opacity=".42"/>'+
   (open?'<path d="M14 60L24 8Q25 3 31 3H169Q175 3 176 8L186 60Z" fill="url(#ammoLid)" '+edge+'/><path d="M30 55L37 13H163L170 55Z" fill="#41614a" stroke="#2a4433" stroke-width="2"/>'+
       '<path d="M12 60H188L178 82H22Z" fill="#1b2d3b" '+edge+'/>'+row(68,9.500):
     '<path d="M72 28V17Q72 9 80 9H120Q128 9 128 17V28" fill="none" stroke="#1d2c44" stroke-width="11"/><path d="M72 28V17Q72 9 80 9H120Q128 9 128 17V28" fill="none" stroke="#b7c4cf" stroke-width="5.500"/>'+
       '<path d="M9 66L15 33Q16 27 23 27H177Q184 27 185 33L191 66Z" fill="url(#ammoLid)" '+edge+'/><path d="M26 33H174" stroke="#d8e8cf" stroke-width="3" stroke-linecap="round" opacity=".8"/>'+row(49,9))+
   '<path d="M9 '+(open?78:66)+'H191V134Q191 142 183 142H17Q9 142 9 134Z" fill="url(#ammoFace)" '+edge+'/><path d="M16 '+(open?84:72)+'H184" stroke="#8fb08c" stroke-width="2.500" opacity=".7"/>'+
   [34,146].map(x=>'<rect x="'+x+'" y="'+(open?82:58)+'" width="20" height="26" rx="4" fill="#c3cdd6" '+edge+'/><path d="M'+(x+4)+' '+(open?88:64)+'h12" stroke="#f5f9fc" stroke-width="2.500" stroke-linecap="round"/>').join('')+
   '<path d="M76 '+(open?104:100)+'H124V122H76Z" fill="#31493a" stroke="#1d2c44" stroke-width="2.500"/><path d="M83 '+(open?113:111)+'H117" stroke="#8fb08c" stroke-width="3" stroke-linecap="round"/>');
}
// One bent blade, and rust where the blades should turn.
function rustyDrone(){
 const edge='stroke="#1d2c44" stroke-width="3" stroke-linejoin="round"';
 return onBoard(240,178,'<defs><linearGradient id="droneRust" x2="0" y2="1"><stop stop-color="#d98a58"/><stop offset=".5" stop-color="#b3643e"/><stop offset="1" stop-color="#7d4029"/></linearGradient>'+
     '<linearGradient id="droneBlade" x2="0" y2="1"><stop stop-color="#cf8a55"/><stop offset="1" stop-color="#93502f"/></linearGradient></defs>'+
   '<ellipse cx="120" cy="167" rx="112" ry="12" fill="#0a2036" opacity=".42"/>'+
   '<path d="M78 130L58 163H32M162 130L182 163H208" fill="none" stroke="#1d2c44" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 130L58 163H32M162 130L182 163H208" fill="none" stroke="#7b8b9a" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<path d="M120 74V38" stroke="#1d2c44" stroke-width="16"/><path d="M120 74V38" stroke="#8b99a6" stroke-width="9"/>'+
   '<path d="M112 40Q70 22 22 32Q12 36 20 44Q64 52 112 48Z" fill="url(#droneBlade)" '+edge+'/><path d="M128 40Q156 34 178 12Q192 4 220 16Q226 22 216 26Q196 26 184 36Q160 52 128 48Z" fill="url(#droneBlade)" '+edge+'/>'+
   '<circle cx="120" cy="42" r="14" fill="#f0ab4e" '+edge+'/><path d="M112 40Q115 33 122 33" fill="none" stroke="#ffe5b0" stroke-width="3" stroke-linecap="round"/><path d="M104 46Q110 58 124 57Q134 55 137 46" fill="#8d4526" opacity=".8"/>'+
   '<path d="M52 70H188Q216 70 216 100Q216 140 180 140H60Q24 140 24 100Q24 70 52 70Z" fill="url(#droneRust)" '+edge+'/><path d="M54 77H184" stroke="#f3b98c" stroke-width="4" stroke-linecap="round" opacity=".7"/>'+
   '<rect x="50" y="86" width="140" height="38" rx="17" fill="#223344" '+edge+'/><path d="M78 105h26M136 105h26" stroke="#8a9aa6" stroke-width="8" stroke-linecap="round"/><path d="M62 96Q66 91 74 91H112" fill="none" stroke="#6b8196" stroke-width="3" stroke-linecap="round"/>'+
   '<path d="M30 84L48 92L38 108L26 104ZM196 120L212 112L206 132L190 137Z" fill="#8d4526" opacity=".8"/><path d="M92 129l9 4M112 131h11M150 130l9 -2" stroke="#6e3822" stroke-width="4" stroke-linecap="round"/>'+
   '<circle cx="40" cy="118" r="3.500" fill="#5f6f7e" stroke="#1d2c44" stroke-width="1.500"/><circle cx="201" cy="90" r="3.500" fill="#5f6f7e" stroke="#1d2c44" stroke-width="1.500"/>');
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # The painting replaces the drawn shell, its door, its arrow and the old display.
    patch("engine:'J1',", "engine:'J1',weapons:'J2',")
    patch("!['engine','mess',", "!['weapons','engine','mess',")

    # The racks stand left of the door. Nia's model is by the door, with the target wall on its right.
    patch("weapons:{racks:[415,137,387,253,625,655],model:[1177,232,203,188,1170,651],",
          "weapons:{racks:[494,218,316,267,655,575],model:[1182,290,172,192,1126,566],")
    patch("target:[1396,143,203,208,1490,645]", "target:[1332,121,195,195,1430,570]")
    patch("   case 'core':place(key,x,y,w,h,429,plugBoard());return true;", """   case 'racks':place(key,x,y,w,h,y+h,ammoRack());return true;
   case 'target':place(key,x,y,w,h,429,targetBoard());return true;
   case 'model':place(key,x,y,w,h,y+h,modelTable());return true;
   case 'core':place(key,x,y,w,h,429,plugBoard());return true;""")
    patch("function fitLaunch(plan){", FIT + "function fitLaunch(plan){")
    patch("\nfitEngine(plan);", "\nfitEngine(plan);\nfitWeapons(plan);")

    # The parts display lies along the left wall.
    patch(" if(id==='engine')place('engine-display'", " if(id==='weapons')place('weapons-display',0,0,448,304,392,wideBoard(displaySystems.weapons));\n if(id==='engine')place('engine-display'")
    start = html.index('.fixture[data-prop="shield-display"] {')
    html = html[:start] + on_wall("weapons-display", (0, 0), (448, 304), 42, 328, 308, 676, (0, .06)) + "\n" + html[start:]

    # Nia stands beside her model, clear of its stand.
    patch("weapons:{name:'Nia',look:3,x:1300,", "weapons:{name:'Nia',look:3,x:1390,")

    # The ammo box stands by the left wall, and the drone lies by the right one.
    patch("[339,718,242,182],[681,758]]", "[250,655,200,150],[520,785]]")
    patch("[1386,712,259,192],[1307,785]", "[1524,704,240,178],[1446,850]")
    patch("weapons:[[345,830,577,902],...(s.junk?[]:[[1406,827,1625,898]])]",
          "weapons:[[500,466,806,490],[1190,466,1346,490],[250,768,452,812],...(s.junk?[]:[[1520,836,1770,890]])]")
    patch("junk:droneArt,ammo:()=>boxArt(true)", "junk:rustyDrone,ammo:ammoBox")
    patch("(wall||rid==='engine'?", "(wall||rid==='engine'||rid==='weapons'?")

    marker = "// All supply crates use the same closed C5 sprite."
    patch(marker, "/*WEAPONS-PICTURES*/" + marker)
    return html.replace("/*WEAPONS-PICTURES*/", pictures(), 1)

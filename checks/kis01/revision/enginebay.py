"""Fit the Engine Bay to Marc's J1 painting, with Pip's workshop from J3 and the display frame from J4.

No words, sums, cards, finds or save rules change here. The plug board, the four pipes, the cupboard, the
toolbox and the steaming pipe keep every state they had.
"""
from pathlib import Path
import base64, json

from looks import on_wall

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-24-j/textures"
ROOM = ART.parent / "doorways/J1.webp"
USED = {"J1": None, "J3_1": "J3_1", "J3_2": "J3_2b", "J3_3": "J3_3", "J3_5": "J3_5", "J4_5": "J4_5",
        "Pipes_hot": "Pipes_hot", "Pipes_cool": "Pipes_cool"}


def pictures():
    uri = lambda k: "data:image/webp;base64," + base64.b64encode((ROOM if k == "J1" else ART / f"{USED[k]}.webp").read_bytes()).decode()
    return "Object.assign(roomArt," + json.dumps({k: uri(k) for k in USED}) + ");\n"


FIT = r"""function fitEngine(plan){
 const bay=plan.rooms.ks_engine,find=id=>bay.spots.find(p=>p.id===id);
 bay.floor=[[512,473],[1488,473],[1782,914],[1156,914],[1156,999],[844,999],[844,914],[218,914]];
 // The cadet stops beside each thing, so a child sees it change.
 for(const [id,face] of [['core','back'],['species','back'],['tools','right'],['toolbox','back'],['valve','left']])find(id).face=face;
 // Tap the painted shapes on the side walls. The wall beside them is only wall.
 const inside=(shape,x,y)=>shape.every(([a,b],i)=>{
   const [c,d]=shape[(i+1)%shape.length];
   return (c-a)*(y-b)>=(d-b)*(x-a);
 });
 const arch=[[1576,560],[1608,240],[1665,146],[1934,305],[1954,371],[1950,951],[1895,951],[1804,891]],
   frame=[[36,232],[330,94],[340,366],[40,604]];
 for(const [id,shape,box,stand] of [['engine_mess',arch,[1576,146,1954,951]],['display_engine',frame,[36,94,340,604],[452,652]]]){
   const spot=find(id);
   spot.box=box;spot.hit=(x,y)=>inside(shape,x,y);
   if(stand)spot.stand=stand;
 }
 // An older save may have boots or a dropped item where a wall or a new
 // thing stands now. Step them out, level with where they were.
 plan.layout=11;
 bay.formerFloor=[1,2,3,4,5,6,7,8,9,10].flatMap(from=>{
   const strips=[[690,440,910,514,674,560],[910,440,1150,514,1180,560],[222,790,384,892,450,836],
     [0,0,2000,484,1000,560],[0,906,488,1125,470,880],[488,906,860,1125,820,880],[1140,906,1226,1125,1150,880],[1226,906,2000,1125,1590,870]];
   for(let y=484;y<906;y+=30){
     const edge=512-(y+30-473)*294/441,floor=Math.min(900,Math.max(500,y+15));
     // The steaming pipe stands by the left wall, so step past it too.
     strips.push([0,y,edge+34,y+30,y+30>790?Math.max(450,edge+80):edge+80,floor],[1966-edge,y,2000,y+30,1920-edge,floor]);
   }
   return strips.map(([l,t,a,b,x,y])=>({from,box:[l,t,a,b],feet:[x,y],drop:[x,y]}));
 });
}
const painted=(key,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" href="'+roomArt[key]+'"/>';
const onBoard=(w,h,inside)=>'<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" style="overflow:visible">'+inside+'</svg>';
const wallShade=(w,h)=>'<rect x="6" y="9" width="'+w+'" height="'+h+'" rx="24" fill="#10233d" opacity=".32"/>';
// Every plug a child has fitted shows on the board. The lamp above them is the test light.
function plugBoard(){
 const {filled}=GMQPlugs.result(plugs);
 return onBoard(448,409,wallShade(446,408)+painted('J3_3',0,0,448,409)+
   '<rect x="156" y="42" width="136" height="17" rx="8" fill="#071728"/><rect x="160" y="45" width="128" height="11" rx="5.500" fill="'+(plugs.lit?ice:'#44586c')+'"/>'+
   (plugs.lit?'<rect x="146" y="32" width="156" height="37" rx="18" fill="'+ice+'" opacity=".28"/>':'')+
   plugs.slots.map((k,i)=>k===null?'':'<g transform="translate('+(57+i%9*37.300)+' '+(97+Math.floor(i/9)*62)+') scale(.9 1.150)">'+plugIcon(k,filled[i])+'</g>').join(''));
}
// Four copper pipes with their hot spots. Once they're cool they turn blue and the water runs.
function pipeWall(){
 const cool=GMQHeat.cool(scan);
 return onBoard(448,367,wallShade(446,366)+painted(cool?'Pipes_cool':'Pipes_hot',0,0,448,367)+
   ['#7bc5ff','#ffcc6c','#71e3bc','#ff9fc5'].map((c,i)=>{
     const y=67+75*i;
     return '<rect x="74" y="'+(y-24)+'" width="15" height="48" rx="4" fill="'+c+'" stroke="#1d2c44" stroke-width="3"/>'+
       (cool?[150,224,298].map(x=>'<path d="M'+x+' '+(y-10)+'l14 10-14 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>').join(''):
         GMQHeat.positions(scan,i).map(j=>'<circle cx="'+(115+34*j)+'" cy="'+y+'" r="21" fill="#ff8a1f" opacity=".45"/><circle cx="'+(115+34*j)+'" cy="'+y+'" r="13" fill="#ff5a17" stroke="#fff0ac" stroke-width="5"/>').join(''));
   }).join(''));
}
// The four parts a child can win here, flat. The stylesheet lays the whole board on the left wall.
function wideBoard(system){
 return onBoard(448,304,'<rect x="9" y="8" width="442" height="304" rx="22" fill="#10233d" opacity=".32"/>'+painted('J4_5',0,0,448,304)+
   '<path d="M224 38V266M36 152H412" stroke="#101f30" stroke-width="6"/><path d="M226 38V266M36 154H412" stroke="#55697c" stroke-width="2"/>'+
   [[130,92],[318,92],[130,208],[318,208]].map(([x,y],i)=>exhibitIcon(system,i).replace('<svg ','<svg x="'+(x-50)+'" y="'+(y-54)+'" width="100" height="100" ')+
     '<path d="M'+(x-34)+' '+(y+48)+'H'+(x+34)+'" stroke="'+PTIER[i][1]+'" stroke-width="6" stroke-linecap="round"/>').join(''));
}
// Pip's red cupboard stands on the floor under the window.
function toolCupboard(place,x,y,w,h){
 place('tools',x,y,w,h,y+h,'<ellipse cx="50" cy="98" rx="54" ry="6" fill="#0a2036" opacity=".42"/>'+
   '<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt[pipHasCard()?'J3_2':'J3_1']+'"/>');
}
const steel='<linearGradient id="benchSteel" x2="0" y2="1"><stop stop-color="#f1f5f8"/><stop offset=".5" stop-color="#aebccb"/><stop offset="1" stop-color="#73869a"/></linearGradient>';
// The red toolbox stands on the workbench.
function benchBox(){
 const open=s.taken.oil,edge='stroke="#1d2c44" stroke-linejoin="round"';
 const red=(id,a,b,c)=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".45" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>';
 return onBoard(190,196,'<defs>'+red('boxLid','#f0705e','#d9493d','#b23631')+red('boxBody','#d8463c','#c03a35','#92292b')+steel+'</defs>'+
   '<ellipse cx="95" cy="190" rx="98" ry="8" fill="#0a2036" opacity=".4"/>'+painted('J3_5',0,71,190,125)+
   '<ellipse cx="97" cy="91" rx="58" ry="6" fill="#4a3a26" opacity=".42"/>'+
   (open?'<path d="M47 45L52 7Q53 3 58 3H132Q137 3 138 7L143 45Z" fill="url(#boxLid)" '+edge+' stroke-width="3"/><path d="M57 40L61 12H129L133 40Z" fill="#8a2a2c" stroke="#5d1c22" stroke-width="1.500"/>'+
       '<path d="M47 45H143L136 57H54Z" fill="#16293b" '+edge+' stroke-width="3"/>':
     '<path d="M74 27V17Q74 11 80 11H110Q116 11 116 17V27" fill="none" stroke="#1d2c44" stroke-width="9"/><path d="M74 27V17Q74 11 80 11H110Q116 11 116 17V27" fill="none" stroke="url(#benchSteel)" stroke-width="4.500"/>'+
       '<path d="M43 51L48 30Q49 26 54 26H136Q141 26 142 30L147 51Z" fill="url(#boxLid)" '+edge+' stroke-width="3"/><path d="M54 31H136" stroke="#ffb3a4" stroke-width="2.500" stroke-linecap="round" opacity=".8"/>')+
   '<path d="M43 '+(open?56:51)+'H147V86Q147 91 142 91H48Q43 91 43 86Z" fill="url(#boxBody)" '+edge+' stroke-width="3"/>'+
   '<path d="M48 '+(open?61:56)+'H142" stroke="#f08d80" stroke-width="1.800" opacity=".7"/>'+
   [60,120].map(x=>'<rect x="'+x+'" y="'+(open?59:44)+'" width="11" height="19" rx="2.500" fill="url(#benchSteel)" stroke="#1d2c44" stroke-width="2.200"/>').join('')+
   '<rect x="82" y="'+(open?70:67)+'" width="27" height="12" rx="3" fill="#6d2228" stroke="#1d2c44" stroke-width="2"/>');
}
// The pipe comes out of the left wall and goes down into the floor. Steam covers the note tied to it.
function steamPipe(){
 const bend='M112 196V52Q112 22 82 22H-36',ring=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="url(#pipeRing)" stroke="#1d2c44" stroke-width="3"/>';
 const wheel='<circle cx="112" cy="116" r="36" fill="none" stroke="#1d2c44" stroke-width="16"/><path d="M112 82V150M78 116H146" stroke="#1d2c44" stroke-width="12"/>'+
   '<path d="M112 82V150M78 116H146" stroke="#c93b30" stroke-width="6"/><circle cx="112" cy="116" r="36" fill="none" stroke="#d6473a" stroke-width="10"/>'+
   '<path d="M81 98A36 36 0 0 1 128 84" fill="none" stroke="#ff9c86" stroke-width="3.500" stroke-linecap="round"/><path d="M142 134A36 36 0 0 1 100 150" fill="none" stroke="#8f2a26" stroke-width="3.500" stroke-linecap="round"/>'+
   '<circle cx="112" cy="116" r="10" fill="#f2b843" stroke="#1d2c44" stroke-width="3.500"/><path d="M106 112Q109 108 114 109" fill="none" stroke="#fff0b8" stroke-width="2.500" stroke-linecap="round"/>';
 const note='<path d="M124 78Q146 74 160 92" fill="none" stroke="#6b4a2f" stroke-width="2.500"/><g transform="rotate(4 166 118)"><rect x="142" y="92" width="50" height="60" rx="2" fill="#10233d" opacity=".25" transform="translate(3 4)"/>'+
   '<rect x="142" y="92" width="50" height="60" rx="2" fill="#fbeec8" stroke="#4a3a2c" stroke-width="2.500"/><circle cx="162" cy="97" r="2.500" fill="#6b4a2f"/>'+
   [34,27,31,20].map((w,i)=>'<path d="M150 '+(108+i*10)+'h'+w+'" stroke="#7c5b39" stroke-width="2.800" stroke-linecap="round"/>').join('')+'</g>';
 const steam=[[150,58,17],[172,48,22],[190,72,24],[160,84,26],[184,108,30],[152,118,24],[172,142,28],[146,150,18],[196,140,20]];
 return onBoard(248,224,'<g transform="translate(46 0)"><defs><radialGradient id="puff" cx=".4" cy=".35"><stop stop-color="#fff"/><stop offset=".62" stop-color="#eef5f9" stop-opacity=".97"/><stop offset="1" stop-color="#cfdfe9" stop-opacity=".55"/></radialGradient>'+
     '<linearGradient id="pipeRing"><stop stop-color="#8b4226"/><stop offset=".35" stop-color="#ef9f68"/><stop offset="1" stop-color="#7c371f"/></linearGradient></defs>'+
   '<ellipse cx="116" cy="204" rx="58" ry="11" fill="#0a2036" opacity=".4"/>'+
   '<ellipse cx="-38" cy="22" rx="10" ry="30" fill="#8496a8" stroke="#1d2c44" stroke-width="3"/><ellipse cx="-35" cy="22" rx="7" ry="23" fill="#b9c6d2"/>'+
   '<path d="M80 198Q80 188 112 188Q144 188 144 198V204Q144 213 112 213Q80 213 80 204Z" fill="#8496a8" stroke="#1d2c44" stroke-width="3"/><ellipse cx="112" cy="198" rx="30" ry="9" fill="#c3ced8"/>'+
   '<path d="'+bend+'" fill="none" stroke="#1d2c44" stroke-width="32"/><path d="'+bend+'" fill="none" stroke="#8f4427" stroke-width="26"/>'+
   '<path d="'+bend+'" fill="none" stroke="#c86a3c" stroke-width="18" transform="translate(-2 -2)"/><path d="'+bend+'" fill="none" stroke="#ea9a66" stroke-width="9" transform="translate(-4 -4)"/>'+
   '<path d="M106 176V54Q106 16 80 16H-24" fill="none" stroke="#ffd2ac" stroke-width="3" stroke-linecap="round" opacity=".85"/>'+
   ring(92,50,40,13)+ring(92,164,40,13)+note+wheel+
   (s.valve?'':'<g>'+steam.map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#puff)"/>').join('')+
     '<path d="M150 62Q160 48 176 54M178 96Q192 92 200 104M150 132Q160 122 174 130" fill="none" stroke="#b4c9d8" stroke-width="2.500" stroke-linecap="round" opacity=".8"/></g>')+'</g>');
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # The painting replaces the drawn shell, its doors, its arrows and the old display.
    patch("launch:'H2',", "launch:'H2',engine:'J1',")
    patch("spot.exit.passage && !['mess',", "spot.exit.passage && !['engine','mess',")

    # The cadet walks through the middle of the painted sill.
    patch("function sill(room,dir){", """function sill(room,dir){
 if(room==='engine'&&dir==='east')return [doors.east[0],[1558,680],[1360,628],'right'];""")

    # The two tasks hang on the back wall, one on each side of the window. The cupboard stands between them.
    patch("engine:{core:[399,138,394,258,599,655],tools:[867,242,244,191,985,535],\n   species:[1226,127,324,302,1410,685]}",
          "engine:{core:[489,188,206,188,592,562],tools:[735,325,162,156,672,560],\n   species:[1304,196,208,171,1408,562]}")
    patch("   case 'stack':return true;", """   case 'core':place(key,x,y,w,h,429,plugBoard());return true;
   case 'species':place(key,x,y,w,h,429,pipeWall());return true;
   case 'tools':toolCupboard(place,x,y,w,h);return true;
   case 'stack':return true;""")
    # Pip keeps his place beside the bench, clear of the toolbox.
    patch("engine:{name:'Pip',look:5,x:1100,", "engine:{name:'Pip',look:5,x:1200,")
    patch("function fitLaunch(plan){", FIT + "function fitLaunch(plan){")
    patch("\ninstallDisplayWalls(plan);", "\ninstallDisplayWalls(plan);\nfitEngine(plan);")

    # The parts display lies along the left wall.
    patch(" if(id!=='dock')return;\n // Leave the two large", " if(id==='engine')place('engine-display',0,0,224,152,392,wideBoard(displaySystems.engine));\n if(id!=='dock')return;\n // Leave the two large")
    start = html.index('.fixture[data-prop="shield-display"] {')
    # Half size, so a phone does not shrink the little pictures to jagged bits.
    html = html[:start] + on_wall("engine-display", (0, 0), (224, 152), 44, 326, 244, 592, (0, .06)) + "\n" + html[start:]

    # The toolbox stands on Pip's bench, and the steaming pipe is fixed to the left wall.
    patch("valve:['engine','valve',['wheel','pipe','steam','red wheel'],[1335,669,245,250],[1254,731]]",
          "valve:['engine','valve',['wheel','pipe','steam','red wheel'],[144,640,248,224],[470,828]]")
    patch("toolbox:['engine','toolbox',['tool box','red box'],[374,728,222,175],[689,766]]",
          "toolbox:['engine','toolbox',['tool box','red box'],[925,284,190,196],[1010,570]]")
    patch("engine:[[382,830,588,906],[1355,828,1562,917]]", "engine:[[725,466,907,490],[915,466,1125,490],[250,826,356,866]]")
    patch("valve:valveArt,toolbox:()=>boxArt(false)", "valve:steamPipe,toolbox:benchBox")
    patch("(wall?'':floorShadow)+paint[key]()", "(wall||rid==='engine'?'':floorShadow)+paint[key]()")

    marker = "// All supply crates use the same closed C5 sprite."
    patch(marker, "/*ENGINE-PICTURES*/" + marker)
    return html.replace("/*ENGINE-PICTURES*/", pictures(), 1)

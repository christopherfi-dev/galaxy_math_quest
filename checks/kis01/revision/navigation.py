"""Fit Navigation Bay to Marc's K1 painting, with the cargo things from K3 and the chart drawer from K4.

No words, sums, cards, finds or save rules change here. The crates a child has chosen now stand on
the lift, so the lift's own count is true.
"""
from pathlib import Path
import base64, json

from looks import on_wall
import routes

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-24-k/textures"
ROOM = ART.parent / "doorways/K1.webp"
USED = ("K1", "K3_1", "K3_2", "K3_3", "K3_4", "K3_5", "K3_6", "K4_1", "K4_2")


def pictures():
    sizes = json.loads((ART / "sizes.json").read_text())
    uri = lambda k: "data:image/webp;base64," + base64.b64encode((ROOM if k == "K1" else ART / f"{k}.webp").read_bytes()).decode()
    return ("Object.assign(roomArt," + json.dumps({k: uri(k) for k in USED}) + ");Object.assign(roomArt.sizes,"
            + json.dumps({k: sizes[k] for k in USED}) + ");\n")


FIT = r"""function fitNavigation(plan){
 const bay=plan.rooms.ks_nav,find=id=>bay.spots.find(p=>p.id===id);
 bay.floor=[[512,473],[1488,473],[1782,914],[1156,914],[1156,999],[844,999],[844,914],[218,914]];
 // The cadet stops beside each thing, so a child sees it change.
 for(const id of ['hop','drawer','fuel'])find(id).face='left';
 // The chart drawer is a low cabinet under the map.
 bay.blocks.push([[500,451],[795,451],[795,532],[500,532]]);
 bay.furniture.push([500,451,795,532]);
 const inside=(shape,x,y)=>shape.every(([a,b],i)=>{
   const [c,d]=shape[(i+1)%shape.length];
   return (c-a)*(y-b)>=(d-b)*(x-a);
 });
 // Tap the painted shapes on the side walls. The wall beside them is only wall.
 const arch=[[46,371],[66,305],[335,146],[392,168],[424,540],[412,560],[196,891],[105,951],[50,951]],
   frame=[[1605,250],[1622,196],[1660,183],[1890,292],[1938,346],[1938,812],[1590,462]];
 const west=find('nav_dock'),wall=find('display_nav');
 west.box=[46,146,424,951];
 west.hit=(x,y)=>inside(arch,x,y)&&!(s.loaded&&find('cargo').hit(x,y));
 wall.box=[1590,183,1938,812];
 wall.hit=(x,y)=>inside(frame,x,y);
 wall.stand=[1552,640];
 // An older save may have boots or a dropped item where a wall or a new
 // thing stands now. Step them out, level with where they were.
 plan.layout=10;
 bay.formerFloor=[1,2,3,4,5,6,7,8,9].flatMap(from=>{
   const strips=[[460,440,850,566,836,560],[0,440,460,566,520,590],[1400,0,2000,484,1420,560],[0,0,2000,484,1000,560],
     // The lift and the trolley, or only the trolley once it has rolled clear.
     ...(s.loaded?[[0,780,560,1125,470,740],[560,780,850,1125,838,830]]:
       [[0,730,460,1125,440,710],[460,730,620,1125,560,710],[620,730,780,1125,700,710],[780,730,1240,1125,1290,790]]),
     [1140,906,1300,1125,1290,800],[1300,906,2000,1125,1600,800]];
   for(let y=484;y<906;y+=30){
     const edge=512-(y+30-473)*294/441,floor=Math.min(900,Math.max(500,y+15));
     strips.push([0,y,edge+34,y+30,edge+80,floor],[1966-edge,y,2000,y+30,1920-edge,floor]);
   }
   return strips.map(([l,t,a,b,x,y])=>({from,box:[l,t,a,b],feet:[x,y],drop:[x,y]}));
 });
}
// The drawer's body stays still while its front slides out.
function chartDrawer(place,x,y,w,h){
 const k=100/662,chart='<path d="M96 152H337L349 198H82Z" fill="#17345f" stroke="#f4ead2" stroke-width="5" stroke-linejoin="round"/>'+
   '<path d="M116 186L168 164L226 184L300 163" fill="none" stroke="#7fc8dc" stroke-width="2.500"/>'+
   [[116,186],[168,164],[226,184],[300,163]].map(([a,b])=>'<ellipse cx="'+a+'" cy="'+b+'" rx="6.500" ry="4.500" fill="#ffe07a"/>').join('');
 place('drawer',x,y,w,h,y+h,'<ellipse cx="50" cy="97" rx="52" ry="5" fill="#10233d" opacity=".34"/>'+(s.drawer?
   '<svg x="'+-19*k+'" y=".300" width="'+693*k+'" height="'+44300/336+'" viewBox="0 0 448 286" preserveAspectRatio="none"><image width="448" height="286" href="'+roomArt.K4_2+'"/>'+
     (s.taken.chart?'':chart)+'</svg>':
   '<svg width="100" height="100" viewBox="0 0 448 227" preserveAspectRatio="none"><image width="448" height="227" href="'+roomArt.K4_1+'"/>'+
     '<rect x="118" y="155" width="212" height="28" rx="6" fill="#4f7196"/>'+
     '<rect x="128" y="160" width="192" height="17" rx="5" fill="#a9b8c6" stroke="#1d2c44" stroke-width="3"/><rect x="136" y="165" width="176" height="7" rx="3" fill="#0d1a2c"/></svg>'));
}
// The same dial and five lamps, inside the painted gauge.
function fuelGauge(place,x,y,w,h){
 const n=GMQFuel.count(fuelPlan),ready=fuelPlan.winner!==null;
 place('fuel',x,y,w,h,429,'<svg width="100" height="100" viewBox="0 0 252 448" preserveAspectRatio="none" style="overflow:visible">'+
   '<rect x="8" y="12" width="246" height="442" rx="26" fill="#10233d" opacity=".3"/><image width="252" height="448" href="'+roomArt.K3_6+'"/>'+
   path('M70 168A51 51 0 0 1 172 168','none',ready?ice:'#ffc865',10)+
   many(5,i=>path('M'+[84,99,121,143,158][i]+' '+[156,136,128,136,156][i]+'l'+[8,5,0,-5,-8][i]+' '+[4,8,9,8,4][i],'none',white,4))+
   path('M121 172L'+[78,86,107,135,156,164][n]+' '+[158,139,128,128,139,158][n],'none','#ff8c74',9)+circle(121,172,10,white)+
   (ready?path('M98 212L115 229L147 199','none',ice,11):'')+
   many(5,i=>rect(80,346-24*i,82,17,i<n?ice:'#1d3a55',5,i<n?'#d9fffa':'#4b6a86',2))+'</svg>');
}
"""

LIFT = r"""// Eleven cases. The ones a child has chosen stand on the lift and the rest wait on
// the trolley, so the lift's count and the picture always agree.
let liftLeaving=false;
const liftBox=[318,722,450,223],trolleyBox=parked=>[parked?350:785,579,430,372],caseSize=[80,69];
function crateSlot(i,parked){
 const [w,h]=caseSize,starred=k=>manifest.required.includes(k),load=s.load??[];
 // The starred crates go to the back of the lift and the top of the pile, so nothing covers a star.
 const on=parked?-1:[...load].sort((a,b)=>starred(b)-starred(a)).indexOf(i);
 if(on>=0){
   const [x,y,span]=liftBox,front=on>2;
   return [x+span/2-w*(front?2:1.5)+w*(front?on-3:on),y+(front?126:64)-h,front?947:946];
 }
 const n=manifest.crates.map((_,k)=>k).filter(k=>!load.includes(k)).sort((a,b)=>starred(a)-starred(b)).indexOf(i),row=Math.floor(n/4);
 const [x,y]=trolleyBox(parked);
 return [x+192-w*2+w*(n%4+(row===2?.5:0)),y+243-h-row*h*.75,952+row];
}
// The crate's own picture sits on a painted case. A starred crate has a big star on its lid.
function cargoCase(i){
 const starred=manifest.required.includes(i);
 const glyph=cargoCrate(i).replace('<svg viewBox="0 0 60 44"','<svg x="98" y="166" width="252" height="196" viewBox="13 5 34 32" preserveAspectRatio="none"');
 const badge=(x,y,fill,inside)=>'<g transform="translate('+x+' '+y+')"><circle r="66" fill="'+fill+'" stroke="#fff" stroke-width="9"/>'+inside+'</g>';
 return '<svg width="100" height="100" viewBox="0 0 448 389" preserveAspectRatio="none" style="overflow:visible"><image width="448" height="389" href="'+roomArt.K3_3+'"/>'+
   '<rect x="98" y="166" width="252" height="196" rx="20" fill="'+(cargoCrate(i).match(/rx="5" fill="(#\w+)"/)[1])+'"/>'+glyph.replace(/<rect[^>]*>/,'').replace(/<path d="M7 8h46"[^>]*>/,'').replace(/<path d="M6 35h48[^>]*>/,'')+
   '<rect x="98" y="166" width="252" height="196" rx="20" fill="none" stroke="#3a2a1c" stroke-width="9"/>'+
   (starred?'<path d="M200 -214L256 -99L382 -80L291 9L312 134L200 75L88 134L109 9L18 -80L144 -99Z" fill="#ffd23f" stroke="#1d2c44" stroke-width="26" stroke-linejoin="round"/>':'')+
   '<g data-chosen="'+i+'" opacity="'+(s.load?.includes(i)?1:0)+'">'+badge(starred?394:372,starred?104:172,'#0e6644','<path d="M-28 0L-8 22L30 -22" fill="none" stroke="#dbfff0" stroke-width="17"/>')+'</g></svg>';
}
function drawLift(place){
 const parked=s.loaded&&!liftLeaving,[x,y,w,h]=trolleyBox(parked);
 cornerShadow(place,'cargo',x,y,w,h,[[9,80],[42,99],[91,74],[58,60]]);
 place('cargo',x,y,w,h,951,'<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.K3_2+'"/>');
 if(!parked){
   const [a,b,c,d]=liftBox;
   place('scale',a,b,c,d,945,'<ellipse cx="50" cy="96" rx="51" ry="6" fill="#0a2036" opacity=".42"/><image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.K3_1+'"/>'+
     '<svg width="100" height="100" viewBox="0 0 448 222" preserveAspectRatio="none"><g transform="translate(219 158)">'+
       '<path d="M-74 -25H74Q80 -25 82 -19L88 19Q89 26 82 26H-82Q-89 26 -88 19L-82 -19Q-80 -25 -74 -25Z" fill="#c7d2dc" stroke="#1d2c44" stroke-width="3"/>'+
       '<rect x="-66" y="-18" width="132" height="37" rx="5" fill="#0c2937" stroke="#1d2c44" stroke-width="3"/>'+
       '<text data-load-count="true" y="12" text-anchor="middle" fill="#ffe49d" font-family="system-ui" font-size="34" font-weight="800">'+(s.load?.length||0)+' / 7</text></g></svg>');
 }
 manifest.crates.forEach((_,i)=>{
   // An older checkpoint can have the lift cleared without recording
   // a crate selection. Keep the passage open without inventing a load.
   if(parked&&(!Array.isArray(s.load)||s.load.includes(i)))return;
   const [x,y,z]=crateSlot(i,parked);
   place('freight-'+i,x,y,...caseSize,z,cargoCase(i));
 });
}
function paintLiftSelection(){
 const room=host.engine.roomEls.ks_nav;
 for(const mark of room.querySelectorAll('[data-chosen]')){
   const i=Number(mark.dataset.chosen),node=mark.closest('.fixture');
   mark.setAttribute('opacity',s.load?.includes(i)?'1':'0');
   if(!node||s.loaded)continue;
   const [x,y,z]=crateSlot(i,false);
   node.style.left=x+'px';node.style.top=y+'px';node.style.zIndex=z;
 }
 const count=room.querySelector('[data-load-count]');
 if(count)count.textContent=(s.load?.length||0)+' / 7';
}
function sendCrates(){
 liftLeaving=false;
 const freight=host.engine.roomEls.ks_nav;
 const leaving=['scale',...s.load.map(i=>'freight-'+i)].map(id=>freight.querySelector('[data-prop="'+id+'"]')?.cloneNode(true));
 refresh();
 if(noMotion())return;
 // The lift sinks into the floor with its seven crates. Then the trolley rolls clear.
 const shaft=document.createElement('div'),[x,y,w,h]=liftBox;
 shaft.style.cssText='pointer-events:none;position:absolute;overflow:hidden;left:'+(x-20)+'px;top:'+(y-60)+'px;width:'+(w+40)+'px;height:'+(h+54)+'px;z-index:944';
 freight.append(shaft);
 for(const node of leaving){
   if(!node)continue;
   node.classList.remove('fixture');
   node.style.left=parseFloat(node.style.left)-x+20+'px';node.style.top=parseFloat(node.style.top)-y+60+'px';
   shaft.append(node);
   node.animate([{transform:'none'},{transform:'translateY(310px)'}],{duration:800,easing:'ease-in',fill:'forwards'});
 }
 setTimeout(()=>shaft.remove(),820);
 const roll=[{transform:'translateX(435px)'},{transform:'translateX(435px)',offset:.54},{transform:'none'}];
 moveFind('nav','cargo',roll,1500);moveFind('nav','cargo-shadow',roll,1500);
 manifest.crates.forEach((_,i)=>{if(!s.load.includes(i))moveFind('nav','freight-'+i,roll,1500)});
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    def swap(first, last, new):
        nonlocal html
        assert html.count(first) == 1 and html.count(last) == 1, (html.count(first), html.count(last), first[:60])
        a = html.index(first)
        html = html[:a] + new + html[html.index(last, a):]

    # More things to walk round means more corner spots the finder must reach.
    html = routes.apply(html)

    # The painting replaces the drawn shell, its doors and its arrows.
    patch("launch:'H2',", "launch:'H2',nav:'K1',")
    patch("!['mess','dock','shield','survey','launch'].includes(id)", "!['mess','dock','shield','survey','launch','nav'].includes(id)")
    patch(" if(room==='launch'&&dir==='west')return", """ if(room==='nav'&&dir==='north')return [[843,197,1157,500],...doors.north.slice(1)];
 // One step in from the left door, clear of the parked trolley's handle.
 if(room==='nav'&&dir==='west')return [doors.west[0],[442,680],[548,626],'left'];
 if(room==='launch'&&dir==='west')return""")

    # Where each thing hangs or stands, and where the cadet stops beside it.
    patch("hop:[407,103,366,184,611,540],drawer:[424,312,330,119,730,545],\n   fuel:[1176,157,170,275,1255,664],cargo:[589,740,749,198,1070,691]",
          "hop:[503,184,286,162,836,562],drawer:[500,360,290,147,834,566],\n   fuel:[1216,180,127,226,1395,520],cargo:[318,579,897,372,1290,790]")
    patch("   case 'radio':radioShelf(place,x,y,w,h);return true;", """   case 'hop':place(key,x,y,w,h,429,wallScreen(signalFace(),w,h));return true;
   case 'drawer':chartDrawer(place,x,y,w,h);return true;
   case 'fuel':fuelGauge(place,x,y,w,h);return true;
   case 'radio':radioShelf(place,x,y,w,h);return true;""")
    patch("function fitLaunch(plan){", FIT + "function fitLaunch(plan){")
    patch("\ninstallDisplayWalls(plan);", "\ninstallDisplayWalls(plan);\nfitNavigation(plan);")

    # The parts display is drawn flat, then laid inside the painted violet frame.
    patch("function shieldBoard(){", "const shieldBoard=()=>partsBoard(displaySystems.shield);\nfunction partsBoard(system){")
    patch("exhibitIcon(displaySystems.shield,i).replace('<svg ','<svg x=\"'+(x-68)", "exhibitIcon(system,i).replace('<svg ','<svg x=\"'+(x-68)")
    patch(" if(id!=='dock')return;\n // Leave the two large", " if(id==='nav')place('nav-display',0,0,420,420,392,partsBoard(displaySystems.nav));\n if(id!=='dock')return;\n // Leave the two large")
    start = html.index('.fixture[data-prop="shield-display"] {')
    html = html[:start] + on_wall("nav-display", (0, 0), (420, 420), 1648, 1886, 224, 462, (-.1, -.01)) + "\n" + html[start:]

    # The chair and the bolt from K3. The bolt is small, with the same room round it for a finger.
    patch("const paint={chair:seatArt,bolt:()=>at(14,19,.72,boltArt()),",
          "const paint={chair:()=>stamp('K3_4',0,0,100,100,190/228),bolt:()=>'<ellipse cx=\"50\" cy=\"75\" rx=\"20\" ry=\"6\" fill=\"#0a2036\" opacity=\".4\"/>'+stamp('K3_5',30,43,40,33,162/112),")
    patch("(wall?'':floorShadow)+paint[key]()", "(wall||key==='bolt'?'':floorShadow)+paint[key]()")

    # The lift, the trolley and the eleven cases.
    patch(" chair.stand=s.chair?[1505,685]:[1330,680];\n c.box=s.loaded?[176,781,597,938]:[589,740,1338,938];\n c.stand=s.loaded?[685,762]:[1083,687];\n c.face=s.loaded?'left':'front';\n gate.box=[808,s.loaded?903:939,1192,1125];",
          """ chair.stand=s.chair?[1505,685]:[1330,680];
 const [left]=trolleyBox(s.loaded);
 c.box=s.loaded?[350,579,780,951]:[318,579,1215,951];
 // The crates, the deck and the push rail. The space above the lift is only floor.
 c.hit=(x,y)=>y>=(s.loaded?735:640)||x>=left+245;
 c.stand=s.loaded?[838,800]:[1290,790];
 c.face='left';
 gate.box=[808,s.loaded?903:953,1192,1125];""")
    patch(" gate.stand=back.enter=s.loaded?[1000,975]:[1083,687];", " gate.stand=back.enter=s.loaded?[1000,975]:[1290,790];")
    patch("nav:[s.loaded?[189,851,573,932]:[618,828,1328,965],[cx+22,837,cx+170,893]],",
          "nav:[...(s.loaded?[[360,805,766,956]]:[[325,745,768,965],[768,805,1205,965]]),[cx+22,837,cx+170,893]],")
    swap("// The same eleven identities as the approved load.", "const plan=breakfastPlan(),modal=", LIFT + "\n")

    marker = "// All supply crates use the same closed C5 sprite."
    patch(marker, "/*NAVIGATION-PICTURES*/" + marker)
    return html.replace("/*NAVIGATION-PICTURES*/", pictures(), 1)

"""Fit Launch Bay to Marc's H2 painting, with the desk and cannons from H4 and the door from H5."""
from pathlib import Path
import base64, json

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-23-h/textures"
ROOM = ART.parent / "doorways/H2.webp"
USED = ("H2", "H4_4", "H4_5", "H5_5", "Door_shut", "Door_open", "Shelf")


def pictures():
    sizes = json.loads((ART / "sizes.json").read_text())
    uri = lambda k: "data:image/webp;base64," + base64.b64encode((ROOM if k == "H2" else ART / f"{k}.webp").read_bytes()).decode()
    return ("Object.assign(roomArt," + json.dumps({k: uri(k) for k in USED}) + ");Object.assign(roomArt.sizes,"
            + json.dumps({k: sizes[k] for k in USED}) + ");\n")


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # The painting replaces the drawn shell, its doors and its arrows.
    patch("survey:'H1',", "survey:'H1',launch:'H2',")
    patch("!['mess','dock','shield','survey'].includes(id)", "!['mess','dock','shield','survey','launch'].includes(id)")

    # The window looks along the runway. Marc agreed these words on 24 December.
    patch(" plan.rooms.ks_mess.spots.push({id:'skyline',", """ plan.rooms.ks_launch.spots.push({id:'runway',name:'Window',words:['window','runway','stars'],text:'A runway beyond the glass.',
   box:[640,84,1376,300],stand:[1000,560],face:'back'});
 plan.rooms.ks_mess.spots.push({id:'skyline',""")
    patch("||p.id==='skyline'||p.id==='nebula')){", "||p.id==='skyline'||p.id==='nebula'||p.id==='runway')){")
    patch(" if(id==='nebula')return", " if(id==='runway')return ['That’s the runway. When your ship is ready, you’ll take off from here!',{}];\n if(id==='nebula')return")

    # The cadet walks through the middle of each painted sill.
    patch("function sill(room,dir){", """function sill(room,dir){
 if(room==='launch'&&dir==='west')return [doors.west[0],[442,680],[640,628],'left'];
 if(room==='launch'&&dir==='east')return [[1606,181,1855,896],[1580,742],[1480,610],'right'];""")

    # Each thing stands on the floor or a counter, in scale with the cadet.
    # The cadet stops beside it, so a child sees it change.
    patch(" launch:{radio:[402,219,194,202,591,550],console:[683,136,326,292,862,545],",
          " launch:{radio:[547,246,122,121,728,548],console:[768,326,168,201,712,592],")
    patch("   drones:[1107,188,434,230,1324,552],door:[1642,265,235,348,1535,660]},",
          "   drones:[1186,314,300,220,1112,592],door:[1642,265,235,348,1535,660]},")
    patch("""   box:[463,630,797,880],stand:[926,798],face:'left',text:'A picture on a stand.'});
 launch.blocks.push([[494,801],[774,801],[774,884],[494,884]]);
 launch.furniture.push([494,801,774,884]);""", """   box:[464,86,602,214],stand:[520,540],face:'back',text:'A framed picture on the wall.'});""")
    patch(" // An easel clear of the landing, desk and Southern doorway.\n", " // Marc, 24 December: \"make the picture smaller and on a wall somewhere\".\n")
    patch("""   box:[1220,573,1610,881],stand:[1158,758],face:'right',text:'Training screen'});
 bay.blocks.push([[1238,785],[1590,785],[1590,882],[1238,882]]);
 bay.furniture.push([1238,785,1590,882]);""", """   box:[950,302,1174,494],stand:[930,612],face:'right',text:'Training screen'});
 bay.blocks.push([[958,466],[1166,466],[1166,498],[958,498]]);
 bay.furniture.push([958,466,1166,498]);
 fitLaunch(plan);""")
    patch("function trainingScreen(place){", """function fitLaunch(plan){
 const bay=plan.rooms.ks_launch,find=id=>bay.spots.find(p=>p.id===id);
 bay.floor=[[512,473],[1488,473],[1782,914],[1156,914],[1156,999],[844,999],[844,914],[218,914]];
 for(const [id,face] of [['radio','left'],['console','right'],['drones','right']])find(id).face=face;
 // Both controls stand out on the floor, away from the wall. Walk round them.
 for(const [l,r,b] of [[768,924,530],[1186,1486,537]]){
   bay.blocks.push([[l,466],[r,466],[r,b],[l,b]]);
   bay.furniture.push([l,466,r,b]);
 }
 // Tap the painted shape of each side door. The wall beside it is not a door.
 const inside=(shape,x,y)=>shape.every(([a,b],i)=>{
   const [c,d]=shape[(i+1)%shape.length];
   return (c-a)*(y-b)>=(d-b)*(x-a);
 });
 const arch=[[46,371],[66,305],[335,146],[392,168],[424,540],[412,560],[196,891],[105,951],[50,951]],
   blue=[[1625,186],[1850,325],[1850,891],[1611,586]];
 const west=find('launch_survey');
 west.box=[46,146,424,951];
 west.hit=(x,y)=>inside(arch,x,y);
 find('launch_club').hit=(x,y)=>inside(blue,x,y);
 // An older save may have boots or a dropped item where a wall or the
 // battle screen stands now. Step them out, level with where they were.
 plan.layout=9;
 bay.formerFloor=[1,2,3,4,5,6,7,8].flatMap(from=>{
   const strips=[[740,440,950,552,846,590],[940,440,1186,540,1062,590],[1160,440,1510,560,1330,592],[1510,440,2000,560,1490,588],[0,0,2000,484,1000,560],[0,906,488,1125,400,880],[480,906,860,1125,820,880],
     [1140,906,1226,1125,1150,880],[1226,906,2000,1125,1590,870]];
   for(let y=484;y<906;y+=30){
     const edge=512-(y+30-473)*294/441,floor=Math.min(900,Math.max(500,y+15));
     strips.push([0,y,edge+34,y+30,edge+80,floor],[1966-edge,y,2000,y+30,1920-edge,floor]);
   }
   return strips.map(([l,t,a,b,x,y])=>({from,box:[l,t,a,b],feet:[x,y],drop:[x,y]}));
 });
}
// Draw something on the slanted glass of a painted screen.
const onGlass=(a,b,c,d,e,f,inside)=>'<g transform="matrix('+[a,b,c,d,e,f].join(' ')+')">'+inside+'</g>';
const starShape='M0 -22L6 -8L21 -7L10 4L14 20L0 12L-14 20L-10 4L-21 -7L-6 -8Z';
function radioShelf(place,x,y,w,h){
 place('radio-shelf',498,350,245,106,445,'<ellipse cx="50" cy="97" rx="50" ry="5" fill="#10233d" opacity=".34"/>'+
   '<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.Shelf+'"/>');
 place('radio',x,y,w,h,446,'<ellipse cx="50" cy="97" rx="48" ry="4" fill="#10233d" opacity=".4"/>'+stamp('C5_2',0,0,100,100,w/h));
}
function flightDeskArt(place,x,y,w,h){
 cornerShadow(place,'console',x,y,w,h,[[-2,80],[31,101],[100,83],[70,70]]);
 place('console',x,y,w,h,y+h,stamp('H4_4',0,0,100,100,w/h)+
   '<svg width="100" height="100" viewBox="0 0 375 448" preserveAspectRatio="none">'+
   onGlass(1.72,-.17,.31,1.18,64,40,'<path transform="translate(50 50) scale(2 2.25)" d="'+starShape+'" fill="#ffd45f"/>')+
   '<path d="M324 212L338 210L339 217L325 219Z" fill="'+(s.scanned?ice:'#ff7050')+'"/></svg>');
}
function practiceCannons(place,x,y,w,h){
 const grid=s.cannon,ready=grid?.open,hit=ready&&grid.tested;
 // The control is 200 wide. Its barrels point at two targets on a post.
 cornerShadow(place,'drones',x,y,200,h,[[-2,79],[45,101],[107,84],[70,70]]);
 place('drones',x,y,200,h,y+h,stamp('H4_5',0,0,100,100,200/h)+
   '<svg width="100" height="100" viewBox="0 0 406 448" preserveAspectRatio="none">'+
   onGlass(1.78,-.26,.42,1.09,110,206,ready?
     '<path d="M27 46L46 72L76 22" stroke="#76ffe3" stroke-width="13" stroke-linejoin="round" stroke-linecap="round" fill="none"/>':
     '<g class="rangePlay"><ellipse cx="50" cy="47" rx="22" ry="34" fill="#ffdb6e" stroke="#fff3c7" stroke-width="3"/><path d="M44 29L62 47L44 65Z" fill="#153350" stroke="#153350" stroke-width="4" stroke-linejoin="round"/></g>')+
   '</svg>');
 const target=cy=>'<g transform="translate(46 '+cy+')"><ellipse cx="7" rx="25" ry="34" fill="#8a9fb4" stroke="#1d2c44" stroke-width="3"/>'+
   [['#e04a52',25,34],['#fff4dd',17.5,24],['#e04a52',10,14]].map(([c,a,b],i)=>'<ellipse rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="#1d2c44" stroke-width="'+(i?0:3)+'"/>').join('')+
   (hit?'<path transform="scale(.95 1.3)" d="'+starShape+'" fill="#ffe374" stroke="#fe9716" stroke-width="3"/>':'')+'</g>';
 place('targets',x+200,y-10,100,h+6,y+h-2,'<svg width="100" height="100" viewBox="0 0 106 252" preserveAspectRatio="none" overflow="visible">'+
   '<ellipse cx="58" cy="243" rx="42" ry="9" fill="#0a2036" opacity=".4"/>'+
   '<path d="M52 36H64V236H52Z" fill="#b9c6d3" stroke="#1d2c44" stroke-width="3"/>'+
   '<path d="M28 236Q58 222 88 236V244Q58 254 28 244Z" fill="#46658f" stroke="#1d2c44" stroke-width="3"/>'+
   target(40)+target(122)+'</svg>');
}
// Pip's photo in its frame. The same frame shows on the wall and close up.
function framedShip(){
 const metal=(id,c)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1">'+c.map((v,i)=>'<stop offset="'+i/(c.length-1)+'" stop-color="'+v+'"/>').join('')+'</linearGradient>';
 return '<defs>'+metal('frameSteel',['#eef2f5','#aeb9c4','#dfe5ea','#94a1ae','#c4cdd5'])+metal('frameBrass',['#f3d18a','#c98f3c','#e6b865','#a8742c'])+
     metal('frameGlass',['rgba(255,255,255,.26)','rgba(255,255,255,.03)','rgba(255,255,255,0)','rgba(255,255,255,0)'])+'</defs>'+
   '<rect x="8" y="12" width="345" height="211" rx="9" fill="#39424f" opacity=".32"/>'+
   '<rect x="3" y="3" width="348" height="213" rx="8" fill="url(#frameSteel)" stroke="#1d2c44" stroke-width="4"/>'+
   '<path d="M9 211V10H345" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>'+
   '<rect x="21" y="21" width="312" height="177" fill="#f7ecd5" stroke="#1d2c44" stroke-width="3"/>'+
   '<path d="M24 196V24H331" fill="none" stroke="#8d7c5e" stroke-width="4" opacity=".45"/>'+
   '<svg x="38" y="38" width="278" height="143" viewBox="14 24.6 322 165.4">'+firstShip()+'</svg>'+
   '<rect x="38" y="38" width="278" height="143" fill="url(#frameGlass)" stroke="#5a4a38" stroke-width="2.5"/>'+
   [[3,3,0],[351,3,90],[351,216,180],[3,216,270]].map(([x,y,r])=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><path d="M0 34V9Q0 0 9 0H34L28 18H18V28Z" fill="url(#frameBrass)" stroke="#1d2c44" stroke-width="3.4" stroke-linejoin="round"/>'+
     '<circle cx="10" cy="10" r="3" fill="#8a5d22" stroke="#1d2c44" stroke-width="1.4"/></g>').join('');
}
function wallPhoto(place){
 // It hangs above the radio. A tap opens it big enough to read.
 place('pipphoto',474,116,118,73,30,'<svg width="100" height="100" viewBox="0 0 354 219" preserveAspectRatio="none" overflow="visible">'+framedShip()+'</svg>');
}
// The class game's twelve running lights, round the launch pad painted on the floor.
function padLights(place){
 place('pad-lights',0,0,2000,1125,2,'<style>@keyframes padRun{0%,24%{opacity:1}30%,94%{opacity:0}}'+
   '@media(prefers-reduced-motion:no-preference){.padLamp{animation:padRun 2.4s linear infinite}}</style>'+
   '<svg width="100" height="100" viewBox="0 0 2000 1125" preserveAspectRatio="none">'+[[1137.4,924.3,24.7,13.0],[1353.0,856.4,23.3,11.5],[1436.9,756.4,21.1,9.4],[1394.2,661.9,19.0,7.7],[1266.1,593.8,17.5,6.5],[1093.2,559.1,16.8,6.0],[906.8,559.1,16.8,6.0],[733.9,593.8,17.5,6.5],[605.8,661.9,19.0,7.7],[563.1,756.4,21.1,9.4],[647.0,856.4,23.3,11.5],[862.6,924.3,24.7,13.0]].map(([x,y,w,h],i)=>
     '<g class="padLamp" style="animation-delay:'+(-.2*i).toFixed(1)+'s"><ellipse cx="'+x+'" cy="'+y+'" rx="'+w*1.75+'" ry="'+h*1.75+'" fill="#ffb23e" opacity=".24"/>'+
     '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w*.8+'" ry="'+h*.8+'" fill="#ffb23e"/><ellipse cx="'+x+'" cy="'+(y-h*.12)+'" rx="'+w*.42+'" ry="'+h*.42+'" fill="#fff0c4"/></g>').join('')+'</svg>');
}
function trainingScreen(place){""")

    # The battle screen gets the station's painted frame and two short feet.
    start = html.index(" place('trainer',1220,573,390,308,882,")
    end = html.index("\n}", start)
    html = html[:start] + """ padLights(place);
 place('trainer',950,296,224,196,494,
  '<ellipse cx="50" cy="95" rx="50" ry="6" fill="#0a2036" opacity=".42"/>'+
  [20,66].map(x=>path('M'+x+' 80H'+(x+14)+'L'+(x+16)+' 96H'+(x-2)+'Z','#46658f','#1d2c44',.8)+
    path('M'+(x-4)+' 93H'+(x+18)+'V98H'+(x-4)+'Z','#35507a','#1d2c44',.8)).join('')+
  stamp('H5_5',0,0,100,85,312/228)+
  '<svg x="9" y="12.5" width="82" height="61" viewBox="6 6 88 58" preserveAspectRatio="none">'+
  '<text x="50" y="22" fill="'+gold+'" text-anchor="middle" font-family="system-ui" font-weight="900" font-size="15">BATTLE</text>'+
  '<g transform="translate(50 42) scale(.92) translate(-50 -42)">'+card(16,-12,'#63e4fa')+card(60,12,'#ff8e78')+
  '<path d="M54 27L43 43H50L46 56L58 38H51Z" fill="#ffdf84"/></g></svg>');
 place('door',1606,181,249,715,3,'<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt[s.unlocked?'Door_open':'Door_shut']+'"/>');""" + html[end:]

    start = html.index("   const feet='<ellipse cx=\"50\" cy=\"96\" rx=\"55\" ry=\"6\"")
    end = html.index("\n }", start)
    html = html[:start] + "   wallPhoto(place);" + html[end:]

    patch("   case 'stack':return true;", """   case 'radio':radioShelf(place,x,y,w,h);return true;
   case 'console':flightDeskArt(place,x,y,w,h);return true;
   case 'drones':practiceCannons(place,x,y,w,h);return true;
   case 'stack':return true;""")

    patch("""viewBox="0 0 350 200">'+
   firstShip()+'</svg><p>“The first ship I fixed!”""", """viewBox="0 0 356 225">'+
   framedShip()+'</svg><p>“The first ship I fixed!”""")

    # Marc, 24 December: "The number looks like a sticker ... make it so it's like actually painted on the ship".
    # The digits follow the hull: along the stripe, and down the lean of the panel lines.
    # Multiplied paint lets the seams, rivets and shading show through. The ship stands on its legs.
    start = html.index("   '<g transform=\"rotate(4 205 109)\"><rect x=\"166\"")
    end = html.index("\n}", start)
    html = html[:start] + """   '<g style="mix-blend-mode:multiply"><text transform="matrix(.156 .0245 -.041 .152 194 84.4)" text-anchor="middle" letter-spacing="9" fill="#33507c" font-family="system-ui" font-weight="900" font-size="196">'+s.pipNumber+'</text></g>';""" + html[end:]
    patch("""   '<image x="80" y="36" width="254" height="123" href="'+roomArt.dockShip+'"/>'+""",
          """   [[139,154],[209,161],[268,160]].map(([x,y])=>'<g transform="translate('+x+' '+y+') scale(1.1)"><ellipse cy="2" rx="11" ry="3" opacity=".6" fill="#061628"/>'+
     path('M-1 -19L-4 0H1L4 -19Z','#8097a4',ink,1)+path('M-7 0H5L7 3H-9Z','#475869',ink,1)+path('M-5 0H4','none','#a7c0cc',.8)+'</g>').join('')+
   '<image x="80" y="30" width="254" height="123" href="'+roomArt.dockShip+'"/>'+""")

    marker = "// All supply crates use the same closed C5 sprite."
    patch(marker, "/*LAUNCH-PICTURES*/" + marker)
    return html.replace("/*LAUNCH-PICTURES*/", pictures(), 1)

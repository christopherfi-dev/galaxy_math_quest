"""Fit the Trophy Room to Marc's H3 painting, with the trophy stand from H5 and the brass frame from H4.

No words, finds, card or save rules change here.
"""
from pathlib import Path
import base64, json

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-23-h/textures"
ROOM = ART.parent / "doorways/H3.webp"
USED = ("H3", "H4_6", "H5_3")


def pictures():
    sizes = json.loads((ART / "sizes.json").read_text())
    uri = lambda k: "data:image/webp;base64," + base64.b64encode((ROOM if k == "H3" else ART / f"{k}.webp").read_bytes()).decode()
    return ("Object.assign(roomArt," + json.dumps({k: uri(k) for k in USED}) + ");Object.assign(roomArt.sizes,"
            + json.dumps({k: sizes[k] for k in USED}) + ");\n")


FIT = r"""function fitTrophies(plan){
 const club=plan.rooms.ks_club,find=id=>club.spots.find(p=>p.id===id);
 club.floor=[[512,473],[1488,473],[1782,914],[218,914]];
 // The cadet stops beside the trophy and the card, and in front of each photo.
 for(const [id,face] of [['cups','right'],['frame','back'],['shore','back'],['lost','right']])find(id).face=face;
 // The card is small on the floor, so a finger gets a little more room round it.
 find('lost').box=[1374,744,1542,858];
 club.blocks=[[[866,466],[1134,466],[1134,494],[866,494]]];
 club.furniture=[[866,466,1134,494]];
 // Tap the painted shape of the door. The wall beside it is not a door.
 const arch=[[76,402],[114,306],[336,182],[388,242],[416,548],[196,891],[104,951],[76,951]],west=find('club_launch');
 west.box=[76,182,416,951];
 west.hit=(x,y)=>arch.every(([a,b],i)=>{
   const [c,d]=arch[(i+1)%arch.length];
   return (c-a)*(y-b)>=(d-b)*(x-a);
 });
 // An older save may have boots or a dropped item where a wall or the
 // trophy stands now. Step them out, level with where they were.
 plan.layout=10;
 club.formerFloor=[1,2,3,4,5,6,7,8,9].flatMap(from=>{
   const strips=[[830,440,1000,512,800,560],[1000,440,1170,512,1200,560],[0,0,2000,484,1000,560],[0,906,700,1125,420,880],[700,906,1240,1125,980,880],[1240,906,2000,1125,1590,870]];
   for(let y=484;y<906;y+=30){
     const edge=512-(y+30-473)*294/441,floor=Math.min(900,Math.max(500,y+15));
     strips.push([0,y,edge+34,y+30,edge+80,floor],[1966-edge,y,2000,y+30,1920-edge,floor]);
   }
   return strips.map(([l,t,a,b,x,y])=>({from,box:[l,t,a,b],feet:[x,y],drop:[x,y]}));
 });
}
// The silver trophy stands on its wooden plinth, against the middle of the back wall.
function trophyStand(place,x,y,w,h){
 const top=y+h-w*209/448;
 place('plinth',x,top,w,y+h-top,y+h-1,'<ellipse cx="50" cy="94" rx="52" ry="9" fill="#10233d" opacity=".4"/>'+
   '<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.H5_3+'"/>');
 const high=top+26-y,wide=high*326/416;
 place('cups',x+(w-wide)/2,y,wide,high,y+h,'<ellipse cx="50" cy="96" rx="30" ry="5" fill="#2a1a14" opacity=".5"/>'+stamp('A2_4',0,0,100,100,wide/high));
}
// Each photo hangs in the station's brass frame.
function wallFrame(place,key,x,y,w,h){
 place(key,x,y,w,h,30,'<rect x="2" y="4" width="100" height="101" rx="2" fill="#2a2218" opacity=".32"/>'+
   '<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.H4_6+'"/>'+
   '<svg x="5.500" y="7" width="89" height="86" viewBox="0 16.667 100 66.667" preserveAspectRatio="none">'+art(key,s)+'</svg>');
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # The painting replaces the drawn shell, its door and its arrow.
    patch("launch:'H2',", "launch:'H2',club:'H3',")
    patch("!['mess','dock','shield','survey','launch'].includes(id)", "!['mess','dock','shield','survey','launch','club'].includes(id)")

    # The cadet walks through the middle of the painted sill.
    patch("function sill(room,dir){", """function sill(room,dir){
 if(room==='club'&&dir==='west')return [doors.west[0],[442,680],[640,628],'left'];""")

    # The trophy is in the middle, with a photo on each side of it. The card lies on the floor.
    patch("club:{cups:[422,159,358,266,588,542],frame:[879,143,272,277,994,543],\n   shore:[1276,161,276,256,1407,555],lost:[1390,726,135,141,1270,811]}",
          "club:{cups:[882,262,236,220,792,560],frame:[490,150,186,133,584,556],shore:[1324,150,186,133,1416,556],lost:[1400,766,116,70,1290,812]}")
    patch("function fitLaunch(plan){", FIT + "function fitLaunch(plan){")
    patch(" fitLaunch(plan);\n", " fitLaunch(plan);\n fitTrophies(plan);\n")
    patch("   case 'stack':return true;", """   case 'cups':trophyStand(place,x,y,w,h);return true;
   case 'frame':case 'shore':wallFrame(place,key,x,y,w,h);return true;
   case 'lost':
     if(!s.taken.keepsake)place(key,x,y,w,h,2,onFloor('<rect x="1" y="5" width="100" height="99" rx="5" fill="#0a2036" opacity=".38"/>'+cardOnFloor(),x,w,h));
     return true;
   case 'stack':return true;""")
    # The card's own picture, turned on its side, so its long edge runs across the floor.
    patch("// The silver trophy stands on its wooden plinth", """const cardOnFloor=()=>'<g transform="matrix(0 1 -1 0 100 0)"><image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.A2_5+'"/></g>';
// The silver trophy stands on its wooden plinth""")

    marker = "// All supply crates use the same closed C5 sprite."
    patch(marker, "/*TROPHY-PICTURES*/" + marker)
    return html.replace("/*TROPHY-PICTURES*/", pictures(), 1)

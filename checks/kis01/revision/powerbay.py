"""Fit Power Bay to Marc's K2 painting, with the board, bench, battery rack and cells from K4.

No words, sums, cards, finds or save rules change here. Build it after navigation.py.
"""
from pathlib import Path
import base64, json

from looks import on_wall

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-24-k/textures"
FITTED = ART.parent / "doorways"
USED = ("K2", "K4_3", "K4_4", "K4_5", "K4_6")


def pictures():
    sizes = json.loads((ART / "sizes.json").read_text())

    def uri(k):
        path = FITTED / f"{k}.webp"
        return "data:image/webp;base64," + base64.b64encode((path if path.exists() else ART / f"{k}.webp").read_bytes()).decode()
    return ("Object.assign(roomArt," + json.dumps({k: uri(k) for k in USED}) + ");Object.assign(roomArt.sizes,"
            + json.dumps({k: sizes[k] for k in USED}) + ");\n")


FIT = r"""function fitPower(plan){
 const bay=plan.rooms.ks_power,find=id=>bay.spots.find(p=>p.id===id);
 bay.floor=[[512,473],[1488,473],[1782,914],[218,914]];
 // The cadet stops beside each thing, so a child sees it change.
 for(const [id,face] of [['board','left'],['alloc','left'],['blocks','left'],['fusebox','back']])find(id).face=face;
 // On the far side of the rack, clear of Lamp Bot.
 find('blocks').stand=[1500,560];
 // The bench and the battery rack stand on the floor. Walk round them.
 for(const [l,r,b] of [[560,808,496],[1210,1482,492]]){
   bay.blocks.push([[l,451],[r,451],[r,b],[l,b]]);
   bay.furniture.push([l,451,r,b]);
 }
 const inside=(shape,x,y)=>shape.every(([a,b],i)=>{
   const [c,d]=shape[(i+1)%shape.length];
   return (c-a)*(y-b)>=(d-b)*(x-a);
 });
 // Tap the painted frames on the side walls and the loose tile itself.
 const frame=[[60,365],[72,325],[104,298],[330,172],[374,182],[392,226],[406,452],[66,808]],
   far=frame.map(([x,y])=>[2000-x,y]).reverse();
 for(const [id,shape,box,stand] of [['board',frame,[60,172,406,808],[440,690]],['display_power',far,[1594,172,1940,808],[1540,625]]]){
   const spot=find(id);
   spot.box=box;spot.stand=stand;spot.hit=(x,y)=>inside(shape,x,y);
 }
 // The fuse box is small now that it hangs at its true size, so a finger gets the wall round it too.
 // wallFuses draws the box at [482,172,574,284], inside this.
 find('fusebox').box=[424,100,570,350];
 find('plate').hit=(x,y)=>inside([[1480,644],[1642,644],[1752,812],[1566,812]],x,y);
 // An older save may have boots or a dropped item where a wall, the bench or
 // the rack stands now. Step them out, level with where they were.
 plan.layout=14;
 bay.formerFloor=[1,2,3,4,5,6,7,8,9,10,11,12,13].flatMap(from=>{
   const strips=[[0,440,534,484,512,560],[534,440,830,530,690,575],[830,440,1190,484,1000,560],[1190,440,1500,526,1346,572],[1500,440,2000,484,1490,560],
     ...(s.taken.platechip?[[1458,634,2000,832,1436,640]]:[]),
     [0,0,2000,484,1000,560],[0,906,600,1125,420,880],[600,906,1400,1125,1000,880],[1400,906,2000,1125,1580,880]];
   for(let y=484;y<906;y+=30){
     const edge=512-(y+30-473)*294/441,floor=Math.min(900,Math.max(512,y+15));
     strips.push([0,y,edge+34,y+30,edge+80,floor],[1966-edge,y,2000,y+30,1920-edge,floor]);
   }
   return strips.map(([l,t,a,b,x,y])=>({from,box:[l,t,a,b],feet:[x,y],drop:[x,y]}));
 });
}
// The same lamps and three wires, on the painted board.
function runwayBoard(){
 return '<svg width="100" height="100" viewBox="0 0 420 420" preserveAspectRatio="none" style="overflow:visible">'+
   '<rect x="7" y="9" width="414" height="418" rx="22" fill="#10233d" opacity=".3"/>'+
   '<image width="420" height="420" preserveAspectRatio="none" href="'+roomArt.K4_3+'"/>'+
   '<svg x="42" y="62" width="336" height="272" viewBox="4 4 92 92" preserveAspectRatio="none">'+wireBoardFace().replace(/^<rect[^>]*>/,'')+'</svg></svg>';
}
// The robots' yellow screen stands on their bench, beside the door.
function robotBench(place,x,y,w,h){
 const foot=y+h,top=foot-w*363/448;
 place('robot-bench',x,top,w,foot-top,foot-1,'<ellipse cx="50" cy="97" rx="50" ry="5" fill="#0a2036" opacity=".38"/>'+
   '<image width="100" height="100" preserveAspectRatio="none" transform="translate(100 0) scale(-1 1)" href="'+roomArt.K4_4+'"/>');
 const n=radioCrew.started?GMQRadio.count(radioCrew):powerPlan.stage+Number(powerPlan.won),lamps=radioCrew.started?5:3;
 place('alloc',x+81,y+8,140,146,foot,'<svg width="100" height="100" viewBox="0 0 148 154" preserveAspectRatio="none" style="overflow:visible">'+
   '<ellipse cx="74" cy="148" rx="50" ry="6" fill="#0a2036" opacity=".35"/>'+
   '<path d="M60 128H88L92 142H106Q112 142 112 149H36Q36 142 42 142H56Z" fill="#8b9db0" stroke="#26364b" stroke-width="3" stroke-linejoin="round"/>'+
   '<rect x="1.500" y="1.500" width="145" height="130" rx="17" fill="#c3cfd9" stroke="#26364b" stroke-width="3"/>'+
   '<path d="M18 6.500H130M6.500 18V112" stroke="#f3f7f9" stroke-width="4" stroke-linecap="round"/>'+
   '<rect x="12" y="12" width="124" height="109" rx="9" fill="#102741" stroke="#26364b" stroke-width="2.500"/><rect x="18" y="18" width="112" height="76" rx="6" fill="#215171"/>'+
   '<path d="M74 34V24" stroke="#ffe38e" stroke-width="4"/><circle cx="74" cy="23" r="4.500" fill="#ffe38e"/>'+
   '<rect x="34" y="33" width="80" height="56" rx="14" fill="#ffbd52" stroke="#ffe38e" stroke-width="3"/><rect x="43" y="44" width="62" height="33" rx="10" fill="#0b2641"/>'+
   '<circle cx="61" cy="60" r="6.500" fill="'+ice+'"/><circle cx="87" cy="60" r="6.500" fill="'+ice+'"/>'+
   many(lamps,i=>'<rect x="'+(lamps===5?21+i*22:23+i*36)+'" y="101" width="'+(lamps===5?18:30)+'" height="12" rx="4" fill="'+((radioCrew.started?radioCrew.bots[i].won:i<n)?'#91ffd6':'#455e7d')+'"/>')+'</svg>');
}
// Spare cells in the rack. The clean-air tank and the fan they run stand on top.
function spareRack(place,x,y,w,h){
 const life=spare.sent.length>0,air=spare.sent.length>1,top=h-w*311/448,k=w/448;
 const lamp=(at,on)=>'<rect x="'+at+'" y="'+(top+36*k)+'" width="34" height="9" rx="4" fill="'+(on?ice:'#1a2c40')+'" stroke="#0c1a2a" stroke-width="2"/>';
 const cap=at=>'<rect x="21" y="'+at+'" width="80" height="20" rx="7" fill="#a9b9c6" stroke="#26364b" stroke-width="3"/><path d="M29 '+(at+6)+'H93" stroke="#eef4f7" stroke-width="3" stroke-linecap="round"/><rect x="42" y="'+(at+10)+'" width="38" height="6" rx="3" fill="'+(life?'#bcffbf':'#33506b')+'"/>';
 place('blocks',x,y,w,h,y+h,'<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" style="overflow:visible">'+
   '<ellipse cx="'+w/2+'" cy="'+(h-4)+'" rx="'+w*.52+'" ry="8" fill="#0a2036" opacity=".4"/>'+
   '<image y="'+top+'" width="'+w+'" height="'+w*311/448+'" href="'+roomArt.K4_5+'"/>'+
   many(4,i=>'<svg x="'+(38+i*45)+'" y="'+(top+236*k-66)+'" width="43" height="66" viewBox="0 0 290 448"><image width="290" height="448" href="'+roomArt.K4_6+'"/></svg>')+
   '<ellipse cx="61" cy="'+(top+12)+'" rx="44" ry="5" fill="#0a2036" opacity=".4"/><ellipse cx="172" cy="'+(top+12)+'" rx="54" ry="5" fill="#0a2036" opacity=".4"/>'+
   '<g transform="translate(0 7)"><rect x="28" y="14" width="66" height="118" rx="12" fill="'+(life?'#106b82':'#1c3a56')+'" stroke="#26364b" stroke-width="3"/>'+
   (life?'<circle cx="61" cy="73" r="30" fill="#a9fff0" opacity=".3"/>':'')+
   '<path d="M61 54V92M42 73H80" stroke="'+(life?'#bcffbf':'#829fc4')+'" stroke-width="13" stroke-linecap="round"/><path d="M36 38V108" stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round"/>'+cap(6)+cap(118)+
   '<g transform="translate(172 71) scale(.86)"><path d="M-54 70H54L60 80H-60Z" fill="#8b9db0" stroke="#26364b" stroke-width="3.500" stroke-linejoin="round"/>'+
     '<rect x="-76" y="-76" width="152" height="150" rx="27" fill="#a9b9c6" stroke="#26364b" stroke-width="4"/><path d="M-52 -69H52M-69 -50V46" stroke="#eef4f7" stroke-width="5" stroke-linecap="round"/>'+
     many(4,i=>'<circle cx="60" cy="60" transform="rotate('+90*i+')" r="4.500" fill="#dfe7ee" stroke="#3a4a5e" stroke-width="2"/>')+
     '<circle r="65" fill="#0a1930" stroke="'+(air?'#69ffdf':'#4c70a1')+'" stroke-width="6"/>'+
     '<g class="'+(air?'airFan':'')+'">'+many(6,i=>'<path transform="rotate('+60*i+')" d="M0 0C-12 -13 -33 -22 -26 -43Q-20 -60 1 -57C14 -56 23 -45 11 -31Q0 -17 0 0" fill="'+(air?'#8eeaf2':'#80a3c0')+'" stroke="#1e436a" stroke-width="3"/>')+'</g>'+
     '<circle r="16" fill="#ffca55" stroke="#173059" stroke-width="5"/><circle r="7" fill="#ffe9ac"/>'+
     '<path d="M76 -50H92" stroke="#26364b" stroke-width="10"/><circle cx="92" cy="-50" r="7" fill="#fff2c8" stroke="#24375c" stroke-width="3"/>'+
     '<g transform="translate(92 -50) rotate('+(air?0:86)+') scale(.68)"><g class="'+(air?'rackRibbon':'')+'"><path d="M0 -8C25 -29 62 4 108 -10L94 6L108 21C72 33 28 2 0 17Z" fill="#ff6049" stroke="#671e48" stroke-width="3"/><path d="M22 -15L32 9M54 -9L65 17" stroke="#ffe28d" stroke-width="10"/></g></g></g></g>'+
   lamp(44,life)+lamp(155,air)+'</svg>');
}
// The three fuses as before, in a painted case under the main power pipe.
// The tap area is 146 by 250 round it. The drawing keeps its own place and size inside that.
function wallFuses(w,h){
 return '<svg width="100" height="100" viewBox="-58 -72 146 250" preserveAspectRatio="none" style="overflow:visible">'+
   many(2,i=>'<path d="M60 8V-14Q60 -25 71 -25H127" fill="none" stroke="'+(i?'#8aa0ae':'#26364b')+'" stroke-width="'+(i?9:15)+'"/>')+'<rect x="50" y="-7" width="20" height="9" rx="3" fill="#c3cfd9" stroke="#26364b" stroke-width="2.500"/>'+
   '<rect x="5" y="7" width="'+(w-4)+'" height="'+(h-3)+'" rx="13" fill="#10233d" opacity=".3"/>'+
   '<rect x="1.500" y="1.500" width="'+(w-3)+'" height="'+(h-3)+'" rx="12" fill="#8fb39c" stroke="#26364b" stroke-width="3"/>'+
   '<path d="M13 6.500H'+(w-13)+'M6.500 13V'+(h-15)+'" stroke="#d9ecd9" stroke-width="3.500" stroke-linecap="round" fill="none"/>'+
   '<rect x="12" y="12" width="'+(w-24)+'" height="'+(h-24)+'" rx="6" fill="#172a3d" stroke="#26364b" stroke-width="2.500"/>'+
   many(3,i=>{
     const x=20+i*(w-40-18)/2,out=i===2&&!s.fuse;
     return '<circle cx="'+(x+9)+'" cy="24" r="5.500" fill="'+(out?red:ice)+'" stroke="#0c1a2a" stroke-width="2"/>'+
       '<rect x="'+x+'" y="36" width="18" height="'+(h-56)+'" rx="5" fill="'+(out?'#051824':'#8ce5d6')+'" stroke="#a3bfd3" stroke-width="1.500"/>'+
       '<rect x="'+x+'" y="35" width="18" height="10" rx="3" fill="'+sun+'" stroke="#7a5a1c" stroke-width="1.200"/><rect x="'+x+'" y="'+(h-29)+'" width="18" height="10" rx="3" fill="'+sun+'" stroke="#7a5a1c" stroke-width="1.200"/>';
   })+'</svg>';
}
// Lamps set in the skirting on both sides. They run to the same far point as the floor.
function floorLights(place){
 const on=s.fuse,up=(x,k)=>(x).toFixed(1)+' '+(k*(1000-x)-200).toFixed(1);
 let lamps='',glow='';
 for(let i=0;i<6;i++){
   const near=1000-1/(1/868+i*(1/590-1/868)/5.72),end=1000-1/(1/868+(i+.72)*(1/590-1/868)/5.72);
   const quad=(a,b)=>'M'+up(near,a)+'L'+up(end,a)+'L'+up(end,b)+'L'+up(near,b)+'Z';
   lamps+='<path d="'+quad(1.186,1.244)+'" fill="#1e3447" stroke="#1d2c44" stroke-width="3" stroke-linejoin="round"/><path d="'+quad(1.194,1.236)+'" fill="'+(on?'#fffab3':'#526c7b')+'"/>'+
     (on?'<path d="'+quad(1.18,1.25)+'" fill="#ffe98c" opacity=".35" filter="url(#lampSoft)"/>':'');
 }
 // The light falls on the floor beside the wall and fades out.
 const edge=y=>1000-(y+200)/1.28,pool='M'+edge(545)+' 545L'+edge(952)+' 952H'+(edge(952)+175)+'L'+(edge(545)+85)+' 545Z';
 glow='<g clip-path="url(#floorOnly)"><path d="'+pool+'" fill="#fff0a6" opacity=".62" filter="url(#poolSoft)"/></g>';
 const sheet=(id,z,flip,inside)=>place(id,flip?1000:0,0,1000,1125,z,'<svg width="100" height="100" viewBox="0 0 1000 1125" preserveAspectRatio="none"><defs><filter id="lampSoft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>'+
   '<filter id="poolSoft" x="-60%" y="-30%" width="220%" height="160%"><feGaussianBlur stdDeviation="30"/></filter><clipPath id="floorOnly"><path d="M473 473L'+edge(952)+' 952H1000V473Z"/></clipPath></defs>'+
   '<g'+(flip?' transform="translate(1000 0) scale(-1 1)"':'')+'>'+inside+'</g></svg>');
 for(const flip of [false,true]){
   sheet('floor-lights',2,flip,lamps);
   if(on)sheet('floor-glow',1,flip,glow);
 }
}
// One of the painted tiles, with a corner that won't lie flat.
function looseTile(){
 const box=inside=>'<svg width="100" height="100" viewBox="1480 640 272 172" preserveAspectRatio="none" style="overflow:visible"><defs><linearGradient id="tileTop" x1="0" y1="0" x2="1" y2=".35"><stop stop-color="#abb7ba"/><stop offset=".45" stop-color="#98a8b0"/><stop offset="1" stop-color="#8697a5"/></linearGradient></defs>'+inside+'</svg>';
 const shape=(d,fill,wide=2.5)=>'<path d="M'+d+'Z" fill="'+fill+'" stroke="#4b5d6b" stroke-width="'+wide+'" stroke-linejoin="round"/>';
 const pit=shape('1489 654L1632 654L1742 801L1568 801','#14273a');
 // Taken up, it lies on the floor beside the hole.
 if(s.taken.platechip)return box(pit+'<path d="M1496 658H1630L1647 681H1508Z" fill="#0a1624"/>'+
   '<g fill="#7f97a8" opacity=".8"><ellipse cx="1622" cy="752" rx="26" ry="6"/><ellipse cx="1668" cy="768" rx="12" ry="3"/><ellipse cx="1606" cy="735" rx="8" ry="2.500"/></g>'+
   '<path d="M1331 676L1478 662L1560 812L1384 826Z" fill="#0a2036" opacity=".34"/>'+shape('1376 814L1548 799V806L1378 822','#667a88')+shape('1326 668L1470 654L1548 799L1376 814','url(#tileTop)')+
   '<path d="M1332 671L1466 658" stroke="#d6e0e4" stroke-width="2.500" stroke-linecap="round"/>');
 return box(pit+'<path d="M1568 801L1742 801L1690 808L1556 812Z" fill="#0a2036" opacity=".4"/>'+
   shape('1560 780L1742 800V804L1561 788','#667a88',2)+shape('1489 654L1632 654L1742 800L1560 780','url(#tileTop)')+
   '<path d="M1562 777L1738 797" stroke="#d6e0e4" stroke-width="2.500" stroke-linecap="round"/>');
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # The painting replaces the drawn shell, its door and its arrow.
    patch("nav:'K1',", "nav:'K1',power:'K2',")
    patch("!['nav','weapons',", "!['power','nav','weapons',")
    patch(" if(room==='nav'&&dir==='north')return", " if(room==='power'&&dir==='north')return [[824,93,1176,452],...doors.north.slice(1)];\n if(room==='nav'&&dir==='north')return")

    # The wire board fills the frame on the left wall. The fuse box hangs under the power pipe.
    patch("power:{board:[392,141,274,268,545,664],alloc:[677,207,174,222,772,557],\n   blocks:[1180,167,397,260,1377,550]}",
          "power:{board:[60,172,346,636,440,690],alloc:[572,186,224,284,840,560],\n   blocks:[1222,160,248,305,1180,560]}")
    patch("fusebox:['power','fuse box',['fusebox','switch box','box'],[98,313,192,249],[427,657]],",
          "fusebox:['power','fuse box',['fusebox','switch box','box'],[482,172,92,112],[514,560]],")
    patch("['plate','tile','loose plate'],[1468,746,240,148],[1360,795],", "['plate','tile','loose plate'],[1480,640,272,172],[1436,640],")
    patch("   case 'hop':place(key,x,y,w,h,429,wallScreen(signalFace(),w,h));return true;",
          """   case 'board':place(key,0,0,420,420,392,runwayBoard());return true;
   case 'alloc':robotBench(place,x,y,w,h);return true;
   case 'blocks':spareRack(place,x,y,w,h);return true;
   case 'hop':place(key,x,y,w,h,429,wallScreen(signalFace(),w,h));return true;""")
    patch("function fitNavigation(plan){", FIT + "function fitNavigation(plan){")
    patch("\nfitNavigation(plan);", "\nfitNavigation(plan);\nfitPower(plan);")

    # Once the tile is up there is a hole, so the cadet walks round it. Before that the floor feels like any other.
    patch(" const obstacles={\n", " const obstacles={\n   power:s.taken.platechip?[[1489,648,1760,818]]:[],\n")
    # The repair robot may be waiting on that tile when it comes up. It waits by the cadet instead,
    # and does not follow old footsteps back across the hole.
    patch(" const obstacles={\n", " const mate=S.tally;\n"
          " if(s.taken.platechip&&mate?.robotRoom==='ks_power'&&mate.rx>1474&&mate.rx<1790&&mate.ry>640&&mate.ry<826)Object.assign(mate,{rx:1330,ry:648});\n"
          " const obstacles={\n")
    patch("while (robotTrail.length > 1 && Math.hypot(p[0] - S.rx, p[1] - S.ry) < 6)",
          "while (robotTrail.length > 1 && (Math.hypot(p[0] - S.rx, p[1] - S.ry) < 6 || !walkable(R, p[0], p[1])))")

    # Both side frames hold a flat picture, laid along the wall.
    patch(" if(id==='nav')place('nav-display',0,0,420,420,392,partsBoard(displaySystems.nav));",
          " if(id==='nav'||id==='power')place(id+'-display',0,0,420,420,392,partsBoard(displaySystems[id]));")
    mark = html.index('.fixture[data-prop="shield-display"] {')
    html = html[:mark] + on_wall("board", (0, 0), (420, 420), 104, 368, 349, 735, (.03, .09)) + "\n" \
        + on_wall("power-display", (0, 0), (420, 420), 1650, 1890, 206, 454, (-.09, 0)) + "\n" + html[mark:]

    patch(".airFan{", ".rackRibbon{animation:rackWave .45s ease-in-out infinite alternate}@keyframes rackWave{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}\n .airFan{")

    # Fuses, floor lights and the loose tile.
    start = html.index(" if(id==='power'){\n   for(const x of [425,1350])place('floor-lights'")
    end = html.index(" const paint={chair:", start)
    html = html[:start] + " if(id==='power')floorLights(place);\n" + html[end:]
    patch("fusebox:fuseBoxArt,plate:plateArt}", "fusebox:()=>wallFuses(92,112),plate:looseTile}")
    patch("||key==='bolt'?'':floorShadow)", "||key==='bolt'||key==='plate'?'':floorShadow)")

    marker = "// All supply crates use the same closed C5 sprite."
    patch(marker, "/*POWER-PICTURES*/" + marker)
    return html.replace("/*POWER-PICTURES*/", pictures(), 1)

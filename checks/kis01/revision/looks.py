"""Make each thing stand, hang or lie where it really could.

Marc, 24 December: "We need to make sure these 3d visuals work and are aligned."
Faults found by .claude/agents/look-checker.md. No words, numbers or finds change.
"""


BOARD = r"""function shieldBoard(){
 let board='<rect x="6" y="7" width="414" height="418" rx="22" fill="#10233d" opacity=".3"/>'+
   '<rect x="3" y="3" width="414" height="414" rx="22" fill="#49657d" stroke="#12253a" stroke-width="6"/>'+
   '<path d="M10 24Q10 10 26 10H394" fill="none" stroke="#c6d8e3" stroke-width="5" stroke-linecap="round"/>'+
   '<rect x="24" y="24" width="372" height="372" rx="8" fill="#112841" stroke="#0c1a2a" stroke-width="6"/>'+
   '<path d="M210 27V393M27 210H393" stroke="#05172c" stroke-width="9"/><path d="M212 27V393M27 212H393" stroke="#5b7186" stroke-width="3"/>';
 for(const [x,y] of [[14,14],[406,14],[406,406],[14,406]])board+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="#a3b6c4" stroke="#223849" stroke-width="2"/>';
 [[117,112],[303,112],[117,298],[303,298]].forEach(([x,y],i)=>{
   board+=exhibitIcon(displaySystems.shield,i).replace('<svg ','<svg x="'+(x-68)+'" y="'+(y-74)+'" width="136" height="136" ')+
     '<path d="M'+(x-38)+' '+(y+72)+'H'+(x+38)+'" stroke="'+PTIER[i][1]+'" stroke-width="6" stroke-linecap="round"/>';
 });
 return '<svg width="100" height="100" viewBox="0 0 420 420" preserveAspectRatio="none" style="overflow:visible">'+board+'</svg>';
}

"""


def solve(rows):
    """Plain Gaussian elimination. The last number in each row is the answer side."""
    n = len(rows)
    for i in range(n):
        best = max(range(i, n), key=lambda k: abs(rows[k][i]))
        rows[i], rows[best] = rows[best], rows[i]
        rows[i] = [v / rows[i][i] for v in rows[i]]
        for k in range(n):
            if k != i:
                rows[k] = [a - rows[k][i] * b for a, b in zip(rows[k], rows[i])]
    return [row[-1] for row in rows]


def on_wall(prop, at, size, wall, left, right, top, bottom):
    """CSS that lays a flat picture on a painted side wall.

    `wall` holds two painted lines (height at x = 0, slope) that run along the wall, and
    how far its upright lines lean at `left` and `right`. `top` and `bottom` say how far
    down between those lines the picture goes. The browser then does true perspective,
    so everything in the picture gets smaller towards the far end together.
    """
    (y1, s1), (y2, s2), lean = wall
    def point(x, down, tilt):
        high = y1 + s1 * x
        y = high + (y2 + s2 * x - high) * down
        return x + tilt * (y - high) - at[0], y - at[1]
    corners = [point(left, top, lean[0]), point(right, top, lean[1]), point(right, bottom, lean[1]), point(left, bottom, lean[0])]
    w, h = size
    rows = []
    for (u, v), (x, y) in zip([(0, 0), (w, 0), (w, h), (0, h)], corners):
        rows += [[u, v, 1, 0, 0, 0, -u * x, -v * x, x], [0, 0, 0, u, v, 1, -u * y, -v * y, y]]
    a, b, c, d, e, f, g, k = solve(rows)
    cells = ",".join(f"{n:.7g}" for n in (a, d, 0, g, b, e, 0, k, 0, 0, 1, 0, c, f, 0, 1))
    return f'.fixture[data-prop="{prop}"] {{transform-origin:0 0; transform:matrix3d({cells})}}'


# Shield Bay's left wall: a line that rises a little, as the wall does between the ceiling
# and the height of the door tops, and the top of the green band.
SHIELD_WALL = ((198, -.125), (720, -.972), (0, .075))


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # Arrival Dock: the window and the screen end before the corner of the room.
    patch("box:[1330,72,1576,243],stand:[1440,550]", "box:[1326,84,1536,228],stand:[1440,550]")
    patch("box:[1328,250,1616,507],stand:[1464,589]", "box:[1326,234,1536,500],stand:[1450,589]")
    patch("place('earth',1335,86,233,149,31,", "place('earth',1336,98,184,118,31,")
    patch("place('rescue_monitor',1336,254,264,194,448,", "place('rescue_monitor',1327,240,186,149,448,")
    # The hat sits level on its crate.
    patch("(key==='hooks'?'':shade)+stamp(tile,0,0,100,100,w/h));",
          "key==='cap'?'<ellipse cx=\"49\" cy=\"99\" rx=\"43\" ry=\"6\" fill=\"#0e1c2d\" opacity=\".42\"/><g transform=\"translate(0 9) rotate(-13 50 60)\">'+stamp(tile,0,0,100,100,w/h)+'</g>':\n"
          "        (key==='hooks'?'':shade)+stamp(tile,0,0,100,100,w/h));")
    # Pip's keypad covers the painted plate behind it. His scratched name has clear metal.
    patch("""return '<svg x="46" y="20" width="35" height="48" viewBox="0 0 36 78" preserveAspectRatio="none">'+
    '<g transform="translate(6 5) scale(.9 .8) rotate(-5 10 8)">'+path(""", """return '<svg x="21" y="43" width="25" height="12" viewBox="0 0 36 20" preserveAspectRatio="none">'+
    '<g transform="translate(6 3) scale(.9 .8) rotate(-5 10 8)">'+path(""")
    patch("path(scratches,'none','#f7ead4',1.1)+'</g></g>'+\n", "path(scratches,'none','#f7ead4',1.1)+'</g></g></svg>'+\n    '<svg x=\"49\" y=\"21\" width=\"38\" height=\"48\" viewBox=\"0 0 36 78\" preserveAspectRatio=\"none\">'+\n")

    # Dining Hall: the picture hangs on clear wall. The note is pinned to the counter.
    patch("place('photo',1349,212,158,158,374,shade(85,49,5)+art('photo',s));",
          "place('photo',1415,238,103,103,374,'<rect x=\"3\" y=\"17\" width=\"98\" height=\"73\" fill=\"#10233d\" opacity=\".3\"/>'+art('photo',s));")
    patch("sprite('tray','Toast',1455,803,78,907,shade(64,48,34,.23));",
          "place('tray',1464,769,60,34,907,shade(66,48,34,.23)+image('Toast'));")
    patch("place('note',1018,350,166,119,465,paper);", "place('note',1043,368,108,78,465,paper);")
    for old, new in (('<g transform="rotate(-6 50 50)">\'+\n    \'<path d="M7 15H91V96H7Z" fill="#462c1d" opacity=".6"/>', '<g transform="rotate(-3 50 50)">\'+\n    \'<path d="M7 15H91V96H7Z" fill="#462c1d" opacity=".28"/>'),
                     ('fill="#fff5d0" stroke="#7e4b30" stroke-width="2"/>', 'fill="#fff5d0" stroke="#4a3a3c" stroke-width="1.2"/>'),
                     ('fill="#dfb978" stroke="#7e4b30" stroke-width="2"/>', 'fill="#dfb978" stroke="#4a3a3c" stroke-width="1.2"/>'),
                     ('stroke="#856048" stroke-width="5"/>', 'stroke="#9a7a62" stroke-width="3.4"/>')):
        patch(old, new)

    # Shield Bay: each screen is set into its alcove, in the station's grey frame.
    patch("battle:[535,179,234,208,502,636]", "battle:[530,167,242,240,502,636]")
    patch("grid:[1230,179,234,208,1490,634]", "grid:[1225,167,242,240,1490,634]")
    patch("let symbol=key==='battle'||key==='grid'?shieldFace(key):art(type,s);",
          "if(id==='shield'&&(key==='battle'||key==='grid')){place(key,x,y,w,h,y+h,wallScreen(shieldFace(key),w,h));continue}\n   let symbol=art(type,s);")
    # The shield pictures are drawn flat, then laid on the wall as one board.
    patch("place('shield-display',0,0,2000,1125,392,'<svg viewBox=\"0 0 2000 1125\" width=\"100\" height=\"100\" preserveAspectRatio=\"none\">'+panel+'</svg>');",
          "place('shield-display',0,0,420,420,392,shieldBoard());")
    patch("   const panel='<g transform=\"scale(.89 1)\">'+shieldCase()+'</g>';\n", "")
    start = html.index("function shieldCase(){")
    html = html[:start] + BOARD + html[html.index("function drawFurniture(", start):]
    start = html.index('.fixture[data-prop="poster"] {')
    html = html[:start] + on_wall("poster", (299, 206), (106, 148), (*SHIELD_WALL[:2], (.06, .075)), 294, 388, .12, .74) + "\n" + \
        on_wall("shield-display", (0, 0), (420, 420), SHIELD_WALL, 22, 266, 0, .84) + html[html.index("}", start) + 1:]
    # The poster is rolled up above the switch.
    start = html.index("     const fold='<svg width=\"100\" height=\"23\"")
    end = html.index("     const rocker=", start)
    html = html[:start] + """     const fold='<path d="M5 12L96 16V29L5 26Z" fill="#10233d" opacity=".28"/><g stroke="#141a3c" stroke-width="1.6"><path d="M3 5L94 9Q98 16 95 24L4 21Q-1 13 3 5Z" fill="#2b356f"/>'+
       '<path d="M4 9L94 13" stroke="#6272b0" stroke-width="2.6"/><ellipse cx="95" cy="16.5" rx="4" ry="7.6" fill="#efe6d2"/>'+
       '<path d="M95 12Q98 17 95 20Q93 17 95.500 15" fill="none" stroke-width="1"/>'+
       '<path d="M22 3.500L29 3.800V24.500L22 24.200ZM70 5.500L77 5.800V25.500L70 25.200Z" fill="#c3cfd9" stroke="#26364b" stroke-width="1.2"/></g>';
""" + html[end:]
    # Floor covers follow the lines of the floor.
    for tile, item in (("G4_3", "s.up&&!s.taken.card?stamp('A2_2',20,0,64,90,w/h):''"), ("G4_4", "s.raised&&!s.taken.key?stamp('A2_3',15,0,70,96,w/h):''")):
        patch(f"return image('{tile}',x,y,w,h,2,false,{item});",
              f"place(key,x,y,w,h,2,onFloor(stamp('{tile}',0,0,100,100,w/h)+({item}),x,w,h));return true;")
    patch("stamp(s.passage?'G5_6':'G5_5',0,0,100,100,220/137);", "onFloor(stamp(s.passage?'G5_6':'G5_5',0,0,100,100,220/137),1280,220,137);")
    # The robot's loose arm has a shoulder. Its face follows its visor.
    patch("""'<g transform="translate(9 6)"><g class="arm">'+rect(83,63,36,11,'#79a9c6',4,ink,3)+
     path('M114 62L122 57L128 59L122 65V72L128 77L122 80L114 75Z','#f9c665',ink,2)+'</g>'+
     at(74,57,.23,nut)+'</g></svg>');""", """'<g transform="translate(9 6)"><g class="arm" stroke-linejoin="round" stroke-linecap="round">'+
     path('M84 64L112 65.500V72.500L84 74Z','#b9c7d2','#2c3a4e',1.3)+path('M87 66.500L110 67.600','none','#eef4f7',1.6)+
     path('M111 62.500L117 63V75L111 75.500Z','#7f93a6','#2c3a4e',1.3)+
     path('M116 65Q119 57 128 60L126.500 63.500Q121 62.500 120.500 67V71Q121 75.500 126.500 74.500L128 78Q119 81 116 73Z','#9fb1c0','#2c3a4e',1.3)+'</g>'+
     circle(84,69,8.600,'#8fa3b4','#2c3a4e',1.3)+circle(84,69,5,'#d9a441','#2c3a4e',1.1)+path('M81 69H87','none','#6b4a16',1.4)+'</g></svg>');
   const face=sprite.querySelector('svg:not(.repair-parts) rect');
   if(face)face.outerHTML='<path d="M43 38Q64 33 84 37Q91 45 90.500 54Q90 61 85 63.500Q64 67 45 63.500Q40 61 40 53Q40 43 43 38Z" fill="#1a2330"/>';""")

    # Crawl Tunnel: the lamp is a wall lamp, not a person's height. The hose rests on the table.
    patch("lamp:[462,175,165,208,592,555]", "lamp:[505,172,134,160,592,555]")
    patch("""case 'lamp':return image('G5_1',x,y,w,h,400,false,'<ellipse cx="54" cy="58" rx="19" ry="16" fill="#fff5b5" opacity=".55"/>');""",
          """case 'lamp':place(key,x+22,y+12,88,131,400,'<ellipse cx="62" cy="62" rx="24" ry="22" fill="#fff5b5" opacity=".5"/>'+stamp('G5_1',0,0,100,100,88/131));return true;""")
    patch("case 'pipe':return image('G5_2',1238,184,225,170,415,true);",
          """case 'pipe':place(key,1238,184,225,170,415,'<ellipse cx="46" cy="75" rx="47" ry="8" fill="#0a2036" opacity=".4"/>'+stamp('G5_2',0,0,100,100,225/170));return true;""")

    # Old Store: the chest and the cable lie on the floor, clear of the door frame.
    patch("chest:[435,301,237,193,594,579],curtain:[1162,130,300,315,1248,550]", "chest:[446,330,237,193,600,590],curtain:[1182,130,300,315,1262,550]")
    patch("cable:[685,345,180,148,781,569]", "cable:[693,446,158,113,771,612]")
    patch("print:[1423,338,147,107,1478,549]", "print:[1436,286,100,118,1452,549]")
    patch("hooks:['store','hooks','Three hooks hang from a metal rail. The middle one is polished smooth.',5,647,157,193,73,740,556]",
          "hooks:['store','hooks','Three hooks hang from a metal rail. The middle one is polished smooth.',5,612,157,193,73,740,556]")
    patch("case 'cable':return image('G6_6',x,y,w,h,y+h,true);",
          """case 'cable':place(key,x,y,w,h,2,'<ellipse cx="49" cy="47" rx="48" ry="39" fill="#0a2036" opacity=".3"/>'+stamp('G6_6',0,0,100,100,w/h));return true;""")
    patch("     const offset=s.chest?47:0;\n     return image(s.chest?'G6_2':'G6_1',x,y-offset,w,h+offset,y+h,true,\n",
          "     const offset=s.chest?47:0;\n     cornerShadow(place,'chest',x,y,w,h,[[-2,85],[28,102],[104,84],[88,74]]);\n     return image(s.chest?'G6_2':'G6_1',x,y-offset,w,h+offset,y+h,false,\n")
    start = html.index("     (s.passage?stamp('G5_4',0,0,100,100,186/196):")
    end = html.index(" :\n     onFloor(", start)
    html = html[:start] + "     ''" + html[end:]
    patch("   place('grille',x,y,u-x,v-y,latch?500:1,hatch);", "   if(latch)wallHatch(place);else place('grille',x,y,u-x,v-y,1,hatch);")
    patch("store:{to:'survey',box:[153,364,339,560]", "store:{to:'survey',box:[165,380,325,610]")

    # Behind the curtain: a picture of Earth on the wall, and two seats on the floor.
    start = html.index("     const scene='<rect x=\"5\" y=\"4\"")
    # The seats stand there all the time. Closed, the curtain hides all but their feet.
    end = html.index("     place(key,x,y,w,h,y+h,(s.curtain?scene:'')", start)
    patch("(s.curtain?scene:'')+stamp(s.curtain?'G6_5':'G6_4',0,0,100,100,w/h));", "scene+(s.curtain?stamp('G6_5',0,0,100,100,w/h):'<g transform=\"translate(0 9.350) scale(1 .9065)\">'+stamp('G6_4',0,0,100,100,w/h)+'</g>'));")
    html = html[:start] + """     const scene='<rect x="22" y="25" width="55" height="39" fill="#10233d" opacity=".3"/>'+
       '<rect x="21" y="23" width="55" height="39" fill="#fff7e2" stroke="#4a3a3c" stroke-width=".8"/>'+
       '<svg x="23.500" y="25.500" width="50" height="34" viewBox="886 119 142 116" preserveAspectRatio="xMidYMid slice"><image href="'+roomArt.F1+'" width="2000" height="1125"/></svg>'+
       '<ellipse cx="50" cy="104" rx="37" ry="3" fill="#0a2036" opacity=".4"/>'+
       stamp('A3_1',15,54,34,51,w/h)+stamp('A3_1',50,54,34,51,w/h)+stamp('A3_3',22,69,19,16,w/h);
""" + html[end:]

    # Only the corner of the old photo shows beside the curtain, just as the words say.
    patch("""place(key,x,y,w,h,510,'<g transform="rotate(6 50 50)">'+albumStill('B3')+'</g>');""",
          """place(key,1410,300,110,80,440,albumStill('B3')+'<path d="M88 4L101 16L96 24L82 11Z" fill="#f6e7a8" opacity=".85"/>');""")

    # Observatory: both prints stand on the desk and lean on the wall.
    patch("place('survey-print-'+i,x,312,62,42,446+i,", "place('survey-print-'+i,x,330,62,42,446+i,")
    patch('<ellipse cx="50" cy="100" rx="51" ry="4" fill="#10233d" opacity=".45"/>\'+art(photo,s));', '<ellipse cx="50" cy="84" rx="48" ry="5" fill="#10233d" opacity=".45"/>\'+art(photo,s));')
    # The Dock's vent stays clear of the corner.
    patch("place('dockvent',458,104,142,88,406,", "place('dockvent',468,104,142,88,406,")
    # The opened lunch lies on the desk with its string beside it.
    patch("     const person=key==='kit';\n", "     const person=key==='kit';\n     if(key==='parcel'&&s.unwrapped){openLunch(place,x,y,w,h);continue}\n")
    # The hatch keeps its shape when its cover swings up.
    patch("onFloor(stamp(s.passage?'G5_6':'G5_5',0,0,100,100,220/137),1280,220,137);", "onFloor(s.passage?openHatch():stamp('G5_5',0,0,100,100,220/137),1280,220,137)+(s.passage?hatchCover():'');")
    # A smaller key and card lie on their covers. The star fits its vent. The badge lies in the chest.
    patch("stamp('A2_2',20,0,64,90,w/h)", "stamp('A2_2',28,12,46,66,w/h)")
    patch("stamp('A2_3',15,0,70,96,w/h)", "'<g transform=\"translate(0 26) scale(1 .7)\">'+stamp('A2_3',26,4,48,80,w/h)+'</g>'")
    patch("stamp('F3_3',16,10,68,70,157/98)", "stamp('F3_3',24,20,52,55,157/98)")
    patch("stamp('G6_3',29,43,39,18)", "stamp('G6_3',32,41,33,14)")
    patch("stamp('A2_1',33,34,34,23,w/h)", "stamp('A2_1',34,37,32,22,w/h)")
    # The stairs under the crate follow the floor. Their light stays inside.
    patch("place('steps',x-6,y+30,w+10,h-35,2,stairArt());", "place('steps',x-6,y+30,w+10,h-35,2,onFloor(stairArt(),x,w,(h-35)*.35));")
    patch("(lit?'<path d=\"M10 86H92L102 107H0Z\" fill=\"#ffd27c\" opacity=\".36\"/>'+", "(lit?''+")

    patch("function paintFG(id,key,place,x,y,w,h){", """// The far side of a floor cover leans towards the middle of the room, like the tiles.
function onFloor(inside,x,w,h){
 const lean=(1000-x-w/2)*h*.00109/w;
 return '<g transform="matrix(1 0 '+-lean+' 1 '+lean*100+' 0)">'+inside+'</g>';
}
// A thing seen corner-on has a corner-on shadow. Points are parts of its box.
function cornerShadow(place,key,x,y,w,h,points){
 place(key+'-shadow',x,y,w,h,3,'<path d="M'+points.map(p=>p.join(' ')).join('L')+'Z" fill="#0a2036" opacity=".34" stroke="#0a2036" stroke-width="5" stroke-linejoin="round"/>');
}
function wallScreen(inside,w,h){
 const screw=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="4.500" fill="#dfe7ee" stroke="#3a4a5e" stroke-width="1.5"/><path d="M'+(x-2.5)+' '+(y+1.5)+'L'+(x+2.5)+' '+(y-1.5)+'" stroke="#3a4a5e" stroke-width="1.4"/>';
 return '<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" style="overflow:visible">'+
   '<rect x="5" y="8" width="'+(w-4)+'" height="'+(h-3)+'" rx="20" fill="#10233d" opacity=".3"/>'+
   '<rect x="1.500" y="1.500" width="'+(w-3)+'" height="'+(h-3)+'" rx="19" fill="#c3cfd9" stroke="#26364b" stroke-width="3"/>'+
   '<path d="M20 6.500H'+(w-20)+'M6.500 20V'+(h-24)+'" stroke="#f3f7f9" stroke-width="4" stroke-linecap="round" fill="none"/>'+
   '<path d="M22 '+(h-7)+'H'+(w-22)+'" stroke="#8b9db0" stroke-width="5" stroke-linecap="round"/>'+
   [[13,13],[w-13,13],[13,h-13],[w-13,h-13]].map(p=>screw(...p)).join('')+
   '<svg x="19" y="19" width="'+(w-38)+'" height="'+(h-38)+'" viewBox="0 0 100 100" preserveAspectRatio="none">'+inside+'</svg></svg>';
}
function openHatch(){
 // The same frame as the closed cover, with a ladder down.
 return stamp('G5_5',0,0,100,100,220/137)+
   '<path d="M26 40H76L91 90H8Z" fill="#0d1b2a" stroke="#26364b" stroke-width="1"/><path d="M26 40L8 90L15 90L31 48Z" fill="#33475b"/><path d="M76 40L91 90L84 90L71 48Z" fill="#22344a"/>'+
   '<path d="M36 52V90M66 52V90" stroke="#a9b9c6" stroke-width="2.4"/><path d="M36 60H66M35 71H67M34 83H68" stroke="#a9b9c6" stroke-width="2.600"/>';
}
function hatchCover(){
 const slot=(x,y,w)=>'<path d="M'+x+' '+y+'h'+w+'l.400 -11h-'+(w+.8)+'Z" fill="#26364b" stroke="#55677a" stroke-width=".5"/>';
 // It stands straight up from the back edge of the frame.
 return '<g transform="translate(-17 0)">'+
   '<path d="M20 35L82 35L85 -10L17 -10Z" fill="#8597a7" stroke="#26364b" stroke-width="1.200" stroke-linejoin="round"/>'+
   '<path d="M19 -7.500H83" stroke="#dce5ec" stroke-width="1.600"/><path d="M23 31H79L81 -5H21Z" fill="#a3b2bf" stroke="#55677a" stroke-width=".6"/>'+
   [0,1,2,3,4,5,6,7].map(i=>slot(25+i*6.6,11,3)+slot(25.3+i*6.5,27,3)).join('')+
   '<path d="M30 33.500h7v4h-7ZM65 33.500h7v4h-7Z" fill="#5d7084" stroke="#26364b" stroke-width=".8"/></g>';
}
function openLunch(place,x,y,w,h){
 place('parcel',x,y,w,h,449,'<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" style="overflow:visible">'+
   '<ellipse cx="52" cy="'+(h-8)+'" rx="46" ry="7" fill="#10233d" opacity=".34"/>'+
   (s.shared?'<svg x="76" y="'+(h-66)+'" width="34" height="56" viewBox="0 0 100 100" preserveAspectRatio="none">'+stamp('Jar',0,0,100,100,34/56)+'</svg>':'')+
   '<g transform="translate(0 '+(h-58)+') scale(1 .82)"><svg width="104" height="72" viewBox="0 0 100 100" preserveAspectRatio="none">'+stamp('A1_3',0,0,100,100,104/72)+'</svg></g>'+
   (s.taken.string?'':'<ellipse cx="'+(w+11)+'" cy="'+(h-8)+'" rx="19" ry="4" fill="#10233d" opacity=".3"/><svg x="'+(w-8)+'" y="'+(h-26)+'" width="38" height="20" viewBox="0 0 100 100" preserveAspectRatio="none">'+stamp('A1_4',0,0,100,100,416/303)+'</svg>')+'</svg>');
}
// The metal cover on the Old Store's left wall, drawn along that wall.
function wallHatch(place){
 // Between the painted ceiling line and the top of the skirting, the way the wall goes.
 const at=(u,v)=>{const tall=x=>851-1.29*x,L=148,R=282,near=tall(L),far=tall(R),x=L+(R-L)*u*near/((1-u)*far+u*near),
   y=62+.183*x+(851-1.29*x)*(.587+.2485*v);return [x+.08*(y-62-.183*x)-150,y-370].map(n=>n.toFixed(1)).join(' ')};
 const quad=(a,b,c,d,fill,line='#26364b',wide=2)=>'<path d="M'+[at(a,b),at(c,b),at(c,d),at(a,d)].join('L')+'Z" fill="'+fill+'" stroke="'+line+'" stroke-width="'+wide+'" stroke-linejoin="round"/>';
 let inside='<g transform="translate(5 5)" opacity=".3">'+quad(0,0,1,1,'#10233d','none')+'</g>'+quad(0,0,1,1,'#a9b9c6','#26364b',2.6)+
   '<path d="M'+at(.03,.02)+'L'+at(.97,.02)+'" stroke="#eef4f7" stroke-width="2.500" stroke-linecap="round"/>';
 if(s.passage){
   inside+=quad(.09,.07,.91,.93,'#101f30');
   for(let i=0;i<4;++i)inside+=quad(.24,.18+i*.2,.76,.22+i*.2,'#b9c7d2','#26364b',1.5);
   inside+=quad(.2,.07,.29,.93,'#8fa3b4','#26364b',1.6)+quad(.71,.07,.8,.93,'#8fa3b4','#26364b',1.6);
 }else{
   inside+=quad(.09,.07,.91,.93,'#7f95a7','#3a4a5e',1.6);
   for(let i=0;i<5;++i)inside+=quad(.16,.13+i*.088,.84,.18+i*.088,'#1b2c3f','#3a4a5e',1.2);
   inside+='<path d="M'+[at(.17,.6),at(.47,.57),at(.5,.82),at(.4,.87),at(.2,.86)].join('L')+'Z" fill="#fff3dc" stroke="#5b4b45" stroke-width="1.500" stroke-linejoin="round"/>'+
     '<path d="M'+at(.5,.82)+'L'+at(.41,.78)+'L'+at(.4,.87)+'Z" fill="#dcc7a4" stroke="#5b4b45" stroke-width="1.200" stroke-linejoin="round"/>'+
     quad(.62,.62,.8,.86,'#566c80','#26364b',1.5)+quad(.66,.65,.76,.83,'#f3b93c','#6b4a16',1.6)+
     '<path d="M'+at(.68,.67)+'L'+at(.68,.8)+'" stroke="#ffe28d" stroke-width="2.200" stroke-linecap="round"/>';
 }
 for(const p of [[.045,.035],[.955,.035],[.045,.965],[.955,.965]]){const [x,y]=at(...p).split(' ');inside+='<circle cx="'+x+'" cy="'+y+'" r="2.600" fill="#dfe7ee" stroke="#3a4a5e"/>'}
 place('grille',150,370,190,250,500,'<svg width="100" height="100" viewBox="0 0 190 250" preserveAspectRatio="none" style="overflow:visible">'+inside+'</svg>');
}
// The chest takes up floor now, so nobody walks through it. An older save
// with boots or a dropped item there steps out beside it.
function fitStore(plan){
 const store=plan.rooms.ks_store;
 store.blocks.push([[430,450],[684,450],[684,524],[430,524]]);
 store.furniture.push([430,450,684,524]);
 plan.layout=Math.max(plan.layout??1,8);
 store.formerFloor=[1,2,3,4,5,6,7].map(from=>({from,box:[396,436,706,546],feet:[600,590],drop:[620,585]}));
}
function paintFG(id,key,place,x,y,w,h){""")
    patch(" bay.furniture.push([1238,785,1590,882]);", " bay.furniture.push([1238,785,1590,882]);\n fitStore(plan);")
    return html

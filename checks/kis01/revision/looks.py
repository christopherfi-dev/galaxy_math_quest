"""Make each thing stand, hang or lie where it really could.

Marc, 24 December: "We need to make sure these 3d visuals work and are aligned."
Faults found by .claude/agents/look-checker.md. No words, numbers or finds change.
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # Arrival Dock: the window and the screen end before the corner of the room.
    patch("box:[1330,72,1576,243],stand:[1440,550]", "box:[1326,84,1536,228],stand:[1440,550]")
    patch("box:[1328,250,1616,507],stand:[1464,589]", "box:[1326,240,1536,500],stand:[1450,589]")
    patch("place('earth',1335,86,233,149,31,", "place('earth',1336,98,184,118,31,")
    patch("place('rescue_monitor',1336,254,264,194,448,", "place('rescue_monitor',1331,262,192,153,448,")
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
          "place('photo',1413,232,114,114,374,'<rect x=\"3\" y=\"17\" width=\"98\" height=\"73\" fill=\"#10233d\" opacity=\".3\"/>'+art('photo',s));")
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
    # The poster is rolled up above the switch.
    start = html.index("     const fold='<svg width=\"100\" height=\"23\"")
    end = html.index("     const rocker=", start)
    html = html[:start] + """     const fold='<g stroke="#141a3c" stroke-width="1.6"><path d="M3 5L94 9Q98 16 95 24L4 21Q-1 13 3 5Z" fill="#2b356f"/>'+
       '<path d="M4 9L94 13" stroke="#6272b0" stroke-width="2.6"/><ellipse cx="95" cy="16.5" rx="4" ry="7.6" fill="#efe6d2"/>'+
       '<path d="M95 12Q98 17 95 20Q93 17 95.500 15" fill="none" stroke-width="1"/></g>';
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
    patch("print:[1423,338,147,107,1478,549]", "print:[1418,304,106,77,1452,549]")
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
    end = html.index("     place(key,x,y,w,h,y+h,(s.curtain?scene:'')", start)
    html = html[:start] + """     const scene='<rect x="22" y="18" width="55" height="45" fill="#10233d" opacity=".3"/>'+
       '<rect x="21" y="16" width="55" height="45" fill="#fff7e2" stroke="#4a3a3c" stroke-width=".8"/>'+
       '<svg x="23.500" y="18.500" width="50" height="40" viewBox="886 119 142 116" preserveAspectRatio="xMidYMid slice"><image href="'+roomArt.F1+'" width="2000" height="1125"/></svg>'+
       '<ellipse cx="50" cy="104" rx="37" ry="3" fill="#0a2036" opacity=".4"/>'+
       stamp('A3_1',15,54,34,51,w/h)+stamp('A3_1',50,54,34,51,w/h)+stamp('A3_3',22,69,19,16,w/h);
""" + html[end:]

    # Observatory: both prints stand on the desk and lean on the wall.
    patch("place('survey-print-'+i,x,312,62,42,446+i,", "place('survey-print-'+i,x,322,62,42,446+i,")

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
// The metal cover on the Old Store's left wall, drawn along that wall.
function wallHatch(place){
 const at=(u,v)=>{const x=178+134*u,far=(624-x)/314,t=250+142*far,b=250+252*far;return [x-150,t+(b-t)*v-370].map(n=>n.toFixed(1)).join(' ')};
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
   inside+='<path d="M'+[at(.17,.6),at(.47,.57),at(.5,.84),at(.4,.89),at(.2,.86)].join('L')+'Z" fill="#fff3dc" stroke="#5b4b45" stroke-width="1.500" stroke-linejoin="round"/>'+
     '<path d="M'+at(.5,.84)+'L'+at(.41,.8)+'L'+at(.4,.89)+'Z" fill="#dcc7a4" stroke="#5b4b45" stroke-width="1.200" stroke-linejoin="round"/>'+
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

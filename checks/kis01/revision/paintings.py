"""Put Gemini's 26 pictures and four ship weapons in KIS.

Marc, 30 December: "Updated images". "Add them in." Not released: he plays a private copy first.
The words, sums, cards, finds, tap areas and saves stay as they are. archive/2026-12-30-gemini-26/cut.py makes the pictures.
Build it last.
"""
from pathlib import Path
import base64, json, re

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-30-gemini-26/textures"


def pictures():
    sizes = json.loads((ART / "sizes.json").read_text())
    art = {p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode() for p in sorted(ART.glob("*.webp"))}
    art["robot"] = art.pop("Bot_body")
    return ("Object.assign(roomArt," + json.dumps(art) + ");\nObject.assign(roomArt.sizes," +
            json.dumps({k: v for k, v in sizes.items() if k in art}) + ");\n")


# ---- The opening ----
OPENING = r"""// Painted pictures for the opening. The sky, the names, the flames and the movement are still drawn here.
const OPENING_ART={};
function openingArt(name){
  const i=OPENING_ART[name]??=Object.assign(new Image(),{src:roomArt[name]});
  return i.complete&&i.naturalWidth?i:null;
}
function openingPaint(name,X,Y,W,turn=0){
  const i=openingArt(name);if(!i)return;
  const H=W*i.naturalHeight/i.naturalWidth;
  cx.save();cx.translate(X,Y);cx.rotate(turn);cx.drawImage(i,-W/2,-H/2,W,H);cx.restore();
}
// A whole scene fills the window. An upright phone shows the part that tells the story, from "focus" across.
function openingScene(name,focus){
  const i=openingArt(name);if(!i)return;
  const k=Math.max(vw/i.naturalWidth,vh/i.naturalHeight),W=i.naturalWidth*k,H=i.naturalHeight*k;
  cx.drawImage(i,Math.min(0,Math.max(vw-W,vw/2-focus*W)),(vh-H)/2,W,H);
}
function earth(X,Y,R){
  const g=cx.createRadialGradient(X,Y,R*.92,X,Y,R*1.3);
  g.addColorStop(0,'rgba(120,180,255,.5)');g.addColorStop(1,'rgba(120,180,255,0)');
  cx.globalCompositeOperation='lighter';cx.fillStyle=g;circ(X,Y,R*1.3);cx.fill();cx.globalCompositeOperation='source-over';
  openingPaint('Earth',X,Y,R*2);
}
// Only the wheel turns. The two panels stay still.
function bigStation(X,Y,R){
  R=Math.min(R,vw/4.9);
  openingPaint('Station_panels',X,Y,R*4.675,.12);
  openingPaint('Station_wheel',X,Y,R*2.2,.12+(calm?0:tNow*.12));
}
function shuttle(X,Y,L,ang,flame){
  cx.save();cx.translate(X,Y);cx.rotate(ang+Math.PI/2);
  if(flame){const f=1+Math.sin(tNow*40)*.2;for(const x of [-.085,.085]){
    for(const [wide,long,c] of [[.045,.26,'rgba(255,170,60,.95)'],[.024,.13,'#fff3b0']]){
      cx.fillStyle=c;cx.beginPath();cx.moveTo(L*(x-wide),L*.36);cx.lineTo(L*x,L*(.36+long*f));cx.lineTo(L*(x+wide),L*.36);cx.fill()}}}
  openingPaint('Shuttle',0,0,L*.76);cx.restore();
}
function openingGalaxies(w,h,R){
  for(const [id,g] of Object.entries(GAL)){
    if(id==='station')continue;
    const X=g.x*w,Y=(g.y*.92+.02)*h;
    openingPaint('Galaxy_'+id,X,Y-R*.12,R*3.1);
    // Keep the whole name inside the window on a phone.
    cx.font='700 14px "Andika", sans-serif';
    const half=cx.measureText(g.name).width/2+14,at=Math.max(half,Math.min(w-half,X));
    pill(g.name,at,Y+R*1.05,true);
    if(w>=520){cx.font=`${Math.max(12,w*.017)}px "Andika", sans-serif`;cx.fillStyle='#dfe6f0';cx.textAlign='center';cx.fillText(BEATLINES[id],X,Y+R*1.05+30)}
  }
}
"""

# ---- The ship ----
WEAPONS = r"""// The painted weapons. Both are the same one: the near one stands on the hull and the far one shows past it.
const gunNear=[48.6,48.6,49.1,48.9],gunFar=[25.89,26.54,25.89,24.58];
const gunArt=(key,x,y,w,i)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+(26.92*roomArt.sizes['Weapon_'+i][1]/roomArt.sizes['Weapon_'+i][0]/.68).toFixed(2)+'" preserveAspectRatio="none" href="'+roomArt[key]+'"/>';
function shipBehind(){
 const guns=S.pv?.Weapons;
 return guns?gunArt('Weapon_'+guns.i+'_far',90.68,gunFar[guns.i],7.54,guns.i):'';
}
"""

ICON = r""" if(system==='Weapons'){
   const [w,h]=roomArt.sizes['Weapon_'+index],tall=96*h/w;
   return `<svg viewBox="0 0 100 100" role="img" aria-label="${PVER[system][index][0]}"><image x="2" y="${50-tall/2}" width="96" height="${tall}" href="${roomArt['Weapon_'+index]}"/></svg>`;
 }
"""

# ---- The rooms ----
ROOMS = {
"steamPipe": r"""function steamPipe(){
 const note='<path d="M164 56Q186 50 204 62" fill="none" stroke="#6b4a2f" stroke-width="2.500"/><g transform="translate(54 -30) rotate(4 166 118)"><rect x="142" y="92" width="50" height="60" rx="2" fill="#10233d" opacity=".25" transform="translate(3 4)"/>'+
   '<rect x="142" y="92" width="50" height="60" rx="2" fill="#fbeec8" stroke="#4a3a2c" stroke-width="2.500"/><circle cx="162" cy="97" r="2.500" fill="#6b4a2f"/>'+
   [34,27,31,20].map((w,i)=>'<path d="M150 '+(108+i*10)+'h'+w+'" stroke="#7c5b39" stroke-width="2.800" stroke-linecap="round"/>').join('')+'</g>';
 return onBoard(248,224,'<ellipse cx="146" cy="207" rx="60" ry="10" fill="#0a2036" opacity=".4"/>'+note+painted('Steam_pipe',2,-8,194,224)+(s.valve?'':painted('Steam',172,34,116,168)));
}
""",
"modelTable": r"""function modelTable(){
 const test=modelTest,ready=!!s.cannonTrial;modelTest='';
 const flash=test?'<g class="blast">'+many(test==='both'?2:1,i=>'<g transform="translate('+(11.5+i*77)+' 45.700)"><circle r="13" fill="#ffb23e" opacity=".55"/><path d="M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z" fill="#ffd35e"/><circle r="5" fill="#fffdf0"/></g>')+'</g>':'';
 return onBoard(448,500,'<ellipse cx="224" cy="492" rx="146" ry="18" fill="#0a2036" opacity=".42"/>'+painted('J4_3',0,155,448,345)+
   [0,1].map(i=>'<rect x="'+(142+i*92)+'" y="318" width="72" height="13" rx="6" fill="'+(i===0||ready?ice:'#41566b')+'" stroke="#1d2c44" stroke-width="3"/>').join('')+
   '<ellipse cx="224" cy="248" rx="112" ry="44" fill="#1b2f45" opacity=".34"/><path d="M212 246V206H236V246Z" fill="#8296a9" stroke="#1d2c44" stroke-width="3"/>'+
   '<g transform="translate(59 68) scale(3.300)"><g class="testHull '+test+'">'+painted('Model_ship',-3.6,-24,107.3,85.4)+flash+'</g></g>');
}
""",
"ammoBox": r"""function ammoBox(){
 return onBoard(200,150,'<ellipse cx="100" cy="143" rx="106" ry="11" fill="#0a2036" opacity=".42"/>'+painted(s.taken.fuse?'Ammo_open':'Ammo_shut',0,s.taken.fuse?-33:-11,200,182.5));
}
""",
"rustyDrone": r"""function rustyDrone(awake=false){
 return onBoard(240,178,'<ellipse cx="122" cy="170" rx="92" ry="11" fill="#0a2036" opacity=".42"/>'+painted(awake?'Drone_awake':'Drone_rusty',11,-15,222,190.7));
}
""",
"wallFuses": r"""function wallFuses(w,h){
 return '<svg width="100" height="100" viewBox="-58 -72 146 250" preserveAspectRatio="none" style="overflow:visible">'+
   many(2,i=>'<path d="M60 8V-14Q60 -25 71 -25H127" fill="none" stroke="'+(i?'#8aa0ae':'#26364b')+'" stroke-width="'+(i?9:15)+'"/>')+'<rect x="50" y="-7" width="20" height="9" rx="3" fill="#c3cfd9" stroke="#26364b" stroke-width="2.500"/>'+
   '<rect x="-3" y="7" width="108" height="112" rx="10" fill="#10233d" opacity=".3"/>'+painted('Fuse_box',-8,0,108,112.4)+
   many(3,i=>{
     const x=16+i*21,out=i===2&&!s.fuse;
     return '<circle cx="'+(x+9)+'" cy="34" r="5" fill="'+(out?red:ice)+'" stroke="#0c1a2a" stroke-width="2"/>'+
       '<rect x="'+x+'" y="44" width="18" height="50" rx="5" fill="'+(out?'#051824':'#8ce5d6')+'" stroke="#a3bfd3" stroke-width="1.500"/>'+
       [42,86].map(y=>'<rect x="'+x+'" y="'+y+'" width="18" height="10" rx="3" fill="'+sun+'" stroke="#7a5a1c" stroke-width="1.200"/>').join('');
   })+'</svg>';
}
""",
"wallHatch": r"""function wallHatch(place){
 const [x,y,w,h]=HATCH_AT;
 place('grille',150,370,190,250,500,'<svg width="100" height="100" viewBox="0 0 190 250" preserveAspectRatio="none" style="overflow:visible">'+
   '<g opacity=".3" transform="translate(5 5)"><path d="M5 104L118 8L127 118L16 220Z" fill="#10233d"/></g>'+painted(s.passage?'Hatch_open':'Hatch_shut',x,y,w,h)+'</svg>');
}
""",
}

TANK = r"""// The clean-air tank. Its cross glows once the spare batteries run it.
const airTank=(x,y,w,life)=>{
 const h=w*289/170,at=(u,v)=>(x+u*w)+' '+(y+v*h);
 return '<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" href="'+roomArt.Tank+'"/>'+
   (life?'<rect x="'+(x+w*.075)+'" y="'+(y+h*.28)+'" width="'+w*.85+'" height="'+h*.56+'" rx="'+w*.05+'" fill="#2ff0c4" opacity=".34"/><path d="M'+at(.5,.45)+'L'+at(.5,.65)+'M'+at(.33,.55)+'L'+at(.67,.55)+'" stroke="#eafff0" stroke-width="'+w*.17+'" stroke-linecap="round"/>':'');
};
"""

CSS = """.repair-parts{z-index:-1}
.repair-parts .arm{transform-origin:SHOULDER}
.repair-parts .mended,.repair-parts.fixed .loose{display:none}
.repair-parts.fixed .mended{display:inline}
@media(prefers-reduced-motion:no-preference){
 .repair-parts .loose{animation:armLoose 1.5s ease-in-out infinite alternate}
 .repair-parts .mended{animation:armLift .6s ease-out,armWave .32s .6s ease-in-out 6 alternate}
 @keyframes armLoose{from{transform:rotate(-7deg)}to{transform:rotate(10deg)}}
 @keyframes armLift{from{transform:rotate(112deg)}}
 @keyframes armWave{from{transform:none}to{transform:rotate(-17deg)}}
}"""


def apply(html: str) -> str:
    sizes = json.loads((ART / "sizes.json").read_text())

    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    def whole(name, new):
        """Replace one whole function."""
        nonlocal html
        found = re.findall(r"^function " + name + r"\(.*?^}\n", html, flags=re.M | re.S)
        assert len(found) == 1, (name, len(found))
        html = html.replace(found[0], new)

    # The opening.
    whole("earth", "")
    whole("bigStation", OPENING)
    start = html.index("  if (b === 0) earth(w * .5, h * .56, m * .34, false);\n")
    end = html.index("  else if (b === 2) return;\n", start)
    html = html[:start] + "  if (b === 0) openingScene('Earth_help', .4);\n  else if (b === 1) openingScene('Second_home', .57);\n" + html[end:]
    start = html.index("  else if (b === 5) { const R = m * .1; for (const [id, g]")
    end = html.index("\n", start)
    assert html[start:end].endswith("bigStation(w * .5, h * .56, m * .06, false); }")
    html = html[:start] + "  else if (b === 5) { openingGalaxies(w, h, m * .1); bigStation(w * .5, h * .56, m * .06); pill('KIS', w * .5, h * .56 + m * .1, true); }" + html[end:]
    patch("rocket(w * .5, h * .42, m * .42, -Math.PI / 2, { flame: true }); }", "shuttle(w * .5, h * .42, m * .46, -Math.PI / 2, true); }")
    patch("    rocket(X, Y, m * (.26 - e * .12), -.55, { flame: arr < .95 });", "    shuttle(X, Y, m * (.3 - e * .14), -.55, arr < .95);")

    # The weapons on the ship, in the Dock, on the name page, in all five Dock tests and at lift-off.
    patch("function shipDecals(){\n", WEAPONS + "function shipDecals(){\n")
    start = html.index(" const pair=guns?[28,56].map(")
    end = html.index(" const nav=S.pv?.Navigation;", start)
    html = html[:start] + """ const pair=guns?'<g class="mounted-cannon"><ellipse cx="69.300" cy="'+(gunNear[guns.i]+[17.5,17.5,20.6,20.9][guns.i])+'" rx="5" ry="1.500" fill="#0a2036" opacity=".35"/>'+gunArt('Weapon_'+guns.i,59.91,gunNear[guns.i],26.92,guns.i)+'</g>':'';\n""" + html[end:]
    patch("""    '<image href="'+roomArt.dockShip+'" width="100" height="'+(100*w*464/(960*h))+'" preserveAspectRatio="none"/>'\n""",
          """    shipBehind()+'<image href="'+roomArt.dockShip+'" width="100" height="'+(100*w*464/(960*h))+'" preserveAspectRatio="none"/>'\n""")
    patch("""<image href="${roomArt.dockShip}" width="100" height="48.34"/>\n      <g transform="scale(1 .68)">${rehearsal.shipDecals()}</g>""",
          """<g transform="scale(1 .68)">${rehearsal.shipBehind()}</g><image href="${roomArt.dockShip}" width="100" height="48.34"/>\n      <g transform="scale(1 .68)">${rehearsal.shipDecals()}</g>""")
    html, n = re.subn(r"""(<image href="\$\{roomArt\.dockShip\}" width="100" height="48\.34"/>\n +<g transform="scale\(1 \.68\)">\$\{shipDecals\(\)\}</g>)""",
                      r"""<g transform="scale(1 .68)">${shipBehind()}</g>\1""", html)
    assert n == 5, n
    patch("""'<image href="'+roomArt.dockShip+'" width="960" height="464"/><g transform="scale(9.6 6.528)">'+shipDecals()""",
          """'<g transform="scale(9.6 6.528)">'+shipBehind()+'</g><image href="'+roomArt.dockShip+'" width="960" height="464"/><g transform="scale(9.6 6.528)">'+shipDecals()""")
    patch("repaint:refresh,shipDecals,", "repaint:refresh,shipDecals,shipBehind,")
    # The two practice shots leave from the two weapons.
    patch("""       ${[34,53].map(y=>`<g transform="translate(0 ${y})">
         <path d="M98 0H140\"""", """       ${[[105,40.500],[94,55]].map(([x,y])=>`<g transform="translate(0 ${y})">
         <path d="M${x} 0H140\"""")
    patch("""<path class="dock-pulse" d="M98 0H140\"""", """<path class="dock-pulse" d="M${x} 0H140\"""")
    # The same four pictures on Nia's wall and where a child chooses.
    patch("function exhibitIcon(system,index){\n", "function exhibitIcon(system,index){\n" + ICON)

    # The rooms.
    for name, new in ROOMS.items():
        whole(name, new)
    patch("function wallHatch(place){\n", "const HATCH_AT=" + json.dumps(sizes["Hatch_at"]) + ";\nfunction wallHatch(place){\n")
    # Turned by one shot, or pushed straight back by two. The model faces us now.
    patch("@keyframes recoilOne{0%{transform:none}28%,67%{transform:translateY(1px) rotate(-26deg)}}\n@keyframes recoilBoth{0%{transform:none}28%,67%{transform:translateY(6px)}}",
          "@keyframes recoilOne{0%{transform:none}28%,67%{transform:scaleX(.66) skewY(-11deg)}}\n@keyframes recoilBoth{0%{transform:none}28%,67%{transform:translateY(-2px) scale(.87)}}")
    patch(".testHull{transform-origin:50px 56px}", ".testHull{transform-origin:50px 40px}")
    # The drone wakes up, then flies.
    patch("   if(flying){\n     flying.classList.remove('fixture');", "   if(flying){\n     flying.querySelector('image').setAttribute('href',roomArt.Drone_awake);\n     flying.classList.remove('fixture');")
    patch("flying.animate([{transform:'translate(0,0)'},{transform:'translate(-50px,-322px) rotate(-12deg)'},",
          "flying.animate([{transform:'translate(0,0)'},{transform:'translate(0,0)',offset:.24},{transform:'translate(-50px,-322px) rotate(-12deg)'},")
    patch("       {duration:2150,easing:'ease-in-out'});\n     flight.onfinish", "       {duration:2800,easing:'ease-in-out'});\n     flight.onfinish")
    # The practice targets.
    start = html.index(" const target=cy=>'<g transform=\"translate(46 '+cy+')\">")
    end = html.index("// Pip's photo in its frame.", start)
    html = html[:start] + r""" const star=y=>'<path transform="translate(48 '+y+') scale(1.250)" d="'+starShape+'" fill="#ffe374" stroke="#fe9716" stroke-width="3"/>';
 place('targets',x+200,y-10,100,h+6,y+h-2,'<svg width="100" height="100" viewBox="0 0 100 226" preserveAspectRatio="none" overflow="visible">'+
   '<ellipse cx="50" cy="218" rx="34" ry="7" fill="#0a2036" opacity=".4"/>'+painted('Targets',12,2,82,220)+(hit?star(46)+star(141):'')+'</svg>');
}
""" + html[end:]
    # The repair robot. His arm hangs from the shoulder and swings. Mended, it lifts and waves.
    start = html.index("   sprite.insertAdjacentHTML('beforeend','<svg class=\"repair-parts\"")
    end = html.index("   parts=sprite.querySelector('.repair-parts');\n", start)
    x, y = sizes["Bot_shoulder"]
    arm = lambda kind: '<image class="arm %s" x="%.2f" y="%.2f" width="%.2f" height="%.2f" preserveAspectRatio="none" href="\'+roomArt.Bot_arm_%s+\'"/>' % (
        (kind,) + tuple(a + 1.5 * b for a, b in zip((x, y, 0, 0), sizes[f"Bot_arm_{kind}_from"])) + (kind,))
    html = (html[:start] + "   sprite.insertAdjacentHTML('beforeend','<svg class=\"repair-parts\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\">" +
            arm("loose") + arm("mended") + "</svg>');\n" + html[end:])
    patch(" parts.classList.toggle('fixed',!!s.armFixed);\n", " // His painted face is already awake.\n sprite.querySelector('svg:not(.repair-parts)')?.replaceChildren();\n parts.classList.toggle('fixed',!!s.armFixed);\n")
    start = html.index(".repair-parts .arm{transform-origin:85px 68px;")
    end = html.index("/* Give the ship the main part of the view.", start)
    html = html[:start] + CSS.replace("SHOULDER", f"{x}px {y}px") + "\n" + html[end:]
    # Lamp Bot, at the size he is now.
    patch("roomArt.lampBot='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(swapArt().robot(0,true));\nroomArt.sizes.lampBot=[228,199];\n",
          "roomArt.lampBot=roomArt.LampBot_on;\nroomArt.sizes.lampBot=roomArt.sizes.LampBot_on;\n")
    patch("""<svg x="2" y="28" width="189" height="168" viewBox="0 0 228 196">${swapArt().robot(0,life)}</svg>""",
          """<image x="2" y="26" width="189" height="165" href="${life?roomArt.LampBot_on:roomArt.LampBot_off}"/>""")
    # The clean-air tank, on the rack and in Lamp Bot's task.
    patch("function spareRack(place,x,y,w,h){\n", TANK + "function spareRack(place,x,y,w,h){\n")
    start = html.index("""   '<g transform="translate(0 7)"><rect x="28" y="14" width="66" height="118" rx="12\"""")
    end = html.index("""   '<g transform="translate(172 71) scale(.86)">""", start)
    html = html[:start] + """   '<g transform="translate(0 7)">'+airTank(23,20,76,life)+\n""" + html[end:]
    patch(""" const cap=at=>'<rect x="21" y="'+at+'\"""", """ const unusedCap=at=>'<rect x="21" y="'+at+'\"""")
    start = html.index("""  <rect x="3" y="16" width="114" height="144" rx="32" fill="#0a2346\"""")
    end = html.index(" </g>\n", start)
    html = html[:start] + """  ${life?'<circle cx="59" cy="95" r="86" fill="url(#airPulse)" opacity=".5"/>':''}\n  ${airTank(9,3,100,life)}\n""" + html[end:]
    # The trolley, straight on like its crates.
    patch(" cornerShadow(place,'cargo',x,y,w,h,[[9,80],[42,99],[91,74],[58,60]]);\n", " cornerShadow(place,'cargo',x,y,w,h,[[7,99],[81,99],[74,66],[14,66]]);\n")
    patch(""" place('cargo',x,y,w,h,951,'<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.K3_2+'"/>');""",
          """ place('cargo',x,y,w,h,951,painted('Trolley',-.9,-1.2,89.3,101.2));""")
    patch(" // The crates, the deck and the push rail. The space above the lift is only floor.\n c.hit=(x,y)=>y>=(s.loaded?735:640)||x>=left+245;",
          " // The crates, the deck and the push rail. The space above the lift is only floor.\n c.hit=(x,y)=>y>=(s.loaded?735:640)||(x>=left+50&&x<=left+330);")

    # The Bag.
    patch("keepsake:'A2_5',wrench:'C5_3'}))window.stationIcons", "keepsake:'A2_5',wrench:'C5_3',chart:'Star_chart',oil:'Oil_can',fuse:'Fuse'}))window.stationIcons")

    # Last, so nothing above searches through the pictures.
    marker = "roomArt.lampBot=roomArt.LampBot_on;\n"
    patch(marker, "/*PAINTED-PICTURES*/" + marker)
    return html.replace("/*PAINTED-PICTURES*/", pictures(), 1)

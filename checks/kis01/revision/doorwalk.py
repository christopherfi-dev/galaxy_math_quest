"""Walk through a door the way a person does, and never change size in plain view.

Marc, 25 December: the cadet went through walls, grew or shrank between rooms, and "glitched" twice at some doors.
The old slide carried the cadet across the new room, back out of its door and in again, drawn on top of the walls.

Now the cadet walks into the doorway and out of sight. The picture slides, as it does in Tally Station. Then the
cadet walks out of the matching door. The people in the next room are already there while the picture slides.
"""

WALK = """let crossing=null,nextRoom=null;
// How far a cadet walks past each kind of opening before they're out of sight.
const doorReach=ex=>ex.shortcut?0:ex.dx?(ex.passage?165:90):ex.dy>0?(ex.passage?105:60):60;
function showCadet(amount){
  Object.values(cadet).forEach(d=>{d.style.opacity=d._shadow.style.opacity=amount===1?'':amount});
}
// Walk from `a` to `b`: 0 is the floor at the door, 1 is out of sight beyond it.
function doorStep(dx,dy,reach,a,b,done){
  const R=ROOMS[S.room],start=performance.now(),height=depthH(R,S.y);
  const speed=389*height/R.depth.hFront*1.15;
  const time=ALIVE.reduce?0:Math.max(200,reach/speed*1000);
  crossing=()=>{
    const now=performance.now(),k=a+(b-a)*(time?Math.min(1,(now-start)/time):1);
    const actor=cadet[S.face],x=S.x+dx*reach*k,y=S.y+dy*reach*k,h=depthH(R,y);
    placeSprite(actor,R,x,y,h,false,0);
    if(reach)cadetPose(actor,h,(now-start)/1000*speed/(STEP*h),true,now/1000);
    showCadet(+Math.min(1,(1-k)/.4).toFixed(3));
  };
  crossing();
  setTimeout(done,time);
}
function kisPassage(ex,slide,arrive){
  if(!HOST?.crew){slide();setTimeout(arrive,570);return}
  S.face=ex.dx?(ex.dx>0?'right':'left'):ex.dy>0?'front':'back';ALIVE.look=null;
  // Have the next picture ready, so an iPad doesn't stop to unpack it halfway across.
  rooms[ex.to].querySelectorAll('img.bg').forEach(i=>i.decode?.().catch(()=>{}));
  const from=rooms[S.room];
  doorStep(ex.dx,ex.dy,doorReach(ex),0,1,()=>{
    crossing=()=>showCadet(0);crossing();
    // The crew member here rides out with this picture. The next one is already at work.
    const leaving=Object.values(mates).filter(o=>o.room===S.room&&o.d).flatMap(o=>[o.d,o.d._shadow,o.tag]).map(d=>d.cloneNode(true));
    from.append(...leaving);
    nextRoom=ex.to;HOST?.crew?.(ex.to);
    // So is a robot that lives there.
    if(robotSpr&&S.robotRoom===ex.to){
      rooms[ex.to].append(robotSpr,robotSpr._shadow);
      robotSpr.style.display=robotSpr._shadow.style.display='';
      placeSprite(robotSpr,ROOMS[ex.to],S.rx,S.ry,depthH(ROOMS[ex.to],S.ry,THINGS.robot.h/300),S.robotFlip,0);
    }
    slide();
    setTimeout(()=>HOST?.roomLabel?.(ex.to),275);
    setTimeout(()=>{nextRoom=null;leaving.forEach(d=>d.remove());arrive()},570);
  });
}
// The room is ready and the cadet is still out of sight beyond its door.
function kisEnter(ex,walkOn){
  if(!crossing)return walkOn();
  busy=true;
  doorStep(-ex.dx,-ex.dy,doorReach({...ex,dx:-ex.dx,dy:-ex.dy}),1,0,()=>{
    crossing=null;busy=false;showCadet(1);walkOn();
    if(walk)walk.t0-=400; // already walking, so no slow first step
  });
}
"""


def apply(html: str) -> str:
    def patch(old: str, new: str) -> None:
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    start = html.index("let crossing=null;\nfunction kisPassage(ex,slide,arrive){")
    end = html.index("  function goThrough(ex, leftBy) {", start)
    html = html[:start] + WALK + "\n" + html[end:]
    patch("      walkTo(ex.walkIn[0], ex.walkIn[1]);\n    });\n  }", "      kisEnter(ex, function () { walkTo(ex.walkIn[0], ex.walkIn[1]); });\n    });\n  }")
    # The crew of the room that is sliding in stand in that room, at its size.
    patch("function drawMates(dt) { if (!S) return; var R = ROOMS[S.room], el = rooms[S.room]; if (!el || !R) return;",
          "function drawMates(dt) { if (!S) return; var here = nextRoom || S.room, R = ROOMS[here], el = rooms[here]; if (!el || !R) return;")
    patch("var o = mates[k], on = o.room === S.room;\n", "var o = mates[k], on = o.room === here;\n")
    patch("o.d._img.style.filter = lightFilter(S.room);\n      var fz", "o.d._img.style.filter = lightFilter(here);\n      var fz")
    patch("return mates[k].room === S.room; }).sort(", "return mates[k].room === here; }).sort(")
    patch("    roomLabel:id=>{$('place').textContent=rooms[id].name},", "    roomLabel:id=>{$('place').textContent=rooms[id].name}, crew:id=>scene?.crew?.(id),")
    patch(" shut(id){\n   if(id===permit){permit=null;return false}", " crew(rid){startShift(local(rid))},\n shut(id){\n   if(id===permit){permit=null;return false}")
    # Marc's paintings show open doorways. The old sliding door split them apart over a black box.
    patch("tunnel:'G2',store:'G3'}[id];", """tunnel:'G2',store:'G3'}[id];
 if(painting&&r.doors?.rear){delete r.doors.rear;r.spots.forEach(p=>{if(p.door==='rear')delete p.door})}""")
    # One size of picture for every room. Upright, two rooms were drawn 16% larger, so the view jumped at their doors.
    patch("const near=portrait&&!lens.zoom&&!lens.full&&/^(ks_dock|ks_shield)$/.test(S.room);", "const near=false;")
    return html

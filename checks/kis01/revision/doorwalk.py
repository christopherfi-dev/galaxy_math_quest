"""Walk through a door exactly as in Tally Station.

Marc, 26 December, about Navigation Bay and Power Bay: "It should be smoother. Is it exact same as tally station in the demo."
It wasn't. The cadet stepped past the door, was out of sight for most of a second, then stepped back in.

Now it is. The cadet walks to the doorway and rides out with the old picture. When the new picture stops, the cadet is
already walking in from its door. The side doorways use Tally's own two standing places. The people in the next room are
there while the picture slides, so nobody pops in afterwards.
"""

WALK = """let nextRoom=null;
function kisPassage(ex,slide,arrive){
  if(!HOST?.crew){slide();setTimeout(arrive,570);return}
  // Have the next picture ready, so an iPad doesn't stop to unpack it halfway across.
  rooms[ex.to].querySelectorAll('img.bg').forEach(i=>i.decode?.().catch(()=>{}));
  // The crew member here rides out with this picture. The next one is already at work.
  const from=rooms[S.room];
  const leaving=Object.values(mates).filter(o=>o.room===S.room&&o.d).flatMap(o=>[o.d,o.d._shadow,o.tag]).map(d=>d.cloneNode(true));
  from.append(...leaving);
  // So is a robot that lives there.
  if(robotSpr&&S.robotRoom===ex.to){
    rooms[ex.to].append(robotSpr,robotSpr._shadow);
    robotSpr.style.display=robotSpr._shadow.style.display='';
    placeSprite(robotSpr,ROOMS[ex.to],S.rx,S.ry,depthH(ROOMS[ex.to],S.ry,THINGS.robot.h/300),S.robotFlip,0);
  }
  nextRoom=ex.to;HOST.crew(ex.to);
  slide();
  // Zoomed in, the view glides to the next door with the picture.
  if(lens.zoom&&!ALIVE.reduce){els.wrap.style.transition='left .55s cubic-bezier(.45,.05,.35,1)';moveLens(lens.width/2-ex.enter[0]*view.scale)}
  setTimeout(()=>HOST.roomLabel?.(ex.to),275);
  setTimeout(()=>{nextRoom=null;els.wrap.style.transition='';leaving.forEach(d=>d.remove());arrive()},570);
}
"""

# Tally's cadets stop in the opening itself, 280 across from the edge and 705 down. KIS stopped a big step short.
DOORWAYS = """// The side doorways, where Tally Station's cadets stand. The floor reaches into each opening.
function openDoorways(plan){
 const reach=(floor,right)=>{
   const across=x=>right?x:2000-x;
   for(let i=0;i<floor.length;i++){
     const a=floor[i],b=floor[(i+1)%floor.length];
     if(across(a[0])<1400||across(b[0])<1400||Math.min(a[1],b[1])>650||Math.max(a[1],b[1])<745)continue;
     const at=y=>[Math.round(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])),y];
     const cut=[at(650),[across(1735),650],[across(1760),745],at(745)];
     floor.splice(i+1,0,...(a[1]<b[1]?cut:cut.reverse()));
     return;
   }
 };
 for(const [id,r] of Object.entries(plan.rooms))for(const p of r.spots){
   const {dx,to,shortcut}=p.exit||{};
   if(!dx||shortcut)continue;
   const back=plan.rooms[to].spots.find(q=>q.exit&&!q.exit.shortcut&&q.exit.to===id);
   const at=DOORSTEP[p.id]||[dx>0?1720:280,705];
   p.stand=back.exit.enter=at;
   reach(r.floor,dx>0);
 }
}
// The ship's nose hides the lower half of the Dock's right doorway. The blue door is on its own part of the wall.
const DOORSTEP={dock_nav:[1684,628],launch_club:[1690,735]};
openDoorways(plan);
"""


def apply(html: str) -> str:
    def patch(old: str, new: str) -> None:
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    start = html.index("let crossing=null;\nfunction kisPassage(ex,slide,arrive){")
    end = html.index("  function goThrough(ex, leftBy) {", start)
    html = html[:start] + WALK + "\n" + html[end:]
    patch("S.x, S.y, h, true); if(crossing)crossing(); }", "S.x, S.y, h, true); }")
    patch("const exhibitOpen=()=>!!window.document.querySelector('#exhibit[open]');", DOORWAYS + "const exhibitOpen=()=>!!window.document.querySelector('#exhibit[open]');")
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

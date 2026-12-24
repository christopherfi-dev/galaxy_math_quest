"""Let the route finder reach every clear spot a cadet can stand on.

It plans on 12.5-unit squares. Beside a wall, a corner or a thing, a clear spot can sit in a square whose
middle is blocked. The finder then gave up unless it had a straight line, and because the game checks the
saved spot when it opens, a child who stopped there could not open the game again. Any route that worked
before is still used unchanged.

SAVED is the safety net. If a saved spot still fails the check, the cadet or the dropped thing opens at the
room's own starting spot, and the game opens.
"""

FIND = """  function wholeWay(R, from, path) {
    for (var a = from, i = 0; i < path.length; a = path[i++]) if (!clearLine(R, a, path[i])) return false;
    return true;
  }
  // The nearest clear squares this spot can step straight to.
  function nearSquares(R, p) {
    var G = grid(R), ci = Math.floor(p[0] / CELL), cj = Math.floor(p[1] / CELL), out = [];
    for (var j = Math.max(0, cj - 6); j <= Math.min(G.h - 1, cj + 6); j++) for (var i = Math.max(0, ci - 6); i <= Math.min(G.w - 1, ci + 6); i++)
      if (G.g[j * G.w + i]) out.push([i * CELL + CELL / 2, j * CELL + CELL / 2]);
    var far = function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]); };
    return out.sort(function (a, b) { return far(a) - far(b); }).filter(function (q) { return clearLine(R, p, q); }).slice(0, 4);
  }
  function findPath(R, from, to) {
    var path = gridPath(R, from, to);
    if (!walkable(R, from[0], from[1])) from = nearestWalk(R, from[0], from[1]);
    if (path && wholeWay(R, from, path)) return path;
    to = nearestWalk(R, to[0], to[1]);
    var starts = nearSquares(R, from), ends = nearSquares(R, to);
    for (var i = 0; i < starts.length; i++) for (var j = 0; j < ends.length; j++) {
      var middle = gridPath(R, starts[i], ends[j]);
      if (!middle) continue;
      var way = [starts[i]].concat(middle, [to]);
      if (!wholeWay(R, from, way)) continue;
      while (way.length > 1 && clearLine(R, from, way[1])) way.shift();
      return way;
    }
    return path;
  }
  function gridPath(R, from, to) {
"""

SAVED = """  // A saved spot must never stop the game from opening. Use the room's start when the check would fail.
  function settleSave(world, engine) {
    const fits=(r,p,q)=>{
      if (p[0]===q[0] && p[1]===q[1]) return true;
      const path=engine.findPath(r,p,q), end=path?.at(-1);
      if (!end || Math.hypot(end[0]-q[0],end[1]-q[1])>=1) return false;
      let [x,y]=p;
      for (const [u,v] of path) {
        const n=Math.ceil(Math.hypot(u-x,v-y)/.75);
        for (let i=1;i<=n;i++) if (!engine.walkable(r,x+(u-x)*i/n,y+(v-y)*i/n)) return false;
        x=u; y=v;
      }
      return true;
    };
    const {state,rooms}=world, saved=[...state.placed.filter(p=>p.how==='floor').map(p=>[p.room,p]),[state.room,state]];
    for (const [id,at] of saved) {
      const r=rooms[id], p=[at.x,at.y], stops=[[r.start.x,r.start.y], ...r.spots.map(s=>s.stand),
        ...saved.filter(([room,o])=>room===id && o!==at).map(([,o])=>[o.x,o.y])];
      for (const source of Object.values(rooms)) for (const {exit:e} of source.spots) if (e?.to===id) stops.push(e.enter,e.walkIn);
      if (!engine.walkable(r,...p) || stops.some(q=>!fits(r,p,q) || !fits(r,q,p))) { at.x=r.start.x; at.y=r.start.y; }
    }
  }
"""


def apply(html: str) -> str:
    old = "  function findPath(R, from, to) {\n"
    assert html.count(old) == 1, html.count(old)
    html = html.replace(old, FIND, 1)
    for old, new in (("  // One entry for a painted world in a Tally-compatible host.", SAVED + "  // One entry for a painted world in a Tally-compatible host."),
                     ("    verifyRoutes(world,engine);\n", "    settleSave(world,engine);\n    verifyRoutes(world,engine);\n")):
        assert html.count(old) == 1, html.count(old)
        html = html.replace(old, new, 1)
    return html

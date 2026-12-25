"""Put right what the look check found in the twelve rooms on 25 December, before they go to Marc.

No words, numbers, finds or paths through the station change.
"""
from looks import FAR, solve


def on_floor(rule, at, now, front, back):
    """CSS that turns a grate already drawn in the floor so its sides follow the floor's painted lines.

    `now` is where its four corners are today: back left, back right, front right, front left.
    `front` is (left, right, y) of its near edge, and `back` is the height of its far edge.
    """
    left, right, near = front
    k = (back - FAR[1]) / (near - FAR[1])
    run = lambda x: FAR[0] + (x - FAR[0]) * k
    want = [(run(left), back), (run(right), back), (right, near), (left, near)]
    rows = []
    for (u, v), (x, y) in zip(now, want):
        u, v, x, y = u - at[0], v - at[1], x - at[0], y - at[1]
        rows += [[u, v, 1, 0, 0, 0, -u * x, -v * x, x], [0, 0, 0, u, v, 1, -u * y, -v * y, y]]
    a, b, c, d, e, f, g, h = solve(rows)
    cells = ",".join(f"{n:.7g}" for n in (a, d, 0, g, b, e, 0, h, 0, 0, 1, 0, c, f, 0, 1))
    return rule + " {transform-origin:0 0; transform:matrix3d(" + cells + ")}\n"


def apply(html: str) -> str:
    def patch(old: str, new: str) -> None:
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    # Arrival Dock, right door: walk through the opening. The old spot was level with its far post.
    patch("if(room==='dock'&&dir==='east')return [[1622,244,1906,736],[1558,558],[1412,558],'right'];",
          "if(room==='dock'&&dir==='east')return [[1622,244,1906,736],[1600,620],[1412,558],'right'];")

    # Trophy Room door: the cadet faded out one step before its opening.
    patch("ex.dx?(ex.passage?165:90)", "ex.dx?(ex.passage||ex.dx<0?165:90)")

    # Three floor grates leaned against the floor's own lines.
    grates = on_floor('.fixture[data-prop="grate"]', (492, 740), [(577, 742), (750, 742), (735, 857), (499, 857)], (500, 742, 857), 742) \
        + on_floor('.fixture[data-prop="well"]', (1307, 727), [(1280, 745), (1432, 745), (1510, 869), (1305, 871)], (1290, 1505, 870), 745) \
        + on_floor('.room[data-room="ks_survey"] .fixture[data-prop="grille"]', (1280, 731), [(1283, 777), (1418, 777), (1494, 866), (1276, 866)], (1280, 1490, 866), 777)
    mark = html.index('.fixture[data-prop="shield-display"] {')
    html = html[:mark] + grates + html[mark:]

    # The open lid stands up from the back edge of its frame, so it keeps its own shape and only grows as wide.
    patch("1280,220,137)+(s.passage?hatchCover():'');", "1280,220,137);")
    patch("if(latch)wallHatch(place);else place('grille',x,y,u-x,v-y,1,hatch);",
          "if(latch)wallHatch(place);else{place('grille',x,y,u-x,v-y,1,hatch);if(s.passage)place('grille-lid',1253,725,294,150,1,hatchCover())}")

    # Leo was half as tall again as the cadet beside him. He keeps his feet. A tap on his name still reaches him, on a phone too.
    patch("kit:[452,212,205,246,672,556]", "kit:[479,278,150,180,672,556]")
    patch("if(key==='kit'||key==='bea')p.box=[p.box[0],p.box[1]-60,p.box[2],p.box[3]];",
          "if(key==='kit'||key==='bea')p.box=[p.box[0],p.box[1]-60,p.box[2],p.box[3]];if(key==='kit')p.box=[452,176,657,458];")

    # On a phone, Lou's name covered the moon note on the counter.
    patch("const start=id==='mess'?726:", "const start=id==='mess'?756:")
    patch("const stride=id==='mess'?5:", "const stride=id==='mess'?4:")

    # The robot in the next room has its face, lamp and arm before the picture slides, not after.
    patch(" const a=host.world.state;\n if(a.robotRoom!==a.room)return;\n const sprite=host.engine.roomEls[a.room]",
          " const a=host.world.state;\n if(a.robotRoom!==room)return;\n const sprite=host.engine.roomEls[room]")
    patch("function paintArm(){", "function paintArm(room=host.world.state.room){")
    patch(" crew(rid){startShift(local(rid))},", " crew(rid){startShift(local(rid));paintArm(rid)},")
    patch("    nextRoom=ex.to;HOST?.crew?.(ex.to);\n", "")
    patch("    slide();\n    setTimeout(()=>HOST?.roomLabel", "    nextRoom=ex.to;HOST?.crew?.(ex.to);\n    slide();\n    setTimeout(()=>HOST?.roomLabel")
    # Nor does someone's name hide from a cadet who is still in the last room.
    patch("      if(R.crewLabels){\n        const height=depthH(R,S.y)", "      if(R.crewLabels&&!nextRoom){\n        const height=depthH(R,S.y)")
    return html

"""Grown-ups are grown-up size, and Lamp Bot is a small robot.

Marc, 26 December: "Scale of Sal is way off" and "the lamp bot is huge".
Every person at work was drawn exactly as tall as the cadet, helmet included. Tally Station's cadets are 130 cm tall,
so these are the same people's real heights beside them. Lamp Bot is as tall as Tally's repair robot.

"Leo. Looks tiny. Why?" He's a cadet, so he's cadet size. But he stood at the back wall, where everyone is drawn
smallest, beside a big lunch bag. Now he stands out on the floor, as the others do.
"""

TALL = {"nav": 1.3, "weapons": 1.26, "shield": 1.24, "engine": 1.22, "power": .56}


def apply(html: str) -> str:
    def patch(old: str, new: str) -> None:
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch("o.room = m.room; o.tx = m.x; o.ty = m.y;", "o.room = m.room; o.tall = m.tall || 1; o.tx = m.x; o.ty = m.y;")
    patch("var h = depthH(R, o.y); placeSprite(o.d, R, o.x, o.y, h, false, 0);", "var h = depthH(R, o.y) * o.tall; placeSprite(o.d, R, o.x, o.y, h, false, 0);")
    patch("// The station stage still owns feet, scale, depth sorting, names and input.",
          "// How tall each person is beside a cadet. Sam and Lou are cadets.\nconst tall={" + ",".join(f"{k}:{v}" for k, v in TALL.items()) + "};\n"
          "// The station stage still owns feet, scale, depth sorting, names and input.")
    patch("room:destination(id),x:crew.x,y,face}]);", "room:destination(id),x:crew.x,y,face,tall:tall[id]}]);")

    # Leo's picture, feet and the place to stand to talk to him. The cadet comes in past him, not in front of him.
    patch("kit:[452,212,205,246,672,556]", "kit:[452,369,176,211,716,592]")
    patch("if(key==='kit'||key==='bea')p.box=[p.box[0],p.box[1]-60,p.box[2],p.box[3]];",
          "if(key==='kit'||key==='bea')p.box=[p.box[0],p.box[1]-60,p.box[2],p.box[3]];if(key==='kit')p.box=[430,267,655,580];")
    patch(" survey.floor=[[512,473],[1488,473],[1782,914],[218,914]];\n",
          " survey.floor=[[512,473],[1488,473],[1782,914],[218,914]];\n if(roomArt.sizes)survey.furniture.push([492,566,588,584]);\n")
    patch("if(room==='survey'&&dir==='west')return [doors.west[0],[442,680],[625,680],'left'];",
          "if(room==='survey'&&dir==='west')return [doors.west[0],[442,680],[780,700],'left'];")
    return html

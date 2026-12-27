"""Make the Crawl Tunnel's shelf and hose the right size, and keep the cadet's boots clear of its legs.

Marc, 27 December, about the picture of the cadet beside them: "Is that not a huge hose and a huge shelf compared to the
Student?" then "Yeah. Shrink it down". The shelf came up to the cadet's chin and the hose was wider than the cadet is tall. The
game's words already said "The shelf is low enough to sit on." Beside a 130 cm cadet the shelf is now about 46 cm high and the
hose about 63 cm across.

Codex also saw a shelf leg between the cadet's boots: archive/2026-12-26-codex-recheck/README.md, picture 4. The shelf had no
footprint, so the cadet could stand on its legs.
"""

SHELF = r"""// The Crawl Tunnel's work shelf is a low bench by the back wall. The cadet walks round it and stops beside it, so a child can see
// the hose while reading about it. The tap areas are a little larger than the drawings, because both are small on a phone.
function fitShelf(plan){
 const r=plan.rooms.ks_tunnel, spot=id=>r.spots.find(p=>p.id===id);
 plan.layout=16;
 Object.assign(spot('pipe'),{box:[1250,322,1410,420],stand:[1184,552],face:'right'});
 Object.assign(spot('shelf'),{box:[1250,420,1410,512],stand:[1184,552],face:'right'});
 // The engine keeps boots about 20 further out than this, so hands and boots both clear the legs.
 r.furniture.push([1245,451,1415,530]);
 // An older save may have boots or a dropped item under the bench. Step them out on the nearer side. The right side reaches the
 // wall, because an older rule for that wall would put boots back under the bench.
 r.formerFloor.unshift(...Array.from({length:15},(_,i)=>i+1).flatMap(from=>
   [[1205,1330,1184],[1330,2000,1460]].map(([l,a,x])=>({from,box:[l,0,a,545],feet:[x,560],drop:[x,560]}))));
}
fitShelf(plan);
"""


def apply(html: str) -> str:
    def patch(old: str, new: str) -> None:
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    # Both drawings shrink together, so the hose rests on the shelf as it did before.
    patch("The steel feels cold.',4,1197,293,314,201,1316,580]", "The steel feels cold.',4,1266,405,128,82,1184,552]")
    patch("case 'pipe':place(key,1238,184,225,170,415,", "case 'pipe':place(key,1283,360,92,70,415,")
    patch("fitFloors(plan);\n// The side doorways", "fitFloors(plan);\n" + SHELF + "// The side doorways")
    return html

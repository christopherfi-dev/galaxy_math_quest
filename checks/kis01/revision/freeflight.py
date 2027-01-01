"""The KIS words that go with the free trip into space.    python3 -B build.py --next freeflight --out DIR

Not in the children's version yet: there, every flight still goes through the asteroid belt and Voltara still comes first.
Put this in the build on the day the trip (../leaving/trip on claude/leaving-kis) goes on the children's link, never before.

Marc agreed to the belt's new words on 1 January 2027: "You don't have to go in. Pilots fly through the belt to win cards and
credits." Then: "Update Anything that contradicts it".
"""


def apply(html):
    def patch(before, after):
        nonlocal html
        assert html.count(before) == 1, (html.count(before), before[:120])
        html = html.replace(before, after)

    # The flight desk in Launch Bay
    patch("'Your ship is ready to fly to Galaxy Numerix.'", "'Your ship is ready to fly.'")
    patch(" const route=S.v?'Choose a galaxy on the space map.':'Fly to Galaxy Numerix, then land on Voltara.';\n", " const route='Choose a galaxy on the space map.';\n")
    patch(" const belt=HAZON.on?' Space rocks are in the way! Each right answer gets you past some. Be quick!':'';\n", "")
    patch("+route+belt,[['Lift off',depart]", "+route,[['Lift off',depart]")

    # The page for grown-ups
    patch("Fly to Galaxy Numerix and land on Voltara.</li>", "Choose any galaxy to fly to.</li>")
    patch("On, every flight to a galaxy passes through 10 quick questions in 2 minutes, at the level the cadet is ready for (to Galaxy Numerix, adding within 20 at most). The way home to the station is always clear. Off, on this iPad only: flights skip the belt.",
          "On, it is a place on the space map: 10 quick questions in 2 minutes, at the level the cadet is ready for. Nobody has to fly through it. Off, on this iPad only: it isn’t on the map.")
    return html

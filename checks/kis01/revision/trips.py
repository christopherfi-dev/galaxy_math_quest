"""The trips to every galaxy, and going inside the ship while flying. In the children's version since 2 January 2027, with Marc's yes.

The trips are the flight thread's work: ../leaving/trip, as he played it. trip.py puts them in, and stops if anything no longer fits.
Here is only what joins them to the class. A child who is inside the ship in space is in space: for the classmates who see the ship there,
for the class's copy of the game, and for the older class page. The game itself keeps S.kisAboard { at, room, x, y, face } for it.
"""
import importlib.util
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("trip", HERE.parent / "leaving/trip/trip.py")
trip = importlib.util.module_from_spec(spec)
spec.loader.exec_module(trip)


def once(html, before, after):
    assert html.count(before) == 1, (html.count(before), before[:140])
    return html.replace(before, after)


def saves(html):
    """The class's copy of the game says the ship is in its galaxy. It comes back with the child inside, in the same room.
    An older version that is still open on another iPad knows nothing of kisAboard and leaves it behind when it docks: then it no longer counts."""
    html = once(html, "s.mode='station';delete s.kisAway}\n",
                "s.mode='station';delete s.kisAway;if(s.kisAboard){s.mode='space';s.at=s.kisAboard.at}}\n")
    return once(html, "  if(['station','intro','arrive'].includes(g.mode)){\n",
                "  if(g.mode!=='space'||!['ks_cabin','ks_kitchen','ks_bed'].includes(kis?.room))delete g.kisAboard;\n"
                "  if(g.kisAboard){g.mode='station';g.at='station'}\n"
                "  if(['station','intro','arrive'].includes(g.mode)){\n")


def no_card(html):
    """In space the words sit on the picture. A card that was open when the game was saved came back with its OK under the ship's menu, and the child was stuck."""
    before = "if (S.card && READ.on && S.mode !== 'intro' && S.mode !== 'arrive') {"
    return once(html, before, "if (S.mode === 'space') delete S.card;\n" + before)


def flight(html):
    return no_card(saves(trip.fly(html)))


def station(html):
    html = saves(trip.aboard(html))
    return once(html, "nearWhere=()=>{\n", "nearWhere=()=>{\n  if(S.kisAboard)return {where:'galaxy',g:S.kisAboard.at,busy:true};              // the ship waits out there, and nobody can ask it to battle now\n")

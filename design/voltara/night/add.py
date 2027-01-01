"""The sharing fix and the first night on Voltara, put into a built copy of the game.

    python3 -B ../../../checks/kis01/revision/build.py --out BUILD
    python3 -B add.py BUILD                  both
    python3 -B add.py BUILD --only sharing   the repair alone

It changes BUILD/flight.html only. The children's game isn't touched. What it does and every changed word: README.md in this folder.
"""
import argparse
from pathlib import Path

HERE = Path(__file__).resolve().parent


def patcher(html):
    page = [html]

    def patch(before, after):
        assert page[0].count(before) == 1, (page[0].count(before), before[:140])
        page[0] = page[0].replace(before, after)
    return page, patch


def sharing(html):
    """A cadet who says "share" finds the Nomads switched on in the plan. After that the plan remembers, so they can still switch them off.
    The 240 is counted once: in the plan, like any other place. From the Council's choice on, nothing goes missing in the night."""
    page, patch = patcher(html)
    patch("function startPlan() { const v = V(), sup = v.supply,", """/* THE PROMISE. A cadet who tells the Council "share" finds Nomad Hollow switched on in the plan, once: from then on the plan itself remembers.
   This looks for a promise that hasn't reached the plan yet: made before the very first plan, or in a game saved before this was repaired. */
const vOwed = () => { const v = V(); return !!(v.final && v.shared && !v.kept && !(v.hist || []).some(d => d.day >= v.finalDay && !d.dark.includes(NOMAD.name))); };
function startPlan() { const v = V(), sup = v.supply,""")
    patch("on: new Set((v.plan || []).filter(i => spots.some(p => p.i === i)))", "on: new Set((v.plan || []).concat(vOwed() ? [NOMAD.i] : []).filter(i => spots.some(p => p.i === i)))")
    patch("v.plan = [...w.on].sort((a, b) => a - b); v.planDay = v.day;", "v.plan = [...w.on].sort((a, b) => a - b); v.planDay = v.day; if (v.final) v.kept = true;")
    # The choice itself. If today's plan is already running and 240 more doesn't fit, the cadet plans the day again and chooses what goes dark.
    patch("v.shared = w.share;\n", """v.shared = w.share; let over = false;
        if (w.share && v.plan) { over = v.planDay === v.day && used() + NOMAD.need > v.supply; v.plan = v.plan.concat(NOMAD.i); v.kept = true; if (over) v.planDay = null; }
""")
    patch("""w.share ? 'Lumi bows. "We will share, Cadet." She hands you an EPIC card. Nomad Hollow is on the plan table now. What you do next decides how you leave Voltara.' : 'Lumi nods.""",
          """w.share ? `Lumi bows. "We will share, Cadet." She hands you an EPIC card. Nomad Hollow is switched on in the plan now. ${over ? 'But that is more energy than the tower holds today. Go to the plan table and choose what to switch off.' : 'You can still change it at the plan table.'} What you do next decides how you leave Voltara.` : 'Lumi nods.""")
    patch("return v.final ? 'The places float over the table. Nomad Hollow is among them now.'", "return v.final ? v.shared && powered(NOMAD.i) ? 'The places float over the table. Nomad Hollow is switched on, as you promised.' : 'The places float over the table. Nomad Hollow is among them now.'")
    return page[0]


def night(html):
    """The first "Switch on": the cadet goes up the tower, pulls the switch and sees the places on the plan come alive."""
    page, patch = patcher(html)
    patch("""closeToy(); save(); drawStatus(); chime(); if (first) card(undefined, 'For Voltara\\'s first energy plan.');
    say(`The tower hums. Lights come on in ${w.on.size} places. ${num(pp.happy)} people are happy. ${num(pp.unhappy)} are unhappy.${first ? ' Walk the streets and see what you chose.' : ''} Night will fall. In the morning, read the tower log.${first ? ' Lumi grins and hands you a card: "For our first lights."' : ''}`); }; }""",
          """if (first) v.night = 1; closeToy(); save(); drawStatus(); chime(); if (first) { card(undefined, 'For Voltara\\'s first energy plan.'); return vFirstNight(); }
    say(`The tower hums. Lights come on in ${w.on.size} places. ${num(pp.happy)} people are happy. ${num(pp.unhappy)} are unhappy. Night will fall. In the morning, read the tower log.`); }; }""")
    patch("if (widget && widget.kind === 'cardbattle') return requestAnimationFrame(frame);", "if (widget && (widget.kind === 'cardbattle' || widget.kind === 'vnight')) return requestAnimationFrame(frame);")
    patch('The lights are on! Thank you. Now night will fall. In the morning,', 'The lights are on! Thank you. In the morning,')
    css, places, js = ((HERE / name).read_text(encoding="utf8") for name in ("night.css", "places.js", "night.js"))
    return page[0].rstrip() + f"\n<style>\n{css}</style>\n<script>\n{places}{js}</script>\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("build", type=Path)
    parser.add_argument("--only", choices=["sharing", "night"])
    args = parser.parse_args()
    target = args.build / "flight.html"
    assert target.resolve() != (HERE.parents[2] / "checks/kis01/revision/flight.html").resolve(), "use a scratch build"
    page = target.read_text(encoding="utf8")
    for change in (sharing, night):
        if args.only in (None, change.__name__):
            page = change(page)
    target.write_text(page, encoding="utf8")
    print("changed", target)

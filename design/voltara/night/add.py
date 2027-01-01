"""The first night on Voltara, put into a built copy of the game.

    python3 -B ../../../checks/kis01/revision/build.py --out BUILD
    python3 -B add.py BUILD

It changes BUILD/flight.html only. The children's game isn't touched. What it does and every changed word: README.md in this folder.
The sharing fix is in the normal build: checks/kis01/revision/voltarashare.py.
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
    args = parser.parse_args()
    target = args.build / "flight.html"
    assert target.resolve() != (HERE.parents[2] / "checks/kis01/revision/flight.html").resolve(), "use a scratch build"
    page = target.read_text(encoding="utf8")
    assert "const vOwed" in page, "this build is older than the sharing fix (voltarashare.py)"
    target.write_text(night(page), encoding="utf8")
    print("changed", target)

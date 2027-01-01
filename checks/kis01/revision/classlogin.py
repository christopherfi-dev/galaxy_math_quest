"""The class log-in for both pages: the station and the flight.

Marc, 1 January 2027: everything the testing children have done must be saved, all their cards, before they start seeing each
other on the server. Then: "Begin".

A child joins with the class code, a first name and a secret number. The game on this iPad goes to his own server as it is, and
every change after that. What it does and what it never does is written at the top of classlogin.js.
Nobody has to join: "Not now" plays on as before.
"""
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
# The same address as the class game. A test build names its own copy of the server, so a test never reaches the real one.
API = os.environ.get("KIS_CLASS_API", "https://tools.constraintlayer.ai/gmq-test/api/gmq-world-api.php")


def once(html, before, after):
    assert html.count(before) == 1, before
    return html.replace(before, after)


def add(html):
    host = "/".join(API.split("/")[:3])
    if "connect-src 'self'\">" in html:
        html = once(html, "connect-src 'self'\">", f"connect-src 'self' {host}\">")
    else:
        html = once(html, "frame-src 'self' blob: data:\">", f"frame-src 'self' blob: data:; connect-src {host}\">")
    css, js = ((HERE / ("classlogin." + kind)).read_text(encoding="utf8") for kind in ("css", "js"))
    return html.rstrip() + f"\n<style>\n{css}</style>\n<script>\n{js}kisClass.start({API!r});\n</script>\n"


def station(html):
    # Battles with classmates count once, wherever they were fought.
    start = html.index("function batLeft() {")
    end = html.index("\n", html.index("const batNext = ", start))
    part = html[start:end]
    assert part.count("window.kisClassroom.used") == 2
    return add(html[:start] + part.replace("window.kisClassroom.used", "(NET.on ? NET.liveUsed || 0 : window.kisClassroom.used)") + html[end:])


def flight(html):
    start = html.index("function batLeft() {")
    end = html.index("\n", html.index("const batNext = ", start))
    part = html[start:end]
    assert part.count("guestBattles()") == 2
    return add(html[:start] + part.replace("guestBattles()", "(NET.on ? NET.liveUsed || 0 : guestBattles())") + html[end:])

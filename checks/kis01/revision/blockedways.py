"""A blocked way always says why in the pop-up, every time a child tries it. No words changed.

Marc, 29 December, from children playing: after pushing the crate, “it's too dark and you put your foot on the top step … That appears
just as small text to the bottom of the screen. They don't see it and they try to go down again … the kids get stuck in the loop.”
The game shows words a child has read before only as small text, so the second try looked as if nothing had happened.
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch("function go(spot){\n const to=spot.exit.to;",
          "// READFORCE brings the pop-up back even for words read before.\n"
          "function stopped(text){READFORCE=true;say(text)}\nfunction go(spot){\n const to=spot.exit.to;")
    for words in ("'You put one foot on the top step.", "'The trolley is in the way. The lift is still here.'"):
        patch("return say(" + words, "return stopped(" + words)
    patch("to==='club'&&!s.unlocked)return say('It’s locked.')", "to==='club'&&!s.unlocked)return stopped('It’s locked.')")
    return html

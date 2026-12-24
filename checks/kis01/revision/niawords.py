"""Call Nia's test by both its names, and mention Finished when there is a Finished button.

A player with no instructions didn't know that "Nia's safety test" and "Weapons Coding" are the
same thing. Marc saw the old and new words on 24 December and said, "Ok".
"""

WORDS = (
    ("Tap the yellow play button by the targets on the right to start Nia’s safety test.",
     "Tap the yellow play button by the targets to start Weapons Coding, Nia’s safety test."),
    ("   if(waiting){say('Tap the ODD codes to fire. Tap Finished when you’re ready.');return}",
     "   if(waiting){say('');return}"),
    ("   say(grid.mistake||notice||'All EVEN codes? Tap Finished without firing.',!!grid.mistake);",
     "   const first=!grid.round&&!grid.lit.length?'Tap the ODD codes to fire. Tap Finished when you’re ready. ':'';\n"
     "   say(grid.mistake||notice||first+'All EVEN codes? Tap Finished without firing.',!!grid.mistake);"),
)


def apply(html: str) -> str:
    for old, new in WORDS:
        assert html.count(old) == 1, (html.count(old), old[:60])
        html = html.replace(old, new, 1)
    return html

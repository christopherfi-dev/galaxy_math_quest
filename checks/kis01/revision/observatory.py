"""The Survey Room is now the Observatory. Room keys and saved card reasons stay."""


def apply(html: str) -> str:
    kept = "on all three Star Map flights in the Survey Room.'"
    assert html.count(kept) == 1
    html = html.replace(kept, "/*KEEP*/")
    assert html.count("Survey Room") == 13, html.count("Survey Room")
    html = html.replace("The Survey Room", "The Observatory").replace("Survey Room", "Observatory")
    assert html.count("Fly the Star Map in Survey.") == 1
    html = html.replace("Fly the Star Map in Survey.", "Fly the Star Map in the Observatory.")
    # On a phone with larger text the long name has to fit beside Zoom and Map.
    label = " body.onCase .place{max-width:calc(100% - 165px);font-size:16px}"
    assert html.count(label) == 1
    html = html.replace(label, label + "\n @media(max-width:350px){body.onCase .place{max-width:calc(100% - 156px);font-size:14px;padding:5px 7px}}")
    # On a short screen the words' box gives up a little height. It used to cover
    # the bottom of the room, and the front door with it.
    for whole, room in (("105px", "223px - 56.25vw"), ("90px", "219px - 65.25vw")):
        rows = "grid-template-rows:minmax(0,1fr) " + whole + ";"
        assert html.count(rows) == 1
        html = html.replace(rows, "grid-template-rows:minmax(0,1fr) clamp(72px, calc(100dvh - " + room + "), " + whole + ");")
    # The smallest phones scroll a little further instead.
    tall = "height:min(100dvh - 180px, calc(56.25vw + 175px))!important"
    assert html.count(tall) == 1
    html = html.replace(tall, "height:max(min(100dvh - 180px, calc(56.25vw + 175px)), calc(56.25vw + 115px))!important")
    return html.replace("/*KEEP*/", kept)

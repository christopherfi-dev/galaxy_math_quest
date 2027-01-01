"""Any galaxy first. Marc, 31 December 2026: "I don't think they should have to go voltara rigth away."

flight.py takes out the rule itself. These are the KIS words that said where to go.
"""


def apply(html):
    def patch(before, after):
        nonlocal html
        assert html.count(before) == 1, (html.count(before), before[:120])
        html = html.replace(before, after)

    patch("'Your ship is ready to fly to Galaxy Numerix.'", "'Your ship is ready to fly.'")
    patch(" const route=S.v?'Choose a galaxy on the space map.':'Fly to Galaxy Numerix, then land on Voltara.';\n", " const route='Choose a galaxy on the space map.';\n")
    patch("Fly to Galaxy Numerix and land on Voltara.</li>", "Choose any galaxy to fly to.</li>")
    return html

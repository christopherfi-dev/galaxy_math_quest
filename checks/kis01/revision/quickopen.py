"""KIS opens faster. Nothing looks or works differently.

Every time the game opened, it walked between every two stops in every room, to check that no path was blocked.
The rooms are the same on every iPad, so a child doesn't need that check. It was more than half of the wait.
It still runs when the game is opened with ?routes. Do that after changing a room: a blocked path stops the game and names it.
"""


def apply(html):
    old = "    verifyRoutes(world,engine);\n"
    assert html.count(old) == 1, html.count(old)
    return html.replace(old, "    if(/[?&]routes\\b/.test(location.search)) verifyRoutes(world,engine);\n")

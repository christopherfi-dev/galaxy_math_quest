"""Jo celebrates the finished ship again.

proudcrew.py (29 December) saved which crew members had cheered as s.cheered. farewell.py already used that name for Jo's
"All five parts!" moment, so one cheer in any bay hid it. The crew's list is now s.proud. A save with the old list still works.
On the children's play link since 30 December.
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch("const cheerWaits=()=>!!proudOf()&&!s.cheered?.includes(s.room);", "const cheerWaits=()=>!!proudOf()&&![s.proud,s.cheered].flat().includes(s.room);")
    patch("(s.cheered??=[]).push(s.room)", "(s.proud??=[]).push(s.room)")
    patch("const uncheered=()=>!s.cheered&&!S.launched&&!!batShip();", "const uncheered=()=>s.cheered!==true&&!S.launched&&!!batShip();")
    return html

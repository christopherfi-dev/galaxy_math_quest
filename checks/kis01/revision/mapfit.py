"""Fit every room name on the station map when the window is narrow and short, as on a phone.

"Observatory" lost its first and last letters there, and "Weapons Bay" touched the edge. The picture now sits
above the name, as it does on a taller phone.
"""

FIT = """@media(max-height:550px) and (max-width:480px){
 #stationMap{--gap:11px}
 #stationMap .dm-face{flex-direction:column;gap:3px;letter-spacing:-.3px;line-height:1.15}
 #stationMap .dm-face svg{width:1.45em;height:1.45em}
 #stationMap .dm-here .dm-face{padding-inline:1px}
}
@media(max-height:550px) and (max-width:335px){
 #stationMap .dm-face{font-size:10.5px}
}
"""


def apply(html: str) -> str:
    before = "@media(max-height:340px){\n #stationMap .dm-pos,#stationMap .dm-key{padding:3px}\n}\n"
    assert html.count(before) == 1, html.count(before)
    return html.replace(before, before + FIT, 1)

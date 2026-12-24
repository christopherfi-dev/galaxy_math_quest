"""Four small picture faults in the practice battle, found by a player with no instructions.

The class game's battle has them too. Only the private build changes. No rule, card, number or word changes.
"""
import json


def apply(html):
    start = html.index("/*PAGE-BEGIN*/") + len("/*PAGE-BEGIN*/")
    page, used = json.JSONDecoder().raw_decode(html[start:])
    encode = lambda text: json.dumps(text, ensure_ascii=False).replace("</", "<\\/")
    assert encode(page) == html[start:start + used], "the battle page is stored in another way"

    def patch(old, new):
        nonlocal page
        assert page.count(old) == 1, (page.count(old), old[:80])
        page = page.replace(old, new)

    # "GIVE IT UP? tap again" faded in and out, with the part's own name showing through it. It now grows a little instead.
    patch(".armbox{animation:pulse .7s infinite}",
          ".armbox{transform-box:fill-box;transform-origin:center;animation:armed .7s infinite}"
          "@keyframes armed{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}")
    # "cannot defend" touched both sides of its box.
    patch('font-size="15" font-weight="800" fill="#e2e8f0" class="rule"', 'font-size="13.5" font-weight="800" fill="#e2e8f0" class="rule"')
    # On a wide screen the top of the shield's name was cut off while a child chose which parts take the hit.
    patch("vb=[sp.cx-vw/2,sp.cy-14-vh/2,vw,vh];",
          "vb=[sp.cx-vw/2,sp.cy-14-vh/2-(B.shieldWorks(S,S.P[0])?Math.max(0,181-vh/2):0),vw,vh];")
    # The shield's white cracks ran across the sums above the end parts. They stay short while a child places a hit.
    patch("l18,22 l-16,10 l20,22", "'+(U.phase==='alloc'&&side===0?'l7,8 l-6,4 l7,7':'l18,22 l-16,10 l20,22')+'")
    patch("l-10,24 l20,8 l-12,22 M", "'+(U.phase==='alloc'&&side===0?'l-5,11 l10,4 l-6,10':'l-10,24 l20,8 l-12,22')+' M")
    return html[:start] + encode(page) + html[start + used:]

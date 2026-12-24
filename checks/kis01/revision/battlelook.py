"""Four small picture faults in the practice battle, found by a player with no instructions.

The class game's battle has them too. Only the private build changes. No rule, card or number changes.
Two sentences also change. Marc saw the old and new words on 24 December and said, "Yes".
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

    # "GIVE IT UP? tap again" faded in and out, with the part's own name showing through it. It now glows instead.
    # It keeps its size, so a tap always lands on a part that isn't moving.
    patch(".armbox{animation:pulse .7s infinite}",
          ".armbox{animation:armed .7s infinite}@keyframes armed{0%,100%{filter:none}50%{filter:brightness(1.35)}}")
    # "cannot defend" touched both sides of its box.
    patch('font-size="15" font-weight="800" fill="#e2e8f0" class="rule"', 'font-size="13.5" font-weight="800" fill="#e2e8f0" class="rule"')
    # On a wide screen the top of the shield's name was cut off while a child chose which parts take the hit.
    patch("vb=[sp.cx-vw/2,sp.cy-14-vh/2,vw,vh];",
          "vb=[sp.cx-vw/2,sp.cy-14-vh/2-(B.shieldWorks(S,S.P[0])?Math.max(0,181-vh/2):0),vw,vh];")
    # The shield's white cracks ran across the sums above the end parts. They stay short while a child places a hit.
    patch("l18,22 l-16,10 l20,22", "'+(U.phase==='alloc'&&side===0?'l7,8 l-6,4 l7,7':'l18,22 l-16,10 l20,22')+'")
    patch("l-10,24 l20,8 l-12,22 M", "'+(U.phase==='alloc'&&side===0?'l-5,11 l10,4 l-6,10':'l-10,24 l20,8 l-12,22')+' M")
    # A shield that stops the whole hit and breaks said, "The rest goes through." There was no rest.
    patch("sum(d,'shield','Main Shield',sc,-st0,me.shield,'stop');if(inc<=0)return R;}",
          "sum(d,'shield','Main Shield',sc,-st0,me.shield,'stop');R.sums[R.sums.length-1].whole=inc<=0;if(inc<=0)return R;}")
    patch("(s.answer===0?' It breaks. The rest goes through.':'')",
          "(s.answer===0?(s.whole?' It breaks. Nothing gets through.':' It breaks. The rest goes through.'):'')")
    html = html[:start] + encode(page) + html[start + used:]
    # The room didn't say who won.
    old = "say(r.why === 'finished' ? `You are back in the Launch Bay. ${batWords(n)}`"
    assert html.count(old) == 1, html.count(old)
    return html.replace(old, "say(r.why === 'finished' ? `${r.winner === 0 ? 'You won! ' : ''}You are back in the Launch Bay. ${batWords(n)}`", 1)

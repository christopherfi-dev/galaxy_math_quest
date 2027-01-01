"""The game after lift-off now holds the full-screen Tally Station (Build 07).

tally-base.html is the class game 150.6 with the new Tally in it: docs/next/index.html at 90602889 on codex/tally-integration-07,
byte for byte. This adds the few words Tally's public version (docs/tally-demo) changed after that, and finds its new pictures.
"""
import hashlib
import re
from pathlib import Path

BASE = Path(__file__).resolve().parent / "tally-base.html"


def base():
    data = BASE.read_bytes()
    assert hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest() == "49e4d36d3d7bd36f18abb7da7434d8bdd8981c7e"
    html = data.decode()

    def patch(before, after):
        nonlocal html
        assert html.count(before) == 1, (html.count(before), before[:120])
        html = html.replace(before, after)

    # Tally's later words
    patch("out('Open jobs: '+caseLead())", "out(caseLead())")
    patch('<p class="q">Pick the day the engines burned a lot of fuel', '<p class="q">Teo tried to fight the pull. Pick the day the engines burned a lot of fuel')
    patch("Month 1 starts when all five of us leave Nourish.", "Month 1 starts when we leave.")
    patch("j3:'How did the shuttle move when it used no fuel?'", "j3:'Did the shuttle turn back?'")
    patch(r"The shuttle\'s log: compare fuel and distance.", r"The shuttle\'s log: when did the pull begin?")
    # Light paper in the pilot book and the flight recorder needs its own dark ink
    patch("#tjob .tjbp .tbfaded { opacity: .45; }", "#tjob .tjbp .tbfaded { font-style: italic; }")
    patch("#tjob .tjbp h4 { margin: 0 0 8px;", """#tjob .tjsheet.evidence, #tjob .tjbp { color-scheme: light; background: #f6ecd2; color: #302317; }
#tjob .tjsheet.evidence :is(h4,p,table,th,td), #tjob .tjbp :is(h4,p,i) { color: #302317; -webkit-text-fill-color: currentColor; opacity: 1; }
#tjob .tjsheet.evidence :is(th,td) { background: transparent; border-color: #907349; font-variant-numeric: tabular-nums; }
#tjob .tjsheet.evidence th { background: #e6d6b2; font-weight: 750; }
#tjob .tjsheet.evidence { overflow: auto; display:block; line-height:1.3; }
@media (max-width:899px) and (orientation:landscape) {
  body.task .console:has(#tjob:not([hidden]) .evidence) { min-height: 355px !important; }
  body.task .console:has(#tjob:not([hidden]) .evidence) .log:has(#log:empty) { display:none; }
  #tjob .tjsheet.evidence :is(th,td) { padding: 3px 0; }
  #tjob .tjsheet.evidence { font-size:16px; }
}
#tjob .tjbp h4 { margin: 0 0 8px;""")

    # On the website the new pictures are in Tally's own folder
    patch("TALLY_IMG+'tally/station-handbook.png'", "tallyNew('station-handbook.png')")
    patch("TALLY_IMG+'tally/'+key+", "tallyNew(key)+")
    patch("TALLY_IMG+'tally/'+file+", "tallyNew(file)+")
    patch("${TALLY_IMG}tally/${file}.jpg", "${tallyNew(file)}.jpg")
    patch('<image href="${TALLY_IMG}${pic}"', '<image href="${pic.startsWith(\'tally/\') ? tallyNew(pic.slice(6)) : TALLY_IMG + pic}"')
    patch("return IMG+name+(webp?'.webp':'.jpg')", "return tallyNew('common-room-crew')+(webp?'.webp':'.jpg')")
    # That folder holds only the newer picture format, which every iPad that can run the station reads
    patch("return tallyNew(file)+(TWEBP.ok?'.webp':'.jpg')", "return tallyNew(file)+(TWEBP.ok||tallyNew('').includes('tally-demo')?'.webp':'.jpg')")
    patch("tallyNew(key)+(TWEBP.ok?'-poses.webp':'-poses.png')", "tallyNew(key)+(TWEBP.ok||tallyNew('').includes('tally-demo')?'-poses.webp':'-poses.png')")
    html = re.sub(r"\$\{TALLY_IMG\}tally/([a-z0-9-]+\.(?:jpg|png))", r"${tallyNew('\1')}", html)
    assert not re.findall(r"TALLY_IMG\}?\+?'?tally/", html)
    patch("\nconst TALLY_IMG = ", "\nconst tallyNew = name => (/\\/kis-play\\/kis\\//.test(location.pathname) ? '../../tally-demo/art/' : TALLY_IMG + 'tally/') + name;\nconst TALLY_IMG = ")
    return html

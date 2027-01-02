"""Three places on Tally where a child had the right idea and got a no. Off for the children: build.py --next tallyfix.

The Conductor's brief of 2 January 2027 (design/tally/README.md), after Codex's "Repair Tally's genuine puzzle faults".
  1. Ravi's recorder: Use, then the radio. If the radio is ready the message starts, and nothing is asked twice. If not, it says what it says when touched.
  2. The watering can: Use, then a plant bed, does what touching that bed does.
  3. The star map: the clue shows whichever half comes second. With both halves in the Bag, either one shows the whole map. That also helps a
     child who found both before this, because it looks at what is in the Bag now. Nothing new is saved.
Every word was already in the game.
"""

MAP = """ It fits your other half. The whole map: the crew\\'s names for the stars, and an arrow marked "the hum". On the back: "Put your ear where the engine sings.\""""


def apply(html):
    def patch(before, after):
        nonlocal html
        assert html.count(before) == 1, (html.count(before), before[:120])
        html = html.replace(before, after)

    # Use on the radio and on a plant bed. Put stays as it is.
    patch(" if(verb==='put')return tPut(k,{id},requested,out);\n return out('That doesn’t work here. You keep it in your Bag.')",
          " if(verb==='use'&&k==='recorder'&&room==='listening'&&tAlias(id)==='radio')return TJ().done.j13&&t.power?tjRaviStart():tSpot('radio');\n"
          " if(verb==='use'&&k==='can'&&room==='greenhouse'&&/^(bed[123]|emptyBed)$/.test(tAlias(id)))return tSpot(tAlias(id));\n"
          " if(verb==='put')return tPut(k,{id},requested,out);\n return out('That doesn’t work here. You keep it in your Bag.')")

    # The whole map, in the words the Galley half already had
    patch("if (tHas('mapA')) w += '" + MAP + "';", "if (tHas('mapA')) w += TMAPBOTH;")
    patch("tSay('Under the mattress: half a star map. On the back: \"The other half is where we eat.\"');",
          "tSay('Under the mattress: half a star map.' + (tHas('mapB') ? TMAPBOTH : ' On the back: \"The other half is where we eat.\"'));")
    patch("const INVDESC = {\n", "const TMAPBOTH = '" + MAP + "';\nconst INVDESC = {\n")
    patch(": INVDESC.tally[k] || (k==='pens'?",
          ": ['mapA', 'mapB'].includes(k) && ['mapA', 'mapB'].every(m => S.tally.pocket.includes(m)) ? TMAPBOTH.trim() : INVDESC.tally[k] || (k==='pens'?")
    return html

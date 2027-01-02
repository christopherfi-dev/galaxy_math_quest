"""Voltara played like KIS Station: KIS's walking steps, full-screen picture, bar, card and Bag.

Marc, 2 January 2027: "Do what you can to align this with the KIS station."

Voltara keeps its side view, its pictures, its maths and its story. Only Voltara changes: every rule and every step asks vKis() first.
The rules are in voltarakis.js. This file joins them to the page. KIS's Bag and its styling are taken from KIS itself, so there is one of each.
In the children's version since 2 January 2027, with Marc's yes.
"""
import json
import re
from pathlib import Path

import bagflow

HERE = Path(__file__).resolve().parent
CODE, CSS = ((HERE / f"voltarakis.{kind}").read_text(encoding="utf8") for kind in ("js", "css"))


def parts(text, cut):
    """Split at commas that aren't inside brackets."""
    out, depth, start = [], 0, 0
    for i, c in enumerate(text):
        depth += (c in "([") - (c in ")]")
        if c == cut and not depth:
            out.append(text[start:i])
            start = i + 1
    return [*out, text[start:]]


def voltara_only(css):
    """KIS's styling, for Voltara only. :where() adds no weight, so every rule wins and loses exactly as it does at KIS."""
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    out, at = [], 0
    while (brace := css.find("{", at)) >= 0:
        depth, end = 1, brace + 1
        while depth:
            depth += {"{": 1, "}": -1}.get(css[end], 0)
            end += 1
        head, body, at = css[at:brace].strip(), css[brace + 1:end - 1], end
        if head.startswith("@"):
            out.append(f"{head}{{\n{voltara_only(body)}\n}}")
        else:
            heads = [h.strip() for h in parts(head, ",")]
            heads = [re.sub(r"^body(\.onCase)?", r"body\1:where(.volt)", h) if h.startswith("body") else f":where(body.volt) {h}" for h in heads]
            out.append(f"{','.join(heads)}{{{body.strip()}}}")
    return "\n".join(out)


def kis_bag(station):
    """KIS's Bag as the station has it, under its own name beside the flight page's Bag."""
    start = station.index("function invOpen(sel, ask, few) {")
    bag = station[start:station.index("\nfunction mark()", start)]
    for old, new in (("invOpen(", "vInvOpen("), ("invAll()", "vInvAll()"), ("invPer()", "vInvPer()"), ("invPic(", "vInvPic(")):
        assert old in bag, old
        bag = bag.replace(old, new)
    name = "${/^[A-Z]\\w*’s /.test(pick.name) ? pick.name : 'the ' + pick.name.charAt(0).toLowerCase() + pick.name.slice(1)}"
    assert bag.count(name) == 1
    return bag.replace(name, "${vTheRow(pick)}")


def apply(flight, station):
    page = flight

    def patch(old, new, times=1):
        nonlocal page
        assert page.count(old) == times, (page.count(old), old[:120])
        page = page.replace(old, new)

    # The styling goes where KIS has it: the bar before the dock's first rule, the Bag and the card after everything they change.
    patch("#flightDock,#writeBtn{display:none}\n", voltara_only((HERE / "station.css").read_text(encoding="utf8")) + "\n#flightDock,#writeBtn{display:none}\n")
    end = page.rindex("</style>", 0, page.index('<div class="wrap">'))
    page = page[:end] + voltara_only(bagflow.CSS + CSS) + "\n" + page[end:]

    things = "KTTHINGS" if "const KTTHINGS = " in page else json.dumps(json.loads((HERE.parent / "leaving/trip/things.json").read_text(encoding="utf8")), ensure_ascii=False)
    code = CODE.replace("/*KTTHINGS*/", things).replace("/*KISBAG*/\n", kis_bag(station) + "\n")
    assert things in code and "function vInvOpen(" in code
    patch("function touchDock(){\n", code + "function touchDock(){\n")

    # The bar.
    patch("const fold=()=>{if(S.mode!=='tally')return;left.textContent=''", "const fold=()=>{if(S.mode!=='tally'&&!vKis())return;if(vKis()&&MENU.open)menuOpen(null);left.textContent=''")
    patch("kbHide();type.textContent='Type a command';$('acts')", "kbHide();type.textContent=vTypeWord();$('acts')")
    patch("type.textContent=on?'Hide keyboard':'Type a command'", "type.textContent=on?'Hide keyboard':vTypeWord()")
    patch("for(const p of tPlaced().filter(p=>p.room===TS().room)){\n", "for(const p of vKis()?[]:tPlaced().filter(p=>p.room===TS().room)){\n")
    patch("if(!READ.open)tSay(caseLead())};", "if(!READ.open)vKis()?act('hint'):tSay(caseLead())};")
    patch(" const observer=new MutationObserver(()=>{if(!$('toy').hidden)fold()});", " vBar.fold=fold;vBar.tray=tray;\n const observer=new MutationObserver(()=>{if(!$('toy').hidden)fold()});")
    patch(" const active=S.mode==='tally';\n if(!active && document.body", " const volt=vKis(),active=volt||S.mode==='tally';\n if(volt!==document.body.classList.contains('volt'))vBar(volt);\n if(!active && document.body")
    patch(" if(!active||!TALLY.api||widget)return;\n", " if(volt)return vLead();\n if(!active||!TALLY.api||widget)return;\n")
    patch(" setInterval(update,450);\n", " setInterval(update,450);vBar.update=update;\n")
    patch("document.querySelectorAll('#menu .mbtn').forEach(b => { const k = b.dataset.m, on", "document.querySelectorAll('#menu .mbtn, #tbrief .mbtn').forEach(b => { const k = b.dataset.m, on")
    patch("function clearPick(){targetItem=null;", "function clearPick(){vAimOff();targetItem=null;")
    # The look changes with the place, in the same picture.
    patch("function frame1(now) {\n", "function frame1(now) {\n  if (vBar.update && vKis() !== document.body.classList.contains('volt')) vBar.update();\n")

    # The doing words in Actions, in KIS's order.
    patch("planet: ['look', 'take', 'use', 'give', 'talk', 'eat', 'dig', 'go'],", "planet: ['look', 'look in', 'look under', 'look behind', 'take', 'open', 'push', 'give', 'use', 'talk', 'eat', 'dig', 'go'],")

    # A touch says nothing back.
    patch("if (you) lines.push({ you }); lines.push({ text });", "if (you && !vHush()) lines.push({ you }); lines.push({ text });")
    patch("let shown = echoSafe(raw); const out = s => { if (s) say(s, shown); else { lines.push({ you: shown }); drawLog(); } };",
          "let shown = vHush() ? '' : echoSafe(raw); const out = s => { if (s) say(s, shown); else if (shown) { lines.push({ you: shown }); drawLog(); } };")
    patch("v = 'look ' + v; act(v); if (KB.touch", "v = 'look ' + v; VTYPED = true; act(v); VTYPED = false; if (KB.touch")
    # Long words come on the card, one page after another. Nothing waits behind a small "Go on" under the picture.
    patch("function sayParts(parts) { parts = parts.map(t => String(t).trim()).filter(Boolean); if (!parts.length) return;",
          "function sayParts(parts) { parts = parts.map(t => String(t).trim()).filter(Boolean); if (!parts.length) return; if (vKis()) { SAYQ = []; return parts.forEach(t => say(t)); }")
    patch("|[\\s\\S]+$/g) || [all], pages = []; let cur = '';", "|[\\s\\S]+$/g) || [all], pages = []; let cur = ''; if (vKis()) sents.splice(0, sents.length, ...vTogether(sents));")

    # The Bag.
    patch("function invOpen(sel) { readOk(true);", "function invOpen(sel) { if (vKis()) return vInvOpen(sel); readOk(true);")
    patch("chipTap(ITEM_WORDS[b.dataset.i][0], ITEMS[b.dataset.i], true));\n  mark();\n}", "chipTap(ITEM_WORDS[b.dataset.i][0], ITEMS[b.dataset.i], true));\n  if (vBar.update && vKis()) vBagRow();\n  mark();\n}")

    # Touching things, and what happens then. The steps were already there. Now a touch and a typed word can share them.
    patch("if (S.mode === 'planet') return actPlanet(text, out);", "if (S.mode === 'planet') { clearPick(); return actPlanet(text, out); }")
    patch("  FOCUS = { k: 'planet:' + sc, id: best.spot ? best.spot.name : best.id };\n  out(null);\n  const run = () => { let r;",
          "  FOCUS = { k: 'planet:' + sc, id: best.spot ? best.spot.name : best.id };\n  out(null); vGoTo(best, () => vDo(best, v, item));\n}\n"
          "/* what a doing word does to a thing, said in words */\nfunction vDo(best, v, item) { let r;")
    patch("if (r !== undefined && r !== true) say(r); };\n  if (best.x == null) return run();\n  let tx = best.x + (Math.abs(PL.x - best.x) < .03 ? 0 : -.035 * (PL.x < best.x ? 1 : -1));",
          "if (r !== undefined && r !== true) say(r); }\n/* walk to a thing first, then run */\nfunction vGoTo(best, then) { const v0 = V(), sc = v0.sc, run = () => { vTurn(best); then(); }; if (best.x == null) return then();\n  let tx = best.x + vBeside(best);")
    patch("draft = $('cmd').value.trim().toLowerCase(), sc = V().sc;\n  if (widget && widget.kind === 'vtalk')", "draft = vDraft(), sc = V().sc;\n  if (widget && widget.kind === 'vtalk')")
    patch("  if (id) { const nm = id.spot ? id.spot.name.toLowerCase() : id.words[0]; return act(", "  if (id && vTap(id, draft)) return;\n  if (id) { const nm = id.spot ? id.spot.name.toLowerCase() : id.words[0]; return act(")
    patch("return say(vCross()); strayed(); PL.to = tx; PL.then = null;\n", "return say(vCross()); strayed(); PL.to = tx; PL.then = vThere(draft);\n")
    # The energy plan opens at its top, with the goals in view. The count and "Switch on" stay in sight below (voltarakis.css).
    patch('<p class="eyebrow">The energy plan · day', '<p class="eyebrow" data-top>The energy plan · day')
    # Lumi's choices sit under her words, on the card.
    patch("if (READ.open) return setTimeout(go, 250); vLumiMenu(); }; setTimeout(go, 60); }", "vLumiMenu(); }; setTimeout(go, 60); }")
    start = page.index("  widget = { kind: 'vtalk' }; toy(`<div class=\"row\">${B.map(")
    end = page.index("/* [v134] what the child's count did, in the store", start)
    assert page[start:end].count("\n") == 2, page[start:end]
    page = page[:start] + "  vCard.ask(B); }\n" + page[end:]

    # The steps.
    patch("const d = PL.to - PL.x, st = (slowDark ? .13 : .3) * dt;", "const d = PL.to - PL.x, st = vPace(slowDark, d, dt);")
    patch("const s = Math.max(48, h * .15), hopping = sc === 'river'", "const s = vTall(h), hopping = sc === 'river'")
    patch("nearMe(PL.x * w, gy - s * .3 + ay + (sc === 'river' && PL.x > .24 && PL.x < .76 ? h * .012 : 0), s, PL.to != null, PL.to != null || PL.idle < 2 ? (PL.face > 0 ? 'right' : 'left') : 'down', PL.step);",
          "vRing(w, gy + s * .07); vMe(PL.x * w, gy - s * .3, ay + (sc === 'river' && PL.x > .24 && PL.x < .76 ? h * .012 : 0), s, PL.to != null);")
    patch("    if (!nearPaint(X, Y, s, o.look, dir, mv, o.step || 0)) drawAstro(X, Y, s, mv, dir, o.step || 0);\n    nearTag(X, Y - s * .66,",
          "    if (!(S.mode === 'planet' && vWalker(o, X, Y, s, o.look, dir, mv)) && !nearPaint(X, Y, s, o.look, dir, mv, o.step || 0)) drawAstro(X, Y, s, mv, dir, o.step || 0);\n    nearTag(X, Y - s * .66,")
    # The names over things nearby.
    patch("if (!widget) { const worn = VSC[sc].k && streetNames(", "if (!widget) { VPILLS = []; const worn = VSC[sc].k && streetNames(")
    patch("pill(t.label, Math.max(50, Math.min(w - 50, t.x * w)), t.spot ?", "vPill(t.label, Math.max(50, Math.min(w - 50, t.x * w)), t.spot ?")
    return page

"""Voltara's four opening places, painted: the Landing Meadow, the Sparkling River, the Power Plaza and the Council Hall.

Marc, 2 January 2027: "Fit these seven pictures into Voltara in my private copy. Include the child's actual ship. Adjust walking and touch positions to the paintings,
particularly at the river. Keep the maths, dialogue, choices, rewards and saves unchanged."

Not released: only a build with `--next painted` has it. The drawing is in voltarapaint.js. This file joins it to the page and moves the places where things stand.
The pictures are in docs/rooms/img (voltara_*, myship*). They are made by archive/2027-01-02-voltara-painted/make.py, which also measures where the lights are.
The flight down is the flight thread's film (leaving/trip/film.py, with the pictures voltara_land and voltara_sky). It ends inside the clouds, and the painted meadow takes over.
"""
import importlib.util, json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ART = HERE.parent / "archive/2027-01-02-voltara-painted"
spec = importlib.util.spec_from_file_location("film", HERE.parent / "leaving/trip/film.py")
film = importlib.util.module_from_spec(spec)
spec.loader.exec_module(film)


def cut(text, start, end):
    assert text.count(start) == 1, (text.count(start), start)
    at = text.index(start)
    return text[at:text.index(end, at)]


def ship(station):
    """KIS's own drawing of the child's ship: the five parts they chose and the name on its side. Its pictures are drawn from files here."""
    hull = cut(station, "const gunNear=[48.6,", "// A standing pilot keeps Jo's uniform")
    return "\n".join([cut(station, "const leg=(x,y)=>", "\n  place('calib'"), hull.replace(cut(hull, "const gunArt=", "\n") + "\n", ""), cut(station, "function exhibitIcon(system,index){", "// An inspection compares ship bonuses only.")]).rstrip()


def apply(flight, station):
    page = flight

    def patch(old, new, times=1):
        nonlocal page
        assert page.count(old) == times, (page.count(old), old[:120])
        page = page.replace(old, new)

    line = cut(page, "  if (widget && widget.kind === 'stones') { const lo = widget.lo,", "\nfunction lamp(")
    assert line.endswith("cx.textAlign = 'left'; } }")
    code = (HERE / "voltarapaint.js").read_text(encoding="utf8")
    for mark, body in (("/*VPLIGHTS*/", (ART / "lights.json").read_text()), ("/*VPSMALL*/", (ART / "small.json").read_text()), ("/*VPFLY*/", (ART / "fly.json").read_text()), ("/*KISSHIP*/", ship(station)), ("/*VPLINE*/", line[:-2])):
        assert code.count(mark) == 1, mark
        code = code.replace(mark, body.strip("\n"))
    patch("/* VOLTARA PLAYED LIKE KIS STATION.\n", code + "\n/* VOLTARA PLAYED LIKE KIS STATION.\n")

    # Where things stand in the paintings, as a part of their width.
    for old, new in (("ship: { sc: 'meadow', x: .07,", ".112"), ("fruit: { sc: 'meadow', x: .2,", ".275"), ("tree: { sc: 'meadow', x: .77,", ".81"), ("rock: { sc: 'meadow', x: .91,", ".905"), ("door: { sc: 'meadow', x: .91,", ".905"),
                     ("rolled: { sc: 'meadow', x: .95,", ".96"), ("notice: { sc: 'plaza', x: .13,", ".181"), ("tower: { sc: 'plaza', x: .4,", ".386"), ("fountain: { sc: 'plaza', x: .6,", ".587"), ("hall: { sc: 'plaza', x: .83,", ".8"),
                     ("exit: { sc: 'hall', x: .04,", ".09"), ("map: { sc: 'hall', x: .2,", ".272"), ("table: { sc: 'hall', x: .38,", ".387"), ("log: { sc: 'hall', x: .92,", ".925")):
        patch(old, old[:old.rindex("x: ") + 3] + new + ",")
    patch("council: { sc: 'hall', x: .66, stand: .91,", "council: { sc: 'hall', x: .66, stand: .555,")
    patch("const STONEX = [.31, .43, .55, .67];", "const STONEX = [.35, .45, .55, .65];")
    patch("const PL = { x: .1,", "const PL = { x: .225,")      # a game opened again in the meadow starts beside the ship, not in front of it
    patch("V().sc = 'meadow'; PL.x = .13;", "V().sc = 'meadow'; PL.x = .225;", 2)
    patch("vGo('hall', .1)", "vGo('hall', .13)")
    patch("(to === 'hall' ? .1 : .05)", "(to === 'hall' ? .13 : .05)")

    # The river: the banks end at .255 and .745, and the stones lie between them.
    patch("PL.to = PL.x < .5 ? .84 : .16; return 'You hop across the stones.'", "PL.to = PL.x < .5 ? .8 : .2; return 'You hop across the stones.'")
    patch("if (sc === 'river' && !v0.crossed) tx = Math.min(tx, .19); if (sc === 'river' && v0.crossed && tx > .22 && tx < .78) tx = PL.x < .5 ? .19 : .81;", "if (sc === 'river' && !v0.crossed) tx = Math.min(tx, .255); if (sc === 'river' && v0.crossed && tx > .27 && tx < .73) tx = PL.x < .5 ? .255 : .745;")
    patch("if (sc === 'river' && d === 'e' && !V().crossed) { PL.to = .19;", "if (sc === 'river' && d === 'e' && !V().crossed) { PL.to = .255;")
    patch("if (sc === 'river' && !V().crossed) tx = Math.min(tx, .19); if (sc === 'river' && V().crossed && tx > .22 && tx < .78) return say(vCross());", "if (sc === 'river' && !V().crossed) tx = Math.min(tx, .255); if (sc === 'river' && V().crossed && tx > .27 && tx < .73) return say(vCross());")
    patch("n: 230, seen: [] }; PL.to = .19;", "n: 230, seen: [] }; PL.to = .255;")
    patch("closeToy(); PL.to = .15; say('You step back to the bank.", "closeToy(); PL.to = .2; say('You step back to the bank.")
    patch("    PL.to = .84; S.log.push({ what: 'Cross the river'", "    PL.to = .8; S.log.push({ what: 'Cross the river'")
    patch("if (V().sc === 'river' && PL.x > .19 && PL.x < .81) return .3 * dt;", "if (V().sc === 'river' && PL.x > .255 && PL.x < .745) return .3 * dt;")
    patch("keep: { meadow: [.20, .77, .91], plaza: [.60],", "keep: { meadow: [.275, .81, .905], plaza: [.587],")
    patch("V().crossed ? (x <= .21 || x >= .79) : x <= .19", "V().crossed ? (x <= .265 || x >= .735) : x <= .255")

    # Walking: the pace, the steps, the ring and the classmates are measured on the painting.
    patch("  const w = vw, H = vTall(Math.max(220, vh)) * .95;\n", "  const w = VPV.on ? VPV.W : vw, H = VPV.on ? VPV.s * .95 : vTall(Math.max(220, vh)) * .95;\n")
    patch("const gone = Math.abs(X - (o.at ?? X)); o.at = X;", "const at = X - VPV.ox, gone = Math.abs(at - (o.at ?? at)); o.at = at;")
    patch("  const im = (frames ? frames[hop ? 0 : stepping ? Math.floor(phase * 2) % 4 : VSTAND] : nearImg(look, dir)).im;", "  const im = vpTint((frames ? frames[hop ? 0 : stepping ? Math.floor(phase * 2) % 4 : VSTAND] : nearImg(look, dir)).im);")
    patch("cx.drawImage(o.im, X - w / 2, foot - H + bob, w, H)", "cx.drawImage(vpTint(o.im), X - w / 2, foot - H + bob, w, H)")
    patch("{ const side = PL.x < t.x ? -1 : 1; return vSomeone(t) ?", "{ const side = PL.x < t.x ? -1 : 1, gap = VPV.on && VPGAPS[t.id]; return gap ? side * gap : vSomeone(t) ?")
    patch("  const k = w / 2000 * 1.15; cx.save(); cx.strokeStyle = '#ffe2a7';", "  const k = (VPV.on ? VPV.W : w) / 2000 * 1.15; cx.save(); cx.strokeStyle = '#ffe2a7';")
    patch("cx.ellipse(PL.to * w, gy, 44 * k, 16 * k,", "cx.ellipse(vpAt(PL.to, w), gy + vpLift(PL.to), 44 * k, 16 * k,")
    patch("const X = o.x * w, mv = Math.abs(d) > .002 && !calm, dir = mv ?", "const X = vpAt(o.x, w), mv = Math.abs(d) > .002 && !calm, dir = mv ?")
    patch("const Y = Y0 - (NEARLN[k].row || 0) * s * .26;", "const Y = Y0 - (NEARLN[k].row || 0) * s * .26 + vpLift(NEARLN[k].x);")
    patch("NEAR.tagMe = [PL.x * w, Y0 - s * .66]; }", "NEAR.tagMe = [vpAt(PL.x, w), Y0 - s * .66]; }")
    patch("    nearTag(X, Y - s * .66, o.name, Math.max(11, s * .2)); NEAR.lineDrawn.push(", "    if (X > 0 && X < w) nearTag(X, Y - s * .66, o.name, Math.max(11, s * .2)); NEAR.lineDrawn.push(")      # no name for a classmate who is off the picture

    # Drawing. The places without a painting keep every number they had.
    patch("function drawPlanet(dt) { ratsTick();", "function drawPlanet(dt) { if (vpFilm(dt)) return; vpSee(); ratsTick();")
    patch("  const w = vw, h = Math.max(220, vh), hz = h * .56, gy = h * .86;\n  if (PL.to != null) { const d = PL.to - PL.x, st = vPace(slowDark, d, dt);", "  const w = vw, h = Math.max(220, vh), hz = h * .56;\n  if (PL.to != null) { const d = PL.to - PL.x, st = vPace(slowDark, d, dt);")
    patch("par = PL.x - .5;      // read the place only after the step: a step can carry you into the next place\n  VDRAW[sc](w, h, hz, gy, par);\n", "par = PL.x - .5;      // read the place only after the step: a step can carry you into the next place\n  const painted = vpSee().on, gy = VPV.gy, here = vpHere(); if (painted) vpDraw(dt); else VDRAW[sc](w, h, hz, gy, par);\n")
    patch("  const s = vTall(h), hopping = sc === 'river' && PL.to != null && PL.x > .2 && PL.x < .8, ay = hopping ? -Math.abs(Math.sin(PL.x * 26)) * h * .05 : 0;\n"
          "  nearLineDraw(w, gy - s * .3, s); vRing(w, gy + s * .07); vMe(PL.x * w, gy - s * .3, ay + (sc === 'river' && PL.x > .24 && PL.x < .76 ? h * .012 : 0), s, PL.to != null);",
          "  const s = VPV.s;\n"
          "  if (here) { nearLineDraw(w, gy - s * .3, s); vRing(w, gy + s * .07); vMe(vpAt(PL.x, w), gy - s * .3, painted ? vpHop() : 0, s, PL.to != null); if (painted) vpKey(); }")
    patch("  if (sc === 'meadow') frontMeadow(w, h, hz, gy, par);\n", "")
    patch("  if (!widget) { VPILLS = [];", "  if (!widget && here) { VPILLS = [];")
    patch("if (t.x == null || Math.abs(PL.x - t.x) > (t.spot ? .07 : .11) ||", "if (t.x == null || Math.abs(PL.x - t.x) > (painted && VPREACH[t.id] || (t.spot ? .07 : .11)) ||")
    patch("Math.max(50, Math.min(w - 50, t.x * w)), t.spot ? gy + h * .045 : sc === 'hall' && t.id === 'council' ? gy - h * .42 :", "Math.max(50, Math.min(w - 50, vpAt(t.x, w))), painted ? vpTag(t) : t.spot ? gy + h * .045 :")
    patch("tw = cx.measureText(t).width + 16; cx.fillStyle = 'rgba(6,9,18,.82)'; rr(d === 'e' ? X - tw : X, gy + h * .055, tw, 24, 7);", "tw = cx.measureText(t).width + 16, sy = vpSign(d, d === 'e' ? X - tw : X, gy + h * .055, tw); cx.fillStyle = 'rgba(6,9,18,.82)'; rr(d === 'e' ? X - tw : X, sy, tw, 24, 7);")
    patch("cx.fillText(t, d === 'e' ? X - 8 : X + 8, gy + h * .055 + 13);", "cx.fillText(t, d === 'e' ? X - 8 : X + 8, sy + 13);")

    # Touching.
    patch("function tapPlanet(e) { if (!widget && nearLineTap(e)) return;", "function tapPlanet(e) { if (vpSkip()) return; if (!widget && nearLineTap(e)) return;")
    patch("  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / vw, y = (e.clientY - r.top) / vh, draft = vDraft(), sc = V().sc;\n",
          "  const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, painted = VPV.on, x = painted ? (px - VPV.ox) / VPV.W : px / vw, y = painted ? (py - VPV.oy) / VPV.H : py / vh, draft = vDraft(), sc = V().sc;\n")
    patch("  if (x > .93 && VSC[sc].e) return say(vWalkOut('e')); if (x < .07 && VSC[sc].w) return say(vWalkOut('w'));\n  const near = vThings().filter(",
          "  const edge = painted ? vpEdge(px, py, x, y) : x > .93 && VSC[sc].e ? 'e' : x < .07 && VSC[sc].w ? 'w' : ''; if (edge) return say(vWalkOut(edge));\n  const near = painted ? vpHit(x, y, draft) : vThings().filter(")
    patch("id = near || (y < .14 && !VSC[sc].inside ? { words: ['sky'] } : null);\n  if (id && vTap(id, draft)) return;", "id = near || (!painted && y < .14 && !VSC[sc].inside ? { words: ['sky'] } : null);\n  if (id && vTap(id, draft)) return;")

    # Landing: the flight thread's film, up to the clouds. Its houses, trees and clouds are the paintings' own. Then the clouds part over the painted meadow, and the child's own ship comes down.
    page = film.paint(page)
    patch("    opts = opts || {};\n    var g = null, ended = false, timer = 0,", "    opts = opts || {};\n    var LEN = opts.end || 9.5, SHORT = opts.end ? 2.2 : 2;\n    var g = null, ended = false, timer = 0,")
    patch("webgl2', { alpha: false,", "webgl2', { alpha: true,")
    patch("if (!opts.short) pictures(g,", "if (!opts.short || opts.end) pictures(g,")
    patch("if (!late && t > LEN - .7)", "if (!late && !opts.end && t > LEN - .7)")
    patch("run = true; cv.addEventListener('pointerdown', onTap);", "run = true; if (!opts.end) cv.addEventListener('pointerdown', onTap);")      # one rule for every tap that skips: voltarapaint.js
    patch("      } else {\n        // ---- the sky of Voltara:", "      } else if (opts.end) n0 = nq; else {\n        // ---- the sky of Voltara:")
    patch("      } else {\n        gl.clear(gl.COLOR_BUFFER_BIT);\n", "      } else if (opts.end) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.useProgram(g.card.p); gl.drawElements(gl.TRIANGLES, (n2 - 1) * 6, gl.UNSIGNED_SHORT, 12);\n      } else {\n        gl.clear(gl.COLOR_BUFFER_BIT);\n")
    patch("function S(name, sw, sh, ox, oy, fn, res) { list.push(", "function S(name, sw, sh, ox, oy, fn, res) { var q = o.card && o.card(name, h);\n"
          "      if (q) { sw = q.w + 4; sh = q.h + 4; ox = sw / 2; oy = q.foot ? q.h + 2 : sh / 2; res = q.res; fn = function () { c.imageSmoothingQuality = 'high'; c.drawImage(q.im, q.r[0], q.r[1], q.r[2], q.r[3], -q.w / 2, q.foot ? -q.h : -q.h / 2, q.w, q.h); }; }\n"
          "      else if (o.card && !/^(home|tree|puff|pink|blue|beacon|dash|disc|glow|white|bar)/.test(name)) res = .04;      // the old meadow isn't shown\n      list.push(")
    patch("var key = [w, h, JSON.stringify(o.lit || 0), !!o.tower].join();", "var key = [w, h, JSON.stringify(o.lit || 0), !!o.tower, !!(o.card && o.card('tree1', h)), !!(o.card && o.card('puff', h))].join();")
    patch("    S('dash', w, dh + 2, 0, 0,", "    if (o.card && o.card('home012', h)) ['home012', 'home112'].forEach(function (n) { S(n); });      // the energy tower\n    S('dash', w, dh + 2, 0, 0,")
    patch("land.push({ p: spot(a[0], a[1]), home: i, front: 1 });", "land.push({ p: spot(a[0], a[1]), home: i === 8 && SP.home012 ? 12 : i, front: 1 });")
    patch("on = !q0.front && T < off &&", "on = SP.home012 ? opts.home(q0.home, T, off, i) : !q0.front && T < off &&")
    patch("if (q0.front) for (var n = 0; n < 6; n++)", "if (q0.front && !SP.home012) for (var n = 0; n < 6; n++)")
    patch("stand(sp, x1, y1, kx, ky, rot1, col4(c, dim, dim * .96, 1, show)); continue; }", "stand(sp, x1, y1, kx, ky, rot1, SP.home012 ? col4(c, dim * .82, dim * .93, .96, show) : col4(c, dim, dim * .96, 1, show)); continue; }")
    patch("    if (opts.fade) cv.style.opacity = 1;\n", "    if (opts.fade) cv.style.opacity = opts.end ? 0 : 1;\n")      # nothing shows before its first picture is ready
    patch("(ended ? (performance.now() - tHold) / 1000 + (LEN + FADE - begin) * pace : real));\n", "(ended ? (performance.now() - tHold) / 1000 + (LEN + FADE - begin) * pace : real)); if (opts.end && t < LEN) cv.style.opacity = 1;\n")
    patch("$('flyhint').hidden = true; return false; }      /* it ended at once (no WebGL 2): land as before */", "$('flyhint').hidden = true; vpDown(() => {}); return false; }      /* it ended at once (no WebGL 2): the ship comes down without the film */")
    patch("pics, town: ktLit('numerix') }, why =>", "pics, town: ktLit('numerix'), end: 5.9, card: vpCard, home: vpHome }, why =>")
    patch("function ktInside(k, dt) { ", "function ktInside(k, dt) { if (KT.g === 'numerix') vpSoon(); ")
    patch("if (!sync && !quiet) { beep(300, .3); musMoment('land'); const t = FLYSAY; FLYSAY = null; if (t) say(t); } }); }", "if (!sync && !quiet) vpDown(() => { beep(300, .3); musMoment('land'); const t = FLYSAY; FLYSAY = null; if (t) say(t); }); }); }")
    patch("function vBar(on) {\n", "function vBar(on) {\n  if (on) vpFetch();\n")

    # The power comes back. The words are the same, and come after it.
    patch("function startPlan() { const v = V(),", "function startPlan() { vpFetch(true); const v = V(),")
    patch("    say(`The tower hums. Lights come on in ${w.on.size} places.", "    vpPower(first, () => say(`The tower hums. Lights come on in ${w.on.size} places.")
    patch("${first ? ' Lumi grins and hands you a card: \"For our first lights.\"' : ''}`); }; }", "${first ? ' Lumi grins and hands you a card: \"For our first lights.\"' : ''}`)); }; }")
    return page

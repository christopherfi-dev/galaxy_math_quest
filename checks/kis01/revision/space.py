"""The space map, the inside of each galaxy, one way out of every world, and three repairs on Voltara.

Marc, 31 December: "I think we do A for now." "We should be able to fly into the galaxy." "Within each galaxy should be different planets."
"Getting a leaving places is also messed up. We need to fix that." "I need you to look at Voltara." "We should be able to access tally station."
flight.py runs this last. The code is leaving/space.js and the pictures are leaving/art (made by leaving/art/bake.js).
The planets themselves, their jobs, sums, cards and saves stay as they are, and so do the battle rules.
"""
from pathlib import Path
import base64, json, re

LEAVING = Path(__file__).resolve().parent.parent / "leaving"


def add(html):
    def patch(before, after, times=1):
        nonlocal html
        assert html.count(before) == times, (html.count(before), before[:160])
        html = html.replace(before, after)

    def cut(start, end, put=""):
        """Replace everything from start up to (not including) end."""
        nonlocal html
        assert html.count(start) == 1, (html.count(start), start)
        a = html.index(start)
        html = html[:a] + put + html[html.index(end, a):]

    art = {p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode() for p in sorted((LEAVING / "art").glob("*.webp"))}
    code = "const SPPIC = " + json.dumps(art) + ";\n" + (LEAVING / "space.js").read_text()

    # ---- Space ----
    cut("function flyTo(id, out) {", "/* ===== GMQ FLY-IN: start =====")
    cut("function spaceHint() {", "function actSpace(text, out) {")
    cut("function tapSpace(e) {", "/* =====================================================================\n   GALACTIC TRADE")
    cut("function drawSpace(dt) {", "/* SPACE HAZARDS: quick sums on the way.", code)
    a = html.index("  return S.at === 'numerix' && !SP.to ? [['land', 'land on Voltara']")
    html = html[:a] + "  return spWords(); }" + html[html.index("\n", a):]
    patch("(widget && widget.kind === 'haz' ? 'Asteroid Belt' : 'Deep Space')",
          "(widget && widget.kind === 'haz' ? 'Asteroid Belt' : spInside() ? GAL[S.at].name : 'Space Map')")
    patch("tNow += dt; zap = Math.max(0, zap - dt); setPlace();", "tNow += dt; zap = Math.max(0, zap - dt); setPlace(); wayTick();")
    # In space the words stay in the strip under the picture. A card used to cover every flight and wait for OK.
    patch("if (READ.on && S && !widget && S.mode !== 'intro' && S.mode !== 'arrive') {", "if (READ.on && S && !widget && S.mode !== 'intro' && S.mode !== 'arrive' && S.mode !== 'space') {")
    # Typed words
    patch("'An asteroid belt is in the way. Tap Go!, or Turn back.'", "'The asteroid belt is ahead. Tap Go!, or Turn back.'")
    patch("out('You steer into the asteroid belt, for practice.'); return startHaz(want && want <= top ? want : top, null); }",
          "out('You steer into the asteroid belt.'); return startHaz(want && want <= top ? want : top, null); }\n"
          "  if (/\\bhome\\b/.test(text) && S.at !== 'station') return flyTo('station', out);\n"
          "  if (/\\b(map|out|back|leave)\\b/.test(text) && !/\\bfly to\\b/.test(text)) return spOut(out);")
    patch("  if (/\\b(hazard|hazards|practice|practise|sums|asteroid|asteroids|belt|worm|worms|wormhole)\\b/.test(text) && !/\\b(battle|battles|fight)\\b/.test(text)) { if (widget || SP.to) return out('You are in the middle of a task. Finish it first.');",
          "  if (HAZON.on && !/^(what|who|why|leave)\\b/.test(text) && /\\b(hazard|hazards|practice|practise|sums|asteroid|asteroids|belt|worm|worms|wormhole)\\b/.test(text) && !/\\b(battle|battles|fight)\\b/.test(text)) { if (SP.to) return out(`Your ship is on its way to ${galName(SP.to)}. Wait until it gets there.`); if (spBusy()) return out('You are in the middle of a task. Finish it first.');")
    patch("    if (has(['asteroid', 'asteroids', 'belt', 'rocks', 'rock', 'hazard', 'hazards'])) return", "    if (HAZON.on && has(['asteroid', 'asteroids', 'belt', 'rocks', 'rock', 'hazard', 'hazards'])) return")
    # A place in another galaxy is named, never swapped for the planet the ship happens to be beside.
    patch("  if (S.at === 'databa' && !SP.to && ['dock', 'land',", "  { const far = tk.find(t => SPLACE[t] && !['moon', 'orrindell'].includes(t) && (SPLACE[t][0] !== S.at || SP.to)); if (far && far !== 'zephyron') return out(`${SPLACE[far][1]} is in ${GAL[SPLACE[far][0]].name}. Fly there first.`); const sw = Object.keys(TR).find(n => tk.includes(wKit(n).name.toLowerCase())); if (sw && (S.at !== 'numerix' || SP.to)) return out(`${wKit(sw).name} is in Galaxy Numerix. Fly there first.`); if (sw) { const r = worldLand(sw); return r ? out(r) : undefined; } }\n  if (S.at === 'databa' && !SP.to && ['dock', 'land',")
    # Orrindell was only ever a preview, without its pictures. The teacher's own switch still opens it.
    patch("  if (S.at === 'geometrica' && !SP.to && (tk.includes('orrindell') || tk.includes('land'))) return landOrrindell();", "")
    patch("  if (tk.includes('orrindell')) return out('Orrindell is in", "  if (tk.includes('zephyron') || tk.includes('orrindell') || (S.at === 'geometrica' && !SP.to && tk.includes('land'))) return out(spShut());\n  if (tk.includes('orrindell')) return out('Orrindell is in")
    patch("'You are in your ship. Its engine hums. Tap a galaxy to fly there.'", "'You are in your ship. Its engine hums. ' + spaceHint()")
    patch("Rocks tumble in it. To fly in for practice, type: practice.'", "Rocks tumble in it. You can fly through it to win cards and credits. Tap the belt on the space map.'")
    patch("const SPLACE = { voltara:", "const SPLACE = { zephyron: ['geometrica', 'Planet Zephyron'], voltara:")
    patch("`${nm} is below you, in ${GAL[g].name}. To land, type: land on ${pl === 'moon' ? 'tamber' : pl}.`",
          "pl === 'zephyron' ? spShut() : `${nm} is below you, in ${GAL[g].name}. To land, tap it.`")
    patch("'Space. Five galaxies glow around the station. Other cadets fly past.'", "'Five galaxies glow around the KIS Station. ' + spaceHint()")

    # ---- The asteroid belt: a place to choose ----
    patch("'The way to ' + GAL[dest].name : 'A practice run'", "'The way to ' + GAL[dest].name : 'Fly through the rocks?'")
    patch("'<p>An asteroid belt rings every galaxy, all the way round. The only way in is through it.</p>'",
          "'<p>You don’t have to go in. Pilots fly through the belt to win cards and credits.</p>'")
    patch("On, every flight to a galaxy passes through 10 quick questions in 2 minutes, at the level the cadet is ready for (to Galaxy Numerix, adding within 20 at most). The way home to the station is always clear. Off, on this iPad only: flights skip the belt.",
          "On, the belt is a place on the space map. Children choose it to win cards and credits: 10 quick questions in 2 minutes, at the level the cadet is ready for. Every flight is clear. Off, on this iPad only: the belt is not on the map.")
    patch("'You leave the practice run.'", "'You turn away from the rocks.'")
    a = html.index("function drawBelt(dt) {")
    b = html.index("\n/* doing words the game knows of", a)
    belt = html[a:b]
    for before, after in [("spaceBack(1);", "spSky();"),
                          ("rocket(w.sx + jig, cy, L, 0, { flame: !w.done || w.done.ok })", "spShip(w.sx + jig, cy, L * 1.35, -.12, false, !w.done || w.done.ok)"),
                          ("rockAt(X, Y, r, c * 31 + j * 7 + (sg > 0 ? 3 : 0));", "spPut('rock' + (c * 3 + j * 2 + (sg > 0 ? 1 : 0)) % 5, X, Y, r * 2.3, beltHash(c, j) * 6.283);"),
                          ("pill(t, vw - tw / 2 - 10, 26);", "if (w.dest) pill(t, vw - tw / 2 - 10, 26);"),
                          ("at = i => vw * (.1 + .8 * i / BELT_N)", "at = i => vw * (.15 + .75 * i / BELT_N)")]:
        assert belt.count(before) == 1, before
        belt = belt.replace(before, after)
    html = html[:a] + belt + html[b:]

    # ---- Other cadets' ships ----
    patch("function nearZoomAvoid() { const m = Math.min(vw, vh); return ", "function nearZoomAvoid() { return [SPHIT.map(h => [h.x, h.y, h.r * 1.05]), nearTitle().concat(SPHIT.flatMap(h => (h.box || []).filter(Boolean)))]; }\nfunction nearZoomAvoidOld() { const m = Math.min(vw, vh); return ")
    a = html.index("function nearZoomAvoidOld()")
    html = html[:a] + html[html.index("\n", a) + 1:]
    a = html.index("function nearDrawZoom()")
    b = html.index("\nfunction nearHit(", a)
    zoom = html[a:b]
    for before, after, n in [("m.g === 'numerix'", "m.g === S.at", 2), ("key = `${vw}x${vh}:z:", "key = `${vw}x${vh}:z:${S.at}:", 1), ("nearSpots(vw * .17, vh * .76,", "nearSpots(SP.sx, SP.sy,", 2),
                             ("const x = vw * .17 + mm * .2, y = vh * .76 - mm * .1;", "const x = SP.sx + mm * .2, y = SP.sy - mm * .1;", 1)]:
        assert zoom.count(before) == n, (zoom.count(before), before)
        zoom = zoom.replace(before, after)
    html = html[:a] + zoom + html[b:]
    patch("body({ x: SP.zoom > .6 ? vw * .17 : SP.x * vw, y: SP.zoom > .6 ? vh * .76 : SP.y * vh, s: Math.min(vw, vh) * .135 * .9 })", "body({ x: SP.sx, y: SP.sy, s: Math.min(vw, vh) * .135 * .9 })")
    patch("  avoid.push([SP.x * vw, SP.y * vh, Math.max(48, R * .95)]);", "  if (HAZON.on) avoid.push([SPBELT.x * vw, SPBELT.y * vh, R * .95]);\n  avoid.push([SP.x * vw, SP.y * vh, Math.max(48, R * .95)]);")
    patch("  rocket(x, y, s, ang, { flame: fly && !calm, col: '#c4cfdf', col2: '#5f7aa8' });", "  spShip(x, y, s * 1.25, fly ? spTilt(Math.cos(ang), Math.sin(ang)) : -.2, fly && Math.cos(ang) < 0, fly && !calm, 'mate');")
    patch("rocket(gx * vw, gy * vh, R * .42, dir > 0 ? .3 : Math.PI - .3, { flame: true, col: '#c4cfdf', col2: '#5f7aa8' });", "spShip(gx * vw, gy * vh, R * .5, .1, dir < 0, true, 'mate');")
    a = html.index("function nearTitle() {")
    html = html[:a] + """function nearTitle() { const c = cv.getBoundingClientRect(); return ['place', 'wayout'].map($).filter(e => e && e.offsetWidth).map(e => { const a = e.getBoundingClientRect(); return [a.left - c.left, a.top - c.top, a.right - c.left, a.bottom - c.top]; }); }""" + html[html.index("      /* the place's name, over the picture's corner */", a):]

    # ---- One way out ----
    patch('<h1 class="place" id="place">Arrival Dock</h1>', '<h1 class="place" id="place">Arrival Dock</h1><button type="button" id="wayout" hidden></button>')
    patch(".stage canvas { position: absolute;", """#wayout { margin-left: auto; pointer-events: auto; min-height: 44px; padding: 0 16px; border: 2px solid #ffb23e; border-radius: 12px; background: rgba(6,9,18,.88); color: #ffd98a; font: 700 1rem var(--display); cursor: pointer; }
#wayout[hidden] { display: none; }
.stage canvas { position: absolute;""")
    html, n = re.subn(r"To leave( this world| Voltara| Chronosia| Xylophora| Brindaro)?, (?:walk to your ship and )?type:? fly\.", lambda m: "To leave" + (m[1] or "") + ", tap Fly away.", html)
    assert n >= 12, n
    patch("When you want to leave, type fly.", "When you want to leave, tap Fly away.")
    html, n = re.subn(r"To lift off, type: fly\.", "To lift off, tap Fly away.", html)
    assert n >= 2, n
    patch("When you are ready to leave, type fly.'", "When you are ready to leave, tap Fly away.'")
    patch("Or type fly to leave.' : 'Every job on Chronosia is done. You can still catch time wisps. Or walk back to your ship.'", "Or tap Fly away.' : 'Every job on Chronosia is done. You can still catch time wisps. Or walk back to your ship.'")
    # Touching the ship asks the same question everywhere.
    patch("  if (near) return act(`${/^(look|take|open|push|use|talk|touch)$/.test(draft) ? draft : near.id === 'creature'", "  if (near && near.id === 'ship' && !draft) return wayAsk();\n  if (near) return act(`${/^(look|take|open|push|use|talk|touch)$/.test(draft) ? draft : near.id === 'creature'")
    patch("if (t === 'S') return say('Your ship. It waits for you. To leave Chronosia, tap Fly away.');", "if (t === 'S') return wayAsk();")
    patch("  const th = xThingAt(tx, ty); if (th) return act(", "  const th = xThingAt(tx, ty); if (th && th.id === 'ship' && !draft) return wayAsk(); if (th) return act(")
    patch("  if (near) return act(`${/^(look|use|talk)$/.test(draft) ? draft : near.tap || 'look'} ${near.words[0]}`);", "  if (near && near.id === 'ship' && !draft) return wayAsk();\n  if (near) return act(`${/^(look|use|talk)$/.test(draft) ? draft : near.tap || 'look'} ${near.words[0]}`);")
    patch("case 'ship': B.push(['Fly away', tLeave, 0]); break;", "case 'ship': wayAsk(); return true;")
    patch("S.mode === 'tally' ? 'You are on Tally Station.'", "S.mode === 'tally' ? (TS().room === 'docking' ? 'You dock at Tally Station.' : 'You are on Tally Station.')")
    patch("S.ended ? 'You are in space. Tap a galaxy to fly there.'", "S.ended ? 'You are in space. ' + spaceHint()")
    patch("return t.room === 'docking' ? tLeave() : out('Your ship is in the Docking Bay.');", "return tk.some(w => ['home', 'kis'].includes(w)) ? tallyHome() : tk[0] === 'fly' && t.room === 'docking' ? tLeave() : wayAsk();")
    # The button sits in the top right corner. Two small drawings there move down to make room.
    patch("mx = w - mw - 12, myy = 16;", "mx = w - mw - 12, myy = 76;")
    patch("pill(`Star seeds ${W.finds.length} of 20`, w - Math.max(70, w * .1), Math.max(16, h * .05));", "pill(`Star seeds ${W.finds.length} of 20`, w - Math.max(70, w * .1), 76);")

    # ---- Voltara: touch, and the river ----
    # A sign takes you where it says. A thing you touch is the thing you get, even beside the edge. The sky is the sky.
    patch("""  if (x > .93 && VSC[sc].e) return say(vWalkOut('e')); if (x < .07 && VSC[sc].w) return say(vWalkOut('w'));
  const near = vThings().filter(t => t.x != null && Math.abs(t.x - x) < (t.spot ? .045 : .06) && y > .2).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0], id = near || (y < .14 && !VSC[sc].inside ? { words: ['sky'] } : null);
""", """  const sign = (tapPlanet.signs || []).find(s => x * vw > s[1] - 8 && x * vw < s[2] + 8 && y * vh > s[3] - 10 && y * vh < s[4] + 12); if (sign) return say(vWalkOut(sign[0]));
  const near = vThings().filter(t => t.x != null && Math.abs(t.x - x) < (t.spot ? .045 : t.id === 'council' ? .12 : .06) && y > (VTALL[t.id] || (t.spot ? .2 : VSC[sc].inside ? .2 : .5))).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
  if (near && near.id === 'ship' && !draft) return wayAsk();
  if (!near) { if (x > .93 && VSC[sc].e) return say(vWalkOut('e')); if (x < .07 && VSC[sc].w) return say(vWalkOut('w')); }
  const id = near || (VSC[sc].inside || y > .5 ? null : sc === 'meadow' && y > .36 && x > .4 ? { words: ['city'] } : y < .3 ? { words: ['sky'] } : null);
""")
    patch("  if (id) { const nm = id.spot ? id.spot.name.toLowerCase() : id.words[0]; return act(", "  if (id) { const nm = id.spot ? id.spot.name.toLowerCase() : id.words[0]; if (!draft) vHand(id.id); return act(")
    patch("function tapPlanet(e) {", "const VTALL = { tree: .22, fruit: .45, tower: .16, hall: .3, houses: .2, ship: .45 };      /* how high up each tall thing reaches; everything else is near the ground */\nfunction tapPlanet(e) {")
    patch("    cx.font = `700 ${Math.max(12, Math.min(16, w * .02))}px \"Chakra Petch\", sans-serif`; for (const [d, X, al] of [['e',", "    tapPlanet.signs = [];\n    cx.font = `700 ${Math.max(12, Math.min(16, w * .02))}px \"Chakra Petch\", sans-serif`; for (const [d, X, al] of [['e',")
    patch("rr(d === 'e' ? X - tw : X, gy + h * .055, tw, 24, 7); cx.fill();", "rr(d === 'e' ? X - tw : X, gy + h * .055, tw, 24, 7); cx.fill(); tapPlanet.signs.push([d, d === 'e' ? X - tw : X, d === 'e' ? X : X + tw, gy + h * .055, gy + h * .055 + 24]);")
    # The river, its stones and the line are already drawn in the picture. A dark copy of the line used to cover them.
    patch("""    <div class="art">${lineSvg(200, 230, 300)}</div><p class="q">The Gumblefish blows""", """    <p class="q">The Gumblefish blows""")
    patch("""    <div class="art">${lineSvg(lo, w.n, lo + 100)}</div><p class="q">The Gumblefish calls""", """    <p class="q">The Gumblefish calls""")

    # ---- What seven testers found, 31 December ----
    # The belt says where the ship is afterwards, and says when it has made the sums easier. Its rules stay as they are.
    patch("f.lvl = Math.max(f.lvl || 1, Math.min(5, b.lvl));", "f.lvl = Math.max(f.lvl || 1, Math.min(5, b.lvl)); if (!w.dest && w.from) w.back = ` You come out by ${galName(w.from)}.`;")
    patch("text = `Through the asteroid belt, in ${secs} seconds!` +", "text = `Through the asteroid belt, in ${secs} seconds!` + (w.back || '') +")
    patch("beltAfter(b, L, false, w.trip);", "const drop = beltAfter(b, L, false, w.trip);")
    patch("easier = !!next && next.L < L;", "easier = drop.down || (!!next && next.L < L);")
    patch("(w.dest ? `You turn back to ${galName(w.from)}.` : 'You turn back.')", "(w.from ? `You turn back to ${galName(w.from)}.` : 'You turn back.')")
    patch("(w.dest ? ` Your ship is pushed back to ${galName(w.from)}.` : '')", "(w.from ? ` Your ship is pushed back to ${galName(w.from)}.` : '')")
    # Landing on Voltara. The words "Tap the picture to skip" stayed on after the landing, and a double touch skipped the whole flight.
    patch("return out('You fly down to Planet Voltara. Tap the picture to skip.'); }", "return out === say ? undefined : out(null); }")
    patch("    function onTap(e) { e.preventDefault(); finish('skip'); }", "    var born = performance.now(); function onTap(e) { e.preventDefault(); if (performance.now() - born > 900) finish('skip'); }")
    # "landing" is a thing on Tamber, not the order "land".
    patch("if (/^(fly|land|trade|go to|taste|leave|catch)/.test(w)) return act(w);", "if (/^(fly|land|trade|go to|taste|leave|catch|space map|asteroid belt)\\b/.test(w)) return act(w);")
    # The small worlds have names on the map, so the list and the words use them too.
    patch('data-land="${n}">Planet ${n}${', 'data-land="${n}">${wKit(n).name} (Planet ${n})${')
    patch("Voltara and the trade beacon are below you. Tap the beacon to plan a route, or to land on another planet.", "Voltara and the trade beacon are ahead of you.")
    # Classmates park near the ship's own place, not near a planet it is just leaving, and a hop to a planet counts as busy.
    patch("return { where: 'galaxy', g, busy: !!((widget && widget.kind !== 'nearask') || SP.to) }; }", "return { where: 'galaxy', g, busy: !!((widget && widget.kind !== 'nearask') || SP.to || (SP.hop && !SP.hop.back)) }; }")
    patch("  const ms = NEAR.mates.filter(m => m.where !== 'fly' && m.g === S.at && m !== along);", "  const own = spSpot(SPIN[S.at]), ms = NEAR.mates.filter(m => m.where !== 'fly' && m.g === S.at && m !== along);")
    patch("[avoid, rects] = nearZoomAvoid(), key = `${vw}x${vh}:z:", "[avoid, rects] = nearZoomAvoid(s, own), key = `${vw}x${vh}:z:")
    html = html.replace("nearSpots(SP.sx, SP.sy, ms.length", "nearSpots(own.x, own.y, ms.length")
    patch("function nearZoomAvoid() { return [SPHIT.map(h => [h.x, h.y, h.r * 1.05]), ", "function nearZoomAvoid(s, own) { return [SPHIT.map(h => [h.x, h.y, h.r * 1.05 + s * .6]).concat([[own.x, own.y, Math.min(vw, vh) * .1 + s * .6]]), ")
    patch("spShip(gx * vw, gy * vh, R * .5, .1, dir < 0, true, 'mate');", "spShip(gx * vw, gy * vh, R * .5, .1, (GAL[gh.b].x - GAL[gh.a].x) * dir < 0, true, 'mate');")
    # Leaving Tally in the middle of a job closes the job's picture too.
    patch("function tidy() { try { speechSynthesis.cancel(); } catch (e) {}", "function tidy() { try { speechSynthesis.cancel(); } catch (e) {} try { if (document.body.classList.contains('tjobbing')) tjClose(); } catch (e) {}")
    # Brindaro's signs answer all along, like Voltara's.
    patch("  if (x > .93 && LSC[sc].e) return say(lWalkOut('e'));", "  const sign = (lTap.signs || []).find(q => x * vw > q[1] - 8 && x * vw < q[2] + 8 && y * vh > q[3] - 10 && y * vh < q[4] + 10); if (sign) return say(lWalkOut(sign[0]));\n  if (x > .93 && LSC[sc].e) return say(lWalkOut('e'));")
    patch("for (const [d, X, al] of [['e', w - 10, 'right'], ['w', 10, 'left']]) { const to = LSC[sc][d];", "lTap.signs = []; for (const [d, X, al] of [['e', w - 10, 'right'], ['w', 10, 'left']]) { const to = LSC[sc][d];")
    patch("rr(d === 'e' ? X - tw : X, ey, tw, 24, 7); cx.fill();", "rr(d === 'e' ? X - tw : X, ey, tw, 24, 7); cx.fill(); lTap.signs.push([d, d === 'e' ? X - tw : X, d === 'e' ? X : X + tw, ey, ey + 24]);")
    # Digging at a named thing walks there first. "Dig by the tall tree" used to dig wherever the cadet stood.
    patch("  if (v === 'dig') { if (sc !== 'meadow') return out(", "  if (v === 'dig' && sc === 'meadow' && best && best.x != null && Math.abs(best.x - PL.x) > .06) { out(null); PL.to = Math.max(.04, Math.min(.96, best.x + (best.x > PL.x ? -.04 : .04))); PL.then = () => act('dig'); return; }\n  if (v === 'dig') { if (sc !== 'meadow') return out(")
    # The city sign is as wide as its words.
    patch("rr(w * .845, gy - h * .16, Math.max(54, w * .07), h * .06, 4); cx.fill(); ol(2); cx.fillStyle = INK; cx.font = `700 ${Math.max(10, h * .028)}px \"Chakra Petch\", sans-serif`; cx.textAlign = 'left'; cx.fillText('CITY →', w * .852, gy - h * .118);",
          "cx.font = `700 ${Math.max(10, h * .028)}px \"Chakra Petch\", sans-serif`; { const cw = cx.measureText('CITY →').width + 14, cl = Math.min(w * .845, w - cw - 4); rr(cl, gy - h * .16, cw, h * .06, 4); cx.fill(); ol(2); cx.fillStyle = INK; cx.textAlign = 'left'; cx.fillText('CITY →', cl + 7, gy - h * .118); }")
    # Room for a four-digit answer. 1650 used to show as 165.
    patch(".field .code input { width: 2.6em; }", ".field .code input { width: 3.7em; }")
    # On a phone, a month with many visits pushed the page buttons off the visitors' book, so the job couldn't be done.
    patch("#tjob .tjkeep .tjline { font-size: .85rem; }", "#tjob .tjkeep .tjline { font-size: .85rem; } #tjob .tjkeep .tjbook { overflow-y: auto; } #tjob .tjkeep .tjturn { position: sticky; bottom: -6px; background: #f6ecd2; padding-bottom: 4px; }")
    # The title and the button share one line on a phone. The button is dim while there are words to read first.
    patch("#wayout[hidden] { display: none; }", "#wayout[hidden] { display: none; }\n#wayout.dim { opacity: .4; }\n.hud:has(#wayout:not([hidden])) { flex-wrap: nowrap; align-items: flex-start; } #wayout { flex: none; } .hud .place { min-width: 0; }\n#toy .row > .btn { margin: 0 8px 8px 0; }")
    # The things from KIS are at home. "Empty" sounded as if they were lost. (Words for Marc.)
    patch("'<span class=\"note\">Empty. Find things and take them.</span>'", "(S.kisHome && S.mode !== 'station' ? '<span class=\"note\">Nothing from here yet. Your things from KIS are safe on your ship.</span>' : '<span class=\"note\">Empty. Find things and take them.</span>')")

    # ---- One ship. The child's own painted ship stands on every planet, not a red and white rocket ----
    patch("const sxp = w * .07, sL = Math.max(54, h * .15); cx.strokeStyle = INK; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(sxp - sL * .14, gy - sL * .2); cx.lineTo(sxp - sL * .3, gy + 2); cx.moveTo(sxp + sL * .14, gy - sL * .2); cx.lineTo(sxp + sL * .3, gy + 2); cx.stroke(); rocket(sxp, gy - sL * .56, sL, -Math.PI / 2);",
          "{ const [sxp, sW] = spStandAt(.07, w, h); spStand(sxp, gy + 2, sW); }")
    patch("ship: { sc: 'meadow', x: .07,", "ship: { sc: 'meadow', x: .1,")
    html, n = re.subn(r"V\(\)\.sc = 'meadow'; PL\.x = \.13;", "V().sc = 'meadow'; PL.x = .3;", html)
    assert n == 2, n
    patch("rocket(w * .12, gy - m * .12, m * .2, -Math.PI / 2, {});", "{ const [X, W] = spStandAt(.12, w, h); spStand(X, gy + 2, W); }")
    patch("return Math.max(.08, (m * .07 + sz * .45 + 4) / w); }", "return Math.max(.08, (spStandAt(.12, w, h)[1] * .5 + sz * .35 + 4) / w); }")
    patch("rocket(w * .09, gy - m * .12, m * .2, -Math.PI / 2, {}); {", "{ const [X, W] = spStandAt(.09, w, h); spStand(X, gy + 2, Math.min(W, w * .19)); } {")
    patch("rocket(Xs(XSHIP[0]) + ts / 2, Ys(XSHIP[1]) + ts * .45, ts * 1.5, -Math.PI / 2, {});", "spStand(Xs(XSHIP[0]) + ts / 2, Ys(XSHIP[1]) + ts * .95, ts * 1.9);")
    # In the film of the landing: nose first on the way down, then standing where the game stands it.
    patch("""    S('flame', L * .19 + 4,""", """    var pic = spImg('ship'), gW = spStandAt(.07, w, h)[1], gH = spStandH(gW) + gW * .07; if (pic) { list.pop(); S('ship', L * .56 + 8, L * 1.1 + 8, L * .28 + 4, L * .55 + 4, function () { c.rotate(-Math.PI / 2); c.drawImage(pic, -L * .55, -L * .27, L * 1.1, L * .53); }); }
    S('gship', gW + 12, gH + 12, gW / 2 + 6, gH + 6, function () { if (!pic) return; c.lineCap = 'round'; [[-.26, -.3], [.02, .02], [.3, .35]].forEach(function (q) { [[INK, .04], ['#8d97aa', .02]].forEach(function (k) { c.strokeStyle = k[0]; c.lineWidth = gW * k[1]; c.beginPath(); c.moveTo(q[0] * gW, -gW * .15); c.lineTo(q[1] * gW, 0); c.lineTo((q[1] + .035) * gW, 0); c.stroke(); }); }); c.lineCap = 'butt'; c.drawImage(pic, -gW / 2, -gH, gW, spStandH(gW)); });
    S('flame', L * .19 + 4,""")
    patch("legsO = A('legs', sx, gy, zs, [1, 1, 1, 1]); flameO = A('flame', sx, gy - .06 * sL, zs, [1, 1, 1, 1], null, 0, kS); shipO = A('ship', sx, gy - .56 * sL, zs, [1, 1, 1, 1], null, 0, kS);",
          "var painted = !!spImg('ship'); if (painted) sx = spStandAt(.07, w, h)[0]; legsO = A('legs', sx, gy, zs, [1, 1, 1, 1], null, 0, painted ? .01 : 1); flameO = A('flame', sx, gy - .06 * sL, zs, [1, 1, 1, 1], null, 0, kS); shipO = painted ? A('gship', sx, gy + 2, zs, [1, 1, 1, 1]) : A('ship', sx, gy - .56 * sL, zs, [1, 1, 1, 1], null, 0, kS);")
    # On the traders' chart the same ship points where it flies.
    patch("  function rocket(c, X, Y, L, ang, flame, t) { c.save(); c.translate(X, Y); c.rotate(ang); c.lineJoin = 'round';", "  function rocket(c, X, Y, L, ang, flame, t) { c.save(); c.translate(X, Y); c.rotate(ang); c.lineJoin = 'round'; var pic = spImg('ship'); if (pic) { if (Math.cos(ang) < -.01) c.scale(1, -1); if (flame) { c.fillStyle = 'rgba(255,170,60,.95)'; c.beginPath(); c.moveTo(-L * .5, -L * .14); c.lineTo(-L * .85, -L * .1); c.lineTo(-L * .5, -L * .02); c.fill(); } c.drawImage(pic, -L * .6, -L * .29, L * 1.2, L * .58); c.restore(); return; }")
    return html

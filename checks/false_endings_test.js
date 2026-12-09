// Version 124.5: the false endings and dead ends of proposals/GMQ_False_Endings_v1_2026-12-03.md, sections 2.1 to 2.4 and 4, played in a browser.
//   2.1 Voltara's river: "give" and a tap on the Gumblefish, and "give" on the FlavorBurst then a tap on the fish, feed it (before: "talk", and the fish
//       asked for a FlavorBurst the child held). Talking to it while holding one: it notices.
//   2.2 Xylophora's first dig: the card line names the soft sand under the stone; the stone is a thing (look, look under, take); "take sand" and
//       "dig sand" on the first dig give the sand too; a plain first dig does not, and the second dig does, as before.
//   2.3 Chronosia: with the broken lantern in the Bag after the Keeper named the Nomads, the hint points to the lantern; never "Every job on
//       Chronosia is done" while the cave is ahead.
//   2.4 Brindaro: "use ruler", "measure with ruler" and "measure" open the place's measuring job; "look ruler" and "look peg" answer.
//   4.  "look under", "look behind": on the station (the bolt under the chair; the gap behind the crate), Voltara (behind the rock), a small world
//       (the shell box under its hiding spot), Xylophora; a thing with nothing hidden answers with a quiet line, not with its plain look.
//       "look in" a toolbox keeps its old answer. Looking at a thing never does the looking under.
// Run: node checks/false_endings_test.js
const { chromium } = require('playwright'); const path = require('path');
const GAME = 'file://' + (process.env.GAME ? path.resolve(process.env.GAME) : path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'));
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
(async () => { const b = await chromium.launch();
  const page = async () => { const p = await (await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true })).newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { try { localStorage.setItem('gmq-cpaint', 'off'); } catch (e) {}      /* [126] this test checks Chronosia's map of squares and its model; painted Chronosia is checked by chronosia_painted_test.js */  window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-flyin', 'gmq-hazards', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(GAME); await p.waitForTimeout(800); await p.evaluate(() => { skipIntro(); closeToy(); S.cadetAsked = true; S.cadet = 1; S.storyTold = true; try { readOk(true); } catch (e) {} }); return p; };
  const said = p => p.evaluate(() => (lines.filter(l => l.text).slice(-1)[0] || {}).text || '');
  const say = async (p, t) => { await p.evaluate(t => { try { readOk(true); } catch (e) {} act(t); }, t); await p.waitForTimeout(250); await p.evaluate(() => { try { readOk(true); } catch (e) {} }); return said(p); };
  try {
    // ---- 2.1 the Gumblefish
    const V = await page(); const river = async () => { await V.evaluate(() => { goVoltara(); V().sc = 'river'; V().fed = false; S.inv = ['burst']; PL.x = .15; save(); try { readOk(true); } catch (e) {} }); await V.waitForTimeout(400); };
    const tapFish = async () => { const r = await V.evaluate(() => { const t = vThings().find(t => t.words[0] === 'gumblefish'), c = cv.getBoundingClientRect(); return [c.left + t.x * c.width, c.top + c.height * .6]; }); await V.mouse.click(r[0], r[1]); await V.waitForTimeout(400); };
    await river(); ok(/sniffs the air near your Bag/.test(await say(V, 'talk gumblefish')), 'talking to the Gumblefish while holding a FlavorBurst: it notices', await said(V));
    await V.fill('#cmd', 'give'); await tapFish(); ok(await V.evaluate(() => V().fed && !has('burst')), '"give" and a tap on the Gumblefish feeds it', await said(V));
    await river(); await V.evaluate(() => { $('cmd').value = 'give burst to '; }); await tapFish(); ok(await V.evaluate(() => V().fed), '"give FlavorBurst to" and a tap on the Gumblefish feeds it', await said(V));
    await river(); ok(/Gulp!/.test(await say(V, 'give flavorburst to gumblefish')), 'typed in full, as before');
    // ---- 4 on Voltara: behind the rock; a quiet answer; looking at it does not look behind
    await V.evaluate(() => { V().sc = 'meadow'; S.rock = false; save(); }); await V.waitForTimeout(200);
    ok(!/door/i.test(await say(V, 'look rock')), 'looking at the rock does not do the looking behind it', await said(V));
    ok(/peeks out from behind the rock/.test(await say(V, 'look behind rock')), 'look behind the rock (Voltara)', await said(V));
    ok(/Roots, and soft ground/.test(await say(V, 'look under tree')), 'look under the tall tree (Voltara)', await said(V));
    ok(/dust|nothing|Nothing/.test(await say(V, 'look under ship')), 'look under a thing with nothing hidden: a quiet line', await said(V));

    // ---- 2.2 Xylophora
    const dig = async (p, cmd, fresh) => { if (fresh) await p.evaluate(() => { goXylophora(); const c = XY(); c.finds = c.finds.filter(f => f !== 'print'); c.pst = false; S.inv = S.inv.filter(i => i !== 'sand' && i !== 'printstone'); c.x = XDIG[0]; c.y = XDIG[1]; XM.px = c.x; XM.py = c.y; XM.route = []; xSee(); save(); try { readOk(true); } catch (e) {} }); await p.waitForTimeout(300); const r = await say(p, cmd); await p.waitForTimeout(600); return [r + ' ' + await said(p), await p.evaluate(() => has('sand'))]; };
    const X = await page(); let [r, sand] = await dig(X, 'dig', true);
    ok(/You earn a card\. Under the stone, the sand is soft as flour\./.test(r) && !sand, 'the first dig: the card, then "Under the stone, the sand is soft as flour." (no sand yet)', r);
    ok(/A flat stone with a square leaf/.test(await say(X, 'look stone')), 'the stone is a thing: look', await said(X));
    ok(/Under the stone, the sand is soft as flour\./.test(await say(X, 'look under stone')), 'look under the stone', await said(X));
    ok(/You take the flat stone/.test(await say(X, 'take stone')) && await X.evaluate(() => has('printstone')), 'take the stone: it goes in the Bag', await said(X));
    ok(/leaf pressed into it/.test(await say(X, 'look print')), 'the stone in the Bag answers "look print"', await said(X));
    [r, sand] = await dig(X, 'dig'); ok(/soft as flour\. You fill a sack/.test(r) && sand, 'the second dig gives the sand, as before', r);
    [r, sand] = await dig(X, 'take sand', true); ok(/You earn a card/.test(r) && /You fill a sack/.test(r) && sand, '"take sand" on the first dig gives the print and the sand', r);
    [r, sand] = await dig(X, 'dig sand', true); ok(/You earn a card/.test(r) && /You fill a sack/.test(r) && sand, '"dig sand" on the first dig gives the print and the sand', r);
    ok(/soft/.test(await say(X, 'look in ring')), 'look in the ring of cacti', await said(X));

    // ---- 2.3 Chronosia
    const C = await page(); const hint = await C.evaluate(() => { goChronosia(); const c = C(), k = CK(); Object.keys(CQ).forEach(q => c.done[q] = true); Object.keys(CPL).forEach(p => { if (!cFound(p)) { c.found = c.found || []; } }); k.lseen = 1; k.ktold = 1; k.gears = 0; if (!has('blantern')) S.inv.push('blantern'); save();
      try { cFound = (orig => k2 => true)(cFound); } catch (e) {} c.at = 'map'; return [cMore('map'), cHint()]; });
    ok(/broken lantern is heavy in your Bag\. Its maker's mark is Nomad work\./.test(hint[0]) && /Nomad work/.test(hint[1]) && !/Every job/.test(hint[1]), 'Chronosia: the hint still points to the lantern after the Keeper named the Nomads', hint);
    const h2 = await C.evaluate(() => { S.inv = S.inv.filter(i => i !== 'blantern'); return cHint(); }); ok(!/Every job on Chronosia is done/.test(h2), 'never "Every job on Chronosia is done" while the cave is ahead', h2);

    // ---- 2.4 Brindaro
    const L = await page(); await L.evaluate(() => { goLengthar(); try { readOk(true); } catch (e) {} }); await L.waitForTimeout(300);
    ok(/storm did not shake/.test(await say(L, 'look ruler')), 'Brindaro: "look ruler" describes the ship\'s ruler in the Bag', await said(L));
    ok(/peg/.test(await say(L, 'look peg')), 'Brindaro: "look peg" answers', await said(L));
    const lw = async t => { await say(L, t); await L.waitForTimeout(1600); return L.evaluate(() => ({ w: widget && widget.kind, last: (lines.filter(l => l.text).slice(-1)[0] || {}).text || '' })); };
    let lr = await lw('use ruler'); ok(lr.w || !/You do not see that here/.test(lr.last), 'Brindaro: "use ruler" is understood (the Measuronian\'s example)', lr);
    await L.evaluate(() => { closeToy(); LEN().done.ex = true; lGo('shop', .3); try { readOk(true); } catch (e) {} }); await L.waitForTimeout(300);
    lr = await lw('measure with ruler'); ok(lr.w || !/You do not see that here/.test(lr.last), 'Brindaro: "measure with ruler" at the workshop opens the rod', lr);
    await L.evaluate(() => closeToy()); lr = await lw('measure'); ok(lr.w || !/Type a doing word/.test(lr.last), 'Brindaro: "measure" alone is understood', lr);

    // ---- 4 on the station: the chair, the crate; "look in toolbox" as before
    const S1 = await page(); const walk = async room => { await say(S1, 'go to ' + room); await S1.waitForTimeout(4500); await S1.evaluate(() => { try { readOk(true); } catch (e) {} }); return S1.evaluate(() => S.room); };
    await S1.evaluate(() => { goStation(); S.chair = false; S.crate = false; save(); try { readOk(true); } catch (e) {} }); ok((await walk('nav')) === 'nav', 'the cadet walks to the Navigation Bay');
    ok(!/bolt/i.test(await say(S1, 'look chair')), 'looking at the chair does not do the looking under', await said(S1));
    ok(/A bolt lies between its wheels/.test(await say(S1, 'look under chair')) && await S1.evaluate(() => S.chair), 'look under the chair finds the bolt', await said(S1));
    ok(/bolt/i.test(await say(S1, 'take bolt')), 'and the bolt can be taken', await said(S1));
    await walk('dock');
    ok(/dark gap in the wall/.test(await say(S1, 'look behind crate')), 'look behind the crate: the gap', await said(S1));
    ok(/dust|Nothing|nothing|cobweb/.test(await say(S1, 'look under ship')), 'the station: a quiet answer under a thing with nothing hidden', await said(S1));
    await walk('engine'); const before = await S1.evaluate(() => { const t = typeof DO.toolbox.look === 'function' ? DO.toolbox.look() : DO.toolbox.look; return t; });
    const inTb = await say(S1, 'look in toolbox'); ok(!/dust|Nothing but|It is empty/.test(inTb), '"look in toolbox" keeps its old answer', [inTb, before]);

    // ---- 4 on a small world: the shell box under its hiding spot
    const W = await page(); const n = await W.evaluate(() => { const n = 'A'; landWorld(n); try { readOk(true); } catch (e) {} return n; }); await W.waitForTimeout(400);
    const spot = await W.evaluate(() => { const k = wKit(WORLD().at); return wThings(k).find(t => t.id === k.at).words[0]; });
    ok(!/shell box/i.test(await say(W, 'look ' + spot)), 'a small world: looking at the hiding spot does not do the looking under', await said(W));
    await say(W, 'look under ' + spot); const wk = await W.evaluate(() => ({ w: widget && widget.kind, last: (lines.filter(l => l.text).slice(-1)[0] || {}).text || '' }));
    ok(/shell box/.test(wk.last) || wk.w, 'a small world: "look under" the hiding spot finds the shell box', [spot, wk]);
    ok(!errs.length, 'no page errors', errs.slice(0, 4));
  } catch (e) { bad.push('the test stopped: ' + e.message.split('\n')[0] + ' at ' + ((e.stack || '').match(/false_endings_test.js:\d+/g) || []).join(' ')); }
  await b.close(); for (const t of bad) console.log('  PROBLEM', t); console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

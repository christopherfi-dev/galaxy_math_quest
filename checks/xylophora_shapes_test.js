// Sorting the offcuts on Xylophora: kinds of four-sided shapes (AERO 3.G.1).  [Marc, 29 November: decision 2a; design proposals/GMQ_Xylophora_Shapes_v1_2026-11-29.md, option A;
//   the main thread's review: after the floors, a card, the patch needed for the card, the kinds named at the end, a string for slanted sides, the Chief's piece first]
//   THE NUMBERS, for 20,000 cadets, each piece's kind worked out a second way (angles in degrees and lengths in decimals, not the game's whole-number sums):
//     - ten offcuts: 2 squares (one tilted, one straight), 2 rectangles that are not squares (one tilted), 2 rhombuses that are not squares, 2 or 3 others, 1 or 2 not four-sided
//     - no corner is within 15 degrees of square unless it is square; sides that are not the same differ by at least half a square; every piece fits 5 by 5
//     - the Chief's piece is a different kind from the cadet's first; the patch rule: a square, a rectangle and a rhombus are refused by name, crossing and three-in-a-line are refused, a kite and a dart are taken
//     - the board: every place has room for ten pieces, every slot lies in its place and clear of the ropes
//   PLAY, on an iPad sideways, upright and a phone: the heap appears only after the floors; the Chief's reason, the triangles, the Chief's piece with the tools;
//     the set square and the string say what the piece is, never its kind; a wrong sort gets a count only, never a letter; nudges after two checks; leaving and
//     reloading keep every place; the names at the end; the patch refused by name, then taken; a card; the teacher's log; the rope labels at least 11 px tall
// Run: node checks/xylophora_shapes_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
  for (const [name, w, h, seed] of [['ipad', 1180, 745, 4242], ['ipad-tall', 820, 1180, 31], ['phone', 390, 760, 777]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(300);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${String(got).slice(0, 260)}"`); };
    const last = () => p.evaluate(() => lines[lines.length - 1].text || '');
    const idle = async () => { for (let i = 0; i < 250; i++) { if (await p.evaluate(() => !XM.route.length && !XM.then)) return; await p.waitForTimeout(80); } bad.push(name + ': still walking'); };
    const say = async t => { if (await p.isVisible('#cmd')) { await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); } else await p.evaluate(t => act(t), t); await p.waitForTimeout(150); await idle(); await p.waitForTimeout(150); return last(); };
    const shot = async n => { if (out) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, `offcuts_${name}_${n}.png`) }); } };
    const tapSvg = async sel => { const pt = await p.evaluate(sel => { const e = document.querySelector(sel), m = e.getScreenCTM(); let x, y; if (e.tagName === 'line') { x = (+e.getAttribute('x1') + +e.getAttribute('x2')) / 2; y = (+e.getAttribute('y1') + +e.getAttribute('y2')) / 2; } else { x = +e.getAttribute('cx'); y = +e.getAttribute('cy'); } e.scrollIntoView({ block: 'center' }); const m2 = e.getScreenCTM(); return [m2.a * x + m2.c * y + m2.e, m2.b * x + m2.d * y + m2.f]; }, sel); await p.touchscreen.tap(pt[0], pt[1]); await p.waitForTimeout(120); };
    const toyT = () => p.locator('#toy').innerText(), msg = () => p.locator('#msg').innerText();
    const inStage = () => p.evaluate(() => !$('stageview').hidden && $('stageview').querySelectorAll('svg').length > 0 && !document.querySelector('#toy svg'));

    if (name === 'ipad') {      // ---- the numbers
      const d = await p.evaluate(() => { const res = { bad: [], kinds: {} }, B = m => { if (res.bad.length < 10) res.bad.push(m); };
        const deg = (o, a, b2) => { const x = Math.atan2(a[1] - o[1], a[0] - o[0]) - Math.atan2(b2[1] - o[1], b2[0] - o[0]); let g = Math.abs(x * 180 / Math.PI) % 360; return g > 180 ? 360 - g : g; };
        const len = (a, b2) => Math.hypot(a[0] - b2[0], a[1] - b2[1]);
        const kind2 = pts => { if (pts.length !== 4) return 'scrap'; const ang = pts.map((q, i) => deg(q, pts[(i + 3) % 4], pts[(i + 1) % 4])), L = pts.map((q, i) => len(q, pts[(i + 1) % 4])), right = ang.every(a => Math.abs(a - 90) < 1e-6), eq = L.every(x => Math.abs(x - L[0]) < 1e-6); return right && eq ? 'both' : right ? 'win' : eq ? 'sign' : 'box'; };
        const tilted = pts => pts.some((q, i) => { const r = pts[(i + 1) % pts.length]; return q[0] !== r[0] && q[1] !== r[1]; });
        for (let s = 1; s <= 20000; s++) { const N = xShapesN(s), P = N.pieces, K = P.map(kind2), cnt = { both: 0, win: 0, sign: 0, box: 0, scrap: 0 };
          P.forEach((pts, i) => { if (xKindOf(pts) !== K[i]) B(`seed ${s}: piece ${i} is ${K[i]}, the game says ${xKindOf(pts)}`); cnt[K[i]]++;
            const n = pts.length, ang = pts.map((q, k) => deg(q, pts[(k + n - 1) % n], pts[(k + 1) % n])), L = pts.map((q, k) => len(q, pts[(k + 1) % n]));
            if (n === 4 && ang.some(a => Math.abs(a - 90) > 1e-6 && Math.abs(a - 90) < 15)) B(`seed ${s}: piece ${i} has a corner of ${ang.map(a => a.toFixed(1))} degrees: nearly square`);
            if (n === 4) L.forEach((x, a) => L.forEach((y, c2) => { if (a < c2 && Math.abs(x - y) > 1e-6 && Math.abs(x - y) < .5) B(`seed ${s}: piece ${i} has sides ${x.toFixed(2)} and ${y.toFixed(2)}: nearly the same`); }));
            const bb = xBB(pts); if (bb[0] > 5 || bb[1] > 5 || Math.min.apply(null, pts.map(q => q[0])) || Math.min.apply(null, pts.map(q => q[1]))) B(`seed ${s}: piece ${i} does not fit 5 by 5 from 0`);
            if (pts.some(q => !Number.isInteger(q[0]) || !Number.isInteger(q[1]))) B(`seed ${s}: piece ${i} is off the dots`); });
          if (P.length !== 10 || cnt.both !== 2 || cnt.win !== 2 || cnt.sign !== 2 || cnt.box < 2 || cnt.box > 3 || cnt.scrap < 1 || cnt.scrap > 2) B(`seed ${s}: the mix is ${JSON.stringify(cnt)}`);
          const sq = P.filter((q, i) => K[i] === 'both'), re = P.filter((q, i) => K[i] === 'win'); if (sq.filter(tilted).length !== 1 || re.filter(tilted).length !== 1) B(`seed ${s}: not one tilted square and one tilted rectangle`);
          const dk = kind2(N.demo); if (dk === K[0] || ['box', 'win'].indexOf(dk) < 0) B(`seed ${s}: the Chief's piece is ${dk}, the cadet's first is ${K[0]}`);
          K.forEach(k => { res.kinds[k] = (res.kinds[k] || 0) + 1; }); }
        // the patch
        const P2 = [[[[0, 0], [2, 0], [2, 2], [0, 2]], /square/], [[[0, 0], [3, 0], [3, 1], [0, 1]], /rectangle/], [[[0, 1], [2, 0], [4, 1], [2, 2]], /rhombus/], [[[1, 0], [2, 1], [1, 4], [0, 1]], null], [[[0, 0], [3, 1], [0, 3], [1, 1]], null],
          [[[0, 0], [2, 2], [2, 0], [0, 2]], /crosses itself/], [[[0, 0], [1, 0], [2, 0], [1, 2]], /in a line/], [[[1, 0], [3, 2], [1, 4], [0, 2]], null]];
        P2.forEach(t => { const r = xPatchSay(t[0]); if (t[1] ? !t[1].test(r || '') : r) B(`the patch ${JSON.stringify(t[0])}: ${r}`); });
        // the board's places
        Object.keys(XSLOTS).forEach(k => { if (XSLOTS[k].length < (k === 'both' ? 4 : 6)) B(`${k} has room for ${XSLOTS[k].length}`); res.room = res.room || {}; res.room[k] = XSLOTS[k].length; XSLOTS[k].forEach(q => { if (xRegAt(q) !== k) B(`a ${k} slot lies in ${xRegAt(q)}`); if ([XRG.L, XRG.R].some(c => Math.abs(Math.hypot(q[0] - c[0], q[1] - c[1]) - XRG.r) < 30)) B(`a ${k} slot sits on a rope`); }); });
        return res; });
      d.bad.forEach(x => bad.push('numbers: ' + x)); console.log(`numbers: 20,000 cadets, each piece's kind worked out twice; pieces by kind ${JSON.stringify(d.kinds)}; room in each place ${JSON.stringify(d.room)} (more than that, and pieces stack); ${d.bad.length} wrong`);
    }
    // ---- play, as a child
    await p.evaluate(s => { skipIntro(); goXylophora(); const c = XY(); c.seed = s; c.nv = 2; c.intro = 1; XM.intro = null; c.seen = new Array(XW * XH).fill('1').join(''); closeToy(); save(); }, seed); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !xThingAt(13, 15)), 'before the floors there is no heap');
    await p.evaluate(() => { const c = XY(); c.done.skin = c.done.split = c.done.floors = true; save(); xGo(12, 15); }); await idle(); await p.waitForTimeout(300);
    const N = await p.evaluate(() => { const n = xShapesN(XY().seed); return { P: n.pieces, K: n.pieces.map(xKindOf), D: xKindOf(n.demo) }; }), cards0 = await p.evaluate(() => S.cards.length);
    expect(await say('look heap'), /A heap of skin offcuts, in many shapes\. Beside it, two rope rings lie on the ground, overlapping\./, 'the heap\'s look');
    await say('use heap'); expect(await toyT(), /The walls are up\. Now the windows and the colony’s sign\. A window needs a piece with four square corners[\s\S]*four equal sides[\s\S]*They overlap, because a piece can be right for both/, 'the story reason first'); await p.click('#go'); await p.waitForTimeout(150);
    ok(!/Yesterday the cutters sorted triangles|finished example/i.test(await toyT()), 'v132: no finished example before sorting (the triangles come after a miss, done together)');
    expect(await toyT(), /The Chief picks up an offcut\. "First the corners\." She lays her set square in each corner/, 'the Chief\'s corners'); ok(await inStage(), 'the Chief\'s piece in the picture area'); await shot('2_chief');
    await p.click('#leave'); await p.reload(); await p.waitForTimeout(800); ok(await p.evaluate(() => S.mode === 'xylo'), 'reloading stays on Xylophora'); await p.evaluate(() => xOffcuts());
    expect(await toyT(), /2 of 3[\s\S]*First the corners/i, 'leaving and reloading keep the step'); await p.click('#go'); await p.waitForTimeout(150);
    expect(await toyT(), /"Then the sides\." She lays a string along one side/, 'the Chief\'s sides'); expect(await toyT(), N.D === 'box' ? /goes in the box, outside both rings/ : /the window ring/, 'the Chief places her piece'); await p.click('#go'); await p.waitForTimeout(200);
    ok(await inStage(), 'the board in the picture area'); await shot('3_board');
    { const lab = await p.evaluate(() => ['Window ring', 'Sign ring', 'four square corners', 'four equal sides', 'scrap', 'pile'].map(t => { const e = [...document.querySelectorAll('#xshb text')].find(x => x.textContent === t), m = e.getScreenCTM(); return +e.getAttribute('font-size') * m.a; })); ok(lab.every(x => x >= 11), `the rope labels' letters are at least 11 px (${lab.map(x => x.toFixed(1))})`); if (name === 'phone') console.log('phone: the rope labels, in px: ' + lab.map(x => x.toFixed(1)).join(', ')); }
    // the bench and the tools
    await p.locator('#xshb g[data-p="0"]').first().click(); await p.waitForTimeout(150); expect(await toyT(), /Offcut A[\s\S]*Where does it belong\?/, 'the bench'); ok(await inStage(), 'the piece, big, in the picture area'); await shot('4_bench');
    const c0 = await p.evaluate(() => xCorner(xShapesN(XY().seed).pieces[0], 0)); await tapSvg('#xshp [data-c="0"]');
    expect(await msg(), c0 ? /^The set square fits this corner\.$/ : /^The set square does not fit this corner\. There is a gap\.$/, 'the set square');
    await p.click('#tst'); await p.waitForTimeout(100); await tapSvg('#xshp [data-s="0"]'); await tapSvg('#xshp [data-s="1"]');
    const s01 = await p.evaluate(() => { const q = xShapesN(XY().seed).pieces[0]; return xSq(q[0], q[1]) === xSq(q[1], q[2 % q.length]); }); expect(await msg(), s01 ? /^The string is the same length as this side\.$/ : /^The string is not the same length as this side\.$/, 'the string'); await shot('5_tools');
    const benchWords = await toyT(); ok(!/rectangle|rhombus|square\b(?! corner)|quadrilateral|triangle|pentagon|hexagon/i.test(benchWords.replace(/Set square|set square/g, '')), 'the bench never names the piece');
    // sort, one wrong
    const right = N.K, wrongI = right.findIndex(k => k === 'both'), put = async (i, k) => { await p.evaluate(([i, k]) => { xShBench(i); }, [i, k]); await p.waitForTimeout(60); await p.click(`#toy [data-k="${k}"]`); await p.waitForTimeout(80); };
    for (let i = 0; i < 10; i++) await put(i, i === wrongI ? 'win' : right[i]);
    expect(await toyT(), /Every offcut has a place\./, 'all placed'); await p.click('#try'); await p.waitForTimeout(150);
    { const t = await msg(); expect(t, /^The cutters try the pieces\. 1 offcut does not fit where you put it/, 'a wrong sort: a count'); ok(!/\b[A-J]\b/.test(t), 'the count never says which'); ok(!/The Chief says/.test(t), 'no nudge on the first check'); }
    await p.click('#try'); await p.waitForTimeout(150); expect(await msg(), /The Chief says: "Try the set square on every corner/, 'a nudge after two checks'); await shot('6_count');
    await p.reload(); await p.waitForTimeout(800); await p.evaluate(() => { xOffcuts(); }); await p.waitForTimeout(200);
    ok(await p.evaluate(n => Object.keys(XSH().at).length === 10 && XSH().at[n] === 'win', wrongI), 'reloading keeps every place');
    await put(wrongI, 'both'); await p.click('#try'); await p.waitForTimeout(200);
    expect(await toyT(), /Every window piece is a rectangle\. Every sign piece is a rhombus\. The pieces in both rings are squares: a square is a rectangle and a rhombus too\./, 'the names at the end'); ok(await inStage(), 'the sorted board in the picture'); await shot('7_names');
    await p.click('#go'); await p.waitForTimeout(150); expect(await toyT(), /A patch for the roof[\s\S]*not for the windows and not for the sign/, 'the patch');
    const cut = async pts => { await p.click('#again'); await p.waitForTimeout(80); for (const q of pts) { await tapSvg(`#xshd circle[r="34"][data-d="${q[0]},${q[1]}"]`); } await p.click('#try'); await p.waitForTimeout(150); };
    await cut([[1, 1], [3, 1], [3, 3], [1, 3]]); expect(await msg(), /^That is a square: all four corners are square, and all four sides are the same\./, 'a square patch is refused by name');
    await cut([[0, 0], [4, 0], [4, 2], [0, 2]]); expect(await msg(), /^That is a rectangle: all four corners are square\. It is a window piece\./, 'a rectangle patch');
    await cut([[0, 1], [2, 0], [4, 1], [2, 2]]); expect(await msg(), /^That is a rhombus: all four sides are the same\. It is a sign piece\./, 'a rhombus patch');
    ok(await p.evaluate(() => XSH().dots.length === 4 && document.querySelectorAll('#xshd polyline').length === 1), 'a refused patch stays on the sheet, so the child sees it');
    await tapSvg('#xshd circle[r="34"][data-d="5,4"]'); ok(await p.evaluate(() => XSH().dots.length === 1 && XSH().dots[0][0] === 5 && XSH().dots[0][1] === 4), 'the next dot starts a new patch');
    await cut([[0, 0], [2, 2], [2, 0], [0, 2]]); expect(await msg(), /crosses itself/, 'a crossing cut'); await shot('8_patch');
    await cut([[2, 0], [3, 1], [2, 4], [1, 1]]); expect(await last(), /The cutters cut your patch\. Four sides, not four square corners, not four equal sides[\s\S]*You earn a card\./, 'a kite is taken');
    ok(await p.evaluate(() => !!XY().done.shapes && !widget), 'done'); ok(await p.evaluate(() => S.cards.length) === cards0 + 1, 'one card');
    expect(await p.evaluate(() => JSON.stringify(S.log[S.log.length - 1])), /Xylophora: the offcuts.*Kinds of four-sided shapes: rectangles, rhombuses and squares \(AERO 3\.G\.1\).*solved on try 3, with 1 nudge/, 'the teacher\'s log');
    expect(await say('look heap'), /The heap is gone\. The windows close tight/, 'the heap after');
    await ctx.close();
  }
  await b.close(); if (errs.length) bad.push('page errors: ' + errs.join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Sorting the offcuts: every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

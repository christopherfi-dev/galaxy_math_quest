// The cutters' strips on Xylophora: the properties of multiplying (AERO 3.OA.5) shown with area (3.MD.7c).  [Marc, 29 November: "all Picks" (decision 3 of proposals/GMQ_AERO_Map_v2_2026-11-29.md)]
//   THE NUMBERS, for 20,000 cadets, worked out again here by this file's own sums:
//     - the strips are the skin's own big rectangle (a by b), cut in a straight line: a by b1 and a by b2, each at least 2 deep; a × b1 + a × b2 = a × b
//     - every cut that fits turns up; the skin's numbers are not changed by the cut (its own stream of the seed)
//     - the picture: two strips, as wide as each other, as deep as b1 and b2; it shows the sides a, b1 and b2, and never a number of squares
//     - the words never hold the answer
//   PLAY, on an iPad and a phone: the count, then the cutters' reason; the post's look; the picture in the picture area; one strip's squares named as one strip;
//     a wrong total; after three, both strips' squares; leaving and coming back; closing and opening the game; the right total, the teacher's log, no card; the post after
// Run: node checks/standards_build_split_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
  for (const [name, w, h, seed] of [['ipad', 1180, 745, 4242], ['ipad-tall', 820, 1180, 31], ['phone', 390, 760, 777]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(300);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${String(got).slice(0, 240)}"`); };
    const last = () => p.evaluate(() => lines[lines.length - 1].text || '');
    const idle = async () => { for (let i = 0; i < 250; i++) { if (await p.evaluate(() => !XM.route.length && !XM.then)) return; await p.waitForTimeout(80); } bad.push(name + ': still walking'); };
    const say = async t => { if (await p.isVisible('#cmd')) { await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); } else await p.evaluate(t => act(t), t); await p.waitForTimeout(150); await idle(); await p.waitForTimeout(150); return last(); };
    const type = async n => { await p.fill('#ans', String(n)); await p.click('#try'); await p.waitForTimeout(220); };
    const shot = async n => { if (out) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, `split_${name}_${n}.png`) }); } };

    if (name === 'ipad') {      // ---- the numbers
      const d = await p.evaluate(() => { const res = { bad: [], cuts: {} }, B = m => { if (res.bad.length < 8) res.bad.push(m); };
        for (let s = 1; s <= 20000; s++) { const v = xNums(s, 2), o = xSplitN(s), v2 = xNums(s, 2);
          if (o.a !== v.a || o.b !== v.b || o.b1 < 2 || o.b2 < 2 || o.b1 + o.b2 !== o.b) B(`seed ${s}: the strips ${JSON.stringify(o)} are not the big rectangle ${v.a} by ${v.b}`);
          let sq = 0; for (let y = 0; y < o.b; y++) for (let x = 0; x < o.a; x++) sq++; if (o.P !== sq || o.a * o.b1 + o.a * o.b2 !== sq) B(`seed ${s}: the squares do not add up`);
          if (JSON.stringify(v) !== JSON.stringify(v2)) B(`seed ${s}: the skin's numbers changed`); res.cuts[o.b + ':' + o.b1] = 1;
          const div = document.createElement('div'); div.innerHTML = xSplitSvg(o); const R = [...div.querySelectorAll('rect')].slice(1), T = [...div.querySelectorAll('text')].map(t => t.textContent), al = div.querySelector('svg').getAttribute('aria-label');
          if (R.length !== 2 || R[0].getAttribute('width') !== R[1].getAttribute('width') || +R[0].getAttribute('height') * o.b2 !== +R[1].getAttribute('height') * o.b1) B(`seed ${s}: the picture's strips are the wrong size`);
          if (T.sort().join() !== [String(o.a), String(o.b1), String(o.b2)].sort().join()) B(`seed ${s}: the picture shows ${T}`);
          if ([o.P, o.a * o.b1, o.a * o.b2].some(n => new RegExp(`\\b${n}\\b`).test(T.join(' ') + ' ' + al))) B(`seed ${s}: the picture shows a number of squares`); }
        res.ncut = Object.keys(res.cuts).length; return res; });
      d.bad.forEach(x => bad.push('numbers: ' + x)); if (d.ncut !== 3 + 4 + 5) bad.push(`numbers: ${d.ncut} of the 12 possible cuts turn up`);
      console.log(`numbers: 20,000 cadets; the strips add up, the picture is the strips; ${d.ncut} different cuts; ${d.bad.length} wrong`);
    }
    // ---- play, as a child
    await p.evaluate(s => { skipIntro(); goXylophora(); const c = XY(); c.seed = s; c.nv = 2; c.intro = 1; XM.intro = null; c.saw.skin = 1; c.seen = new Array(XW * XH).fill('1').join(''); closeToy(); save(); }, seed); await p.waitForTimeout(400);
    await p.evaluate(() => { xGo(9, 13); }); await idle(); await p.waitForTimeout(300);
    const o = await p.evaluate(() => xSplitN(XY().seed)), S0 = await p.evaluate(() => xNums(XY().seed).S), cards0 = await p.evaluate(() => S.cards.length);
    await say('use post'); await type(S0); expect(await p.evaluate(() => { const at = () => (lines[lines.length - 1] || {}).text || ''; let t = at(); for (let k = 0; k < 5 && SAYQ.length; k++) { sayNextPart(); t += ' ' + at(); } return t; }), /You set the wheel to \d+\.[\s\S]*The Site Chief will want to know\. But first the cutters wave you back to the survey post: the big rectangle of skin is too heavy to carry in one piece\./, 'the count, then the cutters\' reason');      /* [147.4.1] since 144.3 the skin's win comes in two parts (sayParts): every part is read, as "Go on" shows it */
    const cards1 = await p.evaluate(() => S.cards.length); ok(cards1 === cards0 + 1, 'the count earns its card, as before');
    expect(await say('look post'), /The cutters wait at the survey post\. The big rectangle of skin is too heavy to carry in one piece\./, 'the post\'s look'); ok(await p.evaluate(() => !widget), 'looking does not open the question');
    await say('use post'); const desk = await p.locator('#toy').innerText();
    ok(!/finished example/i.test(desk), 'v132: no finished example first (the mat comes after a miss)'); expect(desk, new RegExp(`They measured the strips: ${o.a} by ${o.b1}, and ${o.a} by ${o.b2}\\. How many squares are in the whole big rectangle\\?`), 'the question');
    ok(!new RegExp(`\\b${o.P}\\b`).test(desk), 'the desk does not hold the answer'); ok(!new RegExp(`${o.a} by ${o.b}\\b`).test(desk) && !/plan says/.test(desk), 'the question does not name the whole rectangle\'s sides (a child who knows the fact would skip the split)');
    ok(await p.locator('#stageview svg').count() === 1 && await p.locator('#toy svg').count() === 0, 'the strips are in the picture area, not on the desk'); await shot('1_strips');
    await type(o.a * o.b1); expect(await p.locator('#msg').innerText(), /^That is one strip\. The whole big rectangle is both strips together\.$/, 'one strip\'s squares');
    await type(o.P + 1); expect(await p.locator('#msg').innerText(), new RegExp(`^Not yet\\. Find the squares in each strip first: ${o.a} × ${o.b1}, and ${o.a} × ${o.b2}\\.`), 'a wrong total');
    await p.click('#leave'); await p.waitForTimeout(150); ok(await p.evaluate(() => !widget && !XY().done.split), 'leaving: not done'); await p.reload(); await p.waitForTimeout(600); await p.evaluate(() => { skipIntro(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { closeToy(); xPost(); }); await p.waitForTimeout(200); expect(await p.locator('#toy').innerText(), new RegExp(`${o.a} by ${o.b1}, and ${o.a} by ${o.b2}`), 'closed and opened: the same strips');
    await type(o.P - 1); expect(await p.locator('#msg').innerText(), new RegExp(`^Not yet\\. ${o.a} × ${o.b1} = ${o.a * o.b1}\\. ${o.a} × ${o.b2} = ${o.a * o.b2}\\. The two strips together make the whole big rectangle\\.$`), 'after three: both strips\' squares, not the total'); await shot('2_third_try');
    await type(o.P); expect(await last(), new RegExp(`^Yes! ${o.a} × ${o.b1} = ${o.a * o.b1}, and ${o.a} × ${o.b2} = ${o.a * o.b2}\\. ${o.a * o.b1} \\+ ${o.a * o.b2} = ${o.P}\\. The Site Chief’s plan says the big rectangle was ${o.a} by ${o.b}\\. So ${o.a} × ${o.b} = ${o.P} too\\. Cutting a rectangle in two does not change how many squares it has\\.`), 'the right total');
    ok(await p.evaluate(() => !!XY().done.split && !widget), 'done'); ok(await p.evaluate(() => S.cards.length) === cards1, 'no card for it (a side step, as the stone paths)');
    expect(await p.evaluate(() => JSON.stringify(S.log[S.log.length - 1])), /the cutters’ strips.*Split a rectangle to multiply \(AERO 3\.OA\.5, 3\.MD\.7c\).*solved on try 4/, 'the teacher\'s log');
    expect(await p.evaluate(() => xPost()), new RegExp(`The survey post reads ${S0}\\. The cutters are at work\\.`), 'the post afterwards');
    await ctx.close();
  }
  await b.close(); if (errs.length) bad.push('page errors: ' + errs.join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'The cutters\' strips: every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

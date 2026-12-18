// The young folders on Xylophora: the skills bank's shape names (shape_basic, shape_more), given by the origami herder.
//   [Marc, 29 November: "all Picks" (decisions 2c and 8 of proposals/GMQ_AERO_Map_v2_2026-11-29.md). These name shapes (2.G.1): a start on 3.G.1, not all of it.]
//   THE BANK: Xylophora has its own lines for both skills; on Xylophora no line names the station, Voltara or space; for 3,000 questions of each,
//     the right name is one of the four choices, the four are different, and the picture is the right shape's
//   PLAY, on an iPad, iPad upright and a phone:
//     - before the field is shared the herder asks for the field, as before; after, the young folders' reason comes first, on its own screen
//     - the question's picture fills the picture area; the desk holds the words and the choices
//     - a slip, then one more like it; three right in a row lights a star and gives a card; then the harder shapes; then the herder only folds
//     - leaving: the herder asks again; closing and opening the game keeps the stars
//   THE OTHER BANK SKILLS still show their picture in the picture area: a clock, an array, a bar graph and a fraction bar
// Run: node checks/standards_build_shapes_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
  for (const [name, w, h] of [['ipad', 1180, 745], ['ipad-tall', 820, 1180], ['phone', 390, 760]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(300);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${String(got).slice(0, 240)}"`); };
    const last = () => p.evaluate(() => lines[lines.length - 1].text || '');
    const idle = async () => { for (let i = 0; i < 250; i++) { if (await p.evaluate(() => !XM.route.length && !XM.then)) return; await p.waitForTimeout(80); } bad.push(name + ': still walking'); };
    const say = async t => { if (await p.isVisible('#cmd')) { await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); } else await p.evaluate(t => act(t), t); await p.waitForTimeout(150); await idle(); await p.waitForTimeout(150); return last(); };
    const shot = async n => { if (out) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, `shapes_${name}_${n}.png`) }); } };
    const inStage = () => p.evaluate(() => !$('stageview').hidden && $('stageview').querySelectorAll('svg').length > 0 && !document.querySelector('#toy svg'));

    if (name === 'ipad') {      // ---- the bank
      const d = await p.evaluate(() => { const res = [], B = m => { if (res.length < 8) res.push(m); };
        ['shape_basic', 'shape_more'].forEach(r => { const mine = BANK.filter(x => x.rule === r && x.where === 'xylophora'); if (mine.length < 2) B(`${r}: ${mine.length} Xylophora lines`); mine.forEach(x => { if (/station|Voltara|space|Zip|butterfly|radio/i.test(x.text + x.ask)) B(`${r}: a Xylophora line names another place: ${x.text}`); });
          for (let i = 0; i < 3000; i++) { const q = GEN[r]('xylophora'), right = q.choices[q.ans]; if (q.ans < 0 || new Set(q.choices).size !== 4 || !right) { B(`${r}: ${JSON.stringify(q.choices)} ${q.ans}`); continue; }
            const k = Object.keys(FIG).find(f => JSON.stringify(figPic(f)) === JSON.stringify(q.pic)), nm = k && FIG[k].name; if (!nm || (nm !== right && !(nm === 'trapezoid' && right === 'trapezium'))) B(`${r}: the picture is a ${nm}, the answer says ${right}`); } });
        return res; });
      d.forEach(x => bad.push('bank: ' + x)); console.log(`the bank: Xylophora's lines; 3,000 questions of each shape skill; ${d.length} wrong`);
    }
    await p.evaluate(() => { skipIntro(); goXylophora(); const c = XY(); c.intro = 1; XM.intro = null; c.seen = new Array(XW * XH).fill('1').join(''); closeToy(); save(); }); await p.waitForTimeout(400);
    await p.evaluate(() => { xGo(33, 17); }); await idle(); await p.waitForTimeout(300);
    await say('talk herder'); expect(await p.locator('#toy').innerText(), /Four herds graze this field/, 'before the field is shared, the herder asks for the field'); ok(await p.evaluate(() => widget && widget.kind === 'xask'), 'the field question');
    await p.evaluate(() => { closeToy(); XY().done.share = true; save(); });
    expect(await say('look herder'), /Little paper creatures crowd round its feet\./, 'the herder\'s look, after');
    await say('talk herder'); expect(await p.locator('#toy').innerText(), /The young folders[\s\S]*Before they fold a shape, they must know its name\.[\s\S]*Name the shapes/, 'the reason comes first, on its own screen'); ok(await p.evaluate(() => widget.kind === 'xfold'), 'the folders\' screen'); await shot('1_folders');
    await p.click('#leave'); await p.waitForTimeout(120); expect(await last(), /The young folders fold themselves flat and wait\./, 'leaving the folders');
    await say('talk herder'); await p.click('#go'); await p.waitForTimeout(250);
    const answer = async right => { const q = await p.evaluate(() => ({ ans: widget.cur.ans, n: widget.cur.choices.length, rule: widget.rule })); const i = right ? q.ans : (q.ans + 1) % q.n; await p.click(`#toy .opt[data-c="${i}"]`); await p.waitForTimeout(160); return q; };
    { const t = await p.locator('#toy').innerText(), qb = await p.locator('#toy .qbox').innerText().catch(() => '');   // [6 December] since v118 the question and its answers sit in their own box at the top, the story line below it (Marc accepted "the question in its own box", 1 December)
      expect(t, /The origami herder asks/i, 'the herder\'s own words (the heading)'); expect(t, /(The herder unfolds a paper shape|A young folder copies the herder)/, 'the herder\'s own words (the story line)'); expect(qb, /What shape is it\?/, 'the herder\'s own words (the question, in its own box)'); } ok(await inStage(), 'the shape is in the picture area, not on the desk'); await shot('2_basic'); ok(!/your numbers are your own/i.test(await p.locator('#toy').innerText()), 'a naming skill does not say "your numbers are your own"');
    await answer(true); await answer(false); expect(await p.locator('#msg').innerText(), /The answer was a .*Try one more like it/, 'a slip: one more like it');
    await answer(true); for (let i = 0; i < 3 && await p.evaluate(() => widget && widget.kind === 'skill'); i++) await answer(true);
    ok(await p.evaluate(() => S.skill.shape_basic && S.skill.shape_basic.status === 'SELF-CORRECTED'), 'the first star: fixed a slip'); expect(await last(), /You fixed your own slip\. A star lights up: Name the shape\./, 'the star');
    await say('talk herder'); expect(await p.locator('#toy').innerText(), /want harder shapes: five sides, six, eight/, 'then the harder shapes'); await p.click('#go'); await p.waitForTimeout(250);
    { const t = await p.locator('#toy').innerText(), qb = await p.locator('#toy .qbox').innerText().catch(() => '');
      expect(t, /The origami herder asks/i, 'the harder shapes\' words (the heading)'); expect(t, /(The herder folds a harder shape|The herder folds flat)/, 'the harder shapes\' words (the story line)'); expect(qb, /What is this shape called\?/, 'the harder shapes\' words (the question, in its own box)'); } ok(await inStage(), 'the harder shape is in the picture area'); await shot('3_more');
    for (let i = 0; i < 3; i++) await answer(true); ok(await p.evaluate(() => S.skill.shape_more && S.skill.shape_more.status === 'PASSED'), 'the second star');
    await p.reload(); await p.waitForTimeout(600); await p.evaluate(() => { skipIntro(); }); await p.waitForTimeout(200);
    ok(await p.evaluate(() => !!S.skill.shape_basic && !!S.skill.shape_more), 'closed and opened: the stars are kept');
    expect(await p.evaluate(() => xShare()), /The herds are at peace\.[\s\S]*Its young folders copy every shape and call out its name\./, 'after both, the herder only folds');
    // the other bank skills still put their picture in the picture area
    for (const r of ['clock_minute', 'array_expr', 'bar_read', 'frac_name']) { const has = await p.evaluate(r => !!GEN[r], r); if (!has) continue; await p.evaluate(r => { closeToy(); startSkill(r, 'the origami herder', 'xylophora'); }, r); await p.waitForTimeout(200); ok(await inStage(), `${r}: its picture is in the picture area`); ok(/your numbers are your own/i.test(await p.locator('#toy').innerText()), `${r}: a skill with numbers still says "your numbers are your own"`); }
    await p.evaluate(() => closeToy());
    await ctx.close();
  }
  await b.close(); if (errs.length) bad.push('page errors: ' + errs.join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'The young folders: every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

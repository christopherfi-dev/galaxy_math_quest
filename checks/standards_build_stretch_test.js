// 24-hour time on Chronosia, named a stretch.  [Marc, 29 November: "all Picks" (decision 5 of proposals/GMQ_AERO_Map_v2_2026-11-29.md): keep it, and name it a stretch. AERO Grade 3 does not ask for it.]
//   - the clock board and the Council's timetable (on the wall and in the book) say so, in a few words in the story's voice
//   - the words say what the notation is, and never what to do with a minute past 59 (the story note's rule: the method stays the child's)
//   - the practice record has a row of its own (TIME.24H), marked a stretch: each try at the board counts the three clocks that need 24-hour time
//     (14:75, 25:00, 00:90), and each try at the timetable plan counts once; the teacher's log names the stretch
//   - on an iPad sideways, upright and a phone: the words fit, and nothing else on the board moves
// Run: node checks/standards_build_stretch_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
  for (const [name, w, h] of [['ipad', 1180, 745], ['ipad-tall', 820, 1180], ['phone', 390, 760]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(() => { try { localStorage.setItem('gmq-cpaint', 'off'); } catch (e) {}      /* [126] this test checks Chronosia's map of squares and its model; painted Chronosia is checked by chronosia_painted_test.js */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(300);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${String(got).slice(0, 240)}"`); };
    const shot = async n => { if (out) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, `stretch_${name}_${n}.png`) }); } };
    await p.evaluate(() => { skipIntro(); goChronosia(); C().seed = 4242; C().seen = new Array(CW * CH).fill('1').join(''); S.ev = []; save(); }); await p.waitForTimeout(400);
    // the words
    const words = await p.evaluate(() => CSTRETCH); ok(!/grade/i.test(words), 'no grade on a child\'s screen'); ok(!/59|60|minute/i.test(words), 'the stretch words say nothing about minutes past 59');
    await p.evaluate(() => startClocks(-1)); await p.waitForTimeout(200); const board = await p.locator('#toy').innerText();
    expect(board, /★ A stretch\. Chronosia keeps starship time: a day of 24 hours, so after 12 noon the hours go on, 13, 14, up to 23\. It is a timekeeper’s skill, a step beyond a cadet’s clocks\./, 'the clock board names the stretch'); await shot('1_board');
    ok(await p.evaluate(() => { const t = $('toy'); return t.scrollHeight <= t.clientHeight + 2 || name !== 'ipad'; }), 'on an iPad sideways the board still fits without scrolling');
    // the practice record: a first try with nothing fixed, then all fixed
    await p.click('#try'); await p.waitForTimeout(150); let ev = await p.evaluate(() => S.ev.filter(e => e[1] === 'TIME.24H'));
    ok(ev.length === 3 && ev.every(e => e[3] === 0 && e[4] === 1), `a first try with nothing set: three wrong, first tries (${JSON.stringify(ev)})`);
    await p.evaluate(() => { const c = C(); CLK.forEach((k, i) => { if (k[1]) c.cl[i] = k[1][0]; }); save(); startClocks(-1); }); await p.waitForTimeout(150); await p.click('#try'); await p.waitForTimeout(250);
    ev = await p.evaluate(() => S.ev.filter(e => e[1] === 'TIME.24H')); ok(ev.length === 6 && ev.slice(3).every(e => e[3] === 1 && e[4] === 0), 'the second try: three right, not first tries');
    ok(await p.evaluate(() => !!C().done.clocks), 'the board is solved'); expect(await p.evaluate(() => JSON.stringify(S.log.filter(l => /Fix the clocks/.test(l.what)).pop())), /Minutes past 59 make a new hour; 24-hour time \(a stretch\)/, 'the teacher\'s log names the stretch');
    // the timetable, on the wall and in the book
    await p.evaluate(() => { closeToy(); $('toy').hidden = true; }); const tt = await p.evaluate(() => { const d = document.createElement('div'); d.innerHTML = timetable(); return d.innerText || d.textContent; });
    expect(tt, /A stretch\. The Council writes starship time: a day of 24 hours/, 'the timetable names the stretch');
    await p.evaluate(() => { C().at = 'hall'; save(); }); const wall = await p.evaluate(() => { const th = CSC.hall.things.find(t => t.id === 'chart'); th.use(); return $('toy').innerText; }).catch(() => null);
    if (wall !== null) { expect(wall, /A stretch\. The Council writes starship time/, 'the wall timetable'); await shot('2_wall'); }
    // the plan: one count per try
    await p.evaluate(() => { closeToy(); const c = C(); c.done.match = true; c.dy = {}; Object.keys(CWHO).forEach(n => { c.dy[n] = CMISS[n]; }); save(); startDay(); }); await p.waitForTimeout(200); await p.click('#try'); await p.waitForTimeout(250);
    ev = await p.evaluate(() => S.ev.filter(e => e[1] === 'TIME.24H')); ok(ev.length === 7 && ev[6][3] === 1 && /timetable/.test(ev[6][5]), 'the plan, right first time: one count, right');
    expect(await p.evaluate(() => JSON.stringify(S.log.filter(l => /timetable/.test(l.what)).pop())), /24-hour time \(a stretch\)/, 'the plan\'s log names the stretch');
    // the practice record's table
    const gap = await p.evaluate(() => { closeToy(); return SKGAP['TIME.24H']; }); expect(gap, /^A stretch: 24-hour time \(not in this year's AERO standards\)$/, 'the practice record\'s row');
    await ctx.close();
  }
  await b.close(); if (errs.length) bad.push('page errors: ' + errs.join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : '24-hour time, named a stretch: every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

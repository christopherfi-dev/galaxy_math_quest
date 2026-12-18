// Clocks to the minute: the Clockwork Cougar's third clock on Chronosia.  [Marc, 29 November: "all Picks" (decision 4 of proposals/GMQ_AERO_Map_v2_2026-11-29.md); 3.MD.1]
//   THE NUMBERS, for 20,000 cadets, worked out again a different way:
//     - the time is read back from the drawn clock itself: the angle of each hand in the picture gives the hour and the minute; they must match the answer
//     - the third clock is any minute from 1 to 59 that is not on a 5; every such minute turns up
//     - the Clockmaker's example (since 132: help after a miss, done together, HXEX.cclock): a different hour (not the child's, not the next one), its long hand
//       between a different pair of numbers, its picture read back, its words right, and never the child's clock
//     - the hints: the minute hint names the number the long hand has passed and its fives, and never the answer; the hour hint has no number at all
//   PLAY, on an iPad and a phone (since 132): the third clock comes first, with a quiet "Show me"; a wrong minute gets the minute hint; a second miss brings
//     "Do one together": the example, done together, in the picture; then back to the child's own clock; a wrong hour gets the hour hint;
//     leaving and coming back keeps the place; closing and opening the game keeps the same clock; the right answer winds the cougar
// Run: node checks/standards_build_clock_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
  for (const [name, w, h, seed] of [['ipad', 1180, 745, 4242], ['phone', 390, 760, 777]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  try { __set('gmq-cpaint', 'off'); } catch (e) {}      /* [126] this test checks Chronosia's map of squares and its model; painted Chronosia is checked by chronosia_painted_test.js */  window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { __set('gmq-test-set', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(300);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${got}"`); };
    const shot = async n => { if (out) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, `clock_${name}_${n}.png`) }); } };

    if (name === 'ipad') {      // ---- the numbers
      const d = await p.evaluate(() => { const res = { bad: [], mins: {}, seeds: 0 }, B = m => { if (res.bad.length < 8) res.bad.push(m); };
        // read a clock back from its picture: the red line is the long hand, the thick dark line the short hand
        const read = svg => { const div = document.createElement('div'); div.innerHTML = svg; const L = [...div.querySelectorAll('line')], red = L.find(l => l.getAttribute('stroke') === '#c0392b'), sh = L.find(l => l.getAttribute('stroke-width') === '6');
          const ang = l => { const a = Math.atan2(+l.getAttribute('x2') - 60, -(+l.getAttribute('y2') - 60)) * 180 / Math.PI; return (a + 360) % 360; };
          const m = Math.round(ang(red) / 6) % 60, hA = ang(sh), hh = Math.floor((hA - m / 2 + 0.5 + 360) % 360 / 30); return { h: hh || 12, m, gap: Math.abs(ang(red) - m * 6), hOff: (hA - hh * 30 + 360) % 360 }; };
        const keep = C().seed, real = hxTog; let O = null; hxTog = o => { O = o; };      /* [132] the example is help after a miss: read it without opening it */
        for (let s = 1; s <= 20000; s++) { res.seeds++; const g = cCoug(s), st = cCougSteps(s);
          if (st.length !== 4 || st[0].kind !== 'info' || st[3].kind !== 'time' || st[3].help !== 'coug3') { B(`seed ${s}: four steps expected, the third clock fourth, with its help`); continue; }
          C().seed = s; HX().ex.cclock = { k: 0, h: {} }; HXEX.cclock(() => {}); const q = O.steps.map(x => [x.say, x.ask, x.show, x.got].concat(x.help || []).filter(Boolean).join(' ')).concat(O.end).join(' ');
          const t = g[2], m = t[1]; res.mins[m] = (res.mins[m] || 0) + 1;
          if (m < 1 || m > 59 || m % 5 === 0) B(`seed ${s}: the third clock is ${t}`);
          [1, 2, 3].forEach(i => { const a = st[i].ans[0], r = read(st[i].art); if (r.h !== a[0] || r.m !== a[1] || r.gap > 0.5) B(`seed ${s}, step ${i + 1}: the picture reads ${r.h}:${r.m}, the answer is ${a}`); });
          const ex = cCougEx(s, t), rx = read(O.pic(3, {})); if (rx.h !== ex[0] || rx.m !== ex[1]) B(`seed ${s}: the example picture reads ${rx.h}:${rx.m}, not ${ex}`);
          if (ex[0] === t[0] || ex[0] === t[0] % 12 + 1 || Math.floor(ex[1] / 5) === Math.floor(m / 5) || ex[1] % 5 === 0 || ex[1] < 6 || ex[1] > 54) B(`seed ${s}: the example ${ex} is too close to the child's ${t}`);
          const E = ex[1], N = Math.floor(E / 5), mm = String(E).padStart(2, '0'), H1 = ex[0] === 12 ? 1 : ex[0] + 1, NN = n => n % 12 || 12;
          const want = [`The long hand is past the ${NN(N)}, before the ${NN(N + 1)}.`, `at the ${NN(N)} it is ${N * 5} minutes.`, `The long hand is ${E - N * 5} little mark${E - N * 5 > 1 ? 's' : ''} past the ${NN(N)}.`, `The short hand is past the ${ex[0]}, not yet at the ${H1}.`, `${ex[0]}:${mm}.`];
          if (O.steps[1].ans !== E || O.steps[2].ans[0] !== ex[0] || O.steps[2].ans[1] !== E) B(`seed ${s}: the example's answers are not ${ex}`);
          want.forEach(x => { if (q.indexOf(x) < 0) B(`seed ${s}: the example should say "${x}": ${q}`); });
          if (new RegExp(`\\b${t[0]}:${String(m).padStart(2, '0')}\\b`).test(q)) B(`seed ${s}: the example gives away the child's clock`);
          const hm = st[3].hintAt(t[0], (m + 1) % 60), hh = st[3].hintAt(t[0] % 12 + 1, m), F = Math.floor(m / 5);
          if (new RegExp(`\\b${m}\\b`).test(hm) || (F && hm.indexOf(`past the ${F}, before the ${F === 11 ? 12 : F + 1}. The ${F} is ${F * 5} minutes: count ${F * 5}, then on by ones`) < 0) || (!F && !/just past the 12/.test(hm))) B(`seed ${s}: the minute hint is wrong: ${hm}`);
          if (/\d/.test(hh) || !/number it has passed/.test(hh)) B(`seed ${s}: the hour hint: ${hh}`); }
        const all = Array.from({ length: 59 }, (_, i) => i + 1).filter(x => x % 5); if (all.some(x => !res.mins[x])) B('not every minute turns up: ' + all.filter(x => !res.mins[x]));
        hxTog = real; C().seed = keep; HX().ex = {}; res.lo = Math.min(...all.map(x => res.mins[x])); res.hi = Math.max(...all.map(x => res.mins[x])); return res; });
      d.bad.forEach(x => bad.push('numbers: ' + x)); if (d.hi > d.lo * 1.5) bad.push(`numbers: some minutes come far more often than others (${d.lo} to ${d.hi})`);
      console.log(`numbers: ${d.seeds.toLocaleString()} cadets; each clock read back from its picture; 48 minutes, each ${d.lo} to ${d.hi} times; ${d.bad.length} wrong`);
    }
    // ---- play, as a child
    await p.evaluate(s => { skipIntro(); goChronosia(); C().seed = s; C().seen = new Array(CW * CH).fill('1').join(''); save(); }, seed); await p.waitForTimeout(500);
    const T = await p.evaluate(() => cCoug(C().seed)), ex = await p.evaluate(() => cCougEx(C().seed, cCoug(C().seed)[2])), cur = () => p.evaluate(() => widget && widget.kind === 'cq' ? widget.i : -1);
    const enter = async (hh, mm) => { await p.fill('#ah', String(hh)); await p.fill('#am', String(mm)); await p.tap('#try'); await p.waitForTimeout(120); };
    await p.evaluate(() => cqStart('cougar')); await p.waitForTimeout(200);
    await p.tap('#try'); await p.waitForTimeout(100); await enter(T[0][0], T[0][1]); await enter(T[1][0], T[1][1]);
    ok(await cur() === 3, 'v132: after two windings, the third clock comes first (no example before it)'); expect(await p.locator('#toy').innerText(), /This time the long hand stopped between two numbers/, 'the third clock\'s question');
    ok(!/This clock says|Each little mark is 1 minute/.test(await p.locator('#toy').innerText()) && await p.evaluate(() => $('hxshow') && $('hxshow').textContent === 'Show me' && $('hxshow').classList.contains('quiet')), 'v132: a quiet "Show me", and no example on the desk');
    const sz = await p.evaluate(() => $('stageview').querySelector('svg').getBoundingClientRect().width); ok(sz >= (name === 'ipad' ? 500 : 280), `the clock is big enough to count the marks (${Math.round(sz)} px)`);
    await enter(T[2][0], (T[2][1] + 2) % 60); const F = Math.floor(T[2][1] / 5);
    expect(await p.locator('#msg').innerText(), F ? new RegExp(`^Not yet\\. The long hand is past the ${F},`) : /^Not yet\. The long hand is just past the 12/, 'a wrong minute: the minute hint'); ok(await cur() === 3, 'a wrong answer does not move on'); await shot('2_wrong_minute');
    await enter(T[2][0], (T[2][1] + 3) % 60); ok(await p.evaluate(() => $('hxshow').textContent === 'Do one together' && !!document.querySelector('#toy .hxoffer')), 'v132: a second miss: "Do one together", with the offer line');
    await p.tap('#hxshow'); await p.waitForTimeout(200); ok(await p.evaluate(() => HXNOW && HXNOW.key === 'cclock' && HXNOW.who === 'i'), 'the example opens, done together: I do first');
    expect(await p.locator('#toy').innerText(), new RegExp(`The long hand is past the ${Math.floor(ex[1] / 5) % 12 || 12}`), 'the example\'s words: its own clock, not the child\'s');
    ok(await p.locator('#stageview svg').count() === 1 && await p.locator('#toy svg').count() === 0, 'the example clock is in the picture, not on the desk'); await shot('1_example');
    await p.tap('#hxnext'); await p.waitForTimeout(150); await p.fill('#hxn', String(ex[1])); await p.tap('#hxok'); await p.waitForTimeout(150);
    await p.fill('#hxa', String(ex[0])); await p.fill('#hxb', String(ex[1])); await p.tap('#hxok'); await p.waitForTimeout(150); ok(await p.evaluate(() => HXNOW && HXNOW.who === 'end'), 'we do, then you do: the example is done');
    await p.tap('#hxgo'); await p.waitForTimeout(200); ok(await cur() === 3 && await p.evaluate(() => $('hxshow') && $('hxshow').textContent === 'Show me'), 'then back to the child\'s own clock, at the same place');
    await enter(T[2][0] % 12 + 1, T[2][1]); expect(await p.locator('#msg').innerText(), /^Not yet\. The short hand is between two numbers\. The hour is the number it has passed/, 'a wrong hour: the hour hint');
    await p.tap('#leave'); await p.waitForTimeout(120); ok(await p.evaluate(() => !widget && C().prog.cougar === 3), 'leaving keeps the place');
    await p.reload(); await p.waitForTimeout(600); await p.evaluate(() => { skipIntro(); }); await p.waitForTimeout(200);
    const again = await p.evaluate(() => { cqStart('cougar'); return { i: widget.i, ans: widget.steps[widget.i].ans[0] }; }); ok(again.i === 3 && again.ans[0] === T[2][0] && again.ans[1] === T[2][1], 'closed and opened: the same third clock, at the same place');
    await enter(T[2][0], String(T[2][1]).padStart(2, '0')); ok(await p.evaluate(() => !!C().done.cougar), 'the right time winds the cougar');
    expect(await p.evaluate(() => JSON.stringify(S.log[S.log.length - 1])), /Read a clock to 5 minutes, and to the minute.*1 to fix|Read a clock to 5 minutes, and to the minute.*to fix/, 'the teacher\'s log names the skill and the slips');
    await ctx.close();
  }
  await b.close(); if (errs.length) bad.push('page errors: ' + errs.join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Clocks to the minute: every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

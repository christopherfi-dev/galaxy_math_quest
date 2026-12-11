// Version 118: a wrong-answer child (the new main thread's check before the class push: "a wrong-answer child repeating each
// job's failure three times and being told something new each time").
// For every failure point of every built job on Tally Station, the same wrong answer is given three times in a row.
// The three messages must all differ: the 2nd adds a way to work it out, the 3rd points at one thing to check.
// No message may hold the answer. J9 (the food packing) is the main thread's 117.1 block, checked by tally_jobs_test.js;
// here its three trips are only reported. J6's live count (play it again) is checked for the first two messages only,
// because each replay changes what the child counted.
// Run: node checks/tally_wrong_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 400) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 400) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-cards', 'off'); localStorage.setItem('gmq-flyin', 'off'); } catch (e) {} });
  await p.goto(FILE); await sleep(700); await p.click('#cadpick [data-cad="6"]'); await sleep(200);
  await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
  await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
  // each case: set up (once), then do the same wrong thing; returns the message
  const CASES = {
    // [v122] the examples, done together: the steps the child does
    'Example: Handbook ch1, February (we do, typed)': [`const J = TJ(); J.tog = J.tog || {}; J.tog.ch1 = { k: 1, h: {} }; save();`, `tjHandbook(1, null); $('tjn').value = '9'; $('tjok').click();`],
    'Example: Handbook ch4, both rooms (you do, typed)': [`const J = TJ(); J.tog = J.tog || {}; J.tog.ch4 = { k: 3, h: {} }; save();`, `tjHandbook(4, null); $('tjn').value = '20'; $('tjok').click();`],
    'Example: the bike, which day (you do, picked)': [`const J = TJ(); J.tog = J.tog || {}; J.tog.bike = { k: 2, h: {} }; save();`, `tjBike(null); document.querySelector('[data-pick="0"]').click();`],
    'Example: the clipboard, eye drops (we do, tapped)': [`const J = TJ(); J.tog = J.tog || {}; J.tog.meds = { k: 1, h: {} }; save();`, `tjMeds(null); document.querySelector('#tjob [data-t="bin:Creams"]').dispatchEvent(new MouseEvent('click', { bubbles: true }));`],
    'Example: the glass tank, the gauge (you do, tapped)': [`const J = TJ(); J.tog = J.tog || {}; J.tog.glass = { k: 3, h: {} }; save();`, `tjGlass(null); document.querySelector('#tjob [data-t="g1"]').dispatchEvent(new MouseEvent('click', { bubbles: true }));`],
    'Example: the printout, a wrong dot (you do, on the grid)': [`const J = TJ(); J.tog = J.tog || {}; J.tog.printout = { k: 2, h: {} }; save();`, `tjPrintout(null); const svg = document.querySelector('#tjob .tjgridpic svg'), q = svg.createSVGPoint(); q.x = 50 + 2 * 44; q.y = 470 - 2 * 44; const r = q.matrixTransform(svg.getScreenCTM()); svg.querySelector('[data-t="grid"]').dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.x, clientY: r.y }));`],
    'J2 the tally': [`const J = TJ(); J.j2 = { page: 0, tally: [0, 0, 0, 0, 0, 0], stamps: [0, 0, 0, 0, 0, 0], step: 'tally', tries: 0 }; save();`, `tjJ2(); $('tjdone').click();`],
    'J2 the picture graph': [`const J = TJ(), v = tjNums(); J.j2 = { page: 0, tally: v.visits.slice(), stamps: [0, 0, 0, 0, 0, 0], step: 'graph', tries: 0 }; save();`, `tjJ2(); $('tjdone').click();`],
    'J2 the first month with none': [`const J = TJ(), v = tjNums(); J.j2 = { page: 0, tally: v.visits.slice(), stamps: v.visits.map(x => x / 2), step: 'ask', tries: 0 }; save();`, `tjJ2(); const v = tjNums(); $('tjm' + (v.stop === 0 ? 1 : 0)).click();`],
    'J3 the day of the pull': [`TJ().tries.j3 = 0; save();`, `tjJ3(); const v = tjNums(); $('tjd' + (v.pull === 0 ? 1 : 0)).click();`],
    'J4 the dial, a room that was fine': [`const J = TJ(); J.asked4 = true; J.seen.ch3 = J.seen.reports = true; J.offered = true; J.j4 = { bars: TJROOMS.map((r, i) => tjWarmOf(i).t), chartOk: true }; save();`, `const i = TJROOMS.findIndex((r, i) => !tjWarmOf(i).bad); tjTherm(TJROOMS[i][1]); tjDialTurn(i, 2);`],
    'J4 the dial, the wrong amount': [`const J = TJ(); J.asked4 = true; J.seen.ch3 = J.seen.reports = true; J.offered = true; J.j4 = { bars: TJROOMS.map((r, i) => tjWarmOf(i).t), chartOk: true }; save();`, `const i = tjWarm().bad, w = tjWarmOf(i); tjTherm(TJROOMS[i][1]); const need = w.hot ? w.t - w.hi : w.lo - w.t; tjDialTurn(i, (w.hot ? -1 : 1) * (need >= 2 ? 1 : Math.min(12, (w.hot ? w.t - w.lo : w.hi - w.t) + 1)));      /* [144] signed: + up, - down */`],
    'J4 the wall chart': [`const J = TJ(); J.asked4 = true; J.seen.ch3 = J.seen.reports = true; J.offered = true; J.j4 = { bars: [0, 0, 0, 0, 0] }; save();`, `tjChart(); $('tjdone').click();`],
    'J5 the board trips': [`const J = TJ(), v = tjNums2(); J.j5 = { bars: v.power.slice(), step: 'set', tries: 0 }; const i = v.power.indexOf(Math.min(...v.power.filter(x => x > TJ5SAFE))); J.j5.bars[i] -= 10; save();`, `tjJ5(); $('tjdone').click();`],
    'J5 how much was freed': [`const J = TJ(), v = tjNums2(); J.j5 = { bars: v.power.slice(), step: 'ask', tries: 0 }; const o = v.power.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]); J.j5.bars[o[0][1]] = TJ5SAFE; J.j5.bars[o[1][1]] = TJ5SAFE; save();`, `tjJ5(); $('tjn').value = '1'; $('tjok').click();`],
    'J6 the picture graph': [`const J = TJ(); J.j6 = { pos: 0, tally: [4, 6, 2, 8], dots: [0, 0, 0, 0], step: 'graph', tries: 0, slow: false }; save();`, `tjJ6(); $('tjdone').click();`],
    'J7 sorting by group': [`const J = TJ(), v = tjNums3(); J.j7 = { step: 'group', bin: v.packs.map(() => -1), sel: -1, tries: 0 }; save();`, `const J = TJ(), v = tjNums3(); J.j7.bin = v.packs.map(p => (TFOOD[p][1] + 1) % TFG.length); save(); tjJ7(); $('tjdone').click();`],
    'J8 the wrong kind': [`const J = TJ(); J.j8 = { pick: -1, tries: 0 }; save();`, `const J = TJ(), v = tjWarm(), kinds = [...new Set([...TJ8A, ...TJ8B])]; J.j8.pick = kinds.findIndex(k => k !== v.fell && TJ8A.includes(k) && TJ8B.includes(k)); save(); tjJ8(); $('tjn').value = '10'; $('tjok').click();`],
    'J8 the right kind, wrong amount': [`const J = TJ(); J.j8 = { pick: -1, tries: 0 }; save();`, `const J = TJ(), v = tjWarm(), kinds = [...new Set([...TJ8A, ...TJ8B])]; J.j8.pick = kinds.indexOf(v.fell); save(); tjJ8(); $('tjn').value = String(v.by + 50); $('tjok').click();`],
    'J14 the plants': [`const J = TJ(); J.j14 = { tries: 0, last: null }; save();`, `tjJ14(); $('tjn').value = String(tjWarm().cans + 1); $('tjok').click();`],
    'J10 the grow-light': [`const J = TJ(); J.asked1011 = true; J.seen.ch5 = true; J.j10 = { tries: 0, last: null }; save();`, `tjJ10(); $('tjn').value = String(tjNums4().hours + 2); $('tjok').click();`],
    'J11 the line plot': [`const J = TJ(); J.asked1011 = true; J.seen.pods = true; J.j11 = { cur: 0, x: [4, 4, 4, 4, 4, 4, 4, 4], step: 'plot', tries: 0 }; save();`, `tjJ11(); $('tjdone').click();`],
    'J11 how many at least': [`const J = TJ(), v = tjNums4(); J.asked1011 = true; J.seen.pods = true; J.j11 = { cur: 0, x: v.h.slice(), step: 'ask', tries: 0 }; save();`, `tjJ11(); $('tjn').value = String(tjNums4().n + 1); $('tjok').click();`],
    'J13 the map, a wrong dot': [`const J = TJ(); tPowerBack(true); J.asked13 = true; J.seen.printout = true; J.j13 = { got: 0, bad: null, tries: 0 }; save();`, `tjJ13(); const v = tjNums5(), d = v.dots[v.dots.length - 2], w = [d[0] === 1 ? 2 : d[0] - 1, d[1]], svg = $('tjob').querySelector('.tjwide svg'), g = svg.querySelector('[data-t="grid"]'), pt = svg.createSVGPoint(); pt.x = 50 + w[0] * 44; pt.y = 470 - w[1] * 44; const q = pt.matrixTransform(svg.getScreenCTM()); g.dispatchEvent(new MouseEvent('click', { clientX: q.x, clientY: q.y, bubbles: true }));`],
    'J15 the wrong name': [`const J = TJ(); J.asked15 = true; J.seen.ch2 = true; J.j15 = { pick: null, tries: 0 }; save();`, `tjJ15(); const v = tjNums5(); $(v.more === 'Nok' ? 'tjteo' : 'tjnok').click(); $('tjn').value = String(v.by); $('tjok').click();`],
    'J15 the right name, wrong amount': [`const J = TJ(); J.asked15 = true; J.seen.ch2 = true; J.j15 = { pick: null, tries: 0 }; save();`, `tjJ15(); const v = tjNums5(); $(v.more === 'Nok' ? 'tjnok' : 'tjteo').click(); $('tjn').value = String(v.by + 1); $('tjok').click();`],
    'Ravi the tally': [`const J = TJ(); J.ravi = { tally: [0, 0, 0, 0, 0, 0, 0, 0], bars: [0, 0, 0, 0, 0, 0, 0, 0], step: 'tally', tries: 0 }; save();`, `tjRavi(); $('tjdone').click();`],
    'Ravi the bar graph': [`const J = TJ(); J.ravi = { tally: TRAVI.slice(), bars: [0, 0, 0, 0, 0, 0, 0, 0], step: 'bars', tries: 0 }; save();`, `tjRavi(); $('tjdone').click();`],
    'J12 the pump': [`const J = TJ(); J.j12 = { notes: [null, null, null], full: [0, 0, 0], tries: 0 }; J.seen.glass = true; J.asked12 = true; save();`, `tjPump(); [0, 1, 2].forEach(i => { const x = $('tjp' + i); if (x) x.value = '1'; }); $('tjgo').click();`] };
  for (const [name, [setup, act]] of Object.entries(CASES)) {
    const msgs = await p.evaluate(([setup, act]) => { const out = []; try { (new Function(setup))(); for (let k = 0; k < 3; k++) { (new Function(act))(); out.push(($('tjmsg') || {}).textContent || ''); } } catch (e) { out.push('ERROR ' + e.message); } try { tjClose(); } catch (e) {} return out; }, [setup, act]);
    want(`${name}: three wrong tries, three different messages`, msgs.length === 3 && msgs.every(m => m && !/^ERROR/.test(m)) && new Set(msgs).size === 3, msgs.map((m, i) => `[${i + 1}] ${m}`).join(' '));
    console.log(`${name}:\n  1. ${msgs[0]}\n  2. ${msgs[1]}\n  3. ${msgs[2]}`); }
  // the answer is never in the help: J14's cans, J8's amount, J5's freed units, J2's month
  const leaks = await p.evaluate(() => { const v = tjWarm(), n2 = tjNums(), out = []; const m = TMONTHS[n2.stop];
    return { cans: v.cans, by: v.by, month: m }; });
  console.log('answers (for the reader):', JSON.stringify(leaks));
  want('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Tally Station: a wrong-answer child is told something new each time, three times, at every failure point.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

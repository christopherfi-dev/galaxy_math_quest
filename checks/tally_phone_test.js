// Version 133: Tally Station on a phone (the two faults known after 128).
//   1. The number pad never hides what the child needs. On every Tally screen with a number box, at iPad sideways (1180x745), iPad upright
//      (820x1180) and a phone (390x844, touch), the box is tapped and the pad opens; no button, no number box and no question of the task
//      may lie under it. On a phone the pad is a strip along the bottom, and the page moves up above it.
//   2. J3's two charts (and the bike chart, the example done together for J3) have labels of at least 12 px at all three sizes.
//      On a phone they stand one above the other, each the full width, and the picture scrolls down.
//   Also: dragging the strip on a phone makes it the small floating pad, where the child puts it (number_pad_test.js checks the drag itself).
// Run: node checks/tally_phone_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path'); const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILE = 'file://' + (process.env.GMQ_FILE || path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html')), OUT = process.argv[2], bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const SCREENS = [
  ['J4 thermometer', `const J = TJ(); J.asked4 = true; J.diag = 1; TS().room = 'control'; tjTherm('control')`],
  ['J5 how much freed', `const J = TJ(), v = tjNums2(); J.j5 = { bars: v.power.slice(), step: 'ask', tries: 0 }; const o = v.power.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]); J.j5.bars[o[0][1]] = TJ5SAFE; J.j5.bars[o[1][1]] = TJ5SAFE; tjJ5()`],
  ['J8 by how much', `const J = TJ(), v = tjWarm(), kinds = [...new Set([...TJ8A, ...TJ8B])]; J.j8 = { pick: kinds.indexOf(v.fell), tries: 0 }; tjJ8()`],
  ['J10 grow-light', `const J = TJ(); J.asked1011 = true; J.j10 = { tries: 0, last: null }; tjJ10()`],
  ['J11 how many', `const J = TJ(), v = tjNums4(); J.asked1011 = true; J.j11 = { cur: 0, x: v.h.slice(), step: 'ask', tries: 0 }; tjJ11()`],
  ['J12 gauges', `const J = TJ(); J.asked12 = true; J.j12 = { notes: [null, null, null], full: [0, 0, 0], tries: 0 }; TS().room = 'hangar'; tjGauges()`],
  ['J12 pump', `const J = TJ(); J.asked12 = true; J.j12 = { notes: [null, null, null], full: [0, 0, 0], tries: 0 }; TS().room = 'fuel'; tjPump()`],
  ['J14 plants', `TJ().j14 = { tries: 0, last: null }; tjJ14()`],
  ['J15 scoreboard', `const J = TJ(); J.asked15 = true; J.j15 = { pick: null, tries: 0 }; tjJ15(); const v = tjNums5(); $(v.more === 'Nok' ? 'tjnok' : 'tjteo').click()`],
  ['Example ch1 (we do)', `const J = TJ(); J.tog = J.tog || {}; J.tog.ch1 = { k: 1, h: {} }; tjHandbook(1, null)`],
  ['Example ch4 (you do)', `const J = TJ(); J.tog = J.tog || {}; J.tog.ch4 = { k: 3, h: {} }; tjHandbook(4, null)`],
  ['Example bike (we do)', `const J = TJ(); J.tog = J.tog || {}; J.tog.bike = { k: 1, h: {} }; tjBike(null)`],
  ['Example batt (we do)', `const J = TJ(); J.tog = J.tog || {}; J.tog.batt = { k: 1, h: {} }; tjBatteries(null)`],
  ['Handbook check ch1', `tjCheck(1, null)`],
  ['Handbook check ch5', `tjCheck(5, null)`] ];
(async () => { const b = await chromium.launch();
  for (const [nm, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: nm === 'phone' }), p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-cards', 'off'); localStorage.setItem('gmq-flyin', 'off'); localStorage.removeItem('gmq-pad-pos'); } catch (e) {} });
    await p.goto(FILE); await sleep(700); await p.click('#cadpick [data-cad="6"]'); await sleep(200);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
    await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} tPowerBack(true); TS().chief = 'free'; save(); });
    for (const [label, open] of SCREENS) {
      await p.evaluate(open => { try { tjClose(); closeToy(); padHide(); } catch (e) {} window.scrollTo(0, 0); (new Function(open))(); }, open); await sleep(400);
      const boxes = await p.evaluate(() => [...document.querySelectorAll('#toy input')].filter(i => ['numeric', 'none'].indexOf(i.getAttribute('inputmode')) >= 0).map(i => i.id));
      want(`${nm}: ${label}: has a number box`, boxes.length > 0); if (!boxes.length) continue;
      for (const id of boxes) {
        await p.click('#' + id).catch(() => p.evaluate(id => $(id).focus(), id)); await sleep(350);
        const r = await p.evaluate(() => { const pad = $('pad'); if (!pad || pad.hidden) return { shown: false, hit: [] }; const P = pad.getBoundingClientRect(), hit = [], off = [];
          [...document.querySelectorAll('#toy button, #toy input, #toy .q, #tjmsg')].filter(e => e.offsetParent !== null).forEach(e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
            const ix = Math.min(r.right, P.right) - Math.max(r.left, P.left), iy = Math.min(r.bottom, P.bottom) - Math.max(r.top, P.top); if (ix > 2 && iy > 2) hit.push((e.id || e.className) + ' "' + (e.textContent || '').trim().slice(0, 16) + '"');
            if (e.tagName !== 'P' && (r.bottom > innerHeight + 1 || r.top < -1)) off.push(e.id || e.textContent.trim().slice(0, 16)); });
          return { shown: true, hit, off }; });
        want(`${nm}: ${label} (box ${id}): the pad opens`, r.shown);
        want(`${nm}: ${label} (box ${id}): nothing the child needs is under the pad`, !r.hit.length, r.hit.join(', '));
        want(`${nm}: ${label} (box ${id}): the task's buttons and boxes are on the screen`, !r.off.length, r.off.join(', '));
        if (OUT) await p.screenshot({ path: path.join(OUT, `phone133_${nm}_${label.replace(/\W+/g, '_')}_${id}.png`) }); } }
    for (const [label, open] of [['J3 the shuttle\'s log', `TS().room = 'hangar'; tjJ3()`], ['the bike chart (J3\'s example)', `delete (TJ().tog || {}).bike; tjBike(null)`]]) {
      await p.evaluate(open => { try { tjClose(); closeToy(); padHide(); } catch (e) {} window.scrollTo(0, 0); (new Function(open))(); }, open); await sleep(400);
      const r = await p.evaluate(() => { const L = $('tjob'); let min = 99, at = ''; const svgs = [...L.querySelectorAll('svg')].filter(s => s.getBoundingClientRect().width > 100);
        L.querySelectorAll('svg text').forEach(t => { if (!t.textContent.trim() || !t.getBoundingClientRect().height) return; const f = parseFloat(getComputedStyle(t).fontSize) * t.ownerSVGElement.getScreenCTM().a; if (f < min) { min = f; at = t.textContent.trim(); } });
        return { n: svgs.length, min: Math.round(min * 10) / 10, at, w: svgs.map(s => Math.round(s.getBoundingClientRect().width)) }; });
      want(`${nm}: ${label}: two charts, every label at least 12 px`, r.n === 2 && r.min >= 12, JSON.stringify(r)); }
    want(`${nm}: no page errors`, !errs.length, errs.slice(0, 3).join(' | ')); await ctx.close(); }
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'Tally Station at three sizes: the pad never hides what the child needs; J3\'s charts are readable on a phone.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0); })();

// Version 136: the words box's "more" cue (the main thread, 10 December: "A child must never miss the end of a line without a sign").
// At 1180x745, 820x1180 and a phone (390x844), in the KIS Station, on Tally Station and on Xylophora:
//   - a short line: no cue;
//   - a line taller than the box: the cue shows, inside the box, at its bottom edge, at least 44 px tall, readable (dark on amber), and over no button;
//   - each tap scrolls on; once the end of the line is in view, the cue goes; the whole line has then been in view;
//   - a finger's scroll to the end makes it go too; a new short line takes it away.
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/log_more_test.js [folder for pictures]
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), SHOTS = process.argv[2], bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 300) : '')); console.log('FAIL ' + l); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const LONG = 'Living Quarters, on Tally Station. You see: a thermometer on the wall, a light switch by the door, two bunks with grey blankets, a locker with a dented door, a small round window, a heater humming under the window, a pinboard of crew photos, and a mug left on the shelf. Exits: the corridor, east. ' + 'Beside the door hangs a notice about the night watch, the water ration and the next supply ship, with a list of names. '.repeat(4) + 'The end of this line is here.';
(async () => { const b = await chromium.launch(), errs = [];
  for (const [nm, W, H] of [['sideways', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) for (const [world, go] of [['station', ''], ['tally', 'S.storyTold = true; goStardust()'], ['xylo', 'goXylophora()']]) {
    const c = await b.newContext({ viewport: { width: W, height: H }, hasTouch: nm === 'phone' }), p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await sleep(600); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {}
    await p.evaluate(go => { skipIntro(); if (go) (new Function(go))(); }, go); await sleep(1500);
    const L = `${nm} ${world}`, st = () => p.evaluate(() => { const bt = $('logmore'), P = bt.parentNode, nw = $('log').querySelector('.new'), r = bt.getBoundingClientRect(), pr = P.getBoundingClientRect(), cs = getComputedStyle(bt);
      const over = [...document.querySelectorAll('button, [role=button], input')].filter(e => e !== bt && e.offsetParent && !bt.hidden).filter(e => { const q = e.getBoundingClientRect(); return q.width && q.height && q.left < r.right - 1 && q.right > r.left + 1 && q.top < r.bottom - 1 && q.bottom > r.top + 1; }).map(e => e.id || e.textContent.trim().slice(0, 20));
      return { shown: !bt.hidden, h: Math.round(r.height), inBox: r.top >= pr.top - 1 && r.bottom <= pr.bottom + 10 && r.left >= pr.left - 1 && r.right <= pr.right + 1, nearBottom: Math.abs(r.bottom - pr.bottom) < 14, over, bg: cs.backgroundColor, fg: cs.color,
        endIn: nw ? nw.getBoundingClientRect().bottom <= pr.bottom + 1 : null, top: P.scrollTop, boxH: P.clientHeight, lineH: nw ? nw.offsetHeight : 0 }; });
    await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} READ.on = false; try { closeToy(); } catch (e) {} say('A short line.'); }); await sleep(150);
    let r = await st(); want(`${L}: a short line: no cue`, !r.shown, r);
    await p.evaluate(t => say(t), LONG); await sleep(200); r = await st();
    want(`${L}: a line whose end is out of view (${r.lineH} px, the box ${r.boxH}): the cue shows`, r.endIn === false && r.shown, r);
    want(`${L}: the cue sits inside the box, at its bottom edge`, r.inBox && r.nearBottom, r);
    want(`${L}: the cue is a tap target of at least 44 px`, r.h >= 44, r.h);
    want(`${L}: the cue covers no button`, !r.over.length, r.over);
    want(`${L}: the cue is dark on amber (readable on the dark box)`, /255, 178, 62/.test(r.bg) && /11, 19, 34/.test(r.fg), [r.bg, r.fg]);
    if (SHOTS && world === 'station') await p.screenshot({ path: path.join(SHOTS, `logmore_${nm}.png`) });
    let n = 0; while (r.shown && n < 12) { await p.click('#logmore'); await sleep(550); r = await st(); n++; }
    want(`${L}: taps bring the end of the line into view, and the cue goes (${n} taps)`, !r.shown && r.endIn && n >= 1, r);
    if (SHOTS && world === 'station') await p.screenshot({ path: path.join(SHOTS, `logmore_${nm}_end.png`) });
    await p.evaluate(t => say(t), LONG); await sleep(200); await p.evaluate(() => { const P = $('logmore').parentNode; P.scrollTop = P.scrollHeight; }); await sleep(200); r = await st();
    want(`${L}: a finger's scroll to the end makes the cue go`, !r.shown && r.endIn, r);
    await p.evaluate(t => say(t), LONG); await sleep(150); await p.evaluate(() => say('Another short line.')); await sleep(150); r = await st();
    want(`${L}: a new short line takes the cue away`, !r.shown, r);
    await c.close(); }
  want('no page errors', !errs.length, errs.slice(0, 3));
  await b.close(); console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'The words box: a line taller than the box always shows "more", at three sizes, in three worlds.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

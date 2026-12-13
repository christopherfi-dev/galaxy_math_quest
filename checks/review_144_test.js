// Version 144: lines told in parts inside a painted world's puzzle. With the words box hidden (a phone, a puzzle open), every part shows at once in the
// puzzle's desk (no "Go on" that cannot be reached); with the box shown (both iPad sizes), "Go on" is in it. Tamber's bridge, lift and map frame.
// [148.1] the lift: since 135.7 its rule stays on the puzzle's desk at every size (no "Go on"); checked as that.
// [144.4] also: Tally never says the rooms piece's tester sentences ("Not in this test", "A placeholder").
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/review_144_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = []; let n = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms)), want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 300) : '')); } };
const TMLIFT_RULE = 'The crank turns only when the two sides weigh exactly the same. Tap a stone, then tap where it goes.';      /* the game's TMLIFTRULE */
const END = { tmLiftOpen: 'Tap a stone, then tap where it goes.', tmPanesOpen: 'top-left corner should go.', bridge: 'and then pull the lever.' };
(async () => { const b = await chromium.launch(), errs = [];
  for (const [nm, W, H] of [['phone', 390, 844], ['upright', 820, 1180], ['sideways', 1180, 745]]) {
    const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage(); p.on('pageerror', e => errs.push(nm + ': ' + e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(500); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1200 }); } catch (e) {}
    await p.evaluate(() => { skipIntro(); goTamber(); }); await sleep(1600);
    for (const f of Object.keys(END)) { await p.evaluate(f => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); try { tmJobClose(); } catch (e) {} if (f === 'bridge') { TM().w.done = true; tmBridgeOpen(); } else window[f](); }, f); await sleep(900);
      const r = await p.evaluate(() => { const g = $('saynext'), d = document.querySelector('#toy .tmjsay'), nt = document.querySelector('#toy .note'); return { goOn: !!(g && g.getClientRects().length), desk: d && d.getClientRects().length ? d.textContent : null, note: nt && nt.getClientRects().length ? nt.textContent : null }; });
      if (f === 'tmLiftOpen') { want(`${nm} ${f}: [135.7] the lift's rule stays on the desk in full, no "Go on" for it`, !r.goOn && r.note === TMLIFT_RULE, r); continue; }      /* [148.1] since 135.7 the rule is the desk's note (the story reviewer: it hid behind a half-hidden "Go on") */
      if (nm === 'phone') want(`${nm} ${f}: every part in the puzzle's desk, no hidden "Go on"`, !r.goOn && !!r.desk && r.desk.endsWith(END[f]), r);
      else { want(`${nm} ${f}: "Go on" in the words box`, r.goOn, r); await p.evaluate(() => $('saynext').click()); await sleep(200); want(`${nm} ${f}: the second part after "Go on"`, (await p.evaluate(() => (lines.slice(-1)[0] || {}).text || '')).endsWith(END[f])); } } }
  { const p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(); p.on('pageerror', e => errs.push('shield: ' + e.message)); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(500);
    let r = await p.evaluate(() => { skipIntro(); do { closeToy(); startBattle(); } while (widget.r === widget.c); const w = widget, out = {}; $('ans').value = String(w.c); $('try').click(); out.row = $('msg').textContent; $('ans').value = String(w.r); $('try').click(); out.rows = $('msg').textContent;
      closeToy(); startGrid(); const g = widget; $('ans').value = String(g.e); $('try').click(); out.grid = $('msg').textContent; return Object.assign(out, { c: w.c, r: w.r, g: g.g }); });
    await p.evaluate(() => { closeToy(); startBattle(); for (let k = 0; k < 2; k++) { $('ans').value = '1'; $('try').click(); } }); await sleep(300); r.offer = await p.evaluate(() => $('hxshow') && $('hxshow').textContent);
    want('[144.1] Asteroid Field: typing one row says so', new RegExp(`^${r.c} is one row\\. There are ${r.r} rows like it\\.$`).test(r.row), r);
    want('[144.1] Asteroid Field: typing the rows says so, and a second miss offers "Do one together"', new RegExp(`^${r.r} is how many rows there are`).test(r.rows) && r.offer === 'Do one together', r);
    want('[144.1] Energy Grid: typing one section says so', new RegExp(`is one section\\. There are ${r.g} sections like it\\.$`).test(r.grid), r); }
  for (const [W, H] of [[1180, 745], [820, 1180]]) { const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage(); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(500);
    const r = await p.evaluate(async () => { skipIntro(); try { while (READ.open) readOk(true); } catch (e) {} READ.on = false; closeToy(); sayParts(['The glassmaker says: "The glass is ready. But glass gives no light. The old stone is cracked. It needs a whole glow stone. Ours are only crumbs."', 'Then: the second part.']); await new Promise(r => setTimeout(r, 400)); logMore();
      const g = $('saynext'), P = $('log').parentNode, q = P.getBoundingClientRect(), gb = g && g.getBoundingClientRect(); return { go: !!g, inView: !!gb && gb.bottom <= q.bottom + 1 && gb.top >= q.top, cue: !$('logmore').hidden }; });
    want(`${W}x${H} [144.3] a two-line part: its "Go on" in full view, and no "more" cue over it`, r.go && r.inView && !r.cue, r); }
  { const p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(); p.on('pageerror', e => errs.push('tally: ' + e.message));      /* [144.4] the rooms piece keeps the test page's six tester sentences; Tally's tSay says the game's own */
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(500); try { await p.click('#cadpick [data-cad="6"]', { timeout: 3000 }); } catch (e) {}
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1500);
    const r = await p.evaluate(() => { const T = ['This way goes on. (Not in this test.)', 'Glowing arrows on the floor! They only show in the dark. They point at a wheel block. (A placeholder.)', 'A glowing handprint on the wall. Someone used glow paint. (A placeholder.)', 'A screen on a post. It shows the small ship\'s log. (Not in this test.)', 'Beep. The console says hello. (Launching is not in this test.)', 'The three gauges up close. Each needle shows how full its tank is. (The fuel job is not in this test.)'];
      return { said: T.map(t => { tSay(t); const l = lines[lines.length - 1]; return l.text || l; }) }; });
    want('[144.4] Tally: none of the six tester sentences reaches the child (the game says its own)', r.said.length === 6 && r.said.every(t => !/in this test|placeholder/i.test(t)) && r.said[0] === 'This doorway leads on into the station.', r); await p.context().close(); }
  await b.close(); want('no page errors', !errs.length, errs);
  console.log(bad.length ? `FAILED ${bad.length} of ${n}` : `RESULT: PASS (${n} checks)`); process.exit(bad.length ? 1 : 0); })();

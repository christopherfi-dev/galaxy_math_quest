// Version 129.4: the old climber (Chronosia's Backward Mountain). Marc's word of 10 December: "B".
// Her first words stay, with no finished example. A miss on her sheet says what the child's plan did. Her gran's candle and snail come after a miss, done together
// (the flow itself is in help_after_miss_planets_test.js). Here: her first words; the miss lines on 20,000 cadets (at most 10 words a sentence; never the trail's right
// minutes, height or years); the child's trail and numbers kept across the example and a reload, and cleared by the climb.
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/chronosia_climber_help_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); } catch (e) {} });
  await p.goto(FILE); await sleep(500); await p.evaluate(() => { skipIntro(); goChronosia(); }); await sleep(300);
  const story = await p.evaluate(() => FINDS.chrono.find(f => f.id === 'mountain').story);
  want('her first words stay: the mountain ages backward', /ages backward[\s\S]*younger[\s\S]*smaller mountain/.test(story), story);
  want('her first words hold no finished example (no candle, snail or number)', !/candle|snail|\d/.test(story), story);
  // the miss lines, on 20,000 cadets: every trail, every wrong number of minutes from 0 to 200, a wrong height, a wrong number of years
  const m = await p.evaluate(() => { const out = {}, add = k => out[k] = (out[k] || 0) + 1, words = t => t.split(/(?<=[.!?])\s+/).map(x => x.split(/\s+/).filter(Boolean).length);
    for (let i = 1; i <= 20000; i++) { const M = FPROB.climb(i); for (let t = 0; t < 3; t++) { const A = M.ans[t];
      for (let mi = 0; mi <= 200; mi += 5) { if (mi === A.min) continue; const L = fClimbMiss(M, t, [mi, A.top, A.yrs]);
        if (Math.max(...words(L)) > 10) add('a sentence over 10 words'); if (new RegExp(`\\b${A.top} m\\b`).test(L)) add('it shows the right height'); if (new RegExp(`\\b${A.min} minutes`).test(L)) add('it shows the right minutes');
        if (!new RegExp(`\\b${mi} minutes`).test(L)) add('it does not say the child\'s own minutes'); if (mi % 10 === 0 && mi > 0 && M.H - M.s * mi / 10 > 0 && !/You have not met yet\.$|You went past it\.$/.test(L)) add('it does not say where the child would be'); }
      const L2 = fClimbMiss(M, t, [A.min, A.top + 1, A.yrs]), L3 = fClimbMiss(M, t, [A.min, A.top, A.yrs + 3]);
      if (!/^Your minutes fit\./.test(L2) || new RegExp(`\\b${A.top} m\\b`).test(L2)) add('a wrong height: not said, or the right one shown');
      if (!/^Your minutes and height fit\./.test(L3) || new RegExp(`\\b${A.yrs} years`).test(L3)) add('wrong years: not said, or the right ones shown');
      [L2, L3].forEach(L => { if (Math.max(...words(L)) > 10) add('a sentence over 10 words'); }); } }
    return Object.entries(out).map(([k, v]) => k + ' ×' + v); });
  want('the miss lines on 20,000 cadets: short, the child\'s own numbers, never the right ones', !m.length, m.join(' | '));
  // the child's trail and numbers are kept: across the example, and across a reload; the climb clears them
  const open = () => p.evaluate(() => { try { closeToy(); } catch (e) {} fSt('chrono').fk.mountain_told = 1; fSheet('chrono', FINDS.chrono.find(f => f.id === 'mountain')); });
  await open(); await p.evaluate(() => { document.querySelector('#toy .wire[data-t="1"]').click(); for (const [id, v] of [['ans', '30'], ['ans2', '7'], ['ans3', '8']]) { $(id).value = v; $(id).dispatchEvent(new Event('input')); } }); await sleep(100);
  const read = () => p.evaluate(() => ({ t: widget.t, on: [...document.querySelectorAll('#toy .wire')].findIndex(x => x.classList.contains('on')), v: ['ans', 'ans2', 'ans3'].map(id => $(id).value).join() }));
  await p.evaluate(() => $('hxshow').click()); await sleep(200); want('"Show me" opens her gran\'s candle and snail', await p.evaluate(() => HXNOW && HXNOW.key) === 'candle');
  await p.evaluate(() => $('hxleave').click()); await sleep(200); let r = await read(); want('back from the example: the child\'s trail and numbers are kept', r.t === 1 && r.on === 1 && r.v === '30,7,8', JSON.stringify(r));
  await p.evaluate(() => save()); await p.reload(); await sleep(1200); await p.evaluate(() => { if (S.mode === 'intro') skipIntro(); try { while (READ.open) readOk(true); } catch (e) {} });
  await open(); r = await read(); want('after a reload: the child\'s trail and numbers are kept', r.t === 1 && r.on === 1 && r.v === '30,7,8', JSON.stringify(r));
  await p.evaluate(() => { const A = FPROB.climb(C().seed).ans[1]; [A.min, A.top, A.yrs].forEach((v, i) => { $(['ans', 'ans2', 'ans3'][i]).value = String(v); }); $('try').click(); }); await sleep(200);
  await open(); r = await read(); want('after the climb, the sheet starts clean', r.t === -1 && r.on === -1 && r.v === ',,', JSON.stringify(r));
  want('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'The old climber: her first words, no finished example; miss lines checked on 20,000 cadets; the plan kept across the example and a reload.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

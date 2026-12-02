// Version 124: anything can be given to Chief Nok (Marc, 2 December: "Nok should be able to take and respond to anything given... as long as
// they don't affect any quests"); the Sick Bay's pill bottles are empty vitamin bottles ("call them vitamins... kids take them. they do nothing").
// Checks, for every thing a child can carry (Tally Station's loose things, the small finds, the six painted things, the vitamins):
//   1. "give X to Nok", with Nok in the Observatory (before she is free) and in Food Storage (after): she answers, in her voice, never "isn't here";
//   2. no quest state changes: the jobs, what is found (except the thing itself), the cards, the gifts the story counts, the presents;
//   3. what she keeps leaves the Bag; what she hands back stays;
//   4. the vitamins: "Oh thanks! I just finished these." (Marc's line); "look in" the bottles says they are empty, and why astronauts take them;
//   5. a thing in the Bag, tapped, offers "Give it to Chief Nok" when she is here.
// Run: node checks/tally_give_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-cards', 'off'); localStorage.setItem('gmq-flyin', 'off'); } catch (e) {} });
  await p.goto(FILE); await sleep(700); await p.click('#cadpick [data-cad="6"]'); await sleep(200);
  await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
  await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} const o = window.say; window.__said = []; window.say = function (t) { window.__said.push(t); return o.apply(this, arguments); }; tPowerBack(true); save(); });
  const place = r => p.evaluate(r => { try { tjClose(); closeToy(); while (READ.open) readOk(true); } catch (e) {} TS().room = r; save(); TALLY.api.refresh(); tLight(); }, r);
  const type = c => p.evaluate(c => { window.__said = []; act(c); try { while (READ.open) readOk(true); } catch (e) {} return window.__said.slice(-1)[0] || ''; }, c);
  const THINGS = await p.evaluate(() => { const loose = ['cup', 'peas', 'diary', 'note', 'can', 'clipboard', 'suit'], finds = Object.keys(TVFINDS).map(r => TVFINDS[r].filter(f => f.k).map(f => f.k)).flat(), six = Object.values(TVCOVK);
    return [...new Set(loose.concat(finds, six, ['vitaminC']))]; });
  const quest = () => p.evaluate(() => { const t = TS(), J = TJ(); return JSON.stringify([J.done, t.gave, t.chief, t.power, (S.cards || []).length, t.found && t.found.height, J.asked14, J.asked9]); });
  for (const [where, setup] of [['observatory', 'TS().chief = "stuck"'], ['food', 'TS().chief = "free"; tLight();']]) {
    await p.evaluate(s => { (new Function(s))(); save(); }, setup); await place(where);
    for (const k of THINGS) {
      await p.evaluate(k => { const t = TS(); if (t.pocket.indexOf(k) < 0) t.pocket.push(k); save(); }, k);
      const before = await quest(), word = await p.evaluate(k => (TPSYN[k] || [k])[0], k);
      const line = await type(`give ${word} to nok`); const after = await quest();
      const kept = await p.evaluate(k => TS().pocket.indexOf(k) < 0, k);
      want(`[${where}] give ${k} to Nok: she answers`, /Chief Nok/.test(line) && !/isn't here/.test(line), line);
      want(`[${where}] give ${k} to Nok: she never says trail, quest, secret or birthday (the hunt is a surprise for her)`, !/\b(trail|quest|secret|birthday)\b/i.test(line), line);
      want(`[${where}] give ${k} to Nok: no quest state changes`, before === after, before + ' -> ' + after);
      want(`[${where}] give ${k}: what she keeps leaves the Bag, what she hands back stays`, kept === /keeps|tucks it out of sight/.test(line) || (!kept && !/keeps/.test(line)), `kept=${kept} ${line}`);
      console.log(`[${where}] ${k}: ${line.slice(0, 120)}`); } }
  // the quest things: she answers each in the story and hands it back
  await place('food'); for (const k of ['keycard', 'mapA', 'teo', 'seeds', 'battery', 'handbook']) { await p.evaluate(k => { if (TS().pocket.indexOf(k) < 0) TS().pocket.push(k); save(); }, k);
    const w = await p.evaluate(k => (TPSYN[k] || [k])[0], k), line = await type(`give ${w} to nok`), still = await p.evaluate(k => TS().pocket.indexOf(k) >= 0, k);
    want(`give ${k} (a quest thing): she answers in the story and hands it back`, /Chief Nok/.test(line) && still && !/\b(trail|quest|secret)\b/i.test(line), line); }
  // before she is free, nothing passes through the vent or the speaking pipe
  await p.evaluate(() => { TS().chief = 'stuck'; TS().pocket.push('duck'); save(); }); await place('greenhouse');
  const gv = await type('give duck to nok'); want('before she is free, from the Greenhouse: "The gap is too small"', /gap is too small/.test(gv), gv);
  await p.evaluate(() => { TS().chief = 'free'; save(); tLight(); });
  // the vitamins
  await place('food'); await p.evaluate(() => { TS().pocket.push('vitamins'); save(); });
  const vg = await type('give vitamins to nok'); want('the vitamins: Marc\'s line', /Oh thanks! I just finished these\./.test(vg), vg);
  await place('sickbay'); const vl = await type('look in the vitamin bottles'); want('"look in the vitamin bottles": empty, and why astronauts take vitamins', /empty/i.test(vl) && /extra nutrition/.test(vl) && /CALCIUM/.test(vl) && !/grown-up/.test(vl), vl);
  await p.evaluate(() => { TS().vitaminsTaken = false; TS().pocket = TS().pocket.filter(k => k !== 'vitamins'); save(); TALLY.api.applyLight(); });
  const vt = await type('take the vitamins'); want('"take the vitamins": into the Bag, and the picture loses them (the rooms thread\'s cut-out)', /go in your Bag/.test(vt) && await p.evaluate(() => TS().vitaminsTaken && TS().pocket.indexOf('vitamins') >= 0), vt);
  await p.evaluate(() => { TS().vitaminsTaken = false; save(); TALLY.api.applyLight(); });
  const vp = await type('look at the pills'); want('"pills" still finds the vitamin bottles', /bottles/.test(vp), vp);
  const vc = await type('look under the bedside table'); want('a third vitamin bottle under the bedside table', /VITAMIN C/.test(vc), vc);
  // the Bag's Give button
  await place('food'); await p.evaluate(() => { TS().pocket.push('duck'); save(); drawBag(); });
  const btn = await p.evaluate(() => { const e = document.querySelector('#bag [data-tp="duck"]'); if (!e) { const f = document.querySelector('#bag [data-fold]'); if (f) f.click(); } const e2 = document.querySelector('#bag [data-tp="duck"]'); if (e2) e2.click(); return [...document.querySelectorAll('#toy button')].map(b => b.textContent).join(' / '); });
  want('a thing in the Bag, tapped where Nok is, offers "Give it to Chief Nok"', /Give it to Chief Nok/.test(btn), btn);
  want('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'Chief Nok answers every thing she is given, and nothing given changes a quest.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

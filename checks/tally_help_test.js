// Version 128: help after a miss, on all 13 of Tally Station's examples (Marc, 8 December, choice A; 9 December: "A. And yes.").
// For each job (and each part of a job that has its own example):
//   1. the job opens first: no example in front of it; a quiet "Show me"; nothing on the screen is the example;
//   2. a first miss: the job's own line about the answer; still only "Show me";
//   3. a second miss: the job's line stays in view, and "Do one together" with the offer line;
//   4. "Do one together": the right example (a different quantity, smaller numbers), done together: I do, we do, you do;
//   5. its last button goes back to the same job, where the child left it; the offer is asked again only after two more misses.
// Then: "Show me" before any miss; an example left half-way and a reload: it opens where the child left it; the job's answer is
// never in the example ("we do" writes no answer: checked in tally_jobs_test.js).
// Run: node checks/tally_help_test.js
const { chromium } = require('playwright'); const path = require('path'); const { togPlay } = require('./tog_play');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
// [label, job, the example it offers, set up, open, a wrong answer (as a child taps it)]
const CASES = [
  ['J2 the tally', 'j2', 'ch1', `TJ().j2 = { page: 0, tally: [0, 0, 0, 0, 0, 0], stamps: [0, 0, 0, 0, 0, 0], step: 'tally', tries: 0 };`, `tjJ2Start()`, `$('tjdone').click()`],
  ['J2 the picture graph', 'j2', 'ch2', `const v = tjNums(); TJ().j2 = { page: 0, tally: v.visits.slice(), stamps: [0, 0, 0, 0, 0, 0], step: 'graph', tries: 0 };`, `tjJ2Start()`, `$('tjdone').click()`],
  ['J3 the day of the pull', 'j3', 'bike', `TJ().tries.j3 = 0;`, `tjJ3Start()`, `const v = tjNums(); $('tjd' + (v.pull === 0 ? 1 : 0)).click()`],
  ['J4 the wall chart', 'j4', 'ch3', `const J = TJ(); J.asked4 = true; J.diag = 1; J.offered = true; J.tries.j4 = 0; J.j4 = { bars: [0, 0, 0, 0, 0] };`, `TS().room = 'control'; tjChart()`, `$('tjdone').click()`],
  ['J4 the dial', 'j4', 'reports', `const J = TJ(); J.asked4 = true; J.diag = 1; J.offered = true; J.tries.j4 = 0; J.j4 = { bars: TJROOMS.map((r, i) => tjWarmOf(i).t), chartOk: true };`, `const i = TJROOMS.findIndex((r, i) => !tjWarmOf(i).bad); TS().room = TJROOMS[i][1]; tjTherm(TJROOMS[i][1])`, `for (let k = 0; k < 2; k++) $('tjdown').click(); $('tjset').click()`],
  ['J5 the board trips', 'j5', 'ch4', `const J = TJ(), v = tjNums2(); J.j5 = { bars: v.power.slice(), step: 'set', tries: 0 }; const i = v.power.indexOf(Math.min(...v.power.filter(x => x > TJ5SAFE))); J.j5.bars[i] -= 10;`, `tjJ5()`, `$('tjdone').click()`],
  ['J6 the picture graph', 'j6', 'ch2', `TJ().j6 = { pos: 0, tally: [4, 6, 2, 8], dots: [0, 0, 0, 0], step: 'graph', tries: 0, slow: false };`, `tjJ6()`, `$('tjdone').click()`],
  ['J7 sorting by group', 'j7', 'meds', `const v = tjNums3(); TJ().j7 = { step: 'group', bin: v.packs.map(p => (TFOOD[p][1] + 1) % TFG.length), sel: -1, tries: 0 };`, `tjJ7()`, `const v = tjNums3(); TJ().j7.bin = v.packs.map(p => (TFOOD[p][1] + 1) % TFG.length); save(); tjJ7(); $('tjdone').click()`],
  ['J8 the wrong kind', 'j8', 'drinks', `TJ().j8 = { pick: -1, tries: 0 };`, `tjJ8()`, `const J = TJ(), v = tjWarm(), kinds = [...new Set([...TJ8A, ...TJ8B])]; J.j8.pick = kinds.findIndex(k => k !== v.fell && TJ8A.includes(k) && TJ8B.includes(k)); save(); tjJ8(); $('tjn').value = '10'; $('tjok').click()`],
  ['J9 the packing', 'j9', 'batt', `TJ().j9 = null; TJ().asked9 = true; TJ().done.j7 = true;`, `tjJ9Start()`, null],
  ['J10 the grow-light', 'j10', 'ch5', `const J = TJ(); J.asked1011 = true; J.j10 = { tries: 0, last: null };`, `tjJ10()`, `$('tjn').value = String(tjNums4().hours + 2); $('tjok').click()`],
  ['J11 how many at least', 'j11', 'pods', `const J = TJ(), v = tjNums4(); J.asked1011 = true; J.j11 = { cur: 0, x: v.h.slice(), step: 'ask', tries: 0 };`, `tjJ11()`, `$('tjn').value = String(tjNums4().n + 1); $('tjok').click()`],
  ['J12 the pump', 'j12', 'glass', `const J = TJ(); J.j12 = { notes: [null, null, null], full: [0, 0, 0], tries: 0 }; J.asked12 = true; TS().room = 'fuel';`, `tjPump()`, `[0, 1, 2].forEach(i => { const x = $('tjp' + i); if (x) x.value = '1'; }); $('tjgo').click()`],
  ['J13 the map, a wrong dot', 'j13', 'printout', `const J = TJ(); tPowerBack(true); J.asked13 = true; J.j13 = { got: 0, bad: null, tries: 0 };`, `tjJ13()`, `const v = tjNums5(), d = v.dots[v.dots.length - 2], w = [d[0] === 1 ? 2 : d[0] - 1, d[1]], svg = $('tjob').querySelector('.tjwide svg'), g = svg.querySelector('[data-t="grid"]'), pt = svg.createSVGPoint(); pt.x = 50 + w[0] * 44; pt.y = 470 - w[1] * 44; const q = pt.matrixTransform(svg.getScreenCTM()); g.dispatchEvent(new MouseEvent('click', { clientX: q.x, clientY: q.y, bubbles: true }))`],
  ['J15 the wrong name', 'j15', 'ch2', `const J = TJ(); J.asked15 = true; J.j15 = { pick: null, tries: 0 };`, `tjJ15Start()`, `const v = tjNums5(); $(v.more === 'Nok' ? 'tjteo' : 'tjnok').click(); $('tjn').value = String(v.by); $('tjok').click()`] ];
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
  await p.goto(FILE); await sleep(700); await p.click('#cadpick [data-cad="6"]'); await sleep(200);
  await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
  await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} tPowerBack(true); TS().chief = 'free'; save(); });
  const st = () => p.evaluate(() => { const b = $('tjshowme'); return { job: widget && widget.kind === 'tjob' ? widget.job : null, tog: TJTOGNOW && TJTOGNOW.key, btn: b ? b.textContent : null, quiet: !!(b && b.classList.contains('quiet')), offer: !!document.querySelector('#toy .tjoffer'), msg: (($('tjmsg') || {}).textContent || '').trim(), ex: /an example, together/i.test($('toy').innerText) }; });
  const met = new Set();
  for (const [label, job, ex, setup, open, wrong] of CASES) {
    await p.evaluate(([setup, open]) => { try { tjClose(); closeToy(); } catch (e) {} const J = TJ(); J.exAt = {}; (new Function(setup))(); save(); (new Function(open))(); }, [setup, open]); await sleep(350);
    let r = await st();
    want(`${label}: the job opens first, with a quiet "Show me" and no example`, r.job === job && !r.tog && !r.ex && r.btn === 'Show me' && r.quiet, JSON.stringify(r));
    if (wrong) {
      await p.evaluate(w => (new Function(w))(), wrong); await sleep(300); r = await st();
      want(`${label}: a first miss: the job's own line; still only "Show me"`, r.job === job && r.btn === 'Show me' && !r.offer, JSON.stringify(r));
      await p.evaluate(w => (new Function(w))(), wrong); await sleep(300); r = await st();
      want(`${label}: a second miss: "Do one together", with the offer line, and the job's line still in view`, r.job === job && r.btn === 'Do one together' && !r.quiet && r.offer && (r.msg.length > 0 || job === 'j13' || job === 'j7'), JSON.stringify(r)); }
    const tries0 = await p.evaluate(j => tjMisses(j), job);
    await p.evaluate(() => $('tjshowme').click()); await sleep(250); r = await st();
    want(`${label}: the button opens the example "${ex}", done together`, r.tog === ex && r.ex, JSON.stringify(r));
    const pl = await togPlay(p); pl.forEach(x => met.add(x.key));
    want(`${label}: the example: I do, then we do, then you do`, pl.length === 1 && pl[0].steps[0] === 'i' && pl[0].steps.indexOf('we') > 0 && pl[0].steps[pl[0].steps.length - 1] === 'you', JSON.stringify(pl));
    await p.evaluate(() => $('tjgo').click()); await sleep(350); r = await st();
    want(`${label}: its last button goes back to the same job, where the child left it`, r.job === job && !r.tog && await p.evaluate(j => tjMisses(j), job) === tries0, JSON.stringify(r));
    want(`${label}: back in the job, the offer waits for two more misses`, r.btn === 'Show me' && !r.offer, JSON.stringify(r)); }
  // [v128.1, the main thread] J3 asks when something started pulling the shuttle: no wrong day's line may say "pull" (the slingshot day said "a planet's pull")
  { const L = await p.evaluate(() => { try { tjClose(); } catch (e) {} TJ().tries.j3 = 0; TJ().done.j3 = false; save(); tjJ3(); const v = tjNums(), out = []; v.kinds.forEach((k, i) => { if (i === v.pull) return; $('tjd' + i).click(); out.push([k, $('tjmsg').textContent]); }); tjClose(); return out; });
    want('J3: no wrong day\'s line says "pull" (on any day kind)', L.length >= 3 && L.every(([k, m]) => !/pull/i.test(m)), JSON.stringify(L));
    want('J3: the easy-flying day says nothing of a push, a pull or being caught', L.filter(([k]) => k === 'grav').every(([k, m]) => !/pull|push|caught/i.test(m)), JSON.stringify(L.filter(([k]) => k === 'grav'))); }
  want('all 13 examples are reached from their jobs', met.size === 13, [...met].join());
  // an example left half-way, then a reload: it opens where the child left it
  await p.evaluate(() => { try { tjClose(); } catch (e) {} const J = TJ(); delete J.tog.meds; J.j7 = null; J.done.j7 = false; J.askedC = true; TS().chief = 'free'; save(); tjJ7Start(); }); await sleep(250);
  await p.evaluate(() => $('tjshowme').click()); await sleep(200); await p.evaluate(() => $('tjnext').click()); await sleep(150);
  await p.evaluate(() => $('tjleave').click()); await p.reload(); await sleep(1600); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
  await p.evaluate(() => { tjJ7Start(); }); await sleep(250); let r = await st();
  want('after a reload, the job opens first again (not the example)', r.job === 'j7' && !r.tog, JSON.stringify(r));
  await p.evaluate(() => $('tjshowme').click()); await sleep(200);
  const back = await p.evaluate(() => TJTOGNOW);
  want('"Show me" again: the example opens where the child left it', back && back.key === 'meds' && back.k === 1 && back.who === 'we', JSON.stringify(back));
  want('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'Tally Station: every job opens first; help comes after a miss or on "Show me"; all 13 examples, done together, go back to their jobs.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

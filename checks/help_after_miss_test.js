// Version 131: help after a miss, on the KIS Station's seven tasks and the planet judging (Marc, 10 December: "Yes."; 8 December, choice A).
// The same checks as tally_help_test.js, for every job:
//   1. the job opens first: no example in front of it, no "finished example" text; a quiet "Show me";
//   2. a first miss: the job's own line about the answer; still only "Show me";
//   3. a second miss: the job's line stays in view, and under it the offer line and "Do one together";
//   4. "Do one together": the right example, done together: I do, then we do, then you do (a wrong answer in the together part gets help);
//   5. its last button goes back to the same job, where the child left it; the misses are kept; the offer waits for two more misses.
// Then: "Show me" before any miss; an example left half-way, the game closed and opened: it opens where the child left it;
// the misses kept across leaving and a reload; a job with no help seen (the right answer first time); nothing on the job screens says "finished example";
// the examples' answers are never the job's answers (fuel and blocks, on 5,000 cadets each).
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/help_after_miss_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
// [label, job, example, open, a wrong answer (as a child would give it)]
const CASES = [
  ['Fuel plan', 'fuel', 'hiker', `delete S.fuelP; startFuel()`, `document.querySelectorAll('#toy .fueldays input').forEach(a => { a.value = '1'; a.oninput(); }); $('try').click()`],
  ['Weapons coding', 'drones', 'oddlock', `delete S.wcode; startDrones()`, `const C = S.wcode; C.lit = [C.nums.findIndex(n => n % 2 === 0)]; save(); $('try').click()`],
  ['Power allocation', 'alloc', 'gems', `delete S.olBins; S.olGem = null; olStart('alloc')`, `S.olBins[0] = [1, 0, 0, 0]; $('try').click()`],
  ['Heat scan', 'species', 'farm', `delete S.spec; startSpecies()`, `widget.st.h.splice(0, 4, 1, 1, 1, 1); $('try').click()`],
  ['Coordinate plotting', 'hop', 'rover', `delete S.hopR; startHop()`, `const R = S.hopR; R.b = R.days.map(() => ['0', '0']); if (!widget.trail.length) widget.trail.push([0, 0]); $('try').click()`],
  ['Emergency power, reading', 'blocks', 'baker', `delete S.emp; startBlocks()`, `$('ans').value = '1'; $('try').click()`],
  ['Emergency power, sending', 'blocks', 'baker', `S.emp = empRound1(); S.emp.step = 'send'; save(); empShow()`, `const E = S.emp; E.bin = { h: 0, t: 0, o: 1 }; save(); $('try').click()`],
  ['Cargo load', 'cargo', 'bags', `delete S.cargoTry; startCargo()`, `widget.on = new Set([0, 1, 2, 3, 4, 5, 6]); $('ans').value = '1'; $('try').click()`],
  ['Asteroid Field [144.1]', 'battle', 'eggtray', `startBattle()`, `$('ans').value = '1'; $('try').click()`],
  ['Energy Grid [144.1]', 'grid', 'rolls', `startGrid()`, `$('ans').value = '1'; $('try').click()`],
  ['Judge a planet, the marks', 'judge', 'dorr', `S.judge = null; startJudge()`, `S.judge.marks = Array(9).fill(true); $('try').click()`],
  ['Judge a planet, the rounding', 'judge', 'dorr', `S.judge = null; startJudge(); const J = S.judge; J.step = 'round'; save(); startJudge()`, `$('ans').value = '99'; $('jsend').click()`] ];
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); } catch (e) {} });
  await p.goto(FILE); await sleep(500); await p.evaluate(() => skipIntro()); await sleep(200);
  const st = () => p.evaluate(() => { const b = $('hxshow'), t = $('toy'); return { job: widget && widget.hxJob || null, ex: HXNOW && HXNOW.key, who: HXNOW && HXNOW.who, btn: b ? b.textContent : null, quiet: !!(b && b.classList.contains('quiet')),
    offer: !!document.querySelector('#toy .hxoffer'), msg: (($('msg') || {}).textContent || '').trim(), text: t.hidden ? '' : t.innerText, under: !!(document.querySelector('#toy .hxoffer') && $('msg') && ($('msg').compareDocumentPosition(document.querySelector('#toy .hxoffer')) & 4)) }; });
  // play one example through: a wrong answer first in the "we do" step, then the right ones. Returns the order of turns.
  const play = async () => { const order = []; let wrongDone = false;
    for (let n = 0; n < 12; n++) { const h = await p.evaluate(() => HXNOW && { ...HXNOW }); if (!h || h.who === 'end') break; order.push(h.who);
      if (h.key === 'gems') { await p.waitForFunction(() => S.olGem && S.olGem.step >= 1, null, { timeout: 9000 }); order.push('we');
        await p.waitForFunction(() => !widget.gemWait, null, { timeout: 4000 }); for (let i = 0; i < 5; i++) await p.evaluate(() => widget.gemTap('t', 0));
        await p.waitForFunction(() => S.olGem.step === 2 && !widget.gemWait, null, { timeout: 5000 }); order.push('you'); for (let i = 0; i < 4; i++) await p.evaluate(() => widget.gemTap('t', 1));
        await p.evaluate(() => $('gemok').click()); await sleep(100); break; }
      if (h.who === 'i') { await p.evaluate(() => $('hxnext').click()); await sleep(80); continue; }
      const give = async v => p.evaluate(([v, kind]) => { if (kind === 'num') { $('hxn').value = String(v); $('hxok').click(); } else if (kind === 'pair') { $('hxa').value = String(v[0]); $('hxb').value = String(v[1]); $('hxok').click(); }
        else if (kind === 'pick') { [...document.querySelectorAll('#toy [data-hxpick]')].find(b => b.textContent === v).click(); } else { const t = document.querySelector(`#hxpic [data-hxt="${v}"]`); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); } }, [v, h.kind]);
      if (h.who === 'we' && !wrongDone) { wrongDone = true; const w = await p.evaluate(h => h.kind === 'num' ? h.ans + 1 : h.kind === 'pair' ? [h.ans[1], h.ans[0]] : h.kind === 'pick' ? [...document.querySelectorAll('#toy [data-hxpick]')].map(b => b.textContent).find(t => t !== h.ans) : h.ans === '1' ? '2' : h.key === 'rover' ? '3,3' : '1', h);
        await give(w); await sleep(80); const m = await p.evaluate(() => ($('hxmsg') || {}).textContent || ''); const h2 = await p.evaluate(() => ({ ...HXNOW }));
        want(`${h.key}: a wrong answer in "we do" stays on the step and gets help`, h2.k === h.k && m.length > 10, m); order.pop(); continue; }
      await give(h.ans); await sleep(80); }
    return order; };
  for (const [label, job, ex, open, wrong] of CASES) {
    await p.evaluate(open => { try { closeToy(); } catch (e) {} const H = HX(); H.miss = {}; H.at = {}; H.ex = {}; HXNOW = null; (new Function(open))(); }, open); await sleep(300);
    let r = await st();
    want(`${label}: the job opens first, with a quiet "Show me" and no example`, r.job === job && !r.ex && r.btn === 'Show me' && r.quiet && !r.offer && !/finished example|an example, together/i.test(r.text), JSON.stringify({ ...r, text: r.text.slice(0, 80) }));
    await p.evaluate(w => (new Function(w))(), wrong); await sleep(200); r = await st();
    want(`${label}: a first miss: the job's own line; still only "Show me"`, r.job === job && r.btn === 'Show me' && !r.offer && r.msg.length > 10, JSON.stringify({ ...r, text: '' }));
    await p.evaluate(w => (new Function(w))(), wrong); await sleep(200); r = await st();
    want(`${label}: a second miss: the job's line stays, and under it the offer line and "Do one together"`, r.job === job && r.btn === 'Do one together' && !r.quiet && r.offer && r.under && r.msg.length > 10, JSON.stringify({ ...r, text: '' }));
    const miss0 = await p.evaluate(j => hxMisses(j), job);
    await p.evaluate(() => $('hxshow').click()); await sleep(250); r = await st();
    want(`${label}: the button opens the example "${ex}"`, r.ex === ex && (ex === 'gems' || /an example, together/i.test(r.text)), JSON.stringify({ ex: r.ex, text: r.text.slice(0, 120) }));
    const pic = await p.evaluate(() => { const sv = $('stageview'); return !!(sv && !sv.hidden && sv.querySelector('svg, canvas')) || (typeof olPicOn === 'function' && olPicOn()); });
    want(`${label}: the example's picture fills the picture area`, pic);
    const order = await play();
    want(`${label}: the example: I do, then we do, then you do`, order[0] === 'i' && order.indexOf('we') > 0 && order[order.length - 1] === 'you', order.join());
    r = await st(); want(`${label}: the example ends with its way back`, ex === 'gems' ? !!(await p.evaluate(() => $('gemgo'))) : r.who === 'end', JSON.stringify({ who: r.who, text: r.text.slice(0, 100) }));
    await p.evaluate(() => ($('hxgo') || $('gemgo')).click()); await sleep(300); r = await st();
    want(`${label}: its last button goes back to the same job, with the misses kept`, r.job === job && !r.ex && await p.evaluate(j => hxMisses(j), job) === miss0, JSON.stringify({ ...r, text: r.text.slice(0, 80) }));
    want(`${label}: back in the job, the offer waits for two more misses`, r.btn === 'Show me' && !r.offer, JSON.stringify({ ...r, text: '' }));
    if (!/rounding|sending/.test(label)) { await p.evaluate(w => (new Function(w))(), wrong); await sleep(200); r = await st(); want(`${label}: one more miss: still "Show me"`, r.btn === 'Show me', r.btn);
      await p.evaluate(w => (new Function(w))(), wrong); await sleep(200); r = await st(); want(`${label}: two more misses: the offer again`, r.btn === 'Do one together' && r.offer, r.btn); } }
  // "Show me" before any miss, then half-way, the game closed and opened: the example opens where the child left it; the misses are kept
  // [147.0.1] the child walked from the dock to the cargo scale in the Navigation Bay, as a real child must (every task is in a bay). Since 142.5 a game with
  // no progress (no room but the dock, nothing done) is never stored, so without the walk this test's game was never saved and the reload found nothing.
  await p.evaluate(() => { try { closeToy(); } catch (e) {} S.room = 'nav'; S.seen = ['dock', 'shield', 'nav']; const H = HX(); H.miss = { cargo: 1 }; H.at = {}; H.ex = {}; save(); delete S.cargoTry; startCargo(); }); await sleep(250);
  let r = await st(); want('"Show me" before a second miss is there, and quiet', r.btn === 'Show me' && r.quiet, r.btn);
  await p.evaluate(() => $('hxshow').click()); await sleep(200); await p.evaluate(() => $('hxnext').click()); await sleep(150);
  r = await st(); want('the trader\'s example, on "we do"', r.ex === 'bags' && r.who === 'we', JSON.stringify({ ex: r.ex, who: r.who }));
  await p.evaluate(() => $('hxleave').click()); await sleep(200); r = await st(); want('"Back to the job" from half-way goes back to the cargo', r.job === 'cargo' && !r.ex, JSON.stringify({ job: r.job, ex: r.ex }));
  await sleep(500); await p.reload(); await sleep(1200); await p.evaluate(() => { if (S.mode === 'intro') skipIntro(); try { while (READ.open) readOk(true); } catch (e) {} });
  await p.evaluate(() => startCargo()); await sleep(250); r = await st();
  want('after a reload, the job opens first again (not the example)', r.job === 'cargo' && !r.ex, JSON.stringify({ job: r.job, ex: r.ex }));
  want('after a reload, the misses are kept', await p.evaluate(() => hxMisses('cargo')) === 1);
  await p.evaluate(() => $('hxshow').click()); await sleep(200); r = await st();
  want('"Show me" again: the example opens where the child left it', r.ex === 'bags' && r.who === 'we', JSON.stringify({ ex: r.ex, who: r.who }));
  // the species task keeps its hot spots: leave half-way and come back
  await p.evaluate(() => { try { closeToy(); } catch (e) {} delete S.spec; startSpecies(); widget.st.h.splice(0, 4, ...S.spec.cnt); save(); $('try').click(); }); await sleep(200);
  const sp = await p.evaluate(() => { const c = S.spec.cnt.join(); $('leave').click(); startSpecies(); return { same: S.spec.cnt.join() === c, phase: S.spec.phase, asked: /most hot spots/.test($('toy').innerText) }; });
  want('species: leaving after the graph keeps the hot spots and the questions', sp.same && sp.phase === 2 && sp.asked, JSON.stringify(sp));
  // a right first try: the job passes and no help is ever shown
  const clean = await p.evaluate(() => { try { closeToy(); } catch (e) {} const H = HX(); H.miss = {}; H.at = {}; delete S.done.drones; delete S.wcode; startDrones(); const C = S.wcode; C.lit = C.nums.map((n, i) => n % 2 ? i : -1).filter(i => i >= 0); save(); $('try').click();
    return { offer: !!document.querySelector('#toy .hxoffer'), ex: HXNOW && HXNOW.key, good: /glow/.test($('msg').textContent) }; });
  want('a right first try: the job passes, and no example or offer is seen', clean.good && !clean.offer && !clean.ex, JSON.stringify(clean));
  // the examples' numbers are never the child's own, on 20,000 cadets each (v131: each example takes the first set of numbers that shares none with the child's job)
  const over = await p.evaluate(() => { const out = [], keep = { f: S.fuelP, w: S.wcode, sp: S.spec, j: S.judge, h: S.hopR }, N = 20000;
    for (let i = 0; i < N; i++) { const F = S.fuelP = fuelPlan(), mine = new Set([F.T, ...F.R1, ...F.R2, F.a1, F.a2, F.b1, F.b2, F.b3, F.r]), [a, u1, f, u2] = HXNUM.hiker(), b1 = a - u1, b2 = b1 + f, b3 = b2 - u2;
      if ([a, u1, f, u2, b1, b2, b3].some(v => mine.has(v))) out.push('fuel: a shared number'); if (b3 <= 0 || b1 <= 0 || a >= F.T) out.push('fuel: the hike is not smaller'); }
    for (let i = 0; i < N; i++) { const C = S.wcode = wcodeMake(), n = HXNUM.oddlock(); if (n.some(v => C.nums.includes(v))) out.push('lock: a number on the child\'s lock'); if (n.map(v => v % 2).join() !== '0,1,0,1,0') out.push('lock: the odd ones moved'); }
    for (let i = 0; i < N; i++) { const cnt = []; while (cnt.length < 4) { const v = 2 + rnd(7); if (!cnt.includes(v)) cnt.push(v); } const pairs = []; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if (cnt[a] > cnt[b]) pairs.push([a, b]);
      const pair = pairs[rnd(pairs.length)]; S.spec = { cnt, pair }; const [h, g] = HXNUM.farm(); if (cnt.includes(h) || cnt.includes(g)) out.push('farm: a count of the child\'s'); if (h - g === cnt[pair[0]] - cnt[pair[1]]) out.push('farm: the child\'s difference'); if (!(h > g && g >= 2 && h <= 8)) out.push('farm: bad counts'); }
    for (let i = 0; i < N; i++) { const J = S.judge = jMake(i + 1), [t, d, w] = HXNUM.dorr(); if (J.ps.some(P => P.t === t) || J.ps.some(P => P.d === d) || J.ps.some(P => P.w === w)) out.push('dorr: a fact of the child\'s planets');
      if (!(t > 30 && t % 10 !== 5 && d > 18 && d < 30)) out.push('dorr: a fact reads two ways'); if ([20, 30].includes(Math.round(t / 10) * 10)) out.push('dorr: its rounding is a job answer'); }
    { const pts = c => { const P = [c[0]]; c.slice(1).forEach(d => { const q = P[P.length - 1]; P.push([q[0] + d[0], q[1] + d[1]]); }); return P; }, seg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
      HXROVER.forEach((c, ci) => { const P = pts(c); if (P.some(q => q[0] < 0 || q[0] > 6 || q[1] < 0 || q[1] > 6) || new Set(P.map(q => q.join())).size !== 4) out.push('rover ' + ci + ': off the grid or a point twice');
        if (!c.slice(1).some(d => d[0] < 0 || d[1] < 0)) out.push('rover ' + ci + ': no left or down');
        P.forEach((q, i) => { for (let l = 0; l < 3; l++) if (i !== l && i !== l + 1 && seg(q, P[l], P[l + 1]) < .8) out.push(`rover ${ci}: point ${i} lies beside leg ${l + 1}`); });
        for (let l = 0; l < 2; l++) { const a = [P[l][0] - P[l + 1][0], P[l][1] - P[l + 1][1]], b = [P[l + 2][0] - P[l + 1][0], P[l + 2][1] - P[l + 1][1]], ang = Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; if (ang < 40) out.push(`rover ${ci}: legs ${l + 1} and ${l + 2} run beside each other`); } });
      for (let i = 0; i < N; i++) { const R = S.hopR = hopRoute(), n = HXNUM.rover(), mine = new Set(R.pts.map(q => q.join())); if (pts(n).slice(1).some(q => mine.has(q.join()))) out.push('rover: a point of the child\'s route'); } S.hopR = keep.h; }
    for (let i = 0; i < N; i++) { const E = empRound1(); if ([6, 16, 23, 13, 7].includes(E.need) || [6, 16, 23, 13].includes(empVal(E.store))) out.push('blocks: a shared number'); }
    S.fuelP = keep.f; S.wcode = keep.w; S.spec = keep.sp; S.judge = keep.j; const c = {}; out.forEach(x => c[x] = (c[x] || 0) + 1); return Object.entries(c).map(([k, v]) => k + ' ×' + v); });
  want('the examples\' numbers are never the child\'s own (fuel, lock, farm, Dorr, rover, baker; and the rover\'s legs never run over or beside each other), on 20,000 cadets each', !over.length, over.join(' | '));
  want('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'Station and judging: every job opens first; help comes after a miss or on "Show me"; all 10 examples (with the Asteroid Field and the Energy Grid of 144.1), done together, go back to their jobs.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

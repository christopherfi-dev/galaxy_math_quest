// Version 132: help after a miss on the planets: Voltara's scale; Chronosia's tide table, gear door and third clock; Xylophora's strips, paths and shapes;
// Brindaro's Long Hall and rod. The same checks as help_after_miss_test.js (version 131, the station), for every job. Then: the rod's marks kept across a reload;
// the third clock's old saved place; no screen says "finished example"; the examples' numbers never meet the child's.
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/help_after_miss_planets_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
// [label, job, example, open, a wrong answer (as a child would give it)]
const FLOORS = `const c = XY(), g = XR.ground, R = wrng(77); c.fl = {}; for (const b of XPB) { for (let t = 0; t < 400; t++) { const w = 2 + Math.floor(R() * 3), h = 2 + Math.floor(R() * 2), x = g[0] + Math.floor(R() * (g[2] - w + 1)), y = g[1] + Math.floor(R() * (g[3] - h + 1)), f = [x, y, w, h];
  if (!XPB.some(o => c.fl[o] && x < c.fl[o][0] + c.fl[o][2] && c.fl[o][0] < x + w && y < c.fl[o][1] + c.fl[o][3] && c.fl[o][1] < y + h)) { c.fl[b] = f; break; } } } c.done.floors = true; delete c.pp;`;
const CASES = [
  ['Voltara, the scale', 'scale', 'jar', `LANT().on = [0, 0, 0]; startScale()`, `LANT().on = [0, 0, 1]; save(); $('try').click()`],
  ['Chronosia, the tide table', 'tide', 'gate', `startTide()`, `$('ah').value = '9'; $('am').value = '0'; $('try').click()`],
  ['Chronosia, the gear door', 'gear', 'toywheel', `startGear()`, `const g = cGearsN(C().seed); $('ans').value = String(g.k + 1); $('try').click()`, 4800],
  ['Chronosia, the third clock', 'coug3', 'cclock', `const c = C(); delete c.done.cougar; c.prog.cougar = 3; cqStart('cougar')`, `const g = cCoug(C().seed)[2]; $('ah').value = String(g[0] % 12 + 1); $('am').value = String(g[1]); $('try').click()`],
  ['Xylophora, the strips', 'split', 'mat', `const c = XY(); c.done.skin = true; delete c.done.split; c.tries.split = 0; xSplit()`, `$('ans').value = '1'; $('try').click()`],
  ['Xylophora, the paths', 'paths', 'garden', FLOORS + ` startPaths()`, `XY().pp.paved = xpCells().map(q => q.join()); save(); $('ans').value = '1'; $('try').click()`],
  ['Xylophora, the shapes', 'shapes', 'tri', `const h = XSH(); h.step = 4; h.at = {}; h.sorted = false; xShapesN(XY().seed).pieces.forEach((p, i) => { h.at[i] = xKindOf(p) === 'scrap' ? 'box' : 'scrap'; }); save(); xShBoard()`, `$('try').click()`],
  ['Brindaro, the Long Hall', 'hall', 'peg', `const c = LEN(); c.done.ex = true; delete c.done.hall; c.i = 0; lHall()`, `widget.off = 0; $('ans').value = '1'; $('try').click()`],
  ['Chronosia, the old climber', 'climb', 'candle', `fSt('chrono').fk.mountain_told = 1; if (C().fd) delete C().fd.mountain; fSheet('chrono', FINDS.chrono.find(f => f.id === 'mountain'))`,      // [v129.4] her gran's candle and snail
    `const m = FPROB.climb(C().seed); document.querySelector('#toy .wire[data-t="0"]').click(); $('ans').value = String(m.ans[0].min + 10); $('ans2').value = '1'; $('ans3').value = '1'; $('try').click()`],
  ['Brindaro, the rod', 'rod', 'rope', `const c = LEN(); c.done.ex = true; delete c.done.rod; c.rodAt = { step: 0, marks: [] }; lRod()`, `widget.tap = .3; $('try').click()`] ];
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
      const give = async v => p.evaluate(([v, kind]) => { if (kind === 'num') { $('hxn').value = String(v); $('hxok').click(); } else if (kind === 'pair' || kind === 'time') { $('hxa').value = String(v[0]); $('hxb').value = String(v[1]); $('hxok').click(); }
        else if (kind === 'pick') { [...document.querySelectorAll('#toy [data-hxpick]')].find(b => b.textContent === v).click(); } else { const t = document.querySelector(`#hxpic [data-hxt="${v}"]`); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); } }, [v, h.kind]);
      if (h.who === 'we' && !wrongDone) { wrongDone = true; const w = await p.evaluate(h => h.kind === 'num' ? h.ans + 1 : h.kind === 'pair' ? [h.ans[1], h.ans[0]] : h.kind === 'time' ? [h.ans[0], (h.ans[1] + 7) % 60] : h.kind === 'pick' ? [...document.querySelectorAll('#toy [data-hxpick]')].map(b => b.textContent).find(t => t !== h.ans) : h.ans === '1' ? '2' : h.key === 'rover' ? '3,3' : '1', h);
        await give(w); await sleep(80); const m = await p.evaluate(() => ($('hxmsg') || {}).textContent || ''); const h2 = await p.evaluate(() => ({ ...HXNOW }));
        want(`${h.key}: a wrong answer in "we do" stays on the step and gets help`, h2.k === h.k && m.length > 10, m); order.pop(); continue; }
      await give(h.ans); await sleep(80); }
    return order; };
  for (const [label, job, ex, open, wrong, wait] of CASES) {
    await p.evaluate(open => { try { closeToy(); } catch (e) {} const H = HX(); H.miss = {}; H.at = {}; H.ex = {}; HXNOW = null; (new Function(open))(); }, open); await sleep(300);
    let r = await st();
    want(`${label}: the job opens first, with a quiet "Show me" and no example`, r.job === job && !r.ex && r.btn === 'Show me' && r.quiet && !r.offer && !/finished example|an example, together/i.test(r.text), JSON.stringify({ ...r, text: r.text.slice(0, 80) }));
    await p.evaluate(w => (new Function(w))(), wrong); await sleep(wait || 200); r = await st();
    want(`${label}: a first miss: the job's own line; still only "Show me"`, r.job === job && r.btn === 'Show me' && !r.offer && r.msg.length > 10, JSON.stringify({ ...r, text: '' }));
    await p.evaluate(w => (new Function(w))(), wrong); await sleep(wait || 200); r = await st();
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
    if (!/rounding|sending/.test(label)) { await p.evaluate(w => (new Function(w))(), wrong); await sleep(wait || 200); r = await st(); want(`${label}: one more miss: still "Show me"`, r.btn === 'Show me', r.btn);
      await p.evaluate(w => (new Function(w))(), wrong); await sleep(wait || 200); r = await st(); want(`${label}: two more misses: the offer again`, r.btn === 'Do one together' && r.offer, r.btn); } }
  // the rod keeps its marks across the example and a reload; the third clock's old saved place (the note, step 3) opens on the third winding
  const rod = await p.evaluate(() => { try { closeToy(); } catch (e) {} const c = LEN(); c.rodAt = { step: 1, marks: ['1/2'] }; save(); lRod(); return { step: widget.step, marks: widget.marks.join() }; });
  want('the rod opens where the child left it', rod.step === 1 && rod.marks === '1/2', JSON.stringify(rod));
  await p.evaluate(() => { save(); }); await sleep(500); await p.reload(); await sleep(1200); await p.evaluate(() => { if (S.mode === 'intro') skipIntro(); try { while (READ.open) readOk(true); } catch (e) {} });
  const rod2 = await p.evaluate(() => { lRod(); return { step: widget.step, marks: widget.marks.join() }; }); want('after a reload, the rod keeps its marks', rod2.step === 1 && rod2.marks === '1/2', JSON.stringify(rod2));
  const cg = await p.evaluate(() => { try { closeToy(); } catch (e) {} const c = C(); delete c.done.cougar; c.prog.cougar = 4; cqStart('cougar'); return { i: widget.i, n: widget.steps.length, kind: widget.steps[widget.i].kind, help: widget.steps[widget.i].help }; });
  want('a saved place past the old note opens on the third winding', cg.i === 3 && cg.n === 4 && cg.kind === 'time' && cg.help === 'coug3', JSON.stringify(cg));
  // no job screen in part B says "finished example"
  const fin = await p.evaluate(() => /finished example/i.test(document.documentElement.innerHTML.replace(/\/\*[\s\S]*?\*\//g, '').replace(/aria-label="[^"]*"/g, '').split('<script')[0]));
  want('no screen text says "finished example"', !fin);
  // the examples' numbers are never the child's own: the jar (all 28 lanterns), the toy wheel and the mat (20,000 cadets each), the bridge gate (every tide), the peg (lNums), the little clock (cCougEx)
  const over = await p.evaluate(() => { const out = [], keep = { c: S.c && S.c.seed, x: S.xy && S.xy.seed };
    for (let i = 1; i <= 20000; i++) { C().seed = i; const n = lanNums(), [sc, lid] = HXNUM.jar(), mine = new Set([n.p, n.L, 4 * n.p, 4 * n.p + n.L]); if ([sc, 2 * sc, lid, 2 * sc + lid].some(v => mine.has(v))) out.push('jar: a lantern number');
      if ((2 * sc + lid - 50) % 10 || 2 * sc + lid <= 50 || 2 * sc + lid > 90) out.push('jar: not one 50 and some 10s');
      const g = cGearsN(i), [t, nn] = HXNUM.toywheel(); if (t === g.a || nn === g.big || nn / t === g.k || nn % t) out.push('toy wheel: a door number');
      const T = cTide(i); [550, 590, 560, 580, 565, 595].forEach(m => { if (tideOk(T, m % 720) || [T.out1, T.in2, T.out2, T.in3, T.now].includes(m % 720)) out.push('gate: a time on the child\'s table'); });
      const G = cCoug(i)[2], E = cCougEx(i, G); if (E[0] === G[0] || Math.floor(E[1] / 5) === Math.floor(G[1] / 5)) out.push('little clock: the cougar\'s hour or five'); }
    for (let i = 1; i <= 20000; i++) { XY().seed = i; const o = xSplitN(i), [a, x, y] = HXNUM.mat(), ans = new Set([o.P, o.a * o.b1, o.a * o.b2]); if ([a * x, a * y, a * (x + y)].some(v => ans.has(v))) out.push('mat: a square count of the skin\'s');
      if ((a === o.a && x + y === o.b) || (a === o.b && x + y === o.a)) out.push('mat: the skin\'s own rectangle'); if (a * (x + y) >= o.P) out.push('mat: not smaller'); }
    for (let i = 1; i <= 20000; i++) { C().seed = i; const m = FPROB.climb(i), [T, b, r] = HXNUM.candle(), n = T / (b + r), mine = new Set([m.H, m.s, m.y, m.K, ...m.c]); m.ans.forEach(a => { mine.add(a.min); mine.add(a.top); mine.add(a.yrs); });      // [v129.4]
      if ([T, b, r, n, r * n].some(v => mine.has(v))) out.push('candle: a number the child reads or answers'); if (m.ans.some(a => a.min / 10 === n)) out.push('candle: its hours are one of the child\'s step counts'); if (n !== Math.floor(n) || n < 3 || n > 12 || T > 60 || T >= m.H) out.push('candle: not a whole meeting, or not smaller'); }
    if (keep.c) S.c.seed = keep.c; if (keep.x) S.xy.seed = keep.x; const c = {}; out.forEach(x => c[x] = (c[x] || 0) + 1); return Object.entries(c).map(([k, v]) => k + ' ×' + v); });
  want('the examples\' numbers are never the child\'s own (jar, toy wheel, gate, little clock, candle; the mat\'s square counts and rectangle), on 20,000 cadets', !over.length, over.join(' | '));
  want('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'Voltara, Chronosia, Xylophora, Brindaro: every job opens first; help comes after a miss or on "Show me"; all 10 examples, done together, go back to their jobs.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

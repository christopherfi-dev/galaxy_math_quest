// 144.4: the cadet's pictures. The main thread's ask (11 December): in the painted worlds the cadet uses the webp copies, standing first and
// walking after; the game's first screen (the cadet picker) uses only the webp pictures, as the class link does.
//   webp on:  the picker asks for 8 webp and no png; each painted world asks for no cadet png; the walking frames are asked for only after the
//             standing pictures have loaded; every cadet picture on the stage loads
//   webp off: (the tiny webp fails to decode) the png copies, and every picture still loads
//   a missing webp: (one is answered 404) that sprite falls back to its png
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/cadet_webp_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (!ok && x !== undefined ? ': ' + String(x).slice(0, 300) : '')); if (!ok) bad.push(l); };
const WORLDS = [['Tally Station', 'S.storyTold = true; goStardust()'], ['Chronosia', 'goChronosia()'], ['Tamber', 'goTamber()'], ['Orrindell', 'goOrrindell()'], ['Ossaline', 'goOssaline()']];
async function run(b, mode, world, enter) {
  const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, deviceScaleFactor: 2 }), p = await ctx.newPage(), errs = [], reqs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('request', r => { if (/rooms\/img\/cadet_/.test(r.url())) reqs.push({ u: r.url().split('/').pop(), t: Date.now() }); });
  const fin = {}; p.on('requestfinished', r => { if (/rooms\/img\/cadet_/.test(r.url())) fin[r.url().split('/').pop()] = Date.now(); });
  if (mode === 'missing') await p.route(/cadet_6_back\.webp$/, r => r.fulfill({ status: 404, body: '' }));
  await p.addInitScript(() => { window.__cad = { set: {}, load: {} }; const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');      /* the page's own clock: when each cadet picture is last asked for (a src the game takes back at once is not fetched), and when it loads */
    Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, get() { return d.get.call(this); }, set(v) { const u = String(v).split('/').pop(); if (/^cadet_/.test(u)) __cad.set[u] = performance.now(); d.set.call(this, v); } });
    document.addEventListener('load', e => { const u = (e.target.getAttribute && e.target.getAttribute('src') || '').split('/').pop(); if (/^cadet_/.test(u) && !(u in __cad.load)) __cad.load[u] = performance.now(); }, true); });
  await p.addInitScript(off => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-flyin', 'off'); } catch (e) {}
    if (off) { const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src'); Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, get() { return d.get.call(this); },
      set(v) { if (/^data:image\/webp/.test(v)) { setTimeout(() => this.onerror && this.onerror(new Event('error')), 0); return; } d.set.call(this, v); } }); } }, mode === 'off');
  await p.goto(FILE); await p.waitForTimeout(800);
  const pick = reqs.map(r => r.u); await p.click('#cadpick [data-cad="6"]'); const n0 = reqs.length;
  await p.evaluate(e => { skipIntro(); (new Function(e))(); }, enter); await p.waitForTimeout(3500);
  const mine = reqs.slice(n0), imgs = await p.evaluate(() => [...document.querySelectorAll('#tallyview .spr img')].filter(i => /cadet_/.test(i.getAttribute('src') || i.dataset.later || ''))
    .map(i => ({ s: (i.getAttribute('src') || '').split('/').pop(), later: i.dataset.later || null, ok: i.complete && i.naturalWidth > 0, wf: i.classList.contains('wf') })));
  const rt = await p.evaluate(() => Object.keys(__cad.set).map(u => ({ u, start: __cad.set[u], end: __cad.load[u] })));
  await ctx.close(); return { pick, mine, imgs, errs, fin, rt };
}
(async () => { const b = await chromium.launch();
  for (const [world, enter] of WORLDS) {
    const r = await run(b, 'on', world, enter);
    if (world === 'Tally Station') want(`webp on: the first screen's picker asks for 8 webp pictures and no png`, r.pick.length === 8 && r.pick.every(u => /\.webp$/.test(u)), r.pick.join(' '));
    want(`webp on, ${world}: no cadet png is asked for`, r.mine.length > 0 && !r.mine.some(x => /\.png$/.test(x.u)), r.mine.map(x => x.u).join(' '));
    const walk = r.mine.filter(x => /_walk_/.test(x.u) && !/_walk_R_2\./.test(x.u)), stand = r.mine.filter(x => !/_walk_/.test(x.u) || /_walk_R_2\./.test(x.u));
    const T = u => r.rt.filter(e => e.u === u).pop() || {}, standDone = Math.max(...stand.map(x => T(x.u).end || Infinity)), walkFirst = Math.min(...walk.map(x => T(x.u).start ?? -1));      /* the page's own clock (resource timing) */
    want(`webp on, ${world}: the walking frames (${walk.length}) are asked for only after the standing pictures (${stand.length}) have loaded`, walk.length >= 8 && stand.length >= 4 && walkFirst >= standDone, `${Math.round(walkFirst - standDone)} ms (${r.rt.length} timings)`);
    want(`webp on, ${world}: every cadet picture on the stage loads (${r.imgs.length})`, r.imgs.length >= 20 && r.imgs.every(i => i.ok && !i.later && /\.webp$/.test(i.s)), JSON.stringify(r.imgs.filter(i => !i.ok || i.later).slice(0, 3)));
    want(`webp on, ${world}: no page errors`, !r.errs.length, r.errs.join(' | '));
  }
  for (const [world, enter] of [WORLDS[0], WORLDS[2]]) {
    const r = await run(b, 'off', world, enter);
    if (world === 'Tally Station') want(`webp off: the picker asks for 8 png pictures`, r.pick.length === 8 && r.pick.every(u => /\.png$/.test(u)), r.pick.join(' '));
    want(`webp off, ${world}: the cadet uses png, and every picture loads (${r.imgs.length})`, r.imgs.length >= 20 && r.imgs.every(i => i.ok && /\.png$/.test(i.s)) && !r.mine.some(x => /\.webp$/.test(x.u)), JSON.stringify(r.imgs.filter(i => !i.ok).slice(0, 3)));
    want(`webp off, ${world}: no page errors`, !r.errs.length, r.errs.join(' | '));
  }
  { const r = await run(b, 'missing', 'Tamber', WORLDS[2][1]); const back = r.imgs.filter(i => /cadet_6_back/.test(i.s));
    want(`a missing webp (cadet_6_back.webp answered 404): that sprite falls back to its png and loads`, back.length > 0 && back.every(i => i.ok && /\.png$/.test(i.s)), JSON.stringify(back.slice(0, 2))); }
  await b.close(); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0); })();

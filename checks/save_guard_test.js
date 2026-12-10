// [135.6] The save guard: a game with no progress never saves over a stored game that has progress and a later time.
// Run from the repo root:  node checks/save_guard_test.js
//   1. A plain new game, nothing stored: it saves.
//   2. A stored game with progress, and a page that started a new game (as a stale read would): the new game does not save over it; reopened, the child's game comes back.
//   3. Start again: the new game saves over the old one (the child asked).
//   4. A Teacher reset (a new save key, version 93): a game stored under the old key is removed, and the new game saves.
//   5. The server's "Bring it here" (netTake) with a game: the page reloads with it. With no game: the save is removed, and the new game saves.
//   6. Log out (the save removed, then a reload): the new game saves.
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), KEY = 'gmq-station-sketch-v6';
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 400) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const fresh = async () => { const ctx = await b.newContext(), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(800); return { ctx, p, errs }; };
  const stored = p => p.evaluate(k => { const v = localStorage.getItem(k); const j = v ? JSON.parse(v) : null; return j && { mode: j.mode, log: (j.log || []).length, seen: (j.seen || []).length, t: j.t, prog: saveProgress(j) }; }, KEY);
  // 1
  { const { ctx, p, errs } = await fresh(); await p.evaluate(() => { skipIntro(); save(); }); const s = await stored(p);
    want('1 a plain new game saves', s && s.mode === 'station', s); want('1 no page errors', !errs.length, errs); await ctx.close(); }
  // 2
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'A test job', skill: 'x', result: 'done' }); S.seen.push('galley'); save(); });
    const before = await stored(p); await p.evaluate(() => { S = fresh(); S.mode = 'intro'; save(); });      /* a new game, as a stale read would start */
    const after = await stored(p);
    want('2 a new game does not save over the stored game with progress', before.prog > 0 && after.prog === before.prog && after.log === 1 && after.t === before.t, [before, after]);
    await p.evaluate(() => { S.beat = 2; save(); }); want('2 ...nor on a later save', (await stored(p)).log === 1);
    const q = await ctx.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(900);
    want('2 reopened: the child\'s game comes back', await q.evaluate(() => S.log.length === 1 && S.seen.indexOf('galley') >= 0));
    await p.evaluate(() => { saveFresh = true; save(); saveFresh = false; }); want('2 proof: without the guard, that new game would have saved over it', (await stored(p)).log === 0); await ctx.close(); }
  // 3
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'A test job', skill: 'x', result: 'done' }); save(); restart(); });
    const s = await stored(p); want('3 Start again: the new game saves over the old one', s && s.log === 0 && s.prog === 0, s);
    await p.evaluate(() => { skipIntro(); save(); }); want('3 ...and keeps saving', (await stored(p)).mode === 'station'); await ctx.close(); }
  // 4
  { const ctx = await b.newContext(), p = await ctx.newPage(); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(600);
    await p.evaluate(() => { const g = JSON.parse(JSON.stringify(S)); g.log = [{ what: 'Old job', skill: 'x', result: 'done' }]; g.t = Date.now() + 60000; g.mode = 'station'; localStorage.clear(); sessionStorage.clear(); localStorage.setItem('gmq-station-sketch-v5', JSON.stringify(g)); });
    await p.reload(); await sleep(900); await p.evaluate(() => { skipIntro(); save(); });
    const r = await p.evaluate(() => ({ old: localStorage.getItem('gmq-station-sketch-v5'), log: S.log.length }));
    const s = await stored(p); want('4 a Teacher reset (new key): the old game is removed, and the new game saves', r.old === null && r.log === 0 && s && s.mode === 'station', [r, s]); await ctx.close(); }
  // 5
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'Here', skill: 'x', result: 'done' }); save(); });
    const g = await p.evaluate(() => { const g = JSON.parse(JSON.stringify(S)); g.log = [{ what: 'From the server', skill: 'x', result: 'done' }, { what: 'Two', skill: 'x', result: 'done' }]; return g; });
    await Promise.all([p.waitForNavigation(), p.evaluate(g => netTake({ name: 'Nova', state: g, rev: 3 }), g)]); await sleep(900);
    want('5 "Bring it here": the page reloads with the server\'s game', await p.evaluate(() => S.log.length === 2 && S.log[0].what === 'From the server'));
    await Promise.all([p.waitForNavigation(), p.evaluate(() => netTake({ name: 'Nova', state: null, rev: 4 }))]); await sleep(900);
    await p.evaluate(() => { skipIntro(); save(); }); const s = await stored(p);
    want('5 "Bring it here" with no game: the save removed, the new game saves', s && s.log === 0 && s.mode === 'station', s); await ctx.close(); }
  // 6
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'Mine', skill: 'x', result: 'done' }); save(); });
    await p.evaluate(k => { sessionStorage.removeItem(k); localStorage.removeItem(k); }, KEY); await p.reload(); await sleep(900);
    await p.evaluate(() => { skipIntro(); save(); }); const s = await stored(p); want('6 log out (the save removed, a reload): the new game saves', s && s.log === 0 && s.mode === 'station', s); await ctx.close(); }
  await b.close();
  console.log(`${n - bad.length} of ${n} checks passed`); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS'));
})().catch(e => { console.log(e); console.log('RESULT: FAIL'); process.exit(1); });

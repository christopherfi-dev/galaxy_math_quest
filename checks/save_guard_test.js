// [135.6] The save guard: a game with no progress never saves over a stored game that has progress and a later time.
// Run from the repo root:  node checks/save_guard_test.js
//   1. A plain new game, nothing stored: it saves.
//   2. A stored game with progress, and a page that started a new game (as a stale read would): the new game does not save over it; reopened, the child's game comes back.
//   3. Start again: the new game saves over the old one (the child asked).
//   4. A Teacher reset (a new save key, version 93): a game stored under the old key is removed, and the new game saves.
//   5. The server's "Bring it here" (netTake) with a game: the page reloads with it. With no game: the save is removed, and the new game saves.
//   6. Log out (the save removed, then a reload): the new game saves.
//   [142.1] 7. The store empty at boot, the child's game there a moment later: the new game's writes are held, and at 3 seconds the page reloads into it.
//   8. A save with progress from another page reaches a new game: the 'storage' event reloads into it.
//   9. A child with progress reopens: nothing held, nothing lost.   10. A brand-new child closes within 3 seconds: what is lost.
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), KEY = 'gmq-station-sketch-v6';
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 400) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const fresh = async () => { const ctx = await b.newContext(), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(800); return { ctx, p, errs }; };
  const stored = p => p.evaluate(k => { const v = localStorage.getItem(k); const j = v ? JSON.parse(v) : null; return j && { mode: j.mode, log: (j.log || []).length, seen: (j.seen || []).length, t: j.t, prog: saveProgress(j) }; }, KEY);
  // 1
  { const { ctx, p, errs } = await fresh(); await p.evaluate(() => { skipIntro(); save(); }); await sleep(3200); want('1 [144.1] a new game with no progress is never written', (await stored(p)) === null); await p.evaluate(() => { S.storyTold = true; save(); }); const s = await stored(p);
    want('1 a plain new game saves as soon as it has progress (the opening story heard)', s && s.mode === 'station', s); want('1 no page errors', !errs.length, errs); await ctx.close(); }
  // 2
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'A test job', skill: 'x', result: 'done' }); S.seen.push('galley'); save(); });
    const before = await stored(p); await p.evaluate(() => { S = fresh(); S.mode = 'intro'; save(); });      /* a new game, as a stale read would start */
    const after = await stored(p);
    want('2 a new game does not save over the stored game with progress', before.prog > 0 && after.prog === before.prog && after.log === 1 && after.t === before.t, [before, after]);
    await p.evaluate(() => { S.beat = 2; save(); }); want('2 ...nor on a later save', (await stored(p)).log === 1);
    const q = await ctx.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(900);
    want('2 reopened: the child\'s game comes back', await q.evaluate(() => S.log.length === 1 && S.seen.indexOf('galley') >= 0));
    await p.evaluate(() => { S = fresh(); saveFresh = true; save(); saveFresh = false; }); want('2 proof: without the guard, that new game would have saved over it', (await stored(p)).log === 0); await ctx.close(); }
  // 3
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'A test job', skill: 'x', result: 'done' }); save(); restart(); });
    const s = await stored(p); want('3 Start again: the new game saves over the old one', s && s.log === 0 && s.prog === 0, s);
    await p.evaluate(() => { skipIntro(); save(); }); want('3 ...and keeps saving', (await stored(p)).mode === 'station'); await ctx.close(); }
  // 4
  { const ctx = await b.newContext(), p = await ctx.newPage(); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(600);
    await p.evaluate(() => { const g = JSON.parse(JSON.stringify(S)); g.log = [{ what: 'Old job', skill: 'x', result: 'done' }]; g.t = Date.now() + 60000; g.mode = 'station'; localStorage.clear(); sessionStorage.clear(); localStorage.setItem('gmq-station-sketch-v5', JSON.stringify(g)); });
    await p.reload(); await sleep(900); await p.evaluate(() => { skipIntro(); S.storyTold = true; save(); });
    const r = await p.evaluate(() => ({ old: localStorage.getItem('gmq-station-sketch-v5'), log: S.log.length }));
    const s = await stored(p); want('4 a Teacher reset (new key): the old game is removed, and the new game saves', r.old === null && r.log === 0 && s && s.mode === 'station', [r, s]); await ctx.close(); }
  // 5
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'Here', skill: 'x', result: 'done' }); save(); });
    const g = await p.evaluate(() => { const g = JSON.parse(JSON.stringify(S)); g.log = [{ what: 'From the server', skill: 'x', result: 'done' }, { what: 'Two', skill: 'x', result: 'done' }]; return g; });
    await Promise.all([p.waitForNavigation(), p.evaluate(g => netTake({ name: 'Nova', state: g, rev: 3 }), g)]); await sleep(900);
    want('5 "Bring it here": the page reloads with the server\'s game', await p.evaluate(() => S.log.length === 2 && S.log[0].what === 'From the server'));
    await Promise.all([p.waitForNavigation(), p.evaluate(() => netTake({ name: 'Nova', state: null, rev: 4 }))]); await sleep(900);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; save(); }); const s = await stored(p);
    want('5 "Bring it here" with no game: the save removed, the new game saves', s && s.log === 0 && s.mode === 'station', s); await ctx.close(); }
  // 6
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'Mine', skill: 'x', result: 'done' }); save(); });
    await p.evaluate(k => { sessionStorage.removeItem(k); localStorage.removeItem(k); }, KEY); await p.reload(); await sleep(900);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; save(); }); const s = await stored(p); want('6 log out (the save removed, a reload): the new game saves', s && s.log === 0 && s.mode === 'station', s); await ctx.close(); }

  // 7 [142.1] the store empty at boot (as the main thread's probe saw under load), the child's game there a moment later: held, read again, reloaded into
  { const ctx = await b.newContext(), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await p.goto(FILE); await sleep(800);
    await p.evaluate(() => { skipIntro(); S.log.push({ what: 'My job', skill: 'x', result: 'done' }); S.seen.push('galley'); save(); });
    const mine = await stored(p); await p.close();
    const q = await ctx.newPage(); q.on('pageerror', e => errs.push(e.message));
    await q.addInitScript(k => { window.GMQ_NO_CARDPOP = true; if (sessionStorage.getItem('gmq-stub-done')) return; const t0 = Date.now(), g = Storage.prototype.getItem;      /* for its first second, the page sees an empty store */
      Storage.prototype.getItem = function (key) { if (key === k && Date.now() - t0 < 1000) return null; return g.call(this, key); }; sessionStorage.setItem('gmq-stub-done', '1'); }, KEY);
    await q.goto(FILE); await sleep(400);
    const boot = await q.evaluate(() => ({ mode: S.mode, log: S.log.length }));
    await q.evaluate(() => { save(); S.beat = 1; save(); });      /* the new game tries to save at once */
    await sleep(800);      /* the stub is over: the store can be read as it is */
    want('7 booted on an empty store: a new game, whose writes are held', boot.log === 0 && (await stored(q)).log === 1, [boot, await stored(q)]);
    await sleep(3600); for (let i = 0; i < 40 && !(await q.evaluate(() => S.log.length > 0).catch(() => false)); i++) await sleep(200);
    const after = await q.evaluate(() => ({ log: S.log.length, seen: S.seen.indexOf('galley') >= 0 }));
    want('7 at 3 seconds the store is read again: the page reloads into the child\'s game', after.log === 1 && after.seen, after);
    want('7 the child\'s save was never written over', (await stored(q)).log === 1 && (await stored(q)).t >= mine.t);
    want('7 no page errors', !errs.length, errs); await ctx.close(); }
  // 8 [142.1] a new game in one page, then the child's game saved by another page: the 'storage' event brings it in
  { const { ctx, p } = await fresh(); await sleep(3200);
    const q = await ctx.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(700);
    await q.evaluate(() => { skipIntro(); S.log.push({ what: 'From the other page', skill: 'x', result: 'done' }); saveFresh = true; save(); });
    for (let i = 0; i < 40 && !(await p.evaluate(() => S.log.length > 0).catch(() => false)); i++) await sleep(200);
    want('8 the storage event: the new game reloads into the child\'s game from the other page', await p.evaluate(() => S.log.length === 1 && S.log[0].what === 'From the other page')); await ctx.close(); }
  // 9 [142.1] (a) a child with progress reopens: nothing held, nothing lost
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); S.log.push({ what: 'Mine', skill: 'x', result: 'done' }); saveFresh = true; save(); }); await p.close();
    const q = await ctx.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(500);
    const t0 = (await stored(q)).t; await q.evaluate(() => { S.beat = 3; S.log.push({ what: 'Second', skill: 'x', result: 'done' }); save(); });
    const s9 = await stored(q); want('9 a child with progress, reopened: the next save is written at once, nothing held', s9.log === 2 && s9.t > t0 && await q.evaluate(() => !saveHeld), s9); await ctx.close(); }
  // 10 [142.1] (b) a brand-new child who closes the game within 3 seconds
  { const { ctx, p } = await fresh(); await p.evaluate(() => { skipIntro(); save(); }); await p.close();
    const q = await ctx.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(700);
    const back = await q.evaluate(() => ({ mode: S.mode, log: S.log.length, cards: S.cards.length }));
    console.log('   10 a new child closed within 3 seconds; opened again: ' + JSON.stringify(back) + ' (what is lost: the skipped opening only; no work, no card, no find can be earned in 3 seconds)');
    want('10 a new child who closes within 3 seconds loses only the first seconds (the opening, again): no work, no card', back.log === 0 && back.cards === 0 && (back.mode === 'intro' || back.mode === 'station'), back); await ctx.close(); }
  // 11 [144.1] a reopen under a CPU slowed 6 times, the first page still open (where 4 of 30 lost the save before): the save is never written over
  { const lost = [], back = []; for (let i = 0; i < 8; i++) { const ctx = await b.newContext(), A = await ctx.newPage(); await A.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });
      const ca = await ctx.newCDPSession(A); await ca.send('Emulation.setCPUThrottlingRate', { rate: 6 }); await A.goto(FILE); await sleep(1500);
      await A.evaluate(() => { skipIntro(); S.storyTold = true; goTamber(); S.log.push({ what: 'Tamber: test', skill: 'x', result: 'done' }); save(); }); await sleep(3000);
      const B = await ctx.newPage(); await B.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); const cb = await ctx.newCDPSession(B); await cb.send('Emulation.setCPUThrottlingRate', { rate: 6 }); await B.goto(FILE);
      let st = null; for (let k = 0; k < 60; k++) { await sleep(250); st = await B.evaluate(() => S.mode).catch(() => null); if (st === 'tamber') break; } await sleep(1000);
      const kept = await A.evaluate(k => { const v = localStorage.getItem(k); return v ? JSON.parse(v).log.length : -1; }, KEY).catch(() => -2);
      if (kept !== 1) lost.push(i + ': store log ' + kept); back.push(st); await ctx.close(); }
    console.log('   11 reopened modes: ' + back.join(', '));
    want('11 [144.1] under a slowed CPU, 8 reopens: the child\'s save is never written over', !lost.length, lost); }
  // 12 [144.1] the reopened page's shared store stays empty (the browser has not been given the save), the first page still open with it:
  //    the new page asks the open page, takes its save, and reloads into it; nothing is ever written over
  { const ctx = await b.newContext(), A = await ctx.newPage(); await A.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await A.goto(FILE); await sleep(800);
    await A.evaluate(() => { skipIntro(); S.storyTold = true; goTamber(); S.log.push({ what: 'Tamber: the open page', skill: 'x', result: 'done' }); save(); }); await sleep(500);
    const B = await ctx.newPage(); await B.addInitScript(k => { window.GMQ_NO_CARDPOP = true; const g = Storage.prototype.getItem; Storage.prototype.getItem = function (key) { if (key === k && this === window.localStorage) return null; return g.call(this, key); }; }, KEY);
    await B.goto(FILE); let back = null; for (let i = 0; i < 60; i++) { await sleep(250); back = await B.evaluate(() => ({ mode: S.mode, log: S.log.length })).catch(() => null); if (back && back.log === 1) break; }
    want('12 [144.1] the store reads empty, another page has the save: the new page asks, takes it and reloads into it', back && back.log === 1 && back.mode === 'tamber', back);
    want('12 ...and the first page\'s save is still the store\'s', await A.evaluate(k => JSON.parse(localStorage.getItem(k)).log.length === 1, KEY)); await ctx.close(); }
  await b.close();
  console.log(`${n - bad.length} of ${n} checks passed`); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exitCode = bad.length ? 1 : 0;      /* [142.3] a failed check fails the run (the Stardust builder's note) */
})().catch(e => { console.log(e); console.log('RESULT: FAIL'); process.exit(1); });

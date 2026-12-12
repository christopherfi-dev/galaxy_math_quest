// The tuning note in My ship (124.17; Source: Marc, 6 December, "Your proposals work").
// "The station's engineers tuned every part for battle. Your parts' new numbers are below." It shows once, only to a child who had chosen a part
// before this version (S.pv not empty when the save is first opened by it). A child who chooses their first part afterwards never sees it.
//   1. a save with two parts chosen and no mark: the note shows in My ship; once the panel closes it is seen; it stays gone after a reload
//   2. a save with no part chosen: no note, and none after the child chooses a part (the Lucky Draw) either
//   3. an old save made by the class link's game of 124.7 (from git, 966ee2c^; the class link is 124.21 since 8 December) with parts chosen: the note shows, with the new lines and numbers
// Run: node checks/tune_note_test.js        The last line is "RESULT: PASS" or "RESULT: FAIL".
const { chromium } = require('playwright'); const path = require('path');
const NOTE = "The station's engineers tuned every part for battle. Your parts' new numbers are below.";
(async () => {
  /* [8 December, the main thread] Part 3 needs a game from before 124.17. The class link was 124.7 until 8 December; it is 124.21 now and writes the
     mark itself, so part 3 failed. The 124.7 class game is taken from git (966ee2c^, docs/index.html), without its gmq-api line, into a temp file.
     In a clone too shallow to hold it, the class link is used, and part 3 fails, as it should: it cannot be checked. */
  const fs = require('fs'), os = require('os'); let OLD = null;
  try { const h = require('child_process').execSync('git show 966ee2c^:docs/index.html', { cwd: path.resolve(__dirname, '..'), maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
    OLD = path.join(os.tmpdir(), 'gmq_tune_note_124_7.html'); fs.writeFileSync(OLD, '<base href="file://' + path.resolve(__dirname, '..', 'docs') + '/">' + h.replace(/<meta[^>]*name="gmq-api"[^>]*>/i, ''));      /* its pictures load from docs/, as on the site */ } catch (e) { OLD = null; }
  const GAME = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), CLASS = 'file://' + (OLD || path.resolve(__dirname, '..', 'docs', 'index.html'));
  const b = await chromium.launch(), bad = [], errs = [];
  const want = (label, ok, extra) => { console.log((ok ? 'ok   ' : 'FAIL ') + label + (ok || extra === undefined ? '' : ': ' + String(extra).slice(0, 300))); if (!ok) bad.push(label); };
  const ctxOf = async () => { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 } }), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); } catch (e) {} }); return { ctx, p }; };
  const box = p => p.evaluate(() => { menuOpen('ship'); drawStatus(); return document.getElementById('partsbox').innerText; });
  const closeShip = p => p.evaluate(() => { menuOpen(null); });
  const setup = (p, pv) => p.evaluate(pv => { skipIntro(); S.storyTold = true; S.parts = ['Engine Core', 'Weapons']; TASKS.forEach(t => { if (t[1] === 'Engine Core' || t[1] === 'Weapons') S.done[t[0]] = true; }); if (pv) S.pv = pv; S.mode = 'station'; save(); }, pv);
  // 1. a save made before this version: parts chosen, no mark
  { const { ctx, p } = await ctxOf(); await p.goto(GAME); await p.waitForTimeout(500);
    await setup(p, { 'Engine Core': { i: 3, how: 'draw', n: 1 }, Weapons: { i: 0, how: 'draw', n: 2 } });
    await p.evaluate(() => { const g = JSON.parse(localStorage.getItem('gmq-station-sketch-v6')); delete g.tuned; localStorage.setItem('gmq-station-sketch-v6', JSON.stringify(g)); sessionStorage.setItem('gmq-station-sketch-v6', JSON.stringify(g)); });
    await p.reload(); await p.waitForTimeout(600);
    let t = await box(p);
    want('1. a child who chose parts before this version sees the note in My ship', t.indexOf(NOTE) >= 0, t.slice(0, 300));
    want('1. the note sits above the new numbers (Stellar Reactor: 40 HP, 5 AP; Pulsar Phaser: 9 HP, 10 AP)', t.indexOf(NOTE) < t.indexOf('Stellar Reactor') && /Stellar Reactor ★: 40 HP, 5 AP/.test(t) && /Pulsar Phaser: 9 HP, 10 AP/.test(t), t.slice(0, 600));
    t = await box(p); want('1. still there while the ship panel stays open', t.indexOf(NOTE) >= 0);
    await closeShip(p); await p.waitForTimeout(100); t = await box(p);
    want('1. once the panel has closed, the note is gone', t.indexOf(NOTE) < 0, t.slice(0, 200));
    await p.reload(); await p.waitForTimeout(600); t = await box(p);
    want('1. and it stays gone after the game is opened again (saved as seen)', t.indexOf(NOTE) < 0 && await p.evaluate(() => S.tuned) === 2);
    await ctx.close(); }
  // 2. a child with no part chosen when this version opens the save
  { const { ctx, p } = await ctxOf(); await p.goto(GAME); await p.waitForTimeout(500);
    await setup(p, null); await p.reload(); await p.waitForTimeout(600);
    let t = await box(p);
    want('2. no part chosen yet: no note', t.indexOf(NOTE) < 0 && await p.evaluate(() => S.tuned) === 0, t.slice(0, 200));
    await closeShip(p);
    await p.evaluate(() => { pvChoose('Engine Core'); }); await p.waitForTimeout(300); await p.click('#pvsafe');
    for (let i = 0; i < 60; i++) { if (await p.evaluate(() => { const c = document.getElementById('pvcard'); return !!c && c.style.display === 'flex'; })) break; await p.waitForTimeout(100); }
    await p.click('#pvok').catch(() => {}); await p.waitForTimeout(300);
    t = await box(p);
    want('2. after choosing the first part with this version: still no note', t.indexOf(NOTE) < 0 && /Standard Reactor: 20 HP, 5 AP/.test(t), t.slice(0, 400));
    await p.reload(); await p.waitForTimeout(600); t = await box(p);
    want('2. and none after the game is opened again', t.indexOf(NOTE) < 0);
    await ctx.close(); }
  // 3. a save written by the class link's game (124.7), opened by this version
  { const { ctx, p } = await ctxOf(); await p.goto(CLASS); await p.waitForTimeout(600);
    const ver = await p.evaluate(() => (document.documentElement.innerHTML.match(/Sketch version [0-9.]+/) || [''])[0]);
    await setup(p, { 'Engine Core': { i: 0, how: 'draw', n: 1 }, Weapons: { i: 2, how: 'draw', n: 2 } });
    const saved = await p.evaluate(() => localStorage.getItem('gmq-station-sketch-v6'));
    want('3. the class link\'s game (' + ver + ') wrote a save with two parts and no mark', !!saved && JSON.parse(saved).pv && JSON.parse(saved).tuned === undefined);
    await p.goto(GAME); await p.waitForTimeout(700);
    let t = await box(p);
    want('3. this version opens the old save: the note shows, with the new numbers and lines', t.indexOf(NOTE) >= 0 && /Neutron Reactor: 23 HP, 0 AP/.test(t) && /Proton Launcher: 15 HP, 10 AP/.test(t), t.slice(0, 600));
    await closeShip(p); await p.reload(); await p.waitForTimeout(600); t = await box(p);
    want('3. seen once, then gone', t.indexOf(NOTE) < 0);
    await ctx.close(); }
  want('no page errors', errs.length === 0, errs.join(' | '));
  await b.close();
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

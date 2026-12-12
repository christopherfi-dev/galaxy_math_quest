// Version 124.6: the iPad keyboard never changes the layout. [Marc, 3 December, in class, 124.4 on his server, sideways: "I couldn't tap in my name
// in the box in landscape. Kept glitching. Turned it to portrait. And now won't work in landscape."]
// The keyboard made the window about 400 px shorter; the game took the phone layout and moved the log-in box, which blurred the name box.
// For each box that calls up the keyboard: tap it, shrink the window by 400 px (the keyboard), and check that the focus stays, the box is not moved,
// and the layout (DESK.on, DESK.col, the picture's height) stays; then give the height back. At 1180x820 and 1180x745 sideways, and 820x1180 upright.
//   the log-in: class code, first name, secret number (on a server page); the typing box; a number box in a task on the desk; a box in the picture
// And a turn with the keyboard up: the box lets go, and the layout is right after the turn (Marc's second fault: stuck after turning).
// Run: node checks/keyboard_layout_test.js
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqkb-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9500 + Math.floor(Math.random() * 90), URL = `http://127.0.0.1:${PORT}`;
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(GAME, path.join(WEB, 'play.html')); fs.copyFileSync(GAME, path.join(WEB, 'game.html'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
(async () => { const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore' }); await new Promise(r => setTimeout(r, 900)); const b = await chromium.launch();
  const st = p => p.evaluate(() => ({ focus: document.activeElement && document.activeElement.id, toyIn: $('toy').parentNode.id || $('toy').parentNode.className, on: DESK.on, col: DESK.col, stageH: Math.round(document.querySelector('.stage').getBoundingClientRect().height) }));
  const kb = async (p, sel, tag, W, H) => { await p.tap(sel); await p.waitForTimeout(300); const a = await st(p);
    await p.setViewportSize({ width: W, height: H - 400 }); await p.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(700); const k = await st(p);
    ok(k.focus === a.focus && a.focus && k.toyIn === a.toyIn && k.on === a.on && k.col === a.col && Math.abs(k.stageH - a.stageH) <= 2, `${tag} ${W}x${H}: the keyboard (400 px) changes nothing: focus kept, the box not moved, the same layout`, { before: a, keyboard: k });
    await p.setViewportSize({ width: W, height: H }); await p.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(500); const r = await st(p);
    ok(r.on === a.on && r.col === a.col && Math.abs(r.stageH - a.stageH) <= 2, `${tag} ${W}x${H}: the keyboard closes: the same layout`, { before: a, after: r }); };
  try {
    for (const [W, H] of [[1180, 682], [1180, 820], [1180, 745], [820, 1100], [820, 1180]]) {      /* 1180x682: Chrome on Marc's iPad, sideways (his ?layout photo, 3 December); with the keyboard, about 280 high */
      const mk = async url => { const p = await (await b.newContext({ viewport: { width: W, height: H }, hasTouch: true })).newPage(); p.on('pageerror', e => errs.push(e.message));
        await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-flyin', 'gmq-hazards', 'gmq-rats'].forEach(k => __set(k, 'off')); } catch (e) {} }); await p.goto(URL + url); await p.waitForTimeout(1200); return p; };
      // the log-in boxes, on a server page
      const L = await mk('/play.html'); for (const id of ['#lc', '#ln', '#lp']) await kb(L, id, 'log-in ' + id, W, H); await L.close();
      // the typing box, a number box in a task, a box in the picture (no server)
      const G = await mk('/game.html'); await G.evaluate(() => { skipIntro(); closeToy(); S.cadetAsked = true; S.cadet = 1; S.storyTold = true; save(); try { readOk(true); } catch (e) {} fit(); }); await G.waitForTimeout(400);
      if (await G.isVisible('#cmd')) await kb(G, '#cmd', 'the typing box', W, H);
      await G.evaluate(() => toy('<p class="q">How many?</p><div class="field"><input id="tnum" type="text" inputmode="numeric"></div>')); await G.waitForTimeout(300); await kb(G, '#tnum', 'a number box in a task', W, H);
      await G.evaluate(() => { closeToy(); const sv = $('stageview'); sv.hidden = false; sv.innerHTML = '<div style="padding:40px"><input id="tpic" type="text" style="font-size:24px"></div>'; }); await G.waitForTimeout(200); await kb(G, '#tpic', 'a box in the picture', W, H);
      await G.evaluate(() => stageClear()); await G.close(); }
    // [125] upright, the keyboard makes the window wider than tall (820x1100 -> 820x780): some browsers then say "landscape". Not a turn: the box keeps its focus.
    const U = await (await b.newContext({ viewport: { width: 820, height: 1100 }, hasTouch: true })).newPage(); await U.goto(URL + '/play.html'); await U.waitForTimeout(1200); await U.tap('#ln');
    await U.setViewportSize({ width: 820, height: 780 }); await U.evaluate(() => { window.dispatchEvent(new Event('orientationchange')); window.dispatchEvent(new Event('resize')); }); await U.waitForTimeout(800);
    ok(await U.evaluate(() => document.activeElement && document.activeElement.id) === 'ln', 'upright, the keyboard (820x1100 -> 820x780) with an orientation event: the name box keeps its focus'); await U.close();
    // a turn with the keyboard up (the log-in name box): the box lets go, and the layout is right after turning back
    const T = await (await b.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true })).newPage(); await T.goto(URL + '/play.html'); await T.waitForTimeout(1200);
    await T.tap('#ln'); await T.setViewportSize({ width: 1180, height: 420 }); await T.evaluate(() => window.dispatchEvent(new Event('resize'))); await T.waitForTimeout(300);
    await T.setViewportSize({ width: 820, height: 1180 }); await T.evaluate(() => window.dispatchEvent(new Event('orientationchange'))); await T.waitForTimeout(1200);
    let t = await st(T); ok(!t.col && t.on, 'turned upright with the keyboard up: the upright layout', t);
    await T.setViewportSize({ width: 1180, height: 820 }); await T.evaluate(() => window.dispatchEvent(new Event('orientationchange'))); await T.waitForTimeout(3500);
    t = await st(T); const wide = await T.evaluate(() => { const c = document.querySelector('.console').getBoundingClientRect(); return Math.round(c.width); });
    ok(t.col && t.on && t.stageH > 450 && wide > 600, 'turned back sideways: the sideways layout, the picture full height (not the upright one)', [t, wide]);
    ok(await T.evaluate(() => typeof turnCheck === 'function'), 'the late check after a turn is there');
    ok(!errs.length, 'no page errors', errs.slice(0, 4));
  } catch (e) { bad.push('the test stopped: ' + e.message.split('\n')[0] + ' at ' + ((e.stack || '').match(/keyboard_layout_test.js:\d+/g) || []).join(' ')); }
  await b.close(); srv.kill(); fs.rmSync(TMP, { recursive: true, force: true });
  for (const t of bad) console.log('  PROBLEM', t); console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

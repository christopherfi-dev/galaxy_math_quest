// Version 124.2: the log-in fixes (Marc's first class log-in on his server, 3 December). Played against the real server in a real browser.
// On this machine only. Made-up cadets only (Nova, Orbit, Lyra, Vega). The game file is copied to a temp folder as play.html; it is never changed.
//   1. LOG IN FIRST: before the log-in, nothing in the picture can be tapped and nothing starts. A tap on a face, on the picture, typed words,
//      Enter, the word rows: the log-in stays, NET.on stays false, no story, no cadet's faces. After the log-in, the cadet's faces come, then the story.
//   2. a slow server: "Getting your game ready…" and the veil until it answers; no server: the game starts on the device, as before
//   3. "Please log in again" in the middle of a game shuts the gate again; logging in opens it
//   4. the class link (no server) starts at once, as before: the faces, no veil
//   5. TURNING THE iPAD: upright, log in, turn sideways, turn back (820x1110 <-> 1180x740, Safari with its tab bar), the "Flying as" bar showing.
//      Sideways: the picture on the left, the desk on the right, the page no taller than the screen. Back upright: the desk under the picture.
//      In Chromium always; in WebKit too when one runs here (GMQ_WEBKIT=<its pw_run.sh>, or Playwright's own); it says which.
//   6. the viewport line is in the page once; ?layout shows the readout
//   7. job 3: netKeepIpad on made-up games (the whole log-in on the class link: server_class_link_login_test.js)
//   9. [124.3] saves sent together on a slow network (0.7 s each): saved one after another, and no "Your Commander changed your game."
//   8. pictures: 1180x745, 820x1180 and iPhone 13, before and after logging in, and after turning
// Run: node checks/server_login_first_test.js        Pictures go to $SHOTS (default: the system's temp folder, gmq_login_shots/)
const pw = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqlogin-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9800 + Math.floor(Math.random() * 90), URL = `http://127.0.0.1:${PORT}`;
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'gmq_login_shots'); fs.mkdirSync(SHOTS, { recursive: true });
const bad = [], errs = [], notes = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), TEXT = fs.readFileSync(GAME, 'utf8');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.writeFileSync(path.join(WEB, 'play.html'), TEXT); fs.writeFileSync(path.join(WEB, 'kis_station_sketch.html'), TEXT);      /* the second: the class link's way, no server */
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const api = () => { let c = ''; return async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: c }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) c = sc.split(';')[0]; const j = await r.json().catch(() => ({})); j.status = r.status; return j; }; };
ok((TEXT.match(/<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">/g) || []).length === 1, 'the page has its viewport line, once');
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore' }); await new Promise(r => setTimeout(r, 900));
  const b = await pw.chromium.launch(); let wk = null;
  try {
    const T = api(); await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; await T({ action: 't_set', class: CODE, names: 'auto', show: 'ship', battles: 'swap' });
    const dev = async (browser, opts, url, route) => { const ctx = await browser.newContext(Object.assign({ hasTouch: true }, opts)); const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[1349]|Failed to load resource|ERR_FAILED/.test(m.text())) errs.push(m.text()); });
      await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
      if (route) await route(p); await p.goto(URL + (url || '/play.html')); await p.waitForTimeout(1100); return p; };
    const login = async (p, name, pin) => { await p.fill('#lc', CODE); await p.fill('#ln', name); await p.fill('#lp', pin); await p.click('#try'); await p.waitForTimeout(2600); };
    const st = p => p.evaluate(() => ({ on: NET.on, gate: NETGATE.on, wait: document.body.classList.contains('netwait'), w: widget && widget.kind, faces: !!document.getElementById('cadpick'), mode: S.mode, beat: S.beat, cadet: S.cadet || 0, asked: !!S.cadetAsked,
      toy: $('toy').hidden ? '' : $('toy').innerText.replace(/\s+/g, ' ').slice(0, 160), veil: getComputedStyle($('netveil')).display, said: lines.map(l => l.text || '').join(' | ').slice(-300) }));
    const lay = p => p.evaluate(() => { const r = e => { const x = document.querySelector(e); if (!x) return null; const b = x.getBoundingClientRect(); return { x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), r: Math.round(b.right), b: Math.round(b.bottom) }; };
      return { W: innerWidth, H: innerHeight, full: document.body.classList.contains('full'), col: document.body.classList.contains('sidecol'), desk: document.body.classList.contains('desk'), con: r('.console'), side: r('#side'), stage: r('.stage'), bar: r('#netbar'), cmd: r('#cmd'), docH: document.documentElement.scrollHeight, docW: document.documentElement.scrollWidth }; });
    const vis = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return false; const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(e).visibility !== 'hidden'; }, sel);

    // ---- 1. log in first (Marc's fault: a tap on a face started the story without logging in)
    const A = await dev(b, { viewport: { width: 820, height: 1180 } });
    let a = await st(A);
    ok(a.w === 'login' && /Who is flying today\?/.test(a.toy) && a.gate && a.wait && a.veil === 'block', 'a server page opens on the log-in, with the veil on the picture', a);
    ok(!a.faces && !a.asked && a.beat === 0 && a.mode === 'intro' && !a.on, 'no cadet faces and no story before the log-in', a);
    await A.screenshot({ path: path.join(SHOTS, 'login_820x1180_before.png') });
    const top = await A.evaluate(() => { const b = document.querySelector('.stage').getBoundingClientRect(); const e = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return e && e.id; });
    ok(top === 'netveil', 'the veil is on top of the picture: it takes every tap', top);
    for (const id of ['#cmd', '#wbtn', '#verbs', '#menu', '#bag']) ok(!(await vis(A, id)), `before the log-in, ${id} cannot be seen or tapped`);
    const sb = (await lay(A)).stage;
    for (const [fx, fy] of [[.2, .45], [.4, .45], [.6, .45], [.8, .45], [.3, .75], [.5, .2]]) { await A.mouse.click(sb.x + sb.w * fx, sb.y + sb.h * fy); await A.touchscreen.tap(sb.x + sb.w * fx, sb.y + sb.h * fy); }      /* where the faces sat */
    await A.evaluate(() => { act('look'); act('skip'); act('next'); $('cmd').value = 'go north'; try { $('say').requestSubmit(); } catch (e) { sayGo(); } });
    await A.keyboard.press('Enter'); await A.keyboard.press('Space'); await A.waitForTimeout(500);
    await A.evaluate(() => { try { tPick(true, introPanel); } catch (e) {} });      /* even a call from the game's own code waits for the log-in */
    a = await st(A);
    ok(a.w === 'login' && !a.on && !a.faces && a.beat === 0 && !/1 of 7/i.test(a.toy) && a.gate, 'taps on the picture, typed words and Enter change nothing: the log-in stays, no story starts', a);
    await login(A, 'Nova', '1357'); a = await st(A);
    ok(a.on && !a.gate && !a.wait && a.veil === 'none' && a.faces && a.w === 'tpick', 'after the log-in: the veil goes, and the cadet\'s faces come', a);
    await A.screenshot({ path: path.join(SHOTS, 'login_820x1180_after.png') });
    await A.click('#cadpick [data-cad="3"]'); await A.waitForTimeout(500); a = await st(A);
    ok(a.cadet === 3 && /1 of 7/i.test(a.toy) && a.on, 'then a face, and then the story (1 of 7), logged in', a);

    // ---- 3. "Please log in again" in the middle of the game
    await A.evaluate(() => { try { localStorage.removeItem('gmq-net-session'); } catch (e) {} }); await A.context().clearCookies();
    await A.evaluate(() => netPush(true)); await A.waitForTimeout(900); a = await st(A);
    ok(a.w === 'login' && a.gate && a.wait && !a.on, '"Please log in again" shuts the gate again', a);
    const beat0 = a.beat; await A.evaluate(() => act('next')); const sb2 = (await lay(A)).stage; await A.mouse.click(sb2.x + sb2.w / 2, sb2.y + sb2.h / 2); await A.waitForTimeout(300);
    ok((await st(A)).beat === beat0 && (await st(A)).w === 'login', 'and nothing behind it moves');
    await A.fill('#lc', CODE); await A.fill('#ln', 'Nova'); await A.fill('#lp', '1357'); await A.screenshot({ path: path.join(SHOTS, 'login_again_820x1180.png') });
    const cover = await A.evaluate(() => { const b = $('try').getBoundingClientRect(), e = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return e === $('try') || $('try').contains(e) ? '' : (e && (e.id || e.className || e.tagName)) + ' / pad ' + ($('pad').hidden ? 'hidden' : 'shown'); });
    ok(!cover, 'logging in again: the Start button can be tapped (nothing on top of it)', cover);
    await A.evaluate(() => $('try').click()); await A.waitForTimeout(2600); a = await st(A); ok(a.on && !a.gate && !a.wait, 'logging in again opens it', a);

    // ---- 2. a slow server, and no server
    const slow = await dev(b, { viewport: { width: 1180, height: 745 } }, '/play.html', p => p.route('**/gmq-world-api.php', async r => { await new Promise(go => setTimeout(go, 2500)); await r.continue(); }));
    let s2 = await st(slow); ok(s2.w === 'netwait' && /Getting your game ready/.test(s2.toy) && s2.gate && s2.veil === 'block' && !s2.faces, 'a slow server: "Getting your game ready…" and the veil, nothing starts', s2);
    await slow.waitForTimeout(2400); s2 = await st(slow); ok(s2.w === 'login' && s2.gate, 'then the log-in, when the server answers', s2);
    await slow.close();
    const none = await dev(b, { viewport: { width: 1180, height: 745 } }, '/play.html', p => p.route('**/gmq-world-api.php', r => r.abort()));
    const s3 = await st(none); ok(!s3.gate && !s3.wait && s3.faces && s3.w === 'tpick' && !s3.on, 'no server answers: the game starts on the device, as before', s3); await none.close();

    // ---- 4. the class link: no server, no change
    const C = await dev(b, { viewport: { width: 1180, height: 745 } }, '/kis_station_sketch.html'); const c = await st(C);
    ok(!c.gate && !c.wait && c.veil === 'none' && c.faces && c.w === 'tpick', 'the class link (no server) starts at once, with the faces, no veil', c);
    await C.screenshot({ path: path.join(SHOTS, 'classlink_1180x745.png') }); await C.close();

    // ---- 5. turning the iPad (Chromium; WebKit below)
    const turn = async (browser, tag, mobile) => { const P = await dev(browser, { viewport: { width: 820, height: 1110 }, isMobile: !!mobile }, '/play.html?layout'); const name = { Chromium: 'Lyra', WebKit: 'Vega' }[tag.split(' ')[0]] + (mobile ? 'm' : '');
      await login(P, name, '2468'); await P.evaluate(() => { if (document.getElementById('cadpick')) document.querySelector('#cadpick [data-cad="2"]').click(); }); await P.waitForTimeout(300); await P.evaluate(() => { skipIntro(); }); await P.waitForTimeout(600);
      let L = await lay(P); ok(!L.col && L.desk && L.side.y >= L.con.b - 2 && L.docH <= L.H + 1 && L.bar.h > 0, `${tag}: upright, logged in: the desk under the picture, the page fits`, L);
      await P.screenshot({ path: path.join(SHOTS, `turn_${tag.replace(/\W+/g, '_')}_1_upright.png`) });
      await P.setViewportSize({ width: 1180, height: 740 }); await P.evaluate(() => window.dispatchEvent(new Event('orientationchange'))); await P.waitForTimeout(1200); L = await lay(P);
      ok(L.col && (L.full ? L.con.w >= L.W - 60 : L.side.x >= L.con.r) && L.con.h >= 600 && L.stage.h >= 480 && L.docH <= L.H + 1 && L.docW <= L.W + 1, `${tag}: turned sideways: the picture at full height (version 125: the full picture, the panel over its right side), the page no taller than the screen`, L);
      ok(L.cmd && L.cmd.x >= L.W / 2 && L.cmd.y < L.stage.y + L.stage.h - 100, `${tag}: sideways, the typing box is on the right (the open ☰ panel), not under the picture`, L.cmd);
      const li = await P.evaluate(() => (document.getElementById('layoutinfo') || {}).textContent || ''); ok(/1180 x 740\s+sideways/.test(li) && /picture left, desk right|full picture, menu open/.test(li), `${tag}: ?layout shows the sizes and the layout chosen`, li);
      await P.screenshot({ path: path.join(SHOTS, `turn_${tag.replace(/\W+/g, '_')}_2_sideways.png`) });
      await P.setViewportSize({ width: 820, height: 1110 }); await P.evaluate(() => window.dispatchEvent(new Event('orientationchange'))); await P.waitForTimeout(1200); L = await lay(P);
      ok(!L.col && L.side.y >= L.con.b - 2 && L.docH <= L.H + 1, `${tag}: turned back upright: the desk under the picture again, the page fits`, L);
      await P.screenshot({ path: path.join(SHOTS, `turn_${tag.replace(/\W+/g, '_')}_3_upright_again.png`) }); await P.close(); };
    await turn(b, 'Chromium'); await turn(b, 'Chromium phone-mode', true);
    try { wk = await pw.webkit.launch(process.env.GMQ_WEBKIT ? { executablePath: process.env.GMQ_WEBKIT } : {}); } catch (e) { notes.push('WebKit did not run here, so the turning test ran in Chromium only (' + e.message.split('\n')[0].slice(0, 120) + ')'); }
    if (wk) { await turn(wk, 'WebKit'); await turn(wk, 'WebKit phone-mode', true); notes.push('the turning test also ran in WebKit'); }

    // ---- 8. pictures: 1180x745 and iPhone 13, before and after
    const I = await dev(b, { viewport: { width: 1180, height: 745 } }); await I.screenshot({ path: path.join(SHOTS, 'login_1180x745_before.png') });
    let L = await lay(I); ok(L.col && L.docH <= L.H + 1, 'sideways before the log-in: the two columns, the page fits', L);
    await login(I, 'Orbit', '8642'); await I.screenshot({ path: path.join(SHOTS, 'login_1180x745_after.png') }); L = await lay(I); ok(L.col && L.docH <= L.H + 1 && L.bar.h > 0, 'sideways after the log-in, with the "Flying as" bar: the page still fits', L);
    const ph = pw.devices['iPhone 13']; const F = await dev(b, { viewport: ph.viewport, userAgent: ph.userAgent, deviceScaleFactor: ph.deviceScaleFactor, isMobile: true });
    const f = await st(F); ok(f.w === 'login' && f.gate && !f.faces, 'iPhone 13: the log-in first too', f); L = await lay(F); ok(L.W === ph.viewport.width && L.docW <= L.W + 1, 'iPhone 13: the page is the phone\'s own width (the viewport line), nothing sideways to scroll', L);
    await F.screenshot({ path: path.join(SHOTS, 'login_iphone13_before.png') }); await login(F, 'Nova', '1357'); await F.screenshot({ path: path.join(SHOTS, 'login_iphone13_after.png') }); ok((await st(F)).on, 'iPhone 13: logged in');

    // ---- 7. job 3: when the iPad's game is kept although the cadet logged in before (played end to end in server_class_link_login_test.js)
    const k = await I.evaluate(() => { const g = (c, d) => ({ cards: Array.from({ length: c }, () => ({ id: 'x' })), done: Object.fromEntries(Array.from({ length: d }, (_, i) => ['t' + i, true])), packSeed: 5 }), R = (st, more) => Object.assign({ first: false, bring: true, state: st }, more);
      return [netKeepIpad(R(g(0, 0)), g(3, 2)), netKeepIpad(R(null), g(0, 1)), netKeepIpad(R(g(1, 0)), g(5, 5)), netKeepIpad(R(g(0, 1)), g(5, 5)),
        netKeepIpad(R(g(0, 0)), g(0, 0)), netKeepIpad(R(null, { first: true }), g(3, 3)), netKeepIpad(R(g(0, 0)), null), netKeepIpad(null, g(1, 1)),
        netKeepIpad(R(g(0, 0), { bring: false }), g(3, 3)), netKeepIpad(R(g(0, 0), { bring: undefined }), g(3, 3)), /netKeepIpad/.test(netFirst.toString())]; });
    ok(JSON.stringify(k) === JSON.stringify([true, true, false, false, false, false, false, false, false, false, true]), 'netKeepIpad: the iPad\'s game only when the server\'s has no cards and no tasks, the iPad\'s has some, and the server says it may (bring); wired into netFirst', k);
    // ---- 9. [124.3] saves sent together on a slow network: no "Your Commander changed your game." for a new cadet (the main thread, 3 December)
    const R = await dev(b, { viewport: { width: 390, height: 664 }, isMobile: true }, '/play.html', p => p.route('**/gmq-world-api.php', async r => { await new Promise(go => setTimeout(go, 700)); await r.continue(); }));
    await R.waitForTimeout(1500); await login(R, 'Pip', '2468'); await R.waitForTimeout(1500);
    await R.evaluate(() => { netPush(); netPush(true); netPush(true); if (document.getElementById('cadpick')) document.querySelector('#cadpick [data-cad="4"]').click(); netPush(true); }); await R.waitForTimeout(6000);
    const rr = await R.evaluate(() => ({ on: NET.on, st: $('netstate').textContent, said: lines.map(l => l.text || '').join(' | '), rev: NET.rev, cadet: S.cadet }));
    ok(rr.on && rr.st === 'saved' && !/Commander changed/.test(rr.said) && rr.cadet === 4, 'saves sent together on a slow network: all saved, one after another; no "Your Commander changed your game."', rr);
    await R.close();
    ok(!errs.length, 'no page errors', errs.slice(0, 5));
  } catch (e) { bad.push('the test stopped: ' + e.message.split('\n')[0] + ' at ' + ((e.stack || '').match(/server_login_first_test.js:\d+/g) || []).join(' ')); }
  await b.close(); if (wk) await wk.close(); srv.kill(); fs.rmSync(TMP, { recursive: true, force: true });
  notes.forEach(n => console.log('  NOTE', n)); console.log('  pictures in', SHOTS);
  for (const t of bad) console.log('  PROBLEM', t); console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

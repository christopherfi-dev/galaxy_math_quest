// Version 112, the last fixes (found by the server day-1 thread and the main thread's review):
//   1. a new cadet who taps Skip on the story still gets the ship-name picker, and the game saves to the server at once
//   2. after the name: "To battle a classmate, go to the Launch Bay and tap the training screen. Or type: battle." (once a session)
//   3. typed "battle" from the docking bay: the cadet walks to the training screen, and it lights up with "Battle a classmate";
//      typed again next to it: it lights up at once; "go to battle" does the same
//   4. without the server, no line about classmates
//   5. the server thread's 11 wiring changes are all still in the game (apply.js finds every one)
//   7. a note to read at log-in ("Your Commander changed your game.") stays on screen; the picker opens once it is read (found by the server day-1 thread)
//   6. a name from the server (the teacher's "names: auto") closes a picker that is open (found by server_wiring_test.js)
// Made-up cadets only, with the real PHP server. Run: node checks/battle_way_test.js [game file]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), G = path.resolve(process.argv[2] || path.join(ROOT, 'prototypes', 'kis_station_sketch.html')), bad = [];
const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (!ok && x !== undefined ? ': ' + String(x).slice(0, 300) : '')); if (!ok) bad.push(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const wired = require(path.join(ROOT, 'engines', 'gmq-world', 'wiring', 'apply.js'))(fs.readFileSync(G, 'utf8'));
  want('5. the 11 wiring changes are all in the game', !wired.bad.length && wired.already === 11, wired.bad.join(' | ') || wired.already);
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqway-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9700 + Math.floor(Math.random() * 90), URL = `http://127.0.0.1:${PORT}`;
  fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(G, path.join(WEB, 'play.html'));
  fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`); execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore' }); await sleep(900); const b = await chromium.launch();
  let tc = ''; const T = async body => { const q = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = q.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return q.json(); };
  const said = p => p.evaluate(() => lines.map(l => l.text || '').join(' | '));
  const type = async (p, t) => { await p.evaluate(() => readOk(true)); await p.fill('#cmd', t);      /* the reading pane read through first, as a child does */
    await p.press('#cmd', 'Enter'); };
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    for (const [name, w, h] of [['ipad', 1180, 745], ['phone', 390, 844]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; });
      await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
      const cadet = 'Comet' + name.length; await p.fill('#lc', CODE); await p.fill('#ln', cadet); await p.fill('#lp', '2468'); await p.click('#try');
      await p.waitForFunction(() => NET.on, null, { timeout: 15000 }); await sleep(1200);
      const vis = await p.evaluate(() => { const s = $('skipintro'); return !!s && s.offsetParent !== null; });
      if (!vis) await p.evaluate(() => { S.mode = 'intro'; S.beat = 0; save(); location.reload(); }).catch(() => {}), await sleep(1500);
      if (await p.locator('#cadpick').count()) { await p.click('#cadpick [data-cad="1"]'); await sleep(300); }      /* [v114] a new game picks its cadet first */
      await p.click('#skipintro'); await sleep(900);
      if (await p.locator('#cadpick').count()) { await p.click('#cadpick [data-cad="1"]'); await sleep(600); }      /* [v114] or Skip asks for the cadet first */
      want(name + ': 1. Skip on the story: the ship-name picker opens', await p.evaluate(() => widget && widget.kind === 'shippick'));
      const row = (await T({ action: 't_class', class: CODE })).cadets.find(c => c.name === cadet) || {};
      want(name + ': 1. the game reached the server at once (the Desk has the cadet)', !!row.name, JSON.stringify(row).slice(0, 200));
      await p.click('#toy [data-ship="0"]'); await sleep(400);
      const s1 = await said(p), tip = 'To battle a classmate, go to the Launch Bay and tap the training screen. Or type: battle.';
      want(name + ': 2. after the name: where to battle', s1.endsWith(tip), s1.slice(-300));
      await p.reload(); await p.waitForFunction(() => NET.on, null, { timeout: 15000 }); await sleep(1500);
      want(name + ': 2. said once a session (not again after a reload)', (await said(p)).split(tip).length - 1 === 0, (await said(p)).slice(-300));
      await p.evaluate(() => { closeToy(); S.room = 'dock'; save(); draw && draw(); }).catch(() => {}); await sleep(200);
      await type(p, 'battle'); await sleep(200);
      want(name + ': 3. typed "battle": "You walk to the training screen in the Launch Bay."', /You walk to the training screen in the Launch Bay\./.test(await said(p)));
      const lit = await p.waitForFunction(() => document.getElementById('trylive'), null, { timeout: 20000 }).then(() => true, () => false);
      want(name + ': 3. it walks there and the screen lights up, with "Battle a classmate"', lit && await p.evaluate(() => S.room === 'launch'));
      await p.evaluate(() => { closeToy(); readOk(true); }); await sleep(200); await type(p, 'go to battle'); await sleep(300);
      want(name + ': 3. next to it, "go to battle" lights it at once', await p.evaluate(() => !!document.getElementById('trylive')) && /The training screen lights up\.$/.test(await said(p)));
      want(name + ': no page error', !errs.length, errs.join(' | '));
      await ctx.close();
    }
    { // 7. a cadet with no ship name; the Desk brought back an older copy: "Your Commander changed your game." is read before the picker opens over it
      const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }), p = await ctx.newPage(); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; });
      await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
      await p.fill('#lc', CODE); await p.fill('#ln', 'Nebula'); await p.fill('#lp', '2468'); await p.click('#try'); await p.waitForFunction(() => NET.on, null, { timeout: 15000 }); await sleep(1200);
      await p.evaluate(() => { skipIntro(); closeToy(); readOk(true); S.storyTold = true; S.ship = ''; save(); netPush(true); sessionStorage.setItem('gmq-net-note', 'Your Commander changed your game.'); }); await sleep(900);
      await p.reload(); await p.waitForFunction(() => NET.on, null, { timeout: 15000 }); await sleep(1600);
      const n1 = await p.evaluate(() => ({ read: READ.open, card: $('card').hidden ? '' : $('card').innerText, w: widget && widget.kind, ship: S.ship }));
      want('7. "Your Commander changed your game." is on screen, and no picker over it', n1.read && /Your Commander changed your game\./.test(n1.card) && n1.w !== 'shippick' && !n1.ship, JSON.stringify(n1));
      await p.evaluate(() => { let k = 0; while (READ.open && k++ < 20) readOk(); });
      want('7. once it is read, the picker opens', await p.waitForFunction(() => widget && widget.kind === 'shippick', null, { timeout: 5000 }).then(() => true, () => false));
      await ctx.close(); }
    const p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(); await p.goto('file://' + G); await sleep(500);
    const r = await p.evaluate(() => { skipIntro(); battleTip(); return lines.map(l => l.text || '').join(' | '); });
    want('4. without the server, no line about classmates', !/classmate/.test(r), r.slice(-200));
    const q = await p.evaluate(async () => { S.ship = ''; save(); closeToy(); await shipPicker('login', ''); const open = widget && widget.kind === 'shippick';
      netShip({ name: 'Calm Lark', status: 'ok' }); return { open, after: widget ? widget.kind : null, ship: S.ship, last: lines.slice(-1)[0].text }; });
    want('6. the server gives a name while the picker is open: the picker closes, and the name is said', q.open && q.after === null && q.ship === 'Calm Lark' && q.last === 'The name Calm Lark is painted on your hull.', JSON.stringify(q));
  } catch (e) { want('the test ran to the end', false, e.stack); }
  finally { srv.kill(); await b.close(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

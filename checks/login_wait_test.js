// Version 112: "Logging you in…" on the log-in screen (the builder's queue, job 6). A slow school network is played by holding each join for 1.5 seconds.
//   - a tap on Start: the button says "Logging you in…" and cannot be tapped again; one join reaches the server, however many taps
//   - a wrong secret number: Start comes back, with the server's words; the number box is emptied
//   - the right one: the game opens
// Made-up cadets only, with the real PHP server. Run: node checks/login_wait_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = process.argv[2], bad = []; const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (!ok && x !== undefined ? ': ' + String(x).slice(0, 300) : '')); if (!ok) bad.push(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqlogin-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9900 + Math.floor(Math.random() * 90), URL = `http://127.0.0.1:${PORT}`;
  fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), path.join(WEB, 'play.html'));
  fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`); execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore' }); await sleep(900); const b = await chromium.launch();
  let tc = ''; const T = async body => { const q = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = q.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return q.json(); };
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      let joins = 0; await p.route('**/gmq-world-api.php', async route => { const body = route.request().postData() || ''; if (/"action":"join"/.test(body)) { joins++; await sleep(1500); } route.continue(); });
      await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; });
      await p.goto(URL + '/play.html'); await p.waitForFunction(() => typeof widget !== 'undefined' && widget && widget.kind === 'login', null, { timeout: 10000 });      /* [11 December, the main thread] typeof guard: checked mid-load, widget is not yet defined (full run on 5d2ed64) */
      const cadet = 'Pixel' + name.length;
      await p.fill('#lc', CODE); await p.fill('#ln', cadet); await p.fill('#lp', '1357'); await p.click('#try'); await sleep(1500);      /* the cadet is made with 1357 */
      await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });      /* [126.2, the main thread] the game reloads after a join: checked mid-reload, NET is not yet defined (as the right-number check below) */ await p.click('#netout'); await p.waitForFunction(() => typeof widget !== 'undefined' && widget && widget.kind === 'login', null, { timeout: 15000 });      /* [11 December, the main thread] the same guard: logging out reloads the page (full run on 7a89e87) */ joins = 0;
      await p.fill('#lc', CODE); await p.fill('#ln', cadet); await p.fill('#lp', '2468'); await p.tap('#try'); await sleep(200);
      const s1 = await p.evaluate(() => ({ t: $('try').textContent, d: $('try').disabled, m: $('msg').textContent }));
      want(name + ': a tap on Start: "Logging you in…", and Start cannot be tapped again', s1.t === 'Logging you in…' && s1.d, JSON.stringify(s1));
      if (OUT) await p.screenshot({ path: path.join(OUT, `login112_${name}.png`) });
      await p.tap('#try', { force: true }).catch(() => {}); await p.evaluate(() => $('try').click()); await sleep(1800);
      const s2 = await p.evaluate(() => ({ t: $('try').textContent, d: $('try').disabled, m: $('msg').textContent, pin: $('lp').value }));
      want(name + ': one join, however many taps', joins === 1, joins);
      want(name + ': a wrong secret number: Start comes back, with the server\'s words, and the box is empty', s2.t === 'Start' && !s2.d && s2.m && !/Logging/.test(s2.m) && s2.pin === '', JSON.stringify(s2));
      await p.fill('#lp', '1357'); await p.tap('#try'); const opened = await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 }).then(() => true, () => false);
      want(name + ': the right number: the game opens', opened);
      want(name + ': no page error', !errs.length, errs.join(' | '));
      await ctx.close();
    }
  } catch (e) { want('the test ran to the end', false, e.stack); }
  finally { srv.kill(); await b.close(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

// Marc's steps (engines/gmq-world/READ_ME_FIRST.md), done on this machine with the zip itself. It never touches Marc's site.
// Step 2: unzip in a pretend web root (/var/www/html, as the steps of 28 November say). Step 3: a data folder beside it. Step 4: copy config.sample.php and make the two changes
// exactly as the steps say. Step 5: the server check. Step 6: the setup word. Step 7: a class. Step 8: made-up cadets play every try of step 8 (8.1 to 8.6) on the game in the zip,
// as the steps word them for version 110 on (the box "Your game is open on another iPad", Bring it here, the Desk's buttons). Also: the zip holds no settings file, no saved games, and no key.
// Run: node checks/server_zip_test.js      (build the zip first: sh engines/gmq-world/build_test_folder.sh)
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), ZIP = path.join(ROOT, 'engines', 'gmq-world', 'GMQ_Server_Test_Folder.zip');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqzip-')), HTML = path.join(TMP, 'var', 'www', 'html'), ENG = HTML, DATA = path.join(TMP, 'var', 'www', 'gmq-test-data'), PORT = 9990 + Math.floor(Math.random() * 9);
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 300) : '')); };
(async () => {
  let srv, b;
  try {
    ok(fs.existsSync(ZIP), 'the zip is built'); fs.mkdirSync(ENG, { recursive: true });
    const list = execFileSync('unzip', ['-Z1', ZIP]).toString().split('\n').filter(Boolean);
    ok(!list.some(f => /config\.php$|\/data\/|\.log$|teacher\.json|salt\.txt/.test(f)), 'the zip holds no settings file and no saved games', list);
    ok(['gmq-test/play.html', 'gmq-test/teacher.html', 'gmq-test/index.html', 'gmq-test/READ_ME_FIRST.md', 'gmq-test/api/gmq-world-api.php', 'gmq-test/api/gmq-world-cards.php', 'gmq-test/api/config.sample.php', 'gmq-test/api/constraints/gmq-world.txt', 'gmq-test/api/gmq-world-cardlist.php', 'gmq-test/api/gmq-world-shipnames.php', 'gmq-test/api/shipnames.json', 'gmq-test/api/gmq-world-count.php', 'gmq-test/api/gmq-world-live.php', 'gmq-test/api/gmq-world-near.php', 'gmq-test/api/cards.json', 'gmq-test/cards-test.html', 'gmq-test/battle-piece.js'].every(f => list.includes(f)), 'the zip holds every file the steps name', list);
    // the zip carries copies of other threads' files; an old copy would be uploaded without anyone knowing
    const inZip = f => execFileSync('unzip', ['-p', ZIP, f], { maxBuffer: 512 * 1024 * 1024 }).toString('latin1');
    const piece = execFileSync('sh', [path.join(ROOT, 'engines', 'gmq-world', 'battle_piece.sh'), path.join(ROOT, 'docs', 'battle', 'own.html')], { maxBuffer: 64 * 1024 * 1024 }).toString('latin1');
    const fresh = [['gmq-test/play.html', fs.readFileSync(path.join(ROOT, 'docs', 'index.html'), 'latin1').replace(/\n?<meta name="gmq-api"[^>]*>/, ''), 'the class link (docs/index.html, without its gmq-api line: the zip never carries Marc\'s address)'], ['gmq-test/api/cards.json', fs.readFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), 'latin1'), 'the card list (docs/battle/cards.json)'],
      ['gmq-test/battle-piece.js', piece, 'the battle piece (docs/battle/own.html)'], ['gmq-test/api/gmq-world-api.php', fs.readFileSync(path.join(ROOT, 'engines', 'gmq-world', 'server', 'api', 'gmq-world-api.php'), 'latin1'), 'the server']]
      .concat(['api/gmq-world-cards.php', 'api/gmq-world-cardlist.php', 'api/gmq-world-shipnames.php', 'api/shipnames.json', 'api/gmq-world-count.php', 'api/gmq-world-live.php', 'api/gmq-world-near.php', 'teacher.html', 'cards-test.html'].map(f => ['gmq-test/' + f, fs.readFileSync(path.join(ROOT, 'engines', 'gmq-world', 'server', f), 'latin1'), 'the server file ' + f]));
    ok(!/<meta name="gmq-api"/.test(inZip('gmq-test/play.html')), 'the zip\'s play.html carries no gmq-api line (no server address)');
    { const txt = list.filter(f => /\.(html|js|php|json|md|txt)$/.test(f)), hit = txt.filter(f => /<meta name="gmq-api"/.test(inZip(f)));      /* [0.4.5.1] no file in the zip holds a server line; only file names are printed, never the line */
      ok(!hit.length, '0.4.5.1: no file in the zip holds a gmq-api server line', hit);
      ok(/VERSION = '0\.4\.5'/.test(inZip('gmq-test/api/gmq-world-api.php')), '0.4.5.1: the zip holds server 0.4.5'); }
    for (const [f, want, what] of fresh) ok(inZip(f) === want, `the zip carries the newest copy of ${what}: if not, run sh engines/gmq-world/build_test_folder.sh`);
    const all = execFileSync('unzip', ['-p', ZIP, '-x', 'gmq-test/rooms/*'], { maxBuffer: 64 * 1024 * 1024 }).toString('latin1'); ok(!/sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|BEGIN (RSA|OPENSSH) PRIVATE/.test(all), 'no key of any kind is in the zip');
    // step 2
    execFileSync('unzip', ['-q', ZIP, '-d', ENG]); ok(fs.existsSync(path.join(ENG, 'gmq-test', 'play.html')), 'step 2: unzipping gives the folder gmq-test');
    { const RI = path.join(ENG, 'gmq-test', 'rooms', 'img'), n = fs.existsSync(RI) ? fs.readdirSync(RI).length : 0; ok(n > 100 && fs.existsSync(path.join(RI, 'cadet_1_front.webp')) && fs.existsSync(path.join(RI, 'cadet_1_front.png')), 'step 2 [113 on]: the room pictures are in gmq-test/rooms/img, webp and png', n); }
    // step 3
    fs.mkdirSync(DATA, { recursive: true });
    // step 4, word for word: copy, take away the two slashes before data_dir, put a word in setup_code
    const api = path.join(ENG, 'gmq-test', 'api'); fs.copyFileSync(path.join(api, 'config.sample.php'), path.join(api, 'config.php'));
    let cfg = fs.readFileSync(path.join(api, 'config.php'), 'utf8');
    ok(cfg.includes("// 'data_dir' => '/var/www/gmq-test-data',") && cfg.includes("'setup_code' => '',"), 'step 4: the two lines are in the file exactly as the steps quote them');
    cfg = cfg.replace("// 'data_dir' => '/var/www/gmq-test-data',", "'data_dir' => '/var/www/gmq-test-data',").replace("'setup_code' => '',", "'setup_code' => 'pretend-setup-word',");
    cfg = cfg.replace("'/var/www/gmq-test-data'", JSON.stringify(DATA).replace(/"/g, "'"));          /* the same folder, in this machine's pretend /var/www */
    fs.writeFileSync(path.join(api, 'config.php'), cfg); execFileSync('php', ['-l', path.join(api, 'config.php')]);
    srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', HTML], { stdio: 'ignore' }); await new Promise(r => setTimeout(r, 900));
    const BASE = `http://127.0.0.1:${PORT}/gmq-test`;
    // step 5
    b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '/'); ok(/Sketch version \d+/.test(await p.textContent('#gamever')), 'the front page says which game version is inside', await p.textContent('#gamever'));
    await p.goto(BASE + '/teacher.html'); await p.waitForTimeout(1000); const checks = await p.textContent('#checks');
    ok(new RegExp('The card list is there: ' + (() => { const CJ = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'docs', 'battle', 'cards.json'), 'utf8')); return CJ.cards.length + CJ.parts.length + CJ.upgrades.length; })() + ' cards').test(checks), 'step 5: the card list is in the folder', checks);
    ok(/Saved games can be written/.test(checks) && /outside the web folder/.test(checks) && /config\.php is there/.test(checks) && /A log in lasts 10 hours/.test(checks), 'step 5: the server check is green', checks);
    ok(!/✗/.test(checks), 'step 5: no red line', checks);
    // step 6
    await p.fill('#sw', 'pretend-setup-word'); await p.fill('#np1', 'pretend-teacher-1'); await p.fill('#np2', 'pretend-teacher-1'); await p.click('#setupform button'); await p.waitForTimeout(800);
    ok(await p.isVisible('#classes'), 'step 6: the setup word sets the teacher password');
    // step 7
    await p.fill('#newname', 'Test'); await p.click('#newclass button'); await p.waitForTimeout(700); const CODE = (await p.textContent('#classcode')).trim(); ok(/^[A-Z2-9]{5}$/.test(CODE), 'step 7: a class code', CODE);
    // step 8.1
    const dev = async (w, h) => { const q = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: true })).newPage(); q.on('pageerror', e => errs.push(e.message));
      await q.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-hazards', 'gmq-flyin', 'gmq-rats'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } catch (e) {} });
      await q.goto(BASE + '/play.html'); await q.waitForTimeout(900); return q; };
    const login = async (q, name, pin) => { await q.fill('#lc', CODE); await q.fill('#ln', name); await q.fill('#lp', pin); await q.click('#try'); await q.waitForTimeout(1300); };
    const ipad = await dev(820, 1180); ok(await ipad.evaluate(() => NET.found && widget && widget.kind === 'login'), 'step 8: play.html finds the server and asks who is flying');
    await login(ipad, 'Nova', '1357'); await ipad.evaluate(() => { skipIntro(); S.secrets.push('wrench'); save(); netPush(true); }); await ipad.waitForTimeout(800);
    ok((await ipad.textContent('#netstate')) === 'saved', 'step 8.1: the game is saved to the server');
    const phone = await dev(390, 760); await login(phone, 'Nova', '1357'); ok(await phone.evaluate(() => S.secrets.includes('wrench')), 'step 8.1: the game arrives on the phone');
    // step 8.2 to 8.6, played as the steps say, on the game in the zip (version 108 on: the server's 11 changes are in it)
    p.on('dialog', d => d.type() === 'prompt' ? d.accept('2468') : d.accept());      /* the Desk asks before it clears, brings back, or gives a new number */
    const act = async q => { await q.evaluate(() => { save(); netPush(true); }); await q.waitForTimeout(900); };      /* "do something": every move saves */
    const say = async (q, t) => { if (!(await q.isVisible('#cmd'))) { const later = q.locator('button:visible', { hasText: /^Later$/ }); if (await later.count()) { await later.first().click(); await q.waitForTimeout(500); } for (let i = 0; i < 6; i++) { const okb = q.locator('button:visible', { hasText: /^(OK|Read…)$/ }); if (!(await okb.count())) break; await okb.first().click(); await q.waitForTimeout(600); } }      /* [112] the ship-name picker opens after the intro; Later closes it */
      await q.fill('#cmd', t); await q.press('#cmd', 'Enter'); await q.waitForTimeout(700); return q.evaluate(() => lines.length ? lines[lines.length - 1].text || '' : ''); };
    const desk = () => p.evaluate(c => call({ action: 't_class', class: c }), CODE), row = async id => ((await desk()).cadets || []).find(c => c.id === id) || {};
    await phone.evaluate(() => { S.secrets.push('fruit'); }); await act(phone);
    await ipad.evaluate(() => { S.secrets.push('older'); }); await act(ipad);
    const box = await ipad.evaluate(() => ({ kind: widget && widget.kind, text: $('toy').innerText, bar: $('netstate').textContent }));
    ok(box.kind === 'moved' && /Your game is open on another iPad/.test(box.text) && /Bring it here/.test(box.text) && box.bar === 'not saving here', 'step 8.2: the iPad says "Your game is open on another iPad" and stops saving', box);
    ok((await row('nova')).summary.secrets === 2, 'step 8.2: the iPad did not write its older game over the phone\'s');
    await ipad.click('#try'); await ipad.waitForTimeout(2000);
    ok(await ipad.evaluate(() => S.secrets.includes('fruit') && !(widget && widget.kind === 'moved')), 'step 8.2: "Bring it here" brings the game to the iPad, with what was done on the phone');
    await act(phone); ok(await phone.evaluate(() => widget && widget.kind === 'moved'), 'step 8.2: now the phone says the same, as soon as something is done on it');
    const painted = await say(ipad, 'name ship swift comet'); ok(/You paint the name on the hull: Swift Comet/.test(painted) && await ipad.evaluate(() => S.ship === 'Swift Comet'), 'step 8.3 [server 0.4]: a ship name from the list is painted at once, with nothing to approve', painted);
    await p.click('#refresh'); await p.waitForTimeout(800); ok(/Swift Comet/.test(await p.textContent('#cadets')) && !(await p.$('button[data-a="yes"]')), 'step 8.3: the Desk shows the ship name, with no Approve button');
    const off = await ipad.evaluate(() => netCall({ action: 'name', ship: 'Comet' })); ok(off.status === 'refused' && off.offers.length === 3, 'step 8.3: a name that is not on the list is refused, and the server offers three from it', off);
    await phone.click('#netout'); await phone.waitForTimeout(1500); await login(phone, 'Orbit', '8642');
    ok(await phone.evaluate(() => NET.on && NET.name === 'Orbit' && !S.secrets.length), 'step 8.4: on the phone, Log out (from the box), then log in as Orbit: a new game');
    await phone.evaluate(() => { skipIntro(); S.secrets.push('moon'); }); await act(phone);
    await p.click('#refresh'); await p.waitForTimeout(800); const deskText = await p.textContent('body'); ok(/Nova/.test(deskText) && /Orbit/.test(deskText), 'step 8.4: both cadets show on the Desk');
    await p.click('button[data-a="game"][data-n="Orbit"]'); await p.waitForTimeout(900); ok(!(await row('orbit')).summary, 'step 8.5: Clear game clears Orbit\'s game');
    await p.click('#refresh'); await p.waitForTimeout(800); await p.click('button[data-a="copies"][data-n="Orbit"]'); await p.waitForTimeout(900);
    await p.locator('div.row', { hasText: 'before you cleared it' }).locator('button').first().click(); await p.waitForTimeout(900);
    ok(((await row('orbit')).summary || {}).secrets === 1, 'step 8.5: Older copies, Bring this back: the game is back on the server');
    await act(phone); await phone.waitForTimeout(2500);
    const picker = await phone.evaluate(() => widget && widget.kind === 'shippick'); if (picker) { await phone.locator('button:visible', { hasText: /^Later$/ }).first().click(); await phone.waitForTimeout(800); }      /* [112] a cadet with no ship name meets the picker first; the note shows after Later (reported to the builder) */
    console.log('  note: after the bring-back, the ship picker was open first: ' + picker);
    const back = await phone.evaluate(() => { const t = lines.map(l => l.text || ''), n = t.findIndex(x => /Your Commander changed your game/.test(x)), m = t.findIndex(x => /^Mission Control/.test(x));
      return { moon: S.secrets.includes('moon'), said: n, first: n >= 0 && (m < 0 || n < m), seen: /Your Commander changed your game/.test(document.body.innerText) }; });      /* version 109 on: the note comes first, before the place line and Mission Control's story, and is on the screen */
    ok(back.moon && back.first && back.seen, 'step 8.5: a move on Orbit\'s phone: the game is back, and the first thing it says, on the screen, is "Your Commander changed your game."', back);
    await ipad.click('#netout'); await ipad.waitForTimeout(1500);
    for (let i = 0; i < 5; i++) await login(ipad, 'Nova', '0000');
    await login(ipad, 'Nova', '1357'); const lockMsg = await ipad.textContent('#msg'); ok(/Too many wrong tries/.test(lockMsg), 'step 8.6: five wrong numbers lock Nova: even the right number is refused', lockMsg);
    await p.click('button[data-a="number"][data-id="nova"]'); await p.waitForTimeout(900); await login(ipad, 'Nova', '2468');
    ok(await ipad.evaluate(() => NET.on && S.secrets.includes('fruit') && S.ship === 'Swift Comet'), 'step 8.6: "New secret number" on the Desk lets Nova in again, with the game');
    const data = fs.readdirSync(DATA); ok(data.includes('students') && data.includes('sessions') && data.includes('teacher.json'), 'the saved games, log ins and the teacher password are all in the data folder', data);
    ok(!fs.existsSync(path.join(api, 'data')), 'nothing was saved inside the web folder');
  } finally { if (b) await b.close(); if (srv) srv.kill(); fs.rmSync(TMP, { recursive: true, force: true }); }
  for (const t of bad) console.log('  PROBLEM', t);
  console.log('page errors:', errs.length ? errs : 'none'); console.log('RESULT:', !bad.length && !errs.length ? 'PASS' : 'FAIL'); process.exit(!bad.length && !errs.length ? 0 : 1);
})().catch(e => { console.error('FAILED', e.stack); process.exit(1); });

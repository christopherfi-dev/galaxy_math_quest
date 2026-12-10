// [126.3, Marc 9 December: "do both"] The iPad remembers the class code and name of the last good log-in, so the next school day
// the child types only the secret number. The class link's way: the game on one site, the real PHP server on another ('allow_origin').
// On this machine only. Made-up cadets only (Nova, Orbit). "The next day" = the server's log-ins deleted.
//   1. a fresh iPad: empty boxes, the usual words
//   2. after Nova's log-in: the iPad keeps her class code and name (never the secret number)
//   3. the next day: the boxes hold her code and name, the secret number box is empty, "Welcome back, Nova"
//   4. a wrong secret number: refused, the code and name stay; the right one: Nova and her own game
//   5. another child types over the name: Orbit logs in, and the iPad now remembers Orbit
//   6. a refused log-in does not change what the iPad remembers
//   7. pictures of the form at iPad sideways, upright and a phone (scratch folder, for a look)
// Run: node checks/login_remember_test.js [game file]       (SHOTS=folder keeps the pictures)
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqrem-')), WEB = path.join(TMP, 'web'), PAGE = path.join(TMP, 'page'), DATA = path.join(TMP, 'data');
const PA = 9320 + Math.floor(Math.random() * 30), PB = PA + 60, ORIGIN = `http://localhost:${PA}`, API = `http://127.0.0.1:${PB}/api/gmq-world-api.php`;
const GAME = fs.readFileSync(process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), 'utf8');
const bad = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 300) : '')); };
const withMeta = html => { const i = html.indexOf('</title>') + '</title>'.length; return html.slice(0, i) + `\n<meta name="gmq-api" content="${API}">` + html.slice(i); };
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.mkdirSync(PAGE);
fs.writeFileSync(path.join(PAGE, 'index.html'), withMeta(GAME));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'allow_origin' => ${JSON.stringify(ORIGIN)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const nextDay = () => { const d = path.join(DATA, 'sessions'); for (const f of fs.readdirSync(d)) if (f.startsWith('sess_')) fs.rmSync(path.join(d, f)); };      /* every log-in gone, as after the 10 hours */
(async () => {
  const sa = spawn('php', ['-S', `localhost:${PA}`, '-t', PAGE], { stdio: 'ignore' }), sb = spawn('php', ['-S', `127.0.0.1:${PB}`, '-t', WEB], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 1000)); const b = await chromium.launch(); const errs = [];
  try {
    let tc = ''; const T = async body => { const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const ctx = await b.newContext({ viewport: { width: 1180, height: 745 } });
    await ctx.addInitScript(() => { window.GMQ_NO_PV = true; window.GMQ_NO_CARDPOP = true; try { ['gmq-hazards', 'gmq-flyin', 'gmq-rats'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } catch (e) {} });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    const form = () => p.evaluate(() => ({ login: !!(widget && widget.kind === 'login'), c: ($('lc') || {}).value, n: ($('ln') || {}).value, pin: ($('lp') || {}).value, q: ($('lq') || {}).textContent, msg: ($('msg') || {}).textContent, on: NET.on, name: $('netname').textContent }));
    const who = () => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('gmq-net-who') || 'null'); } catch (e) { return 'x'; } });
    const open = async () => { await p.goto(`${ORIGIN}/index.html`); await p.waitForTimeout(1500); };
    const go = async () => { await p.click('#try'); await p.waitForTimeout(2200); };
    // 1. a fresh iPad
    await open(); let f = await form();
    ok(f.login && f.c === '' && f.n === '' && f.pin === '' && f.q === 'Log in, and your own game comes with you.', '1. a fresh iPad: empty boxes and the usual words', f);
    ok((await who()) === null, '1. a fresh iPad remembers no one', await who());
    // 2. Nova logs in, plays a little
    await p.fill('#lc', CODE); await p.fill('#ln', 'Nova'); await p.fill('#lp', '1357'); await go(); f = await form();
    ok(f.on && f.name === 'Nova', '2. Nova is in', f);
    let w = await who(); ok(w && w.c === CODE && w.n === 'Nova' && Object.keys(w).length === 2, '2. the iPad keeps her class code and name, and nothing else (never the secret number)', w);
    await p.evaluate(() => { skipIntro(); S.secrets.push('wrench'); save(); netPush(true); }); await p.waitForTimeout(1200);
    await open(); f = await form(); ok(f.on && !f.login, '2. a reload the same day: still logged in, no form', f);
    // 3. the next day
    nextDay(); await open(); f = await form();
    ok(f.login && f.c === CODE && f.n === 'Nova' && f.pin === '', '3. the next day: her code and name are in the boxes, the secret number box is empty', f);
    ok(f.q === 'Welcome back, Nova. Type your secret number.', '3. the words greet her and say what to type', f.q);
    // 4. a wrong secret number, then the right one
    await p.fill('#lp', '2468'); await go(); f = await form();
    ok(f.login && !f.on && f.msg && f.c === CODE && f.n === 'Nova' && f.pin === '', '4. a wrong number: refused, the code and name stay, the number box is emptied', f);
    await p.fill('#lp', '1357'); await go(); f = await form();
    ok(f.on && f.name === 'Nova' && (await p.evaluate(() => S.secrets.includes('wrench'))), '4. the right number: Nova, with her own game', f);
    // 5. another child on this iPad
    nextDay(); await open(); await p.fill('#ln', 'Orbit'); await p.fill('#lp', '8642'); await go(); f = await form();
    ok(f.on && f.name === 'Orbit', '5. Orbit types over the name and logs in', f);
    w = await who(); ok(w && w.n === 'Orbit' && w.c === CODE, '5. the iPad now remembers Orbit', w);
    ok(!(await p.evaluate(() => S.secrets.includes('wrench'))), '5. Orbit does not get Nova\'s game');
    // 6. a refused log-in changes nothing
    nextDay(); await open(); await p.fill('#ln', 'Nova'); await p.fill('#lp', '9999'); await go(); f = await form();
    ok(f.login && !f.on, '6. Nova with the wrong number is refused', f);
    w = await who(); ok(w && w.n === 'Orbit', '6. the iPad still remembers Orbit (a refused log-in is not kept)', w);
    // 7. pictures of the remembered form
    const dir = process.env.SHOTS || ''; if (dir) fs.mkdirSync(dir, { recursive: true });
    for (const [nm, vp] of [['sideways', { width: 1180, height: 745 }], ['upright', { width: 820, height: 1180 }], ['phone', { width: 390, height: 844 }]]) {
      await p.setViewportSize(vp); await open(); f = await form();
      ok(f.login && f.n === 'Orbit', `7. ${nm}: the form shows the remembered name`, f);
      const box = await p.evaluate(() => { const r = $('lp').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, vw: innerWidth, vh: innerHeight }; });
      ok(box.w > 30 && box.x >= 0 && box.x + box.w <= box.vw + 1 && box.y >= 0 && box.y + box.h <= box.vh + 1, `7. ${nm}: the secret number box is on the screen`, box);
      if (dir) await p.screenshot({ path: path.join(dir, `remember_${nm}.png`) });
    }
  } finally { await b.close(); sa.kill(); sb.kill(); fs.rmSync(TMP, { recursive: true, force: true }); }
  for (const t of bad) console.log('  PROBLEM', t);
  console.log('page errors:', errs.length ? [...new Set(errs)].slice(0, 3) : 'none'); console.log('RESULT:', !bad.length && !errs.length ? 'PASS' : 'FAIL'); process.exit(!bad.length && !errs.length ? 0 : 1);
})().catch(e => { console.error('FAILED', e.stack); process.exit(1); });

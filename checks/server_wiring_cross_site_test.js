// The class link on another site, using the server: the game wired by engines/gmq-world/wiring/net_v03.js (a COPY of the game file),
// served from http://localhost:A, the server from http://127.0.0.1:B with 'allow_origin' set. On this machine only. Made-up cadets only.
//   1. the game as it is today (not wired): after log-in it starts again, and the next call is refused, so it asks who is flying again
//   2. the wired game: the log-in token keeps the cadet logged in across reloads; the game saves; a reload opens the same game
// Run: node checks/server_wiring_cross_site_test.js       (GAME=docs/index.html tries the class link's copy)
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqwxs-')), WEB = path.join(TMP, 'web'), PAGE = path.join(TMP, 'page'), DATA = path.join(TMP, 'data');
const PA = 9250 + Math.floor(Math.random() * 30), PB = PA + 60, ORIGIN = `http://localhost:${PA}`, API = `http://127.0.0.1:${PB}/api/gmq-world-api.php`;
const GAME = fs.readFileSync(process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), 'utf8');
const bad = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 300) : '')); };
const wired = require(path.join(ROOT, 'engines', 'gmq-world', 'wiring', 'apply.js'))(GAME); wired.bad.forEach(b => bad.push('the changes do not fit the game: ' + b));
const withMeta = html => { const i = html.indexOf('</title>') + '</title>'.length; return html.slice(0, i) + `\n<meta name="gmq-api" content="${API}">` + html.slice(i); };      /* how the class link finds the server (netStart reads it), just after the page's own title at the top */
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.mkdirSync(PAGE);
fs.writeFileSync(path.join(PAGE, 'today.html'), withMeta(GAME)); if (!wired.bad.length) fs.writeFileSync(path.join(PAGE, 'wired.html'), withMeta(wired.text));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'allow_origin' => ${JSON.stringify(ORIGIN)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
(async () => {
  if (wired.bad.length) { for (const t of bad) console.log('  PROBLEM', t); console.log('RESULT: FAIL'); process.exit(1); }
  const sa = spawn('php', ['-S', `localhost:${PA}`, '-t', PAGE], { stdio: 'ignore' }), sb = spawn('php', ['-S', `127.0.0.1:${PB}`, '-t', WEB], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 1000)); const b = await chromium.launch(); const errs = [];
  try {
    let tc = ''; const T = async body => { const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const dev = async page => { const p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(); p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_PV = true; window.GMQ_NO_CARDPOP = true; try { ['gmq-hazards', 'gmq-flyin', 'gmq-rats'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } catch (e) {} });
      await p.goto(`${ORIGIN}/${page}`); await p.waitForTimeout(1200); return p; };
    const login = async (p, name) => { await p.fill('#lc', CODE); await p.fill('#ln', name); await p.fill('#lp', '1357'); await p.click('#try'); await p.waitForTimeout(2200); };
    const state = p => p.evaluate(() => ({ on: NET.on, login: !!(widget && widget.kind === 'login'), name: $('netname').textContent }));
    // 1. today's game (only while the game file does not carry the changes yet: from version 108 it does)
    if (!wired.already) { const A = await dev('today.html'); ok((await A.evaluate(() => NET.found)), 'today\'s game finds the server on the other site');
      await login(A, 'Nova'); const a = await state(A);
      ok(!a.on && a.login, 'today\'s game cannot stay logged in from another site: after log-in it asks who is flying again', a); }
    else console.log('  NOTE the game file carries the changes already: part 1 (the game without them) is skipped');
    // 2. the wired game
    const B = await dev('wired.html'); await login(B, 'Orbit'); let s2 = await state(B);
    ok(s2.on && !s2.login && s2.name === 'Orbit', 'the wired game stays logged in from another site (the token)', s2);
    await B.evaluate(() => { skipIntro(); S.secrets.push('wrench'); save(); netPush(true); }); await B.waitForTimeout(1200);
    ok((await B.textContent('#netstate')) === 'saved', 'and saves', await B.textContent('#netstate'));
    await B.reload(); await B.waitForTimeout(2000); s2 = await state(B);
    ok(s2.on && !s2.login && (await B.evaluate(() => S.secrets.includes('wrench'))), 'after a reload, the same cadet and the same game', s2);
    const row = ((await T({ action: 't_class', class: CODE })).cadets.find(c => c.name === 'Orbit') || {}); ok(row.summary && row.summary.secrets === 1, 'the server holds Orbit\'s game', row.summary);
    await B.click('#netout'); await B.waitForTimeout(1500); ok(!(await B.evaluate(() => { try { return localStorage.getItem('gmq-net-session'); } catch (e) { return 'x'; } })), 'log out forgets the token');
  } finally { await b.close(); sa.kill(); sb.kill(); fs.rmSync(TMP, { recursive: true, force: true }); }
  for (const t of bad) console.log('  PROBLEM', t);
  console.log('page errors:', errs.length ? [...new Set(errs)].slice(0, 3) : 'none'); console.log('RESULT:', !bad.length && !errs.length ? 'PASS' : 'FAIL'); process.exit(!bad.length && !errs.length ? 0 : 1);
})().catch(e => { console.error('FAILED', e.stack); process.exit(1); });

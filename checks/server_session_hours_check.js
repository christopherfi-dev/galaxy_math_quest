// [9 December, Marc: "do both"] How long a cadet stays logged in: the server's 'session_hours' (config.php; 10 if not set, 720 at most).
// The real PHP server on this machine, a made-up cadet (Nova). Her log-in is made 11 hours old, then the server's clean-up is run
// (it runs on about 1 call in 100, so 1500 calls): with 10 hours she must log in again; with 720 she is still in.
// [0.4.5] Also: the game's call carries its token and the Desk's cookie (one browser); it sends no cookie back, and the Desk stays logged in.
// Also: the exact commands on Marc's steps page, run on a copy of config.sample.php, give 'session_hours' => 720.
// Run: node checks/server_session_hours_check.js
const { spawn, execFileSync, execSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'); const bad = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 300) : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function run(hours) {
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqhrs-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PB = 9400 + Math.floor(Math.random() * 40) + (hours > 100 ? 50 : 0);
  const API = `http://127.0.0.1:${PB}/api/gmq-world-api.php`;
  fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
  fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, ${hours ? `'session_hours' => ${hours}, ` : ''}'ai' => ['provider' => '']];`);
  execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
  const sb = spawn('php', ['-S', `127.0.0.1:${PB}`, '-t', WEB], { stdio: 'ignore' }); await sleep(800);
  try {
    let tc = ''; const T = async body => { const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const N = async body => { const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-GMQ-Session': tk }, body: JSON.stringify(body) }); const j = await r.json(); j.http = r.status; return j; };
    let tk = ''; const j = await N({ action: 'join', class: CODE, name: 'Nova', pin: '1357' }); tk = j.session || '';
    ok(j.ok && tk, `${hours || 'not set'}: Nova logs in and gets her token`, j);
    ok((await N({ action: 'load' })).ok, `${hours || 'not set'}: straight after, she is in`);
    /* [0.4.5] the Desk and the game in one browser: the game's call carries its token AND the Desk's cookie (same site, same folder).
       It must work by the token, send no cookie back, and leave the Desk logged in (Marc, 7 December: the Desk flipped back to its log-in). */
    if (!hours) { const G = async body => { const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-GMQ-Session': tk, Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return { j: await r.json(), sc }; };      /* as a browser does: a cookie the game's call gets back replaces the Desk's */
      const before = tc; let g; for (let i = 0; i < 5; i++) g = await G({ action: 'load' });
      ok(g.j.ok && g.j.state !== undefined || g.j.ok, '0.4.5: the game\'s call, with the Desk\'s cookie beside its token, still works by the token', g.j);
      ok(!g.sc, '0.4.5: a call with the token sends no log-in cookie back', g.sc);
      const d = await T({ action: 't_classes' }); ok(d.ok && tc === before, '0.4.5: after the game\'s calls, the Desk is still logged in, with its own cookie', { d, same: tc === before });
      const n = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-GMQ-Session': tc.split('=')[1] || 'x' }, body: '{"action":"load"}' }); ok(n.status === 401, '0.4.5: the Desk\'s log-in is not a cadet\'s: used as a token it gives no cadet', n.status);
      const fresh = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-GMQ-Session': tk }, body: JSON.stringify({ action: 'join', class: CODE, name: 'Nova', pin: '1357' }) }); const fj = await fresh.json();
      ok(fj.ok && fj.session && !fresh.headers.get('set-cookie'), '0.4.5: logging in again with a token sends no cookie, and answers a token', { ok: fj.ok, s: !!fj.session, sc: fresh.headers.get('set-cookie') }); if (fj.session) tk = fj.session; }
    const f = path.join(DATA, 'sessions', 'sess_' + tk); ok(fs.existsSync(f), `${hours || 'not set'}: her log-in is kept in the data folder`, f);
    const old = new Date(Date.now() - 11 * 3600 * 1000); fs.utimesSync(f, old, old);      /* her log-in, last used 11 hours ago */
    for (let i = 0; i < 1500; i++) await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"action":"ping"}' });
    const after = await N({ action: 'load' });
    return { after, file: fs.existsSync(f) };
  } finally { sb.kill(); await sleep(200); fs.rmSync(TMP, { recursive: true, force: true }); }
}
(async () => {
  const ten = await run(0); ok(ten.after.http === 401 && !ten.file, 'not set (10 hours): after 11 hours, she must log in again', ten);
  const long = await run(720); ok(long.after.ok && long.file, '720 hours: after 11 hours, she is still logged in', long);
  // the steps page's commands, on copies: the line commented out (as in the sample), switched on with 10, and missing
  const D = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqcfg-')), sample = fs.readFileSync(path.join(ROOT, 'engines', 'gmq-world', 'server', 'api', 'config.sample.php'), 'utf8');
  const cases = { commented: sample, on10: sample.replace("// 'session_hours' => 10,", "'session_hours' => 10,"), missing: sample.split('\n').filter(l => !l.includes('session_hours')).join('\n') };
  ok(sample.includes("// 'session_hours' => 10,"), 'the sample still has the line the steps expect', '');
  for (const [k, txt] of Object.entries(cases)) {
    const f = path.join(D, 'config.php'); fs.writeFileSync(f, txt);
    execSync(`cd ${JSON.stringify(D)} && sed -i "s|^\\( *\\)\\(// *\\)\\?\\(.session_hours.\\) *=> *[0-9]*|\\1\\3 => 720|" config.php`);
    if (!/^ *.session_hours/m.test(fs.readFileSync(f, 'utf8'))) execSync(`cd ${JSON.stringify(D)} && sed -i "0,/return \\[/s//return [ \\x27session_hours\\x27 => 720,/" config.php`);
    const v = execSync(`php -r '$c = include ${JSON.stringify(f)}; echo json_encode($c["session_hours"] ?? null);'`).toString().trim();
    ok(v === '720', `the steps on a config with the line ${k}: 'session_hours' is 720`, v);
  }
  fs.rmSync(D, { recursive: true, force: true });
  for (const t of bad) console.log('  PROBLEM', t);
  console.log('RESULT:', !bad.length ? 'PASS' : 'FAIL'); process.exit(!bad.length ? 0 : 1);
})().catch(e => { console.error('FAILED', e.stack); process.exit(1); });

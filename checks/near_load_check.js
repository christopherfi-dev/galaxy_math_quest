// Version 124.18 (server 0.4.4): the load of "seeing each other" on a local PHP server.
// [The main thread, 6 December: "16 pretend iPads, every 2 s, 10 minutes. No lost or doubled entries, answers fast, near.json stays small. Say what you measured."]
// 16 pretend cadets (Nova, Orbit, Lyra, Vega, then Nova B ... Vega D: the test names only) in one class log in, then each sends 'near' every 2 seconds,
// moving between galaxies, flights and places. Each saved game is padded to about 150 KB, so the server reads a real-sized file on every call. Each answer must list exactly the other cadets seen lately, each once. Measured: answer times, errors, the file's size.
// Run: node checks/near_load_check.js [minutes, default 10]
const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqnearload-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9600 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const MIN = +(process.argv[2] || 10), sleep = ms => new Promise(r => setTimeout(r, ms));
const NAMES = ['', ' B', ' C', ' D'].flatMap(x => ['Nova', 'Orbit', 'Lyra', 'Vega'].map(n => n + x));      /* the four test cadets' names only: Nova, Nova B, ... */
const GAL = ['station', 'numerix', 'metrica', 'geometrica', 'databa'], PLACES = ['station', 'planet', 'world', 'chrono', 'xylo', 'len', 'tally', 'star', 'trade'];
function client() { let cookie = '', tok = ''; return async body => { const h = { 'Content-Type': 'application/json' }; if (cookie) h.Cookie = cookie; if (tok) h['X-GMQ-Session'] = tok;
  const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: h, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
  const j = await r.json().catch(() => ({ ok: false, error: 'not JSON' })); j.http = r.status; if (j.session) tok = j.session; return j; }; }
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const bad = []; const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (ok || x === undefined ? '' : ': ' + String(x).slice(0, 300))); if (!ok) bad.push(l); };
  try {
    const T = client(); await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend load' })).code;
    await T({ action: 't_set', class: CODE, near: 'on' });
    const kids = []; for (const n of NAMES) { const c = client(), j = await c({ action: 'join', class: CODE, name: n, pin: '2468' }); if (!j.ok) throw new Error('join ' + n + ': ' + j.error);
      await c({ action: 'save', state: { pv: { 'Engine Core': { i: 1 }, Navigation: { i: 2 }, Shield: { i: 0 }, Weapons: { i: 3 }, Power: { i: 1 } }, pad: 'x'.repeat(150000) }, rev: 0, caps: ['rev', 'cards'] }); kids.push({ n, c, k: kids.length }); }
    const times = [], errs = []; let calls = 0, lost = 0, doubled = 0, wrongName = 0, maxSize = 0; const end = Date.now() + MIN * 60000;
    await Promise.all(kids.map(async kid => { await sleep(kid.k * 125); let step = 0;
      while (Date.now() < end) { step++; const k = (step + kid.k) % 12, g = GAL[(step >> 2) % 5], body = k < 5 ? { where: 'galaxy', g, busy: false } : k < 9 ? { where: 'fly', from: g, to: GAL[(GAL.indexOf(g) + 1) % 5], part: (k - 5) / 4 } : { where: 'place', g, place: PLACES[(step + kid.k) % 9] };
        const t0 = process.hrtime.bigint(), r = await kid.c(Object.assign({ action: 'near' }, body)); times.push(Number(process.hrtime.bigint() - t0) / 1e6); calls++;
        if (!r.ok) errs.push(r.http + ' ' + r.error);
        else if (step > 3) { const ids = r.mates.map(m => m.id), names = r.mates.map(m => m.cadet); if (new Set(ids).size !== ids.length) doubled++; if (r.mates.length < NAMES.length - 1) lost++;
          if (names.indexOf('Cadet ' + kid.n) >= 0) wrongName++; }
        await sleep(2000); } }));
    const f = fs.readdirSync(path.join(DATA, 'live')).map(d => path.join(DATA, 'live', d, 'near.json')).find(x => fs.existsSync(x)); maxSize = f ? fs.statSync(f).size : -1;
    times.sort((a, b) => a - b); const q = p => times[Math.min(times.length - 1, Math.floor(times.length * p))].toFixed(1);
    console.log(`measured: ${MIN} min, 16 cadets every 2 s, ${calls} calls (${(calls / MIN / 60).toFixed(1)} a second); answer time ms: median ${q(.5)}, 95% ${q(.95)}, 99% ${q(.99)}, slowest ${times[times.length - 1].toFixed(1)}; near.json ${maxSize} bytes`);
    want('no errors (' + errs.length + ')', errs.length === 0, errs.slice(0, 3).join(' | '));
    want('no answer missed a classmate (' + lost + ' answers short)', lost === 0);
    want('no classmate twice in one answer (' + doubled + ')', doubled === 0);
    want('a cadet never sees themselves (' + wrongName + ')', wrongName === 0);
    want('95% of answers in under 250 ms', +q(.95) < 250, q(.95));
    want('near.json stays small (under 16 KB)', maxSize > 0 && maxSize < 16384, maxSize);
  } catch (e) { want('ran to the end', false, e.stack); } finally { srv.kill(); }
  console.log(bad.length ? `RESULT: FAIL (${bad.length})` : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

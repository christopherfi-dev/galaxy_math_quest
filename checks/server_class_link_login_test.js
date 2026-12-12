// Version 124.2 with server 0.4.2: the log-in on the class link (Marc's choice A, 3 December). The game already on the iPad comes along.
// The class link is played from http://localhost:A with the gmq-api meta added to a COPY of the game; the server is http://127.0.0.1:B with
// 'allow_origin' set (as server_wiring_cross_site_test.js does). The game file itself never carries the meta. Made-up cadets only.
//   1. Nova logged in once on the server's own page (a nearly empty game). On the class link, on an iPad holding 5 tasks and 3 cards,
//      she logs in: she keeps the 5 and the 3, and the server has them.
//   2. Orbit's server game has more (2 tasks, 1 card). On an iPad holding 5 and 3 (another game): he keeps the server's game, and the
//      iPad's game is kept on the server as a copy for the Desk, as before.
//   3. Lyra's game was cleared by the teacher. On an iPad holding 5 and 3: her game stays cleared.
//   4. Vega (nearly empty) on an iPad holding the game Nova already brought in: refused, "belongs to another cadet", Vega starts from the server's.
//   5. A new cadet (Pip) on the class link: the iPad's game is their first save, as before (netFirst).
//   6. The server does not answer: the class link plays on the device, the iPad's game as it was.
//   7. [124.4] three ways a server fails, each reaching the cadet's faces on the iPad in under 10 s: it refuses the page (another site),
//      nothing listens on its port, or it takes the call and never answers (a hung server, or a school filter that drops it silently).
//      The hang says "The class server did not answer. Your game is kept on this iPad."; "Play on this iPad" starts the game at once.
// Run: node checks/server_class_link_login_test.js
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqcll-')), WEB = path.join(TMP, 'web'), PAGE = path.join(TMP, 'page'), DATA = path.join(TMP, 'data');
const PA = 9350 + Math.floor(Math.random() * 30), PB = PA + 60, ORIGIN = `http://localhost:${PA}`, API = `http://127.0.0.1:${PB}/api/gmq-world-api.php`;
const GAME = fs.readFileSync(process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), 'utf8');
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
ok(!/<meta name="gmq-api"/.test(GAME), 'the game file itself carries no server address (no gmq-api meta)');
const withMeta = html => { const i = html.indexOf('</title>') + '</title>'.length; return html.slice(0, i) + `\n<meta name="gmq-api" content="${API}">` + html.slice(i); };
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.mkdirSync(PAGE);
fs.writeFileSync(path.join(PAGE, 'index.html'), withMeta(GAME));
const PC = PA + 61, PH = PA + 62, metaTo = (html, api) => { const i = html.indexOf('</title>') + '</title>'.length; return html.slice(0, i) + `\n<meta name="gmq-api" content="${api}">` + html.slice(i); };
fs.writeFileSync(path.join(PAGE, 'closed.html'), metaTo(GAME, `http://127.0.0.1:${PC}/api/gmq-world-api.php`));      /* nothing listens there */
fs.writeFileSync(path.join(PAGE, 'hang.html'), metaTo(GAME, `http://127.0.0.1:${PH}/api/gmq-world-api.php`));        /* takes the call, never answers */
const hang = require('net').createServer(sock => { sock.on('data', () => {}); sock.on('error', () => {}); }); hang.listen(PH, '127.0.0.1'); fs.writeFileSync(path.join(WEB, 'play.html'), GAME);      /* the server's own page, where a cadet may have logged in before */
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'allow_origin' => ${JSON.stringify(ORIGIN)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const client = () => { let c = ''; return async body => { const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: c }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) c = sc.split(';')[0]; const j = await r.json().catch(() => ({})); j.http = r.status; return j; }; };
(async () => {
  const sa = spawn('php', ['-S', `localhost:${PA}`, '-t', PAGE], { stdio: 'ignore' }), sb = spawn('php', ['-S', `127.0.0.1:${PB}`, '-t', WEB], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 1000)); const b = await chromium.launch();
  try {
    const T = client(); await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; await T({ action: 't_set', class: CODE, names: 'auto' });
    const summ = async name => (await T({ action: 't_backups', class: CODE, id: name.toLowerCase() }));
    /* a cadet's server game, made through the API as the server's own page would: join, then save */
    const serverGame = async (name, tasks, cards) => { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 } }); const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_PV = true; window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats'].forEach(k => __set(k, 'off')); } catch (e) {} });
      await p.goto(`http://127.0.0.1:${PB}/play.html`); await p.waitForTimeout(1200); await p.fill('#lc', CODE); await p.fill('#ln', name); await p.fill('#lp', '1357'); await p.evaluate(() => $('try').click()); await p.waitForTimeout(2500);
      const r = await p.evaluate(async ([n, m]) => { skipIntro(); TASKS.slice(0, n).forEach(t => S.done[t[0]] = true); for (let i = 0; i < m; i++) card('common'); save(); netPush(true); await new Promise(go => setTimeout(go, 1200)); return { on: NET.on, st: $('netstate').textContent, seed: S.packSeed }; }, [tasks, cards]);
      ok(r.on && r.st === 'saved', `${name}'s game on the server's own page (${tasks} tasks, ${cards} cards)`, r); await ctx.close(); return r.seed; };
    /* an iPad that played the class link offline: n tasks and m cards in its own game */
    const ipad = async (tasks, cards) => { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }); const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_PV = true; window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats'].forEach(k => __set(k, 'off')); } catch (e) {} });
      await p.route(API, r => r.abort()); await p.goto(`${ORIGIN}/index.html`); await p.waitForTimeout(1000);
      const seed = await p.evaluate(([n, m]) => { skipIntro(); TASKS.slice(0, n).forEach(t => S.done[t[0]] = true); for (let i = 0; i < m; i++) card('common'); save(); return S.packSeed; }, [tasks, cards]);
      await p.unroute(API); return { p, seed }; };
    const login = async (p, name) => { await p.goto(`${ORIGIN}/index.html`); await p.waitForTimeout(1300); await p.fill('#lc', CODE); await p.fill('#ln', name); await p.fill('#lp', '1357'); await p.evaluate(() => $('try').click()); await p.waitForTimeout(3000); };
    const game = p => p.evaluate(() => ({ on: NET.on, name: NET.name, tasks: tasksDone(), cards: S.cards.length, seed: S.packSeed, w: widget && widget.kind, said: lines.map(l => l.text || '').join(' | ') }));
    const LOGINWAIT = async p => { const s = await p.evaluate(() => ({ gate: NETGATE.on, w: widget && widget.kind })); return s; };

    // ---- 1. Nova: nearly empty on the server, 5 and 3 on the iPad
    await serverGame('Nova', 0, 0); const N = await ipad(5, 3);
    const g0 = await N.p.evaluate(() => ({ t: tasksDone(), c: S.cards.length })); ok(g0.t === 5 && g0.c === 3, 'the iPad holds 5 tasks and 3 cards', g0);
    await N.p.goto(`${ORIGIN}/index.html`); await N.p.waitForTimeout(1300); const lw = await LOGINWAIT(N.p); ok(lw.gate && lw.w === 'login', 'the class link with a server asks who is flying first (log in first)', lw);
    await login(N.p, 'Nova'); let n = await game(N.p);
    ok(n.on && n.name === 'Nova' && n.tasks === 5 && n.cards === 3 && n.seed === N.seed, 'Nova keeps the iPad\'s 5 tasks and 3 cards', n);
    let sv = await summ('Nova'); ok(sv.now && sv.now.tasks === 5 && sv.now.cards === 3, 'and the server has them', sv.now);
    await N.p.reload(); await N.p.waitForTimeout(2500); n = await game(N.p); ok(n.on && n.tasks === 5 && n.cards === 3 && n.w !== 'login', 'a reload keeps her logged in, with the same game', n);

    // ---- 2. Orbit: the server's game has more
    const OS = await serverGame('Orbit', 2, 1); const O = await ipad(5, 3); await login(O.p, 'Orbit'); const o = await game(O.p);
    ok(o.on && o.tasks === 2 && o.cards === 1 && o.seed === OS, 'Orbit keeps the server\'s game (2 tasks, 1 card)', o);
    sv = await summ('Orbit'); ok((sv.backups || []).some(k => k.summary && k.summary.tasks === 5 && k.summary.cards === 3), 'the iPad\'s game is kept on the server as a copy for the Desk', sv.backups);

    // ---- 3. Lyra: cleared by the teacher
    await serverGame('Lyra', 1, 0); const rs = await T({ action: 't_reset', class: CODE, id: 'lyra', what: 'game' }); ok(rs.ok, 'the teacher clears Lyra\'s game', rs);
    const L = await ipad(5, 3); await login(L.p, 'Lyra'); const l = await game(L.p);
    ok(l.on && l.tasks === 0 && l.cards === 0, 'Lyra\'s cleared game stays cleared: the iPad\'s game does not come back over it', l);

    // ---- 4. Vega, on an iPad holding the game Nova brought in
    await serverGame('Vega', 0, 0); await N.p.evaluate(() => { try { localStorage.removeItem('gmq-net-session'); sessionStorage.clear(); } catch (e) {} }); await login(N.p, 'Vega');      /* the log-in token gone (a new day); Nova's game still on the iPad */ const v = await game(N.p);
    ok(v.on && v.name === 'Vega' && v.seed !== N.seed && v.tasks === 0 && /belongs to another cadet/.test(v.said), 'Vega cannot take Nova\'s game: she starts from her own, and is told why', v);
    sv = await summ('Nova'); ok(sv.now && sv.now.tasks === 5, 'Nova\'s game on the server is unchanged', sv.now);

    // ---- 5. a new cadet: the first log-in keeps the iPad's game, as before
    const P = await ipad(4, 2); await login(P.p, 'Pip'); const pp = await game(P.p); ok(pp.on && pp.tasks === 4 && pp.cards === 2, 'a new cadet\'s first log-in keeps the iPad\'s game (as before)', pp);

    // ---- 6. no server answers
    const Q = await ipad(5, 3); await Q.p.route(API, r => r.abort()); await Q.p.goto(`${ORIGIN}/index.html`); await Q.p.waitForTimeout(1500);
    const q = await Q.p.evaluate(() => ({ gate: NETGATE.on, on: NET.on, tasks: tasksDone(), cards: S.cards.length, w: widget && widget.kind }));
    ok(!q.gate && !q.on && q.tasks === 5 && q.cards === 3 && q.w !== 'login', 'no server: the class link plays on the device, with the iPad\'s game', q);
    // ---- 7. [124.4] the server refuses, a closed port, a hang: the cadet's faces on the iPad in under 10 s
    const fresh = async (url, cb) => { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }); const p = await ctx.newPage();
      await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_PV = true; window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats'].forEach(k => __set(k, 'off')); } catch (e) {} });
      const t0 = Date.now(); await p.goto(url); if (cb) await cb(p);
      const got = await p.waitForFunction(() => !NETGATE.on && document.getElementById('cadpick'), null, { timeout: 15000 }).then(() => true, () => false);
      const r = await p.evaluate(() => ({ gate: NETGATE.on, on: NET.on, w: widget && widget.kind, said: lines.map(l => l.text || '').join(' | ') })); r.s = (Date.now() - t0) / 1000; r.got = got; await ctx.close(); return r; };
    const refused = await fresh(`http://127.0.0.1:${PA}/index.html`);      /* another site than allow_origin: the server's answer is refused */
    ok(refused.got && refused.s < 10 && !refused.on, 'the server refuses the page: the cadet\'s faces on the iPad, quickly', refused);
    const closed = await fresh(`${ORIGIN}/closed.html`); ok(closed.got && closed.s < 10 && !closed.on, 'nothing listens on the server\'s port: the faces on the iPad, quickly', closed);
    const hung = await fresh(`${ORIGIN}/hang.html`); ok(hung.got && hung.s < 10 && !hung.on && /The class server did not answer\. Your game is kept on this iPad\./.test(hung.said), 'a server that never answers: the faces on the iPad in under 10 s, with one quiet line', hung);
    const chose = await fresh(`${ORIGIN}/hang.html`, async p => { await p.waitForSelector('#nwplay', { state: 'visible', timeout: 7000 }); await p.click('#nwplay'); });
    ok(chose.got && chose.s < 7.5 && !chose.on, '"Play on this iPad" starts the game at once', chose);
    ok(!errs.length, 'no page errors', errs.slice(0, 4));
  } catch (e) { bad.push('the test stopped: ' + e.message.split('\n')[0] + ' at ' + ((e.stack || '').match(/server_class_link_login_test.js:\d+/g) || []).join(' ')); }
  await b.close(); sa.kill(); sb.kill(); hang.close(); fs.rmSync(TMP, { recursive: true, force: true });
  for (const t of bad) console.log('  PROBLEM', t); console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

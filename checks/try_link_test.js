// The try-out link, docs/try.html (Marc, 8 December: "do C"): people who are not in a class play with no log-in, and can join a class later.
// docs/try.html is the class link's game without the gmq-api line, beside docs/index.html, so its pictures are found as the class link's are
// (a /try/ folder would not find them: the game knows only /next/ as one folder down). It moves with the class link, never with the preview.
// Here: the try link and a COPY of the class link (the meta pointing at a local copy of the server on http://127.0.0.1:B, with allow_origin)
// are served from http://localhost:A, with the real docs/rooms pictures. Made-up cadets only.
//   0. docs/try.html is byte for byte docs/index.html without its gmq-api line, and carries no server address.
//   1. The try link opens at "Pick your cadet" with the eight cadet pictures loaded, asks for no log-in, and never calls a server.
//   2. A guest taps a cadet and plays (4 tasks, 2 cards: set through the game's own functions, as the other server tests do). Closed and
//      opened again, the game is still there, with the same cadet.
//   3. Later, on the same iPad and browser, the class link asks who is flying. A new cadet (Vega) logs in: the game comes along (4 tasks,
//      2 cards, the same game number, the same cadet), the server has it, and the Desk says it came from the iPad.
//   4. A cadet already in the class (Nova: 2 tasks, 1 card on the server) opens the try link on her iPad and earns a card there. Back on the
//      class link, her server game is not made smaller.
// Run: node checks/try_link_test.js
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqtry-')), WEB = path.join(TMP, 'web'), PAGE = path.join(TMP, 'page'), DATA = path.join(TMP, 'data');
const PA = 9300 + Math.floor(Math.random() * 40), PB = PA + 50, ORIGIN = `http://localhost:${PA}`, API = `http://127.0.0.1:${PB}/api/gmq-world-api.php`;
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
const TRY = fs.readFileSync(path.join(ROOT, 'docs', 'try.html'), 'utf8'), CLASS = fs.readFileSync(path.join(ROOT, 'docs', 'index.html'), 'utf8');

// ---- 0. the file itself (the class link's server address is never printed)
ok(!/<meta name="gmq-api"/.test(TRY), 'docs/try.html carries no server address (no gmq-api meta)');
ok(CLASS.split('\n').filter(l => !/^<meta name="gmq-api"/.test(l)).join('\n') === TRY, 'docs/try.html is docs/index.html without its gmq-api line (the class version)');
ok((CLASS.match(/^<meta name="gmq-api"/gm) || []).length === 1, 'docs/index.html has exactly one gmq-api line');

const withMeta = html => { const i = html.indexOf('</title>') + '</title>'.length; return html.slice(0, i) + `\n<meta name="gmq-api" content="${API}">` + html.slice(i); };
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.mkdirSync(PAGE);
fs.writeFileSync(path.join(PAGE, 'try.html'), TRY); fs.writeFileSync(path.join(PAGE, 'index.html'), withMeta(TRY));
fs.symlinkSync(path.join(ROOT, 'docs', 'rooms'), path.join(PAGE, 'rooms'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'allow_origin' => ${JSON.stringify(ORIGIN)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'vega-teacher-58', DATA]);
const client = () => { let c = ''; return async body => { const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: c }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) c = sc.split(';')[0]; return r.json(); }; };
const quiet = () => { window.GMQ_NO_PV = true; window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} };
const until = async (p, fn, arg, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await p.evaluate(fn, arg)) return true; } catch (e) {} await p.waitForTimeout(200); } return false; };
(async () => {
  const sa = spawn('php', ['-S', `localhost:${PA}`, '-t', PAGE], { stdio: 'ignore' }), sb = spawn('php', ['-S', `127.0.0.1:${PB}`, '-t', WEB], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 1000)); const b = await chromium.launch();
  try {
    const T = client(); await T({ action: 't_login', password: 'vega-teacher-58' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; await T({ action: 't_set', class: CODE, names: 'auto' });
    const row = n => T({ action: 't_class', class: CODE }).then(c => (c.cadets || []).find(x => x.name === n) || {});
    const game = p => p.evaluate(() => ({ on: NET.on, name: NET.name, tasks: tasksDone(), cards: S.cards.length, seed: S.packSeed, cadet: S.cadet, w: widget && widget.kind }));
    const login = async (p, name) => { await p.goto(`${ORIGIN}/index.html`); ok(await until(p, () => widget && widget.kind === 'login', null, 8000), `${name}: the class link asks who is flying (the log-in box)`);
      await p.fill('#lc', CODE); await p.fill('#ln', name); await p.fill('#lp', '1357'); await p.evaluate(() => $('try').click());
      ok(await until(p, n => NET.on && NET.name === n && !(widget && widget.kind === 'login'), name, 10000), `${name} is logged in`); await p.waitForTimeout(1500); };

    // ---- 1 and 2. a guest on the try link
    const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }); await ctx.addInitScript(quiet);
    const calls = []; ctx.on('request', r => { if (!r.url().startsWith(ORIGIN) && !/fonts\.(googleapis|gstatic)\.com/.test(r.url())) calls.push(r.url().replace(/\/\/[^/]+/, '//<host>')); });
    let p = await ctx.newPage(); p.on('pageerror', e => errs.push('try: ' + e.message));
    await p.goto(`${ORIGIN}/try.html`);
    ok(await until(p, () => widget && widget.kind === 'tpick' && !!document.querySelector('#cadpick [data-cad="3"]'), null, 8000), 'the try link opens at "Pick your cadet"');
    ok(await until(p, () => { const im = [...document.querySelectorAll('#cadpick img')]; return im.length === 8 && im.every(i => i.complete && i.naturalWidth > 0); }, null, 8000), 'the eight cadet pictures are loaded (the pictures are found from try.html)');
    const g1 = await p.evaluate(() => ({ gate: NETGATE.on, on: NET.on, login: !!document.querySelector('#lc'), online: document.body.classList.contains('online') }));
    ok(!g1.gate && !g1.on && !g1.login && !g1.online, 'no log-in box, no server', g1);
    await p.tap('#cadpick [data-cad="3"]'); await p.waitForTimeout(800);
    const g2 = await p.evaluate(([n, m]) => { skipIntro(); TASKS.slice(0, n).forEach(t => S.done[t[0]] = true); for (let i = 0; i < m; i++) card('common'); save(); return { tasks: tasksDone(), cards: S.cards.length, seed: S.packSeed, cadet: S.cadet }; }, [4, 2]);
    ok(g2.tasks === 4 && g2.cards === 2 && g2.cadet === 3, 'the guest played: cadet 3, 4 tasks, 2 cards', g2);
    await p.close(); p = await ctx.newPage(); p.on('pageerror', e => errs.push('try again: ' + e.message)); await p.goto(`${ORIGIN}/try.html`); await p.waitForTimeout(2500);
    const g3 = await p.evaluate(() => ({ tasks: tasksDone(), cards: S.cards.length, seed: S.packSeed, cadet: S.cadet, picking: !!document.querySelector('#cadpick') }));
    ok(g3.tasks === 4 && g3.cards === 2 && g3.seed === g2.seed && g3.cadet === 3 && !g3.picking, 'closed and opened again: the same game, the same cadet, no picker', g3);
    ok(!calls.length, 'the try link called no server', calls.slice(0, 4));

    // ---- 3. the same iPad later joins the class: a new cadet's first log-in keeps the game
    await p.close(); p = await ctx.newPage(); p.on('pageerror', e => errs.push('class link: ' + e.message));
    await login(p, 'Vega'); const v = await game(p);
    ok(v.on && v.tasks === 4 && v.cards === 2 && v.seed === g2.seed && v.cadet === 3, 'Vega joins the class: the try link\'s game comes along (4 tasks, 2 cards, the same game, cadet 3)', v);
    const vr = await row('Vega'); ok(vr.first_from && vr.first_from.summary && vr.first_from.summary.cards === 2 && vr.first_from.summary.tasks === 4, 'the Desk says Vega brought the game from the iPad: 4 tasks, 2 cards', vr.first_from);
    const vb = await T({ action: 't_backups', class: CODE, id: 'vega' }); ok(vb.now && vb.now.tasks === 4 && vb.now.cards === 2, 'and the server has it', vb.now);
    await ctx.close();

    // ---- 4. a cadet already in the class opens the try link on her own iPad
    const ctx2 = await b.newContext({ viewport: { width: 820, height: 1180 }, hasTouch: true }); await ctx2.addInitScript(quiet);
    let q = await ctx2.newPage(); q.on('pageerror', e => errs.push('nova: ' + e.message));
    await q.goto(`${ORIGIN}/index.html`); ok(await until(q, () => widget && widget.kind === 'login', null, 8000), 'Nova: the log-in box');
    await q.fill('#lc', CODE); await q.fill('#ln', 'Nova'); await q.fill('#lp', '1357'); await q.evaluate(() => $('try').click());
    ok(await until(q, () => NET.on && NET.name === 'Nova', null, 10000), 'Nova is logged in (a new cadet, an empty iPad)');
    await until(q, () => !!document.querySelector('#cadpick [data-cad="5"]'), null, 4000); if (await q.$('#cadpick [data-cad="5"]')) await q.tap('#cadpick [data-cad="5"]');
    await q.evaluate(async () => { skipIntro(); TASKS.slice(0, 2).forEach(t => S.done[t[0]] = true); card('common'); save(); netPush(true); await new Promise(go => setTimeout(go, 1500)); });
    const nb = await T({ action: 't_backups', class: CODE, id: 'nova' }); ok(nb.now && nb.now.tasks === 2 && nb.now.cards === 1, 'Nova\'s server game: 2 tasks, 1 card', nb.now);
    await q.close(); q = await ctx2.newPage(); q.on('pageerror', e => errs.push('nova on try: ' + e.message)); await q.goto(`${ORIGIN}/try.html`); await q.waitForTimeout(2500);
    const nt = await q.evaluate(() => { const before = { tasks: tasksDone(), cards: S.cards.length }; card('common'); save(); return { before, after: S.cards.length, on: NET.on }; });
    ok(!nt.on, 'on the try link Nova plays on the iPad only', nt);
    await q.close(); q = await ctx2.newPage(); q.on('pageerror', e => errs.push('nova back: ' + e.message)); await q.goto(`${ORIGIN}/index.html`);
    ok(await until(q, () => NET.on && NET.name === 'Nova', null, 10000), 'back on the class link, Nova is still logged in');
    await q.waitForTimeout(2500); const nback = await game(q); const nb2 = await T({ action: 't_backups', class: CODE, id: 'nova' });
    ok(nb2.now && nb2.now.tasks >= 2 && nb2.now.cards >= 1 && nback.tasks >= 2 && nback.cards >= 1, 'her server game is not made smaller', { server: nb2.now, game: nback });
    console.log('  note: Nova on the try link saw', JSON.stringify(nt.before), '| back on the class link the game has', nback.tasks, 'tasks and', nback.cards, 'cards; the server', nb2.now && nb2.now.tasks, 'and', nb2.now && nb2.now.cards);
    await ctx2.close();
    ok(!errs.length, 'no page errors', errs.slice(0, 4));
  } catch (e) { bad.push('the test stopped: ' + e.message.split('\n')[0] + ' at ' + ((e.stack || '').match(/try_link_test.js:\d+/g) || []).join(' ')); }
  await b.close(); sa.kill(); sb.kill(); try { fs.unlinkSync(path.join(PAGE, 'rooms')); } catch (e) {} fs.rmSync(TMP, { recursive: true, force: true });      /* the link to the real pictures goes first */
  for (const t of bad) console.log('  PROBLEM', t); console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

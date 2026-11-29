// [server 0.4] A live battle from end to end: the battle thread's real piece (docs/battle/own.html, its live mode) in two browser pages,
// one for each child, and the real server between them. [Source: Marc, 29 November 2026, decision 1: live battles go, the practice deck
// first, 1 minute to choose (shortened here), a child who leaves: the computer flies their ship.] The pages never touch the network
// (the game does that); this test plays the game's part: it polls `live` with GMQBattleOwn.liveState(), hands each answer to
// GMQBattleOwn.receive(), posts the piece's moves (host.send) with live_move, Leave with live_leave, and the end (host.over) with live_end.
//   1. the battle room: an invite and a yes start the battle; both pages get the same start from the server
//   2. a whole battle, both children present: every move goes through the server; the two iPads stay exact mirrors; one choice runs out of
//      time and the computer makes it on both iPads from the server's numbered move; both report the same winner; the server says over
//   3. a child leaves in the middle: the computer flies their ship to the end at once, and the other child's report ends the battle
//   3b. a battle that runs out of its time while both still play: the iPad is told it has ended
//   4. the Desk lists the battles, with first names and the choices the computer made
// Run: node checks/server_live_piece_test.js [folder for pictures]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), FILE = 'file://' + (process.env.PIECE ? path.resolve(process.env.PIECE) : path.join(ROOT, 'docs', 'battle', 'own.html')), SHOTS = process.argv[2] || null;      /* PIECE=another own.html, CARDS=its card list: to try another version of the piece */
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqlivepiece-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9700 + Math.floor(Math.random() * 200);
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(process.env.CARDS ? path.resolve(process.env.CARDS) : path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
const EXTRA = path.join(TMP, 'extra.json'); fs.writeFileSync(EXTRA, JSON.stringify({ live_seconds: 4 }));      /* 4 seconds a choice, so a timeout comes quickly */
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return array_merge(['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']], json_decode(file_get_contents(${JSON.stringify(EXTRA)}), true) ?: []);`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const bad = []; let serverErrors = 0; const ok = (c, what, extra) => { console.log((c ? 'ok   ' : 'FAIL ') + what); if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = () => { let cookie = ''; return async body => { const r = await fetch(`http://127.0.0.1:${PORT}/api/gmq-world-api.php`, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify(body) });
  const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0]; let j = {}; try { j = await r.json(); } catch (e) {} if (r.status >= 500) serverErrors++; return Object.assign(j, { http: r.status }); }; };

(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '4' }) }); await sleep(900);
  const browser = await chromium.launch();
  try {
    const T = api(); await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const kid = async (name, ship) => { const c = api(); const j = await c({ action: 'join', class: CODE, name, pin: '2468' });
      await c({ action: 'save', state: { mode: 'station', done: {}, cards: [], secrets: [], log: Array.from({ length: 9 }, (_, i) => ({ what: 'Job ' + i })) }, rev: j.rev, caps: ['rev'] }); await c({ action: 'ship_pick', name: ship }); return c; };
    const MI = await kid('Mikayla', 'Swift Comet'), AR = await kid('Arjun', 'Quiet Nebula');
    /* a battle begins in the room: Mikayla invites, Arjun says yes */
    const start = async () => { await MI({ action: 'room', here: true }); await AR({ action: 'room', here: true }); const to = (await MI({ action: 'room' })).here.find(h => h.cadet === 'Cadet Arjun').id;
      const inv = await MI({ action: 'invite', to }); const yes = await AR({ action: 'invite_answer', id: inv.invite.id, yes: true }); return yes.battle && yes.battle.id; };
    /* one iPad: the piece in a page; the test does the game's part */
    async function iPad(seat, call, bid, w, h) {
      const first = await call({ action: 'live', battle: bid, seen: 0 });
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true }); const page = await ctx.newPage(); const errs = [];
      page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); page.on('dialog', d => d.accept());
      const me = { seat, call, bid, page, ctx, errs, over: null, done: null, left: false, refused: 0, sent: 0, first };
      await page.exposeFunction('__send', async m => { me.sent++; const r = await call({ action: 'live_move', battle: bid, move: m }); if (!r.ok) me.refused++; });
      await page.exposeFunction('__leave', async () => { me.left = true; await call({ action: 'live_leave', battle: bid }); });
      await page.exposeFunction('__over', async r => { me.over = r; me.ended = await call({ action: 'live_end', battle: bid, result: { winner: r.winner, rounds: r.rounds, rec: r.record } }); });
      await page.exposeFunction('__done', r => { me.done = r; });
      await page.goto(FILE);
      await page.evaluate(o => GMQBattleOwn.open({ send: m => window.__send(m), leave: b => window.__leave(b), over: r => window.__over(r) }, { live: o, back: 'Back to the Launch Bay', again: false, fast: true }, r => window.__done(r)),
        { battle: bid, seat, seed: first.seed, deck: first.deck, cards_version: first.cards_version, names: first.names, seconds: first.seconds, moves: [] });
      me.fr = page.frameLocator('#gmqbattle iframe'); me.inner = async fn => { const f = page.frames().find(x => x !== page.mainFrame()); return f ? f.evaluate(fn) : null; };
      return me;
    }
    async function pollOnce(me) {
      if (me.left || me.done || me.closed) return null;
      try { const st = await me.page.evaluate(() => GMQBattleOwn.isOpen() ? GMQBattleOwn.liveState() : null); if (!st) return null;
        const a = await me.call({ action: 'live', battle: me.bid, seen: st.seen, wait: st.wait }); await me.page.evaluate(a => GMQBattleOwn.receive(a), a); return a; } catch (e) { return null; }
    }
    /* a child: on their turn, taps a card (as a child does) or makes a choice (the clever way, on a copy) */
    async function child(me, idle) {
      if (me.left || me.done || me.closed) return 'gone';
      const s = await me.inner(() => { const U = GMQB.U, LV = GMQB.LV; if (!U.S || !LV || !LV.begun) return 'start'; if (U.S.over) return 'over'; if (U.anim) return 'busy';
        if (U.phase === 'pick') return 'pick'; if (U.req && LV.done) return 'choose'; return 'wait'; }).catch(() => 'busy');
      if (idle) return s;
      if (s === 'pick') { const k = await me.fr.locator('.hc.mine').count(); if (k) { await me.fr.locator('.hc.mine').nth(Math.floor(Math.random() * k)).click(); await me.fr.locator('#playit').click().catch(() => {}); } }
      else if (s === 'choose') await me.inner(() => { const U = GMQB.U, T = JSON.parse(JSON.stringify(U.S)); T.opts.cpu = 'clever'; const ch = GMQB.B.cpuChoose(T, U.req); if (GMQB.LV.done) GMQB.LV.done(ch); });
      return s;
    }
    const state = me => me.inner(() => { const S = GMQB.U.S; return S ? JSON.parse(JSON.stringify({ P: S.P, ord: S.ord, round: S.round, seed: S.seed, lv: S.lv, over: S.over })) : null; });
    const mirror = (a, b) => { if (!a || !b) return 'no battle'; for (let s = 0; s < 2; s++) { const x = a.P[a.ord[s]], y = b.P[b.ord[s]];
      if (JSON.stringify(x.parts) !== JSON.stringify(y.parts) || x.shield !== y.shield || x.hand.join() !== y.hand.join() || x.deck.join() !== y.deck.join()) return 'seat ' + s; }
      return a.round === b.round && a.seed === b.seed && a.lv.n === b.lv.n ? '' : 'round, dice or moves'; };

    // ---- 1 and 2: a whole battle
    const B1 = await start(); ok(!!B1, 'the room: an invite and a yes start a live battle');
    const A = await iPad(0, MI, B1, 1180, 745), B = await iPad(1, AR, B1, 820, 1180);
    ok(A.first.seed === B.first.seed && A.first.deck === 'practice' && A.first.names[1].cadet === 'Cadet Arjun' && A.first.seconds === 4, 'both pages get the same start from the server: the seed, the practice deck, the names, the time', [A.first.seed, B.first.seed, A.first.names]);
    await A.fr.locator('#ownsetup.open').waitFor({ timeout: 15000 }); await B.fr.locator('#ownsetup.open').waitFor({ timeout: 15000 });
    ok((await A.fr.locator('#otitle').textContent()) === 'A live battle with Cadet Arjun' && (await B.fr.locator('#otitle').textContent()) === 'A live battle with Cadet Mikayla', 'each child\'s first screen names the classmate the server sent', [await A.fr.locator('#otitle').textContent()]);
    if (SHOTS) { await A.page.screenshot({ path: path.join(SHOTS, 'server_live_start_ipad_sideways.png') }); await B.page.screenshot({ path: path.join(SHOTS, 'server_live_start_ipad_upright.png') }); }
    await A.fr.locator('#ogo').click(); await B.fr.locator('#ogo').click();
    let idleDone = false, checks = 0, worst = '', timeouts = 0, last = null;
    for (let t = 0; t < 3000 && !(A.over && B.over); t++) {
      const pa = await pollOnce(A); const pb = await pollOnce(B); if (pa) last = pa;
      const moves = pa ? pa.count : 0;
      const a = await child(A), b = await child(B, !idleDone && moves > 8);
      if (!idleDone && moves > 8 && (b === 'pick' || b === 'choose')) {        // Arjun lets one choice run out of time
        const until = Date.now() + 15000; let got = false;
        while (!got && Date.now() < until) { const x = await pollOnce(A); await pollOnce(B); got = !!(x && x.moves.some(m => m.timeout && m.seat === 1)); await sleep(250); }
        idleDone = got;
      }
      if (t % 6 === 0) { const x = await state(A), y = await state(B); if (x && y && x.lv.n === y.lv.n) { checks++; const m = mirror(x, y); if (m) worst = m + ' at move ' + x.lv.n; } }
      await sleep(50);
    }
    const end1 = await MI({ action: 'live', battle: B1, seen: 0 }); timeouts = end1.moves.filter(m => m.timeout).length;
    ok(idleDone && timeouts >= 1, 'a choice that ran out of time: the server wrote a numbered timeout, and both iPads let the computer make it', timeouts);
    ok(!worst && checks > 3, `all through the battle the two iPads stayed exact mirrors (${checks} looks)`, worst);
    ok(!!(A.over && B.over), 'the battle ends on both iPads', [A.over && A.over.result, B.over && B.over.result]);
    ok(A.over && B.over && A.over.winner === B.over.winner, 'both iPads report the same winner, by seat', A.over && [A.over.winner, B.over.winner]);
    ok(end1.status === 'over' && end1.result && end1.result.winner === (A.over && A.over.winner), 'the server compares the two reports and says the battle is over, with that winner', [end1.status, end1.result]);
    ok(A.over && A.over.record && A.over.record.moves.length === end1.moves.length && end1.moves.every((m, i) => m.n === i + end1.moves[0].n) && end1.moves[0].n <= 1, 'the record each iPad sends is the server\'s numbered list of moves, in order from the piece\'s first number', [A.over && A.over.record && A.over.record.moves.length, end1.moves.length]);
    ok(A.refused === 0 && B.refused === 0 && A.sent > 5 && B.sent > 5, 'the server refused no move the piece sent (the next number, from its own seat)', [A.sent, A.refused, B.sent, B.refused]);
    if (SHOTS) await A.page.screenshot({ path: path.join(SHOTS, 'server_live_end_ipad_sideways.png') });
    ok(!A.errs.length && !B.errs.length, 'no error on either page', A.errs.concat(B.errs));
    await A.ctx.close(); await B.ctx.close();

    // ---- 3. a child leaves in the middle
    const B2 = await start(); const C = await iPad(0, MI, B2, 390, 760), D = await iPad(1, AR, B2, 1180, 745);
    await C.fr.locator('#ogo').click(); await D.fr.locator('#ogo').click();
    for (let t = 0; t < 1500; t++) { const x = await pollOnce(C); await pollOnce(D); if (x && x.count >= 10) break; await child(C); await child(D); await sleep(50); }
    await D.call({ action: 'live_leave', battle: B2 }); D.closed = true; await D.ctx.close();             /* Arjun leaves, and closes the iPad */
    const t0 = Date.now(); let away = false;
    for (let t = 0; t < 3000 && !C.over; t++) { const x = await pollOnce(C); if (x && x.away[1]) away = true; await child(C); await sleep(40); }
    ok(away, 'the iPad that stays is told the classmate is away');
    ok(!!C.over && Date.now() - t0 < 120000, 'the computer flies the ship of the child who left, at once, to the end', [!!C.over, Date.now() - t0]);
    await sleep(4600 + 2000); const end2 = await MI({ action: 'live', battle: B2, seen: 0 });
    ok(end2.status === 'over' && end2.result && end2.result.one_side === true, 'the child who stayed reports the end, and it stands (the other is away)', [end2.status, end2.result]);
    ok(end2.moves.some(m => m.timeout && m.seat === 1), 'the choices of the child who left are timeout moves, made by the computer on the iPad that stayed');
    ok(!C.errs.length, 'no error on the page that stayed', C.errs); await C.ctx.close();

    // ---- 3b. a battle that runs out of its time (30 minutes; here 3 seconds) while both children still play: the piece is told it ended
    const B3 = await start(); const E = await iPad(0, MI, B3, 1180, 745), F = await iPad(1, AR, B3, 820, 1180);
    await E.fr.locator('#ogo').click(); await F.fr.locator('#ogo').click();
    for (let t = 0; t < 400; t++) { const x = await pollOnce(E); await pollOnce(F); if (x && x.count >= 4) break; await child(E); await child(F); await sleep(50); }
    fs.writeFileSync(EXTRA, JSON.stringify({ live_seconds: 4, live_minutes: 0.05 })); await sleep(3300);
    let saidEnd = false; for (let t = 0; t < 60 && !saidEnd; t++) { await pollOnce(E); await pollOnce(F); saidEnd = /has ended before the last round/.test(await E.fr.locator('body').textContent().catch(() => '')); await sleep(150); }
    const e3 = await MI({ action: 'live', battle: B3, seen: 0 }); fs.writeFileSync(EXTRA, JSON.stringify({ live_seconds: 4 }));
    ok(saidEnd && e3.status === 'over' && e3.ended === 'unfinished', 'a battle that runs out of time: the iPad says it has ended and nothing moves (the server keeps "unfinished" for the Desk)', [saidEnd, e3.status, e3.ended]);
    ok(!E.errs.length && !F.errs.length, 'no error on either page when a battle runs out of time', E.errs.concat(F.errs)); await E.ctx.close(); await F.ctx.close();

    // ---- 4. the Desk
    const tl = await T({ action: 't_live', class: CODE }); const r1 = tl.live.find(r => r.id === B1), r2 = tl.live.find(r => r.id === B2);
    ok(r1 && r1.first_names.join() === 'Mikayla,Arjun' && r1.status === 'over' && r1.timeouts >= 1 && r2 && r2.status === 'over', 'the Desk lists both live battles, with first names, how each ended and the choices the computer made', [r1, r2]);
    ok(serverErrors === 0, 'the server never failed (no 500)', serverErrors);
  } catch (e) { bad.push('FAILED ' + e.stack); }
  finally { await browser.close(); srv.kill(); fs.rmSync(TMP, { recursive: true, force: true }); }
  for (const t of bad) console.log('  PROBLEM', t);
  console.log('RESULT:', bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0);
})();

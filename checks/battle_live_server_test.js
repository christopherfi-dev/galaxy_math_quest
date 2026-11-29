// Battle thread, 29 November. A live battle end to end: the server thread's real PHP server (engines/gmq-world/server, api/gmq-world-live.php)
// and the battle thread's piece (docs/battle/own.html) in two browser pages, one for each child. This test plays the game's part:
// it finds the battle in the battle room, opens the piece with opts.live, polls `live` every half second with GMQBattleOwn.liveState(),
// hands each answer to GMQBattleOwn.receive(), posts the child's moves (live_move), a leave (live_leave), and the result (live_end).
// [Source: Marc, 29 November: live battles go, the practice deck first, 1 minute to choose, a child who leaves: the computer flies their ship.]
// Made-up cadets only. Run: node checks/battle_live_server_test.js       The last line is "ALL OK" or the list of what failed.
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), SRC = path.join(ROOT, 'engines', 'gmq-world', 'server');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqlive2-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9700 + Math.floor(Math.random() * 200);
fs.cpSync(SRC, WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => ''], 'live_seconds' => 10];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const FILE = 'file://' + path.resolve(ROOT, 'docs', 'battle', 'own.html');
const bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 300) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = () => { let cookie = ''; return async body => { const r = await fetch(`http://127.0.0.1:${PORT}/api/gmq-world-api.php`, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify(body) });
  const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0]; let j = {}; try { j = await r.json(); } catch (e) {} return Object.assign(j, { http: r.status }); }; };
const game = jobs => ({ mode: 'station', done: {}, cards: [], secrets: [], log: Array.from({ length: jobs }, (_, i) => ({ what: 'Job ' + i })), bat: { used: 0 } });

(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch();
  try {
    const T = api(); await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const kid = async name => { const c = api(); const j = await c({ action: 'join', class: CODE, name, pin: '2468' }); await c({ action: 'save', state: game(30), rev: j.rev, caps: ['rev'] }); return c; };
    async function meet(a, b, bName) {   // the battle room: a invites b (by name: others may still be in the room), b says yes
      await a({ action: 'room', here: true }); await b({ action: 'room', here: true });
      const other = (await a({ action: 'room' })).here.find(h => h.cadet === 'Cadet ' + bName); const inv = await a({ action: 'invite', to: other.id });
      const ro = await b({ action: 'room' }); const yes = await b({ action: 'invite_answer', id: ro.invites[0].id, yes: true });
      return yes.battle.id;
    }
    /* one iPad: the game's part, around the piece */
    async function iPad(seat, call, BID, size) {
      const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 1, hasTouch: true }); const page = await ctx.newPage(); const errs = [];
      page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); page.on('dialog', d => d.accept());
      const me = { seat, page, ctx, errs, over: null, done: null, refused: 0, sent: 0, call };
      await page.exposeFunction('__send', async m => { me.sent++; const a = await call({ action: 'live_move', battle: BID, move: m }); if (a.http === 409) me.refused++; if (a.moves) await page.evaluate(x => GMQBattleOwn.receive(x), a).catch(() => {}); });
      await page.exposeFunction('__leave', async () => { me.left = true; await call({ action: 'live_leave', battle: BID }); });
      await page.exposeFunction('__over', async r => { me.over = r; me.end = await call({ action: 'live_end', battle: BID, result: { winner: r.winner, rounds: r.rounds, rec: r.record } }); });
      await page.exposeFunction('__done', r => { me.done = r; });
      await page.goto(FILE);
      const first = await call({ action: 'live', battle: BID, seen: 0, wait: null });
      await page.evaluate(o => GMQBattleOwn.open({ send: m => window.__send(m), leave: b => window.__leave(b), over: r => window.__over(r) },
        { live: o, back: 'Back to the Launch Bay', fast: true }, r => window.__done(r)),
        { battle: BID, seat: first.seat, seed: first.seed, deck: first.deck, cards_version: first.cards_version, names: first.names, seconds: first.seconds, moves: first.moves });
      me.first = first; me.fr = page.frameLocator('#gmqbattle iframe');
      me.inner = async fn => { const f = page.frames().find(x => x !== page.mainFrame()); return f ? f.evaluate(fn) : null; };
      return me;
    }
    async function poll(me, BID) {
      if (me.done || me.left) return;
      const st = await me.page.evaluate(() => GMQBattleOwn.isOpen() ? GMQBattleOwn.liveState() : null).catch(() => null); if (!st) return;
      const a = await me.call({ action: 'live', battle: BID, seen: st.seen, wait: st.wait }); me.last = a;
      await me.page.evaluate(x => GMQBattleOwn.receive(x), a).catch(() => {});
    }
    async function child(me) {
      if (me.done || me.left) return;
      const s = await me.inner(() => { const U = GMQB.U, LV = GMQB.LV; if (!U.S || !LV || !LV.begun) return 'start'; if (U.S.over) return 'over'; if (U.anim) return 'busy'; if (U.phase === 'pick') return 'pick'; if (U.req && LV.done) return 'choose'; return 'wait'; }).catch(() => 'busy');
      if (s === 'start') { await me.fr.locator('#ogo').click().catch(() => {}); }
      else if (s === 'pick') { const k = await me.fr.locator('.hc.mine').count(); if (k) { await me.fr.locator('.hc.mine').nth(Math.floor(Math.random() * k)).click(); await me.fr.locator('#playit').click().catch(() => {}); } }
      else if (s === 'choose') { await me.inner(() => { const U = GMQB.U, T = JSON.parse(JSON.stringify(U.S)); T.opts.cpu = 'clever'; const ch = GMQB.B.cpuChoose(T, U.req); if (GMQB.LV.done) GMQB.LV.done(ch); }); }
      return s;
    }
    const state = me => me.inner(() => { const S = GMQB.U.S; return S ? JSON.parse(JSON.stringify({ P: S.P, ord: S.ord, round: S.round, seed: S.seed, n: S.lv.n })) : null; });
    const mirror = (a, b) => { if (!a || !b) return 'no battle'; for (let s = 0; s < 2; s++) { const x = a.P[a.ord[s]], y = b.P[b.ord[s]]; if (JSON.stringify(x.parts) !== JSON.stringify(y.parts) || x.shield !== y.shield || x.hand.join() !== y.hand.join()) return 'seat ' + s; } return a.seed === b.seed ? '' : 'dice'; };

    // ---------- 1. a whole battle through the real server ----------
    {
      const N = await kid('Nova'), O = await kid('Orbit'); await O({ action: 'ship_pick', name: 'Kind Fox' });
      const BID = await meet(N, O, 'Orbit');
      const A = await iPad(0, N, BID, [1180, 745]), Bp = await iPad(1, O, BID, [820, 1180]);
      want('the server and the piece agree on the card list (cards_version), so the battle can start', A.first.cards_version === await A.page.evaluate(() => GMQBattleOwn.cardList().version), A.first.cards_version);
      await A.fr.locator('#ownsetup.open').waitFor();
      want('each child\'s first screen names the classmate as the server does ("Cadet" and the first name)', (await A.fr.locator('#otitle').textContent()) === 'A live battle with Cadet Orbit' && (await Bp.fr.locator('#otitle').textContent()) === 'A live battle with Cadet Nova' && /Kind Fox/.test(await A.fr.locator('#oenemy').textContent()));
      let looks = 0, worst = '';
      for (let t = 0; t < 3000 && !(A.over && Bp.over); t++) {
        await poll(A, BID); await poll(Bp, BID); await child(A); await child(Bp);
        if (t % 3 === 2) { const x = await state(A), y = await state(Bp); if (x && y && x.n === y.n) { looks++; const m = mirror(x, y); if (m) worst = m + ' at move ' + x.n; } }
        await sleep(40);
      }
      want('the battle ends on both iPads, through the real server', !!(A.over && Bp.over), JSON.stringify([A.over && A.over.result, Bp.over && Bp.over.result]));
      want('all through it the two iPads were exact mirrors (' + looks + ' looks)', looks > 3 && !worst, worst);
      want('the server took every move (none refused: each came with the next number, from its own seat)', A.refused + Bp.refused === 0 && A.sent + Bp.sent > 10, A.refused + '+' + Bp.refused + ' of ' + (A.sent + Bp.sent));
      for (let t = 0; t < 10; t++) { await poll(A, BID); await poll(Bp, BID); await sleep(100); }
      const a = await N({ action: 'live', battle: BID, seen: 0, wait: null });
      want('both iPads reported the same winner, and the server closed the battle as over (not disputed)', a.status === 'over' && A.over && Bp.over && A.over.winner === Bp.over.winner, a.status + ' ' + JSON.stringify(a.result));
      want('the server\'s list of moves is the record each iPad sent', A.over && a.count === A.over.record.moves.length, a.count + ' and ' + (A.over && A.over.record.moves.length));
      want('no error on either page', !A.errs.length && !Bp.errs.length, A.errs.concat(Bp.errs).join(' | '));
      await A.ctx.close(); await Bp.ctx.close();
    }
    // ---------- 2. a child leaves: the computer flies their ship, through the real server ----------
    {
      const P = await kid('Pixel'), V = await kid('Vega');
      const BID = await meet(P, V, 'Vega');
      const A = await iPad(0, P, BID, [390, 760]), Bp = await iPad(1, V, BID, [1180, 745]);
      for (let t = 0; t < 400 && ((await state(A)) || { n: 0 }).n < 6; t++) { await poll(A, BID); await poll(Bp, BID); await child(A); await child(Bp); await sleep(40); }
      await Bp.fr.locator('#bnew').click(); await sleep(500);
      want('Leave: the game posts live_leave, and the battle closes on that iPad', Bp.left && !!Bp.done && Bp.done.why === 'left', JSON.stringify(Bp.done));
      const said = new Set();
      for (let t = 0; t < 2500 && !A.over; t++) { await poll(A, BID); await child(A); if (t % 5 === 0) said.add(await A.fr.locator('#msg').textContent().catch(() => '')); await sleep(40); }
      want('the child who stayed finishes the battle: the server times out every choice of the child who left, at once', !!A.over, A.over && A.over.result);
      want('and is told "Cadet Vega is away: the computer flies their ship."', [...said].some(x => /Cadet Vega is away: the computer flies their ship\./.test(x)), [...said].filter(x => /Vega/.test(x)).slice(0, 3).join(' | '));
      want('no error on either page (2)', !A.errs.length && !Bp.errs.length, A.errs.concat(Bp.errs).join(' | '));
      await A.ctx.close(); await Bp.ctx.close();
    }
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'FAILED: ' + bad.join('; ') : 'ALL OK');
  process.exit(bad.length ? 1 : 0);
})();

// Battle thread, 29 November. A live battle between two children on two iPads (Marc: live battles go, the practice deck first),
// played in two browser pages at once through the game's piece (docs/battle/own.html), with a stand-in for the server thread's API:
// numbered moves (the next number only, from the sender's own seat), every move passed to both iPads, a clock for each choice,
// "time is up" as a numbered move, and a child who leaves (the computer flies their ship).
// Run:  node checks/battle_live_test.js [folder for pictures]
// The last line is "ALL OK" or the list of what failed.
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'docs', 'battle', 'own.html');
const SHOTS = process.argv[2] || null;
const bad = [];
function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra ? ': ' + extra : '')); if (!ok) bad.push(label); }
const NAMES = [{ cadet: 'Cadet Lyra', ship: 'Swift Comet' }, { cadet: 'Cadet Arjun', ship: 'Quiet Nebula' }];
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* the stand-in server: one live battle */
function Server(seed, seconds) {
  return { seed, seconds, moves: [], clock: null, away: [false, false], status: 'on', results: [null, null], refused: 0, timeouts: 0,
    send(seat, m) { if (!m || +m.n !== this.moves.length || +m.seat !== seat || this.status !== 'on') { this.refused++; return false; } this.moves.push(m); this.clock = null; return true; },   // moves count from 0, as the real server
    poll(seat, st) {
      const w = st && st.wait;
      if (w && +w.n === this.moves.length) {
        if (!this.clock || this.clock.n !== w.n) this.clock = { n: w.n, seat: w.seat, at: Date.now(), round: w.round };
        if (this.away[w.seat] || Date.now() - this.clock.at > this.seconds * 1000) { this.moves.push({ n: w.n, round: w.round, seat: w.seat, timeout: true }); this.timeouts++; this.clock = null; }
      }
      const seen = (st && st.seen) || 0;
      return { status: this.status, seat, seed: this.seed, deck: 'practice', names: NAMES, seconds: this.seconds, moves: this.moves.slice(seen),
        clock: this.clock ? { n: this.clock.n, seat: this.clock.seat, left_ms: Math.max(0, this.seconds * 1000 - (Date.now() - this.clock.at)) } : null, away: this.away.slice() };
    } };
}
(async () => {
  const browser = await chromium.launch();
  async function iPad(seat, w, h, server, opts) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('dialog', d => d.accept());
    const me = { seat, page, ctx, errs, over: null, done: null, left: false };
    await page.exposeFunction('__send', m => { server.send(seat, m); });
    await page.exposeFunction('__leave', () => { me.left = true; server.away[seat] = true; });
    await page.exposeFunction('__over', r => { me.over = r; server.results[seat] = r; });
    await page.exposeFunction('__done', r => { me.done = r; });
    await page.goto(FILE);
    await page.evaluate(o => GMQBattleOwn.open({ send: m => window.__send(m), leave: b => window.__leave(b), over: r => window.__over(r) },
      { live: o, back: 'Back to the Launch Bay', again: false, fast: o.fast }, r => window.__done(r)),
      Object.assign({ battle: 'demo-live', seat, seed: server.seed, deck: 'practice', cards_version: opts.version, names: NAMES, seconds: server.seconds, moves: opts.moves || [], fast: opts.fast !== false }));
    me.fr = page.frameLocator('#gmqbattle iframe');
    me.inner = async fn => { const f = page.frames().find(x => x !== page.mainFrame()); return f ? f.evaluate(fn) : null; };
    return me;
  }
  async function pollOnce(me, server) {
    if (me.left || me.done) return;
    try {
      const st = await me.page.evaluate(() => GMQBattleOwn.isOpen() ? GMQBattleOwn.liveState() : null);
      if (!st) return;
      const a = server.poll(me.seat, st);
      await me.page.evaluate(a => GMQBattleOwn.receive(a), a);
    } catch (e) { /* the page is reloading */ }
  }
  /* a child: on their turn, a card from the hand (tapped, as a child does) or a choice (made the clever way, on a copy) */
  async function child(me, opts) {
    if (me.left || me.done) return 'gone';
    const s = await me.inner(() => { const U = GMQB.U, LV = GMQB.LV; if (!U.S || !LV || !LV.begun) return 'start'; if (U.S.over) return 'over'; if (U.anim) return 'busy';
      if (U.phase === 'pick') return 'pick'; if (U.req && LV.done) return 'choose'; return 'wait'; }).catch(() => 'busy');
    if (s === 'pick' && !(opts && opts.idle)) {
      const k = await me.fr.locator('.hc.mine').count();
      if (k) { await me.fr.locator('.hc.mine').nth(Math.floor(Math.random() * k)).click(); await me.fr.locator('#playit').click().catch(() => {}); }
    } else if (s === 'choose' && !(opts && opts.idle)) {
      await me.inner(() => { const U = GMQB.U, T = JSON.parse(JSON.stringify(U.S)); T.opts.cpu = 'clever'; const ch = GMQB.B.cpuChoose(T, U.req); if (GMQB.LV.done) GMQB.LV.done(ch); });
    }
    return s;
  }
  function mirror(a, b) {   // seat 0's iPad and seat 1's: exact mirrors
    if (!a || !b) return 'no battle';
    for (let s = 0; s < 2; s++) { const x = a.P[a.ord[s]], y = b.P[b.ord[s]];
      if (JSON.stringify(x.parts) !== JSON.stringify(y.parts) || x.shield !== y.shield || x.hand.join() !== y.hand.join() || x.deck.join() !== y.deck.join()) return 'seat ' + s; }
    return a.round === b.round && a.seed === b.seed && a.lv.n === b.lv.n ? '' : 'round, dice or moves';
  }
  const state = me => me.inner(() => { const S = GMQB.U.S; return S ? JSON.parse(JSON.stringify({ P: S.P, ord: S.ord, round: S.round, seed: S.seed, lv: S.lv, over: S.over, log: S.log.length })) : null; });
  const version = await (async () => { const ctx = await browser.newContext(); const p = await ctx.newPage(); await p.goto(FILE); const v = await p.evaluate(() => GMQBattleOwn.cardList().version); await ctx.close(); return v; })();

  // ---------- 1. a whole battle, both children present; one choice runs out of time ----------
  {
    const server = Server(31337, 10);
    const A = await iPad(0, 1180, 745, server, { version }), Bp = await iPad(1, 820, 1180, server, { version });
    await A.fr.locator('#ownsetup.open').waitFor(); await Bp.fr.locator('#ownsetup.open').waitFor();
    want('live: each child\'s first screen names the classmate', (await A.fr.locator('#otitle').textContent()) === 'A live battle with Cadet Arjun' && (await Bp.fr.locator('#otitle').textContent()) === 'A live battle with Cadet Lyra');
    want('live: the first screen says the rules of a live battle in words (the time, the computer, the practice deck)', /You have 10 seconds for each choice; if time runs out, the computer chooses for you\. If you leave, the computer flies your ship to the end\./.test(await A.fr.locator('#ostory').textContent()) && /Quiet Nebula/.test(await A.fr.locator('#oenemy').textContent()) && (await A.fr.locator('#oback').textContent()) === 'Leave');
    await A.fr.locator('#ogo').click(); await Bp.fr.locator('#ogo').click();
    const s0 = await state(A), s1 = await state(Bp);
    want('live: the second iPad runs the battle turned round: each child\'s own ship is side 0', JSON.stringify(s0.ord) === '[0,1]' && JSON.stringify(s1.ord) === '[1,0]' && s0.P[0].hand.join() === s1.P[1].hand.join() && s0.P[1].hand.join() === s1.P[0].hand.join());
    want('live: both iPads start as exact mirrors', mirror(s0, s1) === '', mirror(s0, s1));
    let idleOnce = false, sawWait = '', sawClock = false, checks = 0, worst = '', steps = 0, shot = false;
    for (let t = 0; t < 2500; t++) {
      await pollOnce(A, server); await pollOnce(Bp, server);
      const a = await child(A), b = await child(Bp, { idle: !idleOnce && server.moves.length > 8 });
      if (!idleOnce && server.moves.length > 8 && b === 'choose' || (!idleOnce && server.moves.length > 8 && b === 'pick')) {   // seat 1 lets one choice run out of time
        const before = server.timeouts; const until = Date.now() + 14000;
        while (server.timeouts === before && Date.now() < until) { await pollOnce(A, server); await pollOnce(Bp, server); await sleep(200); }
        idleOnce = server.timeouts > before;
      }
      if (a === 'wait') { const tx = await A.fr.locator('#msg').textContent(); if (!sawWait || !sawClock) { sawWait = tx; sawClock = await A.inner(() => document.getElementById('lclock').style.display !== 'none'); } }
      if (SHOTS && !shot && b === 'pick') { shot = true; await Bp.page.screenshot({ path: path.join(SHOTS, 'live_seat1_pick_ipad_upright.png') }); await A.page.screenshot({ path: path.join(SHOTS, 'live_seat0_waiting_ipad_sideways.png') }); }
      if (++steps % 6 === 0) {
        const x = await state(A), y = await state(Bp);
        if (x && y && x.lv.n === y.lv.n) { checks++; const m = mirror(x, y); if (m) worst = m + ' at move ' + x.lv.n; }
      }
      if (A.over && Bp.over) break;
      await sleep(60);
    }
    want('live: a classmate\'s turn says so, with their name, and shows the clock bar', /Cadet Arjun (goes first|is choosing|is placing|is sharing|is moving)/.test(sawWait) && sawClock, sawWait);
    want('live: all through the battle the two iPads stay exact mirrors (' + checks + ' looks)', !worst && checks > 3, worst);
    want('live: a choice that ran out of time was made by the computer on both iPads, from the server\'s numbered move', idleOnce && server.timeouts >= 1);
    want('live: the battle ends on both iPads', !!(A.over && Bp.over), JSON.stringify([A.over && A.over.result, Bp.over && Bp.over.result]));
    if (A.over && Bp.over) {
      want('live: both iPads report the same winner, by seat (what the server compares)', A.over.winner === Bp.over.winner, A.over.winner + ' and ' + Bp.over.winner);
      want('live: each child is told the result from their own side (won and lost, or both a tie)', (A.over.winner === -1 && A.over.result === 'tie' && Bp.over.result === 'tie') || (A.over.result === (A.over.winner === 0 ? 'won' : 'lost') && Bp.over.result === (Bp.over.winner === 1 ? 'won' : 'lost')), A.over.result + ' / ' + Bp.over.result);
      want('live: the record is the server\'s list, and GMQBattle.replayLive plays it to the same winner', await A.page.evaluate(r => { const f = document.querySelector('#gmqbattle iframe').contentWindow, B = f.GMQBattle, pd = B.practiceDeck();   /* both seats fly the practice ship (B.practiceShip, the one setting) */
        const R = B.replayLive({ seed: r.record.start.seed, opts: B.defaults(), kinds: [B.practiceShip(), B.practiceShip()], decks: [pd, pd.slice()], lvl2: [[], []] }, r.record.moves); return !!R.over && (R.over.winner < 0 ? -1 : B.seatOf(R, R.over.winner)) === r.winner && r.record.moves.length > 10; }, A.over));
      want('live: no "Battle again" at the end (a new battle starts in the Launch Bay)', await A.fr.locator('#again').count() === 0 && await A.fr.locator('#goback').count() === 1);
      if (SHOTS) await A.page.screenshot({ path: path.join(SHOTS, 'live_end_ipad_sideways.png') });
      await A.fr.locator('#goback').click(); await sleep(300);
      want('live: Back closes the battle and the game hears it (with the battle\'s id)', !!A.done && A.done.why === 'finished' && A.done.battle === 'demo-live', JSON.stringify(A.done && [A.done.why, A.done.battle]));
    }
    want('live: the server refused no move (every move came with the next number, from its own seat)', server.refused === 0, server.refused);
    want('live: no error on either page', !A.errs.length && !Bp.errs.length, A.errs.concat(Bp.errs).join(' | '));
    await A.ctx.close(); await Bp.ctx.close();
  }

  // ---------- 2. a child closes the game in the middle and comes back; then leaves on purpose ----------
  {
    const server = Server(777, 10);
    let A = await iPad(0, 390, 760, server, { version }), Bp = await iPad(1, 1180, 745, server, { version });
    await A.fr.locator('#ogo').click(); await Bp.fr.locator('#ogo').click();
    for (let t = 0; t < 600 && server.moves.length < 12; t++) { await pollOnce(A, server); await pollOnce(Bp, server); await child(A); await child(Bp); await sleep(60); }
    if (SHOTS) await A.page.screenshot({ path: path.join(SHOTS, 'live_phone.png') });
    // seat 1 closes the game; opened again, the game hands in the moves so far
    await Bp.ctx.close();
    Bp = await iPad(1, 1180, 745, server, { version, moves: server.moves.slice() });
    await Bp.fr.locator('#ogo').click();
    for (let t = 0; t < 30; t++) { await pollOnce(A, server); await pollOnce(Bp, server); await sleep(80); }
    const x = await state(A), y = await state(Bp);
    want('live: a child who closed the game and came back is on the same move, the same battle', x && y && x.lv.n === y.lv.n && mirror(x, y) === '', x && y ? x.lv.n + ' / ' + y.lv.n + ' ' + mirror(x, y) : 'no state');
    // now seat 1 leaves on purpose
    await Bp.fr.locator('#bnew').click(); await sleep(400);
    want('live: Leave tells the game (live_leave) and closes the battle', Bp.left && !!Bp.done && Bp.done.why === 'left', JSON.stringify(Bp.done));
    const said = new Set();
    for (let t = 0; t < 1500 && !A.over; t++) { await pollOnce(A, server); await child(A); said.add(await A.fr.locator('#msg').textContent().catch(() => '')); await sleep(40); }
    want('live: after a child leaves, the computer flies their ship to the end, and the other child finishes the battle', !!A.over && server.timeouts > 0, A.over ? A.over.result + ' after ' + server.timeouts + ' moves by the computer' : 'not over');
    want('live: the child who stayed is told the classmate is away, and that the computer flies their ship (not "ran out of time")', [...said].some(x => /Cadet Arjun is away: the computer flies their ship\./.test(x)) && ![...said].some(x => /Cadet Arjun ran out of time/.test(x)), [...said].filter(x => /Arjun/.test(x)).slice(0, 3).join(' | '));
    want('live: no error on either page (2)', !A.errs.length && !Bp.errs.length, A.errs.concat(Bp.errs).join(' | '));
    await A.ctx.close(); await Bp.ctx.close();
  }

  // ---------- 3. the two iPads hold different card lists ----------
  {
    const server = Server(5, 3);
    const A = await iPad(0, 820, 1180, server, { version: 'an older list' });
    await A.fr.locator('#ownsetup.open').waitFor();
    want('live: different cards on the two iPads: "Please reload the game", and no Start', (await A.fr.locator('#otitle').textContent()) === 'Please reload the game' && !(await A.fr.locator('#ogo').isVisible()));
    if (SHOTS) await A.page.screenshot({ path: path.join(SHOTS, 'live_reload_ipad_upright.png') });
    await A.fr.locator('#oback').click(); await sleep(300);
    want('live: Back then tells the game why (reload), and the server hears the child left', !!A.done && A.done.why === 'reload' && A.left, JSON.stringify(A.done));
    await A.ctx.close();
  }
  // [124.17; 124.21] across the card version change: an iPad with cards v1.5 against a server (or a classmate's game) still on v1.4 is told to reload, and does not start
  {
    const server = Server(5, 3);
    const A = await iPad(0, 820, 1180, server, { version: 'catalogue v1.4, 2026-12-06' });
    await A.fr.locator('#ownsetup.open').waitFor();
    const mine = await A.page.evaluate(() => GMQBattleOwn.cardList().version);
    want('live: across the card change (this iPad ' + mine + ', the battle v1.4): "Please reload the game", and no Start', /v1\.5/.test(mine) && (await A.fr.locator('#otitle').textContent()) === 'Please reload the game' && !(await A.fr.locator('#ogo').isVisible()));
    await A.ctx.close();
  }
  await browser.close();
  console.log(bad.length ? 'FAILED: ' + bad.join('; ') : 'ALL OK');
  process.exit(bad.length ? 1 : 0);
})();

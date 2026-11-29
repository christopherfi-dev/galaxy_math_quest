// [server 0.4] Live battles between classmates, on the server, with pretend iPads that play a scripted list of steps (the battle itself
// runs on the iPads: the battle thread's GMQBattle; the server only keeps the order, the clock, who is away, and the result).
// [Source: Marc, 29 November 2026, decision 1: live battles go, the practice deck first, 1 minute to choose, a child who leaves: the computer
// flies their ship; decision 4: from the same count.] The API is the one sent to the battle thread on 29 November (README: Live battles).
//   1. the battle room: who is here; invites (no, run out, cancelled, to a child not here, with no battles left); a yes starts the battle
//      and uses one battle from each child
//   2. a battle of 18 steps: moves in order, only from their own seat; a move out of turn, twice, or for the other seat is refused
//   3. the clock: a choice not made in time is made by the computer (a timeout move); an away child's choices time out at once;
//      leaving on purpose; coming back gets every move from the start
//   4. the end: the same winner (over), two winners (disputed), out of step (broken: both get their battle back), one iPad only
//      while the other is away, 30 minutes (unfinished), both leave (unfinished)
//   5. the Desk: every live battle, with first names; the switch that turns live battles off
//   6. five battles at once: 10 iPads, every move, both iPads always hold the same list
// Run: node checks/server_live_test.js
const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), SRC = process.env.SRC || path.join(ROOT, 'engines', 'gmq-world', 'server');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqlive-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9400 + Math.floor(Math.random() * 300);
fs.cpSync(SRC, WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
const EXTRA = path.join(TMP, 'extra.json'); const set = o => fs.writeFileSync(EXTRA, JSON.stringify(o)); set({});
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return array_merge(['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']], json_decode(file_get_contents(${JSON.stringify(EXTRA)}), true) ?: []);`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const bad = []; let errors = 0; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = () => { let cookie = ''; return async body => { const r = await fetch(`http://127.0.0.1:${PORT}/api/gmq-world-api.php`, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify(body) });
  const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0]; let j = {}; try { j = await r.json(); } catch (e) {} if (r.status >= 500) errors++; return Object.assign(j, { http: r.status }); }; };
/* a saved game with N different jobs in the learning log: 3 + floor(N / 3) battles (Marc's decision 5) */
const game = (jobs, used) => ({ mode: 'station', done: {}, cards: [], secrets: [], log: Array.from({ length: jobs }, (_, i) => ({ what: 'Job ' + i })), bat: { used: used || 0 } });
/* a scripted battle: 18 steps; round r is led by seat r % 2; each round: the leader's card, the other's card, then a choice by each */
const SCRIPT = []; for (let r = 0; r < 4; r++) { const L = r % 2; SCRIPT.push({ round: r, seat: L, kind: 'card' }, { round: r, seat: 1 - L, kind: 'card' }, { round: r, seat: L, kind: 'choice' }, { round: r, seat: 1 - L, kind: 'choice' }); }
SCRIPT.push({ round: 4, seat: 0, kind: 'card' }, { round: 4, seat: 1, kind: 'card' });
const waitFor = n => n < SCRIPT.length ? { n, round: SCRIPT[n].round, seat: SCRIPT[n].seat } : null;      /* step n of the script is move n: moves are numbered from 0, as the battle piece counts them */

(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  try {
    const T = api(); await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const kid = async (name, jobs, used) => { const c = api(); const j = await c({ action: 'join', class: CODE, name, pin: '2468' }); await c({ action: 'save', state: game(jobs, used), rev: j.rev, caps: ['rev'] }); return c; };
    const N = await kid('Nova', 30), O = await kid('Orbit', 30), P = await kid('Pixel', 0), V = await kid('Vega', 0, 3);      // Nova, Orbit: 13 battles; Pixel: 3; Vega: none left
    await O({ action: 'ship_pick', name: 'Kind Fox' });

    // ---- 1. the battle room
    let rn = await N({ action: 'room', here: true }); ok(rn.ok && rn.live === true && rn.me.cadet === 'Cadet Nova' && rn.left === 13 && rn.here.length === 0, 'Nova is in the battle room, alone, with 13 battles', rn);
    await O({ action: 'room', here: true }); await V({ action: 'room', here: true }); await P({ action: 'room', here: false });
    rn = await N({ action: 'room' }); const orbit = rn.here.find(h => h.cadet === 'Cadet Orbit'), vega = rn.here.find(h => h.cadet === 'Cadet Vega');
    ok(orbit && orbit.ship === 'Kind Fox' && vega && !rn.here.some(h => h.cadet === 'Cadet Pixel'), 'Nova sees the classmates in the room, as "Cadet" and the first name with the ship name; not Pixel, who left the room', rn.here);
    ok(!JSON.stringify(rn).includes('"orbit"') && !JSON.stringify(rn).includes('pin'), 'no classmate\'s own id or number is sent');
    const pixelId = (await P({ action: 'room', here: true })).ok && (await N({ action: 'room' })).here.find(h => h.cadet === 'Cadet Pixel').id; await P({ action: 'room', here: false });
    ok((await N({ action: 'invite', to: pixelId })).http === 409, 'an invite to a classmate who is not in the room is refused');
    let x = await N({ action: 'invite', to: vega.id }); ok(x.http === 409 && /Cadet Vega cannot battle now/.test(x.error), 'an invite to a classmate with no battles left is refused, kindly', x);
    x = await V({ action: 'invite', to: (await V({ action: 'room' })).here.find(h => h.cadet === 'Cadet Orbit').id }); ok(x.http === 403 && /no battles left/.test(x.error) && /Another battle comes with/.test(x.error), 'a cadet with no battles left cannot invite, and is told what earns the next one', x);
    x = await N({ action: 'invite', to: orbit.id }); ok(x.ok && x.invite.ends_in === 60, 'Nova invites Orbit: the invite lasts 60 seconds', x);
    let ro = await O({ action: 'room' }); ok(ro.invites.length === 1 && ro.invites[0].from.cadet === 'Cadet Nova' && ro.invites[0].deck === 'practice', 'Orbit sees the invite, from Cadet Nova, with the practice deck', ro.invites);
    ok((await N({ action: 'room' })).sent.to.cadet === 'Cadet Orbit', 'Nova sees the invite she sent');
    await O({ action: 'invite_answer', id: ro.invites[0].id, yes: false }); rn = await N({ action: 'room' }); ok(rn.sent === null && rn.answer === 'Cadet Orbit said no thanks.', 'a no: Nova is told kindly', rn.answer);
    set({ invite_seconds: 0.5 }); x = await N({ action: 'invite', to: orbit.id }); await sleep(800); set({});
    ok((await O({ action: 'invite_answer', id: x.invite.id, yes: true })).http === 409 && (await N({ action: 'room' })).answer === 'Cadet Orbit did not answer in time.', 'an invite not answered in time runs out, and Nova is told');
    x = await N({ action: 'invite', to: orbit.id }); await N({ action: 'invite_cancel', id: x.invite.id }); ok((await O({ action: 'invite_answer', id: x.invite.id, yes: true })).http === 409, 'an invite Nova took back cannot be accepted');
    x = await N({ action: 'invite', to: orbit.id }); const yes = await O({ action: 'invite_answer', id: x.invite.id, yes: true });
    ok(yes.ok && yes.battle.seat === 1, 'a yes starts the battle: Orbit is seat 1', yes); const BID = yes.battle.id;
    rn = await N({ action: 'room' }); ok(rn.battle && rn.battle.id === BID && rn.battle.seat === 0 && rn.left === 12, 'Nova\'s next look at the room finds the battle (seat 0), and one battle is used', rn.battle);
    const lo = await O({ action: 'load' }); ok(lo.live_used === 1 && lo.battles.left === 12 && lo.battles.used_live === 1, 'the count the game gets on load says one live battle was used', lo.battles);
    const rp = await P({ action: 'room', here: true }); ok(rp.here.filter(h => h.busy).length === 2, 'a classmate sees both of them as busy');
    ok((await P({ action: 'invite', to: rp.here.find(h => h.cadet === 'Cadet Nova').id })).http === 409, 'an invite to a child in a battle is refused');

    // ---- 2. the battle, in order
    const poll = (c, seen, n) => c({ action: 'live', battle: BID, seen, wait: waitFor(n) });
    let a = await poll(N, 0, 0); const b = await poll(O, 0, 0);
    ok(a.status === 'on' && a.seat === 0 && b.seat === 1 && a.seed === b.seed && a.deck === 'practice' && /^catalogue v1/.test(a.cards_version) && a.seconds === 60, 'both iPads get the same start: the seed, the practice deck, the card list\'s version, 60 seconds', [a.seed, b.seed, a.cards_version]);
    ok(a.names[0].cadet === 'Cadet Nova' && a.names[1].cadet === 'Cadet Orbit' && a.names[1].ship === 'Kind Fox', 'the names: Cadet and first name, with the ship name', a.names);
    ok(a.clock && a.clock.n === 0 && a.clock.seat === 0 && a.clock.left_ms > 55000, 'the clock runs for step 0, Nova\'s card', a.clock);
    ok((await O({ action: 'live_move', battle: BID, move: { n: 0, round: 0, seat: 1, kind: 'card', value: 2 } })).http === 409, 'a move out of turn is refused');
    ok((await O({ action: 'live_move', battle: BID, move: { n: 0, round: 0, seat: 0, kind: 'card', value: 2 } })).http === 409, 'a move for the other seat is refused');
    const C = { 0: N, 1: O }; const seen = { 0: 0, 1: 0 }; const got = { 0: [], 1: [] };
    const step = async n => { const s = SCRIPT[n]; await poll(C[1 - s.seat], seen[1 - s.seat], n); const m = await C[s.seat]({ action: 'live_move', battle: BID, move: { n, round: s.round, seat: s.seat, kind: s.kind, value: s.kind === 'card' ? n % 5 : { part: n % 5 } } });
      ok(m.ok, `step ${n} is taken from seat ${s.seat}`, m); for (const i of [0, 1]) { const v = await poll(C[i], seen[i], n + 1); got[i].push(...v.moves); seen[i] += v.moves.length; } };
    for (let n = 0; n < 6; n++) await step(n);
    ok((await N({ action: 'live_move', battle: BID, move: { n: 3, round: 0, seat: 1, kind: 'card', value: 1 } })).http === 409, 'a move already made cannot be sent again');
    ok(JSON.stringify(got[0]) === JSON.stringify(got[1]) && got[0].length === 6 && got[0].every((m, i) => m.n === i), 'both iPads hold the same 6 moves, in order', got);

    // ---- 3. the clock, away, leaving, coming back
    set({ live_seconds: 1.5 }); await poll(N, seen[0], 6); await poll(O, seen[1], 6); a = await poll(N, seen[0], 6); ok(a.clock && a.clock.seat === SCRIPT[6].seat && a.clock.left_ms <= 1500, 'the clock shows what is left of the minute (here 1.5 seconds)', a.clock);
    await sleep(3800); a = await poll(N, seen[0], 6); const t6 = a.moves.find(m => m.n === 6);
    ok(t6 && t6.timeout === true && t6.seat === SCRIPT[6].seat && t6.round === SCRIPT[6].round, 'a choice not made in time: the server writes a timeout move, and both iPads let the computer choose', a.moves);
    seen[0] += a.moves.length; const bo = await poll(O, seen[1], 7); seen[1] += bo.moves.length; set({});
    await step(7); await step(8);
    set({ live_away: 1 }); await sleep(1300); a = await poll(N, seen[0], 9);         // Orbit has not polled for over a second: away
    const t9 = a.moves.find(m => m.n === 9); ok(SCRIPT[9].seat === 1 && t9 && t9.timeout === true && a.away[1] === true, 'an away child\'s choice times out at once, so Nova does not wait a minute', a);
    seen[0] += a.moves.length; await step(10); set({});
    const back = await O({ action: 'live', battle: BID, seen: 0, wait: null }); ok(back.moves.length === 11 && back.away[1] === false && back.moves.every((m, i) => m.n === i), 'Orbit comes back: every move from the start, and Orbit is no longer away', back.moves.length);
    seen[1] = 11; await O({ action: 'live_leave', battle: BID }); a = await poll(N, seen[0], 11); seen[0] += a.moves.length;
    ok(a.away[1] === true && a.moves.some(m => m.n === 11 && m.timeout && m.seat === SCRIPT[11].seat), 'Orbit leaves: the computer flies Orbit\'s ship at once', a);
    const o2 = await O({ action: 'live', battle: BID, seen: seen[1], wait: waitFor(12) }); seen[1] += o2.moves.length; ok(o2.away[1] === false, 'Orbit comes back after leaving, and plays on');
    for (let n = 12; n < SCRIPT.length; n++) await step(n);
    // ---- 4. the end
    await N({ action: 'live_end', battle: BID, result: { winner: 0, rounds: 5, rec: { p: [1, 2] } } }); a = await N({ action: 'live', battle: BID, seen: 0 }); ok(a.status === 'on', 'one report is not the end while the other iPad is here');
    const end = await O({ action: 'live_end', battle: BID, result: { winner: 0, rounds: 5 } }); ok(end.status === 'over' && end.result.winner === 0 && end.result.rounds === 5, 'both iPads report the same winner: the battle is over', end);
    ok((await N({ action: 'room' })).battle === null, 'after the battle, the room shows no battle');
    ok((await N({ action: 'live_move', battle: BID, move: { n: 18, round: 5, seat: 0, kind: 'card', value: 1 } })).http === 409, 'no move after the end');
    const fresh = async () => { const i = await N({ action: 'invite', to: orbit.id }); await O({ action: 'room', here: true }); const y = await O({ action: 'invite_answer', id: i.invite.id, yes: true }); return y.battle.id; };
    let B2 = await fresh(); await N({ action: 'live_end', battle: B2, result: { winner: -1, rounds: 6 } }); x = await O({ action: 'live_end', battle: B2, result: { winner: -1, rounds: 6 } });
    ok(x.status === 'over' && x.result.winner === -1, 'a tie (-1 from both iPads) is a tie', x);
    ok((await (async () => { const b3 = await fresh(); const r = await N({ action: 'live_end', battle: b3, result: { winner: 2, rounds: 1 } }); await N({ action: 'live_leave', battle: b3 }); await O({ action: 'live_leave', battle: b3 }); return r.http; })()) === 400, 'a winner that is not 0, 1, -1 or null is refused');
    B2 = await fresh(); await N({ action: 'live_end', battle: B2, result: { winner: 0, rounds: 3 } }); x = await O({ action: 'live_end', battle: B2, result: { winner: 1, rounds: 3 } });
    ok(x.status === 'disputed' && (await O({ action: 'live', battle: B2, seen: 0 })).ended === 'disputed', 'two different winners: disputed, for the Desk', x);
    const leftBefore = (await N({ action: 'room' })).left; B2 = await fresh(); ok((await N({ action: 'room' })).left === leftBefore - 1, 'a new battle uses one battle');
    await N({ action: 'live', battle: B2, seen: 0, wait: { n: 0, round: 0, seat: 0 } }); x = await O({ action: 'live', battle: B2, seen: 0, wait: { n: 0, round: 0, seat: 1 } });
    ok(x.status === 'broken' && (await N({ action: 'room' })).left === leftBefore && (await O({ action: 'load' })).battles.left === (await N({ action: 'room' })).left, 'two iPads out of step: the battle stops, and both children get their battle back', x.status);
    set({ live_seconds: 0.5, live_away: 0.5 }); B2 = await fresh(); await N({ action: 'live_end', battle: B2, result: { winner: 0, rounds: 2 } }); await sleep(1200);
    x = await N({ action: 'live', battle: B2, seen: 0 }); ok(x.status === 'over' && x.result.one_side === true && x.result.winner === 0, 'one iPad\'s result stands when the other is away', x.result); set({});
    set({ live_minutes: 0.05 }); B2 = await fresh(); await sleep(3400); x = await N({ action: 'live', battle: B2, seen: 0 }); ok(x.status === 'over' && x.ended === 'unfinished', 'a battle not over in its time ends as unfinished (to the iPad: over, so the piece says it has ended)', [x.status, x.ended]); set({});
    B2 = await fresh(); await N({ action: 'live_leave', battle: B2 }); x = await O({ action: 'live_leave', battle: B2 }); ok(x.status === 'unfinished', 'both children leave: unfinished', x);

    // the piece's first number fixes the count for its battle: a piece that counts from 1 works too (ours once changed at the same moment)
    B2 = await fresh(); await N({ action: 'live', battle: B2, seen: 0, wait: { n: 1, round: 0, seat: 0 } });
    const m1 = await N({ action: 'live_move', battle: B2, move: { n: 1, round: 0, seat: 0, kind: 'card', value: 1 } });
    await O({ action: 'live', battle: B2, seen: 0, wait: { n: 2, round: 0, seat: 1 } }); const m2 = await O({ action: 'live_move', battle: B2, move: { n: 2, round: 0, seat: 1, kind: 'card', value: 0 } });
    const m2b = await O({ action: 'live_move', battle: B2, move: { n: 2, round: 0, seat: 1, kind: 'card', value: 0 } });
    set({ live_seconds: 0.5 }); await N({ action: 'live', battle: B2, seen: 2, wait: { n: 3, round: 0, seat: 0 } }); await sleep(2800);
    const z = await O({ action: 'live', battle: B2, seen: 0, wait: { n: 3, round: 0, seat: 0 } }); set({});
    ok(m1.ok && m2.ok && m2b.http === 409 && z.moves.map(m => m.n).join() === '1,2,3' && z.moves[2].timeout === true && z.clock === null, 'a battle whose piece counts from 1 works too: moves 1 and 2, then a timeout numbered 3', z.moves);
    await N({ action: 'live_leave', battle: B2 }); await O({ action: 'live_leave', battle: B2 });

    // ---- 5. the Desk
    const tl = await T({ action: 't_live', class: CODE }); const byStatus = s => tl.live.filter(r => r.status === s).length;
    ok(tl.ok && tl.live.length === 9 && byStatus('over') === 3 && byStatus('disputed') === 1 && byStatus('broken') === 1 && byStatus('unfinished') === 4, 'the Desk lists every live battle, with how it ended', tl.live && tl.live.map(r => r.status));
    const first = tl.live.find(r => r.id === BID); ok(first && first.first_names.join() === 'Nova,Orbit' && first.moves === 18 && first.timeouts === 3 && first.result.winner === 0, 'the first battle on the Desk: first names, 18 moves, 3 made by the computer, Nova won', first);
    ok(tl.live.find(r => r.status === 'broken').refund === true, 'the Desk shows that a broken battle was given back');
    const row = (await T({ action: 't_class', class: CODE })).cadets.find(r => r.name === 'Nova'); ok(row.battles.used_live === 8 && row.battles.left === 5, 'the class view counts the live battles: 9 started, 1 given back', row.battles);
    await T({ action: 't_set', class: CODE, live: 'off' }); ok((await N({ action: 'room' })).live === false && (await N({ action: 'invite', to: orbit.id })).http === 403, 'the Desk can turn live battles off'); await T({ action: 't_set', class: CODE, live: 'on' });

    // ---- 6. five battles at once
    const PAIRS = ['Ada', 'Ben', 'Cal', 'Dev', 'Eli', 'Fay', 'Gus', 'Hal', 'Ivy', 'Jon']; const kids = []; for (let i = 0; i < 10; i++) kids.push(await kid(PAIRS[i], 3));
    for (const k of kids) await k({ action: 'room', here: true });
    const ids = {}; for (const k of kids) { const r = await k({ action: 'room' }); r.here.forEach(h => { ids[h.cadet] = h.id; }); }
    const battles = []; for (let i = 0; i < 5; i++) { const A = kids[2 * i], B = kids[2 * i + 1]; const inv = await A({ action: 'invite', to: ids['Cadet ' + PAIRS[2 * i + 1]] }); const y = await B({ action: 'invite_answer', id: inv.invite.id, yes: true }); battles.push({ id: y.battle.id, C: { 0: A, 1: B } }); }
    const lists = await Promise.all(battles.map(async bt => { const sn = { 0: 0, 1: 0 }, have = { 0: [], 1: [] };
      for (let n = 0; n < SCRIPT.length; n++) { const s = SCRIPT[n];
        await Promise.all([0, 1].map(i => bt.C[i]({ action: 'live', battle: bt.id, seen: sn[i], wait: waitFor(n) }).then(v => { have[i].push(...v.moves); sn[i] += v.moves.length; })));
        await sleep(Math.floor(Math.random() * 40));
        const m = await bt.C[s.seat]({ action: 'live_move', battle: bt.id, move: { n, round: s.round, seat: s.seat, kind: s.kind, value: n } }); if (!m.ok) ok(false, 'a move in a busy room', m); }
      await Promise.all([0, 1].map(i => bt.C[i]({ action: 'live', battle: bt.id, seen: sn[i] }).then(v => { have[i].push(...v.moves); sn[i] += v.moves.length; })));
      const e = await Promise.all([0, 1].map(i => bt.C[i]({ action: 'live_end', battle: bt.id, result: { winner: 1, rounds: 5 } }))); return { have, end: e[1].status === 'over' || e[0].status === 'over' }; }));
    ok(lists.every(l => l.end && l.have[0].length === SCRIPT.length && JSON.stringify(l.have[0]) === JSON.stringify(l.have[1]) && l.have[0].every((m, i) => m.n === i && !m.timeout)), 'five battles at once: every move arrives once, in order, the same on both iPads; all five end', lists.map(l => [l.have[0].length, l.have[1].length, l.end]));
    ok(errors === 0, 'the server never failed (no 500)', errors);
  } catch (e) { bad.push('FAILED ' + e.stack); } finally { srv.kill(); fs.rmSync(TMP, { recursive: true, force: true }); }
  for (const t of bad) console.log('  PROBLEM', t);
  console.log('RESULT:', bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0);
})();

// [server 0.4.3, 5 December] Live battles that end when they cannot go on, and children who are free again at once.
// [Source: Marc, 5 December: "When they play battles with each other and one player leaves, the other player cannot start another battle with
//  someone else because it says they are still in a battle ... sometimes they wait like two hours, but then they come out and they go back in and
//  then it says now your battle's ended."] Pretend iPads through the real PHP server (no browser): three made-up cadets, Nova, Orbit, Lyra (and Vega).
//   A. Nova's iPad goes off mid-battle (no Leave). Orbit plays on and finishes: Orbit invites Lyra within seconds, and it works.
//      The battle is over at once with Orbit's result (Nova is away).
//   B. Orbit taps Leave while Nova's iPad is off: Orbit is free at once; the battle ends (unfinished) after the set time; then Nova is free too.
//   C. Both iPads close (no Leave): both are free after the set time ('live_gone').
//   D. A 10-second Wi-Fi blip on one iPad (the real default times) does not end the battle, and nobody is free.
//   E. The classmate tiles never show "in a battle" for a battle that has ended, or for a child who has left or finished.
//   F. A child whose battle ended while their iPad was off is told once (the room's `ended`), and only once; a child who saw the end is not.
//   J3. [Marc, 5 December] a friendly battle when one of the two has their own ship: the other seat is { practice: true }, whatever their iPad asks for.
//   G. "You are in a battle already." is said only when it is true, and the room then hands back the battle (for "Back to my battle").
// Made-up cadets only. Run: node checks/live_end_test.js     (about 30 seconds)
const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), SRC = process.env.SRC || path.join(ROOT, 'engines', 'gmq-world', 'server');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqend-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9700 + Math.floor(Math.random() * 200);
fs.cpSync(SRC, WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
const EXTRA = path.join(TMP, 'extra.json'); const set = o => fs.writeFileSync(EXTRA, JSON.stringify(o)); set({});
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return array_merge(['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']], json_decode(file_get_contents(${JSON.stringify(EXTRA)}), true) ?: []);`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const bad = []; let errors = 0; const ok = (c, what, extra) => { console.log((c ? 'ok   ' : 'FAIL ') + what + (!c && extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); if (!c) bad.push(what); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = () => { let cookie = ''; return async body => { const r = await fetch(`http://127.0.0.1:${PORT}/api/gmq-world-api.php`, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify(body) });
  const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0]; let j = {}; try { j = await r.json(); } catch (e) {} if (r.status >= 500) errors++; return Object.assign(j, { http: r.status }); }; };
const game = jobs => ({ mode: 'station', done: {}, cards: [], secrets: [], log: Array.from({ length: jobs }, (_, i) => ({ what: 'Job ' + i })), bat: { used: 0 } });

(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  try {
    const T = api(); await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const kid = async name => { const c = api(); const j = await c({ action: 'join', class: CODE, name, pin: '2468' }); await c({ action: 'save', state: game(60), rev: j.rev, caps: ['rev'] }); return c; };
    const K = { Nova: await kid('Nova'), Orbit: await kid('Orbit'), Lyra: await kid('Lyra'), Vega: await kid('Vega') };
    const ids = {}; for (const n in K) await K[n]({ action: 'room', here: true });
    for (const h of (await K.Vega({ action: 'room', here: true })).here) ids[h.cadet.replace('Cadet ', '')] = h.id; ids.Vega = (await K.Nova({ action: 'room', here: true })).here.find(h => h.cadet === 'Cadet Vega').id;
    const here = async (...off) => { for (const n in K) if (!off.includes(n)) await K[n]({ action: 'room', here: true }); };      // off: iPads that are switched off
    /* a battle between two cadets: a invites b, b says yes; both iPads open it and play one move */
    const start = async (a, b) => { await here(); const i = await K[a]({ action: 'invite', to: ids[b] }); if (!i.ok) return { err: i };
      const y = await K[b]({ action: 'invite_answer', id: i.invite.id, yes: true }); if (!y.ok) return { err: y }; const bid = y.battle.id;
      await K[a]({ action: 'live', battle: bid, seen: 0, wait: { n: 0, round: 0, seat: 0 } }); await K[b]({ action: 'live', battle: bid, seen: 0, wait: { n: 0, round: 0, seat: 0 } });
      await K[a]({ action: 'live_move', battle: bid, move: { n: 0, round: 0, seat: 0, kind: 'card', value: 1 } }); return { bid }; };
    const tile = async (viewer, who) => ((await K[viewer]({ action: 'room', here: true })).here || []).find(h => h.cadet === 'Cadet ' + who) || {};
    const status = async (bid) => { const f = path.join(DATA, 'live', CODE.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').slice(0, 12), 'b-' + bid + '.json'); try { return JSON.parse(fs.readFileSync(f, 'utf8')).status; } catch (e) { return '?'; } };

    // ---- A. Nova's iPad goes off; Orbit plays on against the computer, finishes, and invites Lyra within seconds
    set({ live_away: 2, live_gone: 8 });
    let s = await start('Nova', 'Orbit'); ok(s.bid, 'A: Nova and Orbit start a battle', s.err); const A = s.bid;
    await sleep(2500);                                             // Nova's iPad is off: no polls, no Leave. Orbit plays on (the computer flies Nova's ship)
    await K.Orbit({ action: 'live', battle: A, seen: 0, wait: { n: 1, round: 0, seat: 1 } });
    let e = await K.Orbit({ action: 'live_end', battle: A, result: { winner: 1, rounds: 4 } });
    ok(e.status === 'over' && e.result && e.result.winner === 1 && e.result.one_side === true, 'A: Orbit reports the end while Nova is away: the battle is over at once, with Orbit\'s result', e);
    await sleep(300); await here('Nova'); let i = await K.Orbit({ action: 'invite', to: ids.Lyra });
    ok(i.ok, 'A: Orbit invites Lyra within seconds of finishing, and it works (not "You are in a battle already.")', i);
    let y = i.ok ? await K.Lyra({ action: 'invite_answer', id: i.invite.id, yes: true }) : {}; ok(y.ok, 'A: Lyra says yes, and the new battle starts', y);
    if (y.ok) { await K.Orbit({ action: 'live_leave', battle: y.battle.id }); await K.Lyra({ action: 'live_leave', battle: y.battle.id }); }
    let rn = await K.Nova({ action: 'room', here: false });
    ok(rn.ended && /Your battle with Cadet Orbit ended while you were away\./.test(rn.ended) && /Cadet Orbit won\./.test(rn.ended) && !rn.battle, 'F: Nova comes back: one clear sentence, who won, and no battle to go back to', rn.ended);
    rn = await K.Nova({ action: 'room', here: true }); ok(!rn.ended, 'F: the sentence comes once only', rn.ended);
    ok(!(await K.Orbit({ action: 'room', here: true })).ended, 'F: Orbit, who saw the end, is not told again');

    // the same, but Orbit reports while Nova is still within the 20 seconds (her iPad has just gone off): Orbit is free at once all the same
    set({ live_away: 20, live_gone: 120 });
    s = await start('Nova', 'Orbit'); const A2 = s.bid; e = await K.Orbit({ action: 'live_end', battle: A2, result: { winner: 0, rounds: 3 } });
    ok(e.status === 'on', 'A2: one report while Nova was here moments ago: the battle waits for Nova\'s iPad', e.status);
    ok(!(await tile('Lyra', 'Orbit')).busy, 'A2/E: Orbit has seen the end: the tiles do not show Orbit "in a battle"');
    i = await K.Orbit({ action: 'invite', to: ids.Lyra }); ok(i.ok, 'A2: Orbit may invite Lyra at once', i); if (i.ok) await K.Orbit({ action: 'invite_cancel', id: i.invite.id });
    ok((await tile('Lyra', 'Nova')).busy === true, 'A2/E: Nova, still in the battle, shows "in a battle" (true)');
    e = await K.Nova({ action: 'live_end', battle: A2, result: { winner: 0, rounds: 3 } }); ok(e.status === 'over', 'A2: Nova\'s iPad reports the same: over');
    ok(!(await K.Nova({ action: 'room', here: true })).ended, 'F: Nova saw the end herself: no sentence');

    // ---- B. Orbit taps Leave while Nova's iPad is off
    set({ live_away: 2, live_gone: 6 });
    s = await start('Nova', 'Orbit'); const B = s.bid; await sleep(2300); await K.Orbit({ action: 'live', battle: B, seen: 0 });
    await K.Orbit({ action: 'live_leave', battle: B });
    ok(!(await tile('Lyra', 'Orbit')).busy, 'B/E: Orbit left: no "in a battle" on Orbit\'s tile');
    i = await K.Orbit({ action: 'invite', to: ids.Lyra }); ok(i.ok, 'B: Orbit, who tapped Leave, may start a new battle at once', i);
    if (i.ok) await K.Orbit({ action: 'invite_cancel', id: i.invite.id });
    ok((await K.Orbit({ action: 'room', here: true })).battle === null, 'B: the room does not pull Orbit back into the battle Orbit left');
    await sleep(6500); ok(!(await tile('Lyra', 'Nova')).busy, 'B/E: after the set time, Nova (iPad off) is not "in a battle" either');
    ok(await status(B) === 'unfinished', 'B: the battle ended as unfinished, read by a classmate\'s room alone', await status(B));
    i = await K.Lyra({ action: 'invite', to: ids.Nova }); ok(i.ok, 'B: Lyra may invite Nova', i); if (i.ok) await K.Lyra({ action: 'invite_cancel', id: i.invite.id });
    rn = await K.Nova({ action: 'room', here: false }); ok(rn.ended && /Your battle with Cadet Orbit ended while you were away\./.test(rn.ended), 'F: Nova is told once when she comes back', rn.ended);

    // ---- C. both iPads close, no Leave
    s = await start('Lyra', 'Vega'); const C = s.bid;
    ok((await tile('Nova', 'Lyra')).busy === true && (await tile('Nova', 'Vega')).busy === true, 'C/E: while the battle goes on, both show "in a battle" (true)');
    await sleep(3000); ok((await tile('Nova', 'Lyra')).busy === true, 'C: away for a short while: still in the battle');
    await sleep(4000); const tl = await tile('Nova', 'Lyra'), tv = await tile('Nova', 'Vega');
    ok(!tl.busy && !tv.busy && await status(C) === 'unfinished', 'C: both iPads closed: after the set time both are free, and the battle is unfinished', [tl.busy, tv.busy, await status(C)]);
    const ly = await K.Lyra({ action: 'room', here: false }), vg = await K.Vega({ action: 'room', here: false });
    ok(/did not finish/.test(ly.ended || '') && /did not finish/.test(vg.ended || ''), 'F: both are told once, in plain words', [ly.ended, vg.ended]);

    // ---- D. a 10-second Wi-Fi blip on one iPad, with the real default times (20 s away, 2 minutes for both away)
    set({});
    s = await start('Nova', 'Lyra'); const D = s.bid; const t0 = Date.now();
    while (Date.now() - t0 < 11000) { await K.Nova({ action: 'live', battle: D, seen: 1 }); await here(); await sleep(1000); }      // Lyra's iPad is silent for 11 seconds; the room reads the battle all the time
    i = await K.Nova({ action: 'invite', to: ids.Vega }); const back = await K.Lyra({ action: 'live', battle: D, seen: 0 });
    ok(back.status === 'on' && await status(D) === 'on', 'D: a 10-second blip on Lyra\'s iPad does not end the battle', back.status);
    ok(i.http === 409 && /You are in a battle already\./.test(i.error), 'D/G: Nova really is in a battle, so an invite says so', i);
    rn = await K.Nova({ action: 'room', here: true }); ok(rn.battle && rn.battle.id === D && rn.battle.with === 'Cadet Lyra', 'G: and the room hands the battle back, with whom, for "Back to my battle"', rn.battle);
    e = await K.Lyra({ action: 'live_end', battle: D, result: { winner: 0, rounds: 1 } }); await K.Nova({ action: 'live_end', battle: D, result: { winner: 0, rounds: 1 } });

    // ---- E. no tile shows "in a battle" for a battle that has ended
    await here(); const all = (await K.Vega({ action: 'room', here: true })).here; ok(all.length === 3 && all.every(h => !h.busy), 'E: every battle has ended: no tile shows "in a battle"', all.map(h => [h.cadet, h.busy]));
    // ---- J3. [Source: Marc, 5 December] a mixed friendly battle: Vega has her own ship (all 15 station tasks); Nova, Lyra have none
    const TASKS = ['battle', 'grid', 'calib', 'core', 'species', 'starmap', 'drones', 'racks', 'target', 'fuel', 'hop', 'cargo', 'board', 'alloc', 'blocks'];
    const vl = await K.Vega({ action: 'load' }); await K.Vega({ action: 'save', state: Object.assign(game(60), { done: Object.fromEntries(TASKS.map(t => [t, true])) }), rev: vl.rev, caps: ['rev'] });
    await here(); i = await K.Nova({ action: 'invite', to: ids.Lyra, kind: 'friendly' });
    ok(i.http === 409 && /needs one of you to have your own ship/.test(i.error), 'J3: neither has their own ship: no friendly battle, said kindly', i);
    i = await K.Vega({ action: 'invite', to: ids.Nova, kind: 'friendly' }); ok(i.ok, 'J3: Vega (own ship) may invite Nova (none) to a friendly battle', i);
    rn = await K.Nova({ action: 'room', here: true }); const inv = (rn.invites || [])[0] || {};
    ok(inv.kind === 'friendly' && inv.from && inv.from.own === true && rn.me.own === false, 'J3: Nova sees a friendly invite, and that Vega has her own ship', inv);
    y = await K.Nova({ action: 'invite_answer', id: inv.id, yes: true, ship: { spy: 'S1', kinds: ['lucky', 'lucky', 'lucky', 'lucky', 'lucky'] } }); ok(y.ok, 'J3: Nova says yes', y);
    if (y.ok) { const v = await K.Nova({ action: 'live', battle: y.battle.id, seen: 0 });
      ok(v.kind === 'friendly' && v.deck === 'own' && JSON.stringify(v.own[1]) === '{"practice":true}' && Array.isArray(v.own[0].cards) && !v.own[0].practice, 'J3: the server sends Vega\'s own seat and Nova\'s practice seat, and nothing Nova\'s iPad asked for', v.own && JSON.stringify(v.own[1]));
      await K.Nova({ action: 'live_leave', battle: y.battle.id }); await K.Vega({ action: 'live_leave', battle: y.battle.id }); }
    i = await K.Nova({ action: 'invite', to: ids.Vega, kind: 'friendly' }); ok(i.ok, 'J3: Nova (none) may invite Vega (own ship) too', i); if (i.ok) await K.Nova({ action: 'invite_cancel', id: i.invite.id });
    ok(errors === 0, 'the server never failed (no 500)', errors);
  } catch (e) { bad.push('FAILED ' + e.stack); console.log(e.stack); } finally { srv.kill(); fs.rmSync(TMP, { recursive: true, force: true }); }
  for (const t of bad) console.log('  PROBLEM', t);
  console.log('RESULT:', bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0);
})();

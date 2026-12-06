// [5 December] A mixed friendly battle. [Source: Marc, 5 December: "the students who finished their own ships want to use that ship to battle against the default
// standard weaker ship that the students who have not finished the tasks would fly ... so the students with their own ships can easily beat the students with the
// ships that are the default."] One seat flies their own ship (the station ship from the Lucky Draw, their own cards, lasting upgrades); the other seat is
// { practice: true }: five Standard parts and the practice deck. Both iPads build both sides with GMQBattle.liveOwn from the server's answer.
//   1. MIRRORS: thousands of mixed battles on two iPads (the second turned round), random moves and timeouts: both iPads build the same battle, stay exact mirrors
//      after every move, and the Desk replays each one. The practice seat flies exactly five Standard parts and the practice deck; nothing of the iPad's own.
//   2. A MEASURE (prints numbers; it never fails on them: the strength is Marc's call): the computer flies both sides ('clever'), the own ship against the
//      practice ship. Ships drawn with the Lucky Draw's odds (PTIER: red 20, green 50, light blue 20, gold 10 per part), all red, all green, all gold;
//      each with and without the Engine Core upgrade (U-EC, Level 2). A typical own deck: 20 to 40 cards from the catalogue (no Spy chosen).
// Run:  node checks/friendly_mixed_engine_test.js [battles, default 3000]       The last line is "ALL OK" or the list of what failed.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.resolve(__dirname, '..', 'prototypes', 'card_battle.html'), 'utf8');
const DATA = JSON.parse(html.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const B = new Function(html.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0] + '\nreturn GMQBattle;')();
B.load(DATA);
const N = parseInt(process.argv.slice(2).find(a => /^\d+$/.test(a)) || '3000', 10);
const bad = {}; let checks = 0;
function ok(cond, what, info) { checks++; if (!cond) { if (!bad[what]) console.log('FAIL ' + what + (info ? ': ' + info : '')); bad[what] = (bad[what] || 0) + 1; } }
let xr = 4242; const ext = () => { xr = (xr * 48271) % 2147483647; return xr / 2147483647; };   // the made-up children and the test's choices: never the battle's dice
const pick = a => a[Math.floor(ext() * a.length)];
const game = fs.readFileSync(path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), 'utf8');
const PVER = new Function('return ' + game.match(/const PVER = (\{[\s\S]*?\] \});/)[1])();
const PTIER = new Function('return ' + game.match(/const PTIER = (\[[\s\S]*?\]\]);/)[1])();
const CARDIDS = DATA.cards.map(c => c.id);
/* the ship the server sends (stationShip): tier i per part, from the Lucky Draw's odds unless fixed */
const drawTier = () => { let r = ext() * 100; for (let i = 0; i < 4; i++) { r -= PTIER[i][2]; if (r < 0) return i; } return 3; };
const ship = fixed => Object.keys(PVER).map(p => { const i = fixed === undefined ? drawTier() : fixed, v = PVER[p][i]; return { part: p, name: v[0], hp: v[1], ap: v[2], tier: PTIER[i][0], colour: PTIER[i][1] }; });
const ownSeat = (tier, upEC) => { const n = 20 + Math.floor(ext() * 21), cards = []; for (let i = 0; i < n; i++) cards.push(pick(CARDIDS)); if (upEC) cards.push('U-EC');
  return { cards, pack: 1 + Math.floor(ext() * 2147483000), spy: null, kinds: [], ship: ship(tier) }; };
function same(C, M) {
  for (let s = 0; s < 2; s++) { const a = C.P[B.sideOf(C, s)], b = M.P[B.sideOf(M, s)];
    if (JSON.stringify(a.parts) !== JSON.stringify(b.parts) || a.shield !== b.shield || a.hand.join() !== b.hand.join() || a.deck.join() !== b.deck.join() || a.thrown !== b.thrown) return 'seat ' + s; }
  if (B.seatOf(C, C.leader) !== B.seatOf(M, M.leader) || C.round !== M.round || C.seed !== M.seed) return 'leader, round or dice';
  const wo = S => !S.over ? null : (S.over.winner < 0 ? -1 : B.seatOf(S, S.over.winner)); return wo(C) !== wo(M) ? 'winner' : '';
}
function iPad(own, seed, me) { const F = B.liveOwn(JSON.parse(JSON.stringify(own))), ot = 1 - me;
  return { F, S: B.liveStart(B.newBattle(B.defaults(), F.kinds[me].slice(), F.kinds[ot].slice(), seed, [F.decks[me].slice(), F.decks[ot].slice()], [F.lvl2[me].slice(), F.lvl2[ot].slice()], me === 1)) }; }
const STD = ['standard', 'standard', 'standard', 'standard', 'standard'], PD = B.practiceDeck();

// ---- 1. mirrors
let moves = 0, replayed = 0, ended = 0;
for (let b = 0; b < N; b++) {
  const ps = ext() < 0.5 ? 0 : 1, junk = ext() < 0.2 ? { cards: CARDIDS.slice(0, 30), ship: ship(3), spy: 'S1' } : {};      // the practice seat may carry junk: it must be ignored
  const own = [null, null]; own[ps] = Object.assign({ practice: true }, junk); own[1 - ps] = ownSeat(undefined, ext() < 0.5);
  const seed = 1 + Math.floor(ext() * 2147483000), A = iPad(own, seed, 0), Z = iPad(own, seed, 1), C = A.S, M = Z.S;
  ok(JSON.stringify(A.F) === JSON.stringify(Z.F), 'both iPads build the same two ships and decks');
  ok(A.F.practice[ps] === true && A.F.practice[1 - ps] === false, 'the practice seat is marked, the other is not');
  ok(JSON.stringify(A.F.kinds[ps]) === JSON.stringify(B.practiceShip()) && A.F.kinds[ps].every((k, j) => k.ap === DATA.parts.find(x => x.part === B.PARTS[j] && x.kind === 'standard').ap) && A.F.decks[ps].join() === PD.join() && A.F.lvl2[ps].length === 0 && A.F.spy[ps] === null, 'the practice seat flies the practice ship (the five Standard parts, 30 AP; Marc, 6 December) and the practice deck, nothing more (whatever else is sent)');
  ok(A.F.kinds[1 - ps].every(k => typeof k === 'object'), 'the other seat flies their station ship');
  let err = same(C, M); ok(!err, 'the two iPads start the same', err);
  const list = []; let guard = 0;
  while (!C.over && guard++ < 400) {
    const w = B.liveWait(C), wm = B.liveWait(M); ok(w && wm && w.n === wm.n && w.seat === wm.seat && w.kind === wm.kind, 'both iPads wait on the same move');
    let m; if (ext() < 0.1) m = { n: w.n, round: w.round, seat: w.seat, timeout: true };
    else if (w.kind === 'card') m = { n: w.n, round: w.round, seat: w.seat, kind: 'card', value: Math.floor(ext() * C.P[w.side].hand.length) };
    else { const T = JSON.parse(JSON.stringify(C)); T.opts.cpu = 'clever'; m = { n: w.n, round: w.round, seat: w.seat, kind: 'choice', value: B.cpuChoose(T, w.req) }; }
    const rc = B.liveApply(C, m), rm = B.liveApply(M, JSON.parse(JSON.stringify(m)), true); let x1; while ((x1 = B.liveStep(M))) rm.out.push(x1);
    ok(rc.ok && rm.ok && rc.out.length === rm.out.length, 'both iPads take the move and run the same steps');
    list.push(m); moves++; err = same(C, M); ok(!err, 'after every move the two iPads are exact mirrors', err + ' at move ' + m.n); if (err) break;
  }
  ok(!!C.over, 'every mixed battle ends'); if (!C.over) continue; ended++;
  const R = B.replayLive({ seed, opts: B.defaults(), kinds: A.F.kinds, decks: A.F.decks, lvl2: A.F.lvl2 }, JSON.parse(JSON.stringify(list)).reverse());
  if (R.over && R.over.winner === C.over.winner && R.round === C.round && !same(C, R)) replayed++;
}
ok(replayed === ended, 'the Desk can play every mixed battle again from its start and the server\'s list', replayed + ' of ' + ended);
console.log('     ' + N + ' mixed battles on two iPads: ' + moves + ' moves, every one mirrored; ' + replayed + ' replayed by the Desk');

// ---- 2. the measure: the computer flies both sides
function cpuBattle(own, seed) {
  const F = B.liveOwn(own), S = B.liveStart(B.newBattle(B.defaults(), F.kinds[0].slice(), F.kinds[1].slice(), seed, [F.decks[0].slice(), F.decks[1].slice()], [F.lvl2[0].slice(), F.lvl2[1].slice()], false));
  let guard = 0;
  while (!S.over && guard++ < 600) { const w = B.liveWait(S); let m;
    if (w.kind === 'card') { const T = JSON.parse(JSON.stringify(S)); T.opts.cpu = 'clever'; const h = B.cpuPick(T, w.side); m = { n: w.n, round: w.round, seat: w.seat, kind: 'card', value: typeof h === 'number' && h >= 0 ? h : 0 }; }
    else { const T = JSON.parse(JSON.stringify(S)); T.opts.cpu = 'clever'; m = { n: w.n, round: w.round, seat: w.seat, kind: 'choice', value: B.cpuChoose(T, w.req) }; }
    if (!B.liveApply(S, m).ok) break; }
  return S.over ? (S.over.winner < 0 ? -1 : B.seatOf(S, S.over.winner)) : null;
}
const M = Math.max(500, Math.round(N / 3)), rows = [];
const sum = (tier) => { let hp = 0, ap = 0; Object.keys(PVER).forEach(p => { hp += Math.max(B.SHIP_FLOOR, PVER[p][tier][1]); ap += PVER[p][tier][2]; }); return hp + ' HP, ' + ap + ' AP'; };
const stdSum = (() => { let hp = 0, ap = 0; B.practiceShip().forEach(p => { hp += p.hp; ap += p.ap; }); return hp + ' HP, ' + ap + ' AP'; })();      // [5 December] the practice ship
for (const [label, tier] of [['drawn with the Lucky Draw odds', undefined], ['all red', 0], ['all green', 1], ['all light blue', 2], ['all gold', 3]])
  for (const up of [false, true]) {
    let w = 0, l = 0, t = 0;
    for (let i = 0; i < M; i++) { const r = cpuBattle([ownSeat(tier, up), { practice: true }], 1 + Math.floor(ext() * 2147483000)); if (r === 0) w++; else if (r === 1) l++; else t++; }
    rows.push(`     own ship ${label}${tier === undefined ? '' : ' (' + sum(tier) + ')'}${up ? ', Engine Core Level 2' : ''}: wins ${(100 * w / M).toFixed(1)}%, loses ${(100 * l / M).toFixed(1)}%, ties ${(100 * t / M).toFixed(1)}% of ${M}`);
  }
for (const [label, tier] of [['drawn with the Lucky Draw odds', undefined], ['all red', 0], ['all green', 1], ['all gold', 3]]) {      // the ship alone: the own ship with the practice deck's 20 cards
  let w = 0, l = 0, t = 0;
  for (let i = 0; i < M; i++) { const o = ownSeat(tier, false); o.cards = PD.slice(); const r = cpuBattle([o, { practice: true }], 1 + Math.floor(ext() * 2147483000)); if (r === 0) w++; else if (r === 1) l++; else t++; }
  rows.push(`     the ship alone: own ship ${label}, flying the practice deck: wins ${(100 * w / M).toFixed(1)}%, loses ${(100 * l / M).toFixed(1)}%, ties ${(100 * t / M).toFixed(1)}% of ${M}`);
}
console.log('     THE MEASURE (the computer flies both sides; the practice ship: ' + stdSum + ', and the practice deck):'); rows.forEach(r => console.log(r));
{ let w = 0; for (let i = 0; i < M; i++) { const r = cpuBattle([{ practice: true }, { practice: true }], 1 + Math.floor(ext() * 2147483000)); if (r === 0) w++; } console.log(`     for scale: the practice ship against itself, seat 0 wins ${(100 * w / M).toFixed(1)}%`); }
console.log('     ' + checks + ' checks made');
const names = Object.keys(bad);
console.log(names.length ? 'FAILED: ' + names.map(k => k + ' (' + bad[k] + ')').join('; ') : 'ALL OK');
process.exit(names.length ? 1 : 0);

// Battle thread, 29 November. Live battles between two children (Marc: "practice against each other"), the engine's side.
// Two iPads run the same battle from the same numbered list of moves; the second iPad runs it turned round (its child is side 0).
// This plays thousands of battles both ways at once and checks, after every move, that the two are exact mirrors:
// every part's HP, both shields, both hands and decks, who leads, the round, and the battle's own dice.
// Run:  node checks/battle_live_engine_test.js [battles, default 3000]
// The last line is "ALL OK" or the list of what failed.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.resolve(__dirname, '..', 'prototypes', 'card_battle.html'), 'utf8');
const DATA = JSON.parse(html.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const B = new Function(html.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0] + '\nreturn GMQBattle;')();
B.load(DATA);
const N = parseInt(process.argv[2] || '3000', 10);
const bad = {}; let checks = 0;
function ok(cond, what, info) { checks++; if (!cond) { if (!bad[what]) console.log('FAIL ' + what + (info ? ': ' + info : '')); bad[what] = (bad[what] || 0) + 1; } }
let xr = 4242; const ext = () => { xr = (xr * 48271) % 2147483647; return xr / 2147483647; };   // the children's own choices: never the battle's dice
const KINDS = ['standard', 'guardian', 'striker', 'lucky'], STD = ['standard', 'standard', 'standard', 'standard', 'standard'];
const all = DATA.cards.map(c => c.id).concat(DATA.upgrades.map(c => c.id));
const PD = B.practiceDeck();
function same(C, M) {
  for (let s = 0; s < 2; s++) {
    const a = C.P[B.sideOf(C, s)], b = M.P[B.sideOf(M, s)];
    if (JSON.stringify(a.parts) !== JSON.stringify(b.parts)) return 'parts of seat ' + s;
    if (a.shield !== b.shield || a.skind !== b.skind) return 'shield of seat ' + s;
    if (a.hand.join() !== b.hand.join()) return 'hand of seat ' + s;
    if (a.deck.join() !== b.deck.join()) return 'deck of seat ' + s;
    if (a.thrown !== b.thrown) return 'thrown of seat ' + s;
  }
  if (B.seatOf(C, C.leader) !== B.seatOf(M, M.leader)) return 'leader';
  if (C.round !== M.round) return 'round';
  if (C.seed !== M.seed) return 'the dice';
  const wo = S => !S.over ? null : (S.over.winner < 0 ? -1 : B.seatOf(S, S.over.winner));
  if (wo(C) !== wo(M)) return 'winner';
  return '';
}
let rounds = 0, moves = 0, timeouts = 0, wrong = 0, over = { 0: 0, 1: 0, '-1': 0 }, replayed = 0, mirrorLeads = 0;
for (let b = 0; b < N; b++) {
  const sd = 1 + Math.floor(ext() * 999999), o = B.defaults(); o.cpu = b % 2 ? 'clever' : 'gentle';
  let d0, d1, k0, k1, l0 = [], l1 = [];
  if (b % 3 === 0) { d0 = PD.slice(); d1 = PD.slice(); k0 = STD.slice(); k1 = STD.slice(); }    // the practice deck, as Marc's first live battles
  else {                                                                                       // two children's own decks and ships, for later
    const m0 = [], m1 = []; const n0 = 5 + Math.floor(ext() * 60), n1 = 5 + Math.floor(ext() * 60);
    for (let i = 0; i < n0; i++) m0.push(all[Math.floor(ext() * all.length)]); for (let i = 0; i < n1; i++) m1.push(all[Math.floor(ext() * all.length)]);
    const P0 = B.ownDeck(m0, sd, 'lasting'), P1 = B.ownDeck(m1, sd + 3, 'lasting'); d0 = P0.deck; d1 = P1.deck; l0 = P0.lvl2; l1 = P1.lvl2;
    k0 = STD.map(() => KINDS[Math.floor(ext() * 4)]); k1 = STD.map(() => KINDS[Math.floor(ext() * 4)]);
  }
  const C = B.liveStart(B.newBattle(o, k0, k1, sd, [d0, d1], [l0, l1]));             // seat 0's iPad
  const M = B.liveStart(B.newBattle(o, k1, k0, sd, [d1, d0], [l1, l0], true));       // seat 1's iPad, turned round
  ok(M.P[0].hand.join() === C.P[1].hand.join() && M.P[1].hand.join() === C.P[0].hand.join(), 'turned round: each child holds their own hand, on side 0');
  if (B.seatOf(C, C.leader) === 1) mirrorLeads++;
  let err = same(C, M); ok(!err, 'the two iPads start the same', err);
  const list = [];
  let guard = 0;
  while (!C.over && guard++ < 400) {
    const w = B.liveWait(C), wm = B.liveWait(M);
    ok(w && wm && w.n === wm.n && w.seat === wm.seat && w.kind === wm.kind && w.round === wm.round, 'both iPads wait on the same move: the same number, seat and kind', JSON.stringify([w && [w.n, w.seat, w.kind], wm && [wm.n, wm.seat, wm.kind]]));
    const x = ext(); let m;
    if (x < 0.12) { m = { n: w.n, round: w.round, seat: w.seat, timeout: true }; timeouts++; }
    else if (x < 0.15) { m = { n: w.n, round: w.round, seat: w.seat, kind: w.kind, value: w.kind === 'card' ? 99 : 'nonsense' }; wrong++; }   // a changed page: the other iPad refuses it, and the computer chooses
    else if (w.kind === 'card') { m = { n: w.n, round: w.round, seat: w.seat, kind: 'card', value: Math.floor(ext() * C.P[w.side].hand.length) }; }
    else { const T = JSON.parse(JSON.stringify(C)); T.opts.cpu = 'clever'; m = { n: w.n, round: w.round, seat: w.seat, kind: 'choice', value: B.cpuChoose(T, w.req) }; }   // the child decides on a copy
    if (w.kind === 'choice' && !m.timeout && m.value !== 'nonsense') ok(!B.validate(C, w.req, m.value), 'a choice made on seat 0\'s iPad is allowed on seat 1\'s too', B.validate(M, wm.req, m.value));
    const rc = B.liveApply(C, m), rm = B.liveApply(M, JSON.parse(JSON.stringify(m)), true);   // through the server; seat 1's iPad shows one step at a time, as the page does
    let more = 0, x1; while ((x1 = B.liveStep(M))) { rm.out.push(x1); more++; }
    ok(rc.ok && rm.ok && rc.cpu === rm.cpu && rc.out.length === rm.out.length, 'both iPads take the move and run the same steps (one all at once, one step by step)', rc.out.length + ' and ' + rm.out.length);
    list.push(m); moves++;
    if (rc.started) rounds++;
    err = same(C, M); ok(!err, 'after every move the two iPads are exact mirrors (HP, shields, hands, decks, leader, round, dice)', err + ' at move ' + m.n);
    if (err) break;
  }
  ok(!!C.over, 'every live battle ends');
  if (C.over) over[C.over.winner < 0 ? -1 : B.seatOf(C, C.over.winner)]++;
  // a move with the wrong number, or from the wrong seat, is refused and changes nothing
  if (!C.over) continue;
  const R = B.replayLive({ seed: sd, opts: o, kinds: [k0, k1], decks: [d0, d1], lvl2: [l0, l1] }, JSON.parse(JSON.stringify(list)).reverse());
  if (R.over && C.over && R.over.winner === C.over.winner && R.round === C.round && !same(C, R)) replayed++;
}
ok(replayed === Object.values(over).reduce((a, b) => a + b, 0), 'the Desk can play every live battle again from the server\'s list (in any order) to the same end', replayed);
{ // a refused move
  const C = B.liveStart(B.newBattle(B.defaults(), STD, STD, 7, [PD.slice(), PD.slice()], [[], []])), w = B.liveWait(C), before = JSON.stringify(C);
  const r1 = B.liveApply(C, { n: w.n + 1, round: 1, seat: w.seat, kind: 'card', value: 0 }), r2 = B.liveApply(C, { n: w.n, round: 1, seat: 1 - w.seat, kind: 'card', value: 0 });
  ok(!r1.ok && !r2.ok && JSON.parse(before).P[0].hand.join() === C.P[0].hand.join() && C.lv.n === 0 && C.lv.bad === 2, 'a move with the wrong number or from the wrong seat is refused, and changes nothing');
  ok(B.liveWait(C).kind === 'card' && B.liveWait(C).seat === B.seatOf(C, C.leader), 'round 1 starts with the leader\'s card');
}
{ // the old way is unchanged: a battle that is not turned round deals and leads exactly as before
  const A = B.newBattle(B.defaults(), STD, STD, 12345, [PD.slice(), PD.slice()], [[], []]);
  ok(JSON.stringify(A.ord) === '[0,1]', 'a battle on one iPad is not turned round');
}
console.log('     ' + N + ' live battles (a third with the practice deck, the rest with made-up children\'s own decks and ships): ' + rounds + ' rounds, ' + moves + ' moves, ' + timeouts + ' timed out, ' + wrong + ' changed and refused');
console.log('     who won, by seat: seat 0 ' + over[0] + ', seat 1 ' + over[1] + ', nobody ' + over[-1] + '; seat 1 led round 1 in ' + mirrorLeads);
console.log('     ' + checks + ' checks made');
const names = Object.keys(bad);
console.log(names.length ? 'FAILED: ' + names.map(k => k + ' (' + bad[k] + ')').join('; ') : 'ALL OK');
process.exit(names.length ? 1 : 0);

// Friendly battles builder, 30 November. A friendly live battle (Marc, 30 November: "battling their own friends with their own ships for fun"):
// each child flies their own ship (part cards, lasting upgrades) with their own cards. Nothing is won or lost.
// The server sends each seat's { cards, pack, spy, kinds } to both iPads; each iPad builds both sides with GMQBattle.liveOwn, then runs the battle
// (the second seat's iPad turned round), exactly as the page's liveBegin does. This plays thousands of such battles with random made-up children
// and checks: both iPads build the same two ships and decks; after every move the two are exact mirrors; a child flies only what they own
// (part cards, the Spy they chose, upgrades as Level 2; borrowed cards only from their own starter pack); the Desk can replay each one.
// Run:  node checks/friendly_live_engine_test.js [battles, default 3000]       The last line is "ALL OK" or the list of what failed.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.resolve(__dirname, '..', 'prototypes', 'card_battle.html'), 'utf8');
const DATA = JSON.parse(html.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const B = new Function(html.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0] + '\nreturn GMQBattle;')();
B.load(DATA);
const N = parseInt(process.argv.slice(2).find(a => /^\d+$/.test(a)) || '3000', 10);
const bad = {}; let checks = 0;
function ok(cond, what, info) { checks++; if (!cond) { if (!bad[what]) console.log('FAIL ' + what + (info ? ': ' + info : '')); bad[what] = (bad[what] || 0) + 1; } }
let xr = 777; const ext = () => { xr = (xr * 48271) % 2147483647; return xr / 2147483647; };   // the made-up children and their choices: never the battle's dice
const pick = a => a[Math.floor(ext() * a.length)];
const KINDS = ['standard', 'guardian', 'striker', 'lucky'];
const ALL = DATA.cards.map(c => c.id).concat(DATA.upgrades.map(c => c.id), DATA.parts.map(c => c.id));
const SPIES = DATA.cards.filter(c => c.type === 'spy').map(c => c.id);
const partOf = {}; DATA.parts.forEach(p => { partOf[p.id] = p; });
const upOf = {}; DATA.upgrades.forEach(u => { upOf[u.id] = u; });
function child() {   // a made-up child as the server holds them: their book, their pack seed, and the choices kept on their iPad (sometimes junk)
  const n = Math.floor(ext() * 70), cards = []; for (let i = 0; i < n; i++) cards.push(pick(ALL));
  if (ext() < 0.4) cards.push(pick(SPIES), pick(SPIES));
  const mySpies = cards.filter(id => SPIES.includes(id)), r = ext();
  const spy = r < 0.5 && mySpies.length ? pick(mySpies) : r < 0.65 ? pick(SPIES) : r < 0.75 ? 'S99' : null;
  const kinds = ext() < 0.2 ? [] : [0, 1, 2, 3, 4].map(() => ext() < 0.05 ? 'golden' : pick(KINDS));
  const o = { cards, pack: 1 + Math.floor(ext() * 2147483000), spy, kinds };
  if (SHIPS && ext() < 0.6) o.ship = stationShip();          // the server's friendly_ship flag on: the ship fitted at the station, as the server builds it
  return o;
}
/* the game's PVER table (the station's Lucky Draw), read from the game file: one fitted ship, as the server's stationShip() sends it */
const game = fs.readFileSync(path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), 'utf8');
const PVER = new Function('return ' + game.match(/const PVER = (\{[\s\S]*?\] \});/)[1])(), TIERS = [['red', '#ff5a4d'], ['green', '#3fd06a'], ['light blue', '#7fd3ff'], ['gold', '#ffd25e']];
function stationShip() { return Object.keys(PVER).map(p => { const i = Math.floor(ext() * 4), v = PVER[p][i]; return { part: p, name: v[0], hp: v[1], ap: v[2], tier: TIERS[i][0], colour: TIERS[i][1] }; }); }
const SHIPS = !process.argv.includes('--no-ship');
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
  if (C.round !== M.round || C.seed !== M.seed) return 'round or dice';
  const wo = S => !S.over ? null : (S.over.winner < 0 ? -1 : B.seatOf(S, S.over.winner));
  if (wo(C) !== wo(M)) return 'winner';
  return '';
}
/* the page's liveBegin, for one iPad: side 0 is this child (seat `me`) */
function iPad(own, seed, me) {
  const F = B.liveOwn(JSON.parse(JSON.stringify(own))), ot = 1 - me;     // each iPad gets its own copy of the server's answer
  const S = B.liveStart(B.newBattle(B.defaults(), F.kinds[me].slice(), F.kinds[ot].slice(), seed, [F.decks[me].slice(), F.decks[ot].slice()], [F.lvl2[me].slice(), F.lvl2[ot].slice()], me === 1));
  return { S, F };
}
let shipsFlown = 0, floored = 0, rounds = 0, moves = 0, timeouts = 0, over = { 0: 0, 1: 0, '-1': 0 }, replayed = 0, lent = 0, ownParts = 0, lvl2 = 0, chosenSpy = 0;
for (let b = 0; b < N; b++) {
  const own = [child(), child()], seed = 1 + Math.floor(ext() * 2147483000);
  const A = iPad(own, seed, 0), Z = iPad(own, seed, 1), C = A.S, M = Z.S;
  ok(JSON.stringify(A.F) === JSON.stringify(Z.F), 'both iPads build the same two ships and decks from the server\'s answer');
  for (let s = 0; s < 2; s++) {
    const o = own[s], F = A.F, owned = {}; o.cards.forEach(id => { owned[id] = (owned[id] || 0) + 1; });
    // the ship: each part is Standard or a part card this child owns for that part; their own choice when they own it
    if (o.ship) {   // the station ship flies, part for part, with its own numbers; a part below the floor (the red Pulsar Phaser, 0 HP) gets the floor
      shipsFlown++;
      F.kinds[s].forEach((k, i) => { const q = o.ship.find(x => ({ Shield: 'Shield Generator', Weapons: 'Weapons System', Power: 'Power Module' }[x.part] || x.part) === B.PARTS[i]);
        const g = B.STATION_GREEN[B.PARTS[i]], sd = DATA.parts.find(x => x.part === B.PARTS[i] && x.kind === 'standard'), wantAP = B.STATION_AP[q.tier][i];      // [5 December] the battle's scale: HP = Standard + (station - green); AP in fives by colour
        ok(typeof k === 'object' && k.name === q.name && k.ap === wantAP && k.hp === Math.max(B.SHIP_FLOOR, sd.hp + q.hp - g[1]), 'the station ship flies on the battle\'s scale (HP: Standard + its difference from green, at least ' + B.SHIP_FLOOR + '; AP in fives by colour)', JSON.stringify([k, q]));
        if (sd.hp + q.hp - g[1] < B.SHIP_FLOOR) floored++; });
      const P = C.P[B.sideOf(C, s)]; ok(P.parts.every(p => p.hp > 0), 'every station part starts the battle alive (no part lost before round 1)', JSON.stringify(P.parts.map(p => p.hp)));
    } else
    F.kinds[s].forEach((k, i) => { const have = ['standard'].concat(o.cards.filter(id => partOf[id] && partOf[id].part === B.PARTS[i]).map(id => partOf[id].kind));
      ok(have.includes(k), 'a part flies only as Standard or as a part card the child owns', B.PARTS[i] + ' ' + k);
      if (have.includes(o.kinds[i])) ok(k === o.kinds[i], 'a part the child chose (and owns) is the part that flies'); if (k !== 'standard') ownParts++; });
    // the deck: no part cards, no upgrade cards; every card is owned or borrowed from their own starter pack
    const left = Object.assign({}, owned), st = B.starterPack(DATA, o.pack);
    F.decks[s].forEach(id => { ok(!partOf[id] && !upOf[id], 'no part card or upgrade card goes in the deck', id); if (left[id] > 0) left[id]--; else { lent++; ok(st.includes(id) || B.card(id).type === 'guard', 'a card that is not owned is borrowed from the child\'s own starter pack (or a Station Guard)', id); } });
    ok(F.decks[s].length >= 15, 'a deck has at least 15 cards', F.decks[s].length);
    ok(F.decks[s].filter(id => B.card(id).type === 'spy').length <= 1, 'one Spy in each deck');
    ok(F.decks[s].filter(id => B.card(id).type === 'guard').length >= F.decks[s].filter(id => B.card(id).type === 'spy').length, 'at least as many Station Guards as Spies');
    if (o.spy && SPIES.includes(o.spy) && owned[o.spy]) { ok(F.spy[s] === o.spy, 'the Spy the child chose (and owns) is the one that flies', F.spy[s] + ' ' + o.spy); chosenSpy++; }
    if (F.spy[s] && !owned[F.spy[s]]) ok(st.includes(F.spy[s]), 'a Spy the child does not own comes only from their own starter pack', F.spy[s]);
    // lasting upgrades: Level 2 for exactly the parts whose upgrade card they own
    const want = [...new Set(o.cards.filter(id => upOf[id]).map(id => upOf[id].part))].sort();
    ok(JSON.stringify(F.lvl2[s].slice().sort()) === JSON.stringify(want), 'the upgrades a child owns make exactly those parts Level 2', F.lvl2[s] + ' / ' + want);
    lvl2 += F.lvl2[s].length;
    const P = C.P[B.sideOf(C, s)]; F.lvl2[s].forEach(pn => { const p = P.parts.find(x => x.part === pn); ok(p.lvl === 2, 'a Level 2 part is Level 2 in the battle'); });
  }
  ok(M.P[0].hand.join() === C.P[1].hand.join() && M.P[1].hand.join() === C.P[0].hand.join(), 'turned round: each child holds their own hand, on side 0');
  let err = same(C, M); ok(!err, 'the two iPads start the same', err);
  const list = []; let guard = 0;
  while (!C.over && guard++ < 400) {
    const w = B.liveWait(C), wm = B.liveWait(M);
    ok(w && wm && w.n === wm.n && w.seat === wm.seat && w.kind === wm.kind && w.round === wm.round, 'both iPads wait on the same move');
    const x = ext(); let m;
    if (x < 0.1) { m = { n: w.n, round: w.round, seat: w.seat, timeout: true }; timeouts++; }
    else if (w.kind === 'card') m = { n: w.n, round: w.round, seat: w.seat, kind: 'card', value: Math.floor(ext() * C.P[w.side].hand.length) };
    else { const T = JSON.parse(JSON.stringify(C)); T.opts.cpu = 'clever'; m = { n: w.n, round: w.round, seat: w.seat, kind: 'choice', value: B.cpuChoose(T, w.req) }; }
    const rc = B.liveApply(C, m), rm = B.liveApply(M, JSON.parse(JSON.stringify(m)), true);
    let x1; while ((x1 = B.liveStep(M))) rm.out.push(x1);
    ok(rc.ok && rm.ok && rc.out.length === rm.out.length, 'both iPads take the move and run the same steps');
    list.push(m); moves++; if (rc.started) rounds++;
    err = same(C, M); ok(!err, 'after every move the two iPads are exact mirrors (HP, shields, hands, decks, leader, round, dice)', err + ' at move ' + m.n);
    if (err) break;
  }
  ok(!!C.over, 'every friendly battle ends');
  if (!C.over) continue;
  over[C.over.winner < 0 ? -1 : B.seatOf(C, C.over.winner)]++;
  // the record the page sends (start by seat) plays again to the same end
  const F = A.F, R = B.replayLive({ seed, opts: B.defaults(), kinds: F.kinds, decks: F.decks, lvl2: F.lvl2 }, JSON.parse(JSON.stringify(list)).reverse());
  if (R.over && R.over.winner === C.over.winner && R.round === C.round && !same(C, R)) replayed++;
}
const ended = Object.values(over).reduce((a, b) => a + b, 0);
ok(replayed === ended, 'the Desk can play every friendly battle again from its start and the server\'s list', replayed + ' of ' + ended);
{ // nothing from the server: both ships Standard, the starter pack lent, still mirrors
  const own = [{}, { cards: 'nonsense' }], A = iPad(own, 99, 0), Z = iPad(own, 99, 1);
  ok(JSON.stringify(A.F) === JSON.stringify(Z.F) && A.F.decks[0].length >= 15 && A.F.kinds[0].every(k => k === 'standard'), 'a seat with no cards flies Standard parts and the borrowed starter pack, the same on both iPads');
}
console.log('     ' + N + ' friendly battles between made-up children with their own decks, parts and upgrades: ' + rounds + ' rounds, ' + moves + ' moves, ' + timeouts + ' timed out');
console.log('     who won, by seat: seat 0 ' + over[0] + ', seat 1 ' + over[1] + ', nobody ' + over[-1] + '; own part cards flown ' + ownParts + ', Level 2 parts ' + lvl2 + ', chosen Spies ' + chosenSpy + ', borrowed cards ' + lent);
console.log('     station ships flown ' + shipsFlown + (SHIPS ? '' : ' (--no-ship: the flag off)') + ', parts lifted to the ' + B.SHIP_FLOOR + ' HP floor ' + floored);
console.log('     ' + checks + ' checks made');
const names = Object.keys(bad);
console.log(names.length ? 'FAILED: ' + names.map(k => k + ' (' + bad[k] + ')').join('; ') : 'ALL OK');
process.exit(names.length ? 1 : 0);

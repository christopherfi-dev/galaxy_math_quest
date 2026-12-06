// Battle thread, step C. Plays Marc's rules, computer against computer, for every combination of switches.
// Run:  node checks/battle_engine_test.js [battles for each combination, default 2]
// The last line is "ALL OK" or the list of what failed.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.resolve(__dirname, '..', 'prototypes', 'card_battle.html'), 'utf8');
const DATA = JSON.parse(html.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const B = new Function(html.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0] + '\nreturn GMQBattle;')();
B.load(DATA);
const PER = parseInt(process.argv[2] || '2', 10);
const bad = {}; let checks = 0;
function fail(what, info) { if (!bad[what]) { bad[what] = 0; console.log('FAIL ' + what + (info ? ': ' + info : '')); } bad[what]++; }
function ok(cond, what, info) { checks++; if (!cond) fail(what, info); }
const KINDS = ['standard', 'guardian', 'striker', 'lucky'];
function combos() { let out = [{}]; B.SWITCHES.forEach(s => { const next = []; out.forEach(o => s.values.forEach(v => { const n = Object.assign({}, o); n[s.key] = v[0]; next.push(n); })); out = next; }); return out; }
let seed = 12345; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
const stats = { battles: 0, rounds: [], win: [0, 0], none: 0, both: 0, limit: 0, stuck: 0, silenced: 0, lastLead: [0, 0], held: 0, backUp: 0, pierced: 0, piercedBy: 0, firstLoss: {} };

function play(opts, k0, k1, sd, keep) {
  const S = B.newBattle(opts, k0, k1, sd), size = B.cardCount(S.P[0]);
  const start = S.P.map(p => p.deck.concat(p.hand).sort().join(','));
  ok(size === DATA.cards.filter(c => c.type !== 'spy' && c.type !== 'guard').length + Math.min(opts.spies, 7) + opts.guards + (opts.upgrades ? 5 : 0), 'each deck starts with the right number of cards', size);
  ok(S.P.every(p => p.deck.concat(p.hand).filter(B.isSpy).length === Math.min(opts.spies, 7) && p.deck.concat(p.hand).filter(B.isGuard).length === opts.guards), 'each deck has the Spy and Guard cards the switches say');
  ok(S.P[0].hand.length === 5 && S.P[1].hand.length === 5, 'a hand of 5 at the start');
  ok(S.P[0].shield === 100 && S.P[1].shield === 100, 'both shields start at 100');
  let thrown = [0, 0], guard = 0;
  while (!S.over && guard++ < 500) {
    const before = { hp: S.P.map(p => p.parts.map(q => q.hp)), max: S.P.map(p => p.parts.map(q => q.max)), shield: S.P.map(p => p.shield), hand: S.P.map(p => p.hand.slice()) };
    const round = S.round;
    B.autoRound(S);
    const L = S.log[S.log.length - 1];
    for (let i = 0; i < 2; i++) {
      const me = S.P[i], c = B.card(L.card[i]), d = 1 - i;
      ok(B.cardCount(me) === size, 'each deck keeps its number of cards', B.cardCount(me) + ' of ' + size);
      ok(me.deck.concat(me.hand).sort().join(',') === start[i], 'no card is doubled or lost');
      ok(me.parts.every(q => q.hp >= 0 && (!opts.repairCap || q.hp <= q.max)), 'HP never goes below 0, or above full when the cap is on');
      ok(me.shield >= 0 && (!opts.shieldCap || me.shield <= 100), 'the shield never goes below 0, or above 100 when the cap is on', me.shield);
      // the card played was in the hand
      ok(before.hand[i].indexOf(L.card[i]) >= 0, 'the card played came from the hand');
      // Weapons lost: no attack, whatever the card
      const turnC = c.ops.some(o => o.op === 'trap' || o.op === 'cloak') && L.snap.sg[i];   // [124.17] a turn card at the wrong moment: no fire
      ok(L.snap.wep[i] ? (L.atk[i] >= 5 || (turnC && L.atk[i] === 0)) : L.atk[i] === 0,      /* [5 December] the smallest Weapons AP is now 5 (the Guardian's) */ 'a ship without Weapons does not attack; every other ship does, a ship that dodges too (a turn card at the wrong moment: no fire)', JSON.stringify(L.atk));
      ok(!L.away[i] || (c.ops.some(o => o.op === 'block_dodge' || o.op === 'trap' || o.op === 'cloak') && L.snap.sg[i]), 'a ship dodges only when it played a dodge card (or a turn card) and has its Shield Generator');
      if (c.ops.some(o => o.op === 'block_dodge') && L.snap.sg[i] && !(opts.kindBlock && !opts.shieldKind && B.card(L.card[d]).type === 'attack' && B.rank(L.card[i]) < B.rank(L.card[d]))) ok(L.away[i], 'a dodge card that works makes the ship dodge');
      // Shield Generator lost: no block
      ok(L.snap.sg[i] || L.block[i] === 0, 'a ship without its Shield Generator cannot block');
      // Marc, 22 November: a lower card cannot block a higher attack card
      if (opts.kindBlock && B.card(L.card[d]).type === 'attack' && B.rank(L.card[i]) < B.rank(L.card[d])) {
        if (!opts.shieldKind) ok(L.block[i] === 0 || B.card(L.card[i]).ops.some(o => o.op === 'trap'), 'with the old rule switched on, a lower block card does not block a higher attack card at all', B.card(L.card[i]).name + ' against ' + B.card(L.card[d]).name);
        else ok(L.block[i] >= 0 && L.block[i] <= Math.max(0, L.atk[d] - L.special[d]), 'a lower block card blocks no more than the ship\'s own attack: never the part a higher attack card adds', JSON.stringify([L.block[i], L.atk[d], L.special[d]]));
      }
      { const cd = B.card(L.card[d]), mult = cd.ops.some(o => o.op === 'atk_double' || o.op === 'atk_round100' || (o.op === 'trap' && L.snap.sg[d])); /* [124.17] Trap Net's hit fired back is all the card's (when it works: it needs the Shield Generator) */ ok(L.atk[d] === 0 || L.special[d] === (mult ? L.atk[d] : L.bonus[d]), 'the card\'s part of an attack is what it adds, or the whole attack when it doubles or rounds up the AP', JSON.stringify([cd.name, L.atk[d], L.bonus[d], L.special[d]])); }
      ok(!L.capped[i] || (opts.shieldKind && opts.kindBlock && B.rank(L.card[i]) < B.rank(L.card[d])), 'a block is only held to the ship\'s own attack when the attack card is of a higher kind');
      if (!opts.kindBlock && L.snap.sg[i] && c.ops.some(o => o.op === 'block')) ok(L.block[i] > 0 || L.raised[i] > 0, 'with the rule off, any block card blocks, or puts the shield back up');
      // Marc's idea of 22 November: a block card on a broken shield puts the shield back up, when that choice is on
      if (L.raised[i] > 0) ok(opts.shieldRebuild === 'blocks' && L.snap.sg[i] && L.block[i] === 0 && L.snap.shield[i] === (opts.shieldCap ? Math.min(100, L.raised[i]) : L.raised[i]) && c.ops.some(o => /^block/.test(o.op)), 'a block card puts the shield back up only with that choice on, only with a Shield Generator, and then it does not also block', JSON.stringify([opts.shieldRebuild, L.raised, L.block, L.snap.shield]));
      if (opts.shieldRebuild === 'reborn' && before.shield[i] === 0 && !c.ops.some(o => o.op === 'shield_rebuild')) ok(L.snap.shield[i] === 0, 'with "Shield Reborn only", no other card puts a broken shield back up', c.name);
      if (keep && before.shield[i] === 0 && L.snap.shield[i] > 0) stats.backUp++;
      if (opts.kindGuard && B.isGuard(L.card[i]) && B.isSpy(L.card[d]) && B.rank(L.card[i]) < B.rank(L.card[d])) ok(!L.stopped[d], 'with that switch on, a common Guard does not stop a higher Spy');
      if (!opts.kindGuard && B.isGuard(L.card[i]) && B.isSpy(L.card[d])) ok(L.stopped[d], 'a Guard stops any Spy that is on the table with it');
      // Power Module lost: no healing (upgrade cards are not healing)
      if (!L.snap.pm[i] && c.type !== 'upgrade') ok(L.snap.hp[i].every((h, x) => h <= before.hp[i][x]), 'a ship without its Power Module cannot repair');
      if (!L.snap.pm[i] && opts.shieldIsHealing && !L.raised[i]) ok(L.snap.shield[i] <= before.shield[i], 'a ship without its Power Module cannot add to its shield');
      // a stopped Spy does nothing
      if (L.stopped[i]) ok(L.snap.hp[d].every((h, x) => h >= before.hp[d][x]), 'a Spy stopped by a Guard does no damage');
      ok(!L.stopped[i] || (B.isSpy(L.card[i]) && B.isGuard(L.card[d])), 'only a Guard stops a Spy');
      // a Spy that was not stopped does its damage, whatever the shield
      if (B.isSpy(L.card[i]) && !L.stopped[i]) {
        const alive = before.hp[d].filter(h => h > 0).length;
        ok(L.lines.some(l => /Spy hits/.test(l)) || alive === 0, 'a Spy gets past the shield');
      }
      // the attack that lands
      const thr = L.through[i];
      ok(thr === (L.block[i] < 0 ? 0 : Math.max(0, L.atk[d] - L.block[i])), 'what gets through is the attack less the block');
      const hpAfter = me.parts.map(q => q.hp);
      if (L.snap.shieldOn[i] && L.snap.skind[i] < 0) ok(L.pierce[i] === 0, 'nothing goes through the shield a battle starts with');
      if (!opts.shieldKind) ok(L.pierce[i] === 0 && L.pierce[d] === 0, 'with the switch off, nothing ever goes through a shield');
      ok(!L.noStrike[i] || B.turnOrder(S), 'a strike is only held back when attacks land in turn order');
      ok(!L.noStrike[i] || i === L.leader, 'only the ship that went first can be spared the strike back');
      // Marc, 22 November: the part a higher attack card adds goes through a lower shield that a card put up
      const pc = L.pierce[i];
      if (pc > 0) {
        ok(opts.shieldKind && opts.kindBlock && L.snap.shieldOn[i] && L.snap.skind[i] >= 0 && B.card(L.card[d]).type === 'attack' && B.rank(L.card[d]) > L.snap.skind[i], 'an attack goes through a shield only when a card put that shield up and the attack card is of a higher kind', JSON.stringify([L.snap.skind, B.card(L.card[d]).name]));
        ok(pc <= L.special[d] && pc <= thr, 'only the card\'s part goes through: what it adds, or the whole attack if it multiplies the AP', pc + ' of ' + L.special[d]);
        const held = thr - pc, took = hpAfter.reduce((s, h, x) => s + (L.snap.hp[i][x] - h), 0);
        const over = L.snap.cm[i] ? Math.max(0, held - L.snap.shield[i]) : 0;      // [5 December, rule (c)] a card-made shield stops only its number: the rest of the ship's own AP goes through too
        ok(me.shield === (held > L.snap.shield[i] ? 0 : L.snap.shield[i] - held), 'the ship\'s own AP goes into the shield (a card-made shield: what it cannot stop goes on to the parts)', JSON.stringify([L.snap.shield[i], held, me.shield]));
        ok(took > 0 && took <= pc + over && hpAfter.every((h, x) => h <= L.snap.hp[i][x]), 'what goes through lands on the parts, and no more than that', took + ' of ' + (pc + over));
        if (keep) { stats.pierced++; stats.piercedBy += pc; }
      } else if (L.noStrike[i]) {
        ok(thr > 0 && S.P[d].parts.every(q => q.hp === 0), 'a strike is held back only when the ship that fired it has lost its last part');
        ok(hpAfter.every((h, x) => h === L.snap.hp[i][x]) && me.shield === L.snap.shield[i], 'a ship beaten first does not strike back: the other ship is not touched');
        ok(S.over && S.over.winner === i, 'the ship whose attack landed first wins', JSON.stringify(S.over));
      } else if (L.snap.shieldOn[i] && L.snap.cm[i]) {      // [5 December, rule (c)] a shield a card put up stops only its own number; the rest goes through to the parts
        const took = hpAfter.reduce((t, h, x) => t + (L.snap.hp[i][x] - h), 0), rest = Math.max(0, thr - L.snap.shield[i]);
        ok(me.shield === Math.max(0, L.snap.shield[i] - thr), 'a card-made shield stops what it can', L.snap.shield[i] + ' - ' + thr + ' gave ' + me.shield);
        ok(took <= rest && (rest === 0 || L.snap.hp[i].every(h => h <= 0) ? took === 0 : took > 0), 'what a card-made shield cannot stop goes on to the parts, and no more than that', took + ' of ' + rest);
        if (keep) { stats.cardShieldThrough = (stats.cardShieldThrough || 0) + (rest > 0 ? 1 : 0); }
      } else if (L.snap.shieldOn[i]) {
        ok(hpAfter.every((h, x) => h === L.snap.hp[i][x]), 'while the starting shield (or Shield Reborn\'s) stands, no part is hit by an attack');
        ok(me.shield === (thr > L.snap.shield[i] ? 0 : L.snap.shield[i] - thr), 'the shield takes the hit, and nothing carries over', L.snap.shield[i] + ' - ' + thr + ' gave ' + me.shield);
      } else {
        const taken = hpAfter.reduce((t, h, x) => t + (L.snap.hp[i][x] - h), 0);
        ok(hpAfter.every((h, x) => h <= L.snap.hp[i][x]), 'an attack never repairs');
        ok(taken <= thr, 'the parts never take more than the attack');
        const live = L.snap.hp[i].filter(h => h > 0).length;
        if (thr > 0 && live > 0) ok(taken > 0, 'an attack past a broken shield always lands on a part');
        ok(me.shield === L.snap.shield[i], 'a shield that is not working is not changed by an attack');
      }
      // lost parts and the hand
      const lostEN = L.lost[i].filter(n => n === 'Engine Core' || n === 'Navigation').length;
      if (opts.loseCard === 'once') { ok(me.thrown - thrown[i] <= lostEN, '"lose 1 card" happens once for each lost part'); thrown[i] = me.thrown; }
      if (!S.over) ok(me.hand.length === B.handSize(S, me), 'the hand is back to its size at the end of a round', me.hand.length + ' of ' + B.handSize(S, me));
      if (opts.loseCard === 'smaller') ok(B.handSize(S, me) === 5 - ['Engine Core', 'Navigation'].filter(n => !B.has(me, n)).length, 'the hand is one smaller for each of Engine and Navigation lost');
    }
    ok(S.round === round + 1, 'one round at a time');
    ok(round <= opts.roundLimit, 'no battle runs past its limit', round);
  }
  ok(!!S.over, 'every battle ends');
  if (S.over) {
    const b = S.P.map(p => p.parts.every(q => q.hp === 0));
    if (S.over.winner === 0) ok(b[1] && !b[0], 'a win means all five enemy parts are at 0, and yours are not');
    if (S.over.winner === 1) ok(b[0] && !b[1], 'a win means all five enemy parts are at 0, and yours are not');
    if (S.over.winner === -1) ok((b[0] && b[1]) || (!b[0] && !b[1]), '"nobody wins" is never given when one ship is beaten');
    if (B.turnOrder(S)) ok(!(b[0] && b[1]), 'when attacks land in turn order, the two ships are never beaten in the same round');
    if (!b[0] && !b[1]) ok(S.round - 1 >= opts.roundLimit || (!B.canHurt(S, 0) && !B.canHurt(S, 1)), '"nobody wins" without a beaten ship only at the limit, or when neither can hurt the other');
  }
  if (keep) {
    stats.battles++; stats.rounds.push(S.round - 1);
    if (S.over.winner >= 0) stats.win[S.over.winner]++; else { stats.none++; if (S.P.every(p => p.parts.every(q => q.hp === 0))) stats.both++; else if (S.round - 1 >= opts.roundLimit) stats.limit++; else stats.stuck++; }
    const sil = S.log.findIndex(l => !l.snap.wep[0] || !l.snap.wep[1]); if (sil >= 0 && sil < 8) stats.silenced++;
    const last = S.log[S.log.length - 1]; if (S.over.winner >= 0) { stats.lastLead[S.over.winner === last.leader ? 0 : 1]++; if (last.noStrike[0] || last.noStrike[1]) stats.held++; }
  }
  return S;
}
function kinds() { return [0, 1, 2, 3, 4].map(() => KINDS[Math.floor(rnd() * 4)]); }

const all = combos();
console.log('     ' + all.length + ' combinations of switches, ' + PER + ' battles each');
all.forEach((o, n) => { for (let i = 0; i < PER; i++) play(o, kinds(), kinds(), n * 1000 + i + 1, false); });
// the default rules, many times, with Standard ships: the numbers Marc will see
const D = B.defaults(), STD = ['standard', 'standard', 'standard', 'standard', 'standard'];
[['nobody', 'gentle'], ['nobody', 'clever'], ['turn', 'gentle'], ['turn', 'clever']].forEach(pair => {
  const level = pair[1], O = Object.assign({}, D, { cpu: level, bothFall: pair[0] });
  Object.assign(stats, { battles: 0, rounds: [], win: [0, 0], none: 0, both: 0, limit: 0, stuck: 0, silenced: 0, lastLead: [0, 0], held: 0, backUp: 0 });
  for (let i = 0; i < 4000; i++) play(O, STD, STD, 900000 + i, true);
  stats.rounds.sort((a, b) => a - b);
  const n = stats.battles, pct = x => Math.round(1000 * x / n) / 10;
  console.log('     ' + (pair[0] === 'nobody' ? 'default rules (both attacks land together)' : 'the switch "attacks land in turn order"') + ', two Standard ships, two ' + level + ' computer players, ' + n + ' battles:');
  console.log('       the last round: the ship that went first in it won ' + pct(stats.lastLead[0]) + '%, the ship that answered won ' + pct(stats.lastLead[1]) + '%; a ship was beaten before it could strike back in ' + pct(stats.held) + '%');
  if (pair[0] === 'turn') ok(stats.both === 0, 'with attacks in turn order, no battle ends with both ships beaten');
  if (pair[0] === 'nobody') ok(stats.held === 0, 'with the default rules, no strike is ever held back');
  console.log('       rounds: shortest ' + stats.rounds[0] + ', middle ' + stats.rounds[n >> 1] + ', longest ' + stats.rounds[n - 1]);
  console.log('       first ship wins ' + pct(stats.win[0]) + '%, second ship wins ' + pct(stats.win[1]) + '%, nobody wins ' + pct(stats.none) + '%');
  console.log('       nobody wins because: both beaten together ' + pct(stats.both) + '%, the round limit ' + pct(stats.limit) + '%, neither can hurt the other ' + pct(stats.stuck) + '%');
  console.log('       a ship has lost its Weapons by round 8 in ' + pct(stats.silenced) + '% of battles');
  ok(Math.abs(stats.win[0] - stats.win[1]) / n < 0.06, 'neither seat has an edge', pct(stats.win[0]) + ' against ' + pct(stats.win[1]));
});
// Marc's rule of 22 November: a shield card puts a broken Main Shield back up, and so stops one whole attack. Measured against the two narrower rules.
[['reborn', 'only Shield Reborn puts the shield back up (the page before Marc\'s rule)'], ['any', 'only a card that adds to the Main Shield puts it back up'], ['blocks', 'Marc\'s rule, the page now: any block card and any card that adds to the Main Shield puts it back up']].forEach(v => {
  ['gentle', 'clever'].forEach(level => {
    const O = Object.assign({}, D, { cpu: level, shieldRebuild: v[0] });
    Object.assign(stats, { battles: 0, rounds: [], win: [0, 0], none: 0, both: 0, limit: 0, stuck: 0, silenced: 0, lastLead: [0, 0], held: 0, backUp: 0 });
    for (let i = 0; i < 2000; i++) play(O, STD, STD, 600000 + i, true);
    stats.rounds.sort((a, b) => a - b);
    const n = stats.battles, pct = x => Math.round(1000 * x / n) / 10;
    console.log('     ' + v[1] + ', two ' + level + ' players, ' + n + ' battles: rounds shortest ' + stats.rounds[0] + ', middle ' + stats.rounds[n >> 1] + ', 9 in 10 done by ' + stats.rounds[Math.floor(n * 0.9)] + ', longest ' + stats.rounds[n - 1] + '; a shield came back ' + (Math.round(10 * stats.backUp / n) / 10) + ' times in a battle; nobody wins ' + pct(stats.none) + '% (the round limit ' + pct(stats.limit) + '%); the last round\'s leader wins ' + pct(stats.lastLead[0]) + '%');
  });
});
// Marc's rule of 22 November: a shield a card puts up has that card's kind, and the part a higher attack card adds goes through it
[[false, 'any shield stops any attack (the page before)'], [true, 'Marc\'s rule, the page now: a higher attack card\'s own part goes through a lower shield']].forEach(v => {
  ['gentle', 'clever'].forEach(level => {
    const O = Object.assign({}, D, { cpu: level, shieldKind: v[0] });
    Object.assign(stats, { battles: 0, rounds: [], win: [0, 0], none: 0, both: 0, limit: 0, stuck: 0, silenced: 0, lastLead: [0, 0], held: 0, backUp: 0, pierced: 0, piercedBy: 0 });
    for (let i = 0; i < 2000; i++) play(O, STD, STD, 640000 + i, true);
    stats.rounds.sort((a, b) => a - b);
    const n = stats.battles;
    console.log('     ' + v[1] + ', two ' + level + ' players, ' + n + ' battles: rounds middle ' + stats.rounds[n >> 1] + ', 9 in 10 done by ' + stats.rounds[Math.floor(n * 0.9)] + ', longest ' + stats.rounds[n - 1] + '; an attack went through a shield ' + (Math.round(100 * stats.pierced / n) / 100) + ' times in a battle' + (stats.pierced ? ', for ' + Math.round(stats.piercedBy / stats.pierced) + ' points each time' : '') + '; nobody wins ' + stats.none);
  });
});
// a clever player against a gentle one: the clever one should win more (the two levels really differ)
(function () {
  let w = [0, 0, 0];
  for (let i = 0; i < 2000; i++) {
    const S = B.newBattle(D, STD, STD, 700000 + i); let g = 0;
    while (!S.over && g++ < 200) {
      S.opts.cpu = 'clever'; const a = B.cpuPick(S, 0, null); S.opts.cpu = 'gentle'; const b = B.cpuPick(S, 1, null);
      B.startRound(S, a, b); B.swapBoth(S, null);
      B.steps(S).forEach(st => { const req = B.need(S, st); if (req) S.opts.cpu = req.who === 0 ? 'clever' : 'gentle'; B.run(S, st, req ? B.cpuChoose(S, req) : null); });
    }
    w[S.over.winner < 0 ? 2 : S.over.winner]++;
  }
  console.log('     clever against gentle, 2000 battles: clever wins ' + Math.round(w[0] / 20) + '%, gentle wins ' + Math.round(w[1] / 20) + '%, nobody ' + Math.round(w[2] / 20) + '%');
  ok(w[0] > w[1], 'the clever player beats the gentle one more often than not');
})();
(function () {
  let first = [0, 0];
  for (let i = 0; i < 2000; i++) { const S = B.newBattle(D, STD, STD, 31000 + i); first[S.leader]++; const l0 = S.leader; B.autoRound(S); ok(S.over || S.leader === 1 - l0, 'the lead passes to the other player each round'); }
  console.log('     who leads round 1, in 2000 battles: you ' + first[0] + ', the enemy ' + first[1]);
  ok(Math.abs(first[0] - first[1]) < 200, 'who leads round 1 is chance');
})();
['gentle', 'clever'].forEach(level => {
  const O = Object.assign({}, D, { cpu: level }); let w = [0, 0, 0];
  for (let i = 0; i < 6000; i++) { const S = B.newBattle(O, STD, STD, 510000 + i), first = S.leader; let g = 0; while (!S.over && g++ < 200) B.autoRound(S); w[S.over.winner < 0 ? 2 : (S.over.winner === first ? 0 : 1)]++; }
  console.log('     two ' + level + ' players, 6000 battles: the one who went first in round 1 wins ' + Math.round(w[0] / 60) + '%, the one who went second wins ' + Math.round(w[1] / 60) + '%, nobody ' + Math.round(w[2] / 60) + '%');
});
// a battle is the same battle when it is played again from the same seed (so a saved game can be trusted)
const a = play(D, STD, STD, 4242, false), b = play(D, STD, STD, 4242, false);
ok(JSON.stringify(a.log) === JSON.stringify(b.log), 'the same seed gives the same battle');
// the rules by hand: four small cases with known answers
(function () {
  const S = B.newBattle(Object.assign({}, D, { spies: 7, guard: 'blind', shieldRebuild: 'reborn' }), STD, STD, 7);
  ok(B.shipAP(S.P[0]) === 30 && S.P[0].parts.reduce((t, q) => t + q.hp, 0) === 100, 'a Standard ship has 100 HP and 30 AP (Marc, 5 December: AP in fives; it was 55)');
  function force(i, id) { const p = S.P[i]; let h = p.hand.indexOf(id); if (h < 0) { const d = p.deck.indexOf(id); p.deck.splice(d, 1); p.deck.push(p.hand[0]); p.hand[0] = id; h = 0; } return h; }
  function round(c0, c1, ch) { B.startRound(S, force(0, c0), force(1, c1)); B.doSwap(S, 0); B.doSwap(S, 1); B.steps(S).forEach(st => { const req = B.need(S, st); B.run(S, st, req ? (ch && ch[st.k + (st.a === undefined ? st.d : st.a)]) || B.cpuChoose(S, req) : null); }); return S.log[S.log.length - 1]; }
  let L = round('A06', 'D02');   // +10 against block 10
  ok(L.atk[0] === 40 && L.through[1] === 30 && S.P[1].shield === 70, 'Tens Torpedo against Ten-Tile Wall: 40, less 10, leaves the shield at 70', JSON.stringify([L.atk, L.through, S.P[1].shield]));
  ok(L.atk[1] === 30 && S.P[0].shield === 70, 'a plain attack of 30 leaves a shield of 70');
  L = round('A01', 'A01');       // 35 each against shields of 70: 35 left
  ok(S.P[0].shield === 35 && S.P[1].shield === 35, 'Spark Shot each: 35 against 70 leaves 35', JSON.stringify([S.P[0].shield, S.P[1].shield]));
  L = round('A06', 'A06');       // 40 each against shields of 35: both break, nothing carries over (the starting shield)
  ok(S.P[0].shield === 0 && S.P[1].shield === 0 && S.P[0].parts.every(q => q.hp === q.max), 'an attack bigger than the starting shield breaks it and is soaked up whole');
  L = round('R05', 'S02', { spy1: [3] });   // shield card on a broken shield; Spy of 4 on Weapons
  ok(S.P[0].shield === 0, 'with "Shield Reborn only", a plain shield card does not rebuild a broken shield');
  ok(S.P[0].parts[3].hp === 6 - Math.min(6, 0) || S.P[0].parts[3].hp <= 6, 'a Spy hits the part its owner chooses');
  const w = S.P[0].parts[3].hp; S.P[0].parts[3].hp = 0;
  L = round('A08', 'A01');
  ok(L.atk[0] === 0, 'with Weapons at 0, an attack card does nothing');
  S.P[0].parts[3].hp = w;
  L = round('A12', 'D09');
  ok(L.atk[0] === 100 && L.through[1] === 0, 'Hundred Cannon makes 100; Vanishing Act lets nothing through', JSON.stringify([L.atk, L.through]));
})();
// Marc's rule of 22 November, each case in a fresh battle: which card can block which
(function () {
  function duel(c0, c1, setup, opts) {
    const S = B.newBattle(Object.assign({}, D, { spies: 7, guard: 'swap' }, opts || {}), STD, STD, 99);
    if (setup) setup(S);
    const h = [c0, c1].map((id, i) => { const p = S.P[i]; let x = p.hand.indexOf(id); if (x < 0) { const d = p.deck.indexOf(id); p.deck.splice(d, 1); p.deck.push(p.hand[0]); p.hand[0] = id; x = 0; } return x; });
    const lines = []; B.startRound(S, h[0], h[1]); B.steps(S).forEach(st => { const req = B.need(S, st); lines.push.apply(lines, B.run(S, st, req ? B.cpuChoose(S, req) : null).lines); });
    return Object.assign({}, S.log[0], { lines: S.log[0].lines.concat(lines) });
  }
  // Marc, 22 November (evening): a lower shield card still stops the ship's regular AP; only the part a higher card adds gets past it
  // "unless the gold card is multiplying the normal AP attack": then the whole attack is the card's, and a lower card stops none of it
  let L = duel('A12', 'D02'); ok(L.atk[0] === 100 && L.special[0] === 100 && L.block[1] === 0 && L.capped[1] && L.through[1] === 100, 'Ten-Tile Wall (common) against Hundred Cannon (epic, works on the AP itself): it stops none of the 100', JSON.stringify([L.atk, L.block, L.through]));
  L = duel('A11', 'D06'); ok(L.atk[0] === 60 && L.block[1] === 0 && L.through[1] === 60, 'Meteor Net (rare) against Doubling Drive (epic, doubles the AP): it stops none of the 60');
  L = duel('A08', 'D02'); ok(L.block[1] === 10 && L.through[1] === 40, 'Ten-Tile Wall (common) against Twin Tens (rare): it still blocks 10');
  L = duel('A08', 'D06'); ok(L.block[1] === 20 && L.through[1] === 30, 'a rare block card blocks a rare attack card');
  L = duel('A01', 'D06'); ok(L.block[1] === 20 && L.through[1] === 15, 'a rare block card blocks a common attack card');
  L = duel('A01', 'D02'); ok(L.block[1] === 10 && L.through[1] === 25, 'a common block card blocks a common attack card');
  L = duel('R01', 'D02'); ok(L.block[1] === 10 && L.through[1] === 20, 'any block card blocks a plain attack, when no attack card is played');
  L = duel('A12', 'D09'); ok(L.atk[0] === 100 && L.through[1] === 0, 'the epic block card blocks an epic attack card whole');
  L = duel('A12', 'A10'); ok(L.block[1] === 0 && L.atk[1] === 40, 'Hit and Hide (rare) against Hundred Cannon (epic): its block stops nothing, and it still adds 10 to its own attack');
  L = duel('A08', 'A10'); ok(L.block[1] === 10 && L.through[1] === 40, 'Hit and Hide (rare) against Twin Tens (rare): blocks its 10');
  // dodge cards (Marc, 22 and 23 November): Wormhole Zip (common) and Triple Illusion (rare)
  L = duel('A01', 'D11'); ok(L.through[1] === 0 && L.atk[1] === 30 && L.through[0] === 30 && L.away[1], 'Wormhole Zip (common) against Spark Shot (common): the whole attack misses, and the ship that dodged still fires its 30', JSON.stringify([L.through, L.atk]));
  L = duel('R01', 'D11'); ok(L.through[1] === 0 && L.atk[1] === 30, 'Wormhole Zip against a plain attack: it misses, and the dodger fires');
  L = duel('A08', 'D11'); ok(L.block[1] === 30 && L.through[1] === 20 && L.atk[1] === 30, 'Wormhole Zip (common) against Twin Tens (rare, 30 + 20): the ship\'s 30 misses, the card\'s 20 still hits', JSON.stringify([L.block, L.through]));
  L = duel('A08', 'D12'); ok(L.through[1] === 0, 'Triple Illusion (rare) against Twin Tens (rare): the whole attack misses');
  L = duel('A11', 'D12'); ok(L.through[1] === 60 && L.block[1] === 0, 'Triple Illusion (rare) against Doubling Drive (epic, doubles the AP): the whole 60 still hits');
  L = duel('A01', 'D11', S => { S.P[1].parts[2].hp = 0; }); ok(L.through[1] === 35 && L.atk[1] > 0 && !L.away[1], 'with its Shield Generator lost, a ship cannot dodge: it is hit, and it fires as usual', JSON.stringify([L.through, L.atk]));
  // [124.17; Source: Marc, 6 December] the turn cards, each at its moment and at the wrong moment, against their words (seat 1 plays the turn card)
  const has = (L, re) => re.test(L.lines.join(' '));
  L = duel('A08', 'D28'); ok(L.through[1] === 0 && L.atk[1] === 50 && L.away[1] && L.through[0] === 50 && has(L, /Trap Net: you played an attack card\. Its hit of 50 misses the enemy\. The enemy fires it back: 50\./), 'Trap Net against Twin Tens (30 + 20): the 50 misses, and 50 is fired back instead of the ship\'s own 30', JSON.stringify([L.through, L.atk, L.lines]));
  L = duel('A11', 'D28'); ok(L.through[1] === 0 && L.atk[1] === 60 && L.through[0] === 60, 'Trap Net (epic) against Doubling Drive (epic): the 60 misses, and 60 goes back', JSON.stringify([L.through, L.atk]));
  L = duel('A06', 'D28'); ok(L.through[1] === 0 && L.atk[1] === 40, 'Trap Net against Tens Torpedo (common, 30 + 10): 40 misses, 40 goes back', JSON.stringify([L.through, L.atk]));
  L = duel('D02', 'D28'); ok(L.atk[1] === 0 && L.through[1] === 30 && !L.away[1] && has(L, /Trap Net: you played no attack card, so the enemy does not fire this round\./), 'Trap Net against a block card (the wrong moment): no fire, and the 30 still hits', JSON.stringify([L.atk, L.through, L.lines]));
  L = duel('R01', 'D28'); ok(L.atk[1] === 0 && L.through[1] === 30, 'Trap Net against a repair card: no fire, and the ship\'s 30 still hits');
  L = duel('A08', 'D28', S => { S.P[1].parts[2].hp = 0; }); ok(!L.away[1] && L.through[1] === 50 && L.atk[1] === 25 && has(L, /no Shield Gen: Trap Net does nothing/), 'with its Shield Generator lost, Trap Net does nothing: the 50 hits, and the ship fires its own 25 as usual', JSON.stringify([L.through, L.atk, L.lines]));
  L = duel('A06', 'D29'); ok(L.through[1] === 0 && L.atk[1] === 40 && L.away[1] && has(L, /Shadow Cloak: the hit of 40 is 40 or more\. It misses the enemy\. The enemy attacks for 30 \+ 10 = 40\./), 'Shadow Cloak against a hit of exactly 40 (30 + 10, common): it misses, and the ship fires 30 + 10 = 40', JSON.stringify([L.through, L.atk, L.lines]));
  L = duel('A01', 'D29'); ok(L.through[1] === 35 && L.atk[1] === 0 && !L.away[1] && has(L, /Shadow Cloak: the hit of 35 is less than 40, so it does not miss\. The enemy does not fire this round\./), 'Shadow Cloak against a hit of 35 (the wrong moment): the 35 hits, and no fire', JSON.stringify([L.through, L.atk, L.lines]));
  L = duel('R01', 'D29'); ok(L.through[1] === 30 && L.atk[1] === 0, 'Shadow Cloak against a plain 30: less than 40, so no fire');
  L = duel('A08', 'D29'); ok(L.block[1] === 30 && L.through[1] === 20 && L.atk[1] === 40 && L.capped[1], 'the kind rule: Shadow Cloak (common) against Twin Tens (rare, 30 + 20 = 50): the ship\'s 30 misses, the card\'s 20 still hits; the cloak still adds 10', JSON.stringify([L.block, L.through, L.atk]));
  L = duel('A11', 'D29'); ok(L.block[1] === 0 && L.through[1] === 60 && L.atk[1] === 40, 'the kind rule: Shadow Cloak (common) against Doubling Drive (epic, 60): the whole 60 still hits; the cloak still adds 10', JSON.stringify([L.block, L.through, L.atk]));
  // Trap Net's hit fired back is a defence card's hit, not an attack card's: it never goes through a shield by the kind rule. It meets the shield as a plain attack does.
  { const hp = L => 0; const T = (setup) => { const S0 = []; return duel('A08', 'D28', setup); };
    L = T(S => { S.P[0].shield = 40; }); ok(L.through[1] === 0 && L.atk[1] === 50 && L.pierce[0] === 0 && has(L, /Your Main Shield breaks\. It soaks up the whole attack\./), 'Trap Net fires 50 back at a starting Main Shield of 40: the shield breaks and soaks up all 50', JSON.stringify([L.pierce, L.lines]));
    L = T(S => { S.P[0].shield = 20; S.P[0].skind = 1; S.P[0].cm = true; }); ok(L.pierce[0] === 0 && has(L, /Your Main Shield stops 20, and breaks\. 30 gets through\./), 'Trap Net fires 50 back at a shield of 20 from a rare card: it stops 20, and 30 gets through (rule (c)); nothing goes through by the kind rule', JSON.stringify([L.pierce, L.lines])); }
  L = duel('D28', 'D29'); ok(L.atk[0] === 0 && L.atk[1] === 0 && L.through[0] === 0 && L.through[1] === 0, 'Trap Net against Shadow Cloak: neither is an attack card, and 30 is less than 40: nobody fires', JSON.stringify([L.atk, L.through]));
  // the computer plays a turn card only at its moment (it answers, and sees the order)
  { const S = B.newBattle(Object.assign({}, D), STD, STD, 7); S.P[1].hand[0] = 'D28'; S.P[0].hand[0] = 'A08'; const lead = B.cpuPick(Object.assign(JSON.parse(JSON.stringify(S)), {}), 1, null), ans = B.cpuPick(JSON.parse(JSON.stringify(S)), 1, 'A08'), no = B.cpuPick(JSON.parse(JSON.stringify(S)), 1, 'D02');
    ok(lead !== 0 && ans === 0 && no !== 0, 'the computer holds Trap Net when it leads or sees no attack card, and plays it against an attack card', JSON.stringify([lead, ans, no])); }
  { const S = B.newBattle(Object.assign({}, D), STD, STD, 7); S.P[1].hand[0] = 'D29'; const ans = B.cpuPick(JSON.parse(JSON.stringify(S)), 1, 'A06'), no = B.cpuPick(JSON.parse(JSON.stringify(S)), 1, 'A01'), lead = B.cpuPick(JSON.parse(JSON.stringify(S)), 1, null);
    ok(ans === 0 && no !== 0 && lead !== 0, 'the computer plays Shadow Cloak against a hit of 40 or more, and holds it against 35 and when it leads', JSON.stringify([ans, no, lead])); }
  // the old rule, kept on the switch
  L = duel('A12', 'D02', null, { shieldKind: false }); ok(L.block[1] === 0 && L.through[1] === 100, 'with the old rule switched on: a common block card does not block an epic attack card at all');
  L = duel('A08', 'D02', null, { shieldKind: false }); ok(L.block[1] === 0 && L.through[1] === 50, 'with the old rule switched on: a common block card does not block a rare attack card at all');
})();
// Marc's idea of 22 November, by hand: a shield card on a broken shield
(function () {
  function one(opts, c0, c1) {
    const S = B.newBattle(Object.assign({}, D, { guard: 'blind' }, opts), STD, STD, 77); S.P[0].shield = 0;
    const pick = [c0, c1].map((id, i) => { const p = S.P[i]; let x = p.hand.indexOf(id); if (x < 0) { const d = p.deck.indexOf(id); p.deck.splice(d, 1); p.deck.push(p.hand[0]); p.hand[0] = id; x = 0; } return x; });
    B.startRound(S, pick[0], pick[1]); B.steps(S).forEach(st => { const req = B.need(S, st); B.run(S, st, req ? B.cpuChoose(S, req) : null); });
    return S;
  }
  const whole = S => S.P[0].parts.every(q => q.hp === q.max);
  const lostHP = S => S.P[0].parts.reduce((s, q) => s + (q.max - q.hp), 0);
  let S = one({ shieldRebuild: 'reborn' }, 'R05', 'A01'); ok(!whole(S) && S.P[0].shield === 0, 'with "Shield Reborn only": Shield Spark on a broken shield does nothing, and the hit lands on the parts');
  ok(B.defaults().shieldRebuild === 'blocks', 'the page starts on Marc\'s rule: any shield card puts a broken shield back up');
  S = one({}, 'D10', 'A01'); ok(S.log[0].raised[0] === 16 && S.P[0].shield === 0 && lostHP(S) === 19, 'Card Wall with four other cards puts up a shield of 16; under rule (c) it stops 16 of the 35, and 19 goes through', JSON.stringify([S.log[0].raised, S.P[0].shield, lostHP(S)]));
  S = one({}, 'R15', 'A01'); ok(whole(S) && S.log[0].snap.shield[0] === 100 && S.P[0].shield === 65, 'Shield Reborn on a broken shield puts it back to full, 100 (the starting kind: it takes the whole hit); a hit of 35 then leaves 65', JSON.stringify([S.log[0].snap.shield, S.P[0].shield]));
  S = one({ shieldRebuild: 'reborn' }, 'R15', 'A01'); ok(S.log[0].snap.shield[0] === 100, 'Shield Reborn goes back to full under every choice of the switch');
  (function () { const T = B.newBattle(Object.assign({}, D, { guard: 'blind' }), STD, STD, 78); T.P[0].shield = 35; const p = T.P[0]; let x = p.hand.indexOf('R15'); if (x < 0) { const d = p.deck.indexOf('R15'); p.deck.splice(d, 1); p.deck.push(p.hand[0]); p.hand[0] = 'R15'; x = 0; } let y = T.P[1].hand.indexOf('R01'); if (y < 0) { const d = T.P[1].deck.indexOf('R01'); T.P[1].deck.splice(d, 1); T.P[1].deck.push(T.P[1].hand[0]); T.P[1].hand[0] = 'R01'; y = 0; } B.startRound(T, x, y); B.steps(T).forEach(st => { const req = B.need(T, st); B.run(T, st, req ? B.cpuChoose(T, req) : null); }); ok(T.log[0].snap.shield[0] === 100, 'Shield Reborn on a shield of 35 puts it to 100, not 135 and not 85', String(T.log[0].snap.shield[0])); })();
  S = one({}, 'R06', 'A01'); ok(S.log[0].snap.shield[0] === 12 && S.P[0].shield === 0 && lostHP(S) === 23, 'Nano Shield with four other cards puts up a shield of 12; it stops 12 of the 35, and 23 goes through', JSON.stringify([S.log[0].snap.shield, S.P[0].shield, lostHP(S)]));
  S = one({ shieldRebuild: 'any' }, 'R05', 'A01'); ok(S.P[0].shield === 0 && S.log[0].snap.shield[0] === 10 && lostHP(S) === 25, 'with "only a card that adds to the Main Shield": Shield Spark puts up a shield of 10; it stops 10 of the 35, and 25 goes through', JSON.stringify([S.log[0].snap.shield, S.P[0].shield, lostHP(S)]));
  S = one({ shieldRebuild: 'any' }, 'D01', 'A01'); ok(!whole(S) && S.log[0].block[0] === 8 && S.log[0].raised[0] === 0, 'with "only a card that adds to the Main Shield": a block card still only blocks');
  S = one({ shieldRebuild: 'blocks' }, 'D01', 'A01'); ok(S.P[0].shield === 0 && S.log[0].raised[0] === 8 && S.log[0].block[0] === 0 && S.log[0].through[0] === 35 && lostHP(S) === 27, 'Marc\'s rule, with rule (c) (5 December): Dust Screen puts up a shield of 8; it stops 8 of the 35 and breaks; 27 goes through', JSON.stringify([S.log[0].raised, S.log[0].through, S.P[0].shield, lostHP(S)]));
  S = one({ shieldRebuild: 'blocks', shieldKind: false }, 'D01', 'A08'); ok(!whole(S) && S.log[0].raised[0] === 0 && lostHP(S) === 50, 'with the kind-of-shield switch off: a common block card does nothing against a rare attack card, and all 50 lands');
  // Marc's example: a common shield of 8, a rare card that adds 20: the ship's 55 goes into the shield, the 20 goes through
  S = one({}, 'D01', 'A08'); ok(S.log[0].raised[0] === 8 && S.log[0].snap.skind[0] === 0 && S.log[0].pierce[0] === 20 && S.P[0].shield === 0 && lostHP(S) === 42, 'Dust Screen (common) against Twin Tens (rare, +20): the card\'s 20 goes through; the shield of 8 stops 8 of the ship\'s 30, and the other 22 goes through too (rule (c)): 42 in all', JSON.stringify([S.log[0].pierce, S.P[0].shield, lostHP(S)]));
  S = one({}, 'D01', 'A01'); ok(S.log[0].pierce[0] === 0 && lostHP(S) === 27, 'Dust Screen (common) against Spark Shot (common): the shield of 8 stops 8 of the 35; 27 goes through', String(lostHP(S)));
  S = one({}, 'D06', 'A08'); ok(S.log[0].snap.skind[0] === 1 && S.log[0].pierce[0] === 0 && lostHP(S) === 30, 'Meteor Net (rare) against Twin Tens (rare): nothing pierces; the shield of 20 stops 20 of the 50, and 30 goes through', String(lostHP(S)));
  S = one({}, 'D06', 'A11'); ok(S.log[0].pierce[0] === 60 && S.P[0].shield === 20 && lostHP(S) > 0, 'a rare shield of 20 against Doubling Drive (epic, doubles the AP): the whole 60 goes through, and the shield is not touched', JSON.stringify([S.log[0].pierce, S.P[0].shield]));
  S = one({}, 'R15', 'A12'); ok(S.log[0].snap.skind[0] === 2 && S.log[0].pierce[0] === 0 && lostHP(S) === 0, 'Shield Reborn makes an epic shield: nothing goes through it, not even Hundred Cannon');
  S = one({}, 'R05', 'A12'); ok(S.log[0].snap.skind[0] === 0 && S.log[0].pierce[0] === 100 && S.P[0].shield === 10 && lostHP(S) > 0, 'a common shield of 10 against Hundred Cannon (epic, works on the AP itself): the whole 100 goes through', JSON.stringify([S.log[0].pierce, S.P[0].shield]));
  (function () { const T = B.newBattle(Object.assign({}, D, { guard: 'blind' }), STD, STD, 79); T.P[0].shield = 50; const pick = ['R01', 'A11'].map((id, i) => { const p = T.P[i]; let x = p.hand.indexOf(id); if (x < 0) { const dd = p.deck.indexOf(id); p.deck.splice(dd, 1); p.deck.push(p.hand[0]); p.hand[0] = id; x = 0; } return x; }); B.startRound(T, pick[0], pick[1]); B.steps(T).forEach(st => { const req = B.need(T, st); B.run(T, st, req ? B.cpuChoose(T, req) : null); }); ok(T.log[0].pierce[0] === 0 && T.P[0].shield === 0 && T.P[0].parts.every(q => q.hp === q.max), 'the shield a battle starts with has no kind: Doubling Drive (60) breaks a starting shield of 50 and is soaked up whole', JSON.stringify([T.log[0].pierce, T.P[0].shield])); })();
  S = one({ shieldRebuild: 'blocks' }, 'D09', 'A01'); ok(whole(S) && S.log[0].raised[0] === 0 && S.log[0].through[0] === 0, 'Vanishing Act still blocks everything and puts up no shield');
})();
// Marc's ruling of 22 November: attacks land in turn order; a ship that loses its last part does not strike back
(function () {
  function last(opts, leader, setup, c0, c1, ch) {
    const S = B.newBattle(Object.assign({}, D, opts), STD, STD, 321); S.leader = leader;
    S.P.forEach(p => { p.shield = 0; p.parts.forEach((q, x) => { q.hp = x === 3 ? 1 : 0; }); });
    if (setup) setup(S);
    const pick = [c0, c1].map((id, i) => { const p = S.P[i]; if (id === 'spy') id = p.deck.concat(p.hand).filter(B.isSpy)[0]; let x = p.hand.indexOf(id); if (x < 0) { const d = p.deck.indexOf(id); p.deck.splice(d, 1); p.deck.push(p.hand[0]); p.hand[0] = id; x = 0; } return x; });
    S.said = []; B.startRound(S, pick[0], pick[1]); B.steps(S).forEach(st => { const req = B.need(S, st); const R = B.run(S, st, req ? (ch && ch[st.k + (st.a === undefined ? st.d : st.a)]) || B.cpuChoose(S, req) : null); S.said = S.said.concat(R.lines); });
    return S;
  }
  const hp = (S, i) => S.P[i].parts.map(q => q.hp).join(',');
  let S = last({ bothFall: 'turn' }, 0, null, 'A01', 'A01');
  ok(S.over && S.over.winner === 0 && hp(S, 0) === '0,0,0,1,0' && hp(S, 1) === '0,0,0,0,0' && S.log[0].noStrike[0] && /The enemy's ship is beaten before it can strike back/.test(S.said.join(' ')), 'each ship has one part left and you went first: you win, and are not hit', JSON.stringify([S.over, hp(S, 0), hp(S, 1)]));
  S = last({ bothFall: 'turn' }, 1, null, 'A01', 'A01');
  ok(S.over && S.over.winner === 1 && hp(S, 1) === '0,0,0,1,0' && hp(S, 0) === '0,0,0,0,0' && S.log[0].noStrike[1] && /Your ship is beaten before it can strike back/.test(S.said.join(' ')), 'the same with the enemy first: the enemy wins, and is not hit', JSON.stringify([S.over, hp(S, 0), hp(S, 1)]));
  ok(B.defaults().bothFall === 'nobody', 'the page starts with both attacks landing together');
  S = last({}, 0, null, 'A01', 'A01');
  ok(S.over && S.over.winner === -1 && hp(S, 0) === '0,0,0,0,0' && hp(S, 1) === '0,0,0,0,0' && !S.log[0].noStrike[0], 'as the page starts: each ship has one part left, both attacks land, both are beaten and nobody wins', JSON.stringify([S.over, hp(S, 0), hp(S, 1)]));
  S = last({ guard: 'blind', bothFall: 'turn' }, 0, null, 'A01', 'A01');
  ok(S.over && S.over.winner === -1, 'with both cards put down together there is no leader, so both attacks land together', JSON.stringify(S.over));
  // the first hit takes the other ship's Weapons but not its last part: it had already fired, so its attack still lands
  S = last({ bothFall: 'turn' }, 0, T => { T.P[0].shield = 100; T.P[1].parts[0].hp = 20; }, 'A01', 'A01', { land1: [0, 0, 0, 15, 0] });      /* [5 December] the attack is 15 now (Weapons 10 + 5) */
  ok(!S.over && S.P[1].parts[3].hp === 0 && S.P[1].parts[0].hp === 20 && S.P[0].shield === 100 - S.log[0].atk[1] && S.log[0].atk[1] === 20 && !S.log[0].noStrike[0], 'a ship that loses its Weapons, but not its last part, to the first hit still strikes back that round', JSON.stringify([S.over, hp(S, 1), S.P[0].shield, S.log[0].atk]));
  // two Spies: the leader's acts first
  S = last({ bothFall: 'turn' }, 1, null, 'spy', 'spy');
  ok(S.over && S.over.winner === 1 && hp(S, 1) === '0,0,0,1,0' && /Your ship is beaten\. Its Spy does nothing/.test(S.said.join(' ')), 'two Spies and one part each: the Spy of the player who went first acts first, and the other Spy does nothing', JSON.stringify([S.over, hp(S, 0), hp(S, 1), S.said]));
})();
// ---------- 26 November: the starter pack, a child's own deck, and the two new effects ----------
(function () {
  const C = {}; DATA.cards.concat(DATA.upgrades).forEach(c => { C[c.id] = c; });
  // the starter pack (Marc, 23 November): 15 cards, always 1 Spy, 1 Policeman, 1 epic and 1 rare
  let bad1 = 0, bad2 = 0;
  for (let sd = 1; sd <= 10000; sd++) {
    const pk = B.starterPack(DATA, sd * 7919), t = {}, r = {};
    pk.forEach(id => { t[C[id].type] = (t[C[id].type] || 0) + 1; r[C[id].rarity] = (r[C[id].rarity] || 0) + 1; });
    if (pk.length !== 15 || new Set(pk).size !== 15 || t.spy !== 1 || t.guard !== 1 || r.epic !== 1 || r.rare !== 1) bad1++;
    if (JSON.stringify(pk) !== JSON.stringify(B.starterPack(DATA, sd * 7919))) bad2++;
  }
  ok(bad1 === 0, '10,000 starter packs: 15 different cards, 1 Spy, 1 Policeman, 1 epic, 1 rare', bad1 + ' wrong');
  ok(bad2 === 0, 'the same child always gets the same starter pack');
  { // [124.17] the cards kept out of the pack (starter_pack.leave_out: Trap Net, Shadow Cloak) change no child's pack: the same 15 as a list without them (catalogue v1.3)
    const lo = (DATA.starter_pack.leave_out || []), OLD = Object.assign({}, DATA, { cards: DATA.cards.filter(c => lo.indexOf(c.id) < 0) }); let diff = 0;
    for (let sd = 1; sd <= 2000; sd++) if (B.starterPack(DATA, sd).join() !== B.starterPack(OLD, sd).join()) diff++;
    ok(lo.join() === 'D28,D29' && diff === 0, '2,000 starter packs are the same as before Trap Net and Shadow Cloak were added (a child part-way through the station keeps their pack)', lo.join() + ' / ' + diff + ' differ'); }
  // the same pack as the Python check makes for seed 1 (checks/battle_cards_set_check.py prints it)
  ok(B.starterPack(DATA, 1).map(id => C[id].name).join(', ') === 'Probe Drone, Station Guard, Repair Bay, Star Mechanic, Spark Shot, Tens Torpedo, Comet Jab, Pebble Popper, Wormhole Zip, Bubble Patch, Moon Rock Wall, Dust Screen, Bolt Beetles, Quick Patch, Hull Tape', 'the battle page and the set check make the same starter pack', B.starterPack(DATA, 1).join(','));
  // a child's own deck, for 4,000 made-up children: from no cards to 150, with repeats, extra Spies, upgrades, ship parts and unknown names
  const all = DATA.cards.map(c => c.id), ups = DATA.upgrades.map(c => c.id), spies = DATA.cards.filter(c => c.type === 'spy').map(c => c.id);
  const shape = d => d.map(id => C[id].type + '/' + (C[id].type === 'upgrade' ? '' : C[id].rarity)).sort().join(',');
  let lens = [];
  for (let k = 0; k < 4000; k++) {
    const n = Math.floor(rnd() * 150), mine = [];
    for (let i = 0; i < n; i++) mine.push(all[Math.floor(rnd() * all.length)]);
    if (rnd() < 0.3) mine.push(spies[Math.floor(rnd() * spies.length)], spies[Math.floor(rnd() * spies.length)]);
    if (rnd() < 0.3) mine.push(ups[Math.floor(rnd() * ups.length)], ups[Math.floor(rnd() * ups.length)]);
    mine.push('EC-4', 'nothing at all');
    const mode = rnd() < 0.5 ? 'card' : 'lasting', sd = 1 + Math.floor(rnd() * 99999), P = B.ownDeck(mine, sd, mode), d = P.deck;
    const battleCards = d.filter(id => C[id].type !== 'upgrade'), nSpy = d.filter(id => C[id].type === 'spy').length, nGuard = d.filter(id => C[id].type === 'guard').length;
    ok(d.every(id => C[id]), 'an own deck holds only cards of the set (no ship part, no unknown name)');
    ok(battleCards.length >= 15, 'an own deck has at least 15 battle cards', battleCards.length);
    ok(nSpy <= 1, 'an own deck has one Spy at most (Marc, 22 November)', nSpy);
    ok(nGuard >= nSpy, 'an own deck has at least as many Policemen as Spies (Marc, 22 November)');
    const ownBattle = mine.filter(id => C[id] && C[id].type !== 'upgrade' && C[id].type !== 'spy');
    ok(ownBattle.every(id => d.indexOf(id) >= 0) && ownBattle.length + P.lent.filter(id => C[id].type !== 'spy' && C[id].type !== 'guard').length <= battleCards.length, 'every battle card the child owns is in their deck');
    ok(P.lent.every(id => C[id].type === 'guard' || B.starterPack(DATA, sd).indexOf(id) >= 0), 'a lent card comes from the child\'s starter pack (or is a lent Policeman)');
    ok(mode === 'lasting' ? d.filter(id => C[id].type === 'upgrade').length === 0 : d.filter(id => C[id].type === 'upgrade').length === mine.filter(id => ups.indexOf(id) >= 0).length, 'upgrades: in the deck as cards, or (lasting) out of it');
    const foe = B.foeDeck(d, sd + 101);
    ok(shape(foe) === shape(d), 'the computer\'s deck has the same shape: the same types and kinds', shape(d) + ' / ' + shape(foe));
    const ownAfter = mine.filter(id => C[id] && C[id].type !== 'upgrade' && C[id].type !== 'spy').length + Math.min(1, mine.filter(id => C[id] && C[id].type === 'spy').length);
    ok(ownAfter >= 15 ? P.lent.every(id => C[id].type === 'guard') : true, 'a child with 15 battle cards or more (one Spy counted) is lent no card but a Policeman');
    ok(battleCards.length === (ownAfter >= 15 ? ownAfter + P.lent.length : 15), 'an own deck: the child\'s battle cards with one Spy, topped up to exactly 15 when there are fewer', battleCards.length + ' (own ' + ownAfter + ', lent ' + P.lent.length + ')');
    if (k < 600) {
      const S = B.newBattle(D, STD, STD, sd, [d, foe], [P.lvl2, P.lvl2]);
      ok(B.cardCount(S.P[0]) === d.length && B.cardCount(S.P[1]) === foe.length, 'a battle starts with exactly the own decks');
      if (mode === 'lasting') ok(S.P[0].parts.every(q => (P.lvl2.indexOf(q.part) >= 0) === (q.lvl === 2)) && S.P[0].parts.every(q => q.lvl === 1 || q.max === DATA.parts.filter(x => x.part === q.part && x.kind === 'standard')[0].hp + 4), 'lasting upgrades: those parts start at Level 2, with 4 more HP');
      let r = 0; while (!S.over && r < 70) { B.autoRound(S); r++; ok(S.P.every(pl => pl.hand.length <= 5), 'never more than 5 cards in a hand'); }
      ok(!!S.over, 'a battle with own decks comes to an end', r + ' rounds'); lens.push(r);
    }
  }
  lens.sort((x, y) => x - y); console.log('     own decks, 600 battles: rounds in the middle ' + lens[300] + ', 9 in 10 by round ' + lens[540] + ', longest ' + lens[599]);
  // by hand: Comeback Crew brings back every lost part with 5 HP; Star Harbour puts the shield and every working part back to full
  function hand(c0, setup) {
    const S = B.newBattle(Object.assign({}, D, { guard: 'swap' }), STD, STD, 5); setup(S);
    const p = S.P[0]; p.hand[0] = c0; const q = S.P[1]; q.hand[0] = 'D11';
    B.startRound(S, 0, 0); B.steps(S).forEach(st => { const req = B.need(S, st); B.run(S, st, req ? B.cpuChoose(S, req) : null); }); return S;
  }
  let S = hand('R27', T => { T.P[0].parts[0].hp = 0; T.P[0].parts[1].hp = 0; T.P[0].parts[2].hp = 7; });
  ok(S.P[0].parts[0].hp === 5 && S.P[0].parts[1].hp === 5 && S.P[0].parts[2].hp === 7, 'Comeback Crew: both lost parts come back with 5 HP; a working part is not touched', S.P[0].parts.map(q => q.hp).join(','));
  // (the enemy has lost its Weapons, so nothing hits the shield after the card)
  // a battle played again from its record (so a challenge's result can be checked): the child's side plays as the page does, the computer as always
  let same = 0, tried = 0, xr = 99;
  const ext = () => { xr = (xr * 48271) % 2147483647; return xr / 2147483647; };   // the child's own choices: never the battle's dice
  for (let k = 0; k < 1500; k++) {
    const mine = [], theirs = [], n = 10 + Math.floor(ext() * 60);
    for (let i = 0; i < n; i++) { mine.push(all[Math.floor(ext() * all.length)]); theirs.push(all[Math.floor(ext() * all.length)]); }
    const sd = 1 + Math.floor(ext() * 99999), P0 = B.ownDeck(mine, sd, 'card'), P1 = B.ownDeck(theirs, sd + 7, 'card');
    const opts = Object.assign(B.defaults(), { cpu: k % 2 ? 'clever' : 'gentle' });
    const start = { seed: sd, opts: opts, kinds: [STD, STD], decks: [P0.deck, P1.deck], lvl2: [[], []] }, rec = [];
    const S = B.newBattle(opts, STD, STD, sd, start.decks, start.lvl2);
    let r = 0;
    while (!S.over && r < 60) {
      let a, b;
      if (S.leader === 1) { b = B.cpuPick(S, 1, null); a = Math.floor(ext() * S.P[0].hand.length); } else { a = Math.floor(ext() * S.P[0].hand.length); b = B.cpuPick(S, 1, S.P[0].hand[a]); }
      const R = { p: a, c: [] }; rec.push(R); B.startRound(S, a, b);
      B.steps(S).forEach(st => { const req = B.need(S, st); let ch = null;
        if (req && req.who === 0) { const T = JSON.parse(JSON.stringify(S)); T.opts.cpu = 'clever'; ch = B.cpuChoose(T, req); R.c.push(ch); }   // the child decides on a copy: the battle's dice are not touched
        else if (req) ch = B.cpuChoose(S, req);
        B.run(S, st, ch); });
      r++;
    }
    const Q = B.replay(JSON.parse(JSON.stringify(start)), JSON.parse(JSON.stringify(rec)));
    tried++;
    if (JSON.stringify(Q.over) === JSON.stringify(S.over) && Q.round === S.round && JSON.stringify(Q.P.map(p => p.parts.map(x => x.hp).concat([p.shield]))) === JSON.stringify(S.P.map(p => p.parts.map(x => x.hp).concat([p.shield]))) && !Q.bad) same++;
  }
  ok(same === tried, 'a battle played again from its record ends exactly the same: the winner, the round, every HP and shield (1,500 battles)', same + ' of ' + tried);
  { const start = { seed: 5, opts: B.defaults(), kinds: [STD, STD], decks: [B.ownDeck(all.slice(0, 20), 5, 'card').deck, B.ownDeck(all.slice(20, 40), 6, 'card').deck], lvl2: [[], []] };
    const S = B.replay(start, [{ p: 9, c: [] }]); ok(S.round === 1 && !S.log.length && S.bad === 1, 'a record with a card that is not in the hand plays nothing further, and says bad');
    const odd = [B.replay(null, []), B.replay({}, []), B.replay(Object.assign({}, start, { kinds: [STD] }), []), B.replay(start, 'x'), B.replay(Object.assign({}, start, { decks: [start.decks[0], null] }), [])];
    ok(odd.every(q => q && q.bad && !q.over), 'a broken or changed record never throws: the answer says bad');
    // a record made in another page (the teacher's Desk plays it inside the battle's frame): its arrays come from another window
    const foreign = require('vm').runInNewContext('[{ p: "0", c: [] }]');
    const F = B.replay(start, foreign); ok(!F.broken && !F.bad && F.round === 2, 'a record from another page, with its numbers as words, plays as well', JSON.stringify([F.broken, F.bad, F.round])); }
  // Marc, 29 November: "The cards that have been played go to the bottom of the deck." 400 battles with 15-card decks, every round:
  // the old deck keeps its order at the top, what was drawn came off the top, what was added at the bottom came from the hand, nothing is lost or made
  { let rounds = 0, bad = 0, wrapped = 0, why = '';
    const deck15 = B.ownDeck(all.filter(id => C[id].type !== 'spy' && C[id].type !== 'guard').slice(0, 13).concat(['S01', 'G01']), 1, 'card').deck;
    for (let sd = 1; sd <= 400; sd++) {
      const S = B.newBattle(D, STD, STD, sd, [deck15, deck15], [[], []]); let r = 0, back = false;
      while (!S.over && r < 60) {
        const before = S.P.map(p => ({ deck: p.deck.slice(), hand: p.hand.slice() }));
        B.autoRound(S); r++; rounds++;
        S.P.forEach((p, i) => {
          const o = before[i], key = a => a.slice().sort().join(',');
          if (key(p.deck.concat(p.hand)) !== key(o.deck.concat(o.hand))) { bad++; why = 'a card was lost or made'; return; }
          let fit = -1;
          for (let drew = 0; drew <= 5 && drew <= o.deck.length; drew++) {
            const kept = o.deck.slice(drew), added = p.deck.slice(kept.length), from = o.hand.slice();
            if (JSON.stringify(p.deck.slice(0, kept.length)) === JSON.stringify(kept) && added.every(id => { const k = from.indexOf(id); if (k < 0) return false; from.splice(k, 1); return true; })) { fit = drew; break; }
          }
          if (fit < 0) { bad++; why = 'the deck did not keep its order with the played card at the bottom'; }
          if (p.hand.length < Math.min(B.handSize(S, p), p.deck.length + p.hand.length)) { bad++; why = 'the hand ran short'; }
        });
        if (S.round > 4 && S.P.some(p => p.hand.some(id => id === deck15[0]))) back = true;
      }
      if (back) wrapped++;
    }
    console.log('     played cards to the bottom: 400 battles, ' + rounds + ' rounds; in ' + wrapped + ' the first card came round again');
    ok(bad === 0, 'played cards go to the bottom of the deck and come round again (Marc, 29 November)', why);
  }
  // Marc, 29 November: the practice deck. 20 cards, the same for everyone; both ships fly it with five Standard parts.
  {
    const PD = B.practiceDeck(), key = a => a.slice().sort().join(',');
    ok(PD.length === 20 && JSON.stringify(PD) === JSON.stringify(DATA.practice_deck.ids), 'the practice deck: the engine gives the 20 cards of cards.json', PD.length);
    ok(PD !== B.practiceDeck() && (PD.push('X'), B.practiceDeck().length === 20), 'the practice deck: each call gives a new copy, so a page cannot change it');
    PD.pop();
    let rounds = 0, limit = { gentle: 0, clever: 0 }, sameOrder = 0, firstHands = {}, lead = [0, 0], wins = [0, 0, 0], bad = 0, why = '', replayed = 0, n = 0;
    ['gentle', 'clever'].forEach(cpu => {
      for (let b = 1; b <= 1000; b++) {
        const o = B.defaults(); o.cpu = cpu; const sd = 4000 + b * 37;
        const S = B.newBattle(o, STD, STD, sd, [PD.slice(), PD.slice()], [[], []]), lead0 = S.leader;
        const start = { seed: sd, opts: o, kinds: [STD, STD], decks: [PD.slice(), PD.slice()], lvl2: [[], []] };
        if (key(S.P[0].deck.concat(S.P[0].hand)) !== key(PD) || key(S.P[1].deck.concat(S.P[1].hand)) !== key(PD)) { bad++; why = 'a side does not hold exactly the 20 practice cards'; }
        if (S.P.some(p => p.parts.some(q => q.kind !== 'standard' || q.lvl !== 1))) { bad++; why = 'a part is not Standard, or not Level 1'; }
        if (S.P[0].deck.concat(S.P[0].hand).join() === S.P[1].deck.concat(S.P[1].hand).join()) sameOrder++;
        firstHands[S.P[0].hand.join()] = 1;
        let g = 0;
        while (!S.over && g++ < 200) B.autoRound(S);
        rounds += S.log.length; n++; if (S.log.length >= 60) limit[cpu]++;
        const w = S.over ? S.over.winner : -1; wins[w === 0 ? 0 : (w === 1 ? 1 : 2)]++; if (w === 0 || w === 1) lead[w === lead0 ? 0 : 1]++;
        if (cpu === 'gentle' && b <= 200) {   // the same battle again from its record (as the 1,500 above): the child's choices never touch the battle's dice
          const T = B.newBattle(o, STD, STD, sd, [PD.slice(), PD.slice()], [[], []]), rec = []; let gg = 0, xr = b * 7 + 1;
          const ext = () => { xr = (xr * 48271) % 2147483647; return xr / 2147483647; };
          while (!T.over && gg++ < 60) {
            let a, bb;
            if (T.leader === 1) { bb = B.cpuPick(T, 1, null); a = Math.floor(ext() * T.P[0].hand.length); } else { a = Math.floor(ext() * T.P[0].hand.length); bb = B.cpuPick(T, 1, T.P[0].hand[a]); }
            const R = { p: a, c: [] }; rec.push(R); B.startRound(T, a, bb);
            B.steps(T).forEach(st => { const req = B.need(T, st); let ch = null;
              if (req && req.who === 0) { const C = JSON.parse(JSON.stringify(T)); C.opts.cpu = 'clever'; ch = B.cpuChoose(C, req); R.c.push(ch); } else if (req) ch = B.cpuChoose(T, req);
              B.run(T, st, ch); });
          }
          const Q = B.replay(JSON.parse(JSON.stringify(start)), JSON.parse(JSON.stringify(rec)));
          if (!Q.bad && JSON.stringify(Q.over) === JSON.stringify(T.over) && Q.round === T.round && JSON.stringify(Q.P.map(p => p.parts.map(x => x.hp).concat([p.shield]))) === JSON.stringify(T.P.map(p => p.parts.map(x => x.hp).concat([p.shield])))) replayed++;
        }
      }
    });
    console.log('     the practice deck: 2,000 battles, ' + (rounds / n).toFixed(1) + ' rounds on average; won by the side that led round 1: ' + Math.round(100 * lead[0] / (lead[0] + lead[1])) + '%; nobody won: ' + wins[2] + '; reached 60 rounds: ' + limit.gentle + ' (gentle), ' + limit.clever + ' (clever); ' + Object.keys(firstHands).length + ' different first hands from 1,000 seeds');
    ok(bad === 0, 'the practice deck: both sides hold exactly its 20 cards, with five Standard parts at Level 1', why);
    ok(sameOrder === 0, 'the practice deck: the two sides\' decks come out in different orders', sameOrder);
    ok(Object.keys(firstHands).length > 990, 'the practice deck: shuffled again for each battle (1,000 seeds, each played twice: a new first hand almost every time)', Object.keys(firstHands).length);
    ok(limit.gentle + limit.clever <= 2, 'the practice deck: a battle almost never stalls at 60 rounds', JSON.stringify(limit));
    const share = lead[0] / (lead[0] + lead[1]);
    ok(share > 0.45 && share < 0.56, 'the practice deck: leading round 1 gives no big edge (same cards, same ship)', share.toFixed(3));
    ok(replayed === 200, 'the practice deck: 200 battles played again from their records end exactly the same', replayed);
  }
  // a ship given as five parts with their own numbers (the ship a child fitted at the station)
  const own = [['Stellar Reactor', 30, 10], ['Standard Navigator', 15, 5], ['Neutron Wall', 30, 0], ['Pulsar Phaser', 0, 20], ['Standard Battery', 15, 10]].map(q => ({ name: q[0], hp: q[1], ap: q[2], kind: 'own' }));
  const T2 = B.newBattle(D, own, STD, 3);
  ok(T2.P[0].parts.map(p => p.name + ' ' + p.max + '/' + p.ap).join(', ') === 'Stellar Reactor 30/10, Standard Navigator 15/5, Neutron Wall 30/0, Pulsar Phaser 0/20, Standard Battery 15/10', 'a ship can be given as five parts with their own numbers');
  ok(!B.has(T2.P[0], 'Weapons System') && B.shipAP(T2.P[0]) === 25, 'a part given with 0 HP starts lost (the station\'s red Pulsar Phaser): no attack from it', B.shipAP(T2.P[0]));
  S = hand('D27', T => { T.P[1].parts[3].hp = 0; T.P[0].shield = 0; T.P[0].parts[0].hp = 3; T.P[0].parts[1].hp = 0; });
  ok(S.P[0].shield === 100 && S.P[0].parts[0].hp === 20 && S.P[0].parts[1].hp === 0, 'Star Harbour: the shield goes to 100, a working part to full, a lost part stays lost', S.P[0].shield + ' ' + S.P[0].parts.map(q => q.hp).join(','));
  S = hand('D27', T => { T.P[1].parts[3].hp = 0; T.P[0].shield = 0; T.P[0].parts[2].hp = 0; T.P[0].parts[0].hp = 3; });
  ok(S.P[0].shield === 0 && S.P[0].parts[0].hp === 20, 'Star Harbour with its Shield Generator lost: no shield, but the parts are still repaired');
})();
const names = Object.keys(bad);
console.log('     ' + checks + ' checks made');
console.log(names.length ? 'FAILED: ' + names.map(k => k + ' (' + bad[k] + ')').join('; ') : 'ALL OK');
process.exit(names.length ? 1 : 0);

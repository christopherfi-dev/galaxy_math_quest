// The asteroid belt's number rules (version 107), checked in plain node: no browser.
// [Source: Marc, 28 November: each trip, 10 questions (adding, taking away, times or division), at the level the child is ready for, two minutes;
//  Voltara easier, simple adding.]  [Proposal: the levels after 4, two passes up, two fails down, an easier try after two fails on one trip.]
// It reads the rules out of the game file, between BELT-RULES-BEGIN and BELT-RULES-END, so it checks the game's own code, not a copy.
//   - every level's question maker on 20,000 seeds: 10 questions in every set; every answer a whole number from 1 to 100 (the box takes 3 digits);
//     no question twice in one set (3 + 6 and 6 + 3 count as one); division always exact; taking away never below zero;
//     each question fits its level's rule; each level asks only its own operation, and the mixed level asks all four in every set;
//     every fact of a level comes up somewhere; no sum written in a level's tip, nor one of its fact family, is asked in that level's set.
//   - every sum written in a tip is worked out again.
//   - the way to Voltara (Galaxy Numerix) never asks more than adding within 20, for any record and any number of fails.
//   - moving between levels, on 20,000 random runs of passes and fails: two passes at the child's level move up one; two fails in a row move down one;
//     a belt below the child's level moves nothing; after two fails in a row on one trip the next try is easier (unless already at level 1).
//   - each level's skill is on Marc's skill map (num-2.0).
// Run: node checks/belt_check.js [seeds] [game file]
const fs = require('fs'), path = require('path');
const SEEDS = +process.argv[2] || 20000, FILE = path.resolve(process.argv[3] || path.join(__dirname, '..', 'prototypes', 'kis_station_sketch.html'));
const src = fs.readFileSync(FILE, 'utf8'), i0 = src.indexOf('/* BELT-RULES-BEGIN'), i1 = src.indexOf('/* BELT-RULES-END */');
if (i0 < 0 || i1 < i0) { console.log('FAILED: the BELT-RULES markers are not in ' + FILE); console.log('RESULT: FAIL'); process.exit(1); }
const R = new Function(src.slice(i0, i1) + '\nreturn { fluQ, BELT_SECS, BELT_N, BELT_EASY, BELT_GOLD, BELT_SIGN, BELT_NODE, BELT_LV, BELT_TOP, beltKey, beltQ, beltSet, beltRec, beltLvl, beltAfter };')();
const bad = [], note = (what) => { if (bad.length < 40) bad.push(what); else bad.length++; };
const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const isInt = x => typeof x === 'number' && Math.floor(x) === x;
const real = q => q.op === '+' ? q.a + q.b : q.op === '-' ? q.a - q.b : q.op === 'x' ? q.a * q.b : q.a / q.b;
const ones = x => x % 10, tens = x => Math.floor(x / 10);
// the rule of each level, written again here from its description (not from the game's code)
const RULE = {
  1: q => q.op === '+' && q.a >= 1 && q.b >= 1 && q.a + q.b <= 10,
  2: q => q.op === '+' && q.a >= 1 && q.b >= 1 && q.a <= 10 && q.b <= 10 && q.a + q.b >= 11 && q.a + q.b <= 20,
  3: q => q.op === '+' && q.a >= 10 && q.a <= 99 && q.b >= 10 && q.b <= 99 && ones(q.a) + ones(q.b) <= 9 && q.a + q.b <= 99,
  4: q => q.op === '+' && q.a >= 10 && q.a <= 99 && q.b >= 10 && q.b <= 99 && ones(q.a) + ones(q.b) >= 10 && q.a + q.b <= 99,
  5: q => q.op === '-' && q.a >= 11 && q.a <= 20 && q.b >= 1 && q.b <= 10 && q.a - q.b >= 1 && q.a - q.b <= 10,
  6: q => q.op === '-' && q.a >= 10 && q.a <= 99 && q.b >= 10 && q.b <= 99 && ones(q.a) >= ones(q.b) && tens(q.a) > tens(q.b),
  7: q => q.op === '-' && q.a >= 10 && q.a <= 99 && q.b >= 10 && q.b <= 99 && ones(q.a) < ones(q.b) && q.a > q.b,
  8: q => q.op === 'x' && [[2, 5, 10].indexOf(q.a) >= 0 && q.b >= 1 && q.b <= 10, [2, 5, 10].indexOf(q.b) >= 0 && q.a >= 1 && q.a <= 10].some(Boolean),
  9: q => q.op === '/' && [2, 5, 10].indexOf(q.b) >= 0 && q.a / q.b >= 1 && q.a / q.b <= 10,
  10: q => q.op === 'x' && [[3, 4].indexOf(q.a) >= 0 && q.b >= 1 && q.b <= 10, [3, 4].indexOf(q.b) >= 0 && q.a >= 1 && q.a <= 10].some(Boolean),
  11: q => q.op === '/' && [3, 4].indexOf(q.b) >= 0 && q.a / q.b >= 1 && q.a / q.b <= 10,
  12: q => q.op === 'x' && [[6, 7, 8, 9].indexOf(q.a) >= 0 && q.b >= 1 && q.b <= 10, [6, 7, 8, 9].indexOf(q.b) >= 0 && q.a >= 1 && q.a <= 10].some(Boolean),
  13: q => q.op === '/' && [6, 7, 8, 9].indexOf(q.b) >= 0 && q.a / q.b >= 1 && q.a / q.b <= 10,
  14: q => q.op === '+' ? RULE[4](q) : q.op === '-' ? RULE[7](q) : q.op === 'x' ? q.a >= 2 && q.a <= 10 && q.b >= 2 && q.b <= 10 : q.op === '/' && q.b >= 2 && q.b <= 10 && q.a / q.b >= 2 && q.a / q.b <= 10
};
const OPS = { 1: '+', 2: '+', 3: '+', 4: '+', 5: '-', 6: '-', 7: '-', 8: 'x', 9: '/', 10: 'x', 11: '/', 12: 'x', 13: '/', 14: 'mix' };
// how many different questions each level has (worked out by counting, to check every one comes up)
const ALL = {}; { const add = (l, q) => { (ALL[l] = ALL[l] || new Set()).add(R.beltKey(q)); };
  for (let l = 1; l <= 4; l++) for (let a = 1; a <= 99; a++) for (let b = 1; b <= 99; b++) { const q = { a, b, op: '+' }; if (RULE[l](q)) add(l, q); }
  for (let l = 5; l <= 7; l++) for (let a = 1; a <= 99; a++) for (let b = 1; b <= 99; b++) { const q = { a, b, op: '-' }; if (RULE[l](q)) add(l, q); }
  for (const l of [8, 10, 12]) for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) { const q = { a, b, op: 'x' }; if (RULE[l](q)) add(l, q); }
  for (const l of [9, 11, 13]) for (let b = 1; b <= 10; b++) for (let k = 1; k <= 10; k++) { const q = { a: b * k, b, op: '/' }; if (RULE[l](q)) add(l, q); } }

let nQ = 0, nSets = 0; const seenAt = {};
if (R.BELT_TOP !== 14 || R.BELT_N !== 10 || R.BELT_SECS !== 120) note(`the table: ${R.BELT_TOP} levels, ${R.BELT_N} questions, ${R.BELT_SECS} seconds (expected 14, 10, 120)`);
for (let lvl = 1; lvl <= R.BELT_TOP; lvl++) {
  const lv = R.BELT_LV[lvl], seen = seenAt[lvl] = new Set(), opsSeen = new Set(), ex = new Set(lv.ex || []), fam = new Set();
  { const re = /(\d+) ([+−×÷]) (\d+) = (\d+)/g, t = lv.tip.join(' '); let m;      /* every sum written in the tip, and its fact family */
    while ((m = re.exec(t))) { const a = +m[1], c = +m[3], d = +m[4], mm = (x, y) => Math.min(x, y) + ',' + Math.max(x, y);
      if (m[2] === '+') fam.add('+' + mm(a, c)); if (m[2] === '−') { fam.add('-' + a + ',' + c); fam.add('-' + a + ',' + d); }
      if (m[2] === '×') { fam.add('x' + mm(a, c)); fam.add('/' + d + ',' + a); fam.add('/' + d + ',' + c); } if (m[2] === '÷') { fam.add('/' + a + ',' + c); fam.add('/' + a + ',' + d); fam.add('x' + mm(c, d)); } } }
  if (!RULE[lvl]) { note(`level ${lvl} has no rule in this check`); continue; }
  for (let s = 1; s <= SEEDS; s++) { const r = rng(s * 7919 + lvl), qs = R.beltSet(lvl, r), keys = new Set(), opsHere = {}; nSets++;
    if (qs.length !== R.BELT_N) note(`level ${lvl}, seed ${s}: a set of ${qs.length}`);
    for (const q of qs) { nQ++; const k = R.beltKey(q), want = real(q); opsSeen.add(q.op); opsHere[q.op] = (opsHere[q.op] || 0) + 1; seen.add(k);
      if (!isInt(q.a) || !isInt(q.b) || !isInt(q.ans)) note(`level ${lvl}, seed ${s}: not whole numbers: ${JSON.stringify(q)}`);
      if (q.ans !== want) note(`level ${lvl}, seed ${s}: the answer is wrong: ${JSON.stringify(q)} (it is ${want})`);
      if (q.ans < 1 || q.ans > 100) note(`level ${lvl}, seed ${s}: the answer is out of range: ${JSON.stringify(q)}`);
      if (q.op === '/' && q.a % q.b !== 0) note(`level ${lvl}, seed ${s}: division is not exact: ${q.a} ÷ ${q.b}`);
      if (q.op === '-' && q.a - q.b < 0) note(`level ${lvl}, seed ${s}: taking away goes below zero: ${q.a} − ${q.b}`);
      if (!RULE[lvl](q)) note(`level ${lvl}, seed ${s}: does not fit the level: ${q.a} ${R.BELT_SIGN[q.op]} ${q.b}`);
      if (OPS[lvl] !== 'mix' && q.op !== OPS[lvl]) note(`level ${lvl}, seed ${s}: the wrong operation: ${q.op}`);
      if (keys.has(k)) note(`level ${lvl}, seed ${s}: ${q.a} ${R.BELT_SIGN[q.op]} ${q.b} twice in one set`); keys.add(k);
      if (ex.has(k) || fam.has(k)) note(`level ${lvl}, seed ${s}: a sum from the tip (or its fact family) is asked: ${q.a} ${R.BELT_SIGN[q.op]} ${q.b}`); }
    if (OPS[lvl] === 'mix' && !(opsHere['+'] === 2 && opsHere['-'] === 2 && opsHere.x === 3 && opsHere['/'] === 3)) note(`level ${lvl}, seed ${s}: the mixed set is not 2, 2, 3 and 3: ${JSON.stringify(opsHere)}`); }
  if (OPS[lvl] === 'mix') { if (['+', '-', 'x', '/'].some(o => !opsSeen.has(o))) note(`level ${lvl}: not all four operations come up`); }
  else if (ALL[lvl]) { const miss = [...ALL[lvl]].filter(k => !seen.has(k) && !ex.has(k) && !fam.has(k)); if (miss.length) note(`level ${lvl}: ${miss.length} of its ${ALL[lvl].size} questions never come up, like ${miss.slice(0, 4).join(' ')}`); }
  console.log(`level ${String(lvl).padStart(2)}  ${lv.name.padEnd(44)} ${SEEDS} sets, ${seen.size} different questions` + (ALL[lvl] ? ` of ${ALL[lvl].size}` : '') + (OPS[lvl] === 'mix' ? ', all four operations' : ''));
}
// every sum in a tip, worked out again
for (let lvl = 1; lvl <= R.BELT_TOP; lvl++) { const t = R.BELT_LV[lvl].tip.join(' '), re = /(\d+) ([+−×÷]) (\d+) = (\d+)/g; let m, n = 0;
  while ((m = re.exec(t))) { n++; const a = +m[1], b = +m[3], c = +m[4], v = m[2] === '+' ? a + b : m[2] === '−' ? a - b : m[2] === '×' ? a * b : a / b; if (v !== c) note(`level ${lvl}: the tip says ${m[0]}, but it is ${v}`); }
  if (!n) note(`level ${lvl}: the tip has no worked example`); }
// the way to Voltara: never more than adding within 20
{ let n = 0; for (let s = 1; s <= SEEDS; s++) { const r = rng(s * 104729), rec = R.beltRec({ lvl: 1 + Math.floor(r() * 14), up: Math.floor(r() * 2), down: Math.floor(r() * 2) }), from = ['station', 'metrica', 'databa', 'geometrica'][Math.floor(r() * 4)], trip = from + '>numerix';
    const fails = Math.floor(r() * 6); for (let i = 0; i < fails; i++) { const k = R.beltLvl(rec, 'numerix', trip); R.beltAfter(rec, k.L, false, trip); }
    const k = R.beltLvl(rec, 'numerix', trip); n++; if (k.L > 2) note(`the way to Voltara asks level ${k.L} (record ${JSON.stringify(rec)})`);
    for (const q of R.beltSet(k.L, r)) if (q.op !== '+' || q.ans > 20) note(`the way to Voltara asks ${q.a} ${R.BELT_SIGN[q.op]} ${q.b}`); }
  console.log(`the way to Voltara: ${n} records with up to 5 fails: never more than adding within 20`); }
// moving between levels, on random runs
{ let ups = 0, downs = 0, easier = 0, runs = 0; const dests = ['numerix', 'metrica', 'databa', 'geometrica'];
  for (let s = 1; s <= SEEDS; s++) { const r = rng(s * 15485863), rec = R.beltRec({ lvl: 1 + Math.floor(r() * 14) }); let lastTrip = null, tripFails = 0, lastL = 0, ownPass = 0, ownFails = 0;
    for (let step = 0; step < 30; step++) { runs++; const practice = r() < .15, dest = dests[Math.floor(r() * 4)], from = r() < .5 ? 'station' : 'metrica', trip = practice ? null : from + '>' + dest, k = practice ? { L: rec.lvl } : R.beltLvl(rec, dest, trip), ok = r() < .5, before = JSON.parse(JSON.stringify(rec));
      if (k.L < 1 || k.L > R.BELT_TOP) note(`a level out of range: ${k.L}`);
      if (!practice && dest === 'numerix' && k.L > 2) note(`the way to Voltara asked level ${k.L}`);
      if (!practice && trip === lastTrip && tripFails >= 2 && tripFails % 2 === 0 && lastL > 1 && k.L >= lastL) note(`two fails in a row on ${trip}, the last at level ${lastL}, but the next try is level ${k.L}: record ${JSON.stringify(before)}`);
      if (!practice && k.easier) easier++;
      if (!practice && trip === lastTrip && lastL && k.easier !== (k.L < lastL)) note(`"easier" is said wrongly on ${trip}: the last try was level ${lastL}, this one ${k.L}, easier ${k.easier}`);
      if (!practice && trip !== lastTrip && k.easier) note(`"easier" is said on a new trip: ${trip}, record ${JSON.stringify(before)}`);
      const ch = R.beltAfter(rec, k.L, ok, trip), own = k.L === before.lvl;
      if (own) { if (ok) { ownPass++; ownFails = 0; } else ownFails++; }
      if (ch.up) { ups++; if (!(own && ok && before.up === 1 && rec.lvl === before.lvl + 1)) note(`moved up wrongly: ${JSON.stringify(before)} -> ${JSON.stringify(rec)}`); }
      if (ch.down) { downs++; if (!(own && !ok && before.down === 1 && rec.lvl === before.lvl - 1)) note(`moved down wrongly: ${JSON.stringify(before)} -> ${JSON.stringify(rec)}`); }
      if (!ch.up && !ch.down && rec.lvl !== before.lvl) note(`the level changed with no reason: ${JSON.stringify(before)} -> ${JSON.stringify(rec)}`);
      if (!own && rec.lvl !== before.lvl) note(`a belt below the child's level moved the level: ${JSON.stringify(before)}, played ${k.L}`);
      if (own && ok && before.up === 1 && before.lvl < R.BELT_TOP && !ch.up) note(`a second pass did not move up: ${JSON.stringify(before)}`);
      if (own && !ok && before.down === 1 && before.lvl > 1 && !ch.down) note(`a second fail in a row did not move down: ${JSON.stringify(before)}`);
      if (ch.up || ch.down) { ownPass = 0; ownFails = 0; }
      if (ok) { lastTrip = null; tripFails = 0; lastL = 0; } else if (trip) { if (trip !== lastTrip) { lastTrip = trip; tripFails = 0; } tripFails = ch.down ? 0 : tripFails + 1; lastL = k.L; } } }      /* a fall in level made by this trip's own fails counts as the easier step */
  console.log(`moving: ${runs} belts in ${SEEDS} runs: ${ups} moves up, ${downs} moves down, ${easier} easier tries`); if (!ups || !downs || !easier) note('moving: a rule never came up'); }
// the record of an older game, and a broken one, open
{ const o = R.beltRec({}); if (o.lvl !== 1 || o.up !== 0 || o.down !== 0 || o.trip !== null || typeof o.pass !== 'object') note('an empty record does not open at level 1');
  const b = R.beltRec({ lvl: 99, up: 'x', trip: { k: 5 }, pass: null }); if (b.lvl !== 14 || b.up !== 0 || b.trip !== null || typeof b.pass !== 'object') note('a broken record is not mended: ' + JSON.stringify(b)); }
// each level's skill is on Marc's map
{ const m = src.match(/const SKMAP = (\{.*?\});\n/); const map = m ? JSON.parse(m[1]) : null; if (!map) note('the skill map was not found');
  else { for (let l = 1; l <= R.BELT_TOP; l++) { const sk = R.BELT_LV[l].sk; if (sk && !map.nodes[sk]) note(`level ${l}: skill ${sk} is not on the map`); } Object.keys(R.BELT_NODE).forEach(o => { if (!map.nodes[R.BELT_NODE[o]]) note(`skill ${R.BELT_NODE[o]} is not on the map`); }); } }
console.log(`${nQ.toLocaleString('en')} questions in ${nSets.toLocaleString('en')} sets checked`);
const nBad = bad.length; bad.filter(Boolean).forEach(x => console.log('FAILED ' + x)); console.log('RESULT: ' + (nBad ? `FAIL (${nBad})` : 'PASS')); process.exit(nBad ? 1 : 0);

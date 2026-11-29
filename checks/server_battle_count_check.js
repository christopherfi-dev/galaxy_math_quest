// [server 0.4] The battle count: the server's rule (engines/gmq-world/server/api/gmq-world-count.php) and the game's copy
// (engines/gmq-world/server/battle-count.js) give the same answer. [Source: Marc, 29 November 2026, decision 5.]
//   1. one game counted by hand
//   2. 5,000 made-up games, many of them odd on purpose (repeated jobs, quests, practice entries, lists where objects belong, numbers as text)
// Run: node checks/server_battle_count_check.js      (PHP must be on this machine)
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..'), { gmqBattleCount } = require(path.join(ROOT, 'engines', 'gmq-world', 'server', 'battle-count.js'));
const bad = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
let seed = 20261129; const rnd = n => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return (((t ^ (t >>> 14)) >>> 0) / 4294967296 * n) | 0; }, pick = a => a[rnd(a.length)];      /* mulberry32: the low bits do not repeat */

// 1. by hand: 5 different jobs (one done twice), a practice battle, a ship part choice, credits turned in, 2 secrets, 1 Chronosia find,
//    1 quest, belts 2 + 1 = 3, 2 battles used in the game and 1 live: jf = 5 + 3 = 8 -> 2; quests 1; belts 3 -> 1; earned 4; left 3 + 4 - 3 = 4
const hand = { log: [{ what: 'Fuel Calculation' }, { what: 'Energy Grid' }, { what: 'Fuel Calculation' }, { what: 'Voltara: mud rats on Copper Lane' }, { what: 'Place value' },
  { what: 'Chronosia: the time portal case' }, { what: 'Practice battle' }, { what: 'Ship part: Engine' }, { what: 'Practice credits turned in' }, { what: 'Voltara shines', quest: true }],
  secrets: ['wrench', 'gem'], c: { finds: ['old clock'] }, belt: { lvl: 3, pass: { 1: 2, 2: 1 } }, bat: { used: 2, bought: 9 } };
const h = gmqBattleCount(hand, 1);
ok(h.jobs === 5 && h.finds === 3 && h.quests === 1 && h.belts === 3 && h.earned === 4 && h.used === 3 && h.left === 4, 'a game counted by hand', h);
ok(h.next === 'Another battle comes with 1 more job or find, 1 more asteroid belt, or a finished quest.', 'what earns the next battle', h.next);
ok(gmqBattleCount({ bat: { bought: 5 } }, 0).left === 3, 'practice credits no longer buy battles: "bought" is not read');
ok(gmqBattleCount(null, 0).left === 3 && gmqBattleCount({ bat: { used: 7 } }, 0).left === 0, 'every cadet starts with 3; never fewer than 0');

// 2. many made-up games
const WHAT = ['Fuel Calculation', 'Energy Grid', 'Asteroid Field', 'Place value', 'Galactic Trade: scanned Planet 3', 'Galactic Trade: scanned Planet 4', 'Stardust: the signal',
  'Xylophora: the leaf print', 'Practice battle', 'Practice credits turned in', 'Ship part: Weapons', 'Ship part: Engine', '', '  Energy Grid  ', 'Skill: tens', 7, true, null];
const weird = () => pick([null, 3, 'x', true, [], {}, [1, 2], { a: 1 }]);
const list = () => { const n = rnd(6), l = []; for (let i = 0; i < n; i++) l.push(pick(['wrench', 'gem', 'key', 'clock', 'leaf', 3, 4, '', true, false, null, { x: 1 }])); return l; };
const states = [];
for (let i = 0; i < 5000; i++) {
  const s = {}, r = rnd(10);
  if (r) { s.log = []; const n = rnd(25); for (let j = 0; j < n; j++) { const e = rnd(12) ? { what: pick(WHAT) } : pick([null, 'text', [1], { quest: true }]); if (e && typeof e === 'object' && !Array.isArray(e) && !rnd(5)) e.quest = pick([true, true, 'yes', 1, false]); s.log.push(e); } } else s.log = weird();
  s.secrets = rnd(8) ? list() : weird();
  for (const k of ['c', 'xy', 'sd', 'w']) if (rnd(3)) s[k] = rnd(8) ? { finds: rnd(8) ? list() : weird(), other: 1 } : weird();
  if (rnd(3)) s.belt = rnd(8) ? { lvl: rnd(14) + 1, pass: rnd(2) ? { 1: rnd(5), 2: pick([rnd(5), String(rnd(5)), -2, 2.7, true, 'two']), 5: rnd(3) } : [rnd(4), rnd(4), String(rnd(3))] } : weird();
  if (rnd(3)) s.bat = rnd(8) ? { used: pick([rnd(30), String(rnd(30)), -1, 1.5, true, null]), bought: rnd(5) } : weird();
  states.push({ s: rnd(20) ? s : weird(), live: rnd(4) });
}
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqcount-')), inF = path.join(tmp, 'states.json'), php = path.join(tmp, 'count.php');
fs.writeFileSync(inF, JSON.stringify(states.concat([{ s: hand, live: 1 }])));
fs.writeFileSync(php, `<?php require ${JSON.stringify(path.join(ROOT, 'engines', 'gmq-world', 'server', 'api', 'gmq-world-count.php'))};
$all = json_decode(file_get_contents($argv[1]), true); $out = [];
foreach ($all as $x) $out[] = battleCount(is_array($x['s']) ? $x['s'] : null, (int)$x['live']);
echo json_encode($out);`);
const fromPhp = JSON.parse(execFileSync('php', [php, inF], { maxBuffer: 64 * 1024 * 1024 }).toString());
let differ = 0, first = null;
states.concat([{ s: hand, live: 1 }]).forEach((x, i) => { const js = gmqBattleCount(x.s, x.live); if (JSON.stringify(js) !== JSON.stringify(fromPhp[i])) { differ++; if (!first) first = { state: x, js, php: fromPhp[i] }; } });
ok(differ === 0, 'the server and the game give the same count on 5,000 made-up games', first);
const lefts = states.map(x => gmqBattleCount(x.s, x.live).left); ok(Math.max(...lefts) > 3 && lefts.some(n => n === 0), 'the made-up games cover counts from 0 to more than 3', [Math.min(...lefts), Math.max(...lefts)]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`  5,001 games compared; ${differ} differ`);
for (const t of bad) console.log('  PROBLEM', t);
console.log('RESULT:', bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0);

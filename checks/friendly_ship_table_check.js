// Friendly battles builder, 30 November. The server's copy of the station's Lucky Draw table (STATION_PVER, STATION_PTIER in api/gmq-world-live.php)
// must equal the game's (PVER, PTIER in prototypes/kis_station_sketch.html): name, HP and AP of every part version, and each tier's name and colour.
// The server sends the ship a child fitted at the station into a friendly battle (when its friendly_ship flag is on), so a page cannot claim a better one.
// Run: node checks/friendly_ship_table_check.js       The last line is "RESULT: PASS" or "RESULT: FAIL".
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..'), game = fs.readFileSync(path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), 'utf8');
const PVER = new Function('return ' + game.match(/const PVER = (\{[\s\S]*?\] \});/)[1])(), PTIER = new Function('return ' + game.match(/const PTIER = (\[[\s\S]*?\]\]);/)[1])();
const php = JSON.parse(execFileSync('php', ['-r', 'include $argv[1]; echo json_encode([STATION_PVER, STATION_PTIER]);', path.join(ROOT, 'engines', 'gmq-world', 'server', 'api', 'gmq-world-live.php')]).toString());
let bad = 0; const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (ok ? '' : ': ' + x)); if (!ok) bad++; };
const g = JSON.stringify(Object.keys(PVER).map(p => [p, PVER[p].map(v => [v[0], v[1], v[2]])])), s = JSON.stringify(Object.keys(php[0]).map(p => [p, php[0][p]]));
want('the five parts and their four versions (name, HP, AP) are the same in the game and on the server', g === s, g + '\n' + s);
want('the four tiers (name, colour) are the same', JSON.stringify(PTIER.map(t => [t[0], t[1]])) === JSON.stringify(php[1]), JSON.stringify(php[1]));
/* [6 December, job 5; Source: Marc, "I agree with your suggested proposals"] one set of numbers everywhere: the station's table (the game's PVER, the server's copy)
   holds the battle's numbers, and the battle flies them as they are. Checked for all 20 parts: the table follows the scale of 5 December from the old station numbers;
   the battle (stationNums, and liveShipOf for a ship the server sends) gives exactly the station's numbers; green is the Standard part card; AP in fives. */
const bh = fs.readFileSync(path.join(ROOT, 'prototypes', 'card_battle.html'), 'utf8'), BD = JSON.parse(bh.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const BB = new Function(bh.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0] + '\nreturn GMQBattle;')(); BB.load(BD);
const LONG = { 'Engine Core': 'Engine Core', Navigation: 'Navigation', Shield: 'Shield Generator', Weapons: 'Weapons System', Power: 'Power Module' }, KEYS = Object.keys(PVER);
const OLD = { 'Engine Core': [[15, 0], [10, 10], [5, 20], [30, 10]], Navigation: [[5, 10], [15, 5], [25, 0], [20, 15]], Shield: [[15, 0], [20, 0], [30, 0], [40, 10]], Weapons: [[0, 20], [10, 15], [15, 15], [15, 30]], Power: [[20, 0], [15, 10], [20, 15], [30, 15]] };   // the station's numbers before 6 December
const STAP = [[0, 5, 5, 15, 0], [5, 5, 5, 10, 5], [10, 0, 5, 10, 10], [5, 10, 10, 20, 10]];   // Marc, 5 December: AP in fives by colour (red, green, light blue, gold), parts in battle order
const std = {}; BD.parts.filter(p => p.kind === 'standard').forEach(p => { std[p.part] = [p.hp, p.ap]; });
const D124_15 = { 'Engine Core': { 0: 23, 2: 18 }, Weapons: { 0: 9 }, Power: { 0: 28 } };   // [124.15; Source: Marc, 6 December, option (d)] four HP numbers; [124.16] the Pulsar Phaser 9 HP (and 10 AP, below) moved so the four levels rise
const scale = (p, i) => { const j = KEYS.indexOf(p), d = D124_15[p] && D124_15[p][i]; return [d !== undefined ? d : Math.max(5, std[LONG[p]][0] + OLD[p][i][0] - OLD[p][1][0]), p === 'Weapons' && i === 0 ? 10 : STAP[i][j]]; };   // [124.16] the red Weapons has 10 AP (Marc)
want('the station table is the scale of 5 December, worked out from the old station numbers, with the four HP numbers of 124.15 (all 20 parts)', KEYS.every(p => [0, 1, 2, 3].every(i => JSON.stringify(scale(p, i)) === JSON.stringify(PVER[p][i].slice(1, 3)))), KEYS.map(p => p + ' ' + [0, 1, 2, 3].map(i => scale(p, i).join('/') + ' v ' + PVER[p][i].slice(1, 3).join('/')).join(', ')).join('; '));
want('the battle flies exactly the station\'s numbers (stationNums, all 20 parts)', KEYS.every(p => [0, 1, 2, 3].every(i => JSON.stringify(BB.stationNums(LONG[p], PVER[p][i][1], PVER[p][i][2], PTIER[i][0])) === JSON.stringify(PVER[p][i].slice(1, 3)))));
let sent = true; for (let i = 0; i < 4; i++) { const k = BB.liveShipOf(KEYS.map(p => ({ part: p, name: PVER[p][i][0], hp: PVER[p][i][1], ap: PVER[p][i][2], tier: PTIER[i][0], colour: PTIER[i][1] })));
  if (!k || !k.every((x, j) => x.name === PVER[KEYS[j]][i][0] && x.hp === PVER[KEYS[j]][i][1] && x.ap === PVER[KEYS[j]][i][2])) sent = false; }
want('a ship the server sends (liveShipOf) flies the station\'s numbers too (each colour, all five parts)', sent);
want('every green station part is exactly the battle\'s Standard part card', KEYS.every(p => JSON.stringify(PVER[p][1].slice(1, 3)) === JSON.stringify(std[LONG[p]])));
want('every AP is a multiple of 5, and every HP at least the battle\'s floor (' + BB.SHIP_FLOOR + ')', KEYS.every(p => PVER[p].every(v => v[2] % 5 === 0 && v[1] >= BB.SHIP_FLOOR)));
want('the battle\'s floor is 1 HP (124.15); no station part or part card has less than 5 HP today (124.16), so it changes nothing', BB.SHIP_FLOOR === 1 && KEYS.every(p => PVER[p].every(v => v[1] >= 5)) && BD.parts.every(c => c.hp >= 5));
want('the four levels rise for every part: red < green < light blue < gold in HP + AP (Marc, 21 November)', KEYS.every(p => { const t = PVER[p].map(v => v[1] + v[2]); return t[0] < t[1] && t[1] < t[2] && t[2] < t[3]; }), KEYS.map(p => p + ' ' + PVER[p].map(v => v[1] + v[2])).join('; '));
for (let i = 0; i < 4; i++) { let H = 0, A = 0; const row = KEYS.map(p => { H += PVER[p][i][1]; A += PVER[p][i][2]; return p + ' ' + PVER[p][i][1] + '/' + PVER[p][i][2]; }); console.log('     ' + PTIER[i][0] + ': ' + row.join(', ') + '; ship ' + H + ' HP / ' + A + ' AP'); }
console.log('     the practice ship: ' + BB.practiceShip().map(k => k.name + ' ' + k.hp + '/' + k.ap).join(', '));
console.log('RESULT: ' + (bad ? 'FAIL' : 'PASS')); process.exit(bad ? 1 : 0);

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
/* [5 December, job 5] the battle page's copy of the station's green parts (STATION_GREEN, for the HP scale) equals the game's PVER [1]; AP in fives by colour (STATION_AP) */
const bh = fs.readFileSync(path.join(ROOT, 'prototypes', 'card_battle.html'), 'utf8'), BD = JSON.parse(bh.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const BB = new Function(bh.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0] + '\nreturn GMQBattle;')(); BB.load(BD);
const LONG = { 'Engine Core': 'Engine Core', Navigation: 'Navigation', Shield: 'Shield Generator', Weapons: 'Weapons System', Power: 'Power Module' };
want('the battle page\'s STATION_GREEN equals the game\'s PVER green parts', JSON.stringify(Object.keys(PVER).map(p => PVER[p][1].slice(0, 3))) === JSON.stringify(Object.keys(PVER).map(p => BB.STATION_GREEN[LONG[p]])), JSON.stringify(BB.STATION_GREEN));
const std = {}; BD.parts.filter(p => p.kind === 'standard').forEach(p => { std[p.part] = [p.hp, p.ap]; });
want('on the battle\'s scale, every green station part is exactly the battle\'s Standard part', JSON.stringify(Object.keys(PVER).map(p => BB.stationNums(LONG[p], PVER[p][1][1], PVER[p][1][2], 'green'))) === JSON.stringify(Object.keys(PVER).map(p => std[LONG[p]])));
want('every AP on the scale is a multiple of 5 (Marc, 5 December)', Object.keys(PVER).every(p => [0, 1, 2, 3].every(i => BB.stationNums(LONG[p], PVER[p][i][1], PVER[p][i][2], PTIER[i][0])[1] % 5 === 0)));
for (let i = 0; i < 4; i++) { let H = 0, A = 0; const row = Object.keys(PVER).map(p => { const n = BB.stationNums(LONG[p], PVER[p][i][1], PVER[p][i][2], PTIER[i][0]); H += n[0]; A += n[1]; return p + ' ' + n[0] + '/' + n[1]; }); console.log('     ' + PTIER[i][0] + ' on the battle\'s scale: ' + row.join(', ') + '; ship ' + H + ' HP / ' + A + ' AP'); }
console.log('     the practice ship: ' + BB.practiceShip().map(k => k.name + ' ' + k.hp + '/' + k.ap).join(', '));
const zero = Object.keys(PVER).flatMap(p => PVER[p].filter(v => v[1] === 0).map(v => p + ': ' + v[0]));
console.log('     parts with 0 HP at the station (lifted to the battle\'s floor): ' + (zero.join(', ') || 'none'));
console.log('RESULT: ' + (bad ? 'FAIL' : 'PASS')); process.exit(bad ? 1 : 0);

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
const zero = Object.keys(PVER).flatMap(p => PVER[p].filter(v => v[1] === 0).map(v => p + ': ' + v[0]));
console.log('     parts with 0 HP at the station (lifted to the battle\'s floor): ' + (zero.join(', ') || 'none'));
console.log('RESULT: ' + (bad ? 'FAIL' : 'PASS')); process.exit(bad ? 1 : 0);

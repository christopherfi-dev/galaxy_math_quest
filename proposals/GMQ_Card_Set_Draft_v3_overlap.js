// Card set draft v3 (11 December, the battles-end builder): friends' overlap, on the real card list plus the draft. [Proposal; measure only]
// The game's own card code (the GMQ CARDS piece, from docs/cards/index.html, as checks/cards_pick_check.js loads it): its starter pack
// (starterNext, one card for each of the 15 station tasks) and its reward draw (pick, with the game's odds: 70 common, 25 rare, 5 epic).
// Each made-up child: the starter pack, then 70 rewards (about one play-through of today's game, as in the plan of 29 November).
// Usage: node proposals/GMQ_Card_Set_Draft_v3_overlap.js <pairs> [extra.json ...]   (extra cards are added to docs/battle/cards.json)
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.resolve(__dirname, '..');
const page = fs.readFileSync(path.join(ROOT, 'docs', 'cards', 'index.html'), 'utf8');
const block = page.match(/\/\* ===== GMQ CARDS: start =====[\s\S]*?\/\* ===== GMQ CARDS: end ===== \*\//)[0];
const ctx = { window: {}, Math, JSON, String, Number, Array, Object, console }; vm.createContext(ctx); vm.runInContext(block + '\nthis.G = GMQCards;', ctx); const G = ctx.G;
const N = +process.argv[2] || 2000, LIST = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), 'utf8'));
process.argv.slice(3).forEach(f => JSON.parse(fs.readFileSync(f, 'utf8')).forEach(c => LIST.cards.push(c)));
G.use(LIST);
let s = 12345; const rnd = n => { s = (s * 1664525 + 1013904223) % 4294967296; return Math.floor(s / 4294967296 * n); };
const ODDS = [['common', 70], ['rare', 25], ['gold', 5]];
function child() { const cards = [], packSeed = rnd(2147483646) + 1;
  for (let left = 15; left >= 1; left--) cards.push(G.record(G.starterNext(rnd(2147483647), cards, left, packSeed), 'task', { st: 1 }));
  const starter = cards.map(c => c.id);
  for (let k = 0; k < 70; k++) { let x = rnd(100), r = 'common'; for (const [kk, w] of ODDS) { if (x < w) { r = kk; break; } x -= w; } cards.push(G.record(G.pick(rnd(2147483647), r, cards), 'reward')); }
  return { starter, all: cards.map(c => c.id) }; }
let shared = 0, five = 0, over = 0, doubles = 0, distinct = 0; const nBattle = LIST.cards.length;
for (let k = 0; k < N; k++) { const a = child(), b = child(), sa = new Set(a.starter), sh = b.starter.filter(id => sa.has(id)).length; shared += sh; if (sh >= 5) five++;
  const A = new Set(a.all), B = new Set(b.all); const inter = [...B].filter(id => A.has(id)).length; over += (inter / B.size + inter / A.size) / 2;
  doubles += (a.all.length - A.size + b.all.length - B.size) / 2; distinct += (A.size + B.size) / 2; }
console.log(JSON.stringify({ battleCards: nBattle, pairs: N, starterShared: +(shared / N).toFixed(2), pairsSharing5: +(five / N).toFixed(4), endOverlapPct: +(100 * over / N).toFixed(1), doubles: +(doubles / N).toFixed(1), distinctHeld: +(distinct / N).toFixed(1) }));

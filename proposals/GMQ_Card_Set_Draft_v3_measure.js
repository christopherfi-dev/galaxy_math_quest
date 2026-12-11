// Card set draft v3 (11 December, the battles-end builder): balance battles on today's set plus extra cards. [Proposal; measure only]
// The real engine (prototypes/card_battle.html, ENGINE-BEGIN to ENGINE-END); extra cards are added to a scratch copy of the card list.
// Nothing goes into cards.json or the game.
// Each battle: two made-up children. Each owns a starter pack (the battle's own starterPack) and 15 more cards drawn by the game's odds
// (70 common, 25 rare, 5 epic in a hundred; a card not yet owned first), so about 30 cards. Their deck is built by the battle's own rules
// (liveOwn: every card owned goes in, one Spy, a Guard for it). Ships: a Lucky Draw ship each (the station's table and bag, as in the game).
// No upgrades. The computer plays both sides, 'gentle' or 'clever'.
// Usage: node proposals/GMQ_Card_Set_Draft_v3_measure.js <battles> <extra.json or ""> [mode gentle|clever] [ids to report, comma list or "extra"]
const fs = require('fs'), path = require('path'), ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'prototypes', 'card_battle.html'), 'utf8');
const DATA = JSON.parse(html.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const E = html.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0];
const B = new Function(E + '\nreturn GMQBattle;')();
const M = +process.argv[2] || 1000, EXTRA = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8')) : [], MODE = process.argv[4] || 'clever';
const extraIds = new Set(EXTRA.map(c => c.id));
EXTRA.forEach(c => { if (DATA.cards.some(x => x.id === c.id)) throw new Error('id already used: ' + c.id); DATA.cards.push(Object.assign({ group: 'battle card', badge: '', text: '' }, c)); });
B.load(DATA);
const CARD = {}; DATA.cards.forEach(c => { CARD[c.id] = c; });
let xr = 11; const ext = () => { xr = (xr * 48271) % 2147483647; return xr / 2147483647; };
// the station's Lucky Draw ship (as in the game: PVER, PTIER and the bag)
const game = fs.readFileSync(path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), 'utf8');
const PVER = new Function('return ' + game.match(/const PVER = (\{[\s\S]*?\] \});/)[1])(), PTIER = new Function('return ' + game.match(/const PTIER = (\[[\s\S]*?\]\]);/)[1])(), PK = Object.keys(PVER);
function bag(H) { const lucky = H.filter(o => o.i === 3).length, draws = H.filter(o => o.how === 'draw'); let streak = 0; for (let k = draws.length - 1; k >= 0 && draws[k].i === 0; k--) streak++;
  if (!lucky && H.length === 4 && draws.length === 4) return [0, 0, 0, 10]; const gold = lucky >= 2 ? 0 : lucky === 1 ? 1 : Math.min(6, 2 + draws.length), red = streak >= 2 ? 0 : Math.max(0, (lucky >= 2 ? 3 : 2) - streak); let blue = 2, green = 10 - gold - red - blue; if (green < 0) { blue += green; green = 0; } return [red, green, blue, gold]; }
function luckyShip() { const ord = [0, 1, 2, 3, 4].sort(() => ext() - .5), H = [], t = []; for (const j of ord) { const b = bag(H); let x = Math.floor(ext() * 10), i = 0; for (; i < 4; i++) { if (x < b[i]) break; x -= b[i]; } H.push({ i, how: 'draw' }); t[j] = i; }
  return PK.map((p, j) => { const v = PVER[p][t[j]]; return { part: p, name: v[0], hp: v[1], ap: v[2], tier: PTIER[t[j]][0], colour: PTIER[t[j]][1] }; }); }
// the game's reward draw: a rarity by the odds, then a card of it the child does not have yet (any, if they have them all)
const POOL = { common: [], rare: [], epic: [] }; DATA.cards.forEach(c => { if (POOL[c.rarity]) POOL[c.rarity].push(c.id); });
function reward(owned) { const x = ext(), r = x < .70 ? 'common' : x < .95 ? 'rare' : 'epic', p = POOL[r], fresh = p.filter(id => owned.indexOf(id) < 0), from = fresh.length ? fresh : p; return from[Math.floor(ext() * from.length)]; }
function child() { const pk = 1 + Math.floor(ext() * 2147483000), cards = B.starterPack(DATA, pk).slice(); for (let k = 0; k < 15; k++) cards.push(reward(cards)); return { cards, pack: pk, spy: null, kinds: [], ship: luckyShip() }; }
function fight(seed) { const F = B.liveOwn([child(), child()]);
  const S = B.liveStart(B.newBattle(B.defaults(), F.kinds[0], F.kinds[1], seed, F.decks, F.lvl2 || [[], []], false)); let g = 0; const played = [new Set(), new Set()];
  const lead1 = S.leader;   /* who leads round 1 (random); then they take turns. The leader's attack lands first. */
  while (!S.over && g++ < 2000) { const w = B.liveWait(S), T = JSON.parse(JSON.stringify(S)); T.opts.cpu = MODE === 'gentle' ? 'gentle' : 'clever'; let m;
    if (w.kind === 'card') { const o = 1 - w.side, seen = S.lv.pick[o] >= 0 ? S.P[o].hand[S.lv.pick[o]] : null, h = B.cpuPick(T, w.side, seen); m = { n: w.n, round: w.round, seat: w.seat, kind: 'card', value: h >= 0 ? h : 0 }; }
    else m = { n: w.n, round: w.round, seat: w.seat, kind: 'choice', value: B.cpuChoose(T, w.req) };
    const before = S.round; if (!B.liveApply(S, m).ok) throw new Error('move refused');
    if (S.log.length && S.round !== before) { const L = S.log[S.log.length - 1]; if (L.card) [0, 1].forEach(i => { if (L.card[i]) played[i].add(L.card[i]); }); } }
  const win = S.over && S.over.winner >= 0 ? S.over.winner : -1;
  return { win, lead1, r: S.round, stall: !S.over || /rounds have passed/.test((S.over && S.over.why) || ''), played }; }
const per = {}; let rounds = 0, stalls = 0, none = 0, decided = 0, leadWon = 0, oddR = 0, oddLead = 0, oddDec = 0;
for (let k = 0; k < M; k++) { const x = fight(1 + Math.floor(ext() * 2147483000)); rounds += x.r; if (x.stall) stalls++; if (x.win < 0) none++;
  if (x.win >= 0) { decided++; if (x.win === x.lead1) leadWon++; if (x.r % 2) { oddDec++; if (x.win === x.lead1) oddLead++; } }
  [0, 1].forEach(i => x.played[i].forEach(id => { const p = per[id] = per[id] || { n: 0, w: 0 }; p.n++; if (x.win === i) p.w++; })); }
const kindOf = id => CARD[id].type + ' ' + CARD[id].rarity, kinds = {};
Object.keys(per).forEach(id => { if (extraIds.has(id)) return; const k = kindOf(id), a = kinds[k] = kinds[k] || { n: 0, w: 0 }; a.n += per[id].n; a.w += per[id].w; });   // the kind's average: today's cards only
const pc = (w, n) => n ? (100 * w / n).toFixed(1) : '-';
console.log(JSON.stringify({ mode: MODE, battles: M, extra: EXTRA.length, rounds: +(rounds / M).toFixed(1), stalled: +(100 * stalls / M).toFixed(2), nobody: +(100 * none / M).toFixed(1),
  firstLeaderWonPct: +(100 * leadWon / decided).toFixed(1), firstLeaderWonPctOddRounds: +(100 * oddLead / oddDec).toFixed(1),
  kinds: Object.fromEntries(Object.entries(kinds).map(([k, a]) => [k, +pc(a.w, a.n)])),
  cards: Object.fromEntries(Object.keys(per).filter(id => extraIds.size ? extraIds.has(id) : true).map(id => [id, { name: CARD[id].name, kind: kindOf(id), played: per[id].n, won: +pc(per[id].w, per[id].n), kindAvg: kinds[kindOf(id)] ? +pc(kinds[kindOf(id)].w, kinds[kindOf(id)].n) : null }])) }));

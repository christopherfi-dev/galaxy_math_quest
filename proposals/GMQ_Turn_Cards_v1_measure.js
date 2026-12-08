// Job 6 (measure only, 6 December, the battles-end builder): "turn cards" whose value comes from WHEN they are played. A scratch copy of the real engine
// (prototypes/card_battle.html) with new ops patched in; no card goes into cards.json. Usage: node proposals/GMQ_Turn_Cards_v1_measure.js <battles> <rows>
const fs = require('fs'), path = require('path'), ROOT = '/home/user/galaxy_math_quest';
const html = fs.readFileSync(path.join(ROOT, 'prototypes', 'card_battle.html'), 'utf8');
const DATA = JSON.parse(html.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);
let E = html.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0];
const rep = (a, b) => { if (E.split(a).length !== 2) throw new Error('patch not unique: ' + a.slice(0, 60)); E = E.replace(a, b); };
// 1. the ops, read in the attack step
rep("else if(q.op==='block_dodge'){blk=-1;away=true;}",
  "else if(q.op==='block_dodge'){blk=-1;away=true;}" +
  "else if(q.op==='cloak'){cur.cloak=cur.cloak||[0,0];cur.cloak[i]=q.n;}" +
  "else if(q.op==='rebound'){cur.reb=cur.reb||[0,0];cur.reb[i]=q.n||2;}" +
  "else if(q.op==='ambush'){cur.amb=cur.amb||[0,0];cur.amb[i]=q.n;}" +
  "else if(q.op==='crack'){cur.crack=cur.crack||[0,0];cur.crack[i]=q.n;if(q.add){bonus+=q.add;how='add';}}" +
  "else if(q.op==='laststand'){bonus+=aliveIdx(me).length<=q.k?q.n:q.m;how='add';}" +
  "else if(q.op==='bigblock'){cur.bigb=cur.bigb||[0,0];cur.bigb[i]=q;}" +
  "else if(q.op==='cloak2'){cur.clk2=cur.clk2||[0,0];cur.clk2[i]=q.n;}" +
  "else if(q.op==='trap'){cur.trap=cur.trap||[0,0];cur.trap[i]=1;}" +
  "else if(q.op==='trap2'){cur.trap2=cur.trap2||[0,0];cur.trap2[i]=1;}" +
  "else if(q.op==='cloak3'){cur.clk3=cur.clk3||[0,0];cur.clk3[i]=q;}" +
  "else if(q.op==='mirror'){cur.mir=cur.mir||[0,0];cur.mir[i]=1;}");
// 2. after both attacks are known: the conditions on the other ship's attack
rep("  cur.snap={hp:[S.P[0]",
  "  for(i=0;i<2;i++){if(cur.amb&&cur.amb[i]&&has(S.P[i],'Weapons System')){var ad=0;CARD[cur.card[1-i]].ops.forEach(function(q){if(q.op==='atk_add')ad+=q.n;});ad=ad||cur.amb[i];cur.atk[i]+=ad;cur.bonus[i]+=ad;cur.special[i]+=ad;}}\n" +
  "  var A0=[cur.atk[0],cur.atk[1]];cur.fired=[0,0];\n" +
  "  for(i=0;i<2;i++){if(cur.cloak&&cur.cloak[i]&&A0[1-i]>=cur.cloak[i]){cur.block[i]=-1;cur.away[i]=true;cur.atk[i]=0;cur.bonus[i]=0;cur.special[i]=0;cur.fired[i]=1;}}\n" +
  "  for(i=0;i<2;i++){if(cur.reb&&cur.reb[i]){var h2=Math.floor(A0[1-i]/cur.reb[i]);cur.block[i]=h2;if(has(S.P[i],'Weapons System')){cur.atk[i]+=h2;cur.special[i]+=h2;}cur.fired[i]=1;}}\n" +
  "  for(i=0;i<2;i++){if(cur.bigb&&cur.bigb[i]){var bq=cur.bigb[i];cur.block[i]=A0[1-i]>=bq.k?bq.n:bq.m;cur.fired[i]=A0[1-i]>=bq.k?1:0;}}\n" +
  "  for(i=0;i<2;i++){if(cur.clk2&&cur.clk2[i]){if(A0[1-i]>=cur.clk2[i]){cur.block[i]=-1;cur.away[i]=true;cur.fired[i]=1;}else{cur.atk[i]=0;cur.bonus[i]=0;cur.special[i]=0;}}}\n" +
  "  for(i=0;i<2;i++){if(cur.trap&&cur.trap[i]){if(CARD[cur.card[1-i]].type==='attack'){cur.block[i]=-1;cur.away[i]=true;cur.fired[i]=1;if(has(S.P[i],'Weapons System')){cur.atk[i]+=A0[1-i];cur.special[i]+=A0[1-i];}}else{cur.atk[i]=0;cur.bonus[i]=0;cur.special[i]=0;}}}\n" +
  "  for(i=0;i<2;i++){if(cur.trap2&&cur.trap2[i]){if(CARD[cur.card[1-i]].type==='attack'){cur.block[i]=-1;cur.away[i]=true;cur.fired[i]=1;if(has(S.P[i],'Weapons System')){cur.atk[i]=A0[1-i];cur.bonus[i]=0;cur.special[i]=A0[1-i];}}else{cur.atk[i]=0;cur.bonus[i]=0;cur.special[i]=0;}}}\n" +
  "  for(i=0;i<2;i++){if(cur.clk3&&cur.clk3[i]){var cq=cur.clk3[i];if(A0[1-i]>=cq.n){cur.block[i]=-1;cur.away[i]=true;cur.fired[i]=1;if(has(S.P[i],'Weapons System')){cur.atk[i]+=cq.add;cur.bonus[i]+=cq.add;cur.special[i]+=cq.add;}}else{cur.atk[i]=0;cur.bonus[i]=0;cur.special[i]=0;}}}\n" +
  "  for(i=0;i<2;i++){if(cur.mir&&cur.mir[i]&&has(S.P[i],'Weapons System')){var dv=A0[1-i]-cur.atk[i];cur.atk[i]=A0[1-i];cur.bonus[i]+=dv;cur.special[i]=Math.max(0,cur.special[i]+dv);if(dv>0)cur.fired[i]=1;}}\n" +
  "  cur.snap={hp:[S.P[0]");
// 3. Crack Shot: a low Main Shield does not stop it (need() must agree, so the hit to place is right)
rep("  var pc=pierce(S,d),how='land';\n  if(pc>0){",
  "  var pc=pierce(S,d),how='land';\n  var crk=cur.crack&&cur.crack[1-d]&&shieldWorks(S,me)&&me.shield<=cur.crack[1-d];if(crk){cur.fired=cur.fired||[0,0];cur.fired[1-d]=1;}\n  if(crk){}\n  else if(pc>0){");
rep("  var cmS=shieldWorks(S,me)&&me.cm?me.shield:0,",
  "  if(S.cur.crack&&S.cur.crack[1-d]&&shieldWorks(S,me)&&me.shield<=S.cur.crack[1-d]){if(inc<=0)return null;if(turnOrder(S)&&beaten(S.P[1-d]))return null;al=aliveIdx(me);if(al.length<=1)return null;return {who:d,type:'amounts',side:d,among:al,total:inc,limit:false,verb:'split',pierce:0,held:0,stopped:0};}\n  var cmS=shieldWorks(S,me)&&me.cm?me.shield:0,");
// 4. the policy hook: the holder's rule for the turn card (null = the computer's usual choice)
rep(" me.hand.forEach(function(id,h){\n  var c=CARD[id],s=0;",
  " me.hand.forEach(function(id,h){\n  var c=CARD[id],s=0;var pol=globalThis.__POL?globalThis.__POL(S,i,id,seen):null;if(pol!==null){if(pol>bestScore){bestScore=pol;best=h;}return;}");
const B = new Function(E + '\nreturn GMQBattle;')();
// the new cards (scratch only), with the kind rule and the number rule in mind
const NEW = [
  { id: 'T01', name: 'Cloak Field', rarity: 'rare', type: 'defence', sym: 'dodge', ops: [{ op: 'cloak', n: 40 }], text: 'If the enemy\'s hit is 40 or more, your ship hides: the hit misses you. Then you do not fire this round.' },
  { id: 'T02', name: 'Bounce Ring', rarity: 'epic', type: 'defence', ops: [{ op: 'rebound', n: 2 }], text: 'Half of the enemy\'s hit bounces back and hits them. You still take the other half.' },
  { id: 'T03', name: 'Echo Cannon', rarity: 'rare', type: 'attack', ops: [{ op: 'ambush', n: 4 }], text: 'If the enemy plays an attack card, add its number to your attack too. If not, add 4.' },
  { id: 'T04', name: 'Crack Shot', rarity: 'rare', type: 'attack', ops: [{ op: 'crack', n: 30, add: 5 }], text: 'Add 5 to your attack. If the enemy\'s Main Shield is 30 or less, your whole hit goes past it.' },
  { id: 'T05', name: 'Last Stand', rarity: 'rare', type: 'attack', ops: [{ op: 'laststand', k: 2, n: 30, m: 4 }], text: 'If you have 2 working parts or fewer, add 30 to your attack. If not, add 4.' },
  { id: 'T07', name: 'Trap Net', rarity: 'epic', type: 'defence', ops: [{ op: 'trap' }], text: 'If the enemy plays an attack card, its whole hit turns round and hits them. If not, you do not fire this round.' },
  { id: 'T08', name: 'Shadow Cloak', rarity: 'rare', type: 'defence', sym: 'dodge', ops: [{ op: 'cloak2', n: 40 }], text: 'If the enemy\'s hit is 40 or more, it misses you, and you still fire. If it is less, you do not fire this round.' },
  { id: 'T09', name: 'Last Stand 3', rarity: 'rare', type: 'attack', ops: [{ op: 'laststand', k: 3, n: 30, m: 4 }], text: 'If you have 3 working parts or fewer, add 30 to your attack. If not, add 4.' },
  { id: 'T10', name: 'Trap Net (instead)', rarity: 'epic', type: 'defence', ops: [{ op: 'trap2' }], text: 'If the enemy plays an attack card, it misses you, and you fire its hit back at them instead of your own attack. If not, you do not fire this round.' },
  { id: 'T11', name: 'Shadow Cloak (common, +10)', rarity: 'common', type: 'defence', sym: 'dodge', ops: [{ op: 'cloak3', n: 40, add: 10 }], text: 'If the enemy\'s hit is 40 or more, it misses you, and you add 10 to your attack. If it is less, you do not fire this round.' },
  { id: 'T12', name: 'Mirror Match', rarity: 'rare', type: 'attack', ops: [{ op: 'mirror' }], text: 'Your attack becomes the same as the enemy\'s hit this round.' },
  { id: 'T06', name: 'Big Catch', rarity: 'rare', type: 'defence', ops: [{ op: 'bigblock', k: 45, n: 35, m: 5 }], text: 'If the enemy\'s hit is 45 or more, block 35 of it. If not, block 5.' }
];
NEW.forEach(c => { c.group = 'battle card'; c.badge = ''; DATA.cards.push(c); });
B.load(DATA);
const CARD = {}; DATA.cards.forEach(c => { CARD[c.id] = c; });
// the hit the other ship will make (as the answering player can work it out from the order they see)
const hitOf = (S, side, id) => { const pl = S.P[side]; if (!B.has(pl, 'Weapons System')) return 0; const ap = B.shipAP(pl); let h = ap; if (id) CARD[id].ops.forEach(q => { if (q.op === 'atk_add') h += q.n; else if (q.op === 'atk_per_part') h += q.n * B.aliveIdx(pl).length; else if (q.op === 'atk_double') h += ap; else if (q.op === 'atk_round100') h += (100 - ap % 100) % 100; }); return h; };
const shieldOf = (S, side) => B.shieldWorks(S, S.P[side]) ? S.P[side].shield : 0;
// the clever rule for each card: is NOW the moment? (seen: the enemy's order, when this side answers)
const MOMENT = {
  D11: (S, i, seen) => !!seen && hitOf(S, 1 - i, seen) >= 40,                       // Wormhole Zip, for comparison
  T01: (S, i, seen) => !!seen && hitOf(S, 1 - i, seen) >= 40,
  T02: (S, i, seen) => !!seen && hitOf(S, 1 - i, seen) >= 40,
  T03: (S, i, seen) => !!seen && CARD[seen].ops.some(q => q.op === 'atk_add' && q.n >= 10),
  T04: (S, i) => { const s = shieldOf(S, 1 - i); return s > 0 && s <= 30; },
  T05: (S, i) => B.aliveIdx(S.P[i]).length <= 2,
  T06: (S, i, seen) => !!seen && hitOf(S, 1 - i, seen) >= 45,
  T07: (S, i, seen) => !!seen && CARD[seen].type === 'attack',
  T08: (S, i, seen) => !!seen && hitOf(S, 1 - i, seen) >= 40,
  T09: (S, i) => B.aliveIdx(S.P[i]).length <= 3,
  T10: (S, i, seen) => !!seen && CARD[seen].type === 'attack',
  T11: (S, i, seen) => !!seen && hitOf(S, 1 - i, seen) >= 40,
  T12: (S, i, seen) => !!seen && hitOf(S, 1 - i, seen) >= B.shipAP(S.P[i]) + 15 };
let POLICY = null, TURN = null;   // POLICY: 'once' (play it at the first chance) or 'clever' (only at its moment); side 0 holds it
let BOTH = false;
globalThis.__POL = (S, i, id, seen) => { if ((i !== 0 && !BOTH) || id !== TURN || !POLICY) return null; if (POLICY === 'once') return 1e6; return MOMENT[TURN](S, i, seen) ? 1e6 : -1e6; };
let xr = 7; const ext = () => { xr = (xr * 48271) % 2147483647; return xr / 2147483647; };
const STATS = { played: 0, fired: 0, games: 0 };
function fight(kinds, decks, seed) { const S = B.liveStart(B.newBattle(B.defaults(), kinds[0], kinds[1], seed, decks, [[], []], false)); let g = 0, played = 0, fired = 0;
  while (!S.over && g++ < 900) { const w = B.liveWait(S), T = JSON.parse(JSON.stringify(S)); T.opts.cpu = 'clever'; let m;
    if (w.kind === 'card') { const o = 1 - w.side, seen = S.lv.pick[o] >= 0 ? S.P[o].hand[S.lv.pick[o]] : null, h = B.cpuPick(T, w.side, seen); m = { n: w.n, round: w.round, seat: w.seat, kind: 'card', value: h >= 0 ? h : 0 }; }
    else m = { n: w.n, round: w.round, seat: w.seat, kind: 'choice', value: B.cpuChoose(T, w.req) };
    const before = S.round; if (!B.liveApply(S, m).ok) throw new Error('move refused');
    if (S.log.length && S.log[S.log.length - 1].round === before && S.round !== before) { const L = S.log[S.log.length - 1]; if (L.card[0] === TURN) played++; }
  }
  STATS.played += played; STATS.games++;
  return { w: S.over ? (S.over.winner < 0 ? -1 : B.seatOf(S, S.over.winner)) : -1, r: S.round, lim: !!(S.over && /rounds have passed/.test(S.over.why || '')) }; }
const game = fs.readFileSync(path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), 'utf8');
const PVER = new Function('return ' + game.match(/const PVER = (\{[\s\S]*?\] \});/)[1])(), PTIER = new Function('return ' + game.match(/const PTIER = (\[[\s\S]*?\]\]);/)[1])(), PK = Object.keys(PVER);
function bag(H) { const lucky = H.filter(o => o.i === 3).length, draws = H.filter(o => o.how === 'draw'); let streak = 0; for (let k = draws.length - 1; k >= 0 && draws[k].i === 0; k--) streak++;
  if (!lucky && H.length === 4 && draws.length === 4) return [0, 0, 0, 10]; const gold = lucky >= 2 ? 0 : lucky === 1 ? 1 : Math.min(6, 2 + draws.length), red = streak >= 2 ? 0 : Math.max(0, (lucky >= 2 ? 3 : 2) - streak); let blue = 2, green = 10 - gold - red - blue; if (green < 0) { blue += green; green = 0; } return [red, green, blue, gold]; }
function luckyShip() { const ord = [0, 1, 2, 3, 4].sort(() => ext() - .5), H = [], t = []; for (const j of ord) { const b = bag(H); let x = Math.floor(ext() * 10), i = 0; for (; i < 4; i++) { if (x < b[i]) break; x -= b[i]; } H.push({ i, how: 'draw' }); t[j] = i; }
  return PK.map((p, j) => { const v = PVER[p][t[j]]; return { part: p, name: v[0], hp: v[1], ap: v[2], tier: PTIER[t[j]][0], colour: PTIER[t[j]][1] }; }); }
const M = +process.argv[2] || 1000, PD = B.practiceDeck(), PS = B.practiceShip();
const stats = mk => { let w = 0, l = 0, t = 0, r = 0, st = 0; STATS.played = 0; STATS.games = 0; xr = 7;
  for (let k = 0; k < M; k++) { const o = mk(); const x = fight(o.k, o.d, 1 + Math.floor(ext() * 2147483000)); if (x.w === 0) w++; else if (x.w === 1) l++; else t++; r += x.r; if (x.lim) st++; }
  const f = v => (100 * v / M).toFixed(1); return { txt: `${f(w)}/${f(l)}/${f(t)}  rounds ${(r / M).toFixed(1)}  stalls ${f(st)}%  played ${(STATS.played / M).toFixed(2)} a battle`, w: 100 * w / M }; };
const swap = (deck, out, inn) => { const d = deck.slice(), k = d.indexOf(out); if (k < 0) throw new Error(out); d[k] = inn; return d; };
const OUT = { defence: 'D02', attack: 'A04' };   // the practice card each new card replaces: Ten-Tile Wall (block 10) or a common attack card
const rows = (process.argv[3] || 'base,D11,T01,T02,T03,T04,T05,T06').split(',');
console.log('practice v practice; side 0 holds the card in place of ' + OUT.defence + ' (defence) or ' + OUT.attack + ' (attack); ' + M + ' battles a row; W/L/T for side 0');
for (const row of rows) {
  if (/^(pd|child):/.test(row)) { const [kind, id, pol] = row.split(':'), c = CARD[id], pdT = swap(PD, OUT[c.type], id); TURN = id; POLICY = pol === 'cpu' ? null : pol; BOTH = true;
    const sh = () => { const pk = 1 + Math.floor(ext() * 2147483000); return { cards: B.starterPack(DATA, pk), pack: pk, spy: null, kinds: [], ship: luckyShip() }; };
    const r = kind === 'pd' ? stats(() => ({ k: [PS, PS], d: [pdT.slice(), pdT.slice()] })) : stats(() => { const F = B.liveOwn([sh(), { practice: true }]); F.decks[1] = pdT.slice(); return { k: F.kinds, d: F.decks }; });
    console.log(`${kind === 'pd' ? 'practice v practice' : 'a just-finished child v the practice side'}, the practice deck with ${c.name} in place of ${OUT[c.type]} (${pol === 'cpu' ? 'the computer\'s own pick' : 'played ' + pol})  ${r.txt}`); BOTH = false; continue; }
  if (row === 'base') { POLICY = null; TURN = null; console.log('base (no turn card)                ' + stats(() => ({ k: [PS, PS], d: [PD.slice(), PD.slice()] })).txt); continue; }
  const c = CARD[row], out = OUT[c.type], d0 = swap(PD, out, row);
  TURN = row; POLICY = null; const plain = stats(() => ({ k: [PS, PS], d: [d0, PD.slice()] }));
  POLICY = 'once'; const once = stats(() => ({ k: [PS, PS], d: [d0, PD.slice()] }));
  POLICY = 'clever'; const clever = stats(() => ({ k: [PS, PS], d: [d0, PD.slice()] }));
  console.log(`${row} ${c.name} (${c.rarity})\n   the computer's own pick  ${plain.txt}\n   played at once           ${once.txt}\n   played at its moment     ${clever.txt}`);
}

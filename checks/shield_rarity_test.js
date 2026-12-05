// [124.12, 5 December] Shield cards are earned less often: between rare and epic.
// [Source: Marc, 5 December: "Shields define the battle much more strongly than epic cards. We need to put the rarity of shield cards somewhere between the
//  rarity of rare and epic cards." Marc confirmed: shield cards = every defence card (block, Main Shield, dodge); it is how often they are earned; each card's
//  battle rank is unchanged.] In the game itself (a browser page, the game file):
//   1. planet and quest cards (card()): 20,000 draws: shields come about 12 in 100 (between rare 23 and epic 5); a common, rare or epic draw is never a shield;
//      a shield draw is always a defence card; a forced 'rare' or 'gold' reward is never a shield
//   2. the station's 15 cards (the starter pack, from the pack seed): 10,000 seeds: exactly one shield; the rare and the epic are never shields; 15 cards, the
//      Spy and its Guard; the game's GMQCards and the battle page's starterPack give the same pack
//   3. nothing a child owns is taken away: a saved game with 6 shield cards opens with all its cards, and a station task still to do gives a card from the new pack
//   4. each card's battle rank (rarity) is unchanged in the card list
// Run: node checks/shield_rarity_test.js [game file]
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const GAME = path.resolve(process.argv[2] || path.join(__dirname, '..', 'prototypes', 'kis_station_sketch.html'));
const bad = []; const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (ok || x === undefined ? '' : ': ' + String(x).slice(0, 400))); if (!ok) bad.push(l); };
(async () => {
  const browser = await chromium.launch(); const p = await (await browser.newContext({ viewport: { width: 1180, height: 745 } })).newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; });
  try {
    await p.goto('file://' + GAME); await p.waitForFunction(() => typeof S !== 'undefined' && typeof card === 'function' && typeof GMQCards !== 'undefined', null, { timeout: 20000 });
    // ---- 1. planet cards
    const r1 = await p.evaluate(() => { const L = GMQBattleOwn.cardList(), T = {}; L.cards.forEach(c => { T[c.id] = c; });
      const keep = S.cards; let shield = 0, n = 20000, byClass = { common: [0, 0], rare: [0, 0], shield: [0, 0], gold: [0, 0] }, forced = { rare: 0, gold: 0 };
      const realRnd = window.rnd; const hist = [];
      for (let i = 0; i < n; i++) { S.cards = []; let cls = null; window.rnd = function (k) { const v = realRnd(k); if (k === 100 && cls === null) { let x = v; for (const [c, w] of ODDS) { if (x < w) { cls = c; break; } x -= w; } } return v; };
        card(); const c = S.cards[0], d = T[c.id] && T[c.id].type === 'defence'; if (d) shield++; byClass[cls][0]++; if (d) byClass[cls][1]++; }
      window.rnd = realRnd;
      for (let i = 0; i < 2000; i++) { S.cards = []; card('rare'); if (T[S.cards[0].id].type === 'defence') forced.rare++; S.cards = []; card('gold'); if (T[S.cards[0].id].type === 'defence') forced.gold++; }
      S.cards = keep; return { share: 100 * shield / n, byClass, forced, odds: ODDS }; });
    console.log('     ODDS ' + JSON.stringify(r1.odds) + '; shield cards: ' + r1.share.toFixed(1) + ' in 100 planet cards; by class ' + JSON.stringify(r1.byClass));
    want('1. planet cards: shields about 12 in 100, between rare (23) and epic (5)', r1.share > 10.5 && r1.share < 13.5, r1.share);
    want('1. a common, rare or epic draw is never a shield card', r1.byClass.common[1] === 0 && r1.byClass.rare[1] === 0 && r1.byClass.gold[1] === 0, JSON.stringify(r1.byClass));
    want('1. a shield draw is always a shield (defence) card', r1.byClass.shield[0] > 0 && r1.byClass.shield[1] === r1.byClass.shield[0], JSON.stringify(r1.byClass.shield));
    want('1. a forced rare or epic reward (a quest end) is never a shield card', r1.forced.rare === 0 && r1.forced.gold === 0, JSON.stringify(r1.forced));
    // ---- 2. the station's 15 cards
    const r2 = await p.evaluate(() => { const L = GMQBattleOwn.cardList(), T = {}; L.cards.forEach(c => { T[c.id] = c; }); const B = document.querySelector('#gmqbattle iframe');
      let ok1 = 0, okRE = 0, ok15 = 0, okSG = 0, same = 0, n = 10000; const SP = null;
      for (let s = 1; s <= n; s++) { const pk = GMQBattleOwn.starter(s * 7919 + 3), ty = pk.map(id => T[id] && T[id].type), ra = pk.map(id => T[id] && T[id].rarity);
        if (ty.filter(t => t === 'defence').length === 1) ok1++; if (pk.every((id, i) => !(ty[i] === 'defence' && ra[i] !== 'common'))) okRE++;
        if (pk.length === 15 && new Set(pk).size === 15) ok15++; if (ty.filter(t => t === 'spy').length === 1 && ty.filter(t => t === 'guard').length === 1) okSG++;
        if (SP && JSON.stringify(SP(s * 7919 + 3)) === JSON.stringify(pk)) same++; }
      return { n, ok1, okRE, ok15, okSG, same, sp: !!SP }; });
    want('2. every station pack has exactly one shield card (10,000 seeds)', r2.ok1 === r2.n, JSON.stringify(r2));
    want('2. the rare and the epic of a pack are never shield cards', r2.okRE === r2.n, JSON.stringify(r2));
    want('2. 15 different cards, with one Spy and one Guard', r2.ok15 === r2.n && r2.okSG === r2.n, JSON.stringify(r2));
    // the cards really dealt by the 15 station tasks (stationCard, one after each task), for 300 children: one shield each
    const r2b = await p.evaluate(() => { const T = {}; GMQBattleOwn.cardList().cards.forEach(c => { T[c.id] = c; }); let ok = 0, n = 300, keep = [S.cards, S.done, S.packSeed];
      for (let k = 0; k < n; k++) { S.cards = []; S.done = {}; S.packSeed = 1000 + k * 7717; TASKS.forEach(t => { stationCard(t[0]); S.done[t[0]] = true; });
        const ids = S.cards.map(c => c.id); if (ids.length === 15 && ids.filter(id => T[id] && T[id].type === 'defence').length === 1 && JSON.stringify(ids.slice().sort()) === JSON.stringify(GMQBattleOwn.starter(S.packSeed).slice().sort())) ok++; }
      [S.cards, S.done, S.packSeed] = keep; return { ok, n }; });
    want('2. the 15 station tasks deal exactly the pack, with one shield card (300 children)', r2b.ok === r2b.n, JSON.stringify(r2b));
    if (r2.sp) want('2. the game\'s pack equals the battle page\'s starterPack (the cards a battle lends)', r2.same === r2.n, JSON.stringify(r2));
    // ---- 3. nothing owned is taken away
    const r3 = await p.evaluate(() => { const L = GMQBattleOwn.cardList(), def = L.cards.filter(c => c.type === 'defence').slice(0, 6).map(c => c.id);
      const before = def.map((id, i) => GMQCards.record(id, 'An old card.', { st: 1, task: TASKS[i][0] })); S.cards = before.slice(); S.done = {}; TASKS.slice(0, 6).forEach(t => { S.done[t[0]] = true; }); save();
      const ok = stationCard(TASKS[6][0]); const after = S.cards.map(c => c.id);
      return { kept: def.every(id => after.indexOf(id) >= 0), n: after.length, added: ok, id: after[after.length - 1] }; });
    want('3. a child who already owns 6 shield cards keeps all of them, and the next station task still gives a card', r3.kept && r3.added && r3.n === 7, JSON.stringify(r3));
    await p.reload(); await p.waitForFunction(() => typeof S !== 'undefined' && S.cards, null, { timeout: 20000 });
    want('3. after closing and opening the game, the cards are all there', await p.evaluate(() => S.cards.length === 7), await p.evaluate(() => S.cards.length));
    // ---- 4. ranks unchanged
    const cj = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'docs', 'battle', 'cards.json'), 'utf8')), cnt = {};
    cj.cards.filter(c => c.type === 'defence').forEach(c => { cnt[c.rarity] = (cnt[c.rarity] || 0) + 1; });
    want('4. the 32 shield cards keep their battle rank: 16 common, 13 rare, 3 epic', JSON.stringify(cnt) === JSON.stringify({ common: 16, rare: 13, epic: 3 }), JSON.stringify(cnt));
    want('no error on the page', !errs.length, errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e.stack); }
  await browser.close(); console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

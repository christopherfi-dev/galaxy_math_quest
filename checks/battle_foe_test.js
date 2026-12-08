// Friendly battles builder, 1 December. A named opponent in the story: Chief Nok's game of cards (asked for by the Stardust builder for version 119).
//   GMQBattleOwn.open({ over }, { cards, seed, ship, foe: { name: 'Chief Nok', deck: 'practice', story }, back: 'Back to the Chief', again: false }, done)
// Checked at iPad sideways, iPad upright and a phone, in the battle piece (docs/battle/own.html):
//   1. the first screen: "A game of cards with Chief Nok", the story's words, "Nothing is won or lost", the child's own fitted ship, "Chief Nok's ship";
//      no card of the Chief's named on it
//   2. the battle: the child flies their own deck and ship (the Pulsar Phaser at 9 HP); the Chief flies the 20 cards of the practice deck with five
//      Standard parts; the top bar, the stage and the order card say "CHIEF NOK", never "ENEMY"
//   3. leave half-way: done({ why: 'left', saved: true }); inProgress({ foe: 'Chief Nok' }) says so; the child's own-cards battle slot is untouched; open again: it goes on
//   4. the end: done({ why: 'finished', winner, result: 'won' | 'lost' | 'tie', rounds }) and host.over; no "Battle again"; "CHIEF NOK WINS" when the Chief wins
// Run: node checks/battle_foe_test.js [folder for pictures]      The last line is "ALL OK" or the list of what failed.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), FILE = 'file://' + path.join(ROOT, 'docs', 'battle', 'own.html'), OUT = process.argv[2];
const CARDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), 'utf8'));
const STORY = "Chief Nok sets out her old practice deck at the crew's table. 'Ada, Teo and Ravi left three seats waiting. Sit down, Cadet: your ship against mine. Nothing won, nothing lost. Just a game.'";
// the station's table of 6 December (the battle's numbers; the game's PVER)
const SHIP = [['Engine Core', 'Stellar Reactor', 40, 5, 'gold', '#ffd25e'], ['Navigation', 'Standard Navigator', 15, 5, 'green', '#3fd06a'], ['Shield', 'Neutron Wall', 40, 5, 'light blue', '#7fd3ff'], ['Weapons', 'Pulsar Phaser', 9, 10, 'red', '#ff5a4d'], ['Power', 'Standard Battery', 25, 5, 'green', '#3fd06a']].map(a => ({ part: a[0], name: a[1], hp: a[2], ap: a[3], tier: a[4], colour: a[5] }));
const byType = t => CARDS.cards.filter(c => c.type === t).map(c => c.id);
const MINE = [].concat(byType('attack').slice(20, 28), byType('defence').slice(12, 17), byType('repair').slice(8, 11), byType('spy').slice(3, 4), byType('guard').slice(0, 1), ['U-EC']);
const bad = []; const want = (label, ok, extra) => { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 300) : '')); if (!ok) bad.push(label); };
(async () => {
  const b = await chromium.launch(), errs = [];
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); }); p.on('dialog', d => d.accept());
    await p.goto(FILE);
    const fr = p.frameLocator('#gmqbattle iframe'), inner = (fn, a) => p.frames().find(x => x !== p.mainFrame()).evaluate(fn, a);
    const shot = async n => { if (OUT) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, `foe_${name}_${n}.png`) }); } };
    const open = () => p.evaluate(a => { window.__done = null; window.__over = null; localStorage.setItem('gmq_battle_own_v1', JSON.stringify({ S: { round: 3, log: [1, 2], over: null }, bid: 'practice', opts: {} }));
      return GMQBattleOwn.open({ over: r => { window.__over = r; } }, { cards: a.cards, seed: 4242, ship: a.ship, foe: { name: 'Chief Nok', deck: 'practice', story: a.story }, back: 'Back to the Chief', again: false, fast: true }, r => { window.__done = r; }); },
      { cards: MINE, ship: SHIP, story: STORY });
    try {
      await p.evaluate(() => localStorage.removeItem('gmq_battle_foe_v1'));
      await open(); await fr.locator('#ownsetup.open').waitFor({ timeout: 15000 });
      // ---- 1. the first screen
      const t = await fr.locator('#otitle').textContent(), st = await fr.locator('#ostory').textContent(), eh = await fr.locator('#oenemyh').textContent(), en = await fr.locator('#oenemy').textContent(), all = await fr.locator('#ownsetup').innerText();
      want(name + ': the title "A game of cards with Chief Nok"', t === 'A game of cards with Chief Nok', t);
      want(name + ': the story\'s words, then "Nothing is won or lost."', st.indexOf(STORY) === 0 && /Nothing is won or lost\./.test(st) && !/classmate|not here|the enemy/i.test(st), st);
      want(name + ': "Chief Nok\'s ship", with the practice deck and five Standard parts in words', eh === 'Chief Nok’s ship' && /Chief Nok flies the practice deck: the same 20 cards for everyone, and five Standard parts\./.test(en), eh + ' | ' + en);
      want(name + ': the child\'s own fitted ship; it owns U-EC, so: "Your upgrades make your Engine Level 2: more HP and AP than at the station." and "Your other parts have the same HP and AP as at the station." (124.21)', (await fr.locator('#oshiph').textContent()) === 'Your ship, as you fitted it at the station' && /Your upgrades make your Engine Level 2: more HP and AP than at the station\.[\s\S]*Your other parts have the same HP and AP as at the station\./.test(await fr.locator('#odeck').textContent()) && !/Your parts have the same HP and AP/.test(await fr.locator('#odeck').textContent()), await fr.locator('#odeck').textContent());
      const pdNames = CARDS.practice_deck.ids.map(id => (CARDS.cards.find(c => c.id === id) || {}).name).filter(n => n && !MINE.map(id => (CARDS.cards.find(c => c.id === id) || {}).name).includes(n));
      want(name + ': no card of the Chief\'s is named on the first screen', pdNames.every(n => !all.includes(n)), pdNames.filter(n => all.includes(n)).join(', '));
      want(name + ': no sideways scroll on the first screen', await fr.locator('#ownsetup').evaluate(e => e.scrollWidth <= e.clientWidth + 1));
      await shot('1_first_screen');
      // ---- 2. the battle
      await fr.locator('#ogo').click(); await p.waitForTimeout(300);
      const S = await inner(() => { const S = GMQB.U.S; return { me: S.P[0].parts.map(x => [x.part, x.name, x.hp, x.kind]), foe: S.P[1].parts.map(x => x.kind), foeN: S.P[1].deck.length + S.P[1].hand.length, start: S.start }; });
      want(name + ': the Chief flies the 20 cards of the practice deck with five Standard parts', S.foeN === 20 && S.foe.every(k => k === 'standard') && JSON.stringify(S.start.decks[1].slice().sort()) === JSON.stringify(CARDS.practice_deck.ids.slice().sort()), S.foeN + ' ' + S.foe);
      want(name + ': the child flies their own fitted ship: the Pulsar Phaser at 9 HP (124.16), the Stellar Reactor Level 2 (40 HP, as at the station, + 4 from U-EC: 44 HP)', S.me[3][1] === 'Pulsar Phaser' && S.me[3][2] === 9 && S.me[0][1] === 'Stellar Reactor' && S.me[0][2] === 44, JSON.stringify(S.me));
      const lab = await inner(() => document.getElementById('eatk').textContent + ' | ' + document.getElementById('stagewrap').textContent);
      want(name + ': the top bar and the stage say "CHIEF NOK", never "ENEMY"', /CHIEF NOK/.test(lab.split(' | ')[0]) && /CHIEF NOK/.test(lab.split(' | ')[1]) && !/ENEMY/.test(lab), lab.slice(0, 160));
      const nonSpy = await inner(() => { const S = GMQB.U.S, B = GMQB.B; return Math.max(0, S.P[0].hand.findIndex(id => B.card(id).type !== 'spy')); });   /* a Spy would wait for a target; the check is about the words after a whole round */
      await fr.locator('.hc.mine').nth(nonSpy).click(); await fr.locator('#playit').click().catch(() => {}); await p.waitForTimeout(800);
      await fr.locator('#blog').click(); await p.waitForTimeout(300);
      const said = await inner(() => document.getElementById('msg').textContent + ' | ' + document.getElementById('tray').innerText + ' | ' + document.getElementById('loglist').innerText);
      want(name + ': after a round, the message line, the tray and "The battle so far" never say "the enemy" (the log names Chief Nok)', !/the enemy/i.test(said) && /Chief Nok/.test(said.split(' | ')[2] || ''), said.slice(0, 300));
      await fr.locator('#lclose').click(); await p.waitForTimeout(200);
      await shot('2_battle');
      // ---- 3. leave half-way, and come back
      await fr.locator('#bnew').click(); await p.waitForFunction(() => window.__done, null, { timeout: 8000 });
      const d1 = await p.evaluate(() => window.__done), ip = await p.evaluate(() => [GMQBattleOwn.inProgress({ foe: 'Chief Nok' }), GMQBattleOwn.inProgress({ foe: 'Somebody' }), JSON.parse(localStorage.getItem('gmq_battle_own_v1')).S.round]);
      want(name + ': leave half-way: done({ why: "left", saved: true }); inProgress({ foe: "Chief Nok" }) says so; the own-cards slot is untouched', d1.why === 'left' && d1.saved === true && ip[0] && ip[0].round >= 1 && ip[1] === null && ip[2] === 3, JSON.stringify([d1, ip]));
      await open(); await p.waitForTimeout(600);
      const back = await inner(() => !!(GMQB.U.S && !GMQB.U.S.over && GMQB.U.S.start && GMQB.U.S.start.decks[1].length === 20));
      want(name + ': opened again, the same game goes on', back);
      // ---- 4. the end: the Chief wins
      await inner(() => { const S = GMQB.U.S; S.P[0].parts.forEach(p => { p.hp = 0; }); S.log.push({ round: 1, card: ['A01', 'A01'], lines: ['A test round.'] }); S.over = { winner: 1, why: 'All five of your parts are at 0.' }; GMQB.U.anim = false; GMQB.endRound(); });
      await p.waitForFunction(() => window.__over, null, { timeout: 8000 });
      const ov = await p.evaluate(() => window.__over), banner = await inner(() => document.getElementById('stagewrap').textContent);
      want(name + ': at the end host.over gets the result from the child\'s side: lost, winner 1', ov.result === 'lost' && ov.winner === 1 && ov.deck === 'own', JSON.stringify(ov).slice(0, 200));
      want(name + ': the banner says "CHIEF NOK WINS"', /CHIEF NOK WINS/.test(banner), banner.slice(0, 200));
      want(name + ': no "Battle again" (again: false)', !(await fr.locator('#tray').innerText().catch(() => '')).includes('Battle again'));
      await shot('3_end');
      const backBtn = fr.locator('button:has-text("Back to the Chief")'); if (await backBtn.count()) await backBtn.first().click(); else await p.evaluate(() => GMQBattleOwn.close({ why: 'finished' }));
      await p.waitForFunction(() => window.__done && window.__done.why === 'finished', null, { timeout: 8000 }).catch(() => {});
      const d2 = await p.evaluate(() => window.__done);
      want(name + ': "Back to the Chief" closes it: done({ why: "finished", result: "lost" }), and nothing is left in progress', d2 && d2.why === 'finished' && d2.result === 'lost' && !(await p.evaluate(() => GMQBattleOwn.inProgress({ foe: 'Chief Nok' }))), JSON.stringify(d2).slice(0, 200));
    } catch (e) { want(name + ': the test ran to the end', false, e && e.stack); }
    await ctx.close();
  }
  want('no error on any page', !errs.length, errs.join(' | '));
  await b.close();
  console.log(bad.length ? 'FAILED: ' + bad.join('; ') : 'ALL OK');
  process.exit(bad.length ? 1 : 0);
})();

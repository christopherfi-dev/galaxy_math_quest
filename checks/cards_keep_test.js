// Cards are kept after Play again and Start again (version 106).
//   [Source: Marc, 2026-11-28: "They should be able to keep the cards so they get when they go through the KIS space station quest."]
//   [Proposal, the main thread's picks] Start again keeps the cards, the credits and the practice battle count; a station task played
//   again after Start again gives no second card, and says its card is already in the card book; only the Teacher's Start again offers
//   "For a new cadet: clear the cards too" (two taps), which starts a new cadet with no cards.
// Run: node checks/cards_keep_test.js
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
  for (const [name, w, h] of [['ipad', 1180, 745], ['phone', 390, 760]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { __set('gmq-test-set', '1'); ['gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(500);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); };
    try {
      await p.waitForFunction(() => typeof S !== 'undefined' && S && S.packSeed, null, { timeout: 15000 });      /* the game makes the child's pack seed a moment after it opens (cardsStart) */
      await p.evaluate(() => { skipIntro(); S.storyTold = true; save(); });
      // three station tasks give three cards from the starter pack
      const ids = await p.evaluate(() => TASKS.slice(0, 3).map(t => t[0]));
      const got1 = await p.evaluate(ids => ids.map(id => { S.done[id] = true; return stationCard(id); }), ids);
      ok(got1.every(Boolean), 'three station tasks give three cards: ' + got1);
      const before = await p.evaluate(() => ({ n: S.cards.length, ids: S.cards.map(c => c.id).join(','), seed: S.packSeed }));
      ok(before.n === 3, 'three cards: ' + before.n);
      await p.evaluate(() => { S.q4 = 5; S.bat = { used: 1, bought: 0 }; save(); });
      // Play again (the Mission report's button): asks, keeps the cards
      await p.evaluate(() => { S.mode = 'space'; S.at = 'station'; S.ended = true; save(); showEnding(); }); await p.waitForTimeout(200);
      await p.locator('#again').click(); await p.waitForTimeout(150);
      const ask = await p.locator('#report').innerText();
      ok(/Are you sure\? You will lose your ship and your planets\. Your cards stay with you\./.test(ask), 'Play again says the cards stay: ' + ask.slice(0, 160));
      ok(!(await p.locator('#report [data-all]').count()), 'Play again offers no "clear the cards too"');
      await p.locator('[data-yes]').click(); await p.waitForTimeout(400);
      const after = await p.evaluate(() => ({ n: S.cards.length, ids: S.cards.map(c => c.id).join(','), seed: S.packSeed, q4: S.q4 || 0, left: batLeft(), done: Object.keys(S.done || {}).length, mode: S.mode }));
      ok(after.n === before.n && after.ids === before.ids, 'the same cards after Play again');
      ok(after.seed === before.seed, 'the same starter-pack seed');
      ok(after.q4 === 5, 'the credits stay: ' + after.q4); ok(after.left === 2, 'the battle count stays (2 left): ' + after.left);
      ok(after.done === 0 && after.mode !== 'space', 'the game itself starts again');
      // the same station task played again: no second card, and the words say why
      const again = await p.evaluate(id => { S.done[id] = true; return stationCard(id); }, ids[0]);
      ok(again === false && (await p.evaluate(() => S.cards.length)) === 3, 'a task played again gives no second card');
      const fresh = await p.evaluate(id => { S.done[id] = true; return stationCard(id); }, (await p.evaluate(() => TASKS[5][0])));
      ok(fresh === true && (await p.evaluate(() => S.cards.length)) === 4, 'a task never done before still gives its card');
      ok(await p.evaluate(() => S.cards[S.cards.length - 1].task === TASKS[5][0]), 'a new station card remembers its task');
      // the words after a task played again (taskWon's sentence)
      const words = await p.evaluate(id => { taskWon(id, 'a test', 1, 0, 'Done.'); const all = lines.map(l => l.text || '').join(' | '); return all.slice(-400); }, ids[1]);
      ok(/Its card is already in your card book\./.test(words) && !/Done\. You earn a card\./.test(words), 'the words for a task played again: ' + words.slice(-160));
      ok((await p.evaluate(() => S.cards.length)) === 4, 'and still no second card');
      // the Teacher's Start again: a third button, two taps, a new cadet
      await p.evaluate(() => { $('report').hidden = true; menuOpen && menuOpen('teacher'); }); await p.waitForTimeout(200);
      await p.evaluate(() => { const r = $('reset'); r.closest('[hidden]') && (r.closest('[hidden]').hidden = false); r.hidden = false; });
      await p.evaluate(() => $('reset').click()); await p.waitForTimeout(150);
      ok(await p.evaluate(() => !!document.querySelector('[data-all]')), 'the Teacher\'s Start again offers "clear the cards too"');
      await p.evaluate(() => document.querySelector('[data-all]').click()); await p.waitForTimeout(100);
      ok(await p.evaluate(() => S.cards.length === 4 && /Tap again/.test(document.querySelector('[data-all]').textContent)), 'one tap only asks again');
      await p.evaluate(() => document.querySelector('[data-all]').click()); await p.waitForTimeout(400);
      ok(await p.evaluate(() => S.cards.length === 0 && !S.q4 && batLeft() === 3), 'two taps: a new cadet, no cards, no credits, 3 battles');
      // closing and opening the game keeps a kept card book
      await p.evaluate(() => { S.done[TASKS[0][0]] = true; stationCard(TASKS[0][0]); save(); restart(); }); await p.reload(); await p.waitForTimeout(600);
      ok(await p.evaluate(() => S.cards.length === 1), 'after Start again and a reload, the card is still there');
    } catch (e) { bad.push(`${name}: stopped: ${String(e.message).split('\n')[0]}`); }
    await ctx.close(); }
  await b.close(); if (errs.length) bad.push('script errors: ' + [...new Set(errs)].slice(0, 5).join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Cards kept after Start again: every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

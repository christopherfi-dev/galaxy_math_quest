// Version 111: the practice deck at the Launch Bay's training screen.
//   [Source: Marc, 29 November: "a practice one with like 20 cards one spy, one station guard, two epic and four rare, the rest common cards.
//    All engine parts are standard. They have the same card[s] ... practice ... before they have any cards"; the battle thread built it in
//    GMQBattleOwn (open(..., { deck: 'practice' })).]
//   [Proposal, the main thread] The training screen offers "The practice deck" and "My own cards"; each battle uses one from the same count;
//   one battle at a time (a half-finished one is finished first); the ship's log names the deck.
//   Checked at iPad sideways, iPad upright and a phone: both buttons; the practice deck's words; 20 cards in "Look at my deck"; both ships with
//   the same 20 cards and five Standard parts; leave half-way: only "Finish my battle" (the practice one), and the own-cards battle untouched;
//   reload; finish: counted once; the log says "the practice deck".
// Run: node checks/practice_deck_wired_test.js
const { chromium } = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
(async () => {
  const ROOT = path.resolve(__dirname, '..'), srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.js$/.test(f) ? 'text/javascript' : /\.json$/.test(f) ? 'application/json' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(res => srv.listen(0, '127.0.0.1', res));
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = `http://127.0.0.1:${srv.address().port}/prototypes/kis_station_sketch.html`;
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { __set('gmq-test-set', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(500);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${String(got).slice(0, 240)}"`); };
    const fr = p.frameLocator('#gmqbattle iframe'), inner = fn => p.frames().find(x => x !== p.mainFrame() && /srcdoc/.test(x.url())).evaluate(fn);
    const toy = () => p.evaluate(() => $('toy').hidden ? '' : $('toy').innerText.replace(/\s+/g, ' '));
    const shot = async n => { if (out) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, `practice_deck_${name}_${n}.png`) }); } };
    const panel = async () => { await p.evaluate(() => { closeToy(); batPanel(); }); await p.waitForTimeout(150); };
    const opened = () => p.waitForFunction(() => GMQBattleOwn.isOpen() && widget && widget.kind === 'cardbattle' && document.querySelector('#gmqbattle iframe') && document.querySelector('#gmqbattle iframe').contentWindow.GMQB, null, { timeout: 15000 });
    const closed = () => p.waitForFunction(() => !document.getElementById('gmqbattle') && !widget, null, { timeout: 15000 });
    const bat = () => p.evaluate(() => ({ used: (S.bat || {}).used || 0, left: batLeft(), own: GMQBattleOwn.inProgress(), pr: GMQBattleOwn.inProgress({ deck: 'practice' }) }));
    try {
      await p.evaluate(() => { skipIntro(); S.storyTold = true; TASKS.forEach(t => { S.done[t[0]] = true; stationCard(t[0]); }); S.parts = PARTS.slice(); S.mode = 'station'; S.room = 'launch'; save(); });
      await p.waitForFunction(() => S.packSeed > 0, null, { timeout: 5000 });
      await panel(); let t = await toy();
      expect(t, /Battle with the practice deck, the same 20 cards for everyone, or with your own cards\./, 'the training screen names both');
      ok(await p.locator('#trypr').count() === 1 && await p.locator('#try').count() === 1, 'two buttons: the practice deck and my own cards');
      expect(await p.locator('#trypr').textContent(), /^The practice deck$/, 'the practice button'); expect(await p.locator('#try').textContent(), /^My own cards$/, 'the own-cards button'); await shot('1_screen');
      await p.locator('#trypr').click(); await opened(); await fr.locator('#ownsetup.open').waitFor({ timeout: 15000 });
      expect(await fr.locator('#odeck').textContent(), /The practice deck: the same 20 cards for everyone\./, 'the practice deck\'s words'); await shot('2_start');
      await fr.locator('#olook').tap(); await fr.locator('#odeckv.open').waitFor({ timeout: 5000 });
      ok(await fr.locator('#odeckv #ogrid .dc').count() === 20, '"Look at my deck" shows 20 cards: ' + await fr.locator('#odeckv #ogrid .dc').count());
      await fr.locator('#oclose').tap(); await fr.locator('#ownsetup.open').waitFor({ timeout: 5000 });
      await fr.locator('#ogo').click(); await fr.locator('.hc.mine').first().waitFor({ timeout: 15000 });
      const st = await inner(() => { const S = GMQB.U.S, ids = P => P.hand.concat(P.deck).slice().sort().join(','); return { same: ids(S.P[0]) === ids(S.P[1]), n: S.P[0].hand.length + S.P[0].deck.length, kinds: S.P.map(P => P.parts.map(q => q.kind || '').join(',')) }; });
      ok(st.same && st.n === 20, 'both ships have the same 20 cards: ' + JSON.stringify(st));
      ok(st.kinds.every(k => /^(standard,){4}standard$/i.test(k)), 'both ships have five Standard parts: ' + JSON.stringify(st.kinds)); await shot('3_battle');
      // leave half-way: it is saved; the screen offers only its "Finish my battle"; the own-cards battle is untouched
      await fr.locator('#bnew').click(); await closed(); let n = await bat();
      ok(n.used === 0 && !!n.pr && !n.own, 'left half-way: not counted; the practice battle saved apart: ' + JSON.stringify(n));
      await p.reload(); await p.waitForTimeout(600); await panel(); t = await toy();
      expect(t, /Your last battle is not finished\./, 'after a reload: the half-finished battle'); ok(await p.locator('#trypr').count() === 1 && await p.locator('#try').count() === 0, 'only its "Finish my battle"');
      expect(await p.locator('#trypr').textContent(), /^Finish my battle$/, 'its words'); await shot('4_unfinished');
      ok(await p.evaluate(() => { batGo('own'); return !GMQBattleOwn.isOpen(); }), 'one battle at a time: the own-cards battle does not open meanwhile');
      await panel(); await p.locator('#trypr').click(); await opened(); await fr.locator('#stage').waitFor({ timeout: 15000 });
      await inner(() => { const S = GMQB.U.S; S.P[1].parts.forEach(q => { q.hp = 0; }); S.over = { winner: 0, why: 'All five enemy parts are at 0. You win.' }; GMQB.U.anim = false; GMQB.endRound(); });
      await fr.locator('#goback').waitFor({ timeout: 25000 }); await fr.locator('#goback').click(); await closed(); n = await bat();
      ok(n.used === 1 && n.left === 2 && !n.pr, 'finished: counted once, 2 left: ' + JSON.stringify(n));
      ok(await p.evaluate(() => { const l = S.log[S.log.length - 1]; return l.what === 'Practice battle' && l.skill === 'A battle with the practice deck'; }), 'the ship\'s log names the practice deck');
      await panel(); await p.locator('#try').click(); await opened(); await fr.locator('#ownsetup.open').waitFor({ timeout: 15000 });
      expect(await fr.locator('#odeck').textContent(), /^Your deck: 1[5-9] cards, shuffled\./, 'my own cards still open the own-cards battle');
      await fr.locator('#oback').click(); await closed();
    } catch (e) { bad.push(`${name}: stopped: ${String(e.message).split('\n')[0]}`); }
    await ctx.close(); }
  await b.close(); srv.close(); if (errs.length) bad.push('script errors: ' + [...new Set(errs)].slice(0, 4).join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'The practice deck at the Launch Bay: every check passed, on three screens.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

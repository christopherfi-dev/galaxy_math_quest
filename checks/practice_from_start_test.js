// Version 112: the practice deck from the start [Source: Marc, 29 November, decision 4: "playable from the start (before the 15 station tasks), from the same count of battles"].
// A new cadet, 0 station tasks, at iPad sideways, iPad upright and phone:
//   - the Launch Bay door is open: "go launch bay" walks there (it used to need the Navigation part)
//   - the launch console still says the ship cannot fly
//   - the training screen offers the practice deck only, and says when own cards come
//   - the practice deck opens, a battle ends (the page's own end), it counts once, and the cadet is back in the Launch Bay with 2 left
//   - a child who closes the game and opens it again still has 2 left
// Run: node checks/practice_from_start_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
(async () => {
  const ROOT = path.resolve(__dirname, '..'), srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(res => srv.listen(0, '127.0.0.1', res));
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = `http://127.0.0.1:${srv.address().port}/prototypes/kis_station_sketch.html`;
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { __set('gmq-test-set', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(500);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${String(got).slice(0, 300)}"`); };
    const last = () => p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
    const toy = () => p.evaluate(() => $('toy').hidden ? '' : $('toy').innerText.replace(/\s+/g, ' '));
    const shot = async n => { if (out) { await p.waitForTimeout(350); await p.screenshot({ path: path.join(out, `start112_${name}_${n}.png`) }); } };
    const cmd = async t => { await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); await p.waitForFunction(() => !P.route.length && !P.then, null, { timeout: 20000 }); };
    const fr = p.frameLocator('#gmqbattle iframe');
    const inner = async fn => { const f = p.frames().find(x => x !== p.mainFrame() && /srcdoc/.test(x.url())); return f.evaluate(fn); };
    try {
      await p.evaluate(() => { skipIntro(); S.storyTold = true; save(); });
      ok(await p.evaluate(() => parseFloat(($('t_ver').textContent.match(/\d+(\.\d+)?/) || ['0'])[0]) >= 112 && tasksDone() === 0 && !S.parts.length), 'a new cadet on version 112 or later');
      await cmd('go launch bay'); expect(await last(), /You walk to the Launch Bay\./, '"go launch bay" with no parts');
      ok(await p.evaluate(() => S.room === 'launch'), 'the cadet is in the Launch Bay'); await shot('1_bay');
      await cmd('use console'); expect(await last(), /The ship cannot fly yet\. It still needs: /, 'the launch console still needs every part');
      await cmd('use screen'); const t = await toy();
      expect(t, /Battle with the practice deck: the same 20 cards for everyone\./, 'the practice deck only');
      expect(t, /You have 3 practice battles left\./, 'three to start');
      expect(t, /Your own cards can battle here when all 15 station tasks are done\. You have 15 tasks left\./, 'when own cards come');
      ok(await p.evaluate(() => !!$('trypr') && !$('try')), 'one deck button'); await shot('2_screen');
      await p.click('#trypr'); await p.waitForFunction(() => GMQBattleOwn.isOpen() && widget && widget.kind === 'cardbattle');
      await p.waitForFunction(() => { const f = document.querySelector('#gmqbattle iframe'); return f && f.contentWindow && f.contentWindow.GMQB; }, null, { timeout: 15000 });
      await fr.locator('#ownsetup.open').waitFor({ timeout: 15000 }); await shot('3_battle_start'); await fr.locator('#ogo').click(); await fr.locator('.hc.mine').first().waitFor({ timeout: 15000 });
      await inner(() => { const S = GMQB.U.S; S.P[1].parts.forEach(q => { q.hp = 0; }); S.over = { winner: 0, why: 'All five enemy parts are at 0. You win.' }; GMQB.U.anim = false; GMQB.endRound(); });
      await fr.locator('#goback').waitFor({ timeout: 25000 }); await fr.locator('#goback').click();
      await p.waitForFunction(() => !document.getElementById('gmqbattle') && !widget, null, { timeout: 15000 });
      expect(await last(), /You are back in the Launch Bay\. You have 2 practice battles left\./, 'back, 2 left');
      ok(await p.evaluate(() => S.log.filter(l => l.what === 'Practice battle').length === 1 && /practice deck/.test(S.log[S.log.length - 1].skill)), 'one log line, naming the practice deck');
      await p.reload(); await p.waitForTimeout(600); ok(await p.evaluate(() => batLeft() === 2), 'closed and opened again: still 2 left');
    } catch (e) { bad.push(name + ': the test stopped: ' + e.message.split('\n')[0]); }
    await ctx.close();
  }
  await b.close(); srv.close();
  if (errs.length) bad.push('page errors: ' + errs.slice(0, 5).join(' | '));
  bad.forEach(x => console.log('FAIL ' + x)); console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

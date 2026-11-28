// Version 108: under the box "Your game is open on another iPad", nothing changes the game.
//   [Source: the server thread, 28 November: the save that is refused carries the iPad's newest game, and the server keeps it as a copy;
//    after that, "anything that still changes the game behind the box (a tap on the picture, a mini-game, a timer)" would be lost
//    when the child taps "Bring it here".]
//   In seven places (the station, space, Voltara, Chronosia, Xylophora, Stardust, Lengthar), at iPad sideways and on a phone:
//   the box is put up (netMoved), then every visible button outside it is tapped, the picture is tapped on a grid, a word is typed,
//   and the game waits 6 seconds. The saved game (S, without its time stamp) must not change, and the box must stay.
//   Also: an asteroid belt under way stops its clock when the box comes (Playwright's clock, 130 seconds on).
//   Known and accepted [Proposal]: a practice battle already open stays open above the box; when it ends, the box comes back.
//   A practice battle wins nothing yet, so only the count of battles used is not kept. Look again when a win gives something.
// Run: node checks/moved_box_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + (process.env.GAME ? path.resolve(process.env.GAME) : path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'));      /* GAME=a copy, to try another game */
const PLACES = ['station', 'space', 'voltara', 'chronosia', 'xylophora', 'stardust', 'lengthar'];
(async () => { const b = await chromium.launch(), bad = [], errs = [];
  const open = async (w, h, hazards, clock) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(hz => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-flyin', 'off'); localStorage.setItem('gmq-words', 'open'); if (hz) localStorage.setItem('gmq-hazards', hz); } catch (e) {} }, hazards || null);
    if (clock) await p.clock.install();
    await p.goto(FILE); await p.waitForTimeout(800); await p.evaluate(() => { skipIntro(); S.storyTold = true; S.q4 = 6; save(); }); return { ctx, p }; };
  const snap = p => p.evaluate(() => { const c = JSON.parse(JSON.stringify(S)); delete c.t; return JSON.stringify(c); });
  const diff = (p, base) => p.evaluate(b => { const a = JSON.parse(b), c = JSON.parse(JSON.stringify(S)); delete c.t; return Object.keys(c).filter(k => JSON.stringify(a[k]) !== JSON.stringify(c[k])).join(', '); }, base);
  for (const place of PLACES) for (const [w, h, size] of [[1180, 745, 'iPad'], [390, 760, 'phone']]) {
    const { ctx, p } = await open(w, h); const name = `${place}, ${size}`;
    try {
      await p.evaluate(pl => { if (pl !== 'station') act('teacher ' + pl); }, place); await p.waitForTimeout(1500);
      await p.evaluate(() => { closeToy(); netMoved(); }); await p.waitForTimeout(300);
      const base = await snap(p);
      const n = await p.evaluate(() => { const els = [...document.querySelectorAll('button, [role=button], a, summary, .chip, input[type=checkbox]')].filter(e => { const r = e.getBoundingClientRect(), st = getComputedStyle(e); return r.width > 2 && r.height > 2 && st.visibility !== 'hidden' && st.display !== 'none' && !e.closest('#toy'); }); els.forEach((e, i) => e.setAttribute('data-mv', i)); return els.length; });
      for (let i = 0; i < n; i++) { const loc = p.locator(`[data-mv="${i}"]`); if (!(await loc.count())) continue;
        const label = await loc.evaluate(e => (e.id ? '#' + e.id + ' ' : '') + (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30));
        try { await loc.click({ timeout: 800, force: true }); } catch (e) { continue; } await p.waitForTimeout(200);
        if ((await snap(p)) !== base) bad.push(`${name}: tapping "${label}" changed the game: ${await diff(p, base)}`);
        if (!(await p.evaluate(() => widget && widget.kind === 'moved'))) { bad.push(`${name}: tapping "${label}" took the box away`); await p.evaluate(() => { closeToy(); netMoved(); }); } }
      const r = await p.evaluate(() => { const q = cv.getBoundingClientRect(); return [q.left, q.top, q.width, q.height]; });
      for (let gx = 1; gx < 6; gx++) for (let gy = 1; gy < 5; gy++) { await p.mouse.click(r[0] + r[2] * gx / 6, r[1] + r[3] * gy / 5); await p.waitForTimeout(50); }
      await p.evaluate(pl => { act('look'); act('north'); act('take all'); act(pl === 'station' ? 'teacher space' : 'teacher station'); }, place); await p.waitForTimeout(6000);      /* the last one changes the game for sure, if the guard lets it through */
      if ((await snap(p)) !== base) bad.push(`${name}: taps on the picture, typed words or 6 seconds changed the game: ${await diff(p, base)}`);
      if (!(await p.evaluate(() => widget && widget.kind === 'moved' && !$('toy').hidden && /open on another iPad/.test($('toy').textContent)))) bad.push(`${name}: the box is gone`);
      if (await p.evaluate(() => $('netstate').textContent !== 'not saving here')) bad.push(`${name}: the bar does not say "not saving here"`);
    } catch (e) { bad.push(`${name}: stopped: ${String(e.message).split('\n')[0]}`); }
    await ctx.close(); }
  { const { ctx, p } = await open(1180, 745, null, true);      /* a belt under way: its clock stops with the box */
    try { await p.evaluate(() => { act('teacher space'); }); await p.waitForTimeout(500);
      await p.evaluate(() => { S.vFirst = false; S.at = 'station'; SP.to = null; flyTo('numerix', say); }); await p.waitForTimeout(200);
      if (!(await p.evaluate(() => widget && widget.kind === 'haz'))) bad.push('belt: no belt opened');
      await p.evaluate(() => hazGo()); await p.waitForTimeout(200); await p.evaluate(() => netMoved()); const base = await snap(p);
      await p.clock.fastForward(130000); await p.waitForTimeout(500);
      if ((await snap(p)) !== base) bad.push('belt: the belt\'s clock changed the game behind the box: ' + await diff(p, base));
      if (!(await p.evaluate(() => widget && widget.kind === 'moved'))) bad.push('belt: the box is gone after 130 seconds');
    } catch (e) { bad.push(`belt: stopped: ${String(e.message).split('\n')[0]}`); }
    await ctx.close(); }
  await b.close(); if (errs.length) bad.push('page errors: ' + [...new Set(errs)].slice(0, 4).join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Under "Your game is open on another iPad", nothing changes the game: 7 places, 2 sizes, every button, the picture, typed words, timers, a belt\'s clock.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

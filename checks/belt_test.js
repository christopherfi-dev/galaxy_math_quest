// The asteroid belt (version 107), played as a child would, at iPad sideways (1180 × 745), iPad upright (820 × 1180) and a phone (390 × 844).
// [Source: Marc, 28 November: no way round the belt; 10 questions each trip, tracked, at the level the child is ready for; two minutes; fail, and the
//  ship does not reach the planet; Voltara easier, simple adding; each belt worth ¼ of a credit.]
// [Proposal, the main thread's picks: pushed back to where it set off; two fails in a row on one trip make the next try easier; home is always clear.]
//   - launch, then tap Galaxy Numerix: the belt fills the picture; the story comes first (the first time only); no "Fly around it"
//   - the questions are read from the page and typed on the number pad; a wrong answer first; the desk holds only the question, the box and Turn back
//   - the way to Voltara asks only adding within 20; ten answers: through, ¼ credit, a rare card for a first pass, the ship flies on and arrives
//   - two passes at the child's level move up a level; two fails in a row move down, and the next try says it is easier
//   - the time runs out (the real 120 seconds, run forward with Playwright's clock: page.clock.install() before the page loads, then
//     page.clock.fastForward(121000) inside the belt): the rocks close in, the ship is pushed back, no credit
//   - a child at level 6 flying to Galaxy Numerix meets only adding within 20 ("the belt ... is thin"), and it moves no level
//   - flying home to the KIS Station meets no belt
//   - the game closed inside a belt opens where the ship set off, with no belt open; closed just after getting through, it opens at the galaxy
//   - Turn back before Go records nothing; "practice" opens a practice run; the Teacher switch off gives a plain flight
//   - a game saved before version 107 (addition hazards to level 3, no belt record) starts the belt at level 3
// Pictures: node checks/belt_test.js [folder]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
  const solve = t => { const m = String(t).match(/(\d+) ([+−×÷]) (\d+) =/); if (!m) return null; const a = +m[1], c = +m[3]; return { a, c, op: m[2], ans: m[2] === '+' ? a + c : m[2] === '−' ? a - c : m[2] === '×' ? a * c : a / c }; };
  for (const [name, w, h] of [['side', 1180, 745], ['up', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.clock.install();      /* time still flows; fastForward jumps it */
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { __set('gmq-test-set', '1'); ['gmq-cards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-hazards', 'on'); __set('gmq-words', 'open'); } } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(400);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${String(got).slice(0, 300)}"`); };
    const last = () => p.evaluate(() => lines[lines.length - 1].text || ''), say = async t => { await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); await p.waitForTimeout(250); return last(); };
    const shot = async n => { if (out) await p.screenshot({ path: path.join(out, `belt_${name}_${n}.png`) }); };
    const toyText = () => p.evaluate(() => $('toy').hidden ? '' : $('toy').innerText.replace(/\s+/g, ' ').trim());
    const arrive = async () => { for (let i = 0; i < 150; i++) { if (await p.evaluate(() => !SP.to && !!S.at && !widget)) return true; await p.waitForTimeout(100); } bad.push(name + ': the ship never arrived'); return false; };
    const settle = async () => { for (let i = 0; i < 40; i++) { if (await p.evaluate(() => !widget)) return; await p.waitForTimeout(100); } bad.push(name + ': the belt never closed'); };
    const key = d => p.tap(`#padkeys button[data-k="${d}"]`);
    const typeIn = async s => { for (const d of s) await key(d); await p.waitForTimeout(60); };
    const answer = async (wrongFirst) => { const q = solve(await p.textContent('#hzt')); if (!q) { bad.push(name + ': no question on the desk'); return null; } const a = String(q.ans);
      if (wrongFirst) { let wr = String(q.ans + 1); if (wr.length !== a.length) wr = String(q.ans - 1); await typeIn(wr); }
      await typeIn(a); return q; };
    const go = async () => { await p.tap('#hzgo'); await p.waitForTimeout(200); };
    const playAll = async (from) => { const qs = []; for (let i = from || 0; i < 10; i++) qs.push(await answer(false)); return qs; };
    const tapGalaxy = async id => { const pt = await p.evaluate(id => { const r = cv.getBoundingClientRect(); return [r.left + GAL[id].x * vw, r.top + GAL[id].y * vh]; }, id); await p.touchscreen.tap(pt[0], pt[1]); await p.waitForTimeout(300); };
    const st = () => p.evaluate(() => ({ at: S.at, to: SP.to, q4: S.q4 || 0, cards: S.cards.length, lastCard: (S.cards[S.cards.length - 1] || {}).r, b: JSON.parse(JSON.stringify(S.belt || null)), w: widget ? { kind: widget.kind, lvl: widget.lvl, dest: widget.dest, from: widget.from } : null, log: S.log[S.log.length - 1] }));
    try {
      // ---- a cadet who has fitted the five parts launches from the Launch Bay
      await p.evaluate(() => { skipIntro(); S.storyTold = true; PARTS.forEach(pt => tasksOf(pt).forEach(t => { S.done[t[0]] = true; })); S.parts = PARTS.slice(); tidy(); S.mode = 'station'; S.room = 'launch'; S.x = 30; S.y = 3; P.x = S.x; P.y = S.y; if (S.seen.indexOf('launch') < 0) S.seen.push('launch'); snap = true; save(); });
      await p.waitForTimeout(300); expect(await say('launch'), /Lift off/, 'launch'); ok(await p.evaluate(() => S.mode === 'space' && S.at === 'station' && !!S.vFirst), 'in space at the station, Voltara first');
      ok(await p.evaluate(() => $('hazOn').checked && /For the teacher/.test($('hazOn').parentNode.textContent)), 'the Teacher switch is on and says it is for the teacher');

      // ---- trip 1: the station to Galaxy Numerix (the way to Voltara)
      await tapGalaxy('numerix'); let s = await st();
      ok(s.w && s.w.kind === 'haz' && s.w.lvl === 1 && s.w.dest === 'numerix' && s.w.from === 'station' && !s.to && s.at === 'station', 'tapping Numerix opens the belt; the ship waits: ' + JSON.stringify(s.w));
      expect(await last(), /^You set off for Galaxy Numerix\. An asteroid belt is in the way!$/, 'the words when the belt is met');
      let t = await toyText(); expect(t, /^☄️ ASTEROID BELT · LEVEL 1 The way to Galaxy Numerix An asteroid belt rings every galaxy, all the way round\. The only way in is through it\. Ten right answers take your ship through\. The rocks close in, so you have 2 minutes\. Go! Show me a quick way Turn back$/, 'the first screen, word for word: [144] no quick way before the first try');
      await p.click('#hzshow'); t = await toyText(); expect(t, /2 minutes\. A quick way: Start at the bigger number\. Count on\. 6 \+ 3: say 6, then 7, 8, 9\. So 6 \+ 3 = 9\. Go! Turn back$/, '[144] "Show me a quick way" shows it');
      ok(!/around/i.test(t), 'no way round the belt'); expect(await p.textContent('#place'), /^Asteroid Belt$/, 'the place name');
      ok(await p.evaluate(() => $('stageview').hidden), 'nothing covers the picture of the belt'); await shot('1_first');
      await go(); ok(await p.evaluate(() => !$('pad').hidden && $('ans').getAttribute('inputmode') === 'none'), 'the number pad is up, with no full keyboard');
      { const v = await p.evaluate(() => { const r = $('hzq').getBoundingClientRect(), pr = $('pad').getBoundingClientRect(), ar = $('ans').getBoundingClientRect(); return { inView: r.top >= 0 && r.bottom <= innerHeight, clear: pr.left >= ar.right || pr.top >= ar.bottom || pr.bottom <= ar.top || pr.right <= ar.left }; }); ok(v.inView, 'the question is in view'); ok(v.clear, 'the number pad covers the answer box'); }
      t = await toyText(); expect(t, /^☄️ ASTEROID BELT · 1 OF 10 \d+ \+ \d+ = Turn back$/, 'the desk holds only the question, the box and Turn back');
      const q0 = await answer(true); ok(await p.evaluate(() => widget.miss === 1 && widget.i === 1), 'a wrong answer counts one slip; the right one moves on');
      const sx0 = await p.evaluate(() => widget.sx); await answer(false); await answer(false); await p.waitForTimeout(600);
      t = await toyText(); expect(t, /^☄️ ASTEROID BELT · 4 OF 10 \d+ \+ \d+ = Turn back$/, 'after three answers: still only the question'); ok(!/\b(total|so far|left)\b/i.test(t), 'no running total on the desk');
      ok(await p.evaluate(x => widget.sx > x + 20, sx0), 'the ship moves forward in the picture'); await shot('2_run');
      const qsV = await p.evaluate(() => widget.qs.map(q => [q.op, q.ans])); ok(qsV.every(q => q[0] === '+' && q[1] <= 20), 'the way to Voltara asks only adding within 20: ' + JSON.stringify(qsV));
      await playAll(3); ok(await p.evaluate(() => widget && widget.done && widget.done.ok && $('msg').textContent === 'Through!'), 'ten answers: Through!'); await p.waitForTimeout(500); await shot('3_through');
      await settle(); expect(await last(), /^Through the asteroid belt, in \d+ seconds! You earn a rare card\. You earn ¼ of a credit \(0\.25\)\. You have ¼ credit\. You fly on to Galaxy Numerix\.$/, 'getting through');
      s = await st(); ok(s.q4 === 1 && s.lastCard === 'rare' && s.cards === 1, '¼ credit and a rare card: ' + JSON.stringify([s.q4, s.cards, s.lastCard]));
      ok(s.b.lvl === 1 && s.b.up === 1 && s.b.pass[1] === 1 && s.b.told === 1 && s.to === 'numerix', 'the record after a pass: ' + JSON.stringify(s.b));
      expect(s.log.what + ' | ' + s.log.result, /^Asteroid belt, level 1: to Galaxy Numerix \| through: 10 answers in \d+ s \(limit 120 s\), 1 slip, slowest: \d+ \+ \d+$/, 'the log line');
      ok(await p.evaluate(() => S.ev.length === 11 && S.ev.every(r => r[1] === 'NUM.FACT.1' && r[2] === 'asteroid belt')), 'eleven answers kept as practice evidence');
      await arrive(); ok(await p.evaluate(() => S.at === 'numerix' && !S.fly), 'arrived at Galaxy Numerix');
      expect(await say('land'), /Rainbow skies/, 'land on Voltara'); expect(await say('fly'), /You lift off/, 'lift off again');

      // ---- trip 2: Numerix to Metrica, at the child's own level 1: the second pass moves up; the story is not told again
      expect(await say('fly to metrica'), /An asteroid belt is in the way/, 'the next flight meets the belt'); t = await toyText();
      ok(!/rings every galaxy/.test(t) && /LEVEL 1/.test(t), 'the story is told only once: ' + t.slice(0, 120));
      await go(); await playAll(); await settle(); expect(await last(), /^Through the asteroid belt, in \d+ seconds!( A new best!)? You are ready for level 2: add within 20\. You earn ¼ of a credit \(0\.25\)\. You have ½ credit\. You fly on to Galaxy Metrica\.$/, 'two passes: up a level');
      s = await st(); ok(s.b.lvl === 2 && s.b.up === 0 && s.q4 === 2 && s.cards === 1, 'level 2, ½ credit, no second card for level 1: ' + JSON.stringify([s.b, s.q4, s.cards])); await arrive();

      // ---- trip 3 and 4: Metrica to Databa at level 2; the time runs out twice
      expect(await say('fly to databa'), /An asteroid belt is in the way/, 'Metrica to Databa'); ok((await toyText()).indexOf('LEVEL 2') > 0, 'level 2 on the first screen');
      await go(); await answer(false); await p.clock.fastForward(121000); await p.waitForTimeout(250);
      ok(await p.evaluate(() => widget && widget.done && !widget.done.ok && $('msg').textContent === 'The rocks close in!'), 'two minutes: the rocks close in'); await shot('4_closed');
      await settle(); expect(await last(), /^The rocks close in\. Your ship is pushed back to Galaxy Metrica\. You got 1 of 10\. Remember: make ten first\.$/, 'pushed back');
      s = await st(); ok(s.at === 'metrica' && !s.to && s.q4 === 2 && s.b.down === 1 && s.b.lvl === 2 && s.b.trip && s.b.trip.k === 'metrica>databa' && s.b.trip.f === 1, 'after a fail: still at Metrica, no credit: ' + JSON.stringify(s)); await shot('5_pushed');
      expect(s.log.result, /^not yet: 1 of 10 in 12\d s \(limit 120 s\), 0 slips/, 'the log line for a fail');
      await say('fly to databa'); await go(); await p.clock.fastForward(121000); await p.waitForTimeout(250); await settle();
      expect(await last(), /^The rocks close in\. Your ship is pushed back to Galaxy Metrica\. You got 0 of 10\. Remember: make ten first\. Next try, the questions are a step easier\.$/, 'two fails: the next try is easier');
      s = await st(); ok(s.b.lvl === 1 && s.b.down === 0 && s.at === 'metrica', 'two fails in a row: down to level 1: ' + JSON.stringify(s.b));
      await say('fly to databa'); t = await toyText(); expect(t, /LEVEL 1 The way to Galaxy Databa This try is one step easier\./, 'the next try says it is easier');
      await p.tap('#leave'); await p.waitForTimeout(250); expect(await last(), /^You turn back\. Your ship waits at Galaxy Metrica\.$/, 'Turn back before Go');
      s = await st(); ok(!s.w && s.at === 'metrica' && s.b.tries[1] === 2, 'Turn back before Go records nothing: ' + JSON.stringify(s.b.tries));

      // ---- a child at level 6 on the way to Voltara meets only adding within 20; it moves no level
      await p.evaluate(() => { S.belt.lvl = 6; S.belt.up = 0; S.belt.down = 0; save(); });      /* shortcut: a child who has climbed to level 6 */
      await say('fly to numerix'); t = await toyText(); expect(t, /LEVEL 2 The way to Galaxy Numerix The belt around Galaxy Numerix is thin\. Its questions are quick ones\./, 'the way to Voltara stays easy');
      await go(); const qsN = await p.evaluate(() => widget.qs.map(q => [q.op, q.ans])); ok(qsN.every(q => q[0] === '+' && q[1] <= 20), 'adding within 20 only: ' + JSON.stringify(qsN));
      await playAll(); await settle(); s = await st(); ok(s.b.lvl === 6 && s.b.up === 0 && s.q4 === 3, 'a belt below the child\'s level moves nothing, and still gives ¼: ' + JSON.stringify([s.b.lvl, s.b.up, s.q4])); await arrive();

      // ---- level 6 away from Voltara: taking away, read from the page
      await say('fly to metrica'); await p.click('#hzshow'); t = await toyText(); expect(t, /LEVEL 6[\s\S]*A quick way: Tens first\. Then ones\. 68 − 23: 60 − 20 = 40\. Then 8 − 3 = 5\. Then 40 \+ 5 = 45\./, 'level 6 first screen');
      await go(); const q6 = await answer(true); ok(q6 && q6.op === '−' && q6.ans >= 10, 'level 6 asks taking away: ' + JSON.stringify(q6)); await shot('6_level6');
      // ---- closed inside the belt: it opens where the ship set off, with nothing stuck
      await p.reload(); await p.waitForTimeout(700); s = await st();
      ok(!s.w && s.at === 'numerix' && !s.to && await p.evaluate(() => $('toy').hidden && S.mode === 'space'), 'closed inside a belt: back at Galaxy Numerix, no belt open: ' + JSON.stringify(s));
      expect(await last(), /^You are in space\. Tap a galaxy to fly there\.$/, 'the first line after opening again'); ok(await p.evaluate(() => Math.abs(SP.x - GAL.numerix.x) < .1 && Math.abs(SP.y - GAL.numerix.y) < .1), 'the ship is drawn at Galaxy Numerix');
      expect(await say('fly to metrica'), /An asteroid belt is in the way/, 'the belt opens again after a reload');
      // ---- closed in the moment after getting through: it opens at the galaxy, and the quarter is counted once
      await go(); const q4a = await p.evaluate(() => S.q4); await playAll(); await p.waitForTimeout(150); await p.reload(); await p.waitForTimeout(700); s = await st();
      ok(s.at === 'metrica' && !s.w && s.q4 === q4a + 1, 'closed just after getting through: at Metrica, ¼ counted once: ' + JSON.stringify([s.at, s.q4, q4a]));

      // ---- home is always clear
      expect(await say('fly to station'), /^You fly to the KIS Station\. The station keeps the way home clear of rocks\.$/, 'flying home: no belt'); ok(await p.evaluate(() => !widget && SP.to === 'station'), 'no belt on the way home'); await arrive();
      expect(await say('dock'), /You dock at the KIS Station/, 'dock at home');
      await p.evaluate(() => { tidy(); S.mode = 'station'; S.room = 'launch'; S.x = 30; S.y = 3; P.x = S.x; P.y = S.y; snap = true; save(); }); await p.waitForTimeout(200); expect(await say('launch'), /Lift off/, 'launch again');
      // ---- closed on the way, after the belt: the ship arrives
      await say('fly to metrica'); await go(); await playAll(); await settle(); ok(await p.evaluate(() => SP.to === 'metrica' && S.at === null && S.fly === 'metrica'), 'on the way to Metrica');
      await p.reload(); await p.waitForTimeout(700); ok(await p.evaluate(() => S.at === 'metrica' && !SP.to && !S.fly && Math.abs(SP.x - GAL.metrica.x) < .1), 'closed on the way: it opens at Metrica');
      expect(await say('fly to station'), /^You fly to the KIS Station\.$/, 'home again: the line about rocks is said once'); await arrive();

      // ---- practice, and the Teacher's line
      await say('practice'); s = await st(); ok(s.w && s.w.kind === 'haz' && s.w.dest === null && s.w.lvl === s.b.lvl, 'practice opens the child\'s own level'); expect(await toyText(), /A practice run/, 'a practice run');
      await p.tap('#leave'); await p.waitForTimeout(200); expect(await last(), /^You leave the practice run\.$/, 'leaving a practice run');
      await p.evaluate(() => { menuOpen('teacher'); document.querySelectorAll('details').forEach(d => { d.open = true; }); beltNow(); }); await p.waitForTimeout(150);
      expect(await p.textContent('#beltNow'), /^This cadet: level 7 of 14 \(take away 2-digit numbers, with regrouping\)\. Passes at this level: \d of 2 to move up\. Fails in a row: \d of 2 to move down\.$/, 'the Teacher\'s line'); await p.evaluate(() => menuOpen(null));
      // ---- the credits panel and the Launch Bay name the belt
      ok(await p.evaluate(() => /Each asteroid belt you get through/.test($('cards').textContent) && /^Get through an asteroid belt in space, or catch a time wisp on Chronosia\.|^Get through an asteroid belt in space\./.test(batEarn())), 'the credits say the belt earns quarters: ' + await p.evaluate(() => batEarn()));

      // ---- the Teacher switch off: a plain flight
      await p.evaluate(() => { const c = $('hazOn'); c.checked = false; c.onchange(); }); expect(await say('fly to databa'), /^You fly to Galaxy Databa\.$/, 'the switch off: a plain flight'); ok(await p.evaluate(() => !widget && getKeep('gmq-hazards') === 'off'), 'off is remembered'); await arrive();
      await p.evaluate(() => { const c = $('hazOn'); c.checked = true; c.onchange(); });
      // ---- a game saved before version 107: addition hazards passed to level 3, no belt record
      await p.evaluate(() => { delete S.belt; S.flu = { lvl: 3, best: { 1: 30, 2: 40 }, tries: { 1: 1, 2: 1 }, pass: { 1: 1, 2: 1 } }; save(); }); await p.reload(); await p.waitForTimeout(700);
      expect(await say('fly to geometrica'), /An asteroid belt is in the way/, 'an older game meets the belt'); expect(await toyText(), /LEVEL 3/, 'an older game starts at its addition level');
      await go(); await playAll(); await settle(); expect(await last(), /You earn a rare card/, 'a first pass at level 3 gives a card'); ok(await p.evaluate(() => S.flu.pass[3] === 1 && S.flu.lvl === 3 && S.belt.pass[3] === 1), 'the old record is kept up too');
      await arrive(); if (name === 'side') await shot('7_after');
    } catch (e) { bad.push(`${name}: stopped: ${String(e.message).split('\n')[0]}`); }
    await ctx.close(); }
  await b.close(); if (errs.length) bad.push('script errors: ' + [...new Set(errs)].slice(0, 5).join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'The asteroid belt: every check passed at three sizes.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

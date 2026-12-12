// Version 143.2 (11 December, the Stardust builder), from the play-as-a-child review (proposals/GMQ_Review_Play_As_A_Child_2026-12-11.md):
//   finding 9: no locked screens of reading before the child can look around (Marc, 1 December).
//     Xylophora: the child lands at once; the three arrival parts come one card at a time in the words box ("Go on"); Hint names the Site Chief.
//     Tamber: the landing line comes in three parts (one card each, "Go on"), never three cards in a row.
//   finding 14: in space, Hint and a word the game does not know give the same answer, by where the ship is.
//   finding 7: a card not yet read comes back after the game is closed and opened again; once read, it does not. Hint always shows its card.
// At iPad sideways, iPad upright and a phone. Run: node checks/arrive_and_cards_test.js [folder for pictures]
const { chromium, devices } = require('playwright'); const path = require('path');
const GAME = 'file://' + (process.env.GAME ? path.resolve(process.env.GAME) : path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html')), SHOTS = process.argv[2];
const SIZES = [['side', { viewport: { width: 1180, height: 745 }, hasTouch: true }], ['up', { viewport: { width: 820, height: 1180 }, hasTouch: true }], ['phone', devices['iPhone 13']]];
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 300) : '')); };
(async () => { const b = await chromium.launch();
  try { for (const [sz, opt] of SIZES) {
    const ctx = await b.newContext(opt), p = await ctx.newPage(); p.on('pageerror', e => errs.push(sz + ': ' + e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  try { __set('gmq-cpaint', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    const fresh = async () => { await p.goto(GAME); await p.waitForTimeout(900); await p.evaluate(() => { skipIntro(); closeToy(); S.cadetAsked = true; S.cadet = 1; S.storyTold = true; try { readOk(true); } catch (e) {} save(); }); };
    const card = () => p.evaluate(() => READ.open ? $('cardtext').innerText : '');
    const okCard = async () => { await p.evaluate(() => { clearTimeout(READ.tm); $('cardok').disabled = false; }); await p.evaluate(() => readOk()); await p.waitForTimeout(450); };
    const goOn = async () => { const h = await p.$('#saynext'); if (h) await h.click(); await p.waitForTimeout(200); };
    const shot = async n => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/1432_${n}_${sz}.png` }); };
    await fresh();
    // ---- finding 9: Xylophora
    await p.evaluate(() => { delete S.xy; goXylophora(); }); await p.waitForTimeout(400);
    ok(await p.evaluate(() => S.mode === 'xylo' && !(widget && widget.kind === 'xintro')), `${sz} Xylophora: the child stands on the planet at once (no arrival screens)`);
    let t = await card(); ok(/^You land on Planet Xylophora\. The ground here is a patchwork of perfect squares/.test(t) && !/shapes|giant/.test(t), `${sz} Xylophora: card 1 is the land, alone`, t); await shot('xylo1');
    await okCard(); ok(await p.evaluate(() => !!$('saynext')), `${sz} Xylophora: "Go on" waits in the words box`);
    ok(await p.evaluate(() => /patchwork/.test($('log').innerText)), `${sz} Xylophora: part 1 stays in the words box`);
    await goOn(); t = await card(); ok(/A giant lies here/.test(t), `${sz} Xylophora: part 2, the giant`, t); await okCard();
    await goOn(); t = await card(); ok(/^Earth is sending families to live here\. Before the rains come they need a Home, a Hospital, a Food Store and a Solar Factory\.$/.test(t.trim()), `${sz} Xylophora: part 3, the families, one card`, t); await okCard();
    await goOn(); t = await card(); ok(/^But there is nothing to build with\. Find the Site Chief at the camp\. Smoke rises from the camp, to the east\.$/.test(t.trim()), `${sz} Xylophora: part 4, the job and where, one card`, t); await okCard();
    ok(await p.evaluate(() => XY().intro === 1), `${sz} Xylophora: told once, kept`);
    await p.evaluate(() => act('hint')); await p.waitForTimeout(200); t = await card(); ok(/Find the Site Chief at the camp/.test(t), `${sz} Xylophora: Hint names the Site Chief before the child meets her`, t); await okCard();
    // a child who walks away after part 1 loses nothing: Hint and the Chief say the job
    await p.evaluate(() => { delete S.xy; goXylophora(); }); await p.waitForTimeout(300); await okCard(); await p.evaluate(() => act('look giant')); await p.waitForTimeout(200); await okCard();
    ok(await p.evaluate(() => !$('saynext')), `${sz} Xylophora: another line clears the waiting parts`);
    ok(/Find the Site Chief/.test(await p.evaluate(() => xHint())), `${sz} Xylophora: ...and Hint still says the job`);
    ok(/Earth is sending families/.test(await p.evaluate(() => xChief())), `${sz} Xylophora: ...and so does the Site Chief`);
    await p.reload(); await p.waitForTimeout(1200); ok(await p.evaluate(() => !(widget && widget.kind === 'xintro')), `${sz} Xylophora: a reload shows no arrival screens`);
    await p.evaluate(() => { try { readOk(true); } catch (e) {} });
    // ---- finding 9: Tamber
    await p.evaluate(() => { delete S.tam; goTamber(); }); await p.waitForTimeout(600);
    t = await card(); ok(/^You land on Tamber, a small moon in Galaxy Metrica\. Here one day lasts for weeks, and this one, the Long Day, is ending\.$/.test(t.trim()), `${sz} Tamber: card 1 is the first two sentences, one card`, t);
    ok(!/of 2|of 3/.test(t), `${sz} Tamber: never several cards in a row`, t); await shot('tamber1'); await okCard();
    const press = async l => { const bs = await p.$$('#toy button, #tallydesk button, button'); for (const h of bs) { if (((await h.innerText()) || '').trim() === l && await h.isVisible()) { await h.click(); await p.waitForTimeout(400); return true; } } return false; };
    ok(await press('Go on'), `${sz} Tamber: "Go on" for the next part`); t = await card(); ok(/The sun hangs low/.test(t), `${sz} Tamber: part 2`, t); await okCard();
    ok(await press('Go on'), `${sz} Tamber: "Go on" again`); t = await card(); ok(/the Oshari, are gone\. What they left still glows\./.test(t), `${sz} Tamber: part 3`, t); await okCard();
    // ---- finding 14: space
    await p.evaluate(() => { goSpace(); }); await p.waitForTimeout(300); await p.evaluate(() => { try { readOk(true); } catch (e) {} });
    for (const at of ['numerix', 'metrica', 'station', 'databa']) {
      const r = await p.evaluate(at => { S.at = at; SP.to = null; const said = []; const o = s => said.push(s); actSpace('hint', o); actSpace('go east', o); actSpace('zorp', o); return said; }, at);
      ok(r.length === 3 && r[0] === r[1] && r[1] === r[2], `${sz} space at ${at}: Hint, "go east" and an unknown word give one answer`, r);
      ok(at !== 'metrica' || /Here row/.test(r[0]), `${sz} space at metrica: it points to the Here row`, r[0]);
      ok(at !== 'station' || /dock/.test(r[0]), `${sz} space at the station: it says dock`, r[0]);
    }
    ok(/on its way/.test(await p.evaluate(() => { SP.to = 'metrica'; const r = spaceHint(); SP.to = null; return r; })), `${sz} space while flying: wait`);
    // ---- finding 7: a card and a reload
    await p.evaluate(() => { goStation(); }); await p.waitForTimeout(300); await p.evaluate(() => { try { readOk(true); } catch (e) {} });
    const line = `A test line for the card, ${sz}. This cadet has never read it before, so it comes up over the picture as a card.`;      /* one card: 30 words at most */
    await p.evaluate(l => say(l), line); await p.waitForTimeout(200); ok((await card()).includes('A test line for the card'), `${sz} cards: a new line opens a card`);
    await p.reload(); await p.waitForTimeout(1500); t = await card(); ok(t.includes('A test line for the card'), `${sz} cards: closed and opened again, the card comes back`, t);
    await okCard(); ok(await p.evaluate(() => /A test line for the card/.test($('log').innerText)), `${sz} cards: and the words box shows its line after OK`, await p.evaluate(() => [$('log').innerText, lines.map(l => l.text)])); await p.reload(); await p.waitForTimeout(1500); ok(!(await card()).includes('A test line for the card'), `${sz} cards: once read, it does not come back`);
    await p.evaluate(() => { try { readOk(true); } catch (e) {} });
    // Hint twice on Voltara: a card both times
    await p.evaluate(() => { goVoltara(); }); await p.waitForTimeout(500); await p.evaluate(() => { try { readOk(true); } catch (e) {} });
    await p.evaluate(() => act('hint')); await p.waitForTimeout(200); const h1 = await card(); await okCard();
    await p.evaluate(() => act('hint')); await p.waitForTimeout(200); const h2 = await card();
    ok(h1 && h2 && h1 === h2, `${sz} Hint twice on Voltara: a card both times`, [h1, h2]); await shot('hint2'); await okCard();
    await p.evaluate(() => act('look tree')); await p.waitForTimeout(150); await okCard(); await p.evaluate(() => act('look tree')); await p.waitForTimeout(150);
    ok(!(await card()), `${sz} a line read before (not Hint) still goes straight to the words box`);
    await ctx.close(); }
  } catch (e) { bad.push('crash: ' + e.stack); }
  await b.close(); const real = errs.filter(e => !/favicon|ResizeObserver/.test(e)); if (real.length) bad.push('page errors: ' + real.slice(0, 5).join(' / '));
  console.log(bad.length ? 'FAIL\n- ' + bad.join('\n- ') + '\nRESULT: FAIL' : 'Arrivals, space and cards (143.2): every check passed, at three sizes.\nRESULT: PASS'); process.exit(bad.length ? 1 : 0); })();

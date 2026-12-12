// Version 125, the story sample (HANDOFF_Story_Sample_2026-12-08.md): the warmth job told as a story, talking with choices, touching things A.
// Played as a child would, at iPad sideways, iPad upright and a phone:
//   A. THE ASK: J2's win keeps the month lines, then A1 and A2 (no list of rooms, no "chart", no "stuck heater"). The thermometers wait.
//   B. CALL MISSION CONTROL, in every J4 state: before the Power Room ("Where's the Power Room?", "Why won't the Stardust start?"); after the
//      close-up (needle, red light, "Everything looks fine", and the lever only once it was pulled); the red light gives A5 and A6 and opens the hunt;
//      the hunt's three; the chart's two; "What now?"; after the power. A choice asked comes again, after the new ones; "Goodbye." ends it.
//      Typed "call" and "radio" open it. The menu never has more than 4 choices and "Goodbye.".
//   C. THE POWER ROOM: the lever looks first and pulls with its own button (A "clunks back down"); the copper machine no longer pulls the lever;
//      the board opens a close-up drawn by the game (12 lights, one red, no names, the same on every seed; the curl of paper while the plan is there);
//      "Look behind the board" finds the plan; after the power the board is J5's.
//   D. THE HUNT: A7 at the first note only; a dial before the chart (A8, in the picture and at Food Storage's heater box); a reload after three
//      notes; the chart wrong (A9), bars that match wrong notes, right (A10); a dial too far (its own line), then right (+ A11); the lever (A12, A14).
//   E. CHIEF NOK: power off, first meeting C1, her choices, "Hello again"; power on (a fresh cadet) C2; met before the lever: A13.
//   F. OLD SAVES from 124.21 (docs/index.html) at four J4 stages, opened in 125: the hunt goes on, nothing asked twice, notes and chart kept.
//   G. EVERY TALLY THING, power off and on: at most two buttons; no generic look; a find button only with a hint in its words; gone once found.
//   H. THE KIS STATION: each pair (thing and item) offers "Use the ... on it?" only while it works; the grate and the old drone offer
//      [v125.1] "Try something from your Bag" at every clear secret (never the item's name); the thing's own verb where it is invited; the locker's "Try the lock", the gap's "Crawl in"; the sign and the locker no longer teach typing;
//      typing works as before.
//   I. THE NEW LINES: none names the maths, says "Tap", "Your job" or "You earn a card"; none gives away the stuck room.
// Run: node checks/story_sample_test.js [folder for pictures]
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OLD = (() => { const f = require('path').join(require('os').tmpdir(), 'gmq_game_124_21.html'); try { require('fs').writeFileSync(f, require('child_process').execSync('git show 966ee2c:docs/index.html', { cwd: path.resolve(__dirname, '..'), maxBuffer: 64 << 20 })); } catch (e) { console.log('NOTE: could not read game 124.21 from git (966ee2c): ' + e.message.split('\n')[0]); } return 'file://' + f; })(),      /* [134.4] the class link moved to 135 on 10 December: the old saves come from 124.21 itself, read from git */ OUT = process.argv[2];
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const A = {
  A1: 'Mission Control: "Cadet, one more thing, and it\'s a big one. The Stardust won\'t start. Something on this station is eating the power."',
  A2: '"Can you get to the Power Room and tell me what you see? It\'s next to the Control Room. Call me when you\'re there."',
  A5: 'Mission Control: "Red. That\'s it! One room\'s warmth unit is stuck, and it\'s dragging the power down with it."',
  A6: '"The board can\'t tell us which room. The sensors are dead. But that room will be too hot, or too cold. Every room with a warmth unit has a thermometer on the wall, with a sign that says what\'s safe. Can you find the one that\'s wrong? Call me if you\'re not sure where to look."',
  A7: 'Mission Control: "That\'s one! When you have them all, put them on the chart on the Control Room wall. Our camera in there still works, so I\'ll see it too. And Cadet: don\'t touch any dials until I\'ve seen it."',
  A8: 'Mission Control, on the radio: "Not yet, Cadet! Let me see the chart first."',
  A10: 'Mission Control: "There it is. Now I can see the whole station at once. One room is too hot or too cold for its sign. Which room is it, and by how many degrees? Go to that room and turn its heater until the thermometer is inside the numbers on its sign."',
  A11: 'Mission Control, on the radio: "I can see the power climbing back! Now the big lever, in the Power Room. It should hold this time."',
  A12a: 'You heave the big lever up. This time it holds. The lights come up, room after room, and the whole station starts to hum. Two doors slide open.',
  A12b: 'Mission Control: "Tally Station is back on our screens. Every room of it! Cadet, that one\'s worth a card."',
  A13: 'From the Observatory, a shout: "My door! Cadet, my door is open!"', A14: 'Far off, someone shouts: "Hello? The door! The door is open!"',
  LEVER0: 'You heave the lever up. The lights flare... then it clunks back down by itself.',
  C1: 'A woman sits on a nest of blankets by the telescope. "A cadet! Oh, thank goodness. I\'m Nok, the Supply Chief. That door shut me in when the power failed, two days ago. And then I twisted my ankle on the ladder. Silly me."',
  C2: 'A woman sits on a nest of blankets by the telescope. "A cadet! Oh, thank goodness. I\'m Nok, the Supply Chief. That door kept me shut in for two days, until the power came back. Then I hurried for the ladder and twisted my ankle. Silly me."' };
const SIZES = [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]];
(async () => {
  const b = await chromium.launch();
  const open = async (w, h, file) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-hazards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(file || FILE); await sleep(700); return { ctx, p, errs }; };
  const tools = p => {
    const readAll = () => p.evaluate(() => { try { while (READ.open) readOk(true); for (let n = 0; SAYQ.length && n < 20; n++) { sayNextPart(); while (READ.open) readOk(true); } } catch (e) {} });   // [134.4] and "Go on" through a line in parts, as a child does
    const said = k => p.evaluate(k => lines.slice(-(k || 4)).map(l => l.text || '').join(' ‖ '), k);
    const btns = async () => { await readAll(); await sleep(350); return p.evaluate(() => [...document.querySelectorAll('#toy [data-tb], #sbtns [data-sb]')].map(e => e.textContent)); };
    const press = async lab => { await readAll(); await sleep(350); const ok = await p.evaluate(lab => { const e = [...document.querySelectorAll('#toy [data-tb], #sbtns [data-sb], #toy button')].find(e => e.textContent === lab); if (e) { e.click(); return true; } return false; }, lab); await sleep(250); await readAll(); return ok; };
    const room = r => p.evaluate(r => { try { tjClose(); closeToy(); } catch (e) {} TS().room = r; save(); TALLY.api.refresh(); tLight(); }, r);
    const shot = async nm => { if (OUT) { await readAll(); await sleep(400); await p.screenshot({ path: path.join(OUT, nm + '.png') }); } };
    const call = async () => { await p.evaluate(() => { try { closeToy(); } catch (e) {} }); await p.click('#tcall'); return btns(); };
    return { readAll, said, btns, press, room, shot, call }; };
  const tally = async (p, cad) => { await p.click(`#cadpick [data-cad="${cad}"]`); await sleep(250); await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400); };

  for (const [name, w, h] of SIZES) {
    const full = name === 'ipad';
    // ---------------- A to E, one cadet
    { const { ctx, p, errs } = await open(w, h); const T = tools(p); await tally(p, 6); await T.readAll();
      want(`${name}: the radio row is on the desk on Tally Station`, await p.evaluate(() => !$('tradio').hidden && $('tcall').getBoundingClientRect().height > 20));
      // before J4: what happened, what to do
      let m = await T.call(); want(`${name}: before J4, the call offers "What happened here?" and the visitors' book`, JSON.stringify(m) === JSON.stringify(['What happened here?', 'What should I do?', 'Goodbye.']), m);
      await T.press('What should I do?'); want(`${name}: the visitors' book answer`, /Start with the visitors' book, on its stand in the Docking Bay/.test(await T.said()), await T.said());
      m = await T.btns(); want(`${name}: a choice asked comes after the new ones`, JSON.stringify(m) === JSON.stringify(['What happened here?', 'What should I do?', 'Goodbye.']), m);
      await T.press('Goodbye.'); want(`${name}: Goodbye ends the call`, /Mission Control, out\./.test(await T.said(1)) && (await T.btns()).length === 0);
      if (full) { const r = await p.evaluate(() => { act('call'); return document.querySelectorAll('#toy [data-tb]').length; }); await T.readAll(); want('typed "call" opens the menu', (await T.btns()).indexOf('Goodbye.') >= 0); await p.evaluate(() => closeToy());
        await p.evaluate(() => act('radio')); want('typed "radio" opens the menu', (await T.btns()).indexOf('Goodbye.') >= 0); await p.evaluate(() => closeToy()); }
      // A: the ask
      await p.evaluate(() => { const J = TJ(); J.j2 = J.j2 || { tries: 0 }; tjJ2Win(); }); await sleep(300);
      want(`${name}: [134.4] J2's win comes in parts: "Go on" under the first`, await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} return SAYQ.length === 2 && !!$('saynext'); }));
      await T.readAll(); const ask = await p.evaluate(() => lines.map(l => l.text || '').join(' ‖ '));
      want(`${name}: J2's win keeps the month lines, then A1 and A2`, /That's when our pilot first said 'delayed'\. We'll ask every ship on that route what happened there\.( Your tally marks made it easy to see\.)?"/.test(ask) && ask.indexOf(A.A1) >= 0 && ask.indexOf(A.A2) >= 0, ask);
      want(`${name}: "tally" said, and in the word book (v134.2)`, /Your tally marks made it easy to see\./.test(ask) && await p.evaluate(() => !!(S.words && S.words.tally)), ask);
      want(`${name}: the old speech is gone (no rooms list, no chart, no stuck heater)`, !/five thermometers|Make a chart|stuck heater/.test(ask), ask);
      await T.readAll(); await T.shot(`story_${name}_ask`);
      m = await T.call(); want(`${name}: J4 asked, before the Power Room`, JSON.stringify(m) === JSON.stringify(["Where's the Power Room?", "Why won't the Stardust start?", 'Goodbye.']), m);
      await T.shot(`story_${name}_call1`);
      await T.press("Where's the Power Room?"); want(`${name}: where the Power Room is`, /The Power Room is the next one along\./.test(await T.said()));
      await T.press('Goodbye.');
      await T.room('control'); await p.evaluate(() => tSpot('thermo')); await T.readAll();
      want(`${name}: a thermometer waits until Mission Control has asked for it`, (await T.said(1)) === 'A thermometer on the wall, with a small sign above it.' && await p.evaluate(() => !$('tjob') || $('tjob').hidden));
      want(`${name}: the open job points to the Power Room`, await p.evaluate(() => tOpenJobs().some(o => o.job === 'j4' && o.room === 'power') && !tOpenJobs().some(o => o.spot === 'thermo')));
      // C: the Power Room
      await T.room('power');
      await p.evaluate(() => tSpot('generator')); await T.readAll();
      want(`${name}: the copper machine has its own words and does not pull the lever`, /A round copper machine on a stand, with a crank on its side\. It ticks quietly/.test(await T.said(1)) && await p.evaluate(() => !TJ().leverTry));
      await p.evaluate(() => tSpot('lever')); let lb = await T.btns();
      want(`${name}: a tap on the lever looks, with "Pull the lever"`, /A big lever at the end of the board\. It's down\./.test(await T.said(1)) && JSON.stringify(lb) === '["Pull the lever"]', lb);
      if (full) await T.shot('story_ipad_lever'); else await T.shot(`story_${name}_lever`);
      await T.press('Pull the lever'); want(`${name}: the lever clunks back down`, (await T.said(1)) === A.LEVER0, await T.said(1));
      m = await T.call(); want(`${name}: lever pulled, close-up not seen`, JSON.stringify(m) === JSON.stringify(["Why won't the Stardust start?", "The big lever won't stay up.", "Where's the Power Room?", 'Goodbye.']), m);
      await T.press('Goodbye.');
      await p.evaluate(() => tSpot('board')); await sleep(300);
      const cu = await p.evaluate(() => { const L = $('tjob'), s = L && L.querySelector('svg'); return { open: !!(L && !L.hidden && s), red: s ? s.querySelectorAll('circle[fill="#ff3b2e"]').length : 0, green: s ? s.querySelectorAll('circle[fill="#3e7a4c"]').length : 0, text: s ? s.querySelectorAll('text').length : -1, paper: s ? s.innerHTML.indexOf('#f1e8cf') >= 0 : false, desk: $('toy').innerText.replace(/\s+/g, ' '), anim: s ? getComputedStyle(s.querySelector('.b0n')).animationName : '' }; });
      want(`${name}: the board's close-up fills the picture`, cu.open, cu);
      want(`${name}: twelve lights, one red, eleven green, no words in the picture`, cu.red === 1 && cu.green === 11 && cu.text === 0, cu);
      want(`${name}: the needle moves`, cu.anim === 'b0sink', cu.anim);
      want(`${name}: the close-up's words and buttons`, /The power board, close up\. Most of its little lights glow a sleepy green\. One glows red, pulsing like a heartbeat\. The names under the lights have gone dark\. And the big gauge's needle is sinking, slowly, towards the red\. At the board's edge, a curl of paper sticks out from behind it\./.test(cu.desk) && /Look behind the board/.test(cu.desk) && /Step back/.test(cu.desk) && cu.paper, cu.desk);
      if (OUT) { await sleep(500); await p.screenshot({ path: path.join(OUT, `story_${name}_board.png`) }); }
      if (full) want('the close-up is the same on 2,000 seeds (the red light says nothing about the stuck room)', await p.evaluate(() => { const t = TS(), s0 = t.seed, one = tjBoard0Svg(true); for (let k = 1; k <= 2000; k++) { t.seed = k; if (tjBoard0Svg(true) !== one) { t.seed = s0; return false; } } t.seed = s0; return true; }));
      await p.evaluate(() => $('tjplan').click()); await sleep(200); await T.readAll();
      want(`${name}: "Look behind the board" finds the station plan`, await p.evaluate(() => !!TS().found.plan) && /a folded plan of the station/.test(await T.said(1)));
      await p.evaluate(() => tSpot('board')); await sleep(200);
      want(`${name}: once the plan is taken, no curl and no button`, await p.evaluate(() => !$('tjplan') && $('tjob').querySelector('svg').innerHTML.indexOf('#f1e8cf') < 0 && !/curl of paper/.test($('toy').innerText)));
      await p.evaluate(() => $('tjleave').click()); await sleep(200);
      m = await T.call(); want(`${name}: after the close-up and the lever: the four reports`, JSON.stringify(m) === JSON.stringify(['The big needle keeps sinking.', 'One light on the board is glowing red.', "The big lever won't stay up.", 'Everything looks fine.', 'Goodbye.']), m);
      await T.shot(`story_${name}_call2`);
      await T.press('Everything looks fine.'); want(`${name}: "Everything looks fine" gets her answer`, /Then why won't the Stardust start\? Have another look at the board for me\./.test(await T.said()));
      m = await T.btns(); want(`${name}: the asked report goes last`, m[3] === 'Everything looks fine.' && m.length === 5, m);
      await T.press('The big needle keeps sinking.'); want(`${name}: the needle answer`, /Sinking\. So something's draining the power/.test(await T.said()));
      want(`${name}: no thermometer yet`, await p.evaluate(() => !tjJ4Asked()));
      await T.press('One light on the board is glowing red.'); const dg = await T.said(4);
      want(`${name}: the red light gives A5 then A6`, dg.indexOf(A.A5) >= 0 && dg.indexOf(A.A6) >= 0 && dg.indexOf(A.A5) < dg.indexOf(A.A6), dg);
      m = await T.btns(); want(`${name}: the hunt's three choices`, JSON.stringify(m) === JSON.stringify(['Where should I look?', 'What does the sign mean?', 'What do I do with the numbers?', 'Goodbye.']), m);
      await T.shot(`story_${name}_call3`);
      await T.press('What does the sign mean?'); want(`${name}: the sign's answer`, /The first number is the coldest it should ever get\. The second is the warmest\./.test(await T.said()));
      await T.press('Goodbye.');
      // D: the hunt (the examples done together are tested in tally_jobs_test.js; here they count as done)
      await p.evaluate(() => { const J = TJ(); J.seen.ch3 = true; J.seen.reports = true; J.tog = J.tog || {}; J.tog.ch3 = J.tog.reports = 1; save(); });
      const W = await p.evaluate(() => TJROOMS.map((r, i) => Object.assign({ room: r[1] }, tjWarmOf(i))));
      const note = async (i, v) => { await T.room(W[i].room); await p.evaluate(() => tSpot('thermo')); await sleep(250); await p.fill('#tjn', String(v)); await p.evaluate(() => $('tjok').click()); await sleep(150); return p.evaluate(() => $('tjmsg').textContent); };
      let t1 = await note(1, W[1].t); want(`${name}: A7 at the first note`, t1.indexOf(A.A7) >= 0, t1);
      if (OUT) await p.screenshot({ path: path.join(OUT, `story_${name}_a7.png`) });
      await p.evaluate(() => { const g = $('tjdialg'); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); }); await sleep(100);
      want(`${name}: the dial, tapped before the chart: A8`, (await p.evaluate(() => $('tjmsg').textContent)) === A.A8);
      let t2 = await note(2, W[2].t); want(`${name}: A7 only once`, t2.indexOf('That\'s one!') < 0, t2);
      await note(4, W[4].t);
      await T.room('food'); await p.evaluate(() => tSpot('heaterDial')); await sleep(250);
      want(`${name}: Food Storage's heater box before the chart: A8`, (await p.evaluate(() => $('tjmsg').textContent)) === A.A8);
      await p.evaluate(() => tjClose());
      // close the game and open it again: three notes kept, the hunt goes on
      await p.reload(); await sleep(1500); await T.readAll();
      want(`${name}: after a reload, the three notes are kept and the hunt goes on`, await p.evaluate(() => S.mode === 'tally' && Object.keys(TJ().rec).filter(k => TJ().rec[k] != null).length === 3 && tjJ4Asked()));
      m = await T.call(); want(`${name}: after the reload, the hunt's choices (the sign one asked, last)`, JSON.stringify(m) === JSON.stringify(['Where should I look?', 'What do I do with the numbers?', 'What does the sign mean?', 'Goodbye.']), m); await T.press('Goodbye.');
      await note(0, W[0].t); await note(3, W[3].t + 2); await p.evaluate(() => tjClose());      // one note written wrong (Food Storage)
      await T.room('control');
      const chart = async bars => { await p.evaluate(bars => { const J = TJ(); if (!J.j4) J.j4 = { bars: [0, 0, 0, 0, 0], chartOk: false }; J.j4.bars = bars.slice(); save(); tjChart(); }, bars); await sleep(200); await p.evaluate(() => $('tjdone').click()); await sleep(200); return p.evaluate(() => ($('tjmsg') || {}).textContent || ''); };
      let c1 = await chart([0, 0, 0, 0, 0]); want(`${name}: A9, five bars off the notes`, /^Mission Control: "I can see it\. But 5 of the bars don't match your notes\. Check them against what you wrote\."/.test(c1), c1);
      let notes = await p.evaluate(() => TJROOMS.map((r, i) => TJ().rec[i]));
      let c2 = await chart(notes.map((v, i) => i === 1 ? v + 2 : v)); want(`${name}: A9, one bar off`, /^Mission Control: "I can see it\. But one of the bars doesn't match your notes\./.test(c2), c2);
      let c3 = await chart(notes); want(`${name}: bars that match a wrong note say the notes are off`, /your bars match your notes\. But one of your notes doesn't match the thermometers/.test(c3), c3);
      await p.evaluate(() => { tjClose(); TJ().offered = true; save(); }); await sleep(2400); await p.evaluate(() => tjClose());      /* Mission Control's offer after three wrong tries is tested in tally_jobs_test.js */
      await note(3, W[3].t); await T.room('control');
      await chart(W.map(x => x.t)); await T.readAll();
      want(`${name}: the chart right: A10`, (await T.said(1)) === A.A10, await T.said(1));
      want(`${name}: "bar graph" and "scale" said just before, and in the word book (v134.2)`, (await T.said(2)).indexOf('Mission Control: "Your bar graph is right: every bar sits on its number on the scale."') === 0 && await p.evaluate(() => !!(S.words.bargraph && S.words.scale)), await T.said(2));
      m = await T.call(); want(`${name}: the chart's two choices`, JSON.stringify(m) === JSON.stringify(['Which room is it?', 'Which way do I turn the dial?', 'Goodbye.']), m); await T.press('Goodbye.');
      const bi = W.findIndex(x => x.bad), B = W[bi];
      await T.room(B.room); await p.evaluate(() => tSpot('thermo')); await sleep(250);
      const turn = async (k, way) => { way = way || (B.hot ? 'tjdown' : 'tjup'); for (let j = 0; j < k; j++) await p.evaluate(w => $(w).click(), way); await p.evaluate(() => $('tjset').click()); await sleep(200); };
      const far = B.hot ? B.t - B.lo + 1 : B.hi - B.t + 1, wrongTurn = far <= 12 ? far : B.off > 1 ? 1 : 0;      /* the dial turns 12 at most: where too far can't be reached, too little */
      if (wrongTurn) { await turn(wrongTurn);
        want(`${name}: a dial turned ${far <= 12 ? 'too far' : 'too little'} keeps its own line`, /outside its sign\. The dial slowly turns back\./.test(await p.evaluate(() => ($('tjmsg') || {}).textContent)), await p.evaluate(() => ($('tjmsg') || {}).textContent)); }
      await p.evaluate(() => $('tjundo').click()); await turn(1, B.hot ? 'tjup' : 'tjdown');
        want(`${name}: [144] the wrong way: the room goes further from its sign, and the dial turns back`, new RegExp(`moves to ${B.hot ? B.t + 1 : B.t - 1}\\. Still too ${B.hot ? 'hot' : 'cold'}: outside its sign`).test(await p.evaluate(() => ($('tjmsg') || {}).textContent)) && await p.evaluate(() => !TJ().j4.fixed), await p.evaluate(() => ($('tjmsg') || {}).textContent));
      await p.evaluate(() => $('tjundo').click()); await turn(B.off); const fx = await T.said(2);
      want(`${name}: the dial's own line, then A11 (no "Now reset the power")`, new RegExp(`^You turn the heater ${B.hot ? 'down' : 'up'} ${B.off} degrees?\\. Its hum changes, and the thermometer ${B.hot ? 'drops' : 'climbs'} to ${B.hot ? B.t - B.off : B.t + B.off}\\. That is safe: inside the numbers on its sign\\.$`).test(fx.split(' ‖ ')[0]) && fx.split(' ‖ ')[1] === A.A11 && !/Now reset the power/.test(fx), fx);
      m = await T.call(); want(`${name}: fixed: "What now?"`, JSON.stringify(m) === JSON.stringify(['What now?', 'Goodbye.']), m); await T.press('What now?');
      want(`${name}: the lever answer`, /The big lever, in the Power Room\. Give it a good pull\./.test(await T.said())); await T.press('Goodbye.');
      await T.room('power'); await p.evaluate(() => tSpot('lever')); await T.press('Pull the lever'); await sleep(300); const pw = await p.evaluate(() => lines.slice(-4).map(l => l.text || ''));
      want(`${name}: the lever holds: A12, then A14 (Nok not met)`, pw.indexOf(A.A12a) >= 0 && pw.indexOf(A.A12b) >= 0 && pw.indexOf(A.A14) >= 0 && pw.indexOf(A.A13) < 0 && await p.evaluate(() => TS().power && TJ().done.j4), pw);
      want(`${name}: no "You earn a card." or "we can see you again"`, !pw.some(x => /You earn a card|we can see you again/.test(x)), pw);
      await T.readAll(); await sleep(2000); await T.readAll();
      m = await T.call(); want(`${name}: after the power, J5 asked: its own three choices, then "What should I do?" (v134)`, JSON.stringify(m) === JSON.stringify(['What is the big push for?', 'Why do only two dials turn?', 'What is the red line?', 'What should I do?', 'Goodbye.']), m); await T.press('What should I do?');
      want(`${name}: its answer is the game's hint text`, (await T.said(1)) === await p.evaluate(() => tOpenText()));
      await T.press('Goodbye.');
      await p.evaluate(() => tSpot('board')); await sleep(300); want(`${name}: after the power the board is J5's (no close-up)`, await p.evaluate(() => !!widget && widget.kind === 'tjob' && widget.job !== 'board0' && !document.querySelector('#tjob .b0n')));
      await p.evaluate(() => tjClose());
      await p.evaluate(() => tSpot('plan')); await T.readAll(); want(`${name}: the plan, found, after the power`, /Mop's sweep ends in the Fuel Store/.test(await T.said(1)));
      await p.evaluate(() => tSpot('v:lamps')); await T.readAll(); want(`${name}: the lamps, after the power`, (await T.said(1)) === 'Three round lamps in cages, bright and steady now.', await T.said(1));
      want(`${name}: no page errors (A to D)`, !errs.length, errs.join(' | ')); await ctx.close(); }

    // ---------------- E: Chief Nok, power off (and A13), then power on
    { const { ctx, p, errs } = await open(w, h); const T = tools(p); await tally(p, 3); await T.readAll();
      await T.room('observatory'); await p.evaluate(() => tSpot('chief')); let m = await T.btns();
      want(`${name}: Nok, first meeting, power off: C1`, (await T.said(1)) === A.C1, await T.said(1));
      want(`${name}: her choices before she is free`, JSON.stringify(m) === JSON.stringify(['What happened to the crew?', 'Can I help with your ankle?', 'Tell me about the crew.', 'Goodbye.']), m);
      await T.shot(`story_${name}_nok`);
      await T.press('Can I help with your ankle?'); want(`${name}: the ankle answer`, /There's a first-aid kit in the Sick Bay cupboard/.test(await T.said(1)));
      m = await T.btns(); want(`${name}: the asked one goes last`, m[2] === 'Can I help with your ankle?', m);
      await T.press('Tell me about the crew.'); want(`${name}: the crew answer`, /Teo can't juggle, but he never stops trying\./.test(await T.said(1)));
      await T.press('Goodbye.'); want(`${name}: her goodbye`, /Off you go, Cadet\. I'm not going anywhere\./.test(await T.said(1)));
      await p.evaluate(() => tSpot('chief')); want(`${name}: a later visit does not say C1 again`, !/A cadet! Oh, thank goodness/.test(await T.said(1)) && await p.evaluate(() => TS().metNok === 1));
      await p.evaluate(() => { tGive('firstaid'); tSpot('chief'); }); m = await T.btns();
      want(`${name}: carrying the kit: the gift first`, m[0] === 'Give her the first-aid kit' && m.length <= 5 && m.indexOf('Can I help with your ankle?') < 0, m);
      await T.press('Give her the first-aid kit'); await p.evaluate(() => tSpot('chief')); m = await T.btns();
      want(`${name}: bandaged: "How's your ankle?"`, m.indexOf("How's your ankle?") >= 0, m);
      if (name === 'ipad') { await p.evaluate(() => { const J = TJ(); J.asked4 = true; J.story4 = 1; J.diag = 1; J.j4 = { bars: [0, 0, 0, 0, 0], chartOk: true, fixed: true }; save(); });
        await T.room('power'); await p.evaluate(() => tSpot('lever')); await T.press('Pull the lever'); await sleep(200);
        const pw = await p.evaluate(() => lines.slice(-4).map(l => l.text || '')); want('met Nok before the lever: A13, not A14', pw.indexOf(A.A13) >= 0 && pw.indexOf(A.A14) < 0, pw); }
      want(`${name}: no page errors (E, power off)`, !errs.length, errs.join(' | ')); await ctx.close(); }
    { const { ctx, p, errs } = await open(w, h); const T = tools(p); await tally(p, 4); await T.readAll();
      await p.evaluate(() => { TS().power = true; save(); tLight(); }); await T.room('observatory'); await p.evaluate(() => tSpot('chief'));
      want(`${name}: Nok, first meeting, power already back: C2`, (await T.said(1)) === A.C2, await T.said(1));
      want(`${name}: no page errors (E, power on)`, !errs.length, errs.join(' | ')); await ctx.close(); }

    // ---------------- G: every Tally thing (iPad only: the rules do not depend on the screen)
    if (full) { const { ctx, p, errs } = await open(w, h); await tally(p, 6);
      for (const pw of ['off', 'on']) {
        const res = await p.evaluate(pw => { const out = []; const t = TS(); if (pw === 'on') { tPowerBack(true); t.chief = 'free'; }
          const o = window.tSay, oj = window.tjOpen; let cap = null; window.tSay = (x, b) => { cap = { x, b: (b || []).map(q => ({ l: q[0], k: q[3] || '' })) }; }; window.tjOpen = function () { cap = { x: '[panel]', b: [] }; return oj.apply(this, arguments); };      /* [v128] the real panel too: a job now opens itself (no example first), and draws into it */
          Object.keys(TVIS).forEach(r => { t.room = r; const R = TALLY.api.ROOMS[r]; (R.spots || []).forEach(s => { if (s.exit || s.prop || (s.when && !s.when(t)) || s.id === 'chief') return; cap = null; try { tSpot(s.id); } catch (e) { cap = { x: 'EXC ' + e.message, b: [] }; } try { tjClose(); } catch (e) {} if (cap) out.push({ r, id: s.id, x: cap.x, b: cap.b }); }); });
          window.tSay = o; window.tjOpen = oj; return out; }, pw);
        const many = res.filter(x => x.b.length > 2), generic = res.filter(x => x.b.some(q => q.k === 'f' && !/^Look (under|behind|in) /.test(q.l)) || x.b.some(q => q.k === 'c' && !/^Take /.test(q.l))), exc = res.filter(x => /^EXC/.test(x.x));
        want(`every Tally thing, power ${pw}: at most two buttons`, !many.length, many.map(x => x.r + '.' + x.id + ': ' + x.b.map(q => q.l).join(' | ')).join('; '));
        want(`every Tally thing, power ${pw}: no generic button (only a find, a take, or the thing's own verb)`, !generic.length, generic.map(x => x.r + '.' + x.id).join('; '));
        want(`every Tally thing, power ${pw}: no error`, !exc.length, exc.map(x => x.r + '.' + x.id + ' ' + x.x).join('; '));
        const nohint = res.filter(x => x.b.some(q => q.k === 'f') && !(x.r === 'fuel' && x.id === 'drums') && !(x.r === 'sickbay' && x.id === 'v:pills') && !/(Something|something|feels|squeak|rattles|crinkles|whisper)/.test(x.x));
        want(`every Tally thing, power ${pw}: each find button comes with a hint in the words`, !nohint.length, nohint.map(x => x.r + '.' + x.id + ': ' + x.x).join('; '));
        want(`power ${pw}: the old generic buttons are gone (a door panel, a chair, the lockers)`, !res.some(x => x.b.some(q => /^Look (under|behind|in) the (panel|chair|lockers|keypad|sign)/.test(q.l))), res.filter(x => x.b.some(q => /^Look (under|behind|in) the (panel|chair|lockers|keypad|sign)/.test(q.l))).map(x => x.r + '.' + x.id).join('; ')); }
      // a find button goes once its thing is found
      const gone = await p.evaluate(() => { const t = TS(); t.room = 'sickbay'; let cap = null; const o = window.tSay; window.tSay = (x, b) => { cap = { x, b: (b || []).map(q => q[0]) }; };
        tSpot('v:pillow'); const before = cap; tLookAt('under', { spot: { id: 'v:pillow' } }, () => {}); cap = null; tSpot('v:pillow'); const after = cap; window.tSay = o; return { before, after, has: tHas('jokes') }; });
      want('a find button and its hint go once the thing is found', gone.has && gone.before.b.some(l => /^Look under/.test(l)) && !gone.after.b.some(l => /^Look under/.test(l)) && !/lumpy/.test(gone.after.x), gone);
      // typed looks still answer
      const typed = await p.evaluate(() => { const t = TS(); t.room = 'galley'; let said = ''; const o = window.say; window.say = function (x) { said = String(x); return o.apply(this, arguments); }; act('look under the table'); window.say = o; return said; });
      want('a typed "look under the table" still answers', typed.length > 5 && !/Tap a thing in the picture/.test(typed), typed);
      if (OUT) { const T = tools(p); await T.room('sickbay'); await p.evaluate(() => tSpot('v:trayTable')); await T.shot('story_ipad_tally_hint'); await p.evaluate(() => tSpot('v:keypad')); await T.shot('story_ipad_tally_nobutton'); }
      want('no page errors (G)', !errs.length, errs.join(' | ')); await ctx.close(); }
    if (!full && OUT) { const { ctx, p } = await open(w, h); const T = tools(p); await tally(p, 6); await T.room('sickbay'); await p.evaluate(() => tSpot('v:trayTable')); await T.shot(`story_${name}_tally_hint`); await p.evaluate(() => tSpot('v:keypad')); await T.shot(`story_${name}_tally_nobutton`); await ctx.close(); }

    // ---------------- H: the KIS station
    { const { ctx, p, errs } = await open(w, h); const T = tools(p); await p.click('#cadpick [data-cad="2"]'); await sleep(250); await p.evaluate(() => { skipIntro(); S.storyTold = true; save(); }); await sleep(600); await T.readAll();
      const look = async thing => { await p.evaluate(() => { try { closeToy(); } catch (e) {} }); await p.evaluate(th => { const o = OBJ[th]; S.room = o.room; const tl = o.stand || (o.tiles && o.tiles[0]); if (tl) { P.x = tl[0]; P.y = tl[1]; } act('look ' + o.words[0]); }, thing);
        await p.waitForFunction(() => !P.path || !P.path.length, null, { timeout: 8000 }).catch(() => {}); await sleep(900); await T.readAll(); await sleep(400); return { said: await T.said(1), b: await T.btns() }; };
      let r = await look('locker'); want(`${name}: the locker: "A grey locker with a number lock." and "Try the lock"`, r.said === 'A grey locker with a number lock.' && JSON.stringify(r.b) === '["Try the lock"]', r);
      await T.press('Try the lock'); want(`${name}: "Try the lock" opens the lock`, await p.evaluate(() => !!widget), await T.said(1)); await p.evaluate(() => closeToy());
      r = await look('sign'); want(`${name}: the sign no longer teaches typing`, /An arrow points to a grey locker in the east corner\.$/.test(r.said) && !/type/i.test(r.said), r.said);
      r = await look('vent'); want(`${name}: the vent with an empty Bag: no button`, r.b.length === 0, r);
      // [v125.1] Marc: a clear secret is the child's puzzle. Never name the item: "Try something from your Bag", then every carried thing.
      await p.evaluate(() => { ['wrench', 'magnet'].forEach(i => { if (!has(i)) give(i); }); }); r = await look('vent');
      want(`${name}: the typing box stays while the buttons show`, await p.evaluate(() => { const r = $('cmd').getBoundingClientRect(); return r.height > 20 && !$('sbtns').hidden; }));
      want(`${name}: the vent: "Try something from your Bag", the item never named`, JSON.stringify(r.b) === '["Try something from your Bag"]' && /Four screws hold it shut\. Something shines inside\./.test(r.said), r);
      await T.shot(`story_${name}_vent1`);
      await T.press('Try something from your Bag'); let pk = await T.btns();
      want(`${name}: the vent's picker: each carried thing, then "Never mind"`, JSON.stringify(pk) === '["Wrench","Magnet","Never mind"]', pk); await T.shot(`story_${name}_vent2`);
      await T.press('Magnet'); await T.readAll(); want(`${name}: a wrong thing gets the vent's own answer`, /That does not work on the vent\./.test(await T.said(1)) && await p.evaluate(() => !S.vent), await T.said(1)); await T.shot(`story_${name}_vent3`);
      if (full) { r = await look('vent'); await T.press('Try something from your Bag'); await p.reload(); await sleep(1500); await T.readAll();
        want('a reload in the middle of a pick: nothing used, no picker left, the vent still shut', await p.evaluate(() => !S.vent && $('sbtns').hidden && has('wrench') && has('magnet'))); }
      r = await look('vent'); await T.press('Try something from your Bag'); await T.press('Wrench'); await sleep(300); await T.readAll();
      want(`${name}: the wrench opens the vent`, await p.evaluate(() => !!S.vent) && /A lost star chip falls out!/.test(await p.evaluate(() => lines.map(l => l.text || '').join(' '))));
      await T.shot(`story_${name}_vent4`);
      r = await look('vent'); want(`${name}: the open vent: no button`, r.b.length === 0, r);
      // [v125.1] not clearly a secret, but invited: the thing's own verb, until it is done
      for (const [th, lab, flag] of [['ship', 'Open the hatch', null], ['crate', 'Push the crate', 'crate'], ['poster', 'Move the poster', 'poster']]) {
        if (th === 'ship') await p.evaluate(() => { S.secrets = S.secrets.filter(x => x !== 'wrench'); save(); });
        r = await look(th); want(`${name}: the ${th}: "${lab}"`, r.b.indexOf(lab) >= 0, r);
        if (th === 'poster') await T.shot(`story_${name}_poster`);
        await T.press(lab); await sleep(400); await T.readAll();
        want(`${name}: "${lab}" does it`, await p.evaluate(([th, f]) => f ? !!S[f] : S.secrets.includes('wrench'), [th, flag]), await T.said(1));
        r = await look(th); want(`${name}: the ${th}, done: no "${lab}"`, r.b.indexOf(lab) < 0, r); }
      if (full) {
        await p.evaluate(() => { ['oil', 'keycard', 'fuse', 'chart'].forEach(i => { if (!has(i)) give(i); }); S.gap = true; save(); });
        r = await look('grate'); want('the grate: "Try something from your Bag"', JSON.stringify(r.b) === '["Try something from your Bag"]', r);
        await T.press('Try something from your Bag'); pk = await T.btns(); want('the Bag picker lists what is carried', pk.indexOf('Magnet') >= 0 && pk.indexOf('Wrench') >= 0 && pk.indexOf('Never mind') >= 0, pk);
        await T.press('Wrench'); await T.readAll(); want('the grate, a wrong thing: its own answer', /That does not reach the card\./.test(await T.said(1)) && await p.evaluate(() => !S.grate), await T.said(1));
        r = await look('grate'); await T.press('Try something from your Bag'); await T.press('Magnet'); await T.readAll(); want('the magnet opens the grate', await p.evaluate(() => !!S.grate), await T.said(1));
        { // [v128] choice A (Marc, 9 December): the drawer, the fuse box and the repair robot never name the item that helps, in any of their lines
          const L = await p.evaluate(() => { const o = { drawer: S.drawer, fuse: S.fuse, bot: S.bot }; S.drawer = S.fuse = S.bot = false; const f = x => typeof x === 'function' ? x() : x;
            const r = [f(DO.drawer.look), f(DO.drawer.open), DO.drawer.use(), f(DO.fusebox.look), f(DO.fusebox.open), DO.fusebox.use(), f(DO.robot.look), DO.robot.use(), f(DO.robot.talk), f(DO.robot.push)]; Object.assign(S, o); return r; });
          want('the drawer, fuse box and robot lines never name the card, the fuse or the tool (v128, choice A)', L.every(x => !/needs a card|key card|new fuse|need a new one|needs a tool|wrench/i.test(String(x))), L); }
        for (const [th, wrong, right, fl, re] of [['robot', 'Magnet', 'Wrench', 'bot', /That does not fix the robot\./], ['drawer', 'Wrench', 'Key card', 'drawer', /That does not fit the slot\./], ['fusebox', 'Oil can', 'Fuse', 'fuse', /That does not fit\./],
          ['console', 'Wrench', 'Star chart', 'course', /It doesn't fit\./], ['junk', 'Magnet', 'Oil can', 'junk', /That does not help\./]]) {
          r = await look(th); want(`the ${th}: "Try something from your Bag", no item named`, r.b[0] === 'Try something from your Bag' && !r.b.some(x => /^Use /.test(x)), r);
          await T.press('Try something from your Bag'); await T.press(wrong); await sleep(300); await T.readAll();
          want(`the ${th}: a wrong thing answers, nothing opens or launches`, re.test(await T.said(1)) && await p.evaluate(fl => !S[fl] && S.mode === 'station' && !S.launched, fl), await T.said(1));
          r = await look(th); await T.press('Try something from your Bag'); await T.press(right); await sleep(400); await T.readAll(); await p.evaluate(() => { try { closeToy(); } catch (e) {} });
          want(`the ${th}: the right thing works`, await p.evaluate(fl => !!S[fl], fl), await T.said(1));
          if (th !== 'robot') { r = await look(th); want(`the ${th}, done: no picker`, r.b.indexOf('Try something from your Bag') < 0, r); } }
        for (const [th, lab, fl, pre] of [['chair', 'Roll the chair', 'chair'], ['bolt', 'Take the bolt', 'bolt'], ['ammo', 'Open the box', 'ammo'], ['plate', 'Lift the plate', 'plate'], ['chest', 'Open the chest', 'chest', true]]) {
          if (pre) await p.evaluate(() => { S.poster = true; save(); });
          r = await look(th); want(`the ${th}: "${lab}"`, r.b.indexOf(lab) >= 0 && r.b.length <= 2, r);
          await T.press(lab); await sleep(400); await T.readAll(); want(`"${lab}" does it`, await p.evaluate(fl => !!S[fl], fl), await T.said(1));
          if (th !== 'bolt') { r = await look(th); want(`the ${th}, done: no "${lab}"`, r.b.indexOf(lab) < 0, r); } }
        // no button anywhere on the KIS station names an item (checked in code, every thing, every state the game can be in here)
        const named = await p.evaluate(() => { const bad = []; Object.keys(OBJ).forEach(th => { const B = []; const o = window.sBtns; window.sBtns = b => b.forEach(x => B.push(x[0])); try { sOffer(th); } finally { window.sBtns = o; }
          B.forEach(l => { if (/^Use |^Give /.test(l) || Object.keys(ITEMS).some(i => l.toLowerCase().indexOf(ITEMS[i].toLowerCase()) >= 0 && l !== 'Take the bolt')) bad.push(th + ': ' + l); }); }); return bad; });
        want('no KIS button names an item', !named.length, named.join('; '));
        // typed: the natural verbs mean push
        await p.evaluate(() => { S.poster = false; save(); });
        for (const v of ['straighten', 'tilt', 'roll', 'shift', 'nudge', 'drag']) { const said = await p.evaluate(v => { S.room = OBJ.poster.room; const tl = OBJ.poster.stand; P.x = tl[0]; P.y = tl[1]; S.poster = false; let x = ''; const o = window.say; window.say = function (t) { if (t) x = String(t); return o.apply(this, arguments); }; act(v + ' the poster'); window.say = o; return x; }, v);
          await p.waitForFunction(() => !!S.poster, null, { timeout: 6000 }).catch(() => {}); want(`typed "${v} the poster" moves it`, await p.evaluate(() => !!S.poster), said); }
        // [v125, the main thread] the ten task things: a button in its own verb starts the task; no typing taught; once done, no button
        const TASKS = [['table', 'Find the key part', 'hop'], ['gauge', 'Make the fuel plan', 'fuel'], ['wall9', 'Try the targets', 'target'], ['scanner', 'Study the aliens', 'species'], ['easel', 'Paint your star map', 'starmap'],
          ['grid', 'Fill the grid', 'grid'], ['mat', 'Place the tokens', 'calib'], ['rack', 'Load the racks', 'racks'], ['bench', 'Build with the blocks', 'alloc'], ['cells', 'Fix the cells', 'blocks']];
        for (const [th, lab, dk] of TASKS) {
          await p.evaluate(dk => { delete S.done[dk]; save(); }, dk); r = await look(th);
          want(`the ${th}: "${lab}", and its look teaches no typing`, JSON.stringify(r.b) === JSON.stringify([lab]) && !/Type:|Try: use/.test(r.said), r);
          await T.press(lab); await sleep(500); want(`the ${th}: "${lab}" starts its task`, await p.evaluate(() => !!widget && widget.kind !== 'sbtn'), await T.said(1));
          await p.evaluate(() => { try { closeToy(); } catch (e) {} });
          await p.evaluate(dk => { S.done[dk] = true; save(); }, dk); r = await look(th); want(`the ${th}, done: no button, its done line`, r.b.length === 0 && r.said.length > 5, r); }
        await p.evaluate(() => { S.vent = false; save(); }); await T.readAll(); await p.evaluate(() => { const o = OBJ.vent, tl = o.stand || o.tiles[0]; S.room = o.room; P.x = tl[0]; P.y = tl[1]; S.inv = S.inv.filter(i => i !== 'wrench'); act('open vent'); }); await sleep(1500); await T.readAll();
        want('the vent, opened without a tool', /^The screws are tight\. You need a tool\.$/.test(await T.said(1)), await T.said(1));
        await p.evaluate(() => give('wrench')); await p.evaluate(() => act('open vent')); await sleep(1200); await T.readAll();
        want('the vent, opened with the wrench in the Bag, never names it: "Your fingers can\'t turn them."', (await T.said(1)) === 'The screws are tight. Your fingers can\'t turn them.', await T.said(1));
        if (OUT) for (const [nm, w2, h2] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) { await p.setViewportSize({ width: w2, height: h2 }); await sleep(400); await p.evaluate(() => { delete S.done.grid; save(); }); await look('grid'); await sleep(300); await p.screenshot({ path: path.join(OUT, `story_${nm}_kis_task.png`) }); }
        // typing works exactly as before
        await T.readAll(); const tp = await p.evaluate(() => { S.vent = false; S.room = OBJ.vent.room; const o0 = OBJ.vent, tl = o0.stand || (o0.tiles && o0.tiles[0]); if (tl) { P.x = tl[0]; P.y = tl[1]; } let said = ''; const o = window.say; window.say = function (x) { if (x) said = String(x); return o.apply(this, arguments); }; act('use wrench on vent'); window.say = o; return said; });
        await p.waitForFunction(() => !!S.vent, null, { timeout: 8000 }).catch(() => {}); want('typed "use wrench on vent" still works', await p.evaluate(() => !!S.vent), tp); }
      want(`${name}: no page errors (H)`, !errs.length, errs.join(' | ')); await ctx.close(); }
  }

  // ---------------- J (v134): J5, the power board, told as a story; J6 asked on its own
  for (const [name, w, h] of SIZES) { const full = name === 'ipad';
    const { ctx, p, errs } = await open(w, h); const T = tools(p); await tally(p, 6); await T.readAll();
    await p.evaluate(() => { const J = TJ(); J.done.j2 = J.done.j3 = true; J.asked4 = true; J.story4 = 1; J.diag = 1; J.j4 = { bars: [0, 0, 0, 0, 0], chartOk: true, fixed: true }; save(); });
    await T.room('power'); await p.evaluate(() => tSpot('lever')); await T.press('Pull the lever'); await p.waitForFunction(() => TJ().asked56, null, { timeout: 6000 }).catch(() => {}); await sleep(300);
    const ask = await p.evaluate(() => lines.slice(-3).map(l => l.text || '').join(' ‖ '));
    want(`${name}: J5's ask: the reason first, then the board, in two bubbles; the dish is not asked yet`, /^Mission Control: "Now for the big one, Cadet\. The Stardust's engines need one huge push of power to start\. The station has to spare it, all at once\."/.test(ask.split(' ‖ ').slice(-2)[0]) && /^"The power board in the Power Room can do it\. Go and see\. Call me if you get stuck\."$/.test(ask.split(' ‖ ').slice(-1)[0]) && !/dish/.test(ask) && await p.evaluate(() => !tjAsked6()), ask);
    await T.readAll(); let m = await T.call();
    want(`${name}: J5's call choices`, JSON.stringify(m) === JSON.stringify(['What is the big push for?', 'Why do only two dials turn?', 'What is the red line?', 'What should I do?', 'Goodbye.']), m);
    await T.press('What is the red line?'); want(`${name}: the red line's answer`, /keep its air fresh and warm\. Never go under it\./.test(await T.said(1)), await T.said(1)); await T.press('Goodbye.');
    await p.evaluate(() => tSpot('board')); await sleep(300); await T.readAll();
    const desk = () => p.evaluate(() => ($('toy').innerText || '').replace(/\s+/g, ' ')), msg = () => p.evaluate(() => (($('tjmsg') || {}).textContent || ''));
    const v = await p.evaluate(() => tjNums2()), order = v.power.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    want(`${name}: no builder's note shows on screen`, !/DRAFT|\/\*/.test(await desk()), await desk());
    want(`${name}: the board: the need, two dials, the red line, no total`, new RegExp(`The Stardust needs ${v.need} units to spare\\. Only two dials on the board still turn\\. Which two rooms can give the most\\? No room can go below the red line, or its air stops\\. A room may sit right on the line\\.`).test(await desk()) && !/in all|total|add/i.test(await desk()), await desk());
    want(`${name}: the chart's key says "the red line"`, await p.evaluate(() => /the red line: 30, the least a room can have/.test($('tjob').innerHTML)));
    if (OUT) await T.shot(`story_${name}_j5_board`);
    const setBar = (i, val) => p.evaluate(([i, val]) => { const s = TJ().j5; s.bars[i] = val; save(); tjJ5(); }, [i, val]);
    const tapBar = (i, val) => p.evaluate(([i, val]) => { const g = $('tjob').querySelector('svg'), e = g.querySelector(`[data-t="p${i}"]`), H = 392, y0 = H - 50, y1 = 30, y = y0 - (y0 - y1) * val / 100, m = g.getScreenCTM(), pt = g.createSVGPoint(); pt.x = 0; pt.y = y; const q = pt.matrixTransform(m); e.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: q.x + 1, clientY: q.y })); }, [i, val]);
    await tapBar(order[0], 10); await sleep(150); want(`${name}: a dial taken under the red line stops at it, and says why`, /^The dial stops at the red line, 30\. Any lower, and that room's air would stop\.$/.test(await msg()) && await p.evaluate(i => TJ().j5.bars[i] === 30, order[0]), await msg());
    await setBar(order[2], 30); await p.evaluate(() => $('tjdone').click()); await sleep(250); const trip = await msg();
    want(`${name}: the wrong pair: the board trips (the world answers, no room named)`, /The board hums\.\.\. then trips/.test(trip) && !/Control|Living|Greenhouse|Engine|Listening/.test(trip), trip);
    await p.evaluate(() => $('tjdone').click()); await sleep(250); want(`${name}: a second miss: Mission Control's help, in her voice, no operation named`, /Mission Control: "Which rooms have the tallest bars\? How far down can each one safely go\?"/.test(await msg()) && !/take away|subtract|add\b|plus|minus/i.test(await msg()), await msg());
    if (full) { await p.evaluate(() => tjClose()); await p.reload(); await sleep(1500); await T.readAll(); await T.room('power'); await p.evaluate(() => tSpot('board')); await sleep(300); await T.readAll();
      want('J5: after a reload the dials are as set, and the ask is not said again', await p.evaluate(i => TJ().j5.bars[i] === 30, order[2]) && !/Now for the big one/.test(await p.evaluate(() => lines.map(l => l.text || '').join(' ')))); }
    await setBar(order[2], v.power[order[2]]); await setBar(order[1], 30); await p.evaluate(() => $('tjdone').click()); await sleep(300); await T.readAll();
    want(`${name}: the board holds, and the Stardust's computer asks one number`, /The board hums, and holds\. Mission Control: "Yes! Now the Stardust's computer wants one number before she starts: how many units did you set free\?"/.test(await desk()), await desk());
    if (OUT) await T.shot(`story_${name}_j5_ask`);
    const freed = v.power[order[0]] + v.power[order[1]] - 60;
    await p.evaluate(f => { $('tjn').value = String(f + 10); $('tjok').click(); }, freed); await sleep(150);
    want(`${name}: a wrong number: the computer says what the answer did`, (await msg()).indexOf(`The Stardust's computer beeps twice: "${freed + 10} units? My meters show less than that."`) === 0, await msg());
    await p.evaluate(f => { $('tjn').value = String(f - 10); $('tjok').click(); }, freed); await sleep(150);
    const m2 = await msg(); want(`${name}: a second wrong number: help after the miss, no operation named, no number but the child's`, /My meters show more than that\..*Mission Control: "Look at the dashed boxes\./.test(m2) && !/take away|subtract|\badd\b|plus|minus/i.test(m2) && !new RegExp('\\b' + freed + '\\b').test(m2), m2);
    await p.evaluate(f => { $('tjn').value = String(f); $('tjok').click(); }, freed); await sleep(300);
    const win = await p.evaluate(() => lines.slice(-2).map(l => l.text || ''));
    want(`${name}: right: the engines wake, then Mission Control`, win[0] === "From the Hangar comes a cough... then a deep, steady roar. The Stardust's engines are awake." && win[1] === `Mission Control: "${freed} units! That's the push she needed. Well done, Cadet."` && await p.evaluate(() => TJ().done.j5), win);
    await T.readAll(); await p.waitForFunction(() => tjAsked6(), null, { timeout: 6000 }).catch(() => {}); await sleep(200);
    want(`${name}: then, on its own, the dish`, /^Mission Control: "Cadet, listen! The big dish in the Listening Room is awake\./.test(await T.said(1)), await T.said(1));
    await T.readAll(); m = await T.call(); want(`${name}: J6's call choice`, JSON.stringify(m) === JSON.stringify(['What does the dish hear?', 'What should I do?', 'Goodbye.']), m); await T.press('Goodbye.');
    want(`${name}: the new lines name no maths and say no "Tap", "Your job", "You earn a card"`, await p.evaluate(() => { const L = ['push', 'dials', 'redline', 'dish'].map(k => TCALL[k].join(' ')).join(' '); return !/\b(add|subtract|take away|total|sum|graph|maths?)\b|\bTap\b|Your job|You earn a card/i.test(L); }));
    want(`${name}: no page errors (J)`, !errs.length, errs.join(' | ')); await ctx.close();
    if (full) { // the dish found before J5 is done: J6 is asked there, on its own; an old save asked both at once keeps J6
      const { ctx: c2, p: p2, errs: e2 } = await open(w, h); const T2 = tools(p2); await tally(p2, 4); await T2.readAll();
      await p2.evaluate(() => { const J = TJ(); J.done.j2 = J.done.j3 = J.done.j4 = true; J.asked4 = true; tPowerBack(false); J.asked56 = true; J.story5 = 1; save(); });
      await T2.room('listening'); await p2.evaluate(() => tSpot('dish')); await sleep(300);
      want('the dish before J5 is done: J6 asked there', await p2.evaluate(() => tjAsked6() && !TJ().done.j5));
      await p2.evaluate(() => { const J = TJ(); J.asked6 = 0; J.story5 = 0; J.asked56 = true; save(); });
      want('a save from before 134 (asked both at once): J6 counts as asked', await p2.evaluate(() => tjAsked6() && tOpenJobs().some(o => o.job === 'j6')));
      want('no page errors (J, dish)', !e2.length, e2.join(' | ')); await c2.close(); }
  }

  // ---------------- V (v134): Voltara's first job told as a story: Lumi, the tower's count, the three street boards
  for (const [name, w, h] of SIZES) { const full = name === 'ipad';
    const { ctx, p, errs } = await open(w, h); const T = tools(p); await p.click('#cadpick [data-cad="3"]'); await sleep(250);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goVoltara(); }); await sleep(1500); await T.readAll();
    await p.evaluate(() => { V().crossed = true; save(); vGo('hall', .5); }); await sleep(500); await T.readAll();
    const vbtns = async () => { await T.readAll(); await p.waitForFunction(() => { try { while (READ.open) readOk(true); } catch (e) {} return !!widget && widget.kind === 'vtalk'; }, null, { timeout: 6000 }).catch(() => {}); await sleep(200); return p.evaluate(() => [...document.querySelectorAll('#toy [data-vt]')].map(e => e.textContent)); };
    const vpress = async lab => { await T.readAll(); await sleep(400); await p.evaluate(lab => { const e = [...document.querySelectorAll('#toy [data-vt]')].find(e => e.textContent === lab); if (e) e.click(); }, lab); await sleep(200); };
    want(`${name}: before meeting, the councillors as the picture shows them`, /^Three councillors behind a long desk: one green, one pink, one blue\. They look tired, and kind\. The pink one keeps glancing at the door\.$/.test(await p.evaluate(() => VDO.council.look())));
    await p.evaluate(() => act('talk council')); await p.waitForFunction(() => V().met && /crystal key/.test((lines[lines.length - 1] || {}).text || ''), null, { timeout: 6000 }).catch(() => {}); await sleep(200);      /* the cadet walks to the desk first */
    const meet = await p.evaluate(() => lines.map(l => l.text || '').filter(Boolean).slice(-3));
    want(`${name}: Lumi: who she is, the dark city, the two numbers she needs, the key`, /^The pink councillor jumps up\. "You came! I'm Lumi\. Our whole city has gone dark, and we can't agree what to light first\."$/.test(meet[0]) && /^"Before we choose, I need two numbers\. How much energy is left in our tower\? And how much does each street need\?"$/.test(meet[1]) && /crystal key\. "This opens the tower\. It's in the plaza, just outside\."$/.test(meet[2]) && await p.evaluate(() => has('ckey') && V().met), meet);
    want(`${name}: the cadet stands beside the desk, not in front of it (v134.1)`, await p.evaluate(() => Math.abs(PL.x - .91) < .02), await p.evaluate(() => PL.x));
    let m = await vbtns(); want(`${name}: then her choices`, JSON.stringify(m) === JSON.stringify(['Why is the city dark?', 'What is in the tower?', 'Why do you need the numbers?', 'Goodbye.']), m);
    await T.shot(`story_${name}_lumi`);
    await vpress('Why is the city dark?'); want(`${name}: her answer`, /^Lumi: "The storm hit our power tower\. Now it gets weaker every night/.test(await T.said(1)), await T.said(1));
    m = await vbtns(); want(`${name}: the asked one goes last`, m[2] === 'Why is the city dark?' && m.length === 4, m);
    await vpress('Goodbye.'); want(`${name}: her goodbye`, /^Lumi: "Come back soon\./.test(await T.said(1)) && await p.evaluate(() => !widget));
    await p.evaluate(() => act('talk council')); m = await vbtns(); want(`${name}: talking again: one line, then the choices`, /^Lumi: "Did you find the tower\?/.test(await T.said(1)) && m.length === 4, [await T.said(1), m]);
    await p.evaluate(() => act('look table')); await sleep(200); want(`${name}: a typed word puts the choices away`, await p.evaluate(() => !widget && $('toy').hidden));
    // the tower's count
    await p.evaluate(() => { vGo('plaza', .4); act('open tower'); }); await sleep(400); await T.readAll();
    const clickTry = () => p.evaluate(() => $('try').click()), msg = () => p.evaluate(() => ($('msg') || {}).textContent || '');
    const fillC = async vals => { await p.evaluate(vals => { const ins = [...document.querySelectorAll('#toy .code input')]; vals.forEach((v, i) => ins[i].value = String(v)); $('try').click(); }, vals); await sleep(150); return msg(); };
    want(`${name}: the count's screen names no maths before the first try (v134.2)`, await p.evaluate(() => !/Maths word/i.test($('toy').innerText)));
    await clickTry(); await sleep(150); await clickTry(); await sleep(150);
    want(`${name}: nor its first step`, await p.evaluate(() => !/Maths word/i.test($('toy').innerText)));
    want(`${name}: the store's labels each fit under their own box (v134.1)`, await p.evaluate(() => { const T = [...document.querySelectorAll('#stageview svg text, #toy svg text')].filter(t => / each|crystals|rods|sparks/.test(t.textContent)).map(t => t.getBoundingClientRect()); if (T.length < 6) return false; const cx = r => (r.left + r.right) / 2; return T.every((a, i) => T.every((b, j) => i === j || Math.abs(cx(a) - cx(b)) < 30 || a.right <= b.left + 1 || b.right <= a.left + 1)); }));      /* labels under different boxes never touch (the two lines of one label share a box) */
    let r0 = await fillC([14]); want(`${name}: the count, a first miss: what the answer did, in the store`, r0 === 'You fill 14 rods. Some sparks are still left over.', r0);
    if (OUT) await T.shot(`story_${name}_v_count_miss`);
    r0 = await fillC([16]); want(`${name}: a second miss: Lumi helps`, /^Lumi: "Let's look together\. Count in tens up to 150/.test(r0), r0);
    await fillC([15]);
    r0 = await fillC([9, 5]); want(`${name}: too many crystals`, r0 === '9 big crystals would need 90 rods. There are only 85.', r0);
    await fillC([8, 5]);
    r0 = await fillC([1500]); want(`${name}: the meter answers a wrong total`, r0 === 'The tower hums, low and deep: "1,500? I hold more than that."', r0);
    r0 = await fillC([1650]); await T.readAll();
    want(`${name}: counted: Lumi waves, and the streets come next; no "You earn a card"`, /^You write it down: 1,650\. Across the plaza, Lumi waves from the hall door\. "1,650\? Ten sparks to a rod, ten rods to a crystal: you counted it by place value! Now, what do the streets need\?"$/.test(await T.said(1)) && await p.evaluate(() => V().count), await T.said(1));
    if (full) { await p.reload(); await sleep(1500); await T.readAll(); await p.evaluate(() => { vGo('hall', .5); act('talk council'); }); m = await vbtns();
      want('after a reload: Lumi asks for the streets, with "Where are the boards?"', /^Lumi: "Now, what does each street need\?/.test(await T.said(1)) && m.indexOf('Where are the boards?') >= 0 && m.indexOf('What is in the tower?') < 0, [await T.said(1), m]);
      await vpress('Where are the boards?'); want('the boards answer names the three streets', /Home Street, Market Street and Factory Row/.test(await T.said(1))); await vpress('Goodbye.'); }
    // the three boards
    for (const [sc, k] of [['homes', 'R'], ['shops', 'C'], ['works', 'I']]) {
      await p.evaluate(sc => { try { closeToy(); } catch (e) {} vGo(sc, .1); act('use board'); }, sc); await sleep(300); await T.readAll();
      const tot = await p.evaluate(k => CITY[k].total, k), fillA = async v => { await p.evaluate(v => { $('ans').value = String(v); $('try').click(); }, v); await sleep(150); return msg(); };
      if (k === 'R') { want(`${name}: a street board's screen names no maths before the first try (v134.2)`, await p.evaluate(() => !/Maths word/i.test($('toy').innerText))); let r1 = await fillA(tot + 10); want(`${name}: a street, a first miss: the board answers`, r1 === `The board buzzes: "${(tot + 10).toLocaleString('en-US')}? This street needs less than that."`, r1);
        if (OUT) await T.shot(`story_${name}_v_board`);
        r1 = await fillA(tot - 10); want(`${name}: a second miss: Lumi, naming no operation`, r1 === 'Lumi: "Start with the hundreds on the board. Then the tens."', r1); }
      await fillA(tot); await T.readAll(); }
    want(`${name}: every street: the last line sends the child back to Lumi`, /That's every street! Lumi will want these numbers, back at the Council Hall\.$/.test(await T.said(1)) && await p.evaluate(() => vDone('survey')), await T.said(1));
    want(`${name}: the new lines name no maths, and say no "Tap", "Your job" or "You earn a card"`, await p.evaluate(() => !/\b(add|adding|subtract|take away|sum|regroup|maths?)\b|\bTap\b|Your job|You earn a card/i.test(Object.values(VLUMI).map(x => x.join(' ')).join(' ') + ' ' + lines.map(l => l.text || '').join(' ').replace(/Maths word[^.]*\./g, ''))));
    // [v134.3] the plan table, in Lumi's voice; help after a miss; the goals, chosen together
    await p.evaluate(() => { try { closeToy(); } catch (e) {} vGo('hall', .5); act('talk council'); }); await p.waitForFunction(() => /You have both numbers/.test((lines[lines.length - 1] || {}).text || ''), null, { timeout: 8000 }).catch(() => {});
    want(`${name}: Lumi, with both numbers: "Come to the plan table with me"`, /^Lumi: "You have both numbers! Come to the plan table with me\./.test(await T.said(1)), await T.said(1));
    await p.evaluate(() => { try { closeToy(); } catch (e) {} act('use table'); }); await p.waitForFunction(() => !!widget && widget.kind === 'short', null, { timeout: 8000 }).catch(() => {}); await T.readAll();
    want(`${name}: the plan table's first step: Lumi asks, and no maths word before the first try`, await p.evaluate(() => /Lumi: "A quick answer first\. Which hundred is each street closest to\?"/.test($('toy').innerText) && !/Maths word|Round each/i.test($('toy').innerText)), await p.evaluate(() => $('toy').innerText.slice(0, 200)));
    const fillS = async vals => { await p.evaluate(vals => { const ins = [...document.querySelectorAll('#toy .code input')]; vals.forEach((v, i) => ins[i].value = String(v)); $('try').click(); }, vals); await sleep(150); return msg(); };
    let s1 = await fillS([700, 900, 600]); want(`${name}: a first miss: Lumi says what the answer did`, s1 === 'Lumi tilts her head. "700? I think it\'s more than that."', s1);
    s1 = await fillS([700, 900, 600]); want(`${name}: a second miss: help, in Lumi's voice, on a different number (no street's answer)`, /^Lumi: "Let's look together\. Here is a different number: 320\./.test(s1) && !/750|880|590|800|900|600/.test(s1.replace(/Now look at our three streets[\s\S]*$/, '')), s1);
    await fillS([800, 900, 600]);
    want(`${name}: the plan table writes the sum; Lumi's words only ask (the main thread's decision 10)`, await p.evaluate(() => /^800 \+ 900 \+ 600 =$/.test(($('toy').querySelector('.vsum') || {}).textContent || '') && !/[+−=]/.test(($('toy').querySelector('.q') || {}).textContent || '')), await p.evaluate(() => $('toy').innerText));
    for (const v of [[2300], [600], [2220]]) await fillS(v);
    s1 = await fillS([570]); await T.readAll(); want(`${name}: 570 short, and "estimate" said`, /^The city is 570 short\. Lumi nods\. "Your 600 was a good estimate/.test(await T.said(1)) && await p.evaluate(() => !!(S.words && S.words.estimate)), await T.said(1));
    await p.evaluate(() => { try { closeToy(); } catch (e) {} act('talk council'); }); await p.waitForFunction(() => SAYQ.some(x => /1,650 or more in the tower/.test(x)), null, { timeout: 8000 }).catch(() => {}); await sleep(200);
    const goals = await p.evaluate(() => [(lines[lines.length - 1] || {}).text || ''].concat(SAYQ));   // [134.4] the second part waits behind "Go on"
    want(`${name}: [134.4] the goals' first part shows "Go on"`, await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} return !!$('saynext'); }));
    want(`${name}: the goals, in two bubbles: the Council asks the cadet to choose (the main thread's decision 4)`, /^Lumi: "There isn't enough for everyone\. So we ask you to choose, Cadet\./.test(goals[0]) && /^"Look at a place to learn about it\. We hope that the happy people will be at least 600 more than the unhappy people: 600 more is enough\. And we hope for 1,650 or more in the tower tomorrow\./.test(goals[1]), goals);
    const wb = await p.evaluate(() => S.words || {});
    want(`${name}: the word book holds "place value" and "total", each with the child's moment`, /place value/.test((wb.placevalue || {}).m || '') && /each street's total/.test((wb.total || {}).m || ''), JSON.stringify(wb));
    await p.evaluate(() => { try { closeToy(); } catch (e) {} }); await p.click('#m_words'); await sleep(300);
    const book = await p.evaluate(() => ({ vis: !!$('wordbook') && getComputedStyle($('wordbook')).display !== 'none', txt: $('wordbook').innerText, pics: $('wordbook').querySelectorAll('svg').length }));
    want(`${name}: the word book opens from More, with its words, moments and tiny pictures`, book.vis && /place value/.test(book.txt) && /total/.test(book.txt) && /You found each street's total/.test(book.txt) && /estimate/.test(book.txt) && book.pics === 3, JSON.stringify(book));
    await T.shot(`story_${name}_wordbook`);
    if (full) { await p.reload(); await sleep(1500); await T.readAll(); want('the word book keeps its words after a reload', await p.evaluate(() => !!(S.words && S.words.placevalue && S.words.total))); }
    want(`${name}: no page errors (V)`, !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- F: old saves from 124.21 (docs/index.html), at four J4 stages, opened in 125
  for (const stage of ['asked', 'three', 'chart', 'fixed', 'before', 'after']) {
    const ctx = await b.newContext({ viewport: { width: 1180, height: 745 } }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(OLD); await sleep(700); const ver = await p.evaluate(() => $('t_ver').textContent);
    await p.click('#cadpick [data-cad="5"]'); await sleep(250); await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
    const st = await p.evaluate(stage => { const J = TJ(), t = TS(); if (stage === 'before') { save(); return null; }
      J.j2 = { tries: 0 }; tjJ2Win(); J.done.j3 = true;
      const w = TJROOMS.map((r, i) => tjWarmOf(i));
      if (stage === 'three' || stage === 'chart' || stage === 'fixed') { [0, 1, 2].forEach(i => J.rec[i] = w[i].t); J.seen.ch3 = true; J.seen.reports = true; }
      if (stage === 'chart' || stage === 'fixed') { [3, 4].forEach(i => J.rec[i] = w[i].t); J.j4 = { bars: w.map(x => x.t), chartOk: true }; }
      if (stage === 'fixed') J.j4.fixed = true;
      if (stage === 'after') { J.j4 = { bars: w.map(x => x.t), chartOk: true, fixed: true }; J.done.j4 = true; tPowerBack(true); }
      save(); return JSON.stringify({ rec: J.rec, j4: J.j4 }); }, stage);
    await p.goto(FILE); await sleep(1500); const T = tools(p); await T.readAll();
    const now = await p.evaluate(() => ({ ver: $('t_ver').textContent, mode: S.mode, hunt: tjJ4Asked(), told: tjJ4Told(), rec: TJ().rec, j4: TJ().j4, power: TS().power }));
    want(`old save (${ver}, ${stage}): opens in 125 or later on Tally Station`, parseFloat((now.ver.match(/version ([\d.]+)/) || [])[1]) >= 125 && now.mode === 'tally' && /124\.21/.test(ver), now);
    if (st) want(`old save (${stage}): notes and chart kept`, JSON.stringify({ rec: now.rec, j4: now.j4 }) === st, JSON.stringify(now));
    const m = await T.call();
    const exp = { asked: ['Where should I look?', 'What does the sign mean?', 'What do I do with the numbers?', 'Goodbye.'], three: ['Where should I look?', 'What does the sign mean?', 'What do I do with the numbers?', 'Goodbye.'],
      chart: ['Which room is it?', 'Which way do I turn the dial?', 'Goodbye.'], fixed: ['What now?', 'Goodbye.'], before: ['What happened here?', 'What should I do?', 'Goodbye.'], after: ['What should I do?', 'Goodbye.'] }[stage];
    want(`old save (${stage}): the diagnosis counts as given, nothing asked twice: the call's choices`, JSON.stringify(m) === JSON.stringify(exp), m);
    if (stage === 'asked' || stage === 'three') { await T.room('engine'); await p.evaluate(() => tSpot('thermo')); await sleep(300);
      want(`old save (${stage}): a thermometer opens (its example first, if not yet done together; no report needed)`, await p.evaluate(() => !!$('tjob') && !$('tjob').hidden && !/^A thermometer on the wall, with a small sign above it\.$/.test(lines[lines.length - 1].text || '')) && (stage === 'asked' || await p.evaluate(() => !!$('tjn')))); }
    want(`old save (${stage}): no page errors`, !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- I: the new lines
  { const { ctx, p } = await open(1180, 745); await tally(p, 6);
    const L = await p.evaluate(() => [].concat(Object.keys(TCALL).map(k => TCALL[k].slice(1).filter(Boolean).join(' ')), Object.keys(TNOKTALK).map(k => TNOKTALK[k][1] || ''), Object.keys(THINT).map(k => THINT[k]), Object.values(TPOWW0), Object.values(TPOWW1), Object.keys(TCALL).map(k => TCALL[k][0]), Object.keys(TNOKTALK).map(k => TNOKTALK[k][0])).filter(Boolean));
    const ALL = L.concat(Object.values(A)).join(' ‖ ').replace(/Tally Station/g, 'the station');      /* the station's name is not the maths */
    want('no new line names the maths', !/\b(maths?|add|adding|subtract|take away|difference|graph|measure|measuring|tally|total|sum|range of|bar graph)\b/i.test(ALL), (ALL.match(/\b(maths?|add|adding|subtract|take away|difference|graph|measure|measuring|tally|total|sum|bar graph)\b/ig) || []).join(','));
    want('no new line says "Tap", "Your job" or "You earn a card"', !/\bTap\b|Your job|You earn a card/.test(ALL));
    const rooms = ['Living Quarters', 'Greenhouse', 'Food Storage', 'Engine Room'];
    want('no call answer names a warmth room, except the list of all five', Object.keys(await p.evaluate(() => TCALL)).length > 0 && await p.evaluate(rooms => Object.keys(TCALL).filter(k => k !== 'look').every(k => !rooms.some(r => (TCALL[k][1] || '').indexOf(r) >= 0 || (TCALL[k][2] || '').indexOf(r) >= 0)), rooms));
    await ctx.close(); }

  await b.close();
  console.log(bad.length ? `FAILED ${bad.length} of ${n}` : `ok: the story sample, ${n} checks passed`); process.exit(bad.length ? 1 : 0);
})();

// Version 120: the end of the road on Tally Station, played as a child, at iPad sideways, iPad upright and a phone.
//   J13 the map in the beeps: Mission Control asks once the star count is done, and says where; the radio opens the job first; "Show me" does the old printout together and comes back (v128)
//     (a finished example about a different signal); real taps on the grid: a wrong dot says it does not fit the rule; the last two right dots
//     close the outline: Planet Nourish, with water; a card. Kept after a reload.
//   The crew's game: the card table without the cards answers in the story; with the three cards, the scoreboard lights (J15), with no Handbook first (v128)
//     first; the right answer, then the Chief's game: the battle opens with "A game of cards with Chief Nok" (the first game free); leaving it
//     counts nothing; a rematch says it uses one practice battle.
//   The launch: the console says what is still needed until the road is done; then the Chief hands over the Engine upgrade (U-EC, Level 2,
//     HP +4, AP +5 since 124.21; it was +3) once; Mission Control: "Operation Stardust is go"; the space doors open; Planet Nourish, the crew safe; back at the station.
//     A cadet who already owns U-EC gets no second one.
//   The pull's end: the two notes shown to the Chief, then Mission Control on the Control Room screen: a shaded zone on the space map.
//   The birthday hunt's end: Ravi's recorder in the radio: a tally, then a bar graph; when every bar is set, the picture. No card (the epic card is Marc's).
//   Every label in the new pictures is at least 12 px. Nothing speaks unless Read to me is tapped. No page errors.
// Run: node checks/tally_end_test.js [folder for pictures]
const { chromium } = require('playwright'); const path = require('path'); const { togPlay } = require('./tog_play');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2], bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {}
      const get = k => +(sessionStorage.getItem(k) || 0), put = (k, v) => sessionStorage.setItem(k, String(v));
      Object.defineProperty(window, '__spoke', { get: () => get('e_spoke'), configurable: true }); Object.defineProperty(window, '__readTaps', { get: () => get('e_taps'), configurable: true });
      try { speechSynthesis.speak = () => put('e_spoke', get('e_spoke') + 1); } catch (e) {}
      document.addEventListener('click', e => { const bt = e.target.closest && e.target.closest('button'); if (bt && /Read to me/.test(bt.textContent)) put('e_taps', get('e_taps') + 1); }, true); });
    await p.goto(FILE); await sleep(700);
    await p.click('#cadpick [data-cad="6"]'); await sleep(200);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
    const readAll = () => p.evaluate(() => { try { while (READ.open) readOk(true); for (let n = 0; SAYQ.length && n < 20; n++) { sayNextPart(); while (READ.open) readOk(true); } } catch (e) {} });   // [134.4] and "Go on" through a line in parts, as a child does
    const last = () => p.evaluate(() => [(lines[lines.length - 1] || {}).text || ''].concat(SAYQ).join(' '));   // [134.4] with any parts waiting behind "Go on"
    const panel = () => p.evaluate(() => $('tjob') && !$('tjob').hidden ? $('tjob').innerText + ' ' + ($('toy') ? $('toy').innerText : '') : '');
    const shot = async n => { if (OUT) { await sleep(250); await p.screenshot({ path: path.join(OUT, `end_${name}_${n}.png`) }); } };
    const place = r => p.evaluate(r => { try { tjClose(); } catch (e) {} TS().room = r; save(); TALLY.api.refresh(); tLight(); }, r);
    const spot = id => p.evaluate(id => { const R = GMQRooms.ROOMS[S.tally.room], sp = R.spots.find(s => s.id === id); tSpot(sp.id); return !!sp; }, id);
    const button = re => p.evaluate(src => { const re = new RegExp(src), bt = [...document.querySelectorAll('#toy button, #tjob button')].find(b => re.test(b.textContent)); if (bt) { bt.click(); return true; } return false; }, re.source);
    const minFont = () => p.evaluate(() => { let m = 99; document.querySelectorAll('#tjob svg text').forEach(t => { const r = t.getBoundingClientRect(); if (r.height > 0 && t.textContent.trim()) m = Math.min(m, r.height); }); return m; });
    const gridTap = (x, y) => p.evaluate(([x, y]) => { const svg = $('tjob').querySelector('.tjwide svg'), g = svg.querySelector('[data-t="grid"]'), pt = svg.createSVGPoint(); { const r0 = svg.getBoundingClientRect(), Lb = $('tjob'); const px = r0.left + (50 + x * 44) / 520 * r0.width, py = r0.top + (470 - y * 44) / 520 * r0.height; if (px < 0 || px > innerWidth || py < 0 || py > innerHeight) { Lb.scrollLeft += px - innerWidth / 2; Lb.scrollTop += py - innerHeight / 2; } } pt.x = 50 + x * 44; pt.y = 470 - y * 44; const q = pt.matrixTransform(svg.getScreenCTM()); const el = document.elementFromPoint(q.x, q.y); (el && el.closest && el.closest('[data-t="grid"]') ? el : g).dispatchEvent(new MouseEvent('click', { clientX: q.x, clientY: q.y, bubbles: true })); return el === g ? true : 'hit ' + (el ? el.tagName + '.' + (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className) + '#' + el.id : 'nothing') + ' at ' + Math.round(q.x) + ',' + Math.round(q.y) + ' (window ' + innerWidth + 'x' + innerHeight + ', scrollY ' + scrollY + ')'; }, [x, y]);
    await readAll();
    // the road so far: every job but J13 and the launch
    await p.evaluate(() => { const t = TS(), J = TJ(); ['j2', 'j3', 'j4', 'j5', 'j7', 'j8', 'j9', 'j12'].forEach(k => J.done[k] = true); J.asked4 = J.asked56 = J.askedC = J.asked9 = J.asked12 = true; J.j6 = { tries: 0 }; tPowerBack(true); t.chief = 'free'; save(); tjJ6Win(); });
    await readAll();
    const mc = await last();
    want(`${name}: after the star count, Mission Control asks for the radio's beeps and says where (the Listening Room)`, /strange signal again/.test(mc) && /in the Listening Room, by the radio/.test(mc), mc);
    want(`${name}: J13 is an open job, in the Listening Room`, await p.evaluate(() => tOpenJobs().some(x => x.job === 'j13' && x.room === 'listening')));
    // the console before the road is done
    await place('hangar'); await spot('console'); const c0 = await last();
    want(`${name}: the launch console says what is still needed, in the story, and what is open`, /Not ready\. Needed: a course/.test(c0) && /Open jobs: /.test(c0), c0);
    // J13
    await place('listening'); await spot('radio'); await sleep(200);
    want(`${name}: [v128] the radio opens J13 first, with a quiet "Show me" (no example in front of it)`, !/an example, together/i.test(await panel()) && await p.evaluate(() => !!$('tjshowme') && $('tjshowme').classList.contains('quiet')), (await panel()).slice(0, 200));
    await p.evaluate(() => $('tjshowme').click()); await sleep(250);
    want(`${name}: "Show me": Ravi's old printout, done together`, /an example, together/i.test(await panel()) && /First burst: steps across/.test(await panel()), (await panel()).slice(0, 200));
    await shot('1_printout'); const pl = await togPlay(p); want(`${name}: the printout: the game's dot, one with help, two alone`, pl.length === 1 && pl[0].key === 'printout' && pl[0].steps.join(' ') === 'i we you you', JSON.stringify(pl));
    want(`${name}: then the star joins up`, /drew a star/.test(await panel()), (await panel()).slice(0, 200)); await button(/Now the radio/); await sleep(200);
    want(`${name}: the example's last button goes back to the radio's job`, await p.evaluate(() => widget && widget.job === 'j13' && !!$('tjshowme')));
    want(`${name}: J13 fills the picture with the radio's grid and the new beeps`, await p.evaluate(() => !!$('tjob').querySelector('.tjwide svg [data-t="grid"]') && document.querySelectorAll('#tjob .tj13done, #tjob .tj13big').length >= 8 && document.querySelectorAll('#tjob .tj13big .tj13bs i').length >= 4));
    want(`${name}: J13's labels are at least 12 px`, (await minFont()) >= 12, await minFont());
    await shot('2_j13');
    const v = await p.evaluate(() => tjNums5()), n = v.dots.length, a = v.dots[n - 2], bdot = v.dots[n - 1];
    const wrong = [a[0] === 1 ? 2 : a[0] - 1, a[1]];
    const hitGrid = await gridTap(wrong[0], wrong[1]); await sleep(150);
    want(`${name}: a real tap lands on the grid`, hitGrid === true, hitGrid);
    const wm = await p.evaluate(() => $('tjmsg').textContent);
    want(`${name}: a wrong dot shows at once, and does not fit the rule`, /That dot doesn't fit the rule/.test(wm) && (await p.evaluate(() => TJ().j13.got)) === 0, wm);
    await gridTap(a[0], a[1]); await sleep(150); await gridTap(bdot[0], bdot[1]); await sleep(250);
    const cardsBefore = await p.evaluate(() => S.cards.length);
    want(`${name}: the last two right dots close the outline: Planet Nourish, with water; a card`, await p.evaluate(() => TJ().done.j13) && /Planet Nourish/.test(await panel()) && /It has water/.test(await panel()) && /You earn a card/.test(await panel()), (await panel()).slice(0, 300));
    await shot('3_nourish'); await button(/Step back/); await readAll();
    // reload: kept
    await p.reload(); await sleep(1600); await readAll();
    want(`${name}: after a reload, J13 is still done, and the launch is an open job in the Hangar`, await p.evaluate(() => TJ().done.j13 && tOpenJobs().some(x => x.job === 'launch' && x.room === 'hangar')));
    // the crew's game
    await place('common'); await spot('cardTable'); const t0 = await last();
    want(`${name}: the card table without the crew's cards answers in the story`, /three empty seats/.test(t0) && !/comes soon/.test(t0), t0);
    await p.evaluate(() => { const t = TS(); ['teo', 'ada', 'ravi'].forEach(k => { t.found[k] = 1; tGive(k); }); save(); });
    await spot('cardTable'); await button(/Put a card at each empty seat/); const t1 = await last();
    want(`${name}: with the three cards, the scoreboard lights, and J15 opens`, /scoreboard flickers and lights up/.test(t1) && await p.evaluate(() => TJ().asked15 && tOpenJobs().some(x => x.job === 'j15')), t1);
    await p.evaluate(() => { TJ().seen.ch2 = false; save(); }); await spot('cardTable'); await sleep(150);
    want(`${name}: [v128] J15 opens first, even when the Handbook's chapter 2 was never read`, !/Station Handbook/i.test(await panel()) && await p.evaluate(() => !!$('tjshowme')), (await panel()).slice(0, 120));
    if (!/scoreboard/.test(await panel())) await p.evaluate(() => tjJ15Start());
    want(`${name}: J15 fills the picture: the scoreboard, a key`, /Card games won/.test(await panel()) || await p.evaluate(() => /Card games won/.test($('tjob').querySelector('svg').textContent)));
    want(`${name}: J15's labels are at least 12 px`, (await minFont()) >= 12, await minFont());
    await shot('4_j15');
    await p.evaluate(() => { const v = tjNums5(); $(v.more === 'Nok' ? 'tjteo' : 'tjnok').click(); $('tjn').value = String(v.by); $('tjok').click(); });
    want(`${name}: the wrong name: "Ha! ... won fewer games. Count again." (v128: says what the answer did)`, /Ha! \w+ won fewer games\. Count again\.|Me\? Ha! I won fewer games\. Count again\./.test(await p.evaluate(() => $('tjmsg').textContent)));
    await p.evaluate(() => { const v = tjNums5(); $(v.more === 'Nok' ? 'tjnok' : 'tjteo').click(); $('tjn').value = String(v.by); $('tjok').click(); }); await readAll();
    const j15 = await last();
    want(`${name}: the right answer: she laughs, and offers a game of cards`, /laughs out loud/.test(j15) && /A game of cards, Cadet\?/.test(j15), j15);
    const left0 = await p.evaluate(() => batLeft());
    await button(/Play cards with the Chief/); await sleep(1500);
    const title = await p.evaluate(() => { const f = document.querySelector('#gmqbattle iframe'); try { const d = f.contentDocument; const t = d.querySelector('#otitle'); return t ? t.textContent : ''; } catch (e) { return 'x'; } });
    want(`${name}: the Chief's game opens: "A game of cards with Chief Nok"`, await p.evaluate(() => GMQBattleOwn.isOpen()) && title === 'A game of cards with Chief Nok', title);
    await shot('5_chief_game');
    await p.evaluate(() => GMQBattleOwn.close({ why: 'backed out' })); await sleep(400); await readAll();
    want(`${name}: leaving the first game counts no battle`, (await p.evaluate(() => batLeft())) === left0 && !(await p.evaluate(() => GMQBattleOwn.isOpen())), [left0, await p.evaluate(() => batLeft())]);
    await p.evaluate(() => { TJ().cgPlayed = 1; save(); }); await spot('cardTable'); const re = await last();
    want(`${name}: a rematch says it uses one practice battle (or that none are left)`, /uses one practice battle|no practice battles left/.test(re), re);
    // the pull
    await p.evaluate(() => { const t = TS(); t.found.pilot = t.found.voltara = 1; save(); }); await place('food'); await p.evaluate(() => tThing('chief')); await readAll();
    want(`${name}: the Chief can be shown the two notes`, await button(/Show her the two notes/));
    const pc = await last(); want(`${name}: she sends you to Mission Control`, /Ravi said the pull and the signal come from the same place/.test(pc) && /Control Room/.test(pc), pc);
    await place('control'); await spot('mcScreen'); await button(/Tell Mission Control about the pull/); const pm = await last();
    want(`${name}: Mission Control: the pull is waiting; a shaded zone on the space map`, /It's waiting\./.test(pm) && await p.evaluate(() => S.pullZone === true), pm);
    want(`${name}: the space map draws the zone without an error`, await p.evaluate(() => { try { drawSpace(0); return true; } catch (e) { return e.message; } }));
    // Ravi's recording
    await p.evaluate(() => { tGive('recorder'); save(); }); await place('listening'); await spot('radio');
    await button(/Plug in Ravi's recorder/); await sleep(200);
    want(`${name}: the recorder plays the first signal: a strip of bursts and a tally`, /Ravi's recording/i.test(await panel()) && /Tally each burst/.test(await panel()), (await panel()).slice(0, 150));
    await shot('6_ravi_tally');
    for (let i = 0; i < 8; i++) { const nn = await p.evaluate(i => TRAVI[i], i); for (let k = 0; k < nn; k++) await p.evaluate(i => { const r = document.querySelector(`#tjob [data-t="ta${i}"]`); r.click(); }, i); }
    await button(/My tally is done/); await sleep(150);
    want(`${name}: a right tally goes on to the bar graph`, await p.evaluate(() => TJ().ravi.step === 'bars'));
    await p.evaluate(() => { const s = TJ().ravi; s.bars = TRAVI.slice(); s.bars[7] = 0; save(); tjRavi(); });
    const cards0 = await p.evaluate(() => S.cards.length);
    await p.evaluate(() => { const svg = $('tjob').querySelector('svg'), e = svg.querySelector('[data-t="b7"]'), pt = svg.createSVGPoint(), r = e.getBBox(); pt.x = r.x + r.width / 2; pt.y = 280 - 31.25 * 7; const q = pt.matrixTransform(svg.getScreenCTM()); e.dispatchEvent(new MouseEvent('click', { clientX: q.x, clientY: q.y, bubbles: true })); }); await sleep(200);
    want(`${name}: when every bar is set, the picture: a ship on the ground, someone waving; a call for help`, await p.evaluate(() => TJ().done.ravi) && /a ship on the ground/.test(await panel()) && /call for help/.test(await panel()), (await panel()).slice(0, 200));
    want(`${name}: no card for Ravi's puzzle (the epic card is still Marc's)`, (await p.evaluate(() => S.cards.length)) === cards0);
    await shot('7_ravi_picture'); await button(/Step back/);
    // the launch
    const uec0 = await p.evaluate(() => S.cards.filter(c => c.id === 'U-EC').length);
    await place('hangar'); await spot('console'); await sleep(200);
    const l0 = await panel();
    want(`${name}: the launch begins with the Chief and the Engine upgrade: Level 2, HP +4, AP +5 (Marc, 7 December), in every battle with your own cards`, /Engine Core is now Level 2: HP \+4 and AP \+5\. It stays with your ship in every battle with your own cards\./.test(l0), l0.slice(0, 300));
    want(`${name}: the upgrade card U-EC is given once`, (await p.evaluate(() => S.cards.filter(c => c.id === 'U-EC').length)) === uec0 + 1);
    await shot('8_engine');
    const words = []; for (let k = 0; k < 4; k++) { await button(/^Next$/); await sleep(200); words.push(await panel()); if (k === 1) await shot('9_launch'); if (k === 2) await shot('10_nourish'); }
    want(`${name}: Mission Control: "Operation Stardust is go"`, /Operation Stardust is go/.test(words[0]), words[0].slice(0, 200));
    want(`${name}: the space doors open`, await p.evaluate(() => TS().launched === true));
    want(`${name}: Planet Nourish: the crew safe, their cards given back`, /Commander Ada, Pilot Teo and Listener Ravi/.test(words[2]) && /All three well/.test(words[2]) && /give them back their cards/.test(words[2]), words[2].slice(0, 300));
    want(`${name}: back at Tally Station: Operation Stardust is complete`, /Operation Stardust is complete/.test(words[3]), words[3].slice(0, 200));
    await button(/Back to the station/); await readAll();
    want(`${name}: the launch is done; nothing is open; Hint says so`, await p.evaluate(() => TJ().done.launch && !tOpenJobs().length) && /Operation Stardust is complete/.test(await p.evaluate(() => { act('hint'); return (lines[lines.length - 1] || {}).text; })));
    await spot('console'); want(`${name}: the console afterwards answers in the story`, /The launch console is quiet/.test(await last()), await last());
    // a cadet who already owns U-EC: no second one
    await p.evaluate(() => { const J = TJ(); J.done.launch = false; save(); });
    await spot('console'); await sleep(150);
    want(`${name}: a cadet who already owns U-EC gets no second one; the Chief says it is already Level 2`, /already Level 2/.test(await panel()) && (await p.evaluate(() => S.cards.filter(c => c.id === 'U-EC').length)) === uec0 + 1, (await panel()).slice(0, 200));
    await p.evaluate(() => { tjClose(); TJ().done.launch = true; save(); });
    want(`${name}: nothing spoke unless the child tapped Read to me`, await p.evaluate(() => window.__spoke <= window.__readTaps), await p.evaluate(() => window.__spoke + '/' + window.__readTaps));
    want(`${name}: no page errors`, !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close(); }
  await b.close();
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Tally Station, the end of the road: J13, J15 and the Chief\'s game, the pull, Ravi\'s recording, the launch and the Engine upgrade.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

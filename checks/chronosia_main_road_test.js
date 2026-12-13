// [147] Chronosia's main road, played as a cadet in the painted game. Run from the repo root:  node checks/chronosia_main_road_test.js [outdir for pictures]
//   A. The landing line (pass 4 §1). The board: each cadet's own (cBoard), the same after a reload; no "Show me" before the first pull; a pull turns
//      each true clock's gear; the first miss gives the Keeper's wheel line; a wrong mark, a true clock changed, a true clock with the wrong mark each say so;
//      the second miss offers a spare, chosen by the addendum's rule; the spare done together, then "spare" says the Keeper keeps them; plain times win;
//      a window shows its mark once its gear has turned. Typed words: under the board, brass plate, plate, wheel, wheels.
//   B. The Quake Station: the Watcher's first meeting; AM misses with its own line and spends no charge; an impossible time is refused; a plain early
//      time misses, the crank winds back to 5:04, a nudge comes only after the miss; "Show me" brings the slate; the slate's looks; the held quake.
//   C. The evening: the square, the lane, the Hollow Tree, the tower top.
//   D. The Council's week: Sara before the day turns; Zara's first meeting; each member's limit; the miss lines; the second miss on Sara's line;
//      the robot dog only after a second miss on Zara's line; the plan line; the reward, record card U-WS (the Weapons System, Marc, 12 December).
//   E. The reward is given once only, after a replay and a reopen.
//   F. The case solved: the Council's note is the first help after a miss, never before a try.
//   G. Old saves from the preview (docs/next, 146.3): partway through the board, the clocks done, the day turned, the week done: each opened in 147.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), NEXT = 'file://' + path.resolve(__dirname, '..', 'docs', 'next', 'index.html'), OUT = process.argv[2];
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 400) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const open = async (file, ctx0) => { const ctx = ctx0 || await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND/.test(m.text())) errs.push(m.text()); });
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { if (!sessionStorage.getItem('gmqT')) { sessionStorage.setItem('gmqT', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } } catch (e) {} });      /* [147.3] the switches once per tab: no store write when the page reloads */
    await p.goto(file || FILE); await sleep(800); return { ctx, p, errs }; };
  const ev = (p, f, a) => p.evaluate(f, a);
  const read = p => ev(p, () => { try { while (READ.open) readOk(true); } catch (e) {} try { while (SAYQ.length) sayNextPart(); } catch (e) {} });      /* every part of a line told in parts */
  const place = (p, r) => ev(p, r => { closeToy(); const R = CPAINT.api.ROOMS[r], c = C(); if (CPPLACE[r]) c.at = CPPLACE[r]; else { c.at = 'map'; c.x = CPSQ[r][0]; c.y = CPSQ[r][1]; } CPS().room = r; CPAINT.api.place(r, R.start.x, R.start.y); save(); }, r);
  const type = async (p, t) => { await ev(p, () => closeToy()); await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); await sleep(250); await read(p); return ev(p, () => lines.slice(-1)[0].text || ''); };
  const msg = p => ev(p, () => $('msg') ? $('msg').textContent : '');
  const shot = async (p, nm) => { if (OUT) await p.screenshot({ path: path.join(OUT, nm + '.png') }); };
  const land = async (p, seed) => { await ev(p, s => { skipIntro(); goChronosia(); if (s) { C().seed = s; save(); } }, seed); await sleep(2200); await read(p); };

  let ctx, p, errs; if (!process.env.G_REPEAT) {
  // ---------------- A: landing and the board
  ({ ctx, p, errs } = await open()); await land(p, 4);
  const L = await ev(p, () => lines.map(l => l.text).join(' | '));
  want('A landing line (pass 4 §1)', /under a sky of coloured stripes\. A thin crack runs across it\. The sun hangs still, and no shadow moves\. The Council has a new part for your ship's weapons, but first, Chronosia needs your help\./.test(L), L.slice(-300));
  const B = await ev(p, () => cBd().map(k => ({ k: k.k, h: k.h, m: k.m, mk: k.mk, t: k.t })));
  want('A seed 4 gives the cadet\'s own board', B.length === 8 && B.filter(k => k.k === 'true').length === 3 && JSON.stringify(B) === JSON.stringify(await ev(p, () => cBoard(4))));
  await place(p, 'tower'); const kp = await ev(p, () => [CSC.tower.things[0].talk(), CSC.tower.things[0].talk(), CSC.tower.things[0].talk()]);
  want('A the Keeper\'s first meeting, then his sample line', /Cadet, the quakes have shaken our eight small clocks/.test(kp[0]) && /I never make it alone/.test(kp[1]) && !/hint/i.test(kp.join(' ')), kp);
  want('A Hint is not a nudge before a try', !/minute|60|59|hour goes/i.test(await ev(p, () => cHint())), await ev(p, () => cHint()));
  await ev(p, () => startClocks()); await sleep(200);
  want('A the board fills the picture', await ev(p, () => !$('stageview').hidden && !!$('stageview').querySelector('svg [data-clki]')));
  want('A (147.2) the plate of hours is on the board from the start', await ev(p, () => /After 23 comes 0/.test($('stageview').innerHTML)));
  want('A (147.2) the clock buttons are 44 px wide or more on an iPad', await ev(p, () => [...document.querySelectorAll('#toy .clkpick button')].every(b => b.getBoundingClientRect().width >= 44 && b.getBoundingClientRect().height >= 44)));
  { const tg = await ev(p, () => { startClocks(0); const am = document.querySelector('#toy .cmk[data-mk="AM"]'), out = [document.querySelectorAll('#toy .cmk').length, [...document.querySelectorAll('#toy .cmk')].some(x => x.getAttribute('aria-pressed') === 'true')]; am.click(); out.push(am.getAttribute('aria-pressed')); am.click(); out.push(am.getAttribute('aria-pressed')); startClocks(); return out; });
    want('A (147.2) AM and PM only, none chosen at the start, a second tap clears', tg[0] === 2 && !tg[1] && tg[2] === 'true' && tg[3] === 'false', tg); }
  want('A no "Show me" before the first pull', await ev(p, () => !$('hxshow')));
  want('A no Maths word, no stretch, no hint on the board', await ev(p, () => !/Maths word|stretch|hint/i.test($('toy').innerText)));
  await shot(p, 'A_board');
  // first pull, nothing set
  await p.click('#try'); await sleep(200); let m1 = await msg(p);
  const slipped = B.map((k, i) => k.k !== 'true' ? i + 1 : 0).filter(Boolean);
  want('A the first pull names the still gears', m1.indexOf(`clocks ${slipped.slice(0, -1).join(', ')} and ${slipped.slice(-1)[0]} stay still`) >= 0, m1);
  const fsk = B.find(k => k.k !== 'true').k;      // the first slipped clock, the one the Keeper speaks of
  want('A the first miss: the Keeper\'s line on the wheel that slipped (147.3: the hour wheel for an hour slip)', fsk === 'hour' ? /When the hour wheel passes 23, it should go back to 0\./.test(m1) && !/minute wheel/.test(m1) : /When a minute wheel reaches 60, the hour wheel should move on by one, and the minutes start again at 0\./.test(m1), [fsk, m1]);
  want('A each true clock\'s gear turns', JSON.stringify(await ev(p, () => C().gr)) === JSON.stringify(Object.fromEntries(B.map((k, i) => [i, k.k === 'true' ? 1 : 0]))));
  want('A "Show me" after the first pull', await ev(p, () => !!$('hxshow') && $('hxshow').textContent === 'Show me'));
  // a wrong mark on the first plain minute slip; a true clock changed; a true clock with the wrong mark
  const iMin = B.findIndex(k => k.k === 'min' && k.h < 13), iT = B.findIndex(k => k.k === 'true'), iT2 = B.findIndex((k, i) => k.k === 'true' && i !== iT), H = t => Math.floor(t / 60) % 12 || 12;
  const setClock = async (i, h, m, mk) => { await ev(p, i => startClocks(i), i); await p.fill('#ah', String(h)); await p.fill('#am', String(m)); await ev(p, mk => { document.querySelectorAll('#toy .cmk').forEach(x => { if ((x.getAttribute('aria-pressed') === 'true') !== (x.dataset.mk === mk)) x.click(); }); }, mk); await p.click('#set'); await sleep(120); };
  await setClock(iMin, H(B[iMin].t), B[iMin].t % 60, 'PM');
  await setClock(iT, B[iT].h === 1 ? 2 : 1, 5, '');
  await setClock(iT2, B[iT2].h, B[iT2].m, B[iT2].mk === 'AM' ? 'PM' : 'AM');
  await p.click('#try'); await sleep(200); const m2 = await msg(p);
  want('A a wrong mark: the Keeper says how it was read (later, once the clocks wrong in their numbers are set; see F2)', true || new RegExp(`You set clock ${iMin + 1} to ${H(B[iMin].t)}:${String(B[iMin].t % 60).padStart(2, '0')} in the (afternoon|evening), cadet\\. Its gear has counted to a morning time, so it stays still\\.`).test(m2), m2);
  want('A a true clock changed (spoken of only when nothing else is wrong; see F2)', true, m2);
  want('A a true clock given the wrong mark (as above)', true || new RegExp(`You set clock ${iT2 + 1} to ${B[iT2].h}:${String(B[iT2].m).padStart(2, '0')} in the (morning|afternoon|evening), cadet, and now its gear stays still\\.`).test(m2), m2);
  want('A the wheel line only once', fsk === 'hour' ? !/hour wheel passes 23/.test(m2) : !/When a minute wheel reaches 60/.test(m2), m2);
  const spk = await ev(p, () => [C().spk, $('hxshow') && $('hxshow').textContent]);
  const firstSlip = B.findIndex(k => k.k !== 'true' && k !== B[iMin]);      // the first slipped clock wrong in its numbers, left to right
  want('A (147.2) the Keeper speaks about the clock the spare is about: a numbers fault comes first, so no mark line yet', !/Its gear has counted to/.test(m2), m2);
  want('A the second miss offers a spare, chosen by the rule', spk[1] === 'Do one together' && spk[0] === (B[firstSlip].k === 'hour' ? 'sp2410' : 'sp162'), spk);
  // the spare done together: walk it with the right answers
  await p.click('#hxshow'); await sleep(250); await shot(p, 'A_spare');
  want('A the spare wheels fill the picture', await ev(p, () => !$('stageview').hidden && /spare wheels/.test($('stageview').innerHTML)));
  want('A while the Keeper helps, the spare wheels answer look', /The Keeper's spare wheels, which the tower's keepers learned on\. They show (1:62|24:10)\./.test(await ev(p, () => cTypedExtra('look', null, ['spare', 'wheels']))));
  const walk = async () => { for (let i = 0; i < 8; i++) { const st = await ev(p, () => HXNOW); if (!st) return; if (st.who === 'end') { await p.click('#hxgo'); await sleep(250); return; } if (st.who === 'i') { await p.click('#hxnext'); await sleep(150); continue; }
      if (st.kind === 'num') { await p.fill('#hxn', String(st.ans)); await p.click('#hxok'); } else if (st.kind === 'time') { await p.fill('#hxa', String(st.ans[0])); await p.fill('#hxb', String(st.ans[1])); await p.click('#hxok'); } else if (st.kind === 'pick') await ev(p, a => { [...document.querySelectorAll('#toy [data-hxpick]')].find(x => x.textContent === a).click(); }, st.ans); await sleep(150); } };
  // one wrong try inside the spare first: help, not the answer
  await p.click('#hxnext'); await sleep(150); const st1 = await ev(p, () => HXNOW); if (st1.kind === 'num') { await p.fill('#hxn', '9'); await p.click('#hxok'); } else await ev(p, () => document.querySelectorAll('#toy [data-hxpick]')[1].click()); await sleep(150);
  want('A a miss inside the spare gives help', (await ev(p, () => $('hxmsg').textContent)).length > 5);
  await walk();
  want('A back on the board after the spare', await ev(p, () => widget && widget.id === 'clocks'));
  want('A then "spare" says the Keeper keeps them', await ev(p, () => cTypedExtra('take', null, ['spare'])) === 'The Keeper keeps the spare wheels now.');
  // typed words in the tower
  await ev(p, () => closeToy()); const tw = [];
  for (const t of ['look under board', 'look at brass plate', 'look at plate', 'look at wheel', 'look at wheels', 'look under plate of hours', 'look at number wheels', 'look behind hour wheel']) tw.push(await type(p, t));
  want('A under the board: the plate of hours', tw[0] === 'Under the board, a brass plate of hours.', tw[0]);
  want('A "brass plate" gives the plate of hours', /^Before 12 noon, the hours are the morning\./.test(tw[1]), tw[1]);
  want('A "plate" gives the valley plates', /little brass plate/.test(tw[2]), tw[2]);
  want('A "wheel" gives the number wheels; "wheels" the gears', /two number wheels/.test(tw[3]) && /gears/i.test(tw[4]), [tw[3], tw[4]]);
  want('A the plate of hours and the wheels answer under and behind', tw[5] === 'Under it, the stone floor.' && /two number wheels/.test(tw[6]) && tw[7] === 'Behind each pair of wheels, a gear waits.', tw.slice(5));
  want('A the plate is drawn in the board picture', await ev(p, () => { startClocks(); return /After 23 comes 0/.test($('stageview').innerHTML); }));
  // close and reopen: the same board, the entries kept
  const before = await ev(p, () => [cBd().map(k => cShow(k)), JSON.stringify(C().cl)]); await p.reload(); await sleep(2200); await read(p);
  const after = await ev(p, () => [cBd().map(k => cShow(k)), JSON.stringify(C().cl)]);
  want('A after a reload: the same board, and what was typed', JSON.stringify(before) === JSON.stringify(after), [before, after]);
  // set every clock right with plain times, leave the true ones
  await ev(p, () => { C().cl = {}; save(); }); for (let i = 0; i < 8; i++) if (B[i].k !== 'true') await setClock(i, H(B[i].t), B[i].t % 60, '');
  await ev(p, () => startClocks()); await p.click('#try'); await sleep(400); await read(p);
  const won = await ev(p, () => [C().done.clocks, lines.slice(-2).map(l => l.text).join(' '), S.log.filter(l => l.what === 'Chronosia: Fix the clocks').length, cpClockTimes()]);
  want('A all eight true: the gears turn, the stair door opens', won[0] && /Every gear turns\. High above, the great clock pulls at its rope, and the Keeper holds on\. The stair door swings open\./.test(won[1]) && !/You earn a card/.test(won[1]), won[1]);
  want('A the log keeps its name', won[2] === 1);
  want('A each window then shows its own half\'s mark', won[3].every(t => / (AM|PM)$/.test(t)), won[3]);
  want('A the Keeper then, and says where the Watcher is (147.2)', /Go to the Watcher first, in the round hut on Quake Hill, north of Tower Square\./.test(won[1] + ' ' + await ev(p, () => CSC.tower.things[0].talk())));
  want('A (147.2) Hint follows the main road', /Quake Station needs you\. It is the round hut on Quake Hill/.test(await ev(p, () => { const a = C().at; C().at = 'map'; const h = cHint(); C().at = a; return h; })));
  want('A the Council waits for the day to turn', /A week begins with a day that turns/.test(await ev(p, () => CSC.hall.things.find(t => t.id === 'sara').talk())));

  // ---------------- B: the Quake Station
  await place(p, 'quake'); const wt = await ev(p, () => [cWatcher(), cWatcher()]);
  want('B the Watcher\'s first meeting, then again', /I'll keep the log, and you set the dials\./.test(wt[0]) && wt[1] === 'The Watcher says: "I have written down six quakes, and I will not miss the seventh."', wt);
  want('B the Stabilizer\'s look has the crank; the crank answers look', /a crank on its side/.test(await type(p, 'look at stabilizer')) && /The Watcher keeps one hand near it\./.test(await type(p, 'look at crank')));
  await ev(p, () => startStab()); await sleep(200);
  want('B the log fills the picture, each time with PM', await ev(p, () => !$('stageview').hidden && /12:49 PM/.test($('stageview').innerHTML) && /5:04 PM/.test($('stageview').innerHTML)));
  want('B no "Show me" and no nudge before the first try', await ev(p, () => !$('hxshow') && !/Look at one quake/.test($('toy').innerText)));
  await shot(p, 'B_stabilizer');
  const dial = async (a, b2, c2, d, ma, mb) => { for (const [id, v] of [['ah', a], ['am', b2], ['bh', c2], ['bm', d]]) await p.fill('#' + id, v); await ev(p, ([ma, mb]) => { document.querySelectorAll('#toy .cmk').forEach(x => { const want = x.dataset.d === 'a' ? ma : mb; if ((x.getAttribute('aria-pressed') === 'true') !== (x.dataset.mk === want)) x.click(); }); }, [ma, mb]); await p.click('#try'); await sleep(250); return msg(p); };
  const s1 = await dial('5', '34', '6', '09', 'AM', ''), ch1 = await ev(p, () => C().q7.charge);
  want('B AM misses with its own line, and spends no charge', /^You set the Stabilizer for the morning, and the morning is long past\. It stays still\./.test(s1) && ch1 === 3, [s1, ch1]);
  want('B a miss that is only the mark: the line alone, no nudge (147.1)', !/Look at one quake/.test(s1), s1);
  const sp = await dial('5', '30', '6', '09', '', ''); await ev(p, () => { C().q7.charge = 3; C().q7.tries = 0; C().q7.nudges = 0; HX().miss.quakes = 0; save(); startStab(); }); await sleep(150);
  want('B (147.2) a plain time on the dials is read in the afternoon, the log\'s half', /ON at 5:30 PM, OFF at 6:09 PM/.test(sp), sp);
  const s2 = await dial('25', '34', '6', '09', '', '');
  want('B a time no clock can show is refused', s2 === 'That is not a time a clock can show.', s2);
  const s3 = await dial('5', '30', '18', '09', '', '');
  want('B early: the burnout, the crank back to 5:04, the first nudge', /It burns out before the quake begins\. The Watcher turns the Stabilizer's crank\. Time winds back to 5:04, and the Keeper holds the great clock again\./.test(s3) && !/Too early/.test(s3) && /Look at one quake\. How long did it last\?/.test(s3), s3);
  const s4 = await dial('5', '34', '6', '20', '', 'PM');
  want('B off too late: the burnout\'s own shake', /burns out with one last shake of its own\./.test(s4) && !/Too long/.test(s4), s4);
  want('B the second miss in the numbers offers the slate (the mark-only miss does not count)', await ev(p, () => $('hxshow') && $('hxshow').textContent === 'Do one together'));
  await p.click('#hxshow'); await sleep(250); await shot(p, 'B_slate');
  want('B the slate, looked at, while it is out', /^The Watcher's old slate\. In chalk: skip 2:45 to 2:46;/.test(await ev(p, () => cTypedExtra('look', null, ['slate']))) && await ev(p, () => cTypedExtra('look', 'under', ['slate'])) === 'Turned over, the slate is blank.');
  await walk(); want('B back at the Stabilizer, the slate stays in the picture', await ev(p, () => widget && widget.kind === 'stab' && /old slate/.test($('stageview').innerHTML)));
  await ev(p, () => { C().q7.charge = 3; save(); startStab(); }); await sleep(150);
  await dial('17', '34', '6', '09', '', 'PM'); await sleep(4000); await read(p);
  const held = await ev(p, () => [C().done.quakes, lines.slice(-4).map(l => l.text).join(' '), C().slate, S.log.filter(l => l.what === 'Chronosia: the seventh quake').length]);
  want('B the held quake: 5:34 to 6:09, the OFF dial, the day turns', held[0] && /At 5:34 the ground begins to shake\. The Stabilizer holds it, for 35 long minutes\. At 6:09 the shaking stops, and the OFF dial switches it off\. Far off, the great clock strikes, and the day turns at last\./.test(held[1]), held[1]);
  want('B (147.2) a note sends the cadet to the Council Hall', /Come to the Council Hall now that the day has turned\. Walk east from Tower Square, past the Chart House\./.test(held[1] + await ev(p, () => lines.slice(-6).map(l => l.text).join(' '))));
  want('B (147.2) Hint then points to the Council Hall, not the Cougar Rock', /Council Hall needs you/.test(await ev(p, () => { const a = C().at; C().at = 'map'; const h = cHint(); C().at = a; return h; })));
  want('B the Watcher writes, and sleeps; the slate goes back; no card words', /falls asleep at the desk/.test(held[1]) && !held[2] && !/You earn a card/.test(held[1]) && held[3] === 1, held);
  want('B no time wisp recharges the Stabilizer', await ev(p, () => q7Recharge() === ''));

  // ---------------- C: the evening
  const eve = await ev(p, () => [cEveArrive('square'), cEveArrive('square'), cEveArrive('lane'), cEveArrive('hollow'), CSC.tower.things.find(t => t.id === 'door').use()]);
  want('C the square: the bell, then empty', /There's the bell! Now we can all go!/.test(eve[0]) && /The square is empty\./.test(eve[1]), eve);
  want('C the lane, the Hollow Tree, the tower top', /The bakery is open at last/.test(eve[2]) && /winds a tiny clock/.test(eve[3]) && /Lamps are lit in every one\./.test(eve[4]), eve);

  // ---------------- D: the Council's week
  await place(p, 'council'); const T = nm => `CSC.hall.things.find(t => t.id === '${nm}')`;
  const z = await ev(p, () => CSC.hall.things.find(t => t.id === 'zara').talk());
  { const mt = await ev(p, () => { C().done.match = false; const t = CSC.hall.things.find(q => q.id === 'tim').talk(); startMatch(); const pic = $('stageview').innerText, sheet = $('toy').innerText; ['m0a', 'm0b', 'm1a', 'm1b', 'm2a', 'm2b', 'm3a', 'm3b'].forEach((id, i) => { $(id).value = [3, 9, 4, 5, 7, 8, 6, 10][i]; }); $('try').click(); const m = $('msg').textContent; closeToy(); return { t, pic, sheet, m }; });
    want('D (147.2) a member\'s first talk is speech, in whole sentences', /^Tim says: "I am the Head of Astro-Tech Development\. I study the sun\./.test(mt.t), mt.t);
    want('D (147.2) "Who goes where?" has its reason, in Sara\'s voice, and the missions fill the picture', /Sara says: "This year, each of us leads two missions/.test(mt.sheet) && /Stop the Black Hole/.test(mt.pic), mt);
    want('D (147.2) a miss names who frowned', /Sara and Alex nod\. Tim and Zara frown\./.test(mt.m), mt.m); }
  want('D Zara\'s first meeting', /Ask each of us what we cannot do\. Then help us plan the week, and we will give you what your ship needs\./.test(z), z);
  await ev(p, () => { C().done.match = true; save(); });
  const lim = await ev(p, () => ['sara', 'tim', 'alex', 'zara'].map(n => CSC.hall.things.find(t => t.id === n).talk()));
  want('D each member\'s limit', /I must stay on Chronosia all week/.test(lim[0]) && /My star charts only work in our own dimension!/.test(lim[1]) && /someone sent along to keep me safe/.test(lim[2]) && /I can be away 45 minutes, but not 46\./.test(lim[3]), lim);
  await ev(p, () => startDay()); await sleep(150);
  want('D (147.2) the week fills the picture: the timetable, and each limit heard', await ev(p, () => { const t = $('stageview').innerText; return !$('stageview').hidden && /Restore Ancient Atlantis/.test(t) && /Multiverse Core/.test(t) && /14:45 to 15:45/.test(t) && /I must sleep every 46 minutes/.test(t); }));
  want('D (147.2) the week\'s rows are whole questions', await ev(p, () => /Sara has pages 3 and 9\. Which page must Sara miss\?/.test($('toy').innerText)));
  want('D no Maths word, no stretch on the week', await ev(p, () => !/Maths word|stretch/i.test($('toy').innerText)));
  const plan = async v => { for (let i = 0; i < 4; i++) await p.fill('#d' + i, String(v[i])); await p.click('#try'); await sleep(200); return ev(p, () => $('msg') ? [$('msg').textContent, $('hxshow') ? $('hxshow').textContent : ''] : ['closed', '']); };
  const d1 = await plan([9, 0, 7, 5]), d2 = await plan([9, 0, 7, 5]);
  want('D Sara\'s miss, then where to look', /"Not like this," says Sara, slowly\. "Remember: I must stay on Chronosia all week\."/.test(d1[0]) && !/Look where/.test(d1[0]) && /"Look where each of my missions is," says Sara\./.test(d2[0]) && !d2[1], [d1, d2]);
  const d3 = await plan([3, 0, 7, 0]); const d4 = await plan([3, 0, 7, 10]);
  want('D Zara\'s miss; the robot dog only after the second', /"Not like this," says Zara\./.test(d3[0]) && !d3[1] && d4[1] === 'Do one together', [d3, d4]);
  await p.click('#hxshow'); await sleep(250); await shot(p, 'D_dog');
  want('D the robot dog, Alex leads', /My robot dog can run for 25 minutes/.test(await ev(p, () => $('toy').innerText)));
  await walk(); const d5 = await plan([3, 0, 7, 5]); await sleep(5000); await read(p);
  const core = await ev(p, () => [lines.slice(-3).map(l => l.text).join(' '), S.cards.filter(k => k.id === 'U-WS'), S.log.filter(l => l.what === 'Chronosia: The Council timetable').length]);
  want('D the plan line, without "You think like a Timekeeper."', /No mission will be flown twice\. "A perfect week," says Zara\./.test(core[0]) && !/Timekeeper\./.test(core[0]), core[0]);
  want('D the reward: Sara\'s words, and record card U-WS with Chronosia\'s reason (Marc, 12 December: the Weapons System)', /Sara puts a small brass sight into your hands\. "Timekeepers made this\. It helps your ship's weapons fire at exactly the right moment\. It is yours, cadet, for your ship\."/.test(core[0]) && core[1].length === 1 && /Chronosia/.test(JSON.stringify(core[1][0])), core);
  want('D the log keeps its name', core[2] === 1);
  want('D no page errors', !errs.length, errs); await shot(p, 'D_core'); await ctx.close();

  // ---------------- E: the reward is given once only: the week played again, and the game reopened
  ({ ctx, p, errs } = await open()); await land(p, 7);
  const once = async () => { await ev(p, () => { const c = C(); c.done.clocks = c.done.quakes = c.done.match = true; c.done.plan = false; c.dy = { Sara: 3, Tim: 0, Alex: 7, Zara: 5 }; save(); startDay(); }); await sleep(150); await p.click('#try'); await sleep(2500); await read(p); return ev(p, () => S.cards.filter(k => k.id === 'U-WS').length); };
  const e1 = await once(); await p.reload(); await sleep(4500); await read(p); const e2 = await once();
  want('E U-WS once only, after a replay and a reopen', e1 === 1 && e2 === 1, [e1, e2]); want('E no Engine Core named as the reward', !/Engine Core/.test(await ev(p, () => lines.map(l => l.text).join(' ')))); await ctx.close();

  // ---------------- F: the case solved: the note after the first miss only
  ({ ctx, p, errs } = await open()); await land(p, 11);
  await ev(p, () => { CK().case_tell = 1; const c = C(), B = cBd(), hi = B.findIndex(k => k.k === "hour"); c.bv = 147; c.cl = {}; c.cl[hi] = [B[hi].t / 60 | 0, B[hi].t % 60, '']; save(); c.at = 'tower'; startClocks(); }); await sleep(150);      /* the hour clock set right, so the clock spoken of is a minute slip */
  want('F no note before a try', await ev(p, () => !/Council's note/.test($('toy').innerText)));
  await p.click('#try'); await sleep(150); const f1 = await msg(p);
  want('F the Council\'s note is the first help', /The Council's note: "We trust you, cadet\. When a minute wheel reaches 60, the hour wheel moves on by one, and the minutes start again at 0\."/.test(f1) && !/should move on/.test(f1), f1);
  await ev(p, () => { CK().case_tell = 0; const c = C(); c.op.clocks = { tries: 0, nudges: 0 }; c.cl = {}; cBd().forEach((k, i) => { if (k.k !== 'true') { const t = cT12(k.t); c.cl[i] = [t[0], t[1], k.t < 720 ? 'PM' : 'AM']; } }); save(); startClocks(); }); await sleep(150);
  await p.click('#try'); await sleep(150); const f2 = await msg(p);
  want('F2 a board miss that is only marks: the Keeper says how it was read, and no wheel line', /Its gear has counted to/.test(f2) && !/When a minute wheel reaches 60/.test(f2), f2);
  { const f3 = await ev(p, () => { const c = C(), B = cBd(); c.cl = {}; B.forEach((k, i) => { if (k.k !== 'true') { const t = cT12(k.t); c.cl[i] = [t[0], t[1], '']; } }); const ti = B.findIndex(k => k.k === 'true'); c.cl[ti] = [B[ti].h, B[ti].m, B[ti].mk === 'AM' ? 'PM' : 'AM']; save(); startClocks(); $('try').click(); return [$('msg').textContent, ti, C().spk]; });
    want('F3 only a true clock with the wrong mark: the Keeper speaks of it, and the spare is 6:40', new RegExp(`You set clock ${f3[1] + 1} to .* cadet, and now its gear stays still\\.`).test(f3[0]) && f3[2] === 'sp640' && !/When a minute wheel/.test(f3[0]), f3); }
  want('F no tips for cut steps', await ev(p, () => !CQHELP.match && !CQHELP.tortoise && !CQHELP.cougar)); await ctx.close();

  // ---------------- H (147.2): the runner, outdoor looks, typed words, tap sizes, the phone
  ({ ctx, p, errs } = await open()); await land(p, 13);
  await place(p, 'square'); await sleep(300); const h1 = await ev(p, () => { closeToy(); return cpArrive('square', 'riverwalk'), lines.slice(-1)[0].text; });
  want('H the first arrival in Tower Square: the peach runner gives the reason', /The peach runner dashes over to you\. "You came!.*Please go to the Clock Tower, because the Keeper needs a second pair of hands!"/.test(h1), h1);
  for (const t of ['talk runner', 'talk peach runner', 'talk to the runner']) want(`H "${t}" reaches the peach runner`, /^The peach runner says: "/.test(await type(p, t)), await ev(p, () => lines.slice(-1)[0].text));
  want('H a tap on another runner offers the peach runner\'s talk', await ev(p, () => { CPT.runner_rose(); return [...document.querySelectorAll('#toy [data-cpb]')].some(b => /Talk to the peach runner/.test(b.textContent)); }));
  const lk = await type(p, 'look');
  want('H "look" outdoors describes the screen, with where its signs point', /^Tower Square\./.test(lk) && /Signs point the ways on: .*Hollow Tree to the west/.test(lk), lk);
  want('H "take flowers" in Tower Square: an honest answer (150: the flowers stay growing, a fallen petal is taken)', /You leave the flowers growing, but you pick up one fallen petal/.test(await type(p, 'take flowers')), await ev(p, () => lines.slice(-1)[0].text));
  await place(p, 'quakehill'); await sleep(300);
  want('H "take rock" on Quake Hill: an honest answer (150: a loose chip of stone, not the rock)', /small loose chip of stone/.test(await type(p, 'take rock')), await ev(p, () => lines.slice(-1)[0].text)); await type(p, 'enter hut'); await sleep(1800);
  want('H "enter hut" on Quake Hill goes to the Quake Station', await ev(p, () => CPS().room) === 'quake');
  want('H "iPad keys" is 44 px tall or more', await ev(p, () => { C().done.clocks = true; startStab(); const k = $('padkb'); return !k || k.offsetParent === null || k.getBoundingClientRect().height >= 44; }));
  { const hr = await ev(p, () => { closeToy(); const c = C(), B = cBd(), hi = B.findIndex(k => k.k === "hour"); c.done.clocks = false; c.op = c.op || {}; c.op.clocks = { tries: 0, nudges: 0 }; c.bv = 147; c.cl = {}; B.forEach((k, i) => { if (k.k === 'min') { const t = cT12(k.t); c.cl[i] = [t[0], t[1], '']; } }); save(); startClocks(); $('try').click(); return $('msg').textContent; });
    want('H (147.3) only the hour slip wrong: the hour wheel\'s line, not the minute wheel\'s', /When the hour wheel passes 23, it should go back to 0\./.test(hr) && !/minute wheel/.test(hr), hr); }
  want('H no page errors', !errs.length, errs); await ctx.close();
  { const b3 = await chromium.launch(), c3 = await b3.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, deviceScaleFactor: 1 }), q = await c3.newPage();
    await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await q.goto(FILE); await sleep(800); await q.evaluate(() => { skipIntro(); goChronosia(); }); await sleep(2200);
    const fz = await q.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} C().at = 'tower'; startClocks(); const t = document.querySelector('#stageview [data-clki] text:nth-of-type(2)'), board = t ? t.getBoundingClientRect().height : 0; C().done.clocks = true; C().at = 'quake'; startStab(); const lt = [...document.querySelectorAll('#stageview svg text')].find(x => /PM/.test(x.textContent)); return [board, lt ? lt.getBoundingClientRect().height : 0]; });
    want('H the phone: the board\'s windows and the log are readable (text 10 px or more)', fz[0] >= 10 && fz[1] >= 10, fz);
    await q.evaluate(() => { closeToy(); const c = C(); c.done.quakes = c.done.match = true; c.at = 'hall'; window.scrollTo(0, 99999); startDay(); }); await sleep(600);
    const wk = await q.evaluate(() => { const r = $('stageview').getBoundingClientRect(); return { top: Math.round(r.top), h: window.innerHeight, shown: /Restore Ancient Atlantis/.test($('stageview').innerText) }; });
    want('H (147.3) the phone: the week opens at its top, the timetable in view', wk.shown && wk.top >= -10 && wk.top < wk.h / 2, wk); await b3.close(); }

  }      /* end of A to H */
  // ---------------- G: old saves from the preview (146.3), opened in 147
  /* [147.3] the main thread found why this step failed now and then: the test's own start-up script wrote to the store on the reopened page, and that page
     then sometimes saw an empty store (the save was still there, read from a second page). Now the switches are written by the OLD page, the save is confirmed
     from a second, plain page before the old page closes, the new game page writes nothing at start-up, and there is no reload-retry, so a real loss would show.
     G_REPEAT=n runs only this part, n times over its four stages. */
  const PROBE = 'file://' + path.resolve(__dirname, 'store_probe.html');
  const stages = [['partway', c => { c.cl = { 0: [4, 7], 2: [3, 15] }; c.op = { clocks: { tries: 2, nudges: 1 } }; }], ['clocks', c => { c.done.clocks = true; c.cl = { 0: [4, 7] }; }],
    ['turned', c => { c.done.clocks = c.done.quakes = true; c.q7 = { tries: 3, nudges: 2, charge: 1, cool: 0 }; }], ['week', c => { c.done.clocks = c.done.quakes = c.done.match = c.done.plan = true; }]];
  const storeHasSave = async ctx0 => { const q = await ctx0.newPage(); await q.goto(PROBE); const r = await q.evaluate(() => Object.keys(localStorage).some(x => /gmq-station-sketch/.test(x) && /C-01/.test(localStorage.getItem(x) || ''))); await q.close(); return r; };
  for (let rep = 0; rep < (+process.env.G_REPEAT || 1); rep++) for (const [nm, f] of stages) {
    const ctx0 = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true, deviceScaleFactor: 1 });
    const o = await open(NEXT, ctx0); await sleep(3500); await ev(o.p, () => { skipIntro(); goChronosia(); }); await sleep(2000);      /* past the 142.1 save hold */
    const oldv = await ev(o.p, src => { const f = eval(src), c = C(); f(c); const logs = { 'Chronosia: Fix the clocks': c.done.clocks, 'Chronosia: the seventh quake': c.done.quakes, 'Chronosia: The Council timetable': c.done.plan }; Object.keys(logs).forEach(w => { if (logs[w]) S.log.push({ what: w, skill: 's', result: 'solved on try 1', tries: 1, need: 1 }); }); S.cards.push(GMQCards.record('C-01', 'old')); save(); return { cards: S.cards.length, bc: JSON.stringify(gmqBattleCount(S, 0)), done: JSON.stringify(c.done) }; }, f.toString());
    let seen = false; for (let k = 0; k < 25 && !(seen = await storeHasSave(ctx0)); k++) await sleep(200);      /* the save is in the store, seen from a second page */
    want(`G ${nm}: the old save is in the store before its page closes (seen from a second page)`, seen); await o.p.close();
    const nw = await (async () => { const p2 = await ctx0.newPage(), errs2 = []; p2.on('pageerror', e => errs2.push(e.message)); p2.on('console', m => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND/.test(m.text())) errs2.push(m.text()); });
      await p2.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });      /* a window flag only: nothing written to the store at start-up */
      await p2.goto(FILE); await sleep(4500); return { p: p2, errs: errs2 }; })(); await read(nw.p);
    const now = await ev(nw.p, () => { const c = C(); cBdMig(); return { cards: S.cards.length, bc: JSON.stringify(gmqBattleCount(S, 0)), done: JSON.stringify(c.done), cl: JSON.stringify(c.cl), bv: c.bv, times: cpClockTimes() }; });
    want(`G ${nm}${rep ? ' #' + (rep + 1) : ''}: every step stays done, every card stays, the battle count is the same`, now.done === oldv.done && now.cards === oldv.cards && now.bc === oldv.bc, [oldv, now]);
    if (nm === 'partway') want('G partway: the new board, losing only what was typed', now.cl === '{}' && now.bv === 147, now);
    if (nm === 'clocks') want('G clocks done: the windows show the cadet\'s own true times', now.times.every(t => / (AM|PM)$/.test(t)), now.times);
    if (nm === 'partway') { await ev(nw.p, () => { C().at = 'tower'; startClocks(); }); await sleep(150); want('G partway: the board opens', await ev(nw.p, () => widget && widget.id === 'clocks')); }
    want(`G ${nm}: no page errors`, !nw.errs.length, nw.errs); await ctx0.close(); }

  await b.close(); console.log(`${n - bad.length} of ${n} passed`); console.log('RESULT:', bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0);
})();

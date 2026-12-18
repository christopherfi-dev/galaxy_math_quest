// Version 114: Operation Stardust, part 2: the Station Handbook (chapters 1 to 3), J2 the visitors' book, J3 the shuttle's log,
// J4 the warmth chart with the stuck heater's dial, and the power coming back. Played as a child would, at three sizes:
//   NUMBERS: the game's tNums for seeds 1 to 2,000 give the same check number as checks/tally_jobs_check.py
//   THE HANDBOOK: on the welcome crate; in the Bag; [v128] opened by the child (no job puts it first: help after a miss, checks/tally_help_test.js);
//     the check is a choice ("Not now" goes on to the job); chapter 1's check: a wrong answer explains and asks a new one, three right
//     in a row passes; a pass gives a quarter credit and a stamp (and no card); chapter 2 runs the skills bank's picto_multi in
//     Tally Station's own words
//   J2: Mission Control asks it first; a wrong tally, a wrong graph and a wrong month each say why (and give no answer); a month with
//     visits and a later empty month get different words; leaving and coming back keeps the tally; a reload in the middle keeps it;
//     right: Mission Control's words and the warmth chart asked
//   J3: any time; the bike's chart first; every wrong day says what kind of day it was; right: a card
//   J4: the station's own example first; thermometers noted; a wrong chart says how many bars are off; Mission Control's offer after
//     3 wrong tries walks through a FINE room only; a dial in a fine room springs back; too little leaves it outside its sign;
//     the lever trips until the heater is fixed; then the power comes back, a card, and the sealed doors open
//   Nothing on screen gives an answer: no running total, no tally drawn for the child, no "correct" bar shown before they set it.
// Run: node checks/tally_jobs_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path'); const { togPlay } = require('./tog_play');      /* [v122] the examples, done together */
const CHECK = 442324411;      // the same number is printed by checks/tally_jobs_check.py
const CHECK3 = 225931652;     // J7 and J9 (versions 116, 117): checks/tally_jobs_check.py's "check number 3"
const CHECK4 = 69771696;      // J10 and J11 (version 118): checks/tally_jobs_check.py's "check number 4"
const CHECK2 = 481399180;     // J5 and J6 (version 115a): checks/tally_jobs_check.py's "check number 2"
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2];
const bad = [], want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 220) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 220) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  for (const [name, w, h, cad] of [['ipad', 1180, 745, 2], ['upright', 820, 1180, 5], ['phone', 390, 844, 7]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const get = k => +(sessionStorage.getItem(k) || 0), put = (k, v) => sessionStorage.setItem(k, String(v));      /* [v117] nothing speaks unless the child taps Read to me (Marc, in class); the counts last across reloads */
      Object.defineProperty(window, '__spoke', { get: () => get('t_spoke'), configurable: true }); Object.defineProperty(window, '__readTaps', { get: () => get('t_taps'), configurable: true });
      try { speechSynthesis.speak = u => { put('t_spoke', get('t_spoke') + 1); }; } catch (e) {}
      document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && (b.id === 'tjread' || /Read to me/.test(b.textContent))) put('t_taps', get('t_taps') + 1); }, true); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-hazards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(FILE); await sleep(700);
    if (name === 'ipad') want('numbers: the game\'s J2 and J3 rule gives the Python check\'s number', await p.evaluate(() => tCheckNumber()) === CHECK, await p.evaluate(() => tCheckNumber()));
    if (name === 'ipad') want('numbers: the game\'s J5 and J6 rule gives the Python check\'s second number', await p.evaluate(() => tCheckNumber2()) === CHECK2, await p.evaluate(() => tCheckNumber2()));
    if (name === 'ipad') want('numbers: the game\'s J10 and J11 rule gives the Python check\'s fourth number', await p.evaluate(() => tCheckNumber4()) === CHECK4, await p.evaluate(() => tCheckNumber4()));
    if (name === 'ipad') want('numbers: the game\'s J7 rule gives the Python check\'s third number', await p.evaluate(() => tCheckNumber3()) === CHECK3, await p.evaluate(() => tCheckNumber3()));
    if (name === 'ipad') want('numbers: every cadet\'s five thermometers fit the chart and the thermometer (0 to 36), on 20,000 seeds', await p.evaluate(() => { for (let k = 1; k <= 20000; k++) { const v = sNums(k); if (v.temp.some(t => t < 0 || t > TJTOP || t % 2)) return false; } return true; }));
    await p.click(`#cadpick [data-cad="${cad}"]`); await sleep(300);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1300);
    const shot = async n => { if (OUT) await p.screenshot({ path: path.join(OUT, `jobs_${name}_${n}.png`) }); };
    const TOG = [];      /* [v122] every example this run met: it must ask the child (I do, we do, you do) before its job */
    const click = async id => { if (id === 'tjgo' && await p.evaluate(() => !!TJTOGNOW)) { const pl = await togPlay(p); pl.forEach(x => TOG.push(x)); await sleep(150); }
      await p.evaluate(id => { const e = document.getElementById(id); if (e) e.click(); }, id); await sleep(250); };
    const has = id => p.evaluate(id => !!document.getElementById(id), id);
    const desk = () => p.evaluate(() => ($('toy').innerText || '').replace(/\s+/g, ' '));
    const msg = () => p.evaluate(() => (($('tjmsg') || {}).textContent || ''));
    const readAll = () => p.evaluate(() => { try { while (READ.open) readOk(true); for (let n = 0; SAYQ.length && n < 20; n++) { sayNextPart(); while (READ.open) readOk(true); } } catch (e) {} });   // [134.4] and "Go on" through a line in parts, as a child does
    await readAll();
    want(`${name}: Mission Control asks for the visitors' book first`, /visitors' book on its stand.*What was the first month with no visits at all\?/.test(await p.evaluate(() => lines.map(l => l.text || '').concat(SAYQ).join(' '))));   // [134.4] in parts
    // the painted rooms thread's faces: each SAFE sign shows its room's range; the Handbook lies on the welcome crate until taken
    if (name === 'ipad') want('faces: the four signs on the walls show their rooms\' safe ranges, the log screen says LOG WAITING', await p.evaluate(() => { const A = TALLY.api; return [['control', 0], ['living', 1], ['greenhouse', 2], ['engine', 4]].every(([r, i]) => { const d = A.roomEls[r].querySelector('.t-tface'), w = tjWarmOf(i); return d && d.textContent.includes(`${w.lo} to ${w.hi}`); }) && (TJ().done.j3 ? /SHUTTLE/ : /LOG\s*WAITING/).test(A.roomEls.hangar.querySelector('.t-tface').textContent); }));      // [v118] the screen says LOG WAITING until the log is done
    want(`${name}: the Handbook lies on the welcome crate`, await p.evaluate(() => TALLY.api.roomEls.docking.querySelector('.t-tface').innerHTML.includes('#1f3a6e')));
    await p.evaluate(() => tSpot('crate')); await sleep(200); await readAll(); await sleep(400);
    await p.evaluate(() => { const b = [...document.querySelectorAll('#toy [data-tb]')].find(b => /Take the Handbook/.test(b.textContent)); if (b) b.click(); }); await sleep(200);
    want(`${name}: the Handbook is taken from the welcome crate, into the Bag`, await p.evaluate(() => tHas('handbook') && !![...document.querySelectorAll('#bag [data-tp]')].find(b => b.dataset.tp === 'handbook')));
    want(`${name}: and it is gone from the crate's lid`, await p.evaluate(() => !TALLY.api.roomEls.docking.querySelector('.t-tface').innerHTML.includes('#1f3a6e')));
    // [v128] help after a miss: J2 opens first, with "Show me"; the Handbook is in the Bag, to open any time
    await p.evaluate(() => tjJ2Start()); await sleep(300);
    want(`${name}: J2 opens first: no example in front of it, and a quiet "Show me"`, /Read each month's page/.test(await desk()) && !/an example, together/.test(await desk()) && await p.evaluate(() => !!$('tjshowme') && $('tjshowme').classList.contains('quiet') && $('tjshowme').textContent === 'Show me'), await desk());
    await click('tjleave'); await p.evaluate(() => tjHandbook(1, null)); await sleep(300);
    want(`${name}: the Handbook's chapter 1 (from the Bag) fills the picture`, /Chapter 1\. Tally marks/.test(await p.evaluate(() => $('tjob').innerText)) && await p.evaluate(() => { const a = $('tjob').getBoundingClientRect(), b = $('tallyview').getBoundingClientRect(); return a.width >= b.width - 2 && a.height >= b.height - 2; }));
    want(`${name}: the room's name and its last words hide while a job fills the picture`, await p.evaluate(() => getComputedStyle($('place')).visibility === 'hidden' && getComputedStyle(document.querySelector('.log')).visibility === 'hidden'));
    await shot('1_hb1');
    want(`${name}: the worked page opens without reading itself aloud`, await p.evaluate(() => window.__spoke === 0), await p.evaluate(() => window.__spoke));
    await click('tjread'); want(`${name}: "Read to me" reads it`, await p.evaluate(() => window.__spoke === 1 && window.__readTaps === 1), await p.evaluate(() => window.__spoke + '/' + window.__readTaps));
    await click('tjgo'); want(`${name}: the check is offered, not forced`, /Want to try it/.test(await desk()) && await has('tjno'));
    await click('tjyes'); await shot('2_check1');
    const q4a = await p.evaluate(() => S.q4 || 0), cards0 = await p.evaluate(() => S.cards.length);
    await p.evaluate(() => { $('tjn').value = '99'; $('tjok').click(); }); await sleep(200);
    want(`${name}: chapter 1's check: a wrong answer explains in fives and asks a new one`, /Not quite\. There (is|are) .* bundle.* of 5.*That is \d+\. Here is a new one\./.test(await desk()), await desk());
    for (let k = 0; k < 3; k++) { await p.evaluate(() => { const L = $('tjob'), n = L.querySelectorAll('line').length; let marks = 0; L.querySelectorAll('line').forEach(l => { if (+l.getAttribute('y1') !== +l.getAttribute('y2') && Math.abs(+l.getAttribute('x1') - +l.getAttribute('x2')) < 1) marks++; }); const bund = (n - marks); $('tjn').value = String(marks + bund); $('tjok').click(); }); await sleep(250); }
    const q4b = await p.evaluate(() => S.q4 || 0);
    want(`${name}: chapter 1 passed: a quarter credit and a stamp, and no card`, q4b === q4a + 1 && await p.evaluate(() => !!TJ().stamps.ch1) && await p.evaluate(() => S.cards.length) === cards0, `${q4a} -> ${q4b}`);
    await sleep(300);
    await p.evaluate(() => tjHandbook(2, tjJ2Start)); await sleep(300); want(`${name}: chapter 2, from the Bag`, /Chapter 2\. Picture graphs with a key/.test(await p.evaluate(() => ($('tjob') || {}).innerText || '')));
    await click('tjgo'); await click('tjno');
    want(`${name}: "Not now" goes on to the visitors' book`, /Read each month's page/.test(await desk()));
    await shot('3_j2_tally');
    // a wrong tally, leaving, coming back, a reload
    await p.evaluate(() => { [...$('tjob').querySelectorAll('[data-t="ta0"]')][0].click(); }); await sleep(150);
    await click('tjdone'); want(`${name}: a wrong tally says how many months are off, and nothing more`, /\d of the 6 months (does|do) not match the book yet/.test(await msg()), await msg());
    want(`${name}: the tally is never drawn for the child: only their own taps show`, await p.evaluate(() => TJ().j2.tally.reduce((a, b) => a + b, 0) === 1));
    await click('tjleave'); await p.reload(); await sleep(1500); await readAll();
    await p.evaluate(() => tjJ2Start()); await sleep(300);
    want(`${name}: after leaving and a reload, the tally is kept (and the worked pages are not forced again)`, await p.evaluate(() => TJ().j2.tally[0] === 1) && /Read each month's page/.test(await desk()));
    await p.evaluate(() => { const v = tjNums(); TJ().j2.tally = v.visits.slice(); save(); tjJ2(); }); await click('tjdone'); await sleep(150);
    want(`${name}: the right tally leads to the picture graph, a stamp for 2 visits`, /One stamp stands for 2 visits/.test(await desk())); await shot('4_j2_graph');
    await p.evaluate(() => { const v = tjNums(); TJ().j2.stamps = v.visits.slice(); save(); tjJ2(); }); await click('tjdone');
    want(`${name}: a graph with one stamp per visit (not per 2) is refused`, /rows? (does|do) not match your tally\. Each stamp is 2 visits\./.test(await msg()), await msg());
    await p.evaluate(() => { const v = tjNums(); TJ().j2.stamps = v.visits.map(n => n / 2); save(); tjJ2(); }); await click('tjdone');
    want(`${name}: then the question`, /What was the first month with no visits at all\?/.test(await desk())); await shot('5_j2_ask');
    const v = await p.evaluate(() => tjNums());
    await click('tjm0'); want(`${name}: a month with visits: "Ships still came"`, /Ships still came in January/.test(await msg()), await msg());
    if (v.stop < 5) { await click('tjm' + (v.stop + 1)); want(`${name}: a later empty month: when did they stop?`, /none came the month before it either/.test(await msg()), await msg()); }
    await click('tjm' + v.stop);
    want(`${name}: when a job closes, the words come back`, await p.evaluate(() => getComputedStyle(document.querySelector('.log')).visibility === 'visible'));
    want(`${name}: J2 right: Mission Control's words, then the warmth chart asked`, await p.evaluate(() => TJ().done.j2 && TJ().asked4) && /That's when our pilot first said 'delayed'.*Something on this station is eating the power.*Can you get to the Power Room and tell me what you see\?/.test(await p.evaluate(() => lines.map(l => l.text || '').concat(SAYQ).join(' '))));   // [134.4] with the parts waiting behind "Go on"
    await readAll();
    // J3, the shuttle's log
    const cardsJ3 = await p.evaluate(() => S.cards.length);
    await p.evaluate(() => { TS().room = 'hangar'; tjJ3Start(); }); await sleep(200);
    want(`${name}: J3 opens first (the bike's chart comes after a miss, or on "Show me")`, !/The crew's bike chart/.test(await desk()) && await has('tjshowme'), await desk()); await shot('7_j3');
    for (let i = 0; i < v.fuel.length; i++) { if (i === v.pull) continue; await click('tjd' + i); const m = await msg(), k = v.kinds[i];
      want(`${name}: J3: a wrong day (${k}) says what kind of day it was`, k === 'drift' ? /no fuel at all/.test(m) : k === 'long' ? /long, good run/.test(m) : k === 'grav' ? /smooth, easy flying/.test(m) : /ordinary day/.test(m), m); }
    await click('tjd' + v.pull);
    want(`${name}: J3 right: the first leg is set, and a card`, await p.evaluate(() => TJ().done.j3) && await p.evaluate(() => S.cards.length) === cardsJ3 + 1);
    await readAll();
    // J4: the example, chapter 3, the thermometers, the chart. [v125] The Power Room, the report and Mission Control's diagnosis (A5, A6) come first: played in story_sample_test.js; here the report is given
    await p.evaluate(() => { TJ().diag = 1; save(); });
    await p.evaluate(() => { TS().room = 'control'; tjChart(); }); await sleep(200);
    want(`${name}: J4: the wall chart opens first (no example in front of it)`, /Tap the chart to set each bar/.test(await desk()) && !/reports sent to Mission Control/.test(await desk()) && await has('tjshowme'), await desk()); await shot('9_chart');
    const W = await p.evaluate(() => [0, 1, 2, 3, 4].map(i => tjWarmOf(i)));
    await click('tjdone'); want(`${name}: an empty chart: 5 bars off`, /But 5 of the bars don't match your notes/.test(await msg()), await msg());
    await click('tjdone'); await click('tjdone'); await sleep(2600);
    want(`${name}: Mission Control's offer after 3 wrong tries walks through a fine room only`, await p.evaluate(() => TJ().offered) && /Want to go through one room with me/.test(await desk()) && !new RegExp(W.find(x => x.bad) ? ['Control Room', 'Living Quarters', 'Greenhouse', 'Food Storage', 'Engine Room'][W.findIndex(x => x.bad)] : 'zzz').test(await desk()), await desk());
    await click('tjyes'); want(`${name}: the walk-through reads one thermometer against its sign`, /inside its safe range.*Now you do the other four/.test(await desk()), await desk()); await shot('10_offer'); await click('tjno');
    want(`${name}: "Thanks" goes back to the chart`, /Tap the chart to set each bar/.test(await desk()));
    // the thermometers, read and noted
    for (const [i, room] of [[0, 'control'], [1, 'living'], [2, 'greenhouse'], [3, 'food'], [4, 'engine']]) { await p.evaluate(([i, room, t]) => { TS().room = room; tjTherm(room); $('tjn').value = String(t); $('tjok').click(); }, [i, room, W[i].t]); await sleep(120); }
    if (name === 'ipad') await shot('11_therm');
    // set the bars by tapping the chart, as a child does
    await p.evaluate(() => { TS().room = 'control'; tjChart(); }); await sleep(200);
    for (let i = 0; i < 5; i++) { const box = await p.evaluate(i => { const svg = $('tjob').querySelector('svg'), m = svg.getScreenCTM(), t = W => { const pt = svg.createSVGPoint(); pt.x = W[0]; pt.y = W[1]; const q = pt.matrixTransform(m); return [q.x, q.y]; }; const x0 = 60, bw = (560 - 60 - 20) / 5, val = tjWarmOf(i).t; return t([x0 + i * bw + bw / 2, 280 - 250 * val / 36]); }, i); await p.mouse.click(box[0], box[1]); await sleep(120); }
    want(`${name}: tapping the chart sets each bar to the tapped height`, JSON.stringify(await p.evaluate(() => TJ().j4.bars)) === JSON.stringify(W.map(x => x.t)), await p.evaluate(() => JSON.stringify(TJ().j4.bars)) + ' vs ' + JSON.stringify(W.map(x => x.t)));
    await click('tjdone'); want(`${name}: the right chart: Mission Control asks for the dial`, await p.evaluate(() => TJ().j4.chartOk) && /Go to that room and turn its heater until the thermometer is inside the numbers on its sign/.test(await p.evaluate(() => lines.map(l => l.text || '').concat(SAYQ).join(' '))));   // [134.4] A10 waits behind "Go on"
    await readAll();
    // the lever before the fix
    await p.evaluate(() => { TS().room = 'power'; tSpot('lever'); }); await sleep(200); await readAll(); await p.evaluate(() => { const b = [...document.querySelectorAll('#toy [data-tb]')].find(b => b.textContent === 'Pull the lever'); if (b) b.click(); }); await sleep(200);      /* [v125] a tap looks; its own button pulls */
    want(`${name}: the lever trips while the heater is stuck`, /clunks back down by itself/.test(await p.evaluate(() => lines[lines.length - 1].text)) && await p.evaluate(() => !TS().power));
    await p.evaluate(() => { TS().room = 'food'; tSpot('heaterDial'); }); await sleep(150);
    want(`${name}: Food Storage's heater controls open its thermometer and dial`, await p.evaluate(() => /Food Storage/i.test($('toy').innerText) && !!$('tjup') && !!$('tjdown')), await desk());
    await p.evaluate(() => tjClose());
    // a dial in a fine room, too little in the stuck room, then right
    const bi = W.findIndex(x => x.bad), fi = W.findIndex(x => !x.bad), rooms = ['control', 'living', 'greenhouse', 'food', 'engine'];
    await p.evaluate(r => { TS().room = r; tjTherm(r); }, rooms[fi]); await click('tjdown'); await click('tjset');
    want(`${name}: a dial in a fine room springs back`, /springs back\. This room's heater is not the stuck one: this room was fine/.test(await msg()), await msg());
    const fixWay = W[bi].hot ? 'tjdown' : 'tjup';
    if (W[bi].off > 1) { await p.evaluate(r => { TS().room = r; tjTherm(r); }, rooms[bi]); await click(fixWay); await click('tjset');
      want(`${name}: too little leaves it outside its sign`, /outside its sign/.test(await msg()) && await p.evaluate(() => !TJ().j4.fixed), await msg()); }
    await p.evaluate(r => { TS().room = r; tjTherm(r); }, rooms[bi]); for (let k = 0; k < W[bi].off; k++) await click(fixWay); if (name === 'upright') await shot('12_dial'); await click('tjset');
    want(`${name}: turned ${W[bi].hot ? 'down' : 'up'} by the right amount, the heater is fixed`, await p.evaluate(() => TJ().j4.fixed));
    want(`${name}: [144] reopened, the thermometer shows where the turn left it (the number the line said)`, await p.evaluate(r => { TS().room = r; tjTherm(r); const i = tjRoomOf(r), w = tjWarmOf(i), t2 = w.hot ? w.t - w.off : w.t + w.off, rect = tjThermo(150, t2).match(/<rect[^>]*>$/)[0].replace(/\/>$/, ''), html = $('tjob').innerHTML; tjClose(); return html.replace(/\s*\/?>/g, '>').includes(rect.replace(/\s*$/, '')); }, rooms[bi]));
    await readAll(); const cardsJ4 = await p.evaluate(() => S.cards.length);
    await p.evaluate(() => { TS().room = 'power'; tSpot('lever'); }); await sleep(200); await readAll(); await p.evaluate(() => { const b = [...document.querySelectorAll('#toy [data-tb]')].find(b => b.textContent === 'Pull the lever'); if (b) b.click(); }); await sleep(1200);      /* [v125] the lever's own button */
    want(`${name}: then the lever brings the power back, with a card, and the sealed doors open`, await p.evaluate(() => TS().power && TS().doorsOpen && TJ().done.j4) && await p.evaluate(() => S.cards.length) === cardsJ4 + 1);
    await sleep(500);
    // ---- version 115a: J5 the power board, J6 the star count, Handbook chapter 4
    await p.waitForFunction(() => TJ().asked56, null, { timeout: 5000 }).catch(() => {}); await sleep(300); await readAll();
    want(`${name}: once the power is back, Mission Control asks for the power board, with its reason, and not yet the dish (v134)`, /The Stardust's engines need one huge push of power to start.*The power board in the Power Room can do it/.test(await p.evaluate(() => lines.map(l => l.text || '').join(' '))) && await p.evaluate(() => TJ().asked56 && !tjAsked6()));
    const P = await p.evaluate(() => tjNums2()), order = P.power.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    await p.evaluate(() => { TS().room = 'power'; tSpot('board'); }); await sleep(250);
    want(`${name}: J5 opens first (its example comes after a miss, or on "Show me")`, !/Chapter 4\./.test(await p.evaluate(() => ($('tjob') || {}).innerText + ' ' + $('toy').innerText)) && await has('tjshowme'), await desk());
    if (name === 'ipad') await shot('13_j5');
    want(`${name}: J5: the board fills the picture; the words give the need and no total`, /needs \d+ units to spare.*Which two rooms can give the most/.test(await desk()) && !/used now|in all|total/i.test(await desk()) && await p.evaluate(() => { const a = $('tjob').getBoundingClientRect(), b = $('tallyview').getBoundingClientRect(); return a.width >= b.width - 2; }));
    const tapBar = async (i, val) => { const pt = await p.evaluate(([i, val]) => { const svg = $('tjob').querySelector('svg'), m = svg.getScreenCTM(), q = svg.createSVGPoint(); q.x = 60 + i * 96 + 48; q.y = 342 - 312 * val / 100; const r = q.matrixTransform(m); return [r.x, r.y]; }, [i, val]); await p.mouse.click(pt[0], pt[1]); await sleep(150); };
    await tapBar(order[0], 10);
    want(`${name}: J5: a bar tapped under the safe line stops at the line`, await p.evaluate(i => TJ().j5.bars[i] === 30, order[0]) && /The dial stops at the red line, 30/.test(await msg()));
    await tapBar(order[2], 30); await tapBar(order[1], 30);
    want(`${name}: J5: a third room cannot be changed: only two dials are free`, /Only two dials still turn/.test(await msg()) && await p.evaluate(i => TJ().j5.bars[i] === tjNums2().power[i], order[1]), await msg() + ' / ' + await p.evaluate(() => JSON.stringify([TJ().j5.bars, tjNums2().power])));
    await click('tjdone'); const trip = await msg();
    want(`${name}: J5: the wrong pair trips the board, which never says which room`, /trips.*Too much power is being used/.test(trip) && !/Control|Living|Greenhouse|Engine|Listening/.test(trip) && await p.evaluate(() => !TJ().done.j5), trip);
    await click('tjleave'); await p.reload(); await sleep(1500); await readAll();
    await p.evaluate(() => { TS().room = 'power'; tSpot('board'); }); await sleep(250);
    want(`${name}: J5: after leaving and a reload, the dials stay where they were set (and the worked page is not forced again)`, await p.evaluate(i => TJ().j5.bars[i] === 30, order[2]) && /Which two rooms can give the most/.test(await desk()), await desk() + ' / ' + await p.evaluate(() => JSON.stringify({ room: TS().room, mode: S.mode, j5: TJ().j5, w: widget && widget.kind })));
    await click('tjreset'); await tapBar(order[0], 30); await tapBar(order[1], 30); await click('tjdone');
    want(`${name}: J5: the two biggest rooms down to the safe line: the board holds, and asks how much was freed`, /how many units did you set free\?/.test(await desk()));
    const freed = P.power[order[0]] + P.power[order[1]] - 60;
    await p.evaluate(() => { $('tjn').value = String(tjNums2().need === 0 ? 1 : 999); $('tjok').click(); }); await sleep(150);
    want(`${name}: J5: a wrong number says how to find it, in two steps, and gives no number but the child's own (v128: says what the answer did)`, /My meters show (more|less) than that/.test(await msg()) && !/\d/.test((await msg()).replace(/\b999\b/g, '')), await msg());
    await p.evaluate(f => { $('tjn').value = String(f); $('tjok').click(); }, freed); await sleep(300);
    want(`${name}: J5: right: Mission Control has the power for the launch; no card (a small job)`, await p.evaluate(() => TJ().done.j5) && new RegExp(freed + " units! That's the push she needed").test(await p.evaluate(() => lines.map(l => l.text || '').join(' '))));
    await readAll();
    // J6, the star count
    const D = P; await p.evaluate(() => { TS().room = 'listening'; tSpot('dish'); }); await sleep(250);
    want(`${name}: J6 opens first (its example comes after a miss, or on "Show me")`, !/Chapter 2\./.test(await p.evaluate(() => ($('tjob') || {}).innerText + ' ' + $('toy').innerText)) && await has('tjshowme'), await desk());

    want(`${name}: J6: the dish fills the picture; the words say how to tally`, /Each time it beeps, one lamp lights/.test(await desk()) && await p.evaluate(() => !!$('tj6lamps')));
    want(`${name}: J6: each signal has a shape and a place, not only a colour (lamps, rows, words)`, await p.evaluate(() => { const L = $('tj6lamps').innerHTML; return /<rect/.test(L) && /<path/.test(L) && /<circle/.test(L) && $('tjob').querySelectorAll('.tj6n svg').length === 4; }) && /red circle, the blue square, the green triangle or the yellow star/.test(await desk()));
    await click('tjslow'); want(`${name}: J6: the child can choose slower before it plays`, await p.evaluate(() => TJ().j6.slow) && /one every 3 seconds/.test(await desk())); await click('tjslow');
    await click('tjdone'); want(`${name}: J6: the tally cannot be sent before the recording ends`, /not finished yet/.test(await msg()));
    await click('tjplay'); await sleep(300);
    const first = await p.evaluate(() => ({ pos: TJ().j6.pos, lit: /#fff7d6/.test($('tj6lamps').innerHTML), said: $('tj6said').textContent }));
    want(`${name}: J6: playing lights a lamp, says its colour, and moves on`, first.pos === 1 && first.lit && new RegExp(['red circle', 'blue square', 'green triangle', 'yellow star'][D.order[0]], 'i').test(first.said), JSON.stringify(first));
    await p.evaluate(() => document.querySelector('[data-t="ta0"]').click()); await sleep(2400);
    want(`${name}: J6: a tap on the tally does not stop the recording; the speed choice hides while it plays`, await p.evaluate(() => TJ().j6.pos >= 2 && TJ().j6.tally[0] === 1 && !$('tjslow')));
    if (name === 'upright') await shot('14_j6');
    await click('tjplay'); const posP = await p.evaluate(() => TJ().j6.pos); await sleep(2500);
    want(`${name}: J6: Pause stops it`, await p.evaluate(pp => TJ().j6.pos === pp, posP));
    await click('tjleave'); await p.reload(); await sleep(1500); await readAll();
    await p.evaluate(() => { TS().room = 'listening'; tSpot('dish'); }); await sleep(250);
    want(`${name}: J6: after leaving and a reload, the recording waits where it stopped, and the tally is kept`, await p.evaluate(pp => TJ().j6.pos === pp && TJ().j6.tally[0] === 1, posP));
    // the recording ends; a wrong tally
    await p.evaluate(() => { const v = tjNums2(), s = TJ().j6; s.pos = v.order.length; s.tally = v.stars.slice(); s.tally[2] = Math.max(0, s.tally[2] - 2); save(); tjJ6(); }); await click('tjdone');
    want(`${name}: J6: a wrong tally: Mission Control's own count says there were more of that colour (no number)`, /there were more of the green triangle/.test(await msg()) && !/\d/.test(await msg()), await msg());
    await click('tjagain'); want(`${name}: J6: "Play it again from the start" clears the tally, and it will play slower`, await p.evaluate(() => TJ().j6.pos === 0 && TJ().j6.tally.every(x => x === 0) && TJ().j6.slow));
    await p.evaluate(() => { const v = tjNums2(), s = TJ().j6; s.pos = v.order.length; s.tally = v.stars.slice(); save(); tjJ6(); }); await click('tjdone');
    want(`${name}: J6: the right tally leads to the picture graph, a dot for 2 signals`, /One dot stands for 2 signals/.test(await desk()));
    await p.evaluate(() => { const s = TJ().j6; s.dots = s.tally.slice(); save(); tjJ6(); }); await click('tjdone');
    want(`${name}: J6: one dot per signal (not per 2) is refused`, /rows? (does|do) not match your tally\. Each dot is 2 signals\./.test(await msg()), await msg());
    await p.evaluate(() => { const s = TJ().j6; s.dots = [6, 6, 6, 6]; save(); tjJ6(); }); await sleep(150);
    want(`${name}: J6: six dots in every row (more than any right answer) still fit inside the sheet`, await p.evaluate(() => [...$('tjob').querySelectorAll('.tjrow')].every(r => { const a = r.getBoundingClientRect(); return [...r.children].every(c => c.getBoundingClientRect().right <= a.right + 1); })));
    if (name === 'phone') await shot('15_j6_graph');
    await p.evaluate(() => { const s = TJ().j6; s.dots = s.tally.map(n => n / 2); save(); tjJ6(); }); await click('tjdone'); await sleep(200);
    want(`${name}: J6: right: the report goes out, "Tally Station is back on the air"`, await p.evaluate(() => TJ().done.j6) && /back on the air/.test(await p.evaluate(() => lines.map(l => l.text || '').join(' '))));
    await readAll();
    // ---- version 116: the Chief's first jobs (J7, J8) and the plants (J14)
    await p.evaluate(() => { TS().chief = 'free'; TS().room = 'food'; save(); TALLY.api.refresh(); }); await sleep(200);
    await p.evaluate(() => { TS().room = 'food'; tSpot('stores'); }); await sleep(150);
    want(`${name}: J7: before the Chief asks, the heap is only a heap`, /in a heap/.test(await p.evaluate(() => lines[lines.length - 1].text)) && await p.evaluate(() => !$('tjob') || $('tjob').hidden));
    await p.evaluate(() => tChief()); await sleep(150);
    want(`${name}: the Chief, once free, asks for the sorting and the food charts`, /sealed stores came out of their lockers in a heap.*food charts/.test(await p.evaluate(() => lines[lines.length - 1].text)) && await p.evaluate(() => TJ().askedC));
    await readAll();
    await p.evaluate(() => tSpot('stores')); await sleep(200);
    want(`${name}: J7 opens first (its example comes after a miss, or on "Show me")`, !/The Chief's clipboard/.test(await p.evaluate(() => ($('tjob') || {}).innerText + ' ' + $('toy').innerText)) && await has('tjshowme'), await desk());

    want(`${name}: J7: the heap and four group bins fill the picture`, await p.evaluate(() => $('tjob').querySelectorAll('.tj7bin').length === 4 && $('tjob').querySelectorAll('.tj7heap .tj7p').length === 8));
    await p.evaluate(() => document.querySelector('[data-t="b0"]').click()); await sleep(100);
    want(`${name}: J7: a bin tapped with no pack chosen says what to do`, /Tap a pack on the heap first/.test(await msg()));
    const N3 = await p.evaluate(() => tjNums3()), grp = await p.evaluate(() => tjNums3().packs.map(i => TFOOD[i][1]));
    const tapEl = async sel => { await p.evaluate(sel => document.querySelector(sel).scrollIntoView({ block: 'nearest' }), sel); const bx = await p.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return [r.x + r.width / 2, r.y + Math.min(r.height / 2, 14)]; }, sel); await p.mouse.click(bx[0], bx[1]); await sleep(120); };
    for (let k = 0; k < 8; k++) { await tapEl(`[data-t="p${k}"]`); await tapEl(`[data-t="b${k === 0 ? (grp[0] + 1) % 4 : grp[k]}"]`); }
    want(`${name}: J7: real taps move each pack into the bin tapped`, await p.evaluate(g => { const b = TJ().j7.bin; return b.every((x, k) => x === (k === 0 ? (g[0] + 1) % 4 : g[k])); }, grp), await p.evaluate(() => JSON.stringify(TJ().j7.bin)));
    await click('tjdone'); const w7 = await msg(), f0 = await p.evaluate(() => TFOOD[tjNums3().packs[0]]);
    want(`${name}: J7: a pack in the wrong group's bin: the Chief picks it up, says what it is, puts it back on the heap`, w7.includes(`picks up the ${f0[0].toLowerCase()}`) && w7.includes(f0[3]) && await p.evaluate(() => TJ().j7.bin[0] === -1), w7);
    await click('tjleave'); await p.reload(); await sleep(1500); await readAll();
    await p.evaluate(() => { TS().room = 'food'; tSpot('stores'); }); await sleep(200);
    want(`${name}: J7: after leaving and a reload, the bins are kept and the clipboard is not forced again`, await p.evaluate(() => TJ().j7.bin.filter(b => b >= 0).length === 7) && /First, by food group/.test(await desk()));
    await tapEl('[data-t="p0"]'); await tapEl(`[data-t="b${grp[0]}"]`); await click('tjdone');
    want(`${name}: J7: every pack in its group: now the same packs by how long they last, in bins named as the crates work`, await p.evaluate(() => TJ().j7.step === 'time' && [...$('tjob').querySelectorAll('.tj7bin h5')].map(h => h.textContent).join('|') === 'Use in the first crate (months 1 to 3)|Still good at the end of month 6') && /how long they last/.test(await desk()));
    await p.evaluate(() => { const v = tjNums3(), s = TJ().j7; s.bin = v.months.map(m => m < 4 ? 1 : 0); save(); tjJ7(); }); await click('tjdone');
    want(`${name}: J7: in the wrong time bin, she points at the label`, /Look at its label: good until the end of month \d+/.test(await msg()), await msg());
    await p.evaluate(() => { const v = tjNums3(), s = TJ().j7; s.bin = v.months.map(m => m < 4 ? 0 : 1); save(); tjJ7(); }); await click('tjdone'); await sleep(200);
    want(`${name}: J7: sorted two ways: the Chief can pack the Stardust properly; no card (a small job)`, await p.evaluate(() => TJ().done.j7) && /Sorted two ways/.test(await p.evaluate(() => lines[lines.length - 1].text)));
    await readAll();
    // J8
    await p.evaluate(() => { TS().room = 'galley'; tSpot('foodChart'); }); await sleep(200);
    want(`${name}: J8 opens first (its example comes after a miss, or on "Show me")`, !/Tea: 10 in the first month/.test(await p.evaluate(() => ($('tjob') || {}).innerText + ' ' + $('toy').innerText)) && await has('tjshowme'), await desk());
    if (name === 'upright') await shot('16_j8');
    const E = await p.evaluate(() => { const v = tjWarm(); return { fell: v.fell, by: v.by }; }), kinds = await p.evaluate(() => [...new Set([...TJ8A, ...TJ8B])]);
    await click('tjk' + kinds.indexOf('Fruits')); await p.evaluate(() => { $('tjn').value = '100'; $('tjok').click(); }); await sleep(100);
    const minText = () => p.evaluate(() => Math.min(...[...$('tjob').querySelectorAll('svg text')].map(t => t.getBoundingClientRect().height).filter(h => h > 0)));
    await p.evaluate(() => document.querySelector('#tjob [data-t="fc0"]').click()); await sleep(150);
    const big0 = await minText(); if (name === 'phone') await shot('16b_j8_big');
    want(`${name}: J8: a tap opens one chart big; the chart is at least 150 px tall and every label at least 12 px high`, await p.evaluate(() => $('tjob').querySelectorAll('svg').length === 1 && /The first three months/.test($('tjob').innerText) && $('tjob').querySelector('svg').getBoundingClientRect().height >= 150) && big0 >= 12, big0 + ' / svg h ' + await p.evaluate(() => $('tjob').querySelector('svg').getBoundingClientRect().height));
    want(`${name}: J8: the big first chart's button leads to the last chart, and says so`, await p.evaluate(() => { const b = document.querySelector('#tjob [data-t="fc1"]'); return !!b && /Last 3 months/.test(b.textContent) && !document.querySelector('#tjob [data-t="fc0"]'); }));
    await p.evaluate(() => document.querySelector('#tjob [data-t="fc1"]').click()); await sleep(150);
    want(`${name}: J8: from one big chart straight to the other`, /The last three months/.test(await p.evaluate(() => $('tjob').innerText)) && await minText() >= 12);
    await p.evaluate(() => document.querySelector('#tjob [data-t="fcx"]').click()); await sleep(150);
    want(`${name}: J8: and back to both charts`, await p.evaluate(() => $('tjob').querySelectorAll('svg').length === 2));
    want(`${name}: J8: a kind on only one chart: "look for a kind on both"`, /only on one chart/.test(await msg()), await msg());
    const other = ['Protein', 'Dairy', 'Grains', 'Snacks'].find(k => k !== E.fell); await click('tjk' + kinds.indexOf(other)); await p.evaluate(() => { $('tjn').value = '100'; $('tjok').click(); }); await sleep(100);
    want(`${name}: J8: another kind on both charts: "We ate plenty of that"`, new RegExp('We ate plenty of ' + other.toLowerCase()).test(await msg()), await msg());
    await click('tjk' + kinds.indexOf(E.fell)); await p.evaluate(by => { $('tjn').value = String(by + 50); $('tjok').click(); }, E.by); await sleep(100);
    want(`${name}: J8: the right kind, the wrong amount: it fell by less; read both bars again (no answer given)`, /fell by less than/.test(await msg()) && !new RegExp('\\b' + E.by + '\\b').test(await msg()), await msg());
    await p.evaluate(by => { $('tjn').value = String(by); $('tjok').click(); }, E.by); await sleep(200);
    want(`${name}: J8: right: she packs a welcome crate of it for the crew's first meal`, await p.evaluate(() => TJ().done.j8) && /welcome crate/.test(await p.evaluate(() => lines[lines.length - 1].text)));
    await readAll();
    // J14
    await p.evaluate(() => { TS().room = 'greenhouse'; tSpot('can'); }); await sleep(200);
    const W14 = await p.evaluate(() => { const v = tjWarm(); return { cans: v.cans, beds: v.beds }; });
    want(`${name}: J14: the beds and the can's note fill the picture`, /How many full cans do these \d+ beds need/.test(await desk()) && await p.evaluate(() => /This can holds/.test($('tjob').innerHTML)));
    await p.evaluate(n => { $('tjn').value = String(n - 1); $('tjok').click(); }, W14.cans); await sleep(150);
    want(`${name}: J14: too few cans: some beds stay dry (and the picture shows it)`, /some beds are still dry/.test(await msg()) && await p.evaluate(() => /#b08a5a/.test($('tjob').innerHTML)));
    await p.evaluate(n => { $('tjn').value = String(n + 1); $('tjok').click(); }, W14.cans); await sleep(150);
    want(`${name}: J14: too many: water left over`, /left over/.test(await msg()));
    await p.evaluate(n => { $('tjn').value = String(n); $('tjok').click(); }, W14.cans); await sleep(200);
    want(`${name}: J14: right: the leaves lift; no card (a side job)`, await p.evaluate(() => TJ().done.j14) && /leaves have lifted/.test(await p.evaluate(() => lines[lines.length - 1].text)));
    await readAll();
    // ---- version 117: J9 packing the food, J12 the tanks (asked when the stores are sorted, in J7's last words)
    want(`${name}: once the stores are sorted, the Chief asks for the packing and Mission Control for the tanks`, await p.evaluate(() => TJ().asked9 && TJ().asked12));
    const setIn = (id, val) => p.evaluate(([id, val]) => { const x = $(id); x.value = String(val); x.dispatchEvent(new Event('input')); }, [id, val]);
    await p.evaluate(() => { TS().room = 'food'; tSpot('crate2'); }); await sleep(200);
    want(`${name}: J9 opens first (its example comes after a miss, or on "Show me")`, !/torch batteries/.test(await p.evaluate(() => ($('tjob') || {}).innerText + ' ' + $('toy').innerText)) && await has('tjshowme'), await desk());

    const V9 = await p.evaluate(() => { const v = tjNums3(); return { packs: v.packs, months: v.months, need: v.need, cap: v.cap, grp: v.packs.map(i => TFOOD[i][1]), fresh: v.packs.map(i => TFOOD[i][2]) }; });
    want(`${name}: J9: the health list (per person, per month; 5 people; 3 months a crate, said plainly [v118.1]) and the crate's size fill the picture, and no crate total is worked out for the child`, /Each person needs this much food every month/.test(await p.evaluate(() => $('tjob').innerText)) && /5 people are flying home/.test(await p.evaluate(() => $('tjob').innerText)) && /feed all 5 people for 3 months/.test(await p.evaluate(() => $('tjob').innerText)) && new RegExp(`holds ${V9.cap} cartons`).test(await p.evaluate(() => $('tjob').innerText)) && !/needs \d+ cartons of/.test(await p.evaluate(() => $('tjob').innerText)));
    await click('tjdone'); want(`${name}: J9: an empty crate cannot be finished`, /is still empty/.test(await msg()));
    await setIn('tjq0', V9.cap + 5); want(`${name}: J9: more than the crate holds is refused`, /more than the crate holds/.test(await msg()) && await p.evaluate(() => TJ().j9.n[0][0] === 0));
    // pack both crates with fresh food in crate 2 and one group short in crate 1
    const plan = [0, 1].map(c => V9.packs.map((pk, k) => c === 0 ? (V9.fresh[k] ? V9.need[V9.grp[k]] : 0) : (V9.fresh[k] ? 0 : V9.need[V9.grp[k]])));
    const shortG = V9.grp[0]; plan[0] = plan[0].map((n, k) => V9.grp[k] === shortG ? Math.max(0, n - 5) : n);
    const freshK = V9.fresh.findIndex(f => f); plan[1][freshK] = 5;
    for (const c of [0, 1]) { await p.evaluate(c => { document.querySelector(`#tjob [data-t="c${c}"]`).click(); }, c); await sleep(120); for (let k = 0; k < 8; k++) await setIn('tjq' + k, plan[c][k]); }
    await click('tjleave'); await p.reload(); await sleep(1500); await readAll();
    await p.evaluate(() => { TS().room = 'food'; tSpot('crate2'); }); await sleep(200);
    want(`${name}: J9: after leaving and a reload, both crates are as packed (and the example is not forced again)`, JSON.stringify(await p.evaluate(() => TJ().j9.n)) === JSON.stringify(plan) && /Pack a crate for each part/.test(await desk()));
    await click('tjdone'); if (name === 'ipad') await shot('17_j9_tally');
    want(`${name}: J9: then the child's own tally, by group, for each crate`, /tally each crate by food group/.test(await desk()) && await p.evaluate(() => $('tjob').querySelectorAll('.tj9tally input').length === 8));
    const real = [0, 1].map(c => [0, 1, 2, 3].map(g => V9.packs.reduce((a, pk, k) => a + (V9.grp[k] === g ? plan[c][k] : 0), 0)));
    for (const c of [0, 1]) for (let g = 0; g < 4; g++) await setIn(`tjt${c}${g}`, real[c][g] + (c === 0 && g === 0 ? 1 : 0));
    await click('tjdone'); want(`${name}: J9: a wrong tally says how many boxes do not match, and nothing more`, /1 of the 8 boxes does not match/.test(await msg()), await msg());
    await setIn('tjt00', real[0][0]); await click('tjdone'); await sleep(150);
    const trip9 = await p.evaluate(() => $("tjob").innerText);
    want(`${name}: J9: only now does the trip play out: a group short in crate 1, and the fresh food gone bad in month 4`, new RegExp('Not enough ' + ['fruit and vegetables', 'grains', 'protein', 'dairy'][shortG]).test(trip9) && /Month 4\. The crew opens the second crate\. The .* has gone bad\./.test(trip9) && /Repack/.test(await desk()), trip9.slice(0, 300));
    want(`${name}: J9 [117.1]: the short group runs short in the month the packed cartons really reach (month 3 here)`, new RegExp('Month 3\\. Not enough ' + ['fruit and vegetables', 'grains', 'protein', 'dairy'][shortG] + '\\.').test(trip9), trip9.slice(0, 300));
    await click('tjback');
    want(`${name}: J9 [117.1]: "Repack" goes back to the crates as they were, and the tally is kept (change only what changed)`, await p.evaluate(() => TJ().j9.step === 'pack' && TJ().j9.n[1][0] !== undefined && TJ().j9.tally[0][0] !== null));
    // [117.1] Marc's class: one group packed double, two groups short. Every short group is told at once, and what was left over.
    { const two = V9.grp.filter((g, k, a) => a.indexOf(g) === k).filter(g => g !== V9.grp[0]).slice(0, 2), dbl = V9.grp[0];
      const bad2 = [0, 1].map(c => V9.packs.map((pk, k) => c === 0 ? (V9.fresh[k] ? (two.includes(V9.grp[k]) ? 0 : V9.grp[k] === dbl ? V9.need[dbl] + 5 : V9.need[V9.grp[k]]) : 0) : (V9.fresh[k] ? 0 : V9.need[V9.grp[k]])));
      await p.evaluate(g => { const s = TJ().j9; s.n = g; s.step = 'tally'; s.tally = [0, 1].map(c => [0, 1, 2, 3].map(gr => tjNums3().packs.reduce((a, pk, k) => a + (TFOOD[pk][1] === gr ? g[c][k] : 0), 0))); save(); tjJ9(); }, bad2); await click('tjdone'); await sleep(150);
      const t2 = await p.evaluate(() => $('tjob').innerText), G = ['fruit and vegetables', 'grains', 'protein', 'dairy'];
      want(`${name}: J9 [117.1]: two short groups are both named in month 1, the doubled group is "left over", and nothing in crate 2 is blamed`, /Month 1\. Not enough /.test(t2) && two.every(g => t2.includes(G[g])) && new RegExp(G[dbl] + ' (is|are) left over in crate 1', 'i').test(t2) && /second crate feeds everyone well/.test(t2), t2.slice(0, 400));
      want(`${name}: J9 [117.1]: on a second failed trip the Chief gives a way to work (one group at a time), never a number`, /one food group at a time/.test(await desk()) && !/\d/.test(await desk()), await desk());
      await click('tjback'); }
    const good = [0, 1].map(c => V9.packs.map((pk, k) => c === 0 ? (V9.fresh[k] ? V9.need[V9.grp[k]] : 0) : (V9.fresh[k] ? 0 : V9.need[V9.grp[k]])));
    await p.evaluate(g => { const s = TJ().j9; s.n = g; s.step = 'tally'; s.tally = [0, 1].map(c => [0, 1, 2, 3].map(gr => tjNums3().packs.reduce((a, pk, k) => a + (TFOOD[pk][1] === gr ? g[c][k] : 0), 0))); save(); tjJ9(); }, good); await click('tjdone'); await sleep(150);
    want(`${name}: J9: enough of each group, fresh food first: everyone well fed, and the Chief says seal them`, /Everyone is well fed/.test(await p.evaluate(() => $('tjob').innerText)) && /Seal them/.test(await desk()));
    const cards9 = await p.evaluate(() => S.cards.length); await click('tjwin'); await sleep(200);
    want(`${name}: J9: sealed: a card (a big job)`, await p.evaluate(() => TJ().done.j9) && await p.evaluate(() => S.cards.length) === cards9 + 1);
    await readAll();
    // J12
    await p.evaluate(() => { TS().room = 'hangar'; tSpot('tanks'); }); await sleep(150);
    want(`${name}: J12: the gauges open first (the glass test tank comes after a miss, or on "Show me")`, /fuel gauges/i.test(await desk()) && await has('tjshowme'), await desk()); await click('tjleave');
    await p.evaluate(() => { TS().room = 'fuel'; tSpot('pump'); }); await sleep(200);
    want(`${name}: J12 (the pump) opens first (its example comes after a miss, or on "Show me")`, !/each part is 2 litres/.test(await p.evaluate(() => ($('tjob') || {}).innerText + ' ' + $('toy').innerText)) && await has('tjshowme'), await desk());

    const T = await p.evaluate(() => tjWarm().tanks.map(t => t.need));
    want(`${name}: J12: the pump fills the picture; the dials ask "litres?"`, /FUEL PUMP/.test(await p.evaluate(() => $('tjob').innerText)) && await p.evaluate(() => !!$('tjp0')));
    await click('tjleave'); await p.evaluate(() => { TS().room = 'hangar'; tSpot('tanks'); }); await sleep(200); if (name === 'upright') await shot('18_gauges');
    want(`${name}: J12: the three gauges fill the picture, cut into equal parts, with no litres given`, await p.evaluate(() => /MAIN TANK/.test($('tjob').innerHTML) && /holds 200 litres when full/.test($('tjob').innerHTML)) && !new RegExp('\\b(' + T.join('|') + ')\\b litres').test(await p.evaluate(() => $('tjob').innerText.replace(/holds \d+ litres when full/g, ''))));
    if (name === 'ipad') want('J12: the Hangar\'s painted gauges have the same equal parts and the same needle as the close-up, on 300 seeds', await p.evaluate(() => { const keep = TS().seed, el = TALLY.api.roomEls.hangar; let ok = true; for (let sd = 1; sd <= 300 && ok; sd++) { TS().seed = sd; tFaces(); const w = tjWarm(); [0, 1, 2].forEach(i => { const d = el._dials[i]; if (!d || +d.dataset.b !== w.tanks[i].b || +d.dataset.k !== w.tanks[i].k || d.querySelectorAll('line').length !== w.tanks[i].b + 2) ok = false; }); } TS().seed = keep; tFaces(); return ok; }));
    await setIn('tjnote0', T[0]); await click('tjleave'); await p.reload(); await sleep(1500); await readAll();
    await p.evaluate(() => { TS().room = 'fuel'; tSpot('pump'); }); await sleep(200);
    want(`${name}: J12: the notes go with the child to the pump, and survive a reload`, new RegExp('your notes: ' + T[0]).test(await desk()));
    await p.evaluate(T => { $('tjp0').value = String(T[0]); $('tjp1').value = String(T[1] + 5); $('tjp2').value = String(Math.max(0, T[2] - 1)); $('tjgo').click(); }, T); await sleep(200);
    want(`${name}: J12: too much overflows, too little stops short; a right tank stays full`, /Main tank is full/.test(await msg()) && /Backup tank overflows/.test(await msg()) && /Reserve needle stops short/.test(await msg()) && await p.evaluate(() => TJ().j12.full[0] === 1 && !$('tjp0')), await msg());
    const cards12 = await p.evaluate(() => S.cards.length);
    await p.evaluate(T => { $('tjp1').value = String(T[1]); $('tjp2').value = String(T[2]); $('tjgo').click(); }, T); await sleep(200);
    want(`${name}: J12: every tank full: "Fuel is go", and a card`, await p.evaluate(() => TJ().done.j12) && await p.evaluate(() => S.cards.length) === cards12 + 1 && /Fuel is go/.test(await p.evaluate(() => lines[lines.length - 1].text)));
    await readAll();
    // ---- version 118: the Greenhouse jobs, asked when the food is packed
    want(`${name}: once the food is packed, the Chief asks for the grow-light and the seedlings`, await p.evaluate(() => TJ().asked1011));
    const tapSvg = sel => p.evaluate(sel => document.querySelector('#tjob ' + sel).dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
    await p.evaluate(() => { TS().room = 'greenhouse'; tjHandbook(5, () => tSpot('bed1')); }); await sleep(200);
    want(`${name}: J10: the Handbook's chapter 5 (from the Bag): the oven's heat, a line graph, read aloud only on a tap`, /Chapter 5\. Reading a line graph/.test(await p.evaluate(() => $('tjob').innerText)) && /At 8 o'clock the line is at 20 degrees/.test(await desk()));
    await click('tjgo'); await click('tjyes'); const ch5 = await p.evaluate(() => $('tjob').innerText);
    await p.evaluate(() => { $('tjn').value = '99'; $('tjok').click(); }); await sleep(150);
    want(`${name}: chapter 5's check: a wrong answer shows where the line is flat at the top, then a new graph`, /The line is flat at the top from \d+ o'clock to \d+ o'clock\. From \d+ to \d+ is \d+ hours?\. Here is a new one\./.test(await desk()), await desk());
    await click('tjstop'); await sleep(150);
    const V10 = await p.evaluate(() => tjNums4());
    want(`${name}: J10: the grow-light's day fills the picture; every label at least 12 px`, /The grow-light on a good day/.test(await p.evaluate(() => $('tjob').innerText)) && await minText() >= 12, await minText());
    want(`${name}: J10: the light switches straight on and straight off (no slope across an hour)`, await p.evaluate(v => { const pts = $('tjob').querySelector('polyline').getAttribute('points').split(' ').map(q => q.split(',').map(Number)); return pts.length === 6 && pts[1][0] === pts[2][0] && pts[3][0] === pts[4][0]; }, V10));
    await p.evaluate(n => { $('tjn').value = String(n - 2); $('tjok').click(); }, V10.hours); await sleep(150);
    want(`${name}: J10: too few hours: the seedlings are pale by morning, "Too little light."`, /seedlings are pale\. Chief Nok: "Too little light\."/.test(await msg()), await msg());
    await p.evaluate(n => { $('tjn').value = String(n + 3); $('tjok').click(); }, V10.hours); await sleep(150);
    want(`${name}: J10: too many: "Plants need their dark too."`, /Plants need their dark too/.test(await msg()), await msg());
    await p.evaluate(n => { $('tjn').value = String(n); $('tjok').click(); }, V10.hours); await sleep(200);
    want(`${name}: J10: right: the timer is set, on at the morning hour and off at the evening hour; no card`, await p.evaluate(() => TJ().done.j10) && new RegExp(`${V10.hours} hours a day`).test(await p.evaluate(() => lines[lines.length - 1].text)));
    await readAll();
    // J11
    await p.evaluate(() => { TS().room = 'greenhouse'; tSpot('bed2'); }); await sleep(200);
    want(`${name}: J11 opens first (its example comes after a miss, or on "Show me")`, !/that pod was 5 centimetres long/.test(await p.evaluate(() => ($('tjob') || {}).innerText + ' ' + $('toy').innerText)) && await has('tjshowme'), await desk());
    if (name === 'ipad') await shot('19_j11');
    want(`${name}: J11: the seedling, its ruler and the line plot fill the picture; every label at least 12 px`, await p.evaluate(() => !!$('tjob').querySelector('[data-t="v0"]')) && await minText() >= 12, await minText());
    for (let k = 0; k < 8; k++) { await tapSvg(`[data-t="s${k}"]`); await sleep(80); const val = k === 2 ? V10.h[k] + 0.5 > 10 ? V10.h[k] - 0.5 : V10.h[k] + 0.5 : V10.h[k]; await tapSvg(`[data-t="v${(val - 4) * 2}"]`); await sleep(80); }
    await click('tjdone'); want(`${name}: J11: one X half a centimetre off: "1 of the 8 X's is not at its seedling's height"`, /1 of the 8 X's is not at its seedling's height/.test(await msg()), await msg());
    await click('tjleave'); await p.reload(); await sleep(1500); await readAll();
    await p.evaluate(() => { TS().room = 'greenhouse'; tSpot('bed2'); }); await sleep(200);
    want(`${name}: J11: after leaving and a reload, the line plot is kept`, await p.evaluate(h => TJ().j11.x.filter((x, k) => x === h[k]).length === 7, V10.h));
    await tapSvg('[data-t="s2"]'); await sleep(80); await tapSvg(`[data-t="v${(V10.h[2] - 4) * 2}"]`); await sleep(80); await click('tjdone');
    want(`${name}: J11: then the question, with "at least"`, new RegExp('How many are at least ' + (V10.T % 1 ? Math.floor(V10.T) + ' and a half' : V10.T) + ' centimetres').test(await desk()));
    const more = V10.h.filter(x => x > V10.T).length;
    await p.evaluate(n => { $('tjn').value = String(n); $('tjok').click(); }, more); await sleep(150);
    want(`${name}: J11: counting only the taller ones: "A seedling exactly ... tall counts too"`, /counts too/.test(await msg()), await msg());
    await p.evaluate(n => { $('tjn').value = String(n + 1); $('tjok').click(); }, V10.n); await sleep(150);
    want(`${name}: J11: too many: a short one would wilt`, /wilt on the shelf/.test(await msg()));
    await p.evaluate(n => { $('tjn').value = String(n); $('tjok').click(); }, V10.n); await sleep(200);
    want(`${name}: J11: right: the tall ones go aboard; no card`, await p.evaluate(() => TJ().done.j11) && /seed tray/.test(await p.evaluate(() => lines[lines.length - 1].text)));
    await readAll();
    want(`${name}: the Mission panel shows twelve jobs done and the stamp`, await p.evaluate(() => { const h = tMissionHtml(); return (h.match(/✓/g) || []).length === 12 && /Station Pass: ★/.test(h); }), await p.evaluate(() => tMissionHtml().replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')));
    want(`${name}: in the whole play-through, the game spoke only when the child tapped Read to me`, await p.evaluate(() => window.__spoke <= window.__readTaps), await p.evaluate(() => window.__spoke + ' spoken, ' + window.__readTaps + ' taps'));
    // [v122] each example met on the road asked the child: the game's step first, then one with help, then the child alone
    console.log(`${name}: examples done together: ${TOG.map(x => x.key + ' [' + x.steps.join(' ') + ']').join(', ')}`);
    want(`${name}: [v128] on the road, no example came before its job: the only ones met are the Handbook chapters the child opened from the Bag`, TOG.every(x => ['ch1', 'ch2', 'ch5'].indexOf(x.key) >= 0), TOG.map(x => x.key).join());      // all 13 after a miss and on "Show me": checks/tally_help_test.js
    want(`${name}: each example: I do, then we do, then you do`, TOG.every(x => x.steps[0] === 'i' && x.steps.indexOf('we') > 0 && x.steps[x.steps.length - 1] === 'you' && x.steps.indexOf('you') > x.steps.indexOf('we')), JSON.stringify(TOG));
    if (name === 'ipad') {      // [v122.1, the main thread] "we do" never shows the answer: no number written in the picture equals it, and on the grid no glow sits on the answer's dot
      const EXS = { ch1: 'tjHandbook(1, null)', ch2: 'tjHandbook(2, null)', ch3: 'tjHandbook(3, null)', ch4: 'tjHandbook(4, null)', ch5: 'tjHandbook(5, null)', bike: 'tjBike(null)', reports: 'tjReports(null)', meds: 'tjMeds(null)', drinks: 'tjDrinks(null)', batt: 'tjBatteries(null)', glass: 'tjGlass(null)', pods: 'tjPods(null)', printout: 'tjPrintout(null)' };
      for (const [k, open] of Object.entries(EXS)) {
        const r = await p.evaluate(([k, open]) => { const J = TJ(); J.tog = J.tog || {}; const keep = J.tog[k]; J.tog[k] = { k: 0, h: {} }; save(); (new Function(open))(); let n = 0; while (TJTOGNOW && TJTOGNOW.who === 'i' && n++ < 5) $('tjnext').click();
          const now = TJTOGNOW, out = { who: now && now.who, kind: now && now.kind, ans: now && now.ans, written: [], dotGlow: false };
          out.written = [...document.querySelectorAll('#tjob text[paint-order]')].map(t => t.textContent.trim());
          if (now && now.kind === 'grid') { const X = 50 + now.ans[0] * 44, Y = 470 - now.ans[1] * 44; out.dotGlow = [...document.querySelectorAll('#tjob .tjgridpic circle')].some(c => Math.abs(+c.getAttribute('cx') - X) < 12 && Math.abs(+c.getAttribute('cy') - Y) < 12); }
          tjClose(); J.tog[k] = keep; save(); return out; }, [k, open]);
        want(`${name}: ${k}: the "we do" step comes after the game's step`, r.who === 'we', JSON.stringify(r));
        if (r.kind === 'num') want(`${name}: ${k}: "we do" writes no number equal to the answer (${r.ans}) in the picture`, r.written.indexOf(String(r.ans)) < 0, r.written.join(' | '));
        if (r.kind === 'grid') want(`${name}: ${k}: "we do" has no glow on the answer's dot`, !r.dotGlow, JSON.stringify(r.ans)); } }
    if (name === 'ipad') {      // wrong answers in the together part, leaving half-way and coming back, closing the game and opening it again
      await p.evaluate(() => { const J = TJ(); delete J.tog.pods; J.seen.pods = false; save(); tjPods(null); }); await sleep(150);
      await p.evaluate(() => $('tjnext').click()); await sleep(100);
      const msgs = []; for (let k = 0; k < 3; k++) { await p.evaluate(() => { $('tjn').value = '9'; $('tjok').click(); }); await sleep(80); msgs.push(await p.evaluate(() => $('tjmsg').textContent)); }
      want(`${name}: a wrong answer in the together part: three different messages, none with the answer`, new Set(msgs).size === 3 && msgs.every(m => m && !/\b3\b/.test(m.replace(/^Not 9\. /, ''))), msgs.join(' || '));
      await p.evaluate(() => $('tjleave').click()); await sleep(100); await p.reload(); await sleep(1600); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
      const back = await p.evaluate(() => { tjPods(null); return TJTOGNOW; });
      want(`${name}: leaving half-way and closing the game: the example opens where the child left it`, back && back.key === 'pods' && back.k === 1 && back.who === 'we', JSON.stringify(back));
      await togPlay(p); want(`${name}: finished, it says so, and can be done again`, await p.evaluate(() => TJ().seen.pods && !!$('tjagain') && /count the X/.test($('tjob').parentNode.innerText + document.body.innerText)));
      await p.evaluate(() => $('tjgo').click()); }
    want(`${name}: no page errors`, !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
  await b.close();
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Tally Station, parts 2, 2b, 3a and 3b (the Handbook chapters 1 to 5; J2 to J12 and J14; the power): every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

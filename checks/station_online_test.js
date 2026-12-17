// The station's four real-life tasks, played on screen.  [Source: Marc, 2026-11-20: "For the meantime, change all the station tasks so everything is online."]
// Also the two small fixes of the same day: Xylophora names the survey post; the mission ship says when the child's own clipboard shows two rooms out of range.
//   - Shield Calibration: deal tokens onto 5 sections (put and take back); a pile left, unequal sections, a wrong count, then the right one
//   - Star Map (Marc's design of 2026-11-21): the task told first; the kinds of star; paint all 24 by tapping; the values only after painting;
//     a path through 10 to 14 stars; add up the heat points; 2,000 cadets' maps checked (stars far enough apart to tap)
//   - Target Practice: throws land where aimed, or next door; the total is never shown; a wrong sum, too few, odd, past 40, then an even total from 32 to 40
//   - Power Allocation (Marc's page 5-2; v124.10, Marc 5 December): [v131] the power table opens first, with a quiet "Show me"; the gem trader's crate,
//     done together, comes on "Show me" and goes back to the table; then tap only: open a bin, tap the table;
//     no third 1000 to move; the wrong systems named (too little, too much); a block sent back; kept on leaving and on reload; old typed values start fresh
//   - the teacher switch brings back the real-life steps and codes, and the purple markers
// Run: node checks/station_online_test.js
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM ? {executablePath:process.env.CHROMIUM} : {}), bad = [], errs = [], FILE = 'http://localhost/kis.html', client = process.argv[2] || path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
  for (const [name, w, h] of [['ipad', 1180, 745], ['phone', 390, 760]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { __set('gmq-test-set', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } } catch (e) {} });
    await ctx.route('**/*', r => r.request().url().split('?')[0] === FILE ? r.fulfill({path:client,contentType:'text/html'}) : r.fulfill({status:204}));
    await p.goto(FILE); await p.waitForTimeout(300); await p.evaluate(() => skipIntro()); await p.waitForTimeout(200);
    const ok = (c, what) => { if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${got}"`); };
    const msg = async () => (await p.locator('#msg').count()) ? p.locator('#msg').innerText() : '', open = async id => { await p.evaluate(id => say(slipFor(id)), id); await p.waitForTimeout(150); }, check = async () => { await p.click('#try'); await p.waitForTimeout(120); return msg(); };
    const done = id => p.evaluate(id => !!S.done[id] && !widget, id), last = () => p.evaluate(() => lines[lines.length - 1].text || '');
    // ---- no purple, and the ship panel says so
    ok(await p.evaluate(() => !REALON.on && TASKS.every(t => !isReal(t))), 'the four start on screen'); await p.evaluate(() => menuOpen('ship')); expect(await p.locator('#partsbox').innerText(), /Every task is played here\./, 'the ship panel');
    // ---- Shield Calibration
    // first the shuttle that flew in the storm: a strong section is not where the rocks broke through; a thin one is
    await open('calib'); expect(await p.locator('#toy').innerText(), /This shuttle flew through the storm[\s\S]*Where did the rocks break through/, 'the shuttle comes first');
    await p.locator('#pic [data-sec="0"]').tap(); expect(await p.textContent('#msg'), /no dents there/, 'a strong section'); await p.locator('#pic [data-sec="3"]').tap(); expect(await p.textContent('#msg'), /The rocks found the weak side/, 'the thin section');
    await p.click('#calgo'); await p.waitForTimeout(150); expect(await p.locator('#toy').innerText(), /Shield · task 3 of 3[\s\S]*Share all \d+ tokens equally across the 5 sections/i, 'calibration opens on screen'); ok(!/code/i.test(await p.locator('#toy').innerText()), 'no teacher code');
    const N = await p.evaluate(() => S.tok), E = N / 5, picTap = async (x, y) => { const r = await p.evaluate(() => { window.scrollTo(0, 0); const b = cv.getBoundingClientRect(); return [b.left, b.top]; }); await p.touchscreen.tap(r[0] + x, r[1] + y); await p.waitForTimeout(25); };
    await p.waitForTimeout(200); expect(await p.evaluate(() => $('place').textContent), /^The token mat$/, 'the mat fills the picture');
    const tap = async i => { const pt = await p.evaluate(i => { const g = widget.geo, a = -Math.PI / 2 + (i + .5) * 2 * Math.PI / 5; return [g.ccx + Math.cos(a) * g.R * .6, g.ccy + Math.sin(a) * g.R * .6]; }, i); await picTap(pt[0], pt[1]); };
    expect(await check(), /^Some tokens are still in the pile\.$/, 'a pile left'); for (let k = 0; k < N; k++) await tap(k < E + 1 ? 0 : 1 + (k % 4));
    expect(await p.locator('#olpile').innerText(), /^The pile is empty\.$/, 'the pile empties'); expect(await check(), /^The sections are not equal yet/, 'unequal sections');
    await p.click('#oltake'); for (let k = 0; k < N; k++) for (let i = 0; i < 5; i++) await tap(i); await p.click('#olput'); for (let k = 0; k < N; k++) await tap(k % 5);
    ok(await p.evaluate(N => widget.put.every(x => x === N / 5), N), 'tapping the picture deals the tokens: ' + await p.evaluate(() => widget.put.join()));
    await p.fill('#ans', String(E + 1)); expect(await check(), /^Count the tokens on one section again\.$/, 'a wrong count'); await p.fill('#ans', String(E)); await check();
    ok(await done('calib'), 'calibration passes'); expect(await last(), new RegExp(`${N} tokens, ${E} on each of the 5 sections[\\s\\S]*You earn a card`), 'the words');
    expect(await p.evaluate(() => JSON.stringify(S.log[S.log.length - 1])), /Shield Calibration.*Sharing equally.*"tries":5,"misses":3/, 'two weak-spot decisions and three submitted shares, including three corrections');
    // ---- Star Map  [Source: Marc, 2026-11-21]: learn the kinds, paint every star, then add up the heat points on a path through 10 to 14 stars
    const sm = await p.evaluate(() => { const keep = S.olseed, res = { bad: [], n: {} }; for (let i = 1; i <= 2000; i++) { S.olseed = i; const sky = olSky(), path = olPath(sky); res.n[path.length] = 1;
        if (sky.length !== 24) res.bad.push(`cadet ${i}: ${sky.length} stars`); sky.forEach((p, a) => { if (p[0] < 14 || p[0] > 326 || p[1] < 14 || p[1] > 206) res.bad.push(`cadet ${i}: a star off the map`); sky.forEach((q, b) => { if (a < b && Math.hypot(p[0] - q[0], p[1] - q[1]) <= 26) res.bad.push(`cadet ${i}: two stars too close to tap`); }); });
        if (path.length < 10 || path.length > 14 || new Set(path).size !== path.length || path.some((v, k) => k && sky[path[k - 1]][0] > sky[v][0])) res.bad.push(`cadet ${i}: a bad path ${path}`); } S.olseed = keep; return res; });
    if (sm.bad.length) bad.push(name + ': star maps: ' + sm.bad.slice(0, 4).join(' | ')); if (Object.keys(sm.n).length !== 5) bad.push(name + ': paths should run through 10 to 14 stars: ' + Object.keys(sm.n));
    await open('starmap'); const st = await p.locator('#toy').innerText(); expect(st, /Paint a practice sky for the engine heat test[\s\S]*at least 3 of each kind[\s\S]*Red dwarf[\s\S]*Blue giant/, 'the task, told first, and the kinds of star');
    ok(!/\b(1|5|10|25) (points|heat|radiation)|Heat from each kind|Radiation from each kind/.test(st), 'the values stay hidden until the painting is done'); expect(await check(), /^Some stars are not painted yet\.$/, 'nothing painted');
    expect(await p.evaluate(() => $('place').textContent), /^Engine heat test$/, 'the star map fills the picture');
    const paint = async (i, k) => { await p.locator(`#olpots button[data-k="${k}"]`).click(); const pt = await p.evaluate(i => { const g = olGeo(340, 220), q = widget.sky[i]; return [g.ox + q[0] * g.s, g.oy + q[1] * g.s]; }, i); await picTap(pt[0], pt[1]); };
    for (let i = 0; i < 24; i++) await paint(i, i < 20 ? 1 : 0); expect(await check(), /^Use every kind of star, at least 3 of each\.$/, 'one kind only');
    await p.click('#leave'); await open('starmap'); ok(await p.evaluate(() => S.sm.k.filter(k => k === 1).length === 20), 'the painting is kept');
    for (let i = 0; i < 24; i++) await paint(i, i % 4); ok(await p.evaluate(() => S.sm.k.every((k, i) => k === i % 4)), 'every star is painted where it was tapped: ' + await p.evaluate(() => S.sm.k.join(''))); await check();
    const smText = await p.locator('#toy').innerText(); expect(smText, /Add the heat points for stars with orange rings[\s\S]*Set the engine cooling to match the heat on this test flight/, 'heat for the engine test');
    ok(await p.evaluate(() => [...document.querySelectorAll('.skyKey div')].map(el=>el.textContent).join('|') === 'Red dwarf= 1|Yellow star= 5|White star= 10|Blue giant= 25'), 'each picture and name has its own value');
    expect(smText, /^(?![\s\S]*The 25s together make 100)/, '[144] no finished gem example before the first try (it comes after a miss, done together)');
    ok(await p.evaluate(() => S.sm.path.length >= 10 && $('place').textContent === 'Test flight'), 'the path is drawn on the map in the picture'); const tot = await p.evaluate(() => S.sm.path.reduce((a, i) => a + [1, 5, 10, 25][S.sm.k[i]], 0)), n = await p.evaluate(() => S.sm.path.length);
    await p.fill('#ans', String(tot - 1)); expect(await check(), new RegExp(`^Too little cooling\\. ${tot - 1} is less than the heat on this route\\.`), 'too little cooling'); await p.fill('#ans', String(tot + 5)); expect(await check(), new RegExp(`^Too much cooling\\. ${tot + 5} is more than the heat on this route\\.`), 'too much cooling: says what the number did');
    await p.click('#leave'); await open('starmap'); ok(await p.evaluate(() => !!S.sm.path && /orange rings/.test($('toy').textContent)), 'the path is kept'); await p.fill('#ans', String(tot)); await check(); ok(await done('starmap'), 'star map passes');
    expect(await last(), new RegExp(`Cooling set to ${tot}\\. The engine stays cool on your test flight`), 'the engine test');
    // ---- Target Practice: throws land where aimed while Math.random is high
    await open('target'); await p.locator('#hitOptions summary').click(); await p.evaluate(() => { window._r = Math.random; Math.random = () => .9; }); const thr = async n => { await p.locator(`#ol9 button[data-n="${n}"]`).click(); await p.waitForTimeout(40); };
    expect(await check(), /throw first/i, 'no throws'); for (const n of [9, 9, 9]) await thr(n); ok(!/27/.test(await p.locator('#toy').innerText()), 'the total is never shown'); expect(await p.locator('#olhits').innerText(), /9 \+ 9 \+ 9/, 'the hits');
    await p.fill('#ans', '26'); expect(await check(), /^Add your hits again\./, 'a wrong sum'); await p.fill('#ans', '27'); expect(await check(), /Throw again/, 'too few'); await thr(4); await p.fill('#ans', '31'); expect(await check(), /reach 32/, '31 is too few'); await thr(4); await p.fill('#ans', '35'); expect(await check(), /^Your total is odd\./, 'odd');
    await thr(9); await p.fill('#ans', '44'); expect(await check(), /past 40/, 'past 40'); await p.click('#olnew'); expect(await p.locator('#olhits').innerText(), /Your hits will go here/, 'a new round');
    { const pt = await p.evaluate(() => { const pt = widget.geo.targets.find(t=>t.n===9); return [pt.x,pt.y]; }); await picTap(pt[0], pt[1]); expect(await p.locator('#hitLast').innerText(), /Hit 9!/, 'a tap on the wall in the picture throws'); await p.click('#olnew'); }
    await p.locator('#hitBounce').check(); await p.evaluate(() => { Math.random = () => .1; }); await thr(5); expect(await p.locator('#hitLast').innerText(), /Aimed at 5\. It bounced to [2468]!/, 'a throw can land next door'); await p.evaluate(() => { Math.random = () => .9; });
    const first = await p.evaluate(() => widget.hits[0]); let sum = first; for (const n of [9, 9, 9]) { await thr(n); sum += n; } while (sum < 32 || sum % 2) { const n = sum + 9 <= 40 ? 9 : (40 - sum) % 2 === 0 ? 40 - sum : 1; await thr(n); sum += n; }
    await p.fill('#ans', String(sum)); await check(); ok(await done('target'), 'target practice passes with ' + sum); await p.evaluate(() => { Math.random = window._r; });
    // ---- Power Allocation  [Source: Marc's page 5-2; Marc, 2026-12-05, "Agree"]: tap only. Two 1000s, twenty-two 100s, twenty-four 10s, twenty 1s on the table.
    //      First the gem trader's crate, done together (she puts in five 100-bags, the child five more while she counts, then the child finishes with 10-bags).
    await open('alloc'); ok(await p.evaluate(() => widget.pic.kind === 'bench' && $('hxshow') && $('hxshow').textContent === 'Show me' && $('hxshow').classList.contains('quiet')), 'v131: the power table opens first, with a quiet "Show me"');
    await p.click('#hxshow'); await p.waitForTimeout(150); expect(await p.locator('#toy').innerText(), /a gem trader is packing a crate\. "A buyer wants 1,040 gems,"[\s\S]*no 1000-bag left/, 'the gem trader comes on "Show me"');
    ok(await p.evaluate(() => olPicOn() && widget.pic.kind === 'gems' && $('place').textContent === 'The gem trader\'s crate'), 'her crate fills the picture');
    ok(!(await p.locator('#toy input').count()), 'no boxes to type in');
    await p.waitForFunction(() => S.olGem && S.olGem.step === 1, null, { timeout: 8000 }); ok(await p.evaluate(() => S.olGem.c.join() === '5,0'), 'she puts in five 100-bags herself');
    const gTap = async (where, k) => { const pt = await p.evaluate(([where, k]) => { const G = widget.geoG, r = where === 't' ? G.tab : G.crate; return where === 't' ? [r.x + r.w * (k ? .75 : .25), r.y + r.h * .8] : [r.x + r.w / 2, k ? G.split + G.bag : G.split - G.bag]; }, [where, k]); await picTap(pt[0], pt[1]); };
    expect(await p.evaluate(() => { const w = widget.gemWait; widget.gemTap('t', 0); return w + ' ' + S.olGem.c.join(); }), /^true 5,0$/, 'a tap before her next words moves nothing (v124.13)');
    await p.waitForFunction(() => /Five more 100-bags/.test($('gemq').textContent), null, { timeout: 3000 });
    await gTap('t', 1); ok(await p.evaluate(() => widget.bub === 'The 100-bags first. Count with me.' && S.olGem.c.join() === '5,0'), 'in the step done together, a 10-bag waits');
    await p.click('#leave'); await p.waitForTimeout(100); ok(await p.evaluate(() => widget.pic.kind === 'bench'), 'v131: her "Back to the power table" goes back to the job');
    await p.click('#hxshow'); await p.waitForTimeout(150); ok(await p.evaluate(() => S.olGem.step === 1 && S.olGem.c.join() === '5,0' && widget.pic.kind === 'gems'), 'leaving and coming back keeps her crate');
    for (let i = 0; i < 4; i++) await gTap('t', 0); ok(await p.evaluate(() => widget.bub === '900'), 'she counts each bag the child puts in: ' + await p.evaluate(() => widget.bub));
    await gTap('t', 0); ok(await p.evaluate(() => widget.bub === '1,000!'), 'ten 100-bags: 1,000'); expect(await p.locator('#gemq').innerText(), /That is as many gems as one 1000-bag/, 'ten 100-bags are as many as a 1000-bag');
    expect(await p.evaluate(() => { const w = widget.gemWait; widget.gemTap('t', 1); return w + ' ' + S.olGem.c.join(); }), /^true 10,0$/, 'after "1,000!", a tap waits for her next words (v124.13)');
    await p.waitForSelector('#gemok', { timeout: 4000 }); expect(await p.locator('#gemq').innerText(), /Now you finish it/, 'then the child finishes alone');
    await p.click('#gemok'); expect(await msg(), /Not yet/, 'too few gems'); for (let i = 0; i < 5; i++) await gTap('t', 1); await p.click('#gemok'); expect(await msg(), /Too many/, 'too many gems');
    await gTap('c', 1); ok(await p.evaluate(() => S.olGem.c.join() === '10,4'), 'a tap on a bag in the crate takes it out: ' + await p.evaluate(() => S.olGem.c.join()));
    await p.click('#gemok'); expect(await msg(), /Exactly 1,040/, 'exactly 1,040'); ok(await p.evaluate(() => S.olGemDone === true), 'the example is kept as done');
    await p.click('#gemgo'); await p.waitForTimeout(150);
    expect(await p.locator('#toy').innerText(), /Share 4,460 units of power\. Give each system exactly the amount on its bin\./, 'the power: the story first');
    ok(!/place value|thousands|hundreds/i.test(await p.locator('#toy').innerText()), 'no words name the maths');
    ok(await p.evaluate(() => olPicOn() && widget.pic.kind === 'bench' && $('place').textContent === 'The power table'), 'the power table fills the picture');
    ok(!(await p.locator('#toy input').count()), 'no boxes to type in');
    const T = async k => { const pt = await p.evaluate(k => { const c = widget.geoB.tcols[k]; return [c.x + c.w / 2, c.y + c.h / 2]; }, k); await picTap(pt[0], pt[1]); };
    const Bin = async (i, k) => { const pt = await p.evaluate(([i, k]) => { const B = widget.geoB.bins[i]; if (k < 0) return [B.x + B.w / 2, B.y + B.hh / 2]; const c = B.cols[k]; return [c.x + c.w / 2, c.y + c.h * .8]; }, [i, k]); await picTap(pt[0], pt[1]); };
    const put = async (i, row) => { await Bin(i, -1); for (let k = 0; k < 4; k++) for (let n = 0; n < row[k]; n++) await T(k); }, bins = () => p.evaluate(() => JSON.stringify(S.olBins)), said = () => p.locator('#olsaid').innerText();
    ok(await p.evaluate(() => JSON.stringify(olLeft(olBins())) === '[2,22,24,20]'), 'the table: two 1000s, twenty-two 100s, twenty-four 10s, twenty 1s');
    await T(1); expect(await said(), /^First open a bin/, 'no bin open yet'); ok(await bins() === '[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]', 'nothing moved');
    await p.click('#try'); expect(await msg(), /^The bins are empty\./, 'empty bins');
    await put(0, [1, 2, 3, 7]); expect(await said(), /^A 1 block goes into the Engine Core bin\.$/, 'each tap says where the block went'); expect(await p.locator('#olhow').innerText(), /The Engine Core bin is open/, 'the open bin is named');
    await put(1, [1, 1, 9, 3]); await put(2, [1, 0, 9, 7]); ok(await bins() === '[[1,2,3,7],[1,1,9,3],[0,0,9,7],[0,0,0,0]]', 'the third 1000 is not there to move: ' + await bins()); expect(await said(), /./, 'something is said');
    await Bin(2, -1); await T(0); expect(await said(), /^There are no 1000 blocks left on the table\.$/, 'no 1000s left');
    await p.click('#try'); expect(await msg(), /^The Shield Generator gets too little power\. The Weapon System gets too little power\. Some blocks are still on the table\.$/, 'the systems without exactly their units are named, without numbers');
    ok(await p.evaluate(() => widget.bad.join() === '2,3'), 'their bins light up');
    await Bin(0, 2); ok(await bins() === '[[1,2,2,7],[1,1,9,3],[0,0,9,7],[0,0,0,0]]', 'a tap on a block in a bin sends it back'); expect(await said(), /^A 10 block goes back to the table\.$/, 'back to the table');
    await Bin(0, -1); await T(2); await T(2); await p.click('#try'); expect(await msg(), /^The Engine Core gets too much power\. The Shield Generator/, 'too much power');
    await Bin(0, 2); await p.click('#leave'); await open('alloc'); ok(await bins() === '[[1,2,3,7],[1,1,9,3],[0,0,9,7],[0,0,0,0]]', 'leaving and coming back keeps the bins'); ok(await p.evaluate(() => widget.pic.kind === 'bench'), 'the example is not asked again');
    await p.waitForTimeout(500); await p.reload(); await p.waitForTimeout(400); await open('alloc'); ok(await bins() === '[[1,2,3,7],[1,1,9,3],[0,0,9,7],[0,0,0,0]]', 'closing the game and opening it keeps the bins: ' + await bins());
    ok(await p.evaluate(() => S.olOpen === 0), 'the open bin is kept too'); await put(2, [0, 10, 0, 0]); await put(3, [0, 9, 3, 3]);
    ok(await p.evaluate(() => JSON.stringify(olLeft(olBins())) === '[0,0,0,0]'), 'every block is used'); await check(); ok(await done('alloc'), 'power allocation passes');
    expect(await last(), /The Shield Generator runs on ten 100 blocks in place of a 1000\.[\s\S]*You passed Power Allocation/, 'the words name the system built from ten 100s');
    expect(await p.evaluate(() => JSON.stringify(S.log[S.log.length - 1])), /Power Allocation.*building a thousand from ten hundreds.*"tries":3,"misses":2,"example":true/, 'the log keeps both earlier attempts and the example across reopening');
    // 5,000 random taps anywhere in the picture: blocks are only ever moved, never made or lost
    expect(await p.evaluate(() => { delete S.done.alloc; olStart('alloc'); const G = olGeoB(), out = []; widget.geoB = G; for (let n = 0; n < 5000; n++) { olBenchTap(Math.random() * vw, Math.random() * vh); const b = S.olBins, L = olLeft(b);
      if (L.some((x, k) => x < 0 || x > OLHAVE[k]) || b.some(r => r.some(x => x < 0 || !Number.isInteger(x)))) { out.push(JSON.stringify(b)); break; } } closeToy(); S.done.alloc = true; return out.join() || 'kept'; }), /^kept$/, 'random taps keep every block');
    // a cadet with typed values from 124.8 starts on the new table, with no error
    await p.evaluate(() => { delete S.done.alloc; delete S.olBins; S.olAlloc = [['0', '10', '19', '46'], ['1', '1', '9', '3'], ['1', '0', '9', '7'], ['0', '9', '3', '3']]; S.olGemDone = true; save(); });
    await p.reload(); await p.waitForTimeout(400); await open('alloc'); ok(await p.evaluate(() => widget.pic.kind === 'bench' && !S.olAlloc && JSON.stringify(olLeft(olBins())) === '[2,22,24,20]'), 'old typed values: the new table, full');
    await p.click('#leave'); await p.evaluate(() => { S.done.alloc = true; save(); });
    // ---- the teacher switch
    await p.evaluate(() => { const c = $('realOn'); c.checked = true; c.onchange(); });      /* the switch sits in the teacher's closed notes */ ok(await p.evaluate(() => REALON.on && isReal(TASKS.find(t => t[0] === 'calib'))), 'the switch turns real-life tasks on');
    await p.evaluate(() => { delete S.done.calib; }); await open('calib'); expect(await p.locator('#toy').innerText(), /a real-life task[\s\S]*your teacher gives you a code/i, 'the real-life steps come back'); await p.click('#leave');
    if (name === 'ipad') { const q = await ctx.newPage(); await q.goto(FILE + '?real'); await q.waitForTimeout(300); ok(await q.evaluate(() => REALON.on), 'the link ending ?real turns them on'); await q.close(); }
    // ---- fix 1: Xylophora names the survey post
    await p.evaluate(() => { goXylophora(); const c = XY(); c.intro = 1; }); await p.waitForTimeout(300); await p.evaluate(() => { closeToy(); act('build home'); }); await p.waitForTimeout(200); expect(await last(), /They wait at the survey post for a count\./, 'Xylophora names the post');
    // ---- fix 2: the clipboard on the mission ship
    const clip = async mode => { await p.evaluate(mode => { goStardustShip();      /* [v113] the old six-room ship, kept in the code until part 3 replaces its tasks */  const c = SD(), v = sNums(c.seed), r = {}; SRK.forEach((k, i) => { r[k] = v.temp[i]; });
      if (mode === 'two') { const g = SRK.find((k, i) => i !== v.bad); r[g] = SRM[g].hi + 1; } if (mode === 'none') r[SRK[v.bad]] = SRM[SRK[v.bad]].lo; c.sawOld = true; c.barsOk = true; c.bars = v.temp.slice(); c.rec = r; closeToy(); sChart(); }, mode); await p.waitForTimeout(150); return p.locator('#toy').innerText(); };
    ok(!/Read the thermometers again/.test(await clip('right')), 'a right clipboard gets no note');
    expect(await clip('two'), /It shows 2 rooms out of range\. Only one room is\. Read the thermometers again\./, 'two rooms out');
    expect(await clip('none'), /It shows no room out of range\./, 'no room out');
    await ctx.close();
  }
  await b.close(); if (errs.length) bad.push('script errors: ' + [...new Set(errs)].join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'The station on screen, and the two small fixes: every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

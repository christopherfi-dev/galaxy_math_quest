// Version 121, the interaction pass (Marc, 1 December: "It's frustrating when there's a cup of cocoa on a table and you can't take it."
// "I said sit on the bench. It didn't understand that." "It's like Dungeon Crawler Carl: you want to take everything.")
// Checks, as a child typing:
//   1. every thing in every room, with every common verb (and a verb the game doesn't know), answers in the story: never the dead-end
//      line "Tap a thing in the picture...", never silence, never another room's thing;
//   2. the words Marc and the main thread typed: take cup, drink cocoa, smell cup, sit, sit on the bench (Galley), take suit, wear suit, sit on bench
//      (Entry Hall), lie on bed, sleep, open locker (Living Quarters), open fridge, put leaf in fridge;
//   3. take everything takeable in every room, then every job still starts where it should, and the main road's cues still lead to it;
//      the first-aid kit cannot be dropped while someone needs it;
//   4. put and drop: things stay where they are left, "look" lists them, the fridge shows what is in it, they are drawn in the picture,
//      and all of it survives closing the game; taking a thing back puts it in the Bag; the Bag goes to other worlds;
//   5. pictures of the Bag and of a placed thing, at iPad sideways, iPad upright and a phone. No page errors.
// Run: node checks/tally_things_test.js [folder for pictures]
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2], bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 260) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 260) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DEAD = /Tap a thing in the picture to look at it\. Or type/;
const VERBS = ['sit on', 'lie on', 'open', 'close', 'push', 'pull', 'smell', 'touch', 'listen to', 'knock on', 'climb', 'eat', 'drink', 'wear', 'read', 'dance with'];
(async () => {
  const b = await chromium.launch();
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(FILE); await sleep(700);
    await p.click('#cadpick [data-cad="6"]'); await sleep(200);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
    const hook = () => p.evaluate(() => { if (window.__hooked) return; window.__hooked = 1; const o = window.say; window.__said = 0; window.say = function () { window.__said++; return o.apply(this, arguments); }; });
    await hook();
    const readAll = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    const last = () => p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
    const place = r => p.evaluate(r => { try { tjClose(); closeToy(); } catch (e) {} TS().room = r; save(); TALLY.api.refresh(); tLight(); }, r);
    const type = async c => { const n0 = await p.evaluate(() => window.__said); await p.evaluate(c => act(c), c);
      await p.waitForFunction(n0 => window.__said > n0 || ($('tjob') && !$('tjob').hidden) || READ.open || (widget && widget.kind === 'inv'), n0, { timeout: 9000 }).catch(() => {}); await sleep(30); await readAll();
      const r = await p.evaluate(n0 => widget && widget.kind === 'inv' ? ({ n: 1, line: 'INVENTORY: ' + (invAll().map(t => t.name).join(', ') || $('stageview').innerText.trim()), job: false, room: TS().room }) : ({ n: window.__said - n0, line: [(lines[lines.length - 1] || {}).text || ''].concat(SAYQ).join(' '), job: !!($('tjob') && !$('tjob').hidden), room: TS().room }), n0);      /* [149] i, inventory and bag open the inventory in the picture */
      await p.evaluate(() => { try { tjClose(); closeToy(); } catch (e) {} }); return r; };
    await readAll();
    await p.evaluate(() => { const t = TS(); tPowerBack(true); t.chief = 'free'; save(); });
    // ---- 2. the words that were typed in class
    const CASES = [['galley', 'take cup', /You take Nok's cup of cocoa\. It goes in your Bag\./], ['galley', 'drink cocoa', /You drink Nok's cold cocoa/], ['galley', 'smell cup', /chocolate/i], ['galley', 'sit', /sit at the table/],
      ['galley', 'sit on the bench', /no bench here.*sit at the table/], ['entry', 'take suit', /You take a spare space suit\. It goes in your Bag\./], ['entry', 'wear suit', /You pull the spare suit on/], ['entry', 'sit on bench', /You sit on the bench/],
      ['living', 'lie on bed', /You lie down on the/], ['living', 'sleep', /You lie down on the/], ['living', 'open locker', /locker/i], ['galley', 'open fridge', /You open the fridge/], ['food', 'open fridge', /You don't see a fridge here/]];
    if (name === 'ipad') for (const [r, c, re] of CASES) { await place(r); const res = await type(c);
      want(`${name}: in the ${r}, "${c}" answers in the story`, res.n > 0 && re.test(res.line) && !DEAD.test(res.line) && res.room === r, res.line); }
    // ---- 2b. [the main thread's review of 121] a typed-word table: word -> the thing it must mean, never the dead-end line
    if (name === 'ipad') {
      const setup = (fn) => p.evaluate(fn);
      await setup(() => { const t = TS(); t.gone = {}; t.taken.cup = false; t.taken.suit = false; t.cupTaken = t.suitTaken = false; t.pocket = t.pocket.filter(k => k !== 'cup' && k !== 'suit'); t.placed = []; t.cup = null; save(); TALLY.api.refresh(); });
      const WORDS = [
        // the Bag, asked for in words ("i" must never be a thing: on 121 it answered with the drinks chart)
        ['galley', 'i', /^INVENTORY: /], ['galley', 'inventory', /^INVENTORY: /], ['galley', 'bag', /^INVENTORY: /], ['galley', 'my bag', /^INVENTORY: /],
        ['galley', 'what do I have', /^You look in your Bag\./], ['galley', 'what do I have?', /^You look in your Bag\./], ['galley', "what's in my bag", /^You look in your Bag\./], ['galley', 'check bag', /^You look in your Bag\./], ['galley', 'look in bag', /^You look in your Bag\./],
        ['food', 'i', /^INVENTORY: /], ['living', 'inventory', /^INVENTORY: /],
        // the cup goes in the fridge; every way of looking says so
        ['galley', 'take cup', /It goes in your Bag/], ['galley', 'i', /^INVENTORY: .*Nok's cup of cocoa/], ['galley', 'put cup in fridge', /in the fridge\. It stays there/],
        ['galley', 'look in fridge', /Inside: Nok's cup of cocoa/], ['galley', 'look in the fridge', /Inside: Nok's cup of cocoa/], ['galley', 'look at fridge', /Inside: Nok's cup of cocoa/], ['galley', 'look fridge', /Inside: Nok's cup of cocoa/],
        ['galley', 'open fridge', /Inside: Nok's cup of cocoa/], ['galley', 'take cup', /You take Nok's cup of cocoa back/], ['galley', 'look in fridge', /You look in the fridge\. It is empty/],
        ['galley', 'put cup on table', /on the table\. It stays there/], ['galley', 'look at table', /On it: Nok's cup of cocoa/], ['galley', 'take cup', /back/],
        // the packing crates, not the gap behind them
        ['food', 'take crate', /^(?![\s\S]*(Behind the crates|gap behind))[\s\S]*crate/i], ['food', 'take crates', /^(?![\s\S]*(Behind the crates|gap behind))[\s\S]*crate/i],
        ['food', 'look at the crates', /^(?![\s\S]*(Behind the crates|gap behind))/, 'job-ok'], ['food', 'look behind the crates', /Behind the crates/], ['food', 'look in the gap', /Behind the crates/],
        // the crew's lockers, and Nok's locked one
        ['living', 'open lockers', /^The crew's lockers\./], ['living', 'open locker', /^The crew's lockers\..*gold padlock, is locked/], ['living', "open nok's locker", /NOK\. It is locked|locked/],
        ['living', 'open the lockers', /^The crew's lockers\./], ['living', 'put cup in lockers', /in the lockers\. It stays there/], ['living', 'look in lockers', /Inside: Nok's cup of cocoa/], ['living', 'open lockers', /Inside: Nok's cup of cocoa/],
        ['living', 'look in locker', /Inside: Nok's cup of cocoa/], ['living', 'take cup', /back/] ];
      for (const [r, c, re, jobOk] of WORDS) { await place(r); const res = await type(c);
        want(`${name}: typed-word table: in the ${r}, "${c}"`, (res.n > 0 && re.test(res.line) || jobOk && res.job) && !DEAD.test(res.line) && res.room === r, res.line); }
      // an empty Bag says so, in the story
      const keep = await p.evaluate(() => { const t = TS(), k = { pocket: t.pocket.slice(), bag: XY().bag }; t.pocket = []; XY().bag = 0; save(); return k; });
      await place('galley'); const eb = await type('inventory'); want(`${name}: an empty Bag says so`, /^INVENTORY: Your bag is empty\./.test(eb.line), eb.line);
      await p.evaluate(k => { TS().pocket = k.pocket; XY().bag = k.bag; save(); }, keep); }
    await p.reload(); await sleep(1600); await hook(); await readAll();
    // ---- 1. every thing, every verb
    if (name === 'ipad') {
      const rooms = await p.evaluate(() => TROOMS.filter(r => GMQRooms.ROOMS[r]));
      for (const r of rooms) { await place(r); const things = await p.evaluate(() => tHere().map(x => x[1]));
        for (const th of things) for (const v of VERBS) { const res = await type(`${v} ${th}`); await place(r);
          want(`${name}: in the ${r}, "${v} ${th}" answers in the story`, (res.n > 0 || res.job) && !DEAD.test(res.line) && !/^undefined/.test(res.line), res.line); } } }
    // ---- 3. take everything takeable, everywhere; then the jobs
    await p.reload(); await sleep(1600); await hook(); await readAll();
    await p.evaluate(() => { const t = TS(); tPowerBack(true); t.gone = {}; Object.keys(TLOOSE).forEach(k => { t.taken[k] = false; }); t.pocket = t.pocket.filter(k => !['cup', 'peas', 'diary', 'note', 'can', 'clipboard', 'suit'].includes(k)); t.cup = null; save(); TALLY.api.refresh(); });
    const loose = await p.evaluate(() => { const o = []; TROOMS.forEach(r => { const R = GMQRooms.ROOMS[r]; if (!R) return; R.spots.forEach(s => { if (TLOOSE[s.id]) o.push([r, tSName(s.id)]); }); }); return o; });
    for (const [r, th] of loose) { await place(r); const res = await type(`take ${th}`); want(`${name}: "take ${th}" in the ${r} puts it in the Bag`, /It goes in your Bag/.test(res.line), res.line); }
    want(`${name}: everything loose is in the Bag`, await p.evaluate(() => ['cup', 'peas', 'diary', 'note', 'can', 'clipboard', 'suit'].every(k => TS().pocket.indexOf(k) >= 0)), await p.evaluate(() => TS().pocket.join()));
    want(`${name}: a taken thing leaves the HERE list and its picture`, await p.evaluate(() => { TS().room = 'galley'; return !tHere().some(x => x[1] === 'cup') && TS().taken.cup === true; }));
    await place('galley'); const tc = await type('look cup'); want(`${name}: looking where the cup stood says it was taken (or that it is in the Bag)`, /Nothing there now: you took/.test(tc.line) || /You don't see/.test(tc.line) || /is in your Bag/.test(tc.line), tc.line);
    // the jobs still start
    const starts = await p.evaluate(() => { const J = TJ(), t = TS(), out = {}, opened = () => !!($('tjob') && !$('tjob').hidden) || !!document.querySelector('#toy button');
      J.asked14 = true; J.seen.ch1 = J.seen.ch2 = J.seen.ch3 = J.seen.ch4 = J.seen.ch5 = true; save();
      t.room = 'greenhouse'; tSpot('bed3'); out.j14 = opened(); tjClose(); closeToy();
      t.chief = 'free'; J.askedC = true; t.room = 'food'; tSpot('stores'); out.j7 = opened(); tjClose(); closeToy();
      J.done.j6 = true; t.room = 'listening'; tSpot('radio'); out.j13 = opened(); tjClose(); closeToy();
      J.asked4 = true; t.room = 'control'; out.j4 = tjChart() !== false && opened(); tjClose(); closeToy();
      return out; });
    want(`${name}: with everything taken, J14 still starts from the plant bed`, starts.j14, JSON.stringify(starts));
    want(`${name}: with the clipboard taken, J7 still starts at the heap`, starts.j7, JSON.stringify(starts));
    want(`${name}: J13 still starts at the radio`, starts.j13, JSON.stringify(starts));
    want(`${name}: J4's wall chart still opens`, starts.j4, JSON.stringify(starts));
    want(`${name}: the open jobs still have a cue in every room`, await p.evaluate(() => TROOMS.filter(r => GMQRooms.ROOMS[r]).every(r => { const o = tOpenJobs(); return !o.length || o.some(x => x.room === r) || !!tCueDoor(r); })));
    await p.evaluate(() => { const t = TS(); t.chief = 'stuck'; tGive('firstaid'); save(); }); await place('galley');
    const kk = await type('drop kit'); want(`${name}: the first-aid kit cannot be dropped while someone needs it`, /someone in the Observatory needs it/.test(kk.line) && await p.evaluate(() => tHas('firstaid')), kk.line);
    // ---- 4. put, drop, and a reload
    await p.evaluate(() => { const t = TS(); t.chief = 'free'; XY().bag = 2; save(); });
    await place('galley');
    const pu = await type('put leaf in fridge'); want(`${name}: "put leaf in fridge"`, /You put a square leaf from Xylophora in the fridge\. It stays there\./.test(pu.line), pu.line);
    const pc = await type('put cup on table'); want(`${name}: "put cup on table"`, /on the table\. It stays there\./.test(pc.line), pc.line);
    await place('entry'); const dr = await type('drop suit'); want(`${name}: "drop suit"`, /down on the floor\. It stays here\./.test(dr.line), dr.line);
    await p.reload(); await sleep(1600); await hook(); await readAll();
    await place('galley'); const of = await type('open fridge'); want(`${name}: after a reload, the leaf is still in the fridge`, /Inside: a square leaf from Xylophora/.test(of.line), of.line);
    const lk = await type('look'); want(`${name}: after a reload, look lists the cup on the table`, /Left here: .*cup.*\(on the table\)/.test(lk.line), lk.line);
    want(`${name}: the cup is drawn on the table`, await p.evaluate(() => !!GMQRooms.roomEls.galley.querySelector('.t-tplaced image')));
    if (OUT) { await place('galley'); await sleep(500); await p.screenshot({ path: path.join(OUT, `things_${name}_cup_on_table.png`) }); }
    await place('entry'); const tk = await type('take suit'); want(`${name}: taking a dropped thing back puts it in the Bag`, /You take a spare space suit back/.test(tk.line), tk.line);
    want(`${name}: the placed things keep who left them and when (for sharing later)`, await p.evaluate(() => TS().placed.every(x => x.room && x.thing && x.how && x.who && x.who.cadet && x.when)));
    want(`${name}: the Bag shows the things carried (it folds when full: "+ N more" opens it)`, await p.evaluate(() => { const f = document.querySelector('#bag [data-fold]'); if (f && /more/.test(f.textContent)) f.click(); return /space suit/i.test($('bag').innerText); }));
    if (OUT) await p.screenshot({ path: path.join(OUT, `things_${name}_bag.png`) });
    want(`${name}: the Bag goes to other worlds (Tally Station's things show on the station's Bag row elsewhere)`, await p.evaluate(() => { const m = S.mode; S.mode = 'station'; try { drawBag(); return $('bag').querySelectorAll('[data-tp]').length > 0 && TS().pocket.length > 0; } finally { S.mode = m; drawBag(); } }));
    // give
    await p.evaluate(() => { TTHINGS.chief.room === 'food'; TS().room = 'food'; save(); TALLY.api.refresh(); });
    await place('food'); const gv = await type('give suit to chief'); want(`${name}: giving a thing to the Chief: she answers`, /Chief Nok/.test(gv.line), gv.line);
    want(`${name}: no page errors`, !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close(); }
  await b.close();
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Tally Station, the interaction pass: everything answers in the story; loose things can be taken, put and dropped, and they stay.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

// Version 118, the guidance pass (Marc, in class on 114: "I literally don't know where to go right now.").
// Played as a lost child, at three sizes. For each stage of the main road (18 stages, from the first job to the last built one):
//   from every room, Hint and look name the next job and give a way that reaches its room (the way's rooms are checked hop by hop
//   against the station's board); from some rooms the way is FOLLOWED with real taps on the doors, and the job's spot is tapped at the end:
//   it must start the job (a job fills the picture, or the spot answers with the job's own words).
// Also: finished jobs say "Done! Next: ..."; no spot says "comes soon"; Mission Control nudges after 3 minutes with nothing new, never
// during a job, at most once in 5 minutes; the Mission panel says where each job is, and how far along; one secret count on Tally Station;
// the visitors' book is an open book whose words sit on its pages; the graph questions read as sentences in every theme; the question
// sits in its own bright box; a colour's bar is that colour; nothing speaks unless the child taps Read to me.
// Run: node checks/tally_guide_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2], bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 260) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 260) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ROOMS = ['docking', 'entry', 'hangar', 'food', 'galley', 'sickbay', 'water', 'fuel', 'common', 'engine', 'living', 'greenhouse', 'control', 'power', 'listening', 'observatory'];
/* each stage: what the state is, and which job and room tNext must name */
const STAGES = [
  ['a new cadet', '', 'j2', 'docking', 'book'],
  ['the visitors\' book done', 'J.done.j2 = true; J.asked4 = true;', 'j3', 'hangar', 'logscreen'],
  ['the shuttle\'s log done', 'J.done.j3 = true;', 'j4', null, 'thermo'],
  ['two thermometers read', 'J.rec[0] = 20; J.rec[1] = 20;', 'j4', null, 'thermo'],
  ['all thermometers read', 'J.rec = {0: 1, 1: 1, 2: 1, 3: 1, 4: 1};', 'j4', 'control', 'wallChart'],
  ['the chart made', 'J.j4 = { bars: [0, 0, 0, 0, 0], chartOk: true };', 'j4', 'control', 'wallChart'],
  ['the heater fixed', 'J.j4.fixed = true;', 'j4', 'power', 'lever'],
  ['the power back', 'J.done.j4 = true; tPowerBack(true); J.asked56 = true;', 'j5', 'power', 'board'],
  ['the power board done', 'J.done.j5 = true;', 'j6', 'listening', 'dish'],
  ['the star count done', 'J.done.j6 = true; t.chief = "stuck";', 'chief', 'sickbay', 'cupboard'],
  ['the kit carried', 'tGive("firstaid");', 'chief', 'observatory', 'chief'],
  ['the Chief free', 'tDrop("firstaid"); t.chief = "free";', 'chief', 'food', 'chief'],
  ['the Chief has asked', 'J.askedC = true;', 'j7', 'food', 'crate1'],
  ['the stores sorted', 'J.done.j7 = true; J.asked9 = J.asked12 = true;', 'j8', 'galley', 'foodChart'],
  ['the crew\'s food read', 'J.done.j8 = true;', 'j9', 'food', 'crate2'],
  ['the food packed', 'J.done.j9 = true;', 'j12', 'fuel', 'testTank'],
  ['the glass tank seen', 'J.seen.glass = true;', 'j12', 'hangar', 'tanks'],
  ['the gauges noted', 'J.j12 = { notes: [1, 1, 1], full: [0, 0, 0], tries: 0 };', 'j12', 'fuel', 'pump'],
  ['every job done', 'J.done.j12 = true;', 'end', null, null]];
(async () => {
  const b = await chromium.launch();
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-cards', 'off'); localStorage.setItem('gmq-flyin', 'off'); } catch (e) {}
      const get = k => +(sessionStorage.getItem(k) || 0), put = (k, v) => sessionStorage.setItem(k, String(v));
      Object.defineProperty(window, '__spoke', { get: () => get('g_spoke'), configurable: true }); Object.defineProperty(window, '__readTaps', { get: () => get('g_taps'), configurable: true });
      try { speechSynthesis.speak = () => put('g_spoke', get('g_spoke') + 1); } catch (e) {}
      document.addEventListener('click', e => { const bt = e.target.closest && e.target.closest('button'); if (bt && /Read to me/.test(bt.textContent)) put('g_taps', get('g_taps') + 1); }, true); });
    await p.goto(FILE); await sleep(700);
    await p.click('#cadpick [data-cad="6"]'); await sleep(200);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
    const readAll = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    const last = () => p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
    const idle = () => p.waitForFunction(() => !GMQRooms.busy, null, { timeout: 15000 }).catch(() => {});
    const place = async r => { await p.evaluate(r => { try { tjClose(); } catch (e) {} TS().room = r; save(); TALLY.api.refresh(); tLight(); }, r); await sleep(250); await idle(); };
    const tap = async id => p.evaluate(id => { const R = GMQRooms.ROOMS[S.tally.room], sp = R.spots.find(s => s.id === id) || R.spots.find(s => tAlias(s.id) === id); if (!sp) return false;
      const live = R.spots.filter(s => !s.when || s.when(S.tally)), mine = (x, y) => live.find(s => x >= s.box[0] && x <= s.box[2] && y >= s.box[1] && y <= s.box[3]) === sp; let at = [(sp.box[0] + sp.box[2]) / 2, (sp.box[1] + sp.box[3]) / 2];
      if (!mine(at[0], at[1])) for (let j = 1; j < 10 && !mine(at[0], at[1]); j++) for (let i = 1; i < 10; i++) { const x = sp.box[0] + (sp.box[2] - sp.box[0]) * i / 10, y = sp.box[1] + (sp.box[3] - sp.box[1]) * j / 10; if (mine(x, y)) { at = [x, y]; break; } }
      GMQRooms.tapAt(at[0], at[1]); return true; }, id);
    const tapWait = async id => { const n0 = await p.evaluate(() => lines.length); if (id === 'chief') await p.evaluate(() => tThing('chief')); else await tap(id);
      await p.waitForFunction(n0 => lines.length > n0 || ($('tjob') && !$('tjob').hidden) || document.querySelectorAll('#toy [data-tb]').length || READ.open, n0, { timeout: 12000 }).catch(() => {}); await sleep(300); await readAll(); await sleep(250); };
    const walk = async (way, to) => { for (const [d, r] of way) { const id = await p.evaluate(r => { const sp = GMQRooms.ROOMS[S.tally.room].spots.find(s => s.exit && s.exit.to === r); return sp ? sp.id : null; }, r);
        if (!id) return `no door from ${await p.evaluate(() => S.tally.room)} to ${r}`; await tap(id); await p.waitForFunction(r => S.tally.room === r && !GMQRooms.busy, r, { timeout: 15000 }).catch(() => {}); await sleep(500); await readAll();
        if (await p.evaluate(() => S.tally.room) !== r) return `the door to ${r} did not take the cadet there`; }
      return await p.evaluate(() => S.tally.room) === to ? '' : 'the walk ended elsewhere'; };
    await readAll();
    want(`${name}: one secret count on Tally Station (its own 25)`, /Tally Station secrets 0 of 25/.test(await p.evaluate(() => $('status').textContent)) && !/of 24/.test(await p.evaluate(() => $('status').textContent)), await p.evaluate(() => $('status').textContent));
    for (let k = 0; k < STAGES.length; k++) { const [label, code, job, room0, spot] = STAGES[k];
      await p.evaluate(code => { const t = TS(), J = TJ(); if (!J.rec) J.rec = {}; (new Function('t', 'J', code))(t, J); save(); }, code); await readAll();
      const N = await p.evaluate(() => tNext());
      want(`${name}: [${label}] the next step is ${job}`, N.job === job && (room0 === null || N.room === room0) && (spot === null || N.spot === spot), JSON.stringify(N));
      // from every room: Hint and look give the next step and a way that the board agrees with
      const rooms = name === 'ipad' ? ROOMS : [ROOMS[k % ROOMS.length], 'observatory'];
      for (const r of rooms) { const reach = await p.evaluate(r => r !== 'observatory' || TS().power || true, r); if (!reach) continue;
        await place(r); const Nr = await p.evaluate(() => tNext()); await p.evaluate(() => act('hint')); const hint = await last(); await p.evaluate(() => act('look')); const look = await last();
        const way = await p.evaluate(() => { const n = tNext(); return n.room ? tWay(TS().room, n.room) : []; });
        const okWay = Nr.room ? (r === Nr.room ? /It is here/.test(hint) : !!way && way.length > 0 && /From here: /.test(hint) && way.every(([d, x]) => hint.includes(x === 'food' ? 'Food Storage' : 'the ' + ({ docking: 'Docking Bay', entry: 'Entry Hall', hangar: 'Hangar', galley: 'Galley', sickbay: 'Sick Bay', water: 'Water Room', fuel: 'Fuel Store', common: 'Common Room', engine: 'Engine Room', living: 'Living Quarters', greenhouse: 'Greenhouse', control: 'Control Room', power: 'Power Room', listening: 'Listening Room', observatory: 'Observatory' })[x]))) : true;
        const boardOk = await p.evaluate(([r, way]) => { if (!way) return false; let c = r; for (const [d, x] of way) { if (TBOARD[c][d] !== x) return false; c = x; } return true; }, [r, way]);
        want(`${name}: [${label}] from ${r}: Hint names the next step and a way the board agrees with`, /^Next: /.test(hint) && okWay && boardOk, hint);
        want(`${name}: [${label}] from ${r}: look names the things, the ways out, and the next step`, /You see: .*Ways out: .*Next: /.test(look), look); }
      // follow the way with real taps from far rooms, then tap the job's spot
      if (N.room || job === 'j4') { const starts = name === 'ipad' ? ['observatory', 'water'] : [k % 2 ? 'common' : 'sickbay'];
        for (const r0 of starts) { const canStart = await p.evaluate(r0 => r0 !== 'observatory' || TS().power || TS().chief !== 'stuck' || true, r0); if (!canStart) continue;
          await place(r0); const T0 = await p.evaluate(() => tNext()), way = await p.evaluate(() => tWay(TS().room, tNext().room)); if (!way) { want(`${name}: [${label}] a way from ${r0}`, false); continue; }
          const res = await walk(way, T0.room); want(`${name}: [${label}] following the way from ${r0} with real taps reaches ${T0.room}`, res === '', res);
          if (res) continue;
          const before = await last(); await tapWait(T0.spot);
          const st = await p.evaluate(() => ({ job: !!($('tjob') && !$('tjob').hidden), btns: document.querySelectorAll('#toy [data-tb]').length, line: (lines[lines.length - 1] || {}).text || '' }));
          want(`${name}: [${label}] at ${T0.room}, tapping ${T0.spot} starts the job (no "comes soon", no dead end)`, (st.job || st.line !== before || st.btns) && !/comes soon/.test(st.line) && !/Tap a thing/.test(st.line), JSON.stringify(st).slice(0, 200));
          if (k === 4 && name === 'ipad') await p.screenshot({ path: OUT ? path.join(OUT, 'guide_' + name + '_chart.png') : '/dev/null' }).catch(() => {});
          await p.evaluate(() => { try { tjClose(); } catch (e) {} try { closeToy(); } catch (e) {} }); await readAll(); } }
      if (k === 3) { const mh = await p.evaluate(() => tMissionHtml().replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
        want(`${name}: the Mission panel: the next step on top, each job's place, and the thermometers read (no values)`, /Next: The warmth chart/.test(mh) && /The big screen in the Hangar/.test(mh) && /Thermometers read: 2 of 5\. Still to read: Greenhouse, Food Storage, Engine Room\./.test(mh) && !/20°/.test(mh), mh); }
      if (k === 1) { await place('docking'); await tapWait('book');
        await p.evaluate(() => { const b = [...document.querySelectorAll('#toy [data-tb]')].find(b => /visitors' log/i.test(b.textContent)); if (b) b.click(); }); await sleep(400); await readAll();
        want(`${name}: the finished visitors' book says "Done!" and the next step`, /^Done! .*Next: Mission Control is waiting for the shuttle's log/.test(await last()), await last()); await readAll(); }
      if (k === 2) { await place('docking'); await tapWait('book');
        await p.evaluate(() => { const b = [...document.querySelectorAll('#toy [data-tb]')].find(b => /back pages/i.test(b.textContent)); if (b) b.click(); }); await sleep(400);
        const bk = await p.evaluate(() => { const L = document.querySelector('#tjob .tjbookopen'); if (!L) return null; const pg = [...L.querySelectorAll('.tjbp')].map(e => e.getBoundingClientRect()), h4 = L.querySelector('h4').getBoundingClientRect(), pgs = [...L.querySelectorAll('.tjbp')];
          return { pages: pg.length, titleIn: h4.left >= pg[0].left && h4.right <= pg[0].right && h4.top >= pg[0].top && h4.bottom <= pg[0].bottom, fits: pgs.every(e => e.scrollWidth <= e.clientWidth + 1), text: L.innerText }; });
        want(`${name}: the visitors' book: an open book, two pages, its title on its page, nothing spilling`, bk && bk.pages === 2 && bk.titleIn && bk.fits, JSON.stringify(bk));
        want(`${name}: the faded back pages: "Too dim to read here. Maybe when the lights come back on."`, bk && /Too dim to read here\./.test(bk.text) && /Maybe when the lights come back on\./.test(bk.text), bk && bk.text);
        if (OUT) await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_book.png') });
        await p.evaluate(() => tjClose()); }
      if (k === 6) { await place('hangar'); await tapWait('console'); const ln = await last();
        const nt = await p.evaluate(() => tNext().text);
        want(`${name}: a spot still to come has its own story line and a clue to the next job (never "comes soon")`, /launch console/.test(ln) && ln.includes('For now: ' + nt) && /From here: /.test(ln) && !/comes soon/.test(ln), ln); }
      if (k === 8) { // F. the nudge
        await place('water'); await p.evaluate(() => { TALLY.sig = null; tNudge(); TALLY.lastChange = Date.now() - 200000; TALLY.lastNudge = 0; tNudge(); }); await readAll(); const nl = await last();
        want(`${name}: after 3 minutes with nothing new, Mission Control's radio says the next step and the way`, /^Mission Control, on your radio: "Cadet, are you there\? The star count/.test(nl) && /From here: /.test(nl), nl);
        await p.evaluate(() => { TALLY.lastChange = Date.now() - 200000; tNudge(); }); want(`${name}: and not again within 5 minutes`, await last() === nl);
        await p.evaluate(() => { TALLY.lastNudge = 0; TALLY.lastChange = Date.now() - 200000; tjOpen('<div>x</div>', '<p>x</p>', 'x'); tNudge(); }); want(`${name}: never during a job`, await last() === nl); await p.evaluate(() => tjClose()); } }
    // the shared graph questions, their box, the colours
    const G = await p.evaluate(() => { const out = []; for (let i = 0; i < 300; i++) { const q = barAsk('stardust', 2, false); out.push(q.v.q); const r = barRead('stardust', false); out.push(r.v.q); } return out; });
    want(`${name}: every Stardust graph question reads as a sentence (no "more the red box", no "{q}")`, G.every(q => /^How many /.test(q) && !/more the |than the |{q}|Ada's cups|the \w+ box are there/.test(q)), G.filter(q => /more the |than the |{q}/.test(q)).slice(0, 2).join(' | '));
    want(`${name}: a colour's bar is that colour; names share one colour`, await p.evaluate(() => colOf('grey', 3) === '#aab2bd' && colOf('red', 0) === PK.red && colOf('Ada', 0) === colOf('Teo', 1)));
    await p.evaluate(() => { tPowerBack(); startSkill('bar_multi', 'the Station Handbook', 'stardust', { noCard: true }); }); await sleep(300);
    const qb = await p.evaluate(() => { const box = $('toy').querySelector('.qbox'), mw = $('toy').querySelector('.mw'); return { box: !!box, q: box && !!box.querySelector('.q') && !!box.querySelector('input'), mwAfter: !mw || (box && (box.compareDocumentPosition(mw) & Node.DOCUMENT_POSITION_FOLLOWING)) }; });
    want(`${name}: the question in its own bright box with the answer box in it; the maths word below`, qb.box && qb.q && qb.mwAfter, JSON.stringify(qb));
    if (OUT) await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_qbox.png') });
    await p.evaluate(() => { try { closeToy(); } catch (e) {} });
    want(`${name}: nothing spoke unless the child tapped Read to me`, await p.evaluate(() => window.__spoke <= window.__readTaps), await p.evaluate(() => window.__spoke + '/' + window.__readTaps));
    want(`${name}: no page errors`, !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close(); }
  await b.close();
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Tally Station, the guidance pass: a lost child is always told the next step and a way that gets there.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

// Version 118, the guidance pass (Marc, in class on 114: "I literally don't know where to go right now."; and his revised brief:
// "I don't want children relying on hints... It must be more clear about where to go").
// Played as a lost child, at three sizes. For each stage of the built road (20 stages, from the first job to the last built one):
//   from every room, the WORLD shows a cue toward an open job: a blinking thing in view, or one glowing doorway; following the glowing
//   doorways (worked out hop by hop) always reaches a room with an open job. From far rooms the glowing doorways are FOLLOWED with real
//   taps, and the job's thing is tapped at the end: it starts the job or answers in the job's own words.
//   Hint and look name every open job and its room, and never give a route (no north, south, east, west, ladder, "From here").
// Also: the Mission list names each job's room, and how far along; finished jobs say "Done!" and what is open; a spot still to come
// has its own story line and what is open (never "comes soon"); at most ONE check-in from Mission Control after 5 minutes with nothing
// new, never again for that job, never during a job; the end of the built road is said in the story; every HERE word is a child's
// word; "take" on everything in every room answers in the story (never silence); tapping every thing answers; one secret count on
// Tally Station; the visitors' book is an open book; graph questions read as sentences; the question sits in its own bright box;
// a colour's bar is that colour; nothing speaks unless the child taps Read to me.
// Run: node checks/tally_guide_test.js [folder for screenshots]
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2], bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 260) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 260) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ROOMS = ['docking', 'entry', 'hangar', 'food', 'galley', 'sickbay', 'water', 'fuel', 'common', 'engine', 'living', 'greenhouse', 'control', 'power', 'listening', 'observatory'];
const ROUTE = /\b(north|south|east|west|ladder|from here|turn left|turn right)\b/i;
/* each stage: what the state is, and one job (with its room) that must be open */
const STAGES = [
  ['a new cadet', '', 'j2', 'docking'],
  ['the visitors\' book done', 'J.done.j2 = true; J.asked4 = true;', 'j3', 'hangar'],
  ['the shuttle\'s log done', 'J.done.j3 = true;', 'j4', null],
  ['two thermometers read', 'J.rec[0] = 20; J.rec[1] = 20;', 'j4', 'greenhouse'],
  ['all thermometers read', 'J.rec = {0: 1, 1: 1, 2: 1, 3: 1, 4: 1};', 'j4', 'control'],
  ['the chart made', 'J.j4 = { bars: [0, 0, 0, 0, 0], chartOk: true };', 'j4', 'control'],
  ['the heater fixed', 'J.j4.fixed = true;', 'j4', 'power'],
  ['the power back', 'J.done.j4 = true; tPowerBack(true); J.asked56 = true;', 'j5', 'power'],
  ['the power board done', 'J.done.j5 = true;', 'j6', 'listening'],
  ['the star count done', 'J.done.j6 = true; t.chief = "stuck";', 'chief', 'sickbay'],
  ['the kit carried', 'tGive("firstaid");', 'chief', 'observatory'],
  ['the Chief free', 'tDrop("firstaid"); t.chief = "free";', 'chief', 'food'],
  ['the Chief has asked', 'J.askedC = true;', 'j7', 'food'],
  ['the stores sorted', 'J.done.j7 = true; J.asked9 = J.asked12 = true;', 'j8', 'galley'],
  ['the crew\'s food read', 'J.done.j8 = true;', 'j9', 'food'],
  ['the food packed', 'J.done.j9 = true; J.asked1011 = true;', 'j12', 'fuel'],
  ['the glass tank seen', 'J.seen.glass = true;', 'j12', 'hangar'],
  ['the gauges noted', 'J.j12 = { notes: [1, 1, 1], full: [0, 0, 0], tries: 0 };', 'j12', 'fuel'],
  ['the tanks full', 'J.done.j12 = true;', 'j10', 'greenhouse'],
  ['the grow-light set', 'J.done.j10 = true;', 'j11', 'greenhouse'],
  ['the seedlings measured', 'J.done.j11 = true;', 'j13', 'listening'],
  ['the map plotted', 'J.done.j13 = true;', 'launch', 'hangar'],
  ['launched: every job on the road done', 'J.done.launch = true;', 'end', null]];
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
    await p.evaluate(() => { const o = window.say; window.__said = 0; window.say = function () { window.__said++; return o.apply(this, arguments); }; });      // lines keeps only 4: count the lines said instead
    await p.click('#cadpick [data-cad="6"]'); await sleep(200);
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
    const readAll = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    const last = () => p.evaluate(() => [(lines[lines.length - 1] || {}).text || ''].concat(SAYQ).join(' '));   // [134.4] with any parts waiting behind "Go on"
    const idle = () => p.waitForFunction(() => !GMQRooms.busy, null, { timeout: 15000 }).catch(() => {});
    const place = async r => { await p.evaluate(r => { try { tjClose(); } catch (e) {} TS().room = r; save(); TALLY.api.refresh(); tLight(); }, r); await sleep(250); await idle(); };
    const tap = async id => p.evaluate(id => { const R = GMQRooms.ROOMS[S.tally.room], sp = R.spots.find(s => s.id === id) || R.spots.find(s => tAlias(s.id) === id); if (!sp) return false;
      const live = R.spots.filter(s => !s.when || s.when(S.tally)), mine = (x, y) => live.find(s => x >= s.box[0] && x <= s.box[2] && y >= s.box[1] && y <= s.box[3]) === sp; let at = [(sp.box[0] + sp.box[2]) / 2, (sp.box[1] + sp.box[3]) / 2];
      if (!mine(at[0], at[1])) for (let j = 1; j < 10 && !mine(at[0], at[1]); j++) for (let i = 1; i < 10; i++) { const x = sp.box[0] + (sp.box[2] - sp.box[0]) * i / 10, y = sp.box[1] + (sp.box[3] - sp.box[1]) * j / 10; if (mine(x, y)) { at = [x, y]; break; } }
      GMQRooms.tapAt(at[0], at[1]); return true; }, id);
    const tapWait = async id => { const n0 = await p.evaluate(() => window.__said); if (id === 'chief') await p.evaluate(() => tThing('chief')); else await tap(id);
      await p.waitForFunction(n0 => window.__said > n0 || ($('tjob') && !$('tjob').hidden) || document.querySelectorAll('#toy [data-tb]').length || READ.open, n0, { timeout: 12000 }).catch(() => {}); await sleep(300); await readAll(); await sleep(250); };
    const walk = async (way, to) => { for (const [d, r] of way) { const id = await p.evaluate(r => { const sp = GMQRooms.ROOMS[S.tally.room].spots.find(s => s.exit && s.exit.to === r); return sp ? sp.id : null; }, r);
        if (!id) return `no door from ${await p.evaluate(() => S.tally.room)} to ${r}`; await tap(id); await p.waitForFunction(r => S.tally.room === r && !GMQRooms.busy, r, { timeout: 15000 }).catch(() => {}); await sleep(500); await readAll();
        if (await p.evaluate(() => S.tally.room) !== r) return `the door to ${r} did not take the cadet there`; }
      return await p.evaluate(() => S.tally.room) === to ? '' : 'the walk ended elsewhere'; };
    await readAll();
    want(`${name}: one secret count on Tally Station (its own 25)`, /Tally Station secrets 0 of 25/.test(await p.evaluate(() => $('status').textContent)) && !/of 24/.test(await p.evaluate(() => $('status').textContent)), await p.evaluate(() => $('status').textContent));
    for (let k = 0; k < STAGES.length; k++) { const [label, code, job, room0] = STAGES[k];
      await p.evaluate(code => { const t = TS(), J = TJ(); if (!J.rec) J.rec = {}; (new Function('t', 'J', code))(t, J); save(); }, code); await readAll();
      const O = await p.evaluate(() => tOpenJobs());
      want(`${name}: [${label}] ${job === 'end' ? 'nothing is open' : job + ' is open' + (room0 ? ' in ' + room0 : '')}`, job === 'end' ? !O.length : O.some(x => x.job === job && (!room0 || x.room === room0)), JSON.stringify(O).slice(0, 220));
      // from every room: the world shows a cue; following the glowing doorways reaches an open job; Hint and look name the jobs and rooms, no route
      const rooms = name === 'ipad' ? ROOMS : [ROOMS[k % ROOMS.length], ROOMS[(k + 7) % ROOMS.length], 'observatory'];
      for (const r of rooms) {
        await place(r);
        const c = await p.evaluate(() => { const r = TS().room, o = tOpenJobs(), here = o.filter(x => x.room === r), el = TALLY.api.roomEls[r], blinks = el ? el.querySelectorAll('.t-tcue .tblink, .t-tface .tblink').length : 0;
          let cur = r, hops = 0; const seen = {}; while (o.length && !o.some(x => x.room === cur) && hops < 16) { const d = tCueDoor(cur); if (!d) break; seen[cur] = 1; cur = d[1]; hops++; if (seen[cur]) break; }
          const door = tCueDoor(r); return { open: o.length, here: here.length, blinks, door: door && door[1], reach: !o.length || o.some(x => x.room === cur), hops, names: o.map(x => TNAME[x.room]) }; });
        if (c.open) { want(`${name}: [${label}] from ${r}: the world shows a cue toward an open job (a blinking thing, or a glowing doorway)`, c.blinks > 0 && (c.here > 0 || !!c.door), JSON.stringify(c));
          want(`${name}: [${label}] from ${r}: following the glowing doorways reaches an open job`, c.reach, JSON.stringify(c)); }
        await p.evaluate(() => act('hint')); const hint = await last(); const look = await p.evaluate(() => { act('look'); return [(lines[lines.length - 1] || {}).text || ''].concat(SAYQ).join(' '); });   // [134.4] the look comes in two parts
        want(`${name}: [${label}] from ${r}: Hint names every open job's room, and gives no route`, !ROUTE.test(hint) && (c.open ? /^Open jobs: /.test(hint) && c.names.every(n => hint.includes(n)) : /Operation Stardust is complete/.test(hint)), hint);
        want(`${name}: [${label}] from ${r}: look names the things, the ways out, and the open jobs`, /You see: .*Ways out: .*(Open jobs: |Operation Stardust is complete)/.test(look) && !ROUTE.test(look.split('Ways out:')[1].split('.').slice(1).join('.')), look); }
      // follow the glowing doorways with real taps from far rooms, then tap the job's thing
      if (O.length) { const starts = name === 'ipad' ? ['observatory', 'water'] : [k % 2 ? 'common' : 'sickbay'];
        for (const r0 of starts) { await place(r0); let res = '';
          for (let hop = 0; hop < 14; hop++) { const st = await p.evaluate(() => { const r = TS().room; if (tOpenJobs().some(x => x.room === r)) return { at: r }; const d = tCueDoor(r); return { door: d && d[1] }; });
            if (st.at) break; if (!st.door) { res = 'no glowing doorway in ' + await p.evaluate(() => TS().room); break; } res = await walk([[null, st.door]], st.door); if (res) break; }
          const here = await p.evaluate(() => { const r = TS().room; return tOpenJobs().find(x => x.room === r) || null; });
          want(`${name}: [${label}] following the glowing doorways from ${r0} with real taps reaches an open job`, !res && !!here, res);
          if (!here) continue;
          const before = await last(); await tapWait(here.spot);
          const st = await p.evaluate(() => ({ job: !!($('tjob') && !$('tjob').hidden), btns: document.querySelectorAll('#toy [data-tb]').length, line: (lines[lines.length - 1] || {}).text || '' }));
          want(`${name}: [${label}] at ${here.room}, tapping the ${here.spot} starts the job or answers (no "comes soon", no dead end)`, (st.job || st.line !== before || st.btns) && !/comes soon/.test(st.line) && !/Tap a thing/.test(st.line), JSON.stringify(st).slice(0, 200));
          if (k === 4 && name === 'ipad' && OUT) await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_chart.png') });
          await p.evaluate(() => { try { tjClose(); } catch (e) {} try { closeToy(); } catch (e) {} }); await readAll(); } }
      if (k === 0) { const ask = await p.evaluate(() => [tjJ2Ask, tjJ2Ask2, tjJ2Ask3].join(' '));   // [134.4] in three parts want(`${name}: Mission Control's first words say where the shuttle's log is, in the story`, /log home\. It's on the big screen in the Hangar/.test(ask), ask);
        if (OUT) { await place('entry'); await sleep(400); await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_entry_cue.png') }); } }
      if (k === 1 && OUT) { await place('hangar'); await sleep(400); await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_logwaiting.png') }); }
      if (k === 3) { const mh = await p.evaluate(() => tMissionHtml().replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
        want(`${name}: the Mission panel: the open jobs with their rooms on top, each job's place, the thermometers read (no values), no route`, /Open jobs: .*thermometers to read in the Greenhouse, Food Storage and the Engine Room/.test(mh) && /The big screen in the Hangar/.test(mh) && /Thermometers read: 2 of 5\. Still to read: Greenhouse, Food Storage, Engine Room\./.test(mh) && !/20°/.test(mh) && !ROUTE.test(mh), mh);
        if (OUT && name === 'ipad') { await place('living'); await sleep(400); await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_thermo_read.png') }); await place('engine'); await sleep(400); await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_thermo_unread.png') }); } }
      if (k === 1) { await place('docking'); await tapWait('book');
        await p.evaluate(() => { const b = [...document.querySelectorAll('#toy [data-tb]')].find(b => /visitors' log/i.test(b.textContent)); if (b) b.click(); }); await sleep(400); await readAll();
        want(`${name}: the finished visitors' book says "Done!" and what is open, with rooms, no route`, /^Done! .*Open jobs: .*shuttle's log, on the big screen, in the Hangar/.test(await last()) && !ROUTE.test(await last()), await last()); await readAll(); }
      if (k === 2) { await place('docking'); await tapWait('book');
        await p.evaluate(() => { const b = [...document.querySelectorAll('#toy [data-tb]')].find(b => /back pages/i.test(b.textContent)); if (b) b.click(); }); await sleep(400);
        const bk = await p.evaluate(() => { const L = document.querySelector('#tjob .tjbookopen'); if (!L) return null; const pg = [...L.querySelectorAll('.tjbp')].map(e => e.getBoundingClientRect()), h4 = L.querySelector('h4').getBoundingClientRect(), pgs = [...L.querySelectorAll('.tjbp')];
          return { pages: pg.length, titleIn: h4.left >= pg[0].left && h4.right <= pg[0].right && h4.top >= pg[0].top && h4.bottom <= pg[0].bottom, fits: pgs.every(e => e.scrollWidth <= e.clientWidth + 1), text: L.innerText }; });
        want(`${name}: the visitors' book: an open book, two pages, its title on its page, nothing spilling`, bk && bk.pages === 2 && bk.titleIn && bk.fits, JSON.stringify(bk));
        want(`${name}: the faded back pages: "Too dim to read here. Maybe when the lights come back on."`, bk && /Too dim to read here\./.test(bk.text) && /Maybe when the lights come back on\./.test(bk.text), bk && bk.text);
        if (OUT) await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_book.png') });
        await p.evaluate(() => tjClose()); }
      if (k === 6) { await place('hangar'); await tapWait('console'); const ln = await last();
        want(`${name}: a spot still to come has its own story line and what is open (never "comes soon", no route)`, /launch console/.test(ln) && /Open jobs: /.test(ln) && !ROUTE.test(ln) && !/comes soon/.test(ln), ln); }
      if (k === 8) { // F. one check-in
        await place('water'); await p.evaluate(() => { TJ().checked = {}; save(); TALLY.sig = null; tNudge(); TALLY.lastChange = Date.now() - 200000; tNudge(); }); const n0 = await last();
        want(`${name}: no check-in before 5 minutes`, !/Mission Control, on your radio: "Cadet, how are you/.test(n0), n0);
        await p.evaluate(() => { TALLY.lastChange = Date.now() - 310000; tNudge(); }); await readAll(); const nl = await last();
        want(`${name}: after 5 minutes with nothing new, one check-in from Mission Control names what is open, with rooms, no route`, /^Mission Control, on your radio: "Cadet, how are you getting on\? Still open: .*star count, at the dish, in the Listening Room/.test(nl) && !ROUTE.test(nl), nl);
        await p.evaluate(() => { TALLY.lastChange = Date.now() - 900000; tNudge(); }); want(`${name}: and never again for that job`, await last() === nl, await last());
        await p.evaluate(() => { TJ().checked = {}; TALLY.lastChange = Date.now() - 900000; tjOpen('<div>x</div>', '<p>x</p>', 'x'); tNudge(); }); want(`${name}: never during a job`, await last() === nl); await p.evaluate(() => { tjClose(); TJ().checked = { j6: 1, j5: 1 }; save(); }); }
      if (k === STAGES.length - 1) { await place('food'); await tapWait('chief'); const cl = await last();
        want(`${name}: after the launch, the end is said in the story, by the Chief`, /Operation Stardust is complete: the crew is safe on Planet Nourish\./.test(cl), cl);
        const mh = await p.evaluate(() => tMissionHtml().replace(/<[^>]+>/g, ' ')); want(`${name}: and in the Mission list`, /Operation Stardust is complete/.test(mh), mh.slice(0, 200)); } }
    // the Chief's picture follows the story (Marc's class: no stick until it is given), and the secret vent is never lit before it is found
    const ch = await p.evaluate(() => { const t = TS(), keep = JSON.stringify(t), out = [], pic = () => { tLight(); const d = [...document.querySelectorAll('#tallyview .spr')].find(d => d._img && /\/c4b?_/.test(d._img.src)); return TTHINGS.chief.img + ':' + (d ? d._img.src.split('/').pop().split('.')[0] : 'none'); };
      t.chief = 'stuck'; out.push(pic()); t.chief = 'free'; t.gave = {}; out.push(pic()); t.gave.stick = true; out.push(pic());
      t.power = true; t.found = {}; const v1 = tWay('observatory', 'greenhouse'); t.found.vent = true; const v2 = tWay('observatory', 'greenhouse');
      Object.assign(S.tally, JSON.parse(keep)); tLight(); return { out, v1: v1 && v1[0][1], v2: v2 && v2[0][1] }; });
    want(`${name}: the Chief sits on her blankets while shut in, stands without the stick when free, and has the stick only once it is given`, ch.out.join() === 'c4_sit:c4_sit,c4_front:c4_front,c4b_front:c4b_front', ch.out.join());
    want(`${name}: with the power back, the secret vent is not a way out we light until the child has found it`, ch.v1 !== 'greenhouse' && ch.v2 === 'greenhouse', JSON.stringify(ch));
    // HERE words, take on everything, tap on everything (iPad only: the words are the same at every size)
    if (name === 'ipad') { const all = await p.evaluate(() => Object.values(TSNAME));
      for (const r of ROOMS) { await place(r); const here = await p.evaluate(() => tHere().map(x => x[1]));
        want(`${name}: in the ${r}, every HERE word is a child's word (in the name table, no digits, no joined-up words)`, here.length > 0 && here.every(w => all.includes(w) && !/\d/.test(w) && !/[a-z][A-Z]/.test(w)), here.join(', '));
        const ids = await p.evaluate(() => GMQRooms.ROOMS[TS().room].spots.filter(s => !s.exit && (!s.when || s.when(TS()))).map(s => s.id));
        for (const id of ids) { const label = await p.evaluate(id => tSName(id), id); if (!label) { want(`${name}: ${r}.${id} has a child's name`, false); continue; }
          const takeable = await p.evaluate(id => TTAKES.includes(id) || TTAKES.includes(tAlias(id)), id); if (takeable) continue;
          const n0 = await p.evaluate(() => window.__said); await p.evaluate(l => act('take ' + l), label); await sleep(60); const tl = await last(), n1 = await p.evaluate(() => window.__said);
          want(`${name}: "take ${label}" in the ${r} answers in the story`, n1 > n0 && !/Tap a thing/.test(tl) && tl.length > 20, tl);
          await place(r); const m0 = await p.evaluate(() => window.__said); await tapWait(id);
          const st = await p.evaluate(m0 => ({ n: window.__said - m0, job: !!($('tjob') && !$('tjob').hidden), toy: document.querySelectorAll('#toy [data-tb]').length, rd: READ.open, room: TS().room, line: (lines[lines.length - 1] || {}).text || '' }), m0);
          want(`${name}: tapping the ${label} in the ${r} answers (never silence, never "comes soon")`, (st.n > 0 || st.job || st.toy || st.rd) && !/comes soon/.test(st.line), JSON.stringify(st).slice(0, 200));
          await p.evaluate(() => { try { tjClose(); } catch (e) {} try { closeToy(); } catch (e) {} }); await readAll(); } }
      await place('galley'); await p.evaluate(() => act('take cup')); want(`${name}: "take cup": Nok's cup goes in the Bag (version 121: if it could be picked up, you can pick it up)`, /You take Nok's cup of cocoa\. It goes in your Bag\./.test(await last()) || /You already carry/.test(await last()), await last());
      await p.evaluate(() => act('take spaceship')); want(`${name}: "take" on a thing not here answers too`, /here to take/.test(await last()), await last()); }
    // the shared graph questions, their box, the colours
    const G = await p.evaluate(() => { const out = []; for (let i = 0; i < 300; i++) { const q = barAsk('stardust', 2, false); out.push(q.v.q); const r = barRead('stardust', false); out.push(r.v.q); } return out; });
    want(`${name}: every Stardust graph question reads as a sentence (no "more the red box", no "{q}")`, G.every(q => /^How many /.test(q) && !/more the |than the |{q}|Ada's cups|the \w+ box are there/.test(q)), G.filter(q => /more the |than the |{q}/.test(q)).slice(0, 2).join(' | '));
    want(`${name}: a colour's bar is that colour; names share one colour`, await p.evaluate(() => colOf('grey', 3) === '#aab2bd' && colOf('red', 0) === PK.red && colOf('Ada', 0) === colOf('Teo', 1)));
    await p.evaluate(() => { tPowerBack(); startSkill('bar_multi', 'the Station Handbook', 'stardust', { noCard: true }); }); await sleep(300);
    const qb = await p.evaluate(() => { const box = $('toy').querySelector('.qbox'), mw = $('toy').querySelector('.mw'); return { box: !!box, q: box && !!box.querySelector('.q') && !!box.querySelector('input'), mwAfter: !mw || (box && (box.compareDocumentPosition(mw) & Node.DOCUMENT_POSITION_FOLLOWING)) }; });
    want(`${name}: the question in its own bright box with the answer box in it; the maths word below`, qb.box && qb.q && qb.mwAfter, JSON.stringify(qb));
    want(`${name}: [144] no maths word box before the first try`, await p.evaluate(() => !$('toy').querySelector('.mw')));
    if (OUT) await p.screenshot({ path: path.join(OUT, 'guide_' + name + '_qbox.png') });
    await p.evaluate(() => { try { closeToy(); } catch (e) {} });
    want(`${name}: nothing spoke unless the child tapped Read to me`, await p.evaluate(() => window.__spoke <= window.__readTaps), await p.evaluate(() => window.__spoke + '/' + window.__readTaps));
    want(`${name}: no page errors`, !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close(); }
  await b.close();
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Tally Station, the guidance pass: from every room the world shows the way to an open job, and nothing gives a route.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

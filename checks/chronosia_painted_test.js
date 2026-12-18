// [126] Painted Chronosia in the game (the painted Chronosia builder, step 2). Run from the repo root:  node checks/chronosia_painted_test.js [outdir]
//   A. Landing, at three sizes: the painted Landing Field fills the picture box; Tally Station's stage is hidden; no ship is drawn or named.
//   B. EVERY WAY OUT of every screen, walked in the game (a tap on it): it leads where the board says; the ways the story holds shut answer
//      and stay shut until the story opens them (the tower stair, the gear door, the bolt, the stone door).
//   C. EVERY FIND, tapped where it lies: its look, its own verb (at most two buttons), the task it opens; the answer checked by the game's own fQ.
//      The key trail in order: the sundial, the boat (Marc's time spell), the tin box.
//   D. THE PLACES: the Keeper, the eight clocks' sheet; the Watcher, the Stabilizer waits; the Council, the book; the tortoise; the cave black
//      until the lantern; the workshop; the Lamp Room and the stone door out.
//   E. THE DAY TURNS: the runners go home, the children come out, the evening pictures; the cougar goes on guard.
//   F. TYPED WORDS: go east, look under (the visible-things list), map (the big map) and Back, fly.
//   G. CLOSE AND REOPEN: the same screen, the same place.
//   H. OLD SAVES from 124.21 (docs/index.html) and 125.1 (docs/next/index.html), at five stages, opened in 126.
//   I. Under the box "Your game is open on another iPad", a tap does nothing.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OLD = 'file://' + path.resolve(__dirname, '..', 'docs', 'index.html'), NEXT = 'file://' + path.resolve(__dirname, '..', 'docs', 'next', 'index.html'), OUT = process.argv[2];
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  /* [147.3] close a page only once its save is in the store, seen from a second, plain page (the main thread found that a page closed soon after saving can leave the store without it) */
  const PROBE = 'file://' + path.resolve(__dirname, 'store_probe.html');
  const closeSaved = async (p, ctx) => { await p.evaluate(() => { try { save(); } catch (e) {} }).catch(() => {}); const wantS = await p.evaluate(() => { const k = Object.keys(localStorage).find(x => /gmq-station-sketch/.test(x)); return k ? [k, localStorage.getItem(k)] : null; }).catch(() => null);
    if (wantS) { const q = await ctx.newPage(); for (let i = 0; i < 25; i++) { await q.goto(PROBE); if (await q.evaluate(k => localStorage.getItem(k), wantS[0]) === wantS[1]) break; await sleep(200); } await q.close(); } await p.close(); };
  const open = async (w, h, file, keepStore) => { const ctx = keepStore || await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND/.test(m.text())) errs.push(m.text()); });
    const fresh = !ctx._gmqInit; ctx._gmqInit = true;      /* the context's first page writes the switches; a page reopened later in it writes nothing */
    await p.addInitScript(fresh => { window.GMQ_NO_CARDPOP = true; if (fresh) try { if (!sessionStorage.getItem('gmqT')) { sessionStorage.setItem('gmqT', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } } catch (e) {} }, fresh);      /* and once per tab, so a reload writes nothing */      /* [147.3] a page reopened in the same browser writes nothing to the store at start-up: such a write sometimes left the new page an empty view of the store (the main thread, 12 December) */
    await p.goto(file || FILE); await sleep(700); return { ctx, p, errs }; };
  /* After a reopen, the game builds its painted screens from its drawing loop (requestAnimationFrame: cpDraw, cpEnsure). Late in a long run, headless Chromium
     sometimes gives a page opened just after another closed no animation frames at all, so the screens are never built (the flaky step at the reopen, 10 December).
     A child's visible page always gets frames. So: wait up to 5 s; if nothing is built, record what the page says about itself, bring it to the front, and wait again. */
  const built = async p => { const has = () => p.evaluate(() => !!(typeof CPAINT !== 'undefined' && CPAINT.api)).catch(() => false);
    for (let i = 0; i < 20; i++) { if (await has()) return; await sleep(250); }
    const why = await p.evaluate(() => new Promise(res => { let f = 0; requestAnimationFrame(() => f++); setTimeout(() => res({ visible: document.visibilityState, focus: document.hasFocus(), frames: f, mode: S && S.mode }), 1000); })).catch(e => 'ERR ' + e.message);
    await p.bringToFront(); for (let i = 0; i < 80; i++) { if (await has()) break; await sleep(250); }
    console.log(`note: after a reopen, no painted screens in 5 s (${JSON.stringify(why)}); after bringing the page to the front: ${await has() ? 'built' : 'still none'}`); };
  const T = p => ({
    read: () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }),
    last: () => p.evaluate(() => lines.slice(-1)[0].text || ''),
    st: () => p.evaluate(() => ({ room: CPS().room, at: C().at, x: CPS().x, y: CPS().y, widget: widget && widget.kind })),
    idle: async () => { for (let i = 0; i < 120; i++) { await sleep(120); if (await p.evaluate(() => CPAINT.api && !CPAINT.api.walking && !CPAINT.api.busy)) break; } await sleep(250); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); await sleep(300); },
    place: (r, x, y) => p.evaluate(([r, x, y]) => { closeToy(); const R = CPAINT.api.ROOMS[r], c = C(); if (CPPLACE[r]) c.at = CPPLACE[r]; else { c.at = 'map'; c.x = CPSQ[r][0]; c.y = CPSQ[r][1]; } CPS().room = r; CPAINT.api.place(r, x == null ? R.start.x : x, y == null ? R.start.y : y); save(); }, [r, x, y]),
    tap: async (x, y) => { await p.evaluate(([x, y]) => CPAINT.api.tapAt(x, y), [x, y]); },
    btns: () => p.evaluate(() => [...document.querySelectorAll('#toy [data-cpb]')].map(e => e.textContent)),
    press: label => p.evaluate(l => { const e = [...document.querySelectorAll('#toy [data-cpb]')].find(x => x.textContent === l); if (e) e.click(); return !!e; }, label) });
  const land = async p => { await p.evaluate(() => { skipIntro(); goChronosia(); }); await sleep(2200); };

  // ---------------- A: landing, three sizes
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const { ctx, p, errs } = await open(w, h); await land(p); const t = T(p); await t.read();
    const v = await p.evaluate(() => { const tv = $('tallyview'), cw = tv.querySelector('.rm-wrap[data-world="chrono"]'), sw = tv.querySelector('.rm-wrap[data-world="station"]'), r = cw && cw.getBoundingClientRect(), box = tv.getBoundingClientRect();
      return { shown: !tv.hidden && tv.dataset.mode === 'chrono', wrap: !!cw && getComputedStyle(cw).display !== 'none', station: !sw || getComputedStyle(sw).display === 'none', fill: r ? Math.max(r.width / box.width, r.height / box.height) : 0, room: CPS().room, words: lines.map(l => l.text || '').join(' ') }; });
    want(`A ${name}: the painted Landing Field shows in the picture box`, v.shown && v.wrap && v.room === 'landing' && v.fill > 0.97, v);
    want(`A ${name}: Tally Station's stage is not shown`, v.station);
    want(`A ${name}: no line says the ship is on the field`, !/ship (is |waits )?(out )?on the (landing )?field|walk (back )?to your ship/i.test(v.words), v.words);
    if (OUT) await p.screenshot({ path: path.join(OUT, `land_${name}.png`) });
    want(`A ${name}: no page errors`, !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- B: every way out, walked
  { const { ctx, p, errs } = await open(1180, 745); await land(p); const t = T(p);
    const exits = await p.evaluate(() => { const o = []; for (const id in CPAINT.api.ROOMS) { const R = CPAINT.api.ROOMS[id]; if (R.world !== 'chrono') continue; R.spots.filter(s => s.exit).forEach(s => o.push({ room: id, id: s.id, to: s.exit.to, box: s.box, gate: s.gate || null })); } return o; });
    const SHUT = { twStairDoor: 'clocks', gearDoor: 'gears', spSmallDoor: 'unbolt', lpStair: 'unbolt', arStoneDoor: 'unbolt' };
    let walked = 0;
    for (const e of exits) {
      if (SHUT[e.id]) { await p.evaluate(() => { const c = C(); c.done.clocks = false; const k = CK(); k.gears = 0; k.unbolt = 0; k.door = 0; save(); }); await t.place(e.room); await t.idle(); await t.tap((e.box[0] + e.box[2]) / 2, (e.box[1] + e.box[3]) / 2); await t.idle();
        const s1 = await t.st(); want(`B ${e.room}.${e.id}: shut while the story holds it (${SHUT[e.id]}), and it answers`, s1.room === e.room && (await t.last()).length > 10, s1);
        await p.evaluate(k => { if (k === 'clocks') C().done.clocks = true; else CK()[k] = 1; save(); }, SHUT[e.id]); }
      await t.place(e.room); await t.idle(); await t.tap((e.box[0] + e.box[2]) / 2, (e.box[1] + e.box[3]) / 2); await t.idle(); await sleep(400);
      const s = await t.st(); want(`B ${e.room}.${e.id} leads to ${e.to}`, s.room === e.to, s); if (s.room === e.to) walked++;
      await p.evaluate(() => { closeToy(); }); }
    console.log(`B: ${walked} of ${exits.length} ways out walked`);
    await p.evaluate(() => { const c = C(); c.done.clocks = false; save(); });
    want('B: no page errors', !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- C: every find, where it lies
  { const { ctx, p, errs } = await open(1180, 745); await land(p); const t = T(p);
    const spot = (room, id) => p.evaluate(([room, id]) => { const sp = CPAINT.api.ROOMS[room].spots.find(s => s.id === id); return sp ? sp.box : null; }, [room, id]);
    const doFind = async (room, sid, fid, label) => { await t.place(room); await t.idle(); const bx = await spot(room, sid); await t.tap((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2); await t.idle();
      const look = await t.last(), bs = await t.btns(); want(`C ${room}.${sid}: a tap looks (${fid})`, look.length > 15 && !/^undefined/.test(look), look);
      want(`C ${room}.${sid}: at most two buttons, never "Look under" or "Look behind"`, bs.length <= 2 && !bs.some(x => /^Look (under|behind)/.test(x)), bs);
      if (label) { want(`C ${room}.${sid}: its own verb "${label}"`, bs.indexOf(label) >= 0, bs); if (bs.indexOf(label) >= 0) { await t.press(label); await t.idle(); } }
      return { look, bs }; };
    const answer = fid => p.evaluate(fid => { const f = fList('chrono').find(q => q.id === fid), q = fQ('chrono', f); const a = $('ans'); if (!a) return null; a.value = String(q.a); $('try').click(); return q.a; }, fid);
    for (const [room, sid, fid, label] of [['quakehill', 'qhSundial', 'sundial', 'Read the words round its edge'], ['hollow', 'hbHollow', 'hollow', 'Look into the hollow'], ['arch', 'arArch', 'arch', 'Try to lift a block'],
      ['landing', 'burrow', 'burrow', 'Kneel by the burrow'], ['portal', 'countStone', 'stone', 'Read the stone'], ['ring', 'ringNest', 'nest', 'Warm the eggs']]) {
      await doFind(room, sid, fid, label); const w = await t.st(); want(`C ${room}.${sid}: its task opens (${fid})`, w.widget === 'fask', w);
      const a = await answer(fid); await sleep(500); want(`C ${room}.${sid}: the game's own answer (${a}) opens it`, await p.evaluate(fid => fDone('chrono', fList('chrono').find(q => q.id === fid)), fid), await t.last()); }
    // the key trail: the boat shows its time spell; after the sundial its knots; then the tin box on the bank
    { const r = await doFind('ring', 'ringPost', 'boat', 'Untie the knots'); want('C ring: the boat is held by a time spell (Marc, 9 December)', /time spell/.test(r.look), r.look);
      const a = await answer('boat'); await sleep(500); want('C ring: the boat\'s knots open (the key trail)', await p.evaluate(() => fDone('chrono', fList('chrono').find(q => q.id === 'boat'))), a);
      await t.place('ring'); await t.idle(); const bx = await spot('ring', 'ringPost'); await t.tap((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2); await t.idle(); want('C ring: after its knots, the boat says Marc\'s level six', /level six/.test(await t.last()), await t.last());
      await t.place('tinbank'); await t.idle(); want('C tinbank: the tin box lies on the grass now', await p.evaluate(() => { const d = CPAINT.api.roomEls.tinbank.querySelector('[data-prop="tin"]'); return !!d && d.style.display !== 'none'; }));
      await doFind('tinbank', 'tin', 'tin', 'Try the lock'); await answer('tin'); await sleep(500); want('C tinbank: the guard key is in the Bag', await p.evaluate(() => has('clkey'))); }
    for (const [room, sid, fid, label] of [['mountain', 'maHut', 'hut', 'Read the log book'], ['hall', 'haNotice', 'notice', 'Read the notice'], ['pool', 'stillPool', 'pool', 'Touch the water'], ['quakehill', 'qhStump', 'stump', 'Look at the rings'],
      ['portal', 'portalRing', 'portal', 'Read the portal\'s log'], ['chart', 'chDoor', 'chart', 'Study the big map'], ['meterwood', 'mwMeter', 'meter', 'Read the dial'], ['hall', 'haCase', 'case', 'Open your casebook'], ['mountain', 'climber', 'mountain', 'Talk to the climber']]) {
      await doFind(room, sid, fid, label); await p.evaluate(() => { try { closeToy(); } catch (e) {} }); }
    // the TimeTweak tree and the dig
    { await t.place('arch'); await t.idle(); const bx = await spot('arch', 'arTree'); await t.tap((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2); await t.idle(); want('C arch: the TimeTweak tree offers a taste', (await t.btns()).indexOf('Taste a fruit') >= 0, await t.btns()); await t.press('Taste a fruit'); await sleep(300); want('C arch: the fruit\'s words', /TimeTweak fruit/.test(await t.last()), await t.last()); }
    want('C: no page errors', !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- D: the places
  { const { ctx, p, errs } = await open(1180, 745); await land(p); const t = T(p);
    const tapSpot = async (room, id) => { const bx = await p.evaluate(([room, id]) => CPAINT.api.ROOMS[room].spots.find(s => s.id === id).box, [room, id]); await t.tap((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2); await t.idle(); };
    await t.place('tower'); await t.idle(); await tapSpot('tower', 'keeper'); want('D tower: talk to the Keeper', (await t.btns()).indexOf('Talk to the Keeper') >= 0, await t.btns());
    await tapSpot('tower', 'twBoard'); await t.press('Set the clocks'); await t.idle(); want('D tower: the eight clocks\' sheet opens', (await t.st()).widget === 'cq', await t.st()); await p.evaluate(() => closeToy());
    want('D tower: the clock windows show the clocks as they stand', await p.evaluate(() => [...CPAINT.api.roomEls.tower.querySelectorAll('[data-clock^="eight"] text')].map(e => e.textContent).join(',') === cpClockTimes().join(',')));
    await t.place('quake'); await t.idle(); await tapSpot('quake', 'qsStab'); await t.press('Use the Stabilizer'); await t.idle(); want('D quake: the Stabilizer waits while the day is stuck', /cannot come/.test(await t.last()), await t.last());
    await t.place('council'); await t.idle(); await tapSpot('council', 'coBook'); await t.press('Open the book'); await t.idle(); want('D council: the Council\'s book opens', (await t.st()).widget === 'book', await t.st()); await p.evaluate(() => closeToy());
    await tapSpot('council', 'sara'); want('D council: talk to Sara', (await t.btns()).indexOf('Talk to Sara') >= 0, await t.btns());
    await t.place('grove'); await t.idle(); await tapSpot('grove', 'tortoise'); await t.press('Talk to the tortoise'); await t.idle(); want('D grove: the tortoise\'s quest opens', (await t.st()).widget === 'cq', await t.st()); await p.evaluate(() => closeToy());
    await t.place('darkcave'); await t.idle(); want('D darkcave: black past the daylight, without a lantern', await p.evaluate(() => { const g = CPAINT.api.roomEls.darkcave.querySelector('[data-draw="black"]'); return !!g && g.style.display !== 'none'; }));
    await tapSpot('darkcave', 'blantern'); await t.press('Pick it up'); await t.idle(); want('D darkcave: the broken lantern is taken', await p.evaluate(() => has('blantern')), await t.last());
    await p.evaluate(() => { give('lantern'); CPAINT.api.refresh(); }); await t.idle(); want('D darkcave: the lantern lights the cave', await p.evaluate(() => CPAINT.api.roomEls.darkcave.querySelector('[data-draw="black"]').style.display === 'none'));
    await tapSpot('darkcave', 'slab'); await t.press('Read the wall'); await t.idle(); want('D darkcave: the tide table opens', (await t.st()).widget === 'tide', await t.st()); await p.evaluate(() => closeToy());
    await p.evaluate(() => { CK().tide = 1; CK().gears = 1; save(); }); await t.place('darkcave'); await t.idle(); await tapSpot('darkcave', 'gearDoor'); await sleep(600); await t.idle(); want('D darkcave: the open gear door leads to the workshop', (await t.st()).room === 'shop' && (await t.st()).at === 'shop', await t.st());
    await tapSpot('shop', 'spSmallDoor'); want('D shop: the small door is bolted: "Slide the bolt"', (await t.btns()).indexOf('Slide the bolt') >= 0, await t.btns()); await t.press('Slide the bolt'); await t.idle();
    await tapSpot('shop', 'spSmallDoor'); await sleep(600); await t.idle(); want('D shop: through the small door to the Lamp Room', (await t.st()).room === 'lamp' && (await t.st()).at === 'stair', await t.st());
    await tapSpot('lamp', 'lpDoor'); await sleep(600); await t.idle(); want('D lamp: out by the stone door to the White Arch', (await t.st()).room === 'arch' && (await t.st()).at === 'map', await t.st());
    await p.evaluate(() => { C().done.clocks = true; save(); }); await t.place('tower'); await t.idle(); await tapSpot('tower', 'twStairDoor'); await sleep(600); await t.idle(); want('D tower: the stair to the top, once the clocks are true', (await t.st()).room === 'towertop' && /valleys/.test(await t.last()), [await t.st(), await t.last()]);
    want('D: no page errors', !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- E: the day turns; F: typed words; G: close and reopen; I: the moved box
  { const { ctx, p, errs } = await open(1180, 745); await land(p); const t = T(p);
    const shown = (room, id) => p.evaluate(([room, id]) => { const d = CPAINT.api.roomEls[room] && CPAINT.api.roomEls[room].querySelector(`[data-prop="${id}"]`); return !!d && d.style.display !== 'none'; }, [room, id]);
    await t.place('square'); await t.idle(); want('E square: the runners wait while the day is stuck', await shown('square', 'runner_peach'));
    await p.evaluate(() => { C().done.clocks = true; C().done.quakes = true; CK().guard = 1; save(); CPAINT.api.refresh(); }); await t.place('square'); await t.idle();
    await p.waitForFunction(() => ['peach', 'teal'].every(c => CPAINT.api.roomEls.square._props['runner_' + c].d.style.display === 'none'), null, { timeout: 12000 }).catch(() => {});      /* [129] they run home first */
    want('E square: the runners have gone home once the day turns', !(await shown('square', 'runner_peach')) && !(await shown('square', 'runner_teal')));
    want('E square: the evening picture', await p.evaluate(() => /kb2e_/.test(CPAINT.api.roomEls.square.querySelector('.bg').src)));
    await t.place('lane'); await t.idle(); want('E lane: the children are out', await shown('lane', 'childWave'));
    await t.place('portal'); await t.idle(); want('E portal: the cougar on guard', await shown('portal', 'guard')); await t.place('cave'); await t.idle(); want('E cave: the rock is empty', !(await shown('cave', 'cougar')));
    if (OUT) await p.screenshot({ path: path.join(OUT, 'evening_cave.png') });
    await t.place('landing'); await t.idle(); await p.evaluate(() => act('go east')); await t.idle(); await sleep(500); want('F: "go east" walks to the Cave Mouth', (await t.st()).room === 'cave', await t.st());
    await t.read(); const look = await p.evaluate(() => { act('look under flat rock'); return [lines.slice(-1)[0].text || '', CVIS.cave.find(q => q[0] === 'flatRock')[4]]; }); want('F: "look under" a thing answers from the visible-things list', look[0] === look[1], look);
    await t.read(); const look2 = await p.evaluate(() => { act('look at cliff'); return [lines.slice(-1)[0].text || '', CVIS.cave.find(q => q[0] === 'cliff')[3]]; }); want('F: "look at" a painted thing the game had no words for', look2[0] === look2[1], look2);
    await p.evaluate(() => act('map')); await sleep(500); want('F: "map" opens the big map (the map of squares)', await p.evaluate(() => CPAINT.big && $('tallyview').hidden && !!$('cpback')));
    if (OUT) await p.screenshot({ path: path.join(OUT, 'big_map.png') });
    await p.evaluate(() => $('cpback').click()); await sleep(500); want('F: Back returns to the painted screens', await p.evaluate(() => !CPAINT.big && !$('tallyview').hidden));
    await t.place('hollow', 1400, 860); await t.idle(); await p.reload(); await sleep(2500);
    const re = await p.evaluate(() => ({ mode: S.mode, room: CPS().room, x: Math.round(CPS().x), shown: !$('tallyview').hidden })); want('G: closed and reopened: the same screen', re.mode === 'chrono' && re.room === 'hollow' && Math.abs(re.x - 1400) < 30 && re.shown, re);
    await p.evaluate(() => { NET.moved = true; }); const before = await p.evaluate(() => lines.length); await p.evaluate(() => CPAINT.api.tapAt(700, 500)); await sleep(1500);
    want('I: under the moved box, a tap does nothing', await p.evaluate(b => lines.length === b && !widget, before)); await p.evaluate(() => { NET.moved = false; });
    await p.evaluate(() => act('fly')); await sleep(500); want('F: "fly" leaves Chronosia, with no ship on the screen', await p.evaluate(() => S.mode === 'space'), await t.last());
    want('E-I: no page errors', !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- H: old saves
  for (const [ver, file] of [['124.21', OLD], ['125.1', NEXT]]) for (const stage of ['map by the tower', 'in the Quake Station', 'in the black cave', 'at Cougar Rock', 'finds done, in the grove']) {
    const ctx = await b.newContext({ viewport: { width: 1180, height: 745 } }); const { p, errs } = await open(1180, 745, file, ctx);
    const v = await p.evaluate(() => $('t_ver').textContent);
    const kept = await p.evaluate(stage => { skipIntro(); goChronosia(); const c = C();
      if (stage === 'map by the tower') { c.x = 4; c.y = 6; }
      if (stage === 'in the Quake Station') { c.at = 'quake'; }
      if (stage === 'in the black cave') { c.x = 12; c.y = 10; c.at = 'cave'; give('blantern'); }
      if (stage === 'at Cougar Rock') { c.at = 'ridge'; }
      if (stage === 'finds done, in the grove') { const k = fSt('chrono').fk; k.sundial = 1; k.boat = 1; c.done.tortoise = true; c.at = 'grove'; give('wstone'); }
      save(); return JSON.stringify({ done: c.done, fk: fSt('chrono').fk, inv: S.inv }); }, stage);
    await p.goto(FILE); await sleep(2500);
    const now = await p.evaluate(() => ({ ver: $('t_ver').textContent, mode: S.mode, at: C().at, room: CPAINT.api ? CPS().room : null, shown: !$('tallyview').hidden, kept: JSON.stringify({ done: C().done, fk: fSt('chrono').fk, inv: S.inv }) }));
    const room = { 'map by the tower': 'square', 'in the Quake Station': 'quake', 'in the black cave': 'darkcave', 'at Cougar Rock': 'cave', 'finds done, in the grove': 'grove' }[stage];
    want(`H ${ver} (${v}), ${stage}: opens in 126 on its painted screen (${room})`, /Sketch version 1(2[6-9]|[3-9]\d)/.test(now.ver) && now.mode === 'chrono' && now.room === room && now.shown, now);
    want(`H ${ver}, ${stage}: tasks, finds and the Bag kept`, now.kept === kept, [now.kept, kept]);
    want(`H ${ver}, ${stage}: no page errors`, !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- J [126.1]: the White Arch mended (Marc's KA4-whole): the picture, the walk floor, the fronts, the words; kept after closing
  { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }); let { p, errs } = await open(1180, 745, null, ctx); await land(p); let t = T(p);
    const answer = fid => p.evaluate(fid => { const f = fList('chrono').find(q => q.id === fid), q = fQ('chrono', f); const a = $('ans'); if (!a) return null; a.value = String(q.a); $('try').click(); return q.a; }, fid);
    const look = () => p.evaluate(() => { const A = CPAINT.api, R = A.ROOMS.arch, el = A.roomEls.arch, bg = el && el.querySelector('.bg:not(.lit)');
      return { bg: bg ? bg.getAttribute('src') : '', fronts: el ? el.querySelectorAll('.front').length : 0, frontPics: el ? [...el.querySelectorAll('.frontImg')].map(i => i.getAttribute('src')).join() : '',
        through: A.walkable(R, 960, 610), pillar: A.walkable(R, 850, 615), whole: !!CPS().archWhole,
        notchesOver: (() => { const g = el && el.querySelector('[data-draw="notches"]'); if (!g) return false; const z = +g.style.zIndex, fz = [...el.querySelectorAll('.front')].filter(f => { const xs = (f.style.clipPath.match(/[\d.]+px [\d.]+px/g) || []).map(q => parseFloat(q)); return xs.length && Math.min(...xs) <= 1067 && Math.max(...xs) >= 1067; }).map(f => +f.style.zIndex);      /* the fronts over the notches' pillar */ return fz.every(f => z > f) && z < 700; })() }; });
    await t.place('arch'); await t.idle(); let v = await look();
    want('J arch: before the find, the broken arch (ka4) and its fallen blocks block the way between the pillars', /ka4_/.test(v.bg) && !v.through && !v.whole && v.fronts === 2, v);
    want('J arch: the notches show on the pillar (above its front, below a cadet in front of it)', v.notchesOver, v);
    const bx = await p.evaluate(() => CPAINT.api.ROOMS.arch.spots.find(s => s.id === 'arArch').box); await t.tap((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2); await t.idle(); await t.press('Try to lift a block'); await t.idle();
    await answer('arch'); await sleep(600); await p.evaluate(() => { try { closeToy(); } catch (e) {} }); await t.idle(); v = await look();
    want('J arch: once mended, the picture is KA4-whole, the fronts follow it', /ka4w_/.test(v.bg) && v.whole && v.fronts === 3 && v.frontPics.split(',').every(x => /ka4w_/.test(x)), v);
    want('J arch: once mended, the notches still show on the pillar', v.notchesOver, v);
    want('J arch: once mended, the grass between the pillars is open and a pillar\'s base is not', v.through && !v.pillar, v);
    if (OUT) for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) { await p.setViewportSize({ width: w, height: h }); await sleep(500); await p.screenshot({ path: path.join(OUT, `arch_whole_${name}.png`) }); }
    await p.setViewportSize({ width: 1180, height: 745 }); await sleep(400);
    await t.place('arch', 960, 820); await t.idle(); await t.tap(960, 585); await t.idle(); await sleep(500);
    const at = await p.evaluate(() => ({ x: CPAINT.api.state.x, y: CPAINT.api.state.y })); want('J arch: the cadet walks through the mended arch', at.y < 640 && Math.abs(at.x - 960) < 80, at);
    const sayOf = async w => { await p.evaluate(w => act(w), w); await sleep(400); return t.last(); };
    want('J arch: "look at blocks" says they are back in the arch', /back in the arch/.test(await sayOf('look at blocks')), await t.last());
    want('J arch: "look under left pillar" says plain grass', /plain grass/.test(await sayOf('look under left pillar')), await t.last());
    want('J arch: "look at notches" is unchanged', /tiny clock/.test(await sayOf('look at notches')), await t.last());
    const ab = await p.evaluate(() => CPAINT.api.ROOMS.arch.spots.find(s => s.id === 'arBlocks').box); await t.place('arch'); await t.idle(); await t.tap((ab[0] + ab[2]) / 2, ab[3] - 20); await t.idle();
    const at2 = await p.evaluate(() => ({ x: CPAINT.api.state.x, y: CPAINT.api.state.y })); want('J arch: a tap where the blocks lay walks there (no blocks to look at)', Math.abs(at2.y - (ab[3] - 20)) < 40, at2);
    await t.place('meterwood'); await t.idle(); const ex = await p.evaluate(() => CPAINT.api.ROOMS.meterwood.spots.find(s => s.id === 'mwEast').box); await t.tap((ex[0] + ex[2]) / 2, (ex[1] + ex[3]) / 2); await t.idle(); await sleep(400);
    want('J arch: arriving says it stands whole (DRAFT)', (await t.st()).room === 'arch' && /stands whole/.test(await t.last()), await t.last());
    want('J arch: no page errors', !errs.length, errs.join(' | '));
    await closeSaved(p, ctx); ({ p, errs } = await open(1180, 745, null, ctx)); t = T(p); await built(p); await sleep(600); await t.place('arch'); await t.idle(); v = await look();
    want('J arch: after closing and opening the game, still mended', /ka4w_/.test(v.bg) && v.through && v.fronts === 3, v);
    want('J arch: no page errors after reopening', !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- K [129]: Chronosia's people (Marc's cast): they turn, talk, sway; the runners run home; the children run out; sizes
  { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }); let { p, errs } = await open(1180, 745, null, ctx); await land(p); let t = T(p);
    const pv = (room, id) => p.evaluate(([room, id]) => { const el = CPAINT.api.roomEls[room], o = el && el._props && el._props[id]; if (!o) return null;
      return { view: o.view, src: o.im.getAttribute('src'), shown: o.d.style.display !== 'none', x: Math.round(o.x), y: Math.round(o.y), run: !!o.run, runs: o.runs || 0, h: parseFloat(o.d.style.height) }; }, [room, id]);
    want('K: no old person picture (kq1 to kq4) is used on any screen', await p.evaluate(() => Object.keys(CPAINT.api.ROOMS).every(r => (CPAINT.api.ROOMS[r].props || []).every(q => !/^kq[1-4]_/.test(q.img || '')))));
    const P = await p.evaluate(() => CPAINT.api.people);
    want('K: a quick grown-up is about two-thirds as tall as a slow one (the Watcher and the Keeper, Tim and Sara, the baker and the climber)', [['watcher', 'keeper'], ['tim', 'sara'], ['baker', 'climber']].every(q => { const r = P[q[0]].cm / P[q[1]].cm; return r > 0.6 && r < 0.72; }), JSON.stringify(P));
    want('K: the runners go from quick (peach) to slow (teal)', P.runner_peach.quick > P.runner_mint.quick && P.runner_mint.quick > P.runner_teal.quick);
    // turning
    await t.place('square', 1000, 850); await t.idle(); await sleep(900);
    let v = await pv('square', 'runner_teal'); want('K square: the runner in teal (left of the cadet) turns to face the cadet: its side view, facing right', /cp_runner_teal_right\./.test(v.src), v);
    v = await pv('square', 'runner_peach'); want('K square: the runner in peach (right of the cadet) faces left, toward the cadet', /cp_runner_peach_right_left/.test(v.src), v);
    await t.place('tower', 1330, 900); await t.idle(); await sleep(900); v = await pv('tower', 'keeper'); want('K tower: the Keeper faces the cadet in front of them', /cp_keeper_front/.test(v.src), v);
    // talking
    await t.tap(1330, 520); await t.idle(); await t.press('Talk to the Keeper'); await sleep(700); v = await pv('tower', 'keeper'); want('K tower: talking, the Keeper takes the talking pose', /cp_keeper_talk/.test(v.src), v);
    await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); }); await t.place('tower', 900, 900); await sleep(9000); v = await pv('tower', 'keeper'); want('K tower: after talking and walking off, the Keeper stands again', !/talk/.test(v.src), v);
    // the day turns while the cadet is on the square: the runners run home, the quick ones far ahead
    await t.place('square', 1000, 850); await t.idle(); await sleep(600);
    await p.evaluate(() => { C().done.clocks = true; C().done.quakes = true; CK().guard = 1; save(); cpDraw(); }); await sleep(700);
    const r1 = await pv('square', 'runner_coral'), r0 = await pv('square', 'runner_peach');
    want('K square: as the day turns, the runners run (their running steps)', (r1.run && /_run[12]/.test(r1.src)) || (r0.run && /_run[12]/.test(r0.src)), JSON.stringify([r0, r1]));
    await sleep(900); const q0 = await pv('square', 'runner_peach'), q1 = await pv('square', 'runner_teal');
    want('K square: the quickest (peach) is home before the slowest (teal)', (!q0.shown) && q1.shown, JSON.stringify([q0, q1]));
    await sleep(5000); const gone = await p.evaluate(() => ['peach', 'rose', 'lilac', 'blue', 'mint', 'gold', 'coral', 'teal'].every(c => CPAINT.api.roomEls.square._props['runner_' + c].d.style.display === 'none'));
    want('K square: in the end every runner has gone home', gone);
    if (OUT) await p.screenshot({ path: path.join(OUT, 'people_square_evening.png') });
    // the children run out of their doors the first time the cadet sees Tick Lane in the evening, then play
    await t.place('lane', 1000, 940); await sleep(150); v = await pv('lane', 'childWave');
    want('K lane: the children run out of their doors (once each)', v.runs === 1 && (!v.run || /_run[12]/.test(v.src)), v);
    await sleep(4500); v = await pv('lane', 'childPink'); want('K lane: then they stand where they play', !v.run && v.x === 1720 && v.y === 885, v);
    if (OUT) await p.screenshot({ path: path.join(OUT, 'people_lane_evening.png') });
    want('K: no page errors', !errs.length, errs.join(' | '));
    await closeSaved(p, ctx); ({ p, errs } = await open(1180, 745, null, ctx)); t = T(p); await built(p); await sleep(600); await t.place('lane', 1000, 940); await sleep(600);
    v = await pv('lane', 'childPink'); want('K lane: after closing and opening the game, the children do not run out again', v && !v.runs && v.x === 1720, v);
    want('K: no page errors after reopening', !errs.length, errs.join(' | ')); await ctx.close(); }

  // ---------------- L [129.3]: what the words name is really there (Marc, 10 December: decisions 10, 12, 14). Each drawn thing shows when
  //   the story says, answers a tap and a typed look at, under, behind and in; the ones drawn before are still there; the tin box washes up by the bank
  { const { ctx, p, errs } = await open(1180, 745); await land(p); const t = T(p);
    const drawn = (room, kind) => p.evaluate(([room, kind]) => { const g = CPAINT.api.roomEls[room] && CPAINT.api.roomEls[room].querySelector(`[data-draw="${kind}"]`); return !!g && g.style.display !== 'none'; }, [room, kind]);
    const vis = (room, id) => p.evaluate(([room, id]) => { const q = CVIS[room].find(z => z[0] === id); return q ? [3, 4, 5, 6].map(i => cpVisLine(q, i)) : null; }, [room, id]);
    const say = async w => { await p.evaluate(w => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); act(w); }, w); await sleep(350); return t.last(); };
    const tapSpot = async (room, id) => { const bx = await p.evaluate(([r, id]) => { const sp = CPAINT.api.ROOMS[r].spots.find(s => s.id === id); return sp && sp.box; }, [room, id]); await t.tap((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2); await t.idle(); return t.last(); };
    const four = async (room, id, word) => { const v = await vis(room, id), got = [await say('look at ' + word), await say('look under ' + word), await say('look behind ' + word), await say('look in ' + word)];
      want(`L ${room}: "${word}" answers look at, under, behind and in from its own lines`, v && got.every((g, i) => g === v[i]), JSON.stringify([got, v])); };
    // the tower: the plates; the rope only between the clocks and the quake
    await p.evaluate(() => { const c = C(); c.done.clocks = false; c.done.quakes = false; save(); }); await t.place('tower', 700, 900); await t.idle();
    want('L tower: the valley plates are drawn under the eight clocks', await drawn('tower', 'plates'));
    want('L tower: no rope before the clocks are true', !(await drawn('tower', 'rope')));
    want('L tower: a tap on the plates answers', /brass plate/.test(await tapSpot('tower', 'twPlates')), await t.last());
    await four('tower', 'plates', 'plates');
    await p.evaluate(() => { C().done.clocks = true; save(); cpDraw(); }); await t.place('tower', 700, 900); await t.idle();
    want('L tower: the Keeper\'s rope once the clocks are true', await drawn('tower', 'rope'));
    want('L tower: a tap on the rope answers', /rope/.test(await tapSpot('tower', 'twRope')), await t.last());
    await four('tower', 'rope', 'rope');
    if (OUT) await p.screenshot({ path: path.join(OUT, 'L_tower_rope.png') });
    await p.evaluate(() => { C().done.quakes = true; save(); cpDraw(); }); await t.place('tower', 700, 900); await t.idle();
    want('L tower: the rope is gone once the quake is held', !(await drawn('tower', 'rope')));
    want('L tower: "look at rope" then says there is none', /no rope now/.test(await say('look at rope')), await t.last());
    // the tower top: the year wheel
    await t.place('towertop', 1000, 900); await t.idle(); want('L tower top: the year wheel is drawn', await drawn('towertop', 'yearwheel'));
    want('L tower top: a tap on the year wheel answers (267)', /267/.test(await tapSpot('towertop', 'ttWheel')), await t.last());
    await four('towertop', 'yearWheel', 'year wheel');
    // the grove: the glint until the bottle is found; the leaf that never lands
    await p.evaluate(() => { CK().bottle = 0; save(); cpDraw(); }); await t.place('grove', 1000, 880); await t.idle();
    want('L grove: the glint deep in the pond', await drawn('grove', 'glint')); want('L grove: the leaf above the pond', await drawn('grove', 'leaf'));
    want('L grove: a tap on the leaf answers', /leaf/.test(await tapSpot('grove', 'grLeaf')), await t.last());
    want('L grove: a tap on the glint answers', /flash of light/.test(await tapSpot('grove', 'grGlint')), await t.last());
    await four('grove', 'leaf', 'leaf'); await four('grove', 'glint', 'glint');
    await p.evaluate(() => { CK().bottle = 1; save(); cpDraw(); }); await t.place('grove', 1000, 880); await t.idle();
    want('L grove: the glint is gone once the bottle is found', !(await drawn('grove', 'glint')));
    want('L grove: "look at glint" then says what made it', /bottle/.test(await say('look at glint')), await t.last());
    want('L grove: the pond no longer says something glints', !/glints/.test(await say('look at pond')), await t.last());
    // drawn before (step 2, 126): still there
    for (const [room, kind] of [['portal', 'dial'], ['meterwood', 'note'], ['council', 'papers'], ['shop', 'tag']]) { await t.place(room); await t.idle(); want(`L ${room}: the ${kind} drawn in step 2 is still there`, await drawn(room, kind)); }
    await p.evaluate(() => { fSt('chrono').fk.boat = 1; save(); cpDraw(); }); await t.place('tinbank'); await t.idle(); want('L tinbank: the tin box\'s number lock is drawn', await drawn('tinbank', 'numlock'));
    // the tin box (decision 10): it washes up by the bank
    want('L ring: the boat\'s knots: the tin box washes up by the bank, not against the river', await p.evaluate(() => /washes up by the bank/.test(fList('chrono').find(f => f.id === 'boat').open) && !/rolls onto the grass/.test(fList('chrono').find(f => f.id === 'boat').open)));
    want('L: no page errors', !errs.length, errs.join(' | ')); await ctx.close(); }

  await b.close();
  console.log(bad.length ? `\n${bad.length} of ${n} checks FAILED` : `\nok: painted Chronosia, ${n} checks passed`); process.exit(bad.length ? 1 : 0);
})();

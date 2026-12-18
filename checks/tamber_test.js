// [127] Tamber, part 1, played as a child (the Tamber builder, 9 December 2026). Run from the repo root:  node checks/tamber_test.js [outdir]
//   A. "Go to Tamber" lands on Pine Ridge, at three sizes: the painted screen fills the picture box; the other worlds' stages are hidden.
//   B. The way down: the pit asks first; down the ramp, the slab rolls shut; the pit is closed from then on.
//   C. The near hall: Hum at the lantern wall (its picture changes); the mat, the top; the sledge and its tag; the rack's pieces.
//   D. The water feed: a short try, a long try (what each did), the example done together after the second miss, then the fit.
//   E. The bridge: no water at first; minute 12 (what the arms did), 48 (both home, no miss), 14 (second miss), the model done together,
//      a fresh pair (6 and 9), 18 opens the gate; Lock the bridge; the gate is a way through.
//   F. The far ledge: the great lantern; the fallen tile turned over; the shutter: the high treads too slow (a miss), the flat slabs through.
//   G. The lift: the balance tells you what you weigh; a wrong load (a miss), the reset rope; a right load down; the plug; a wrong ride up
//      (second miss: the share balance done together); stones worth 4 left on the shelf; up; the plug in the socket; the frosted door.
//   H. The escape: the bar, the side door to the listening nook, the hatch; out at the knoll; the knoll is a way back in.
//   I. Close and reopen: the same screen, the same story. Typed words: look under, go west, fly (not underground).
//   J. Under the box "Your game is open on another iPad", a tap does nothing.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2];
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 400) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* [147.4] a save is read by a second page only once a plain page (store_probe.html) sees it in the store: a save made just before can still be on its way (the main thread, 12 December) */
const PROBE = 'file://' + path.resolve(__dirname, 'store_probe.html');
const storeNewer = async (ctx, t0) => { for (let k = 0; k < 25; k++) { const q = await ctx.newPage(); await q.goto(PROBE); const ok = await q.evaluate(t => Object.keys(localStorage).some(x => { if (!/gmq-station-sketch/.test(x)) return false; try { return (JSON.parse(localStorage.getItem(x)) || {}).t >= t; } catch (e) { return false; } }), t0); await q.close(); if (ok) return true; await sleep(200); } return false; };      /* the newest save, or a newer one */
const storeSees = async (ctx, re) => { for (let k = 0; k < 25; k++) { const q = await ctx.newPage(); await q.goto(PROBE); const ok = await q.evaluate(src => { const r = new RegExp(src); return Object.keys(localStorage).some(x => /gmq-station-sketch/.test(x) && r.test(localStorage.getItem(x) || '')); }, re); await q.close(); if (ok) return true; await sleep(200); } return false; };
(async () => {
  const b = await chromium.launch();
  const open = async (w, h, ctx0) => { const ctx = ctx0 || await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND/.test(m.text())) errs.push(m.text()); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => __set(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await sleep(700); return { ctx, p, errs }; };
  const T = p => ({
    read: () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }),
    last: () => p.evaluate(() => lines.slice(-1)[0].text || ''),
    all: () => p.evaluate(() => lines.map(l => l.text || '').join(' / ')),
    st: () => p.evaluate(() => ({ room: TM().room, widget: widget && widget.kind, job: TAM.job && TAM.job.kind })),
    idle: async () => { for (let i = 0; i < 120; i++) { await sleep(100); if (await p.evaluate(() => TAM.api && !TAM.api.walking && !TAM.api.busy && !(TAM.job && TAM.job.busy))) break; } await sleep(200); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); await sleep(200); },
    place: (r, x, y) => p.evaluate(([r, x, y]) => { closeToy(); tmJobClose(); const R = TAM.api.ROOMS[r]; TAM.api.place(r, x == null ? R.start.x : x, y == null ? R.start.y : y); save(); }, [r, x, y]),
    spot: async (id) => { const at = await p.evaluate(id => { const sp = TAM.api.ROOMS[TM().room].spots, s = sp.find(q => q.id === id); if (!s) return null; const b = s.box, i = sp.indexOf(s);      /* a point of its box that no spot before it covers (what a child's finger finds) */
        for (let k = 0; k < 400; k++) { const x = b[0] + (b[2] - b[0]) * (.5 + ((k * 37) % 19 - 9) / 20), y = Math.min(990, b[1] + (b[3] - b[1]) * (.5 + ((k * 53) % 17 - 8) / 18)); if (!sp.slice(0, i).some(q => (!q.when || q.when(TM())) && x > q.box[0] && x < q.box[2] && y > q.box[1] && y < q.box[3])) return [x, y]; } return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; }, id);
      if (!at) return false; await p.evaluate(([x, y]) => TAM.api.tapAt(x, y), at); return true; },
    btns: () => p.evaluate(() => [...document.querySelectorAll('#toy button')].map(e => e.textContent)),
    press: label => p.evaluate(l => { const e = [...document.querySelectorAll('#toy button')].find(x => x.textContent === l); if (e) e.click(); return !!e; }, label),
    k: key => p.evaluate(k => { const e = document.querySelector(`#tamjob [data-k="${k}"]`); if (!e) return false; e.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }, key),
    shot: async name => { if (OUT) await p.screenshot({ path: path.join(OUT, name + '.png') }); } });
  const go = async p => { await p.evaluate(() => { skipIntro(); goTamber(); }); await sleep(1800); };

  // ---------------- A: landing, three sizes
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const { ctx, p, errs } = await open(w, h); await go(p); const t = T(p); await t.read(); await sleep(600);
    const v = await p.evaluate(() => { const tv = $('tallyview'), mw = tv.querySelector('.rm-wrap[data-world="tamber"]'), others = [...tv.querySelectorAll('.rm-wrap:not([data-world="tamber"])')], r = mw && mw.getBoundingClientRect(), box = tv.getBoundingClientRect();
      return { shown: !tv.hidden && tv.dataset.mode === 'tamber', wrap: !!mw && getComputedStyle(mw).display !== 'none', others: others.every(o => getComputedStyle(o).display === 'none'), fill: r ? Math.max(r.width / box.width, r.height / box.height) : 0, room: TM().room, place: $('place').textContent, ver: $('t_ver').textContent }; });
    want(`A ${name}: Pine Ridge shows, painted, filling the picture box`, v.shown && v.wrap && v.room === 'ts01' && v.fill > 0.97, v);
    want(`A ${name}: no other world's stage shows`, v.others, v);
    want(`A ${name}: the place name and the version`, v.place === 'Tamber · Pine Ridge' && parseFloat((String(v.ver).match(/\d+(\.\d+)?/) || ['0'])[0]) >= 127, v);      /* 127 or later (the main thread, 10 December: 127 and 128 merged as 128) */
    await t.shot('A_land_' + name); want(`A ${name}: no page errors`, !errs.length, errs.join(' | ')); await ctx.close(); }

  const { ctx, p, errs } = await open(1180, 745); await go(p); const t = T(p); await t.read();
  await p.evaluate(() => { window.__said = []; const o = window.say; window.say = function (txt) { try { window.__said.push(String(txt)); } catch (e) {} return o.apply(this, arguments); }; });      /* [135.1] every line the play shows, measured at the end */
  // ---------------- every way out on the surface, walked (the cave's are walked as the story opens them)
  { const ways = await p.evaluate(() => { const o = []; ['ts01', 'ts02', 'ts03', 'ts04', 'ts05', 'ts06', 'ts07', 'ts08', 'ts09', 'ts10', 'ts11', 'ts12'].forEach(r => TAM.api.ROOMS[r].spots.filter(s => s.exit).forEach(s => o.push({ room: r, id: s.id, to: s.exit.to, box: s.box }))); return o; });
    for (const e of ways) { if (e.to.startsWith('tc')) continue; await t.place(e.room); await t.idle(); await t.spot(e.id); await t.idle(); await sleep(300); const s = await t.st(); want(`walk ${e.room}.${e.id} leads to ${e.to}`, s.room === e.to, s); } }
  // ---------------- B: the way down
  await t.place('ts10'); await t.idle(); await t.spot('toTC01'); await t.idle();
  want('B the pit asks first (Go down the ramp, Lean over the edge)', JSON.stringify(await t.btns()) === JSON.stringify(['Go down the ramp', 'Lean over the edge']), await t.btns());
  want('B still on the surface before the choice', (await t.st()).room === 'ts10');
  await t.press('Go down the ramp'); await t.idle(); await sleep(800);
  want('B down the ramp: the Entrance ramp, the slab shut', (await t.st()).room === 'tc01' && await p.evaluate(() => TM().f.slabShut), await t.st());
  want('B the slab\'s story comes in two parts, with Go on between', /Thoom/.test(await t.last()) && (await t.btns()).indexOf('Go on') >= 0, await t.last()); await t.press('Go on'); await sleep(150);
  want('B the story says the slab rolls shut, and the tunk', /Thoom/.test(await t.all()) && /tunk/.test(await t.all()) && /sealed the warmth in/.test(await t.last()));
  await t.shot('B_slab_shut');
  want('B fly does not work underground', await p.evaluate(() => { act('fly'); return S.mode === 'tamber' && /under the ground/.test(lines.slice(-1)[0].text); }));
  // ---------------- C: the near hall
  await t.spot('toTC02'); await t.idle(); want('C to the Lantern Wall', (await t.st()).room === 'tc02');
  await t.spot('lanterns'); await t.idle(); want('C the lanterns offer Hum', (await t.btns()).indexOf('Hum') >= 0, await t.btns());
  await t.press('Hum'); await sleep(400); want('C Hum: the picture changes (TC02b)', await p.evaluate(() => TAM.api.roomEls.tc02.querySelector('.bg').getAttribute('src').indexOf('tm_tc02b') >= 0)); await t.shot('C_hum');
  await t.spot('toTC04'); await t.idle(); want('C to the Sledge bay', (await t.st()).room === 'tc04');
  await t.spot('spare_sledge'); await t.idle(); await t.press('Look under the sledge'); await sleep(300); await t.spot('runner_tag'); await t.idle(); await t.press('Take the tag'); await sleep(200);
  want('C the runner tag found under the sledge, and carried', await p.evaluate(() => tmHas('runner_tag')));
  await t.spot('rack'); await t.idle(); await t.press('Take the pieces'); await sleep(200); want('C the three channel pieces carried', await p.evaluate(() => tmHas('pieces')));
  await t.spot('toTC02'); await t.idle(); await t.spot('toTC03'); await t.idle(); want('C to the Shelves and pool', (await t.st()).room === 'tc03');
  await t.spot('mats'); await t.idle(); await t.press('Lift the mat'); await sleep(300); await t.spot('humming_top'); await t.idle(); await t.press('Take the top'); await sleep(200);
  want('C the humming top under the mat, carried', await p.evaluate(() => tmHas('humming_top')));
  // ---------------- D: the water feed
  await t.spot('gap3'); await t.idle(); want('D the channel fills the picture', await p.evaluate(() => !$('tamjob').hidden && TAM.job.kind === 'water'));
  await t.k('tray1'); await t.k('tray3'); await t.press('Let the water run'); await sleep(300);
  want('D a short try: the water spills into the gap that is left (a miss)', /spills over the end/.test(await t.last()) && await p.evaluate(() => TM().w.miss === 1), await t.last()); await t.shot('D_short');
  want('D after one miss, Show me is offered', (await t.btns()).indexOf('Show me') >= 0, await t.btns());
  await t.k('tray2'); await t.press('Let the water run'); await sleep(300);
  want('D a long try: the last piece will not drop in', /will not drop in/.test(await t.last()), await t.last()); await sleep(1900);
  want('D after the second miss: the example done together (the spout)', await p.evaluate(() => TAM.job.kind === 'waterHelp'));
  await t.press('Count'); await sleep(2600); want('D the game counts three quarters', /three quarters of a metre/.test(await t.last()), await t.last());
  await t.k('sp2'); want('D the child cannot skip the step done together', /quarter piece/.test(await t.last()), await t.last());
  await t.k('sp1'); await t.k('sp2'); want('D the child finishes it: a half is two quarters', /A half is the same as two quarters/.test(await t.last()), await t.last()); await t.shot('D_example');
  await t.press('Back to the channel'); await sleep(300); want('D back to the job, the pieces lifted out', await p.evaluate(() => TAM.job.kind === 'water' && TM().w.laid.length === 0 && TM().w.miss === 0));
  await t.k('tray2'); await t.k('tray3'); await t.press('Let the water run'); await sleep(300);
  want('D ½ and ¾ fit: the water runs on', await p.evaluate(() => TM().w.done) && /drop into place/.test(await t.last()), await t.last()); await t.shot('D_fit');
  await t.press('Back'); await sleep(300); want('D the short piece is left in the Bag', await p.evaluate(() => tmHas('piece_q') && !tmHas('pieces')));
  // ---------------- E: the bridge
  await t.spot('toTC06'); await t.idle(); want('E to the Bridge landing', (await t.st()).room === 'tc06');
  await t.spot('gate'); await t.idle(); want('E the gate is shut', (await t.st()).room === 'tc06');
  await t.spot('lever'); await t.idle(); want('E the bridge fills the picture', await p.evaluate(() => TAM.job && TAM.job.kind === 'bridge'));
  const peg = async m => { await p.evaluate(m => { $('tmbp').value = m; $('tmbp').onchange(); $('tmbgo').click(); }, m); await t.idle(); await sleep(200); };
  await peg(12); want('E minute 12: the near arm home, the far arm halfway (a miss)', /near arm is home\. The far arm has gone halfway round/.test(await t.last()) && await p.evaluate(() => TM().b.miss === 1), await t.last()); await t.shot('E_12');
  await t.press('Lift the peg'); await peg(48); want('E minute 48: both home, the gate stays shut, no miss', /smaller minute/.test(await t.last()) && await p.evaluate(() => TM().b.miss === 1), await t.last());
  await t.press('Lift the peg'); await peg(14); want('E minute 14: the near arm 2 past, the far arm 2 short', /near arm is 2 notches past its mark\. The far arm is 2 notches short/.test(await t.last()), await t.last()); await sleep(2500);
  want('E after the second miss: the model bridge (4 and 6)', await p.evaluate(() => TAM.job.kind === 'bridgeHelp') && /4 and 6/.test(await t.all()));
  await t.press('Next'); await sleep(200); await t.press('8'); await t.press('12'); await sleep(200); await t.press('24'); want('E 24 is not the first meeting on the model', /meet before that/.test(await t.last()), await t.last());
  await t.press('12'); want('E the child finds 12', /12 is in both lists/.test(await t.last()), await t.last()); await t.shot('E_model');
  await t.press('Back to the bridge'); await sleep(300); want('E a fresh pair on the real bridge: 6 and 9', await p.evaluate(() => TM().b.pair === 1) && /6 notches, and the far arm 9/.test(await t.last()), await t.last());
  await peg(18); want('E minute 18: the gate rises', /gate rises/.test(await t.last()), await t.last()); await t.shot('E_18');
  await t.press('Lock the bridge'); await sleep(300); want('E the bridge is locked', await p.evaluate(() => TM().b.locked && !TAM.job));
  await t.spot('gate'); await t.idle(); await sleep(300); want('E over the bridge to the Keeper\'s ledge', (await t.st()).room === 'tc07', await t.st());
  // ---------------- F: the far ledge
  await t.spot('great_lantern'); await t.idle(); await t.press('Hum'); await sleep(400); want('F the great lantern lit (TC07b)', await p.evaluate(() => TAM.api.roomEls.tc07.querySelector('.bg').getAttribute('src').indexOf('tm_tc07b') >= 0));
  await t.spot('face_down_tile'); await t.idle(); await t.press('Turn the tile over'); await sleep(300); want('F the tile turned over: the curl, a small three-fingered hand, a jar', /three-fingered handprint/.test(await t.last()) && await p.evaluate(() => !$('tamjob').hidden));
  await t.shot('F_tile'); await t.press('Back'); await sleep(200);
  await t.spot('toTC08'); await t.idle(); want('F the watch steps', (await t.st()).room === 'tc08'); await t.spot('map_frame'); await t.idle(); want('F the map frame opens its panes (135)', await p.evaluate(() => TAM.job && TAM.job.kind === 'panes')); await t.press('Leave it'); await sleep(200);
  await t.spot('toTC07'); await t.idle(); await t.spot('toTC09'); await t.idle(); want('F the shutter fills the picture', await p.evaluate(() => TAM.job && TAM.job.kind === 'shutter'));
  await t.press('Watch the shutter'); await t.idle(); want('F watching costs nothing', /Beat 5/.test(await t.last()) && await p.evaluate(() => TM().sh.miss === 0));
  /* [130] the beats first: a way, then its count, then the run */
  const beats = async n => { await p.evaluate(n => { $('tmsb').value = n; $('tmsgo').click(); }, n); await t.idle(); await sleep(200); };
  const noTotal = async () => p.evaluate(() => !/\b(6|4) beats\b/.test($('tamjob').textContent + $('toy').textContent));
  await t.press('Go by the high steps'); await sleep(200);
  want('F130 the high treads picked: the box asks the beats; nothing runs yet', await p.evaluate(() => !!$('tmsb') && TAM.job.ask === 'high' && !TAM.job.busy) && /how many beats/.test(await t.last()), await t.last());
  want('F130 nothing on the screen adds up the beats', await noTotal()); await t.shot('F130_ask_high');
  await beats(8); want('F130 a count too big (8): past the door', /fewer beats than that/.test(await t.last()), await t.last()); await p.evaluate(() => { TM().sh.miss = 0; save(); tmShutterAsk('high'); }); await sleep(200); await beats(4); want('F130 a wrong count (4) on the high treads: no run, short of the door, never the count (a miss)', /more beats than that/.test(await t.last()) && !/\b6\b/.test(await t.last()) && await p.evaluate(() => TM().sh.miss === 1 && !TM().sh.done && TAM.job.ask === 'high'), await t.last()); await t.shot('F130_wrong');
  want('F130 after one miss, Show me is offered at the ask', await p.evaluate(() => !!$('tmsh')));
  await t.press('Leave it'); await sleep(200); await t.spot('shutter_lever'); await t.idle();
  want('F130 left and came back: the same way, the same ask', await p.evaluate(() => TAM.job && TAM.job.ask === 'high' && !!$('tmsb')));
  { const p3 = await ctx.newPage(); await p3.addInitScript(() => { try { const v = localStorage.getItem('gmq-station-sketch-v6'), j = v ? JSON.parse(v) : {}; window.__boot = { len: v ? v.length : 0, t: j.t, mode: j.mode, room: j.room, seen: !!j.seen, tam: !!j.tam, at: Date.now() }; } catch (e) { window.__boot = String(e); } });      /* [135.5] what the store held at document start */ await p3.goto(FILE); for (let i = 0; i < 200; i++) { await sleep(100); if (await p3.evaluate(() => typeof S !== 'undefined' && S && S.mode === 'tamber' && typeof TAM !== 'undefined' && !!TAM.api).catch(() => false)) break; }      /* [135.5] wait for the restore */
    if (!(await p3.evaluate(() => S.mode === 'tamber').catch(() => false))) console.log('   F130 reopen: ' + JSON.stringify(await p3.evaluate(() => { const v = localStorage.getItem('gmq-station-sketch-v6'), j = v ? JSON.parse(v) : {}; return { mode: S.mode, room: S.room, keys: Object.keys(S).length, boot: window.__boot, local: [v && v.length, j.t, j.mode, j.room, j.seen, !!j.tam], roomOk: !!ROOMS[j.room] }; }).catch(e => String(e)))); await p3.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} tmShutterOpen(); }); await sleep(400);
    want('F130 closed the game mid-ask and opened it again: the same ask, the miss kept', await p3.evaluate(() => TAM.job && TAM.job.ask === 'high' && TM().sh.miss === 1)); await p3.close(); }
  await beats(6); want('F130 the right count on the slow way runs; too slow, and no miss', /Your count was right: 6 beats/.test(await t.last()) && await p.evaluate(() => TM().sh.miss === 1 && !TM().sh.done), await t.last()); await t.shot('F130_slow');
  await t.press('Go by the flat slabs'); await sleep(200); await beats(2);
  want('F130 a wrong count (2) on the flat slabs: short of the door (second miss)', /more beats than that/.test(await t.last()) && await p.evaluate(() => TM().sh.miss === 2), await t.last()); await sleep(2700);
  want('F130 after the second miss: the stepping game done together', await p.evaluate(() => TAM.job && TAM.job.kind === 'shutterHelp'));
  await t.press('Watch'); await sleep(3000); await t.k('st0'); await t.k('st1'); await t.k('st2'); await t.press('The flat stones'); await sleep(200); await t.press('Back to the shutter'); await sleep(300);
  want('F130 back to the shutter, misses cleared, choosing again', await p.evaluate(() => TAM.job.kind === 'shutter' && !TAM.job.ask && TM().sh.miss === 0));
  await p.evaluate(() => act('flat')); await sleep(200); want('F130 typed "flat" picks the flat slabs', await p.evaluate(() => TAM.job.ask === 'flat'));
  await p.evaluate(() => act('4')); await t.idle(); await sleep(300);
  want('F130 typed 4: the right count, the run, through at beat 4', /Beat 4: you duck under/.test(await t.last()) && await p.evaluate(() => TM().sh.done), await t.last()); await t.shot('F130_through');
  await t.press('Into the Cold Store'); await t.idle(); want('F into the Cold Store', (await t.st()).room === 'tc09'); want('F the shutter held open behind (TC07c)', await p.evaluate(() => TAM.api.ROOMS.tc07.alt.dark === 'tm_tc07c'));
  // ---------------- G: the lift
  await t.spot('weight_rack'); await t.idle(); await t.press('Take the stones'); await sleep(200); want('G the nine stones carried', await p.evaluate(() => TM().l.bag.length === 9));
  await t.spot('post'); await t.idle(); want('G the share balance fills the picture', await p.evaluate(() => TAM.job && TAM.job.kind === 'balance'));
  await t.k('pool0'); await t.k('pool3'); want('G 16 and 4 level the beam: you weigh as much', /hangs level/.test(await t.last()), await t.last()); await t.shot('G_balance');
  await t.press('Step out'); await sleep(200);
  await t.spot('toTC10'); await t.idle(); want('G to the Lift Well', (await t.st()).room === 'tc10');
  await t.spot('dial'); await t.idle(); want('G the lift fills the picture', await p.evaluate(() => TAM.job && TAM.job.kind === 'lift'));
  const mv = async (from, i, to) => { await t.k(from + i); await t.k('z' + to); };
  await mv('bag', 0, 'bin'); await mv('bag', 2, 'bin'); await t.press('Let go of the brake'); await sleep(200); want('G a bin of 24: the platform rushes up', await p.evaluate(() => TM().l.up));
  await t.press('Step aboard and ride down'); await sleep(200); want('G carrying 30 more: too light, the brake holds (a miss)', /too light/.test(await t.last()) && await p.evaluate(() => TM().l.miss === 1), await t.last());
  await t.press('Pull the reset rope'); await sleep(200); want('G the reset rope: the bin comes back up', await p.evaluate(() => !TM().l.up));
  await mv('bin', 2, 'bag'); await mv('bag', 1, 'bin'); await mv('bag', 3, 'bin');      /* bin 16 + 16 + 4 */
  for (const i of [2, 5, 6, 7, 8]) await mv('bag', i, 'floor');      /* carry one 4 */
  want('G bin 36, carrying 4', await p.evaluate(() => tmSum(TM().l.bin) === 36 && tmSum(TM().l.bag) === 4), await p.evaluate(() => TM().l));
  await t.press('Let go of the brake'); await sleep(200); await t.press('Step aboard and ride down'); await t.idle(); await sleep(300);
  want('G the needle straight up: down to the Deep Store', (await t.st()).room === 'tc11', await t.st()); await t.shot('G_deep');
  await t.spot('holder'); await t.idle(); await t.press('Take the plug'); await sleep(200); want('G the warm plug carried', await p.evaluate(() => tmHas('insert')));
  await t.spot('landing11'); await t.idle(); await t.press('Ride up'); await sleep(300); want('G up with the plug and the 4 still carried: too light (a miss)', /too light/.test(await t.last()), await t.last()); await sleep(2200);
  want('G after the second miss: the share balance done together', await p.evaluate(() => TAM.job.kind === 'liftHelp')); await sleep(1200);
  await t.k('a7'); want('G the step done together comes first', /tap the 2/.test(await t.last()), await t.last());
  await t.k('a5'); await t.k('a4'); await sleep(1000); await t.k('a7'); want('G the child levels the jar with the 1', /Level!/.test(await t.last()), await t.last());
  await t.k('a4'); await t.k('a6'); await t.k('a8'); want('G the jar swapped for stones as heavy: still level', /stays level/.test(await t.last()), await t.last()); await t.shot('G_swap');
  await t.press('Back to the lift'); await sleep(300); await mv('bag', 4, 'shelf'); want('G stones worth 4 left on the shelf', await p.evaluate(() => tmSum(TM().l.shelf) === 4));
  await t.press('Ride up'); await t.idle(); await sleep(300); want('G up the well with the plug', (await t.st()).room === 'tc10' && await p.evaluate(() => tmHas('insert')), await t.st());
  await t.spot('toTC09'); await t.idle(); await t.spot('toTC12'); await t.idle(); want('G the frosted door is shut', (await t.st()).room === 'tc09');
  await t.spot('socket'); await t.idle(); await t.press('Try something from your Bag'); await sleep(200);
  want('G the bag never names the right thing first; Never mind is there', (await t.btns()).indexOf('Never mind') >= 0, await t.btns());
  await t.press('Humming top'); await sleep(200); want('G a wrong thing does not fit', /does not fit/.test(await t.last()), await t.last());
  await t.spot('socket'); await t.idle(); await t.press('Try something from your Bag'); await sleep(200); await t.press('Warm plug'); await sleep(300);
  want('G the plug in the socket: the frost melts, the door opens (TC09b)', await p.evaluate(() => TM().f.insertIn && TAM.api.roomEls.tc09.querySelector('.bg').getAttribute('src').indexOf('tm_tc09b') >= 0));
  // ---------------- H: the escape
  await t.spot('toTC12'); await t.idle(); want('H the service passage', (await t.st()).room === 'tc12');
  await t.spot('bar'); await t.idle(); await t.press('Lift the bar'); await sleep(300); await t.spot('toTC05'); await t.idle(); want('H the side door opens to the listening nook', (await t.st()).room === 'tc05');
  await t.spot('toTC12'); await t.idle(); want('H and back', (await t.st()).room === 'tc12');
  await t.spot('locker'); await t.idle(); want('H [135.3] before the hatch, the locker stays frosted shut', /frosted shut/.test(await t.last()) && !(await t.btns()).length);
  await t.spot('hatch_opening'); await t.idle(); await t.press('Push the hatch'); await sleep(300);
  want('H [135.3, 135.7] the hatch opens; its light falls on the locker, its frost runs; Look at the locker and Climb out offered', /falls across the narrow stone locker/.test(await t.last()) && /frost runs/.test(await t.last()) && (await t.btns()).join() === 'Look at the locker,Climb out', [await t.last(), await t.btns()]);
  want('H [135.7] the picture shows the light on the locker, and its frost running', await p.evaluate(() => { const m = TAM.api.roomEls.tc12.querySelector('svg.tmmarks'); return !!m && /ffd27a/.test(m.innerHTML) && /bfe6ff/.test(m.innerHTML); }));
  await p.evaluate(() => closeToy()); await t.spot('locker'); await t.idle(); await t.press('Open the locker'); await sleep(300);
  want('H [135.3] the locker opens: a Tamber keepsake card, no battle numbers, given once', await p.evaluate(() => { const c = S.cards.filter(x => x && x.id === 'TM-KEEPERS'); return c.length === 1 && c[0].keep === 1 && /Long Night/.test(c[0].tx); }) && /You keep it/.test(await t.last()), await t.last());
  { await p.evaluate(() => { const c = S.cards.find(x => x.id === 'TM-KEEPERS'); GMQCards.show(CARDS_HOST, c, c.why, () => {}); }); await sleep(900);
    const kv = await p.evaluate(() => { const w = document.querySelector('.gmqc-words'), f = document.querySelector('.gmqc-face svg'); return { w: w && w.textContent, keep: !!(f && f.dataset.keep), from: f && /Tamber/.test(f.textContent) }; });
    want('H [135.5] the card read: its own face and "What it is", drawn from outside GMQ CARDS', kv.keep && kv.from && /A keepsake card from Tamber/.test(kv.w) && /What it is/.test(kv.w) && !/What it does/.test(kv.w), kv); await p.evaluate(() => { try { GMQCards.close(); } catch (e) {} closeToy(); }); await sleep(300); }
  await p.evaluate(() => tmCardGive()); want('H [135.3] the card is never given twice', await p.evaluate(() => S.cards.filter(x => x && x.id === 'TM-KEEPERS').length === 1));
  await t.spot('locker'); await t.idle(); want('H [135.3] the locker is empty after', /empty now/.test(await t.last()));
  await t.spot('hatch_opening'); await t.idle(); await t.press('Climb out'); await sleep(600);
  want('H out at the knoll, the escape told', (await t.st()).room === 'ts10' && /out of the Night Hall/.test(await t.all()), await t.st()); await t.shot('H_out');
  want('H the knoll shows open (TS10x)', await p.evaluate(() => TAM.api.roomEls.ts10.querySelector('.bg').getAttribute('src').indexOf('tm_ts10x') >= 0));
  await t.spot('toTC12'); await t.idle(); await sleep(300); want('H the knoll is a way back in', (await t.st()).room === 'tc12', await t.st());
  // ---------------- I: close and reopen; typed words
  const saved = await p.evaluate(() => { save(); return JSON.stringify({ r: TM().room, f: TM().f, b: TM().b.locked, bag: TM().bag }); });
  { const tNow = await p.evaluate(() => S.t); want('I the newest save (its own time) is in the store before the game is opened again (seen from a second page)', await storeNewer(ctx, tNow)); }
  const p2 = await ctx.newPage(); const errs2 = []; p2.on('pageerror', e => errs2.push(e.message)); await p2.addInitScript(() => { try { const v = localStorage.getItem('gmq-station-sketch-v6'), j = v ? JSON.parse(v) : {}; window.__boot = { len: v ? v.length : 0, t: j.t, mode: j.mode, room: j.room, seen: !!j.seen, tam: !!j.tam, at: Date.now() }; } catch (e) { window.__boot = String(e); } });      /* [135.5] what the store held at document start */ await p2.goto(FILE);
  for (let i = 0; i < 200; i++) { await sleep(100); if (await p2.evaluate(() => typeof S !== 'undefined' && S && S.mode === 'tamber' && typeof TAM !== 'undefined' && !!TAM.api).catch(() => false)) break; }      /* [135.5] wait for the restore (up to 20 s), not a fixed time */
  const why = async (q, tag) => console.log('   ' + tag + ': ' + JSON.stringify(await q.evaluate(k => { const st = n => { try { const v = window[n].getItem(k); const j = v ? JSON.parse(v) : null; return { len: v ? v.length : 0, t: j && j.t, mode: j && j.mode, room: j && j.room, seen: j && j.seen, tam: !!(j && j.tam) }; } catch (e) { return String(e); } };
    return { mode: S.mode, room: S.room, keys: Object.keys(S).length, t: S.t, roomOk: !!ROOMS[S.room], boot: window.__boot, local: st('localStorage'), session: st('sessionStorage') }; }, 'gmq-station-sketch-v6').catch(e => String(e))));
  const back = await p2.evaluate(() => JSON.stringify({ r: TM().room, f: TM().f, b: TM().b.locked, bag: TM().bag }));
  if (back !== saved) { await why(p2, 'I reopened page'); await why(p, 'I first page'); }
  want('I closed and opened again: the same screen and story', back === saved, [saved, back]);
  want('I it shows Tamber again', await p2.evaluate(() => S.mode === 'tamber' && !$('tallyview').hidden && $('tallyview').dataset.mode === 'tamber'));
  want('I reopened with no page errors', !errs2.length, errs2.join(' | '));
  await p.evaluate(() => { closeToy(); const R = TAM.api.ROOMS.tc03; TAM.api.place('tc03', R.start.x, R.start.y); act('look under mat'); });
  want('I typed look under: the visible-things list answers', /humming top/.test(await t.last()), await t.last());
  await p.evaluate(() => act('go west')); await t.idle(); await sleep(300); want('I go west: through the left way', (await t.st()).room === 'tc02', await t.st());
  want('I [135.3] the Go words are the screen\'s ways out; the typing box\'s example is Tamber\'s', await p.evaluate(() => JSON.stringify(dirWords()) === JSON.stringify(['left', 'right', 'down']) && /look under/.test($('cmd').placeholder)), await p.evaluate(() => [dirWords(), $('cmd').placeholder]));
  await p.evaluate(() => { const b = [...document.querySelectorAll('#dirs button')].find(x => x.textContent === 'down'); if (b) b.click(); }); await t.idle(); await sleep(300); want('I [135.3] the down button goes down (the Sledge bay)', (await t.st()).room === 'tc04', await t.st());
  await t.place('ts01'); await p.evaluate(() => act('fly')); await sleep(300); want('I fly from the surface: back in Galaxy Metrica', await p.evaluate(() => S.mode === 'space' && S.at === 'metrica' && $('tallyview').hidden));
  await p.evaluate(() => act('land tamber')); await sleep(800); want('I land tamber from Galaxy Metrica', await p.evaluate(() => S.mode === 'tamber' && TM().room === 'ts01'));
  // ---------------- K [130.1]: what the words name is drawn; water runs once mended; the stones on a phone
  const marks = async r => { await t.place(r); await t.idle(); await sleep(300); return p.evaluate(r => { const sv = TAM.api.roomEls[r].querySelector('svg.tmmarks'); return sv ? { html: sv.innerHTML, n: sv.children.length } : null; }, r); };
  { const m2 = await marks('tc02'); want('K the Lantern Wall: a sign above each column', m2 && (m2.html.match(/<path d="M[^"]*" fill="none" stroke="#3a2616"/g) || []).length >= 2 && m2.n >= 9, m2 && m2.n);
    const m8 = await marks('tc08'); want('K the sealed door: a print with four fingers at its centre', m8 && (m8.html.match(/<line /g) || []).length === 4, m8 && m8.html.slice(0, 200));
    await p.evaluate(() => act('look at print')); want('K typed "look at print" at the sealed door', /four fingers/.test(await t.last()), await t.last());
    const m4 = await marks('ts04'); want('K the great cradle\'s rim: four fingers; the plaque: a curl', m4 && (m4.html.match(/<line /g) || []).length === 4 && /<path d="M18[67]\d/.test(m4.html), m4 && m4.html.slice(0, 120));
    await p.evaluate(() => act('look at sign')); want('K typed "look at sign" at the Upper cradles: a curl', /a curl/.test(await t.last()), await t.last());
    const m7 = await marks('tc07'); want('K the watch tiles: signs, the empty slot, two small prints with a jar', m7 && (m7.html.match(/<ellipse /g) || []).length === 2 && /<rect x="463"/.test(m7.html), m7 && m7.n);
    const m9 = await marks('tc09'); want('K the Cold Store: a sign on each shelf section', m9 && m9.n >= 4);
    for (const r of ['tc03', 'ts03', 'ts05']) { const m = await marks(r); want(`K ${r}: signs drawn on the blank plaques or tags`, m && m.n >= 1); }
    await p.evaluate(() => { TM().w.done = false; }); const dry = await marks('tc03'); await p.evaluate(() => { TM().w.done = true; save(); }); await t.place('tc06'); await t.idle(); const wet = await marks('tc03');
    want('K the mended channel: no water drawn before, water after', dry && !/5fb6e8/.test(dry.html) && wet && /5fb6e8/.test(wet.html));
    await p.evaluate(() => act('look in channel')); want('K typed "look in channel" once mended: water all the way', /all the way/.test(await t.last()), await t.last());
    const w6 = await marks('tc06'); want('K the bridge landing: water in the channel to the flap', w6 && /4aa8e0/.test(w6.html));
    await t.place('tc02'); await t.spot('curl_lantern'); await t.idle(); want('K the curl lantern opens close up, its print drawn (three fingers)', await p.evaluate(() => !$('tamjob').hidden && ($('tamjob').innerHTML.match(/<line /g) || []).length === 3) && /three-fingered print/.test(await t.last()), await t.last());
    await t.press('Back'); await sleep(200); }
  { const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }), q = await c2.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(800);
    await q.evaluate(() => { skipIntro(); goTamber(); }); await sleep(1500);
    await q.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); const P = TM(); P.bag = ['stones']; P.l.bag = [0, 1, 2, 3, 4, 5, 6, 7, 8]; P.l.rack = []; const R = TAM.api.ROOMS.tc10; TAM.api.place('tc10', R.start.x, R.start.y); tmLiftOpen(); }); await sleep(900);
    const pad = await q.evaluate(() => [...document.querySelectorAll('#toy [data-pk]')].map(b => { const r = b.getBoundingClientRect(); return [b.dataset.pk, r.width, r.height]; }));
    want('K phone: every stone and every place to put it is a button at least 44 px', pad.length === 12 && pad.every(x => x[1] >= 44 && x[2] >= 44), pad);
    await q.evaluate(() => { document.querySelector('#toy [data-pk="bag2"]').click(); }); await q.evaluate(() => { document.querySelector('#toy [data-pk="zbin"]').click(); }); await sleep(200);
    want('K phone: a stone button, then "Into the bin", puts the stone in the bin', await q.evaluate(() => JSON.stringify(TM().l.bin) === '[2]'));
    await c2.close();
    const c3 = await b.newContext({ viewport: { width: 1180, height: 745 } }), q3 = await c3.newPage(); await q3.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q3.goto(FILE); await sleep(800);
    await q3.evaluate(() => { skipIntro(); goTamber(); }); await sleep(1500); await q3.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); const P = TM(); P.bag = ['stones']; P.l.bag = [0, 1]; P.l.rack = []; const R = TAM.api.ROOMS.tc10; TAM.api.place('tc10', R.start.x, R.start.y); tmLiftOpen(); }); await sleep(900);
    want('K iPad: no stone buttons on the desk (the picture is big enough)', await q3.evaluate(() => !document.querySelector('#toy .tmpad'))); await c3.close(); }
  // ---------------- L [135]: part 2, the surface quests and the map panes
  { await p.evaluate(() => { const P = TM(); P.bag = P.bag.filter(k => ['spare_lantern', 'lantern_full', 'grains'].indexOf(k) < 0); ['lanternSeen', 'lanternHalf', 'lanternFull', 'cradleK', 'ilvoGift', 'ilvoMet', 'fesskMoved', 'fesskBrushed'].forEach(k => delete P.f[k]); delete P.pn; save(); });
    await t.place('ts07'); await t.spot('ilvo'); await t.idle(); await t.press('Talk to the dish creature'); await sleep(200); want('[144] Ilvo says its name in its first words', /"I am Ilvo\./.test(await t.last()), await t.last());
    want('L Ilvo asks about noon, and waits; the Bag is offered, never the thing named', /is noon very loud/.test(await t.last()) && (await t.btns()).indexOf('Try something from your Bag') >= 0, await t.btns());
    await t.place('ts03'); await t.spot('rest_stone'); await t.idle(); await t.press('Look behind the stone'); await sleep(300); await t.spot('spare_lantern'); await t.idle(); await t.press('Take the lantern'); await sleep(200);
    await t.place('ts07'); await t.spot('ilvo'); await t.idle(); await t.press('Talk to Ilvo'); await sleep(200); await t.press('Try something from your Bag'); await sleep(200); await t.press('Dark lantern'); await sleep(200);
    want('L the dark lantern: "Dark. I know dark well"', /I know dark well/.test(await t.last()), await t.last());
    await t.place('ts03'); await t.spot('working_cradle'); await t.idle(); await t.press('Set the lantern in the cradle'); await sleep(300);
    want('L the cradle fills the picture (TU7), the rod\'s shadow long', await p.evaluate(() => TAM.job && TAM.job.kind === 'cradle' && !$('tamjob').hidden));
    want('L [135.2] turned away from the sun, frost creeps into the hollow', await p.evaluate(() => /eef6ff/.test($('tamjob').innerHTML)));
    await t.shot('L_cradle_start'); for (let i = 0; i < 5; i++) { await t.press('Turn it ↻'); await sleep(120); }
    want('L not yet facing the sun: the lantern stays dark', await p.evaluate(() => !TM().f.lanternHalf));
    await t.press('Turn it ↻'); await sleep(1800); want('L facing the sun: the shadow shrinks, the lantern glows (half)', await p.evaluate(() => TM().f.lanternHalf) && /drinks in the light/.test(await t.last()), await t.last());
    want('L [135.2] facing the sun, no frost', await p.evaluate(() => !/eef6ff/.test($('tamjob').innerHTML)));
    await t.press('Hum'); await sleep(300); want('L a hum: the lantern full', await p.evaluate(() => TM().f.lanternFull)); await t.shot('L_cradle_full');
    await t.press('Take the lantern out'); await sleep(200); want('L the glowing lantern carried', await p.evaluate(() => tmHas('lantern_full') && !tmHas('spare_lantern')));
    await t.place('ts07'); await t.spot('ilvo'); await t.idle(); await t.press('Talk to Ilvo'); await sleep(200); await t.press('Try something from your Bag'); await sleep(200); await t.press('Glowing lantern'); await sleep(400);
    let memory = await t.last(); for (let i = 0; i < 3 && (await t.btns()).indexOf('Ilvo goes on') >= 0; i++) { await t.press('Ilvo goes on'); await sleep(150); memory += ' ' + await t.last(); } want('L Ilvo: a little of noon, then its memory of the Oshari going into the hill; nothing after that dusk', /a little of noon/.test(memory) && /Oshari/.test(memory) && /share their light through the Long Night/.test(memory) && /That is all I know/.test(memory), memory);
    want('L Ilvo never goes to noon, never knows the Oshari\'s fate', !/(took|takes|go|went) to noon|they died|never came|came back|were lost/i.test(memory), memory);
    want('L Ilvo holds the lantern now (its picture changes)', await p.evaluate(() => getComputedStyle(TAM.api.roomEls.ts07.querySelector('[data-prop="ilvoLantern"]')).display !== 'none' && getComputedStyle(TAM.api.roomEls.ts07.querySelector('[data-prop="ilvo"]')).display === 'none')); await t.shot('L_ilvo');
    await t.spot('ilvoLantern'); await t.idle(); await t.press('Listen to Ilvo'); await sleep(150); want('L talking again: the memory again', /One dusk, long ago/.test(await t.last()));
    // Fessk
    await t.place('ts05'); await t.spot('fessk'); await t.idle(); await t.press('Talk to the grains'); await sleep(200);
    want('L Fessk: "we", its name, and its want', /We are Fessk\./.test(await t.last()) && /We want a hole that the wind forgets/.test(await t.last()), await t.last());
    await t.press('Hold out your hand'); await sleep(200); want('L a few grains carried', await p.evaluate(() => tmHas('grains')));
    const setHere = async (r, x, y) => { await t.place(r, x, y); await t.idle(); await p.evaluate(() => tmBagItem('grains')); await sleep(150); await t.press('Set the grains down here'); await sleep(200); return t.last(); };
    want('L the Frost Combs: too cold', /Too cold/.test(await setHere('ts07')));
    want('L by the houses: the singing shakes them', /Singing/.test(await setHere('ts05')));
    want('L at the Breathing Stone: pulled down', /pulls us down/.test(await setHere('ts11')));
    want('L on the open bank by the alcove: the wind', /wind finds us/.test(await setHere('ts08', 600, 860)));
    want('L the grains still carried after every wrong place', await p.evaluate(() => tmHas('grains') && !TM().f.fesskMoved));
    await t.spot('alcove'); await t.idle(); await t.press('Set the grains down here'); await sleep(400);
    want('L the alcove: here; the rest come; the dome sings', /The wind forgets here/.test(await t.last()) && await p.evaluate(() => TM().f.fesskMoved && !tmHas('grains')), await t.last());
    want('L Fessk settled in the alcove, and the cadet beside it, not in front', await p.evaluate(() => { const d = TAM.api.roomEls.ts08.querySelector('[data-prop="fesskSettled"]'); return getComputedStyle(d).display !== 'none' && TM().x < 1600; }), await p.evaluate(() => TM().x)); await t.shot('L_fessk_settled');
    await p.evaluate(() => { window.__tones = []; const o = window.beep; window.beep = function (f) { window.__tones.push(f); return o.apply(this, arguments); }; }); await t.place('ts04'); await t.idle(); await t.spot('toTS03'); await t.idle(); await t.spot('toTS02'); await t.idle(); await t.spot('toTS05'); await t.idle(); await sleep(400);
    want('L [135.2] arriving at the houses: their chord, four notes once the dome sings', await p.evaluate(() => [110, 138.6, 164.8, 220].every(f => window.__tones.indexOf(f) >= 0)), await p.evaluate(() => window.__tones));
    await t.place('ts05'); await sleep(300); want('L the Humming Houses: the dome clear (TS05b), Fessk gone from it', await p.evaluate(() => TAM.api.roomEls.ts05.querySelector('.bg').getAttribute('src').indexOf('tm_ts05b') >= 0 && getComputedStyle(TAM.api.roomEls.ts05.querySelector('[data-prop="fessk"]')).display === 'none'));
    await p.evaluate(() => act('look at silent dome')); want('L the silent dome\'s line follows', /sings again/.test(await t.last()), await t.last());
    // brushing first: recoverable
    await p.evaluate(() => { const f = TM().f; delete f.fesskMoved; save(); }); await t.place('ts05'); await t.spot('red_dust'); await t.idle(); await t.press('Brush the dust'); await sleep(300);
    want('L brushing first scatters them to a pile; the quest goes on', await p.evaluate(() => TM().f.fesskBrushed && getComputedStyle(TAM.api.roomEls.ts05.querySelector('[data-prop="fesskScatter"]')).display !== 'none') && /Cold ground/.test(await t.last()));
    await t.spot('fesskScatter'); await t.idle(); await t.press('Talk to the grains'); await sleep(200); want('L the scattered pile still asks, and gives a few', (await t.btns()).indexOf('Hold out your hand') >= 0, await t.btns());
    await p.evaluate(() => closeToy());
    // the map panes [135.1: 8 by 4 square cells, two 4 by 4 square panes, one 8 by 2 long pane (Proposal)]
    await t.place('tc08'); await t.spot('map_frame'); await t.idle(); want('L the map frame fills the picture (TU6)', await p.evaluate(() => TAM.job && TAM.job.kind === 'panes'));
    await t.k('t0'); want('L a picked pane shows at its true size, away from the frame\'s squares', await p.evaluate(() => { const g = document.getElementById('tmghost'), r = g && g.querySelector('rect'); return !!r && +r.getAttribute('width') === 4 * TMPN.cw && TAM.job.gx !== TMPN.x0 + 2 * TMPN.cw; }));
    await t.shot('L_panes_ghost'); await t.press('Turn the pane'); want('L turning a square: it looks just the same', /looks just the same/.test(await t.last()), await t.last()); await t.k('t0');
    await t.k('t2'); await t.k('c0_0'); await t.k('t0'); await t.k('c0_2');
    want('L the 8 by 2 pane, then a square: a miss; the line is true: as much glass as the space left, one long thin strip', /as much glass as the space that is left, but it will not fit\. The space left is one long, thin strip\./.test(await t.last()) && await p.evaluate(() => TM().pn.miss === 1), await t.last()); await t.shot('L_panes_miss');
    want('L Show me offered after the miss', (await t.btns()).indexOf('Show me') >= 0);
    await t.k('c1_2'); await sleep(2100); want('L a second miss: the small frame done together', await p.evaluate(() => TAM.job.kind === 'panesHelp'));
    await t.k('sq'); await sleep(100); await t.press('Now the long one'); await sleep(100); await t.k('sq2'); want('L the square will not go: the shape matters', /The shape matters/.test(await t.last()), await t.last());
    await t.k('long2'); want('L the child finishes it: a second long pane fills the strip', /The little frame is full/.test(await t.last()), await t.last()); await t.shot('L_panes_help');
    await t.press('Back to the keeper\'s map'); await sleep(200); want('L back to the map, the panes lifted out', await p.evaluate(() => TAM.job.kind === 'panes' && TM().pn.placed.length === 0 && TM().pn.miss === 0));
    const space = await p.evaluate(() => { const out = []; for (let a = 0; a < 3; a++) for (const ta of [0, 1]) { const d = TMPN.panes[a], o = ta ? [d[1], d[0]] : d; for (let x = 0; x < TMPN.W; x++) for (let y = 0; y < TMPN.H; y++) { if (!tmPaneFits([], o[0], o[1], x, y)) continue; const pl = [{ id: a, x, y, w: o[0], h: o[1] }];
        for (let b = 0; b < 3; b++) { if (b === a) continue; const e = TMPN.panes[b]; if (tmPaneAnywhere(pl, e[0], e[1])) continue; const left = TMPN.W * TMPN.H - o[0] * o[1]; out.push([a, x, y, ta, b, left === e[0] * e[1], tmPaneSpace(pl), o[0], o[1]]); } } } return out; });
    want(`L every miss the rules allow (${space.length}): the pane tried has as much glass as the space left`, space.length > 0 && space.every(q => q[5]), space.filter(q => !q[5]));
    want('L every miss: the words say the true shape of the space left', space.every(q => { const w = q[7], h = q[8]; const exp = w === 8 ? (q[2] === 0 || q[2] + h === 4 ? /one long, thin strip/ : /one above and one below/) : (q[1] === 0 || q[1] + w === 8 ? /square/ : /one on each side/); return exp.test(q[6]); }), space.map(q => q.join(' ')).slice(0, 6));
    await t.k('t0'); await t.k('c0_0'); await t.k('t1'); await t.k('c4_0');
    want('L the two square panes fill it: the map lights, and shows the mark under the bench', await p.evaluate(() => TM().pn.lit) && /under its bench/.test(await t.last()), await t.last()); await t.shot('L_panes_lit');
    await t.press('Back'); await sleep(200); }
  // ---------------- M [135.1]: every line the play showed fits the words box under the picture, at both iPad sizes
  { const said = [...new Set(await p.evaluate(() => window.__said))].filter(x => x && x.length > 20);
    for (const [nm, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180]]) { const c = await b.newContext({ viewport: { width: w, height: h } }), q = await c.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(800);
      await q.evaluate(() => { skipIntro(); goTamber(); }); await sleep(1400);
      const tall = await q.evaluate(list => { try { while (READ.open) readOk(true); } catch (e) {} READ.on = false; closeToy(); const out = []; list.forEach(x => { say(x); const L = $('log'), nw = L.querySelector('.new'); if (nw && nw.offsetHeight > L.parentNode.clientHeight + 1) out.push([Math.round(nw.offsetHeight), L.parentNode.clientHeight, x.slice(0, 70)]); }); return out; }, said);
      want(`M ${nm}: all ${said.length} lines fit the words box`, !tall.length, tall.slice(0, 8)); await c.close(); } }
  // ---------------- N [135.4]: Tamber writes to the teacher's record (S.log), one row for each puzzle done, and the Mission report shows it
  { const R = await p.evaluate(() => { const rows = S.log.filter(l => l && /^Tamber: /.test(l.what)), rec = JSON.parse(JSON.stringify(S.tam.rec || {}));
      const whats = rows.map(l => l.what), bc = gmqBattleCount(S, 0), bad = rows.filter(l => !l.skill || !l.result || !/^done/.test(l.result));
      const out = { rows: rows.map(l => l.what + ' | ' + l.result), n: rows.length, uniq: new Set(whats).size === whats.length, bad: bad.length, started: S.log.some(l => l && /started/.test(l.result || '')), rec };
      showEnding(); out.rep = $('report').textContent; $('report').hidden = true;
      const keep = JSON.stringify(S.tam.rec.cradle || null); S.tam.rec.cradle = { start: 1, miss: 2, help: 1, done: 0 }; showEnding(); out.open = $('report').textContent; out.openLog = S.log.some(l => l && /not done/.test(l.result || '')); $('report').hidden = true;
      if (keep === 'null') delete S.tam.rec.cradle; else S.tam.rec.cradle = JSON.parse(keep);
      const logKeep = S.log.slice(), recKeep = JSON.stringify(S.tam.rec); const fk = JSON.stringify([S.tam.f.fesskMoved, S.tam.f.fesskBrushed]); S.tam.f.fesskMoved = true;      /* section L later resets Fessk for its brush path: the old save had it settled */
      S.log = S.log.filter(l => !/^Tamber: /.test(l.what)); S.tam.rec = {}; tmRecCatchUp(); [S.tam.f.fesskMoved, S.tam.f.fesskBrushed] = JSON.parse(fk);
      out.catchUp = S.log.filter(l => /^Tamber: /.test(l.what)).map(l => l.what + ' | ' + l.result); S.log = logKeep; S.tam.rec = JSON.parse(recKeep); save();
      return out; });
    console.log('   N rows: ' + R.rows.join(' || '));
    want('N the channel: one row, done on try 3 with help shown once', R.rows.some(r => /^Tamber: the broken channel \| done on try 3, help shown once; 2 pieces$/.test(r)), R.rows);
    want('N the bridge: done on try 3, the minute and the notches written', R.rows.some(r => /^Tamber: the turning bridge \| done on try 3, help shown once; the peg in minute 18, arms of 6 and 9 notches$/.test(r)), R.rows);
    want('N the shutter: the way and the beats written, counted first', R.rows.some(r => /^Tamber: the falling shutter \| done on try \d, help shown once; the flat slabs, 4 beats, counted first$/.test(r)), R.rows);
    want('N the lift: the weight written', R.rows.some(r => /^Tamber: the counterweight lift \| done on try \d, (no help|help shown once); the bin as heavy as the platform side: \d+$/.test(r)), R.rows);
    want('N the map panes: a row', R.rows.some(r => /^Tamber: the keeper's map \| done on try \d/.test(r)), R.rows);
    want('N every row has what, skill and a result; each what once', !R.bad && R.uniq);
    want('N no "started" row in S.log (the battle rule counts every what)', !R.started && !R.openLog);
    want('N the Mission report shows Tamber', /Tamber: the broken channel/.test(R.rep) && /Tamber: the turning bridge/.test(R.rep));
    want('N the Mission report lists a puzzle started and not done, with its misses and help', /Tamber: the sun crad.{0,120}started, not done yet; 2 misses, help shown once/.test(R.open));
    want('N a game saved before 135.4: what is done is written once, marked', R.catchUp.length === R.n && R.catchUp.every(r => /done \(before this record began\)$/.test(r)), [R.catchUp.length, R.n, R.catchUp.map(r => r.slice(8, 30))]);
    want('N the start, misses and help are kept in S.tam.rec', R.rec.water && R.rec.water.start > 0 && R.rec.water.miss === 2 && R.rec.water.help === 1); }
  // ---------------- R [142.2]: the reviewer's lines (kinds 1 and 7): no clipped notes, no hard words left without help
  { const R = await p.evaluate(() => { const all = JSON.stringify(TMVIS) + JSON.stringify(TMW) + [tmShutterOpen, tmShutterCount, tmShutterHelp, tmBridgeDesk, tmBridgeEnd, tmWaterHelp, tmLiftHelp, tmBalanceOpen, tmPanesHelp].map(f => f.toString()).join(' ');
      return ['the recess', 'A deep recess', 'rimed', 'windward', 'prise', 'treads', 'cave minute', 'Peg in minute', 'double chime of a run', 'step it out', 'beats that tell', 'I add the first', 'I lay one', 'I will time', 'with me.', 'Every watch', 'only sure water', 'Tapping cuts', 'For the frost the teeth missed', 'counterweight bin', 'on a pivot'].filter(w => all.indexOf(w) >= 0); });
    want('R [142.2] the reviewer\'s hard words and clipped notes are gone from Tamber\'s lines', !R.length, R); }
  // ---------------- R2 [142.3]: Hint gives the next step from the story, by where the child is; never the answer
  { const H = await p.evaluate(() => { const keep = JSON.stringify(S.tam), out = [];
      const stage = (fn) => { S.tam = JSON.parse(keep); const q = TM(); q.f = {}; q.w = { laid: [], miss: 0, help: 0, done: false }; q.b = { pair: 0, miss: 0, help: 0, peg: 6, locked: false, tries: [] }; q.sh = { miss: 0, help: 0, done: false }; q.l.at = 'top'; q.bag = []; q.pn = { placed: [], turn: {}, miss: 0, help: 0, lit: false }; fn(q); out.push(tmHint()); };
      stage(q => {}); stage(q => { q.f.inCave = true; }); stage(q => { q.f.inCave = true; q.bag = ['pieces']; }); stage(q => { q.f.inCave = true; q.w.done = true; });
      stage(q => { q.f.inCave = true; q.w.done = true; q.b.locked = true; }); stage(q => { q.f.inCave = true; q.w.done = true; q.b.locked = true; q.sh.done = true; });
      stage(q => { q.f.inCave = true; q.w.done = q.b.locked = q.sh.done = true; q.l.at = 'bottom'; }); stage(q => { q.f.inCave = true; q.w.done = q.b.locked = q.sh.done = true; q.bag = ['insert']; });
      stage(q => { q.f.inCave = true; q.w.done = q.b.locked = q.sh.done = true; q.f.insertIn = true; });
      stage(q => { q.f.inCave = q.f.escaped = true; }); stage(q => { q.f.inCave = q.f.escaped = q.f.ilvoMet = true; }); stage(q => { q.f.inCave = q.f.escaped = q.f.ilvoMet = true; q.bag = ['spare_lantern']; });
      stage(q => { q.f.inCave = q.f.escaped = q.f.ilvoMet = q.f.lanternFull = true; q.bag = ['lantern_full']; }); stage(q => { q.f.inCave = q.f.escaped = q.f.ilvoGift = true; }); stage(q => { q.f.inCave = q.f.escaped = q.f.ilvoGift = true; q.bag = ['grains']; });
      stage(q => { q.f.inCave = q.f.escaped = q.f.ilvoGift = q.f.fesskMoved = true; }); stage(q => { q.f.inCave = q.f.escaped = q.f.ilvoGift = q.f.fesskMoved = true; q.pn.lit = true; });
      stage(q => { q.f.inCave = q.f.escaped = q.f.ilvoGift = q.f.fesskMoved = q.f.lockerOpen = true; q.pn.lit = true; });
      S.tam = JSON.parse(keep); TM(); const typed = []; ['hint', 'help'].forEach(w => { act(w); typed.push(lines.slice(-1)[0].text); }); act('banana'); typed.push(lines.slice(-1)[0].text); return { out, typed, now: tmHint() }; });
    want('R2 [142.3] Hint: a different next step at each of 18 points in the story', new Set(H.out).size === H.out.length, H.out);
    want('R2 Hint never gives a number, a way, a weight or Fessk\'s place', H.out.every(x => !/\d|alcove|flat slabs|high steps/.test(x)), H.out.filter(x => /\d|alcove|flat slabs|high steps/.test(x)));
    want('R2 typed hint and help give the story\'s next step, and an odd word says what happened', H.typed[0] === H.now && H.typed[1] === H.now && /does not know the word "banana"/.test(H.typed[2]) && /Tap Hint/.test(H.typed[2]), H.typed);
    console.log('   R2 hints: ' + H.out.map((x, i) => (i + 1) + '. ' + x.slice(0, 60)).join(' | ')); }
  // ---------------- V [142.4]: every doing word on every thing in all 24 screens (a page of its own: the words change the world)
  { const c = await b.newContext({ viewport: { width: 1180, height: 745 } }), q = await c.newPage(), errsV = []; q.on('pageerror', e => errsV.push(e.message)); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(800);
    await q.evaluate(() => { skipIntro(); S.storyTold = true; goTamber(); }); await sleep(1500);
    const V = await q.evaluate(() => { const bad = [], tally = {}; let n = 0, last = null; READ.on = false; const o0 = window.say; window.say = function (x) { last = x; return o0.apply(this, arguments); };
      Object.keys(TMR).forEach(r => { const R = TAM.api.ROOMS[r]; TAM.api.place(r, R.start.x, R.start.y); TM().room = r; if (r === 'tc11') TM().l.at = 'bottom';      /* one is only in the Deep Store with the lift at the bottom */
        tmVisRoom(r).forEach(t => { const nm = t[1].split('|')[0]; ['take', 'open', 'push', 'use', 'talk to', 'drop', 'eat'].forEach(v => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); tmJobClose(); widget = null; last = null; act(v + ' ' + nm); n++;
          const said = last != null ? String(last) : (widget && widget.btns ? 'buttons' : TAM.api.walking || TAM.job ? 'it walks there, or opens' : '(nothing)');
          tally[v] = (tally[v] || 0) + 1; if (/^Tap the picture to walk|^You cannot take that\.$|^\(nothing\)$/.test(said)) bad.push(`${r} ${v} ${nm}: ${said.slice(0, 60)}`); }); }); });
      try { while (READ.open) readOk(true); } catch (e) {} closeToy(); tmJobClose(); last = null; act('take cat'); const cat = String(last); window.say = o0; return { n, bad, tally, cat }; });
    want(`V [142.4] all ${V.n} doing words on every thing answer in the story (no "Tap the picture...", no bare "You cannot take that.")`, !V.bad.length, V.bad.slice(0, 12));
    want('V a thing that is not there: "You do not see that here."', /You do not see that here/.test(V.cat), V.cat);
    await q.evaluate(() => { tmJobClose(); closeToy(); const r = 'ts03', R = TAM.api.ROOMS[r]; TAM.api.place(r, R.start.x, R.start.y); act('look behind stone'); act('take lantern'); });
    const L1 = await q.evaluate(() => tmHas('spare_lantern')); await q.evaluate(() => act('drop lantern'));
    const L2 = await q.evaluate(() => !tmHas('spare_lantern') && TM().left.spare_lantern === 'ts03' && TAM.api.ROOMS.ts03.spots.some(s => s.id === 'putdown_spare_lantern' && s.when(TM())));
    await q.evaluate(() => act('take lantern')); const L3 = await q.evaluate(() => tmHas('spare_lantern') && !TM().left.spare_lantern);
    want('V typed "look behind stone" finds the lantern; "take lantern" takes it; "drop lantern" leaves it here, to tap; "take lantern" again', L1 && L2 && L3, [L1, L2, L3]);
    want('V no page errors', !errsV.length, errsV); await c.close(); }
  // ---------------- W [135.7]: the story reviewer's faults (proposals/GMQ_Review_Story_Sense_2026-12-11.md, 1.6 and 1.9)
  { const c = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }), q = await c.newPage(), errsW = []; q.on('pageerror', e => errsW.push(e.message));
    await q.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => __set(k, 'off')); } catch (e) {} });
    await q.goto(FILE); await sleep(700); await q.evaluate(() => { skipIntro(); S.storyTold = true; goTamber(); }); await sleep(1500); const u = T(q); await u.read();
    const ten = ['chip', 'spare_lantern', 'scrubbing_stone', 'basket', 'humming_top', 'runner_tag', 'face_down_tile', 'pieces', 'practice_tile', 'insert'];
    await q.evaluate(ten => { const t = TM(); t.f.inCave = true; t.bag = ten.slice(); save(); drawBag(); }, ten); await u.place('tc09'); await q.evaluate(() => TMT['tc09.socket']()); await u.read(); await u.press('Try something from your Bag'); await sleep(200); await u.read();
    const p1 = await u.btns(); await u.press('More from your Bag'); await sleep(200); const p2 = await u.btns();
    want('W1 [135.7] the Bag list offers every carried thing (10), six at a time, the warm plug on the second part', p1.length === 8 && p1.indexOf('More from your Bag') >= 0 && p2.indexOf('Warm plug') >= 0 && p2.indexOf('Back to the first things') >= 0 && p1.concat(p2).filter(x => !/More from|Back to the first|Never mind/.test(x)).length === 10, [p1, p2]);
    await u.press('Warm plug'); await sleep(300); await u.read(); want('W1 the plug, chosen from the second part, thaws the door', await q.evaluate(() => TM().f.insertIn), await u.last());
    await q.evaluate(() => { const t = TM(); t.f.insertIn = false; t.bag = ['insert', 'chip']; save(); closeToy(); act('put plug in socket'); }); await sleep(300); await u.read();
    want('W1 typed "put plug in socket" works', await q.evaluate(() => TM().f.insertIn), await u.last());
    await q.evaluate(() => { const t = TM(); t.f.insertIn = false; t.bag = ['chip']; save(); closeToy(); act('put plug in socket'); }); want('W1 typed with the plug not carried: "You are not carrying that."', /not carrying that/.test(await u.last()), await u.last());
    await q.evaluate(() => { const t = TM(); t.f.insertIn = false; t.bag = ['insert', 'chip']; save(); closeToy(); act('use chip on socket'); }); await sleep(200); await u.read(); want('W1 typed with the wrong thing: the socket\'s own answer, the door stays frozen', !(await q.evaluate(() => TM().f.insertIn)), await u.last());
    await u.place('ts07'); await q.evaluate(() => { const t = TM(); t.f.ilvoMet = true; t.f.ilvoGift = false; t.bag = ['lantern_full', 'chip', 'basket', 'humming_top', 'runner_tag', 'pieces', 'practice_tile', 'scrubbing_stone']; save(); closeToy(); act('give lantern to ilvo'); }); await sleep(500); await u.read();
    want('W1 typed "give lantern to ilvo" (the 1st of 8 things): Ilvo takes it', await q.evaluate(() => TM().f.ilvoGift), await u.last());
    await q.evaluate(() => { closeToy(); act('bag'); }); want('W [1.6.10, 149] "bag" opens the inventory, which lists what you carry', await q.evaluate(() => widget && widget.kind === 'inv' && invAll().length > 0 && !!$('stageview').querySelector('.invcard')), await q.evaluate(() => invAll().map(t => t.name).join(', ')));
    await q.evaluate(() => { closeToy(); act('look bag'); }); want('W [149] "look bag" opens it too', await q.evaluate(() => widget && widget.kind === 'inv'), await q.evaluate(() => widget && widget.kind));
    await q.evaluate(() => { closeToy(); act('touch ilvo'); }); want('W "touch" answers', !/does not know the word/.test(await u.last()), await u.last());
    await q.evaluate(() => { const t = TM(); t.l.bag = []; if (t.bag.indexOf('stones') < 0) t.bag.push('stones'); save(); closeToy(); act('look ilvo'); }); want('W [1.6.9] never "weight stones (0)" in the Bag', await q.evaluate(() => TM().bag.indexOf('stones') < 0));
    await u.place('ts02'); await q.evaluate(() => { closeToy(); tmSpot('left_path'); }); await sleep(300); await u.read();
    want('W [1.6.1] the Sunpine fork\'s left path is a path, not a thing you put down', !/where you put it down/.test(await q.evaluate(() => lines.slice(-2).map(l => l.text).join(' '))) && (await u.btns()).indexOf('Take it') < 0, [await u.last(), await u.btns()]);
    // the lift: the rule in the desk; the stones line; the example for the ride missed
    await q.evaluate(() => { const t = TM(); t.f.insertIn = false; t.bag = t.bag.filter(k => k !== 'insert'); t.l.at = 'top'; t.l.up = false; t.l.miss = 0; t.l.help = 0; t.l.bin = []; t.l.bag = []; save(); }); await u.place('tc10'); await q.evaluate(() => tmLiftOpen()); await sleep(400); await u.read();
    want('W3 [135.7] the lift\'s rule stays in the desk, in full', await q.evaluate(() => { const n = $('toy').querySelector('.note'); return !!n && /The crank turns only when the two sides weigh exactly the same\. Tap a stone, then tap where it goes\./.test(n.textContent); }));
    await q.evaluate(() => { const t = TM(); t.l.bin = [8]; t.l.up = true; save(); tmLiftDesk(); tmLiftRide('down'); }); await sleep(1900);
    want('W4 [135.7] after a miss: the stones you carry count on your side', await q.evaluate(() => lines.some(l => /weight stones in your Bag ride with you, so they count on your side too/.test(l.text || ''))));
    await q.evaluate(() => tmLiftRide('down')); await sleep(3200); await u.read(); want('W5 two misses riding down: the example comes', await q.evaluate(() => TAM.job && TAM.job.kind === 'liftHelp'));
    await q.evaluate(() => TAM.job.tap('a5')); await sleep(200); await q.evaluate(() => TAM.job.tap('a7')); await sleep(300); await u.read();
    want('W5 [135.7] the example for the ride down: load the bin to match (no swap step)', /load the bin until it weighs exactly as much as everything on the platform side/.test(await u.last()) && (await u.btns()).indexOf('Back to the lift') >= 0, await u.last());
    await q.evaluate(() => { tmJobClose(); closeToy(); const t = TM(); t.l.at = 'bottom'; t.l.miss = 0; t.l.bin = []; t.l.missRide = null; save(); tmLiftOpen(); tmLiftRide('up'); }); await sleep(300); await q.evaluate(() => tmLiftRide('up')); await sleep(3200); await u.read();
    await q.evaluate(() => TAM.job.tap('a5')); await sleep(200); await q.evaluate(() => TAM.job.tap('a7')); await sleep(300); want('W5 the example for the ride up keeps the swap step', /Your turn to swap/.test(await u.last()), await u.last());
    // reopening: the same puzzle, and the next "Go on" part
    await q.evaluate(() => { tmJobClose(); closeToy(); const t = TM(); t.w = t.w || {}; t.w.done = false; save(); }); await u.place('tc03'); await q.evaluate(() => { tmWaterOpen(); }); await sleep(300); await u.read();
    const wk = await q.evaluate(() => [TAM.job && TAM.job.kind, TM().openJob]); await q.reload(); await sleep(2200); await u.read();
    want('W6 [135.7] closed with the water channel open: it opens again after a reopen', wk[1] === 'water' && await q.evaluate(() => TAM.job && TAM.job.kind === 'water'), [wk, await q.evaluate(() => TAM.job && TAM.job.kind)]);
    await q.evaluate(() => { tmJobClose(); closeToy(); tmSayParts(['Part one of three.', 'Part two of three.', 'Part three of three.'], 'Go on'); }); await q.reload(); await sleep(2200); await u.read();
    want('W6 [135.7] closed in the middle of "Go on" parts: the next part comes back', await q.evaluate(() => lines.some(l => l.text === 'Part two of three.')) && (await u.btns()).indexOf('Go on') >= 0, await q.evaluate(() => lines.map(l => l.text).slice(-3)));
    await u.press('Go on'); await sleep(200); want('W6 then the last part', await u.last() === 'Part three of three.', await u.last());
    await q.reload(); await sleep(2200); want('W6 nothing comes back once all the parts are read', !(await q.evaluate(() => lines.some(l => /Part (two|three) of three/.test(l.text || '')))));
    await u.place('ts03'); await q.evaluate(() => { TM().f.cradleK = 3; TM().f.lanternHalf = false; TM().f.lanternFull = false; save(); tmCradleOpen(); }); await sleep(200);
    const sunK = await q.evaluate(() => TMCR.sun); await q.evaluate(k => { TM().f.cradleK = (k + 1) % 12; tmCradleTurn(-1); }, sunK);
    want('W [1.6.2] while the lantern fills, no "Leave it" (it cannot be taken out too soon)', (await u.btns()).length === 0, await u.btns()); await sleep(1700); want('W then it glows, and the buttons come back', await q.evaluate(() => TM().f.lanternHalf) && (await u.btns()).length > 0);
    want('W no page errors', !errsW.length, errsW); await c.close(); }
  // ---------------- X [148]: Marc's play of 13 December: signs at the ways out; every named thing there, and a sample to take; Ilvo talks
  { const c = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }), q = await c.newPage(), errsX = []; q.on('pageerror', e => errsX.push(e.message));
    await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await q.goto(FILE); await sleep(700); await q.evaluate(() => { skipIntro(); S.storyTold = true; goTamber(); }); await sleep(1500); const u = T(q); await u.read();
    const said = cmd => q.evaluate(c => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); tmJobClose(); let x = null; const o0 = window.say; window.say = function (y) { if (x == null) x = y; return o0.apply(this, arguments); }; try { act(c); } finally { window.say = o0; } return x == null ? '' : String(x); }, cmd);
    // signs: every screen, a sign at every way out, each with the screen's name; a real tap on a sign walks there
    const sg = await q.evaluate(async () => { const out = []; for (const r of Object.keys(TMR)) { const R = TAM.api.ROOMS[r]; TAM.api.place(r, R.start.x, R.start.y); TM().room = r; TM().f.inCave = !!TMR[r].cave; await new Promise(z => setTimeout(z, 60)); const el = TAM.api.roomEls[r], s = (el && el._signs) || [];
      out.push([r, (TMR[r].ways || []).length, s.length, s.every(x => x.name && x.arrow && x.full[0] >= 8 && x.full[2] <= 1992), s.filter(x => x.clash).length]); } return out; });
    want('X1 [148] every Tamber screen has a sign at every way out, named, with an arrow, inside the picture', sg.every(z => z[1] === z[2] && z[3]), sg.filter(z => z[1] !== z[2] || !z[3]));
    await u.place('ts02'); await sleep(500); const sgt = await q.evaluate(() => { const el = TAM.api.roomEls.ts02, s = el._signs.find(x => x.to === 'ts03'), r = el.getBoundingClientRect(), f = s.full; return [r.left + (f[0] + f[2]) / 2 / 2000 * r.width, r.top + (f[1] + f[3]) / 2 / 1125 * r.height, s.label]; });
    await q.evaluate(() => closeToy()); await q.mouse.click(sgt[0], sgt[1]); await u.idle(); await sleep(400); want(`X1 a real tap on the sign "${sgt[2]}" walks to that screen`, (await u.st()).room === 'ts03', await u.st());
    // named things: look and take on what the words name
    await u.place('tc09'); const a1 = await said('look sill'), a2 = await said('look under sill'), a3 = await said('take frost'), a4 = await said('take jar'), a5 = await said('take lid');
    want('X2 [148] a part a line names answers look and look under (the frozen door\'s sill)', a1 && !/do not see/i.test(a1) && a2 && !/do not see/i.test(a2), [a1, a2]);
    want('X2 take frost: a pinch of frost in the Bag, with its own look line', /pinch of frost/.test(a3) && await q.evaluate(() => tmHas('frost_pinch')), a3);
    await q.evaluate(() => { closeToy(); tmBagItem('frost_pinch'); }); want('X2 the sample\'s own look line', /needles of ice/.test(await u.last()), await u.last());
    want('X2 take jar: an empty jar (the empty things can be picked up)', /empty jar/.test(a4) && await q.evaluate(() => tmHas('empty_jar')), a4);
    want('X2 a part that cannot be carried says so, never "You do not see that here"', /cannot carry/.test(a5), a5);
    await u.place('tc03'); const a6 = await said('take water'); want('X2 take water with the empty jar: a jar of water', /fill it/.test(a6) && await q.evaluate(() => tmHas('water_jar') && !tmHas('empty_jar')), a6);
    await u.place('ts02'); const a7 = await said('take sap'), a8 = await said('take sap'); want('X2 the sap tree: its chip first (the quest), then a smear of sap', /chip/.test(a7) && /smear of sap/.test(a8), [a7, a8]);
    await u.place('ts01'); const a9 = await said('take hills'), a10 = await said('look valley'); want('X2 the hills stay; the valley the arrival names is there', /cannot carry the hills/.test(a9) && !/do not see/i.test(a10), [a9, a10]);
    await u.place('ts05'); const a11 = await said('take dust'); want('X2 the red dust in the silent dome is Fessk: left be', /leave it be/.test(a11) && await q.evaluate(() => !tmHas('dust_pinch')), a11);
    want('X2 samples never count on the lift or the balance', await q.evaluate(() => { const L = TM().l, before = 12 + 20 + tmSum(L.bag); return before === 32 + tmSum(L.bag) && TM().bag.filter(k => /_pinch|_smear|_chip|_jar|_strip|needles|tuft/.test(k)).length >= 3 && L.bag.every(i => typeof i === 'number'); }));
    // Ilvo talks: a branching talk (TMTALK; the tree's shape is proved by checks/talk_tree_check.js)
    const tap = async l => { for (let i = 0; i < 25 && !(await u.btns()).includes(l); i++) { await u.read(); await sleep(120); } const ok = await u.press(l); await sleep(150); for (let i = 0; i < 25 && !(await u.btns()).length; i++) { await u.read(); await sleep(120); } return ok; };
    await u.place('ts07'); await q.evaluate(() => { closeToy(); TM().talk = {}; act('talk ilvo'); }); for (let i = 0; i < 25 && !(await u.btns()).length; i++) { await u.read(); await sleep(120); }
    const m0 = await u.btns(); want('X3 [148] "talk ilvo": three things to say (kind, funny, curious), the Bag, and Goodbye', m0.length === 5 && m0.includes('"Only when the sun sneezes!"') && m0.includes('Try something from your Bag') && m0.includes('"Goodbye"'), m0);
    await tap('"Only when the sun sneezes!"'); const t2 = await u.last(); await tap('"Do Dusk Striders ever sneeze?"'); const t3 = await u.last(); await tap('"Bless you!"'); const t4 = await u.last(); const b4 = await u.btns(); await tap('"I\'ll stop before you spill. Maybe."'); const t5 = await u.last(); const b5 = await u.btns();
    want('X3 a funny path: Ilvo laughs back, turn after turn, and the talk ends with a laugh in 5 turns', /giggles/.test(t2) && /ripple!/.test(t3) && /wobble/.test(t4) && b4.length === 4 && /giggle all the way/.test(t5) && b5.length === 0, [t2, t3, t4, t5, b5]);
    await q.reload(); await sleep(2200); await u.read(); await u.place('ts07'); await q.evaluate(() => { closeToy(); act('talk ilvo'); }); for (let i = 0; i < 25 && !(await u.btns()).length; i++) { await u.read(); await sleep(120); }
    want('X3 closed and opened again: Ilvo remembers the laugh and greets the child to match', /My funny small one/.test(await u.last()), await u.last());
    await tap('"Why do you only walk at dusk?"'); await tap('"Where does your steam go?"'); await tap('"Who were the builders?"'); const c4 = await u.last(); await tap('"What did their humming do?"'); const c5 = await u.last();
    want('X3 a curious path ends with a small secret of the builders (a story fact, no puzzle answer); their fate stays untold', /low hums/.test(c4) && /hummed to their lanterns, low and steady/.test(c5) && !/side by side|went|disappeared|vanished/.test(c4 + c5), [c4, c5]);
    await q.evaluate(() => { closeToy(); act('talk ilvo'); }); for (let i = 0; i < 25 && !(await u.btns()).length; i++) { await u.read(); await sleep(120); } want('X3 after the secret, Ilvo asks if the child hummed to a lantern', /hum to a lantern/.test(await u.last()), await u.last());
    await tap('"I don\'t know. I have never heard noon here. Have you?"'); const k2 = await u.last(); await tap('"Goodbye"'); want('X3 the kind path answers Ilvo\'s noon question; Goodbye works at any turn', /would like to see a little of noon/.test(k2) && /Walk slowly/.test(await u.last()), [k2, await u.last()]);
    await q.evaluate(() => { closeToy(); TM().bag = ['lantern_full']; act('talk ilvo'); }); for (let i = 0; i < 25 && !(await u.btns()).length; i++) { await u.read(); await sleep(120); }
    await tap('Try something from your Bag'); await tap('Glowing lantern'); await sleep(300); want('X3 talking never blocks the quest: the lantern is given from the first turn', await q.evaluate(() => TM().f.ilvoGift));
    await q.evaluate(() => { closeToy(); tmJobClose(); for (let i = 0; i < 9; i++) sayNextPart(); act('talk ilvo'); }); for (let i = 0; i < 25 && !(await u.btns()).length; i++) { await u.read(); await sleep(120); }
    const g0 = await u.last(), gb = await u.btns(); want('X3 after the gift: Ilvo greets the giver, and the kind choice follows the gift', /brought me a little of noon/.test(g0) && gb.includes('"Was the noon in my lantern like real noon?"'), [g0, gb]);
    want('X no page errors', !errsX.length, errsX); await c.close(); }
  // ---------------- J: the box "Your game is open on another iPad"

  await t.place('tc04'); await t.idle(); await p.evaluate(() => { NET.moved = true; }); await t.spot('rack'); await sleep(400);
  want('J under the box, a tap does nothing', !(await t.btns()).length); await p.evaluate(() => { NET.moved = false; });
  want('no page errors in the play-through', !errs.length, errs.join(' | '));
  await b.close();
  console.log(`${n - bad.length} of ${n} checks passed`); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exitCode = bad.length ? 1 : 0;
})().catch(e => { console.log(e); console.log('RESULT: FAIL'); process.exit(1); });

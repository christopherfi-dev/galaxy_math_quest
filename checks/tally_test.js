// Version 113: Operation Stardust on Tally Station, part 1 (the painted station in the game; no jobs yet).
//   PLAY (iPad sideways 1180 x 745, iPad upright 820 x 1180, a phone 390 x 844), each a new cadet:
//   - [v114] a new game starts with the cadet picker (eight pictures filling the picture), then the story; Tally Station has no picker of its own
//   - a pick: the story's three screens, Mission Control's last; the cadet in the picture is the one picked
//   - the Docking Bay's station door slides; the Entry Hall; the suit's key card (a secret: counted, and in S.sd.finds for the battle count)
//   - the Entry Hall's west way is the Galley; the sealed cargo door says why before the power, and opens to Food Storage after
//   - before the power: rooms dark (A1), no light-only secret can be tapped, the duty board dark, the old Voltara page too faint to read
//   - the Teacher's "Tally: power back": lights on, the wheel tracks and the Voltara page can be found, the duty board readable
//   - every job spot not built yet (the launch console) has its own story line and what is open, never "comes soon" (v118); the lever trips while the heater is stuck (v114)
//   - the Hangar: Teo's card behind the wheel block; the floor hatch will not open without Mop
//   - a reload: the same room, cadet, pocket and secrets; no picker and no story again
//   - My ship: "Change my cadet" opens the picker; the new cadet walks
//   - fly away from the Docking Bay and dock again: no story again
//   - an old save on the six-room ship (mode 'star') comes back on Tally Station with its cards and log
//   THE MAIN ROAD: no secret and no side job; every room but the Observatory by doors alone; the kit, the power, the Observatory door, the Chief freed.
//   SERVER (the real PHP server, a made-up cadet, Nova): the station's state reaches the server and comes back on another iPad.
// Run: node checks/tally_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = process.argv[2], FILE = 'file://' + path.resolve(ROOT, 'prototypes', 'kis_station_sketch.html');
const bad = [], want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 200) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 200) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function idle(p) { await p.waitForFunction(() => !GMQRooms.walking && !GMQRooms.busy, null, { timeout: 15000 }); await sleep(150); }
async function tap(p, id) { const ok = await p.evaluate(id => { const R = GMQRooms.ROOMS[S.tally.room], sp = R.spots.find(s => s.id === id) || R.spots.find(s => tAlias(s.id) === id); if (!sp) return false;
      const live = R.spots.filter(s => !s.when || s.when(S.tally)), mine = (x, y) => live.find(s => x >= s.box[0] && x <= s.box[2] && y >= s.box[1] && y <= s.box[3]) === sp;      /* a point of the box that no smaller spot covers, as a finger would choose */
      let at = [(sp.box[0] + sp.box[2]) / 2, (sp.box[1] + sp.box[3]) / 2];
      if (!mine(at[0], at[1])) for (let j = 1; j < 10 && !mine(at[0], at[1]); j++) for (let i = 1; i < 10; i++) { const x = sp.box[0] + (sp.box[2] - sp.box[0]) * i / 10, y = sp.box[1] + (sp.box[3] - sp.box[1]) * j / 10; if (mine(x, y)) { at = [x, y]; break; } }
      GMQRooms.tapAt(at[0], at[1]); return true; }, id); await idle(p); return ok; }
async function goTo(p, room) { const id = await p.evaluate(r => { const sp = GMQRooms.ROOMS[S.tally.room].spots.find(s => s.exit && s.exit.to === r); return sp ? sp.id : null; }, room); if (!id) { bad.push('no way from ' + await p.evaluate(() => S.tally.room) + ' to ' + room); return; } return go(p, id, room); }
async function go(p, id, room) { await tap(p, id); await p.waitForFunction(r => S.tally.room === r && !GMQRooms.busy, room, { timeout: 15000 }).catch(() => {}); await idle(p); await sleep(700); }
const lastLine = p => p.evaluate(() => [(lines[lines.length - 1] || {}).text || ''].concat(SAYQ).join(' '));   // [134.4] with any parts waiting behind "Go on"
const btn = async (p, re) => { await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); await sleep(400); const n = await p.evaluate(src => { const re = new RegExp(src); const b = [...document.querySelectorAll('#toy [data-tb]')].find(b => re.test(b.textContent)); if (b) { b.click(); return 1; } return 0; }, re.source); await sleep(200);
  /* [v117] Marc, in class on 114: a button whose action only spoke left the panel up with a dead button and the menu hidden. After every button: new buttons, a job or close-up, or the panel closed and the menu back. */
  if (n) { await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); await sleep(450);
    const st = await p.evaluate(() => ({ btns: document.querySelectorAll('#toy [data-tb]').length, job: !!($('tjob') && !$('tjob').hidden), close: !!document.querySelector('#tallyview .rm-close.show'), toy: !$('toy').hidden, w: widget && widget.kind, menu: !!$('wbtn') && $('wbtn').offsetParent !== null }));
    want(`after the button "${re.source}": never a panel left up with no buttons`, st.btns > 0 || st.job || st.close || (!st.toy && !st.w && st.menu), JSON.stringify(st)); }
  return n; };
const shot = async (p, n) => { if (OUT) await p.screenshot({ path: path.join(OUT, n + '.png') }); };
(async () => {
  const b = await chromium.launch();
  for (const [name, w, h, cad] of [['ipad', 1180, 745, 5], ['upright', 820, 1180, 2], ['phone', 390, 844, 8]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-hazards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(FILE); await sleep(800);
    const pk = await p.evaluate(() => { const pk = $('cadpick'), r = pk && pk.getBoundingClientRect(), sr = document.querySelector('.stage').getBoundingClientRect(); return { n: pk ? pk.querySelectorAll('[data-cad]').length : 0, fill: pk ? r.width * r.height / (sr.width * sr.height) : 0, mode: S.mode, strip: lines.map(l => l.text || '').join(' | ') }; });
    want(`${name}: a new game starts with the cadet picker (Marc, 30 November): eight cadets, filling the picture, before the story`, pk.n === 8 && pk.fill > 0.95 && pk.mode === 'intro' && pk.strip === 'Pick your cadet.', JSON.stringify(pk));
    await shot(p, `tally_${name}_1_picker`);
    await p.click(`#cadpick [data-cad="${cad}"]`); await sleep(500);
    want(`${name}: after the pick, the story's first screen`, await p.evaluate(() => S.cadet && !$('cadpick') && widget && widget.kind === 'intro'), await p.evaluate(() => widget && widget.kind));
    await p.evaluate(() => { skipIntro(); S.cards.push({ id: 'keepme', u: 'k1' }); S.log.push({ what: 'Kept line' }); save(); goStardust(); }); await sleep(1200);
    const ar = await p.evaluate(() => ({ cad: S.cadet, l: lines.map(l => l.text || ''), src: [...document.querySelectorAll('#tallyview .spr img')].map(i => i.getAttribute('src')).filter(s => /cadet_/.test(s)), pick: !!$('cadpick') }));
    want(`${name}: the cadet picked at the start walks on Tally Station, with no picker there`, ar.cad === cad && !ar.pick, JSON.stringify(ar.cad));
    want(`${name}: the story's three screens, Mission Control last`, ar.l.some(t => /^This is Tally Station/.test(t)) && ar.l.some(t => /^Six days ago/.test(t)) && /^Mission Control, on your radio/.test(ar.l[ar.l.length - 1]), ar.l.slice(-3).join(' | '));
    want(`${name}: the cadet in the picture is cadet ${cad}`, ar.src.length && ar.src.every(s => new RegExp('cadet_' + cad + '_').test(s)), ar.src.slice(0, 2).join(','));
    await p.evaluate(() => { try { readOk(true); } catch (e) {} });
    await shot(p, `tally_${name}_2_docking`);
    // a job spot
    await tap(p, 'tempbox'); want(`${name}: the bay's screen shows the bay's warmth (a thermometer to read, v114)`, /warmth of the bay: \d+ degrees\.$/.test(await lastLine(p)), await lastLine(p));
    await tap(p, 'cargo'); want(`${name}: the cargo door says why it is shut`, /shut itself when the power failed/.test(await lastLine(p)), await lastLine(p));
    // the book in the dark
    await tap(p, 'book'); await btn(p, /Look at the back pages/); await sleep(200);
    const bk = await p.evaluate(() => ({ f: Object.assign({}, S.tally.found), panel: !!document.querySelector('#tjob .tjbookopen'), txt: (document.querySelector('#tjob .tjbookopen') || {}).innerText || '' }));      /* [v118] the book opens in the picture as an open book */
    want(`${name}: the visitors' book: the pilot's note found, the Voltara page too faint in the dark`, bk.f.pilot && !bk.f.voltara && bk.panel && /Too dim/.test(bk.txt) && !/Nomad/.test(bk.txt), JSON.stringify(bk.f));
    await p.evaluate(() => tjClose()); await sleep(200);
    await tap(p, 'book'); await btn(p, /Read the visitors' log/);
    want(`${name}: the book's other button opens the visitors' book job itself (v128: no Handbook first), never a dead panel`, await p.evaluate(() => !!$('tjob') && !$('tjob').hidden && /Read each month's page/.test($('toy').innerText)));
    await p.evaluate(() => tjClose()); await sleep(200);
    want(`${name}: closing the job brings the menu back`, await p.evaluate(() => $('toy').hidden && !widget && $('wbtn').offsetParent !== null));
    // to the Entry Hall through the sliding door
    await goTo(p, 'entry');
    want(`${name}: the station door leads to the Entry Hall`, await p.evaluate(() => S.tally.room === 'entry' && $('place').textContent === 'Entry Hall'), await p.evaluate(() => S.tally.room + ' / ' + $('place').textContent));
    const dk = await p.evaluate(() => ({ lit: S.tally.lit, prints: GMQRooms.ROOMS.entry.spots.find(s => s.id === 'tracks').when(S.tally), dark: getComputedStyle(document.querySelector('#tallyview .rm-dark')).opacity }));
    want(`${name}: before the power the hall is dark (A1) and the wheel tracks cannot be tapped`, !dk.lit && !dk.prints && +dk.dark > 0.5, JSON.stringify(dk));
    await tap(p, 'dutyBoard'); want(`${name}: the duty board is dark without power`, /dark\. No power/.test(await lastLine(p)) && !(await p.evaluate(() => [...document.querySelectorAll('#toy [data-tb]')].length)), await lastLine(p));
    await tap(p, 'suit'); await btn(p, /Look in the pockets/);
    const kc = await p.evaluate(() => ({ f: S.tally.found.keycard, pk: S.tally.pocket.slice(), finds: (S.sd && S.sd.finds) || [] }));
    want(`${name}: the suit's key card: a secret, in the pocket, and a find for the battle count`, kc.f && kc.pk.indexOf('keycard') >= 0 && kc.finds.indexOf('tally-keycard') >= 0, JSON.stringify(kc));
    await tap(p, 'rightFrame'); await btn(p, /Swing the frame/); want(`${name}: the duty wheel behind the right-hand frame`, await p.evaluate(() => !!S.tally.found.wheel), await lastLine(p));
    await goTo(p, 'galley'); want(`${name}: the Entry Hall's west way is the Galley (the board), not the test page's Greenhouse`, await p.evaluate(() => S.tally.room === 'galley'), await p.evaluate(() => S.tally.room));
    await goTo(p, 'entry');
    // the power, for review
    await p.evaluate(() => tPowerBack()); await sleep(1600);
    const pw = await p.evaluate(() => ({ lit: S.tally.lit, on: document.querySelector('#tallyview .room[data-room="entry"]').classList.contains('on'), prints: GMQRooms.ROOMS.entry.spots.find(s => s.id === 'tracks').when(S.tally) }));
    want(`${name}: power back: the lights come on and the wheel tracks show`, pw.lit && pw.on && pw.prints, JSON.stringify(pw));
    await tap(p, 'tracks'); want(`${name}: the wheel tracks are a secret found in the light`, await p.evaluate(() => !!S.tally.found.tracks), await lastLine(p));
    await tap(p, 'dutyBoard'); await btn(p, /Look closely/); await sleep(200);
    want(`${name}: the duty board, readable with power, fills the picture`, await p.evaluate(() => document.querySelector('#tallyview .rm-close').classList.contains('show') && /Ada/.test(document.querySelector('#tallyview .rm-gauge').textContent)), await lastLine(p));
    await shot(p, `tally_${name}_3_duty`);
    await p.evaluate(() => GMQRooms.closeUp());
    await goTo(p, 'docking');
    await tap(p, 'book'); await btn(p, /Look at the back pages/); want(`${name}: in full light the old Voltara page can be read`, await p.evaluate(() => !!S.tally.found.voltara && /Nomad/.test((document.querySelector('#tjob .tjbookopen') || {}).innerText || '')), await lastLine(p));
    await p.evaluate(() => tjClose());
    await goTo(p, 'food'); want(`${name}: after the power the cargo door opens to Food Storage`, await p.evaluate(() => S.tally.room === 'food'), await p.evaluate(() => S.tally.room));
    await goTo(p, 'docking');
    await goTo(p, 'hangar');
    await tap(p, 'tanks'); want(`${name}: the Hangar's gauges wait for Mission Control (J12, version 117)`, /needles are low/.test(await lastLine(p)), await lastLine(p));
    for (const id of ['console']) { await tap(p, id); const l = await lastLine(p); want(`${name}: the Hangar's ${id}: its own story line and the open jobs, never "comes soon" (v118)`, /launch console/.test(l) && /Open jobs: /.test(l) && !/comes soon/.test(l), l); }
    await tap(p, 'bay'); await btn(p, /wheel block/); await sleep(100);
    if (await p.evaluate(() => [...document.querySelectorAll('#toy [data-tb]')].some(b => /Look behind it/.test(b.textContent)))) await btn(p, /Look behind it/);
    want(`${name}: Teo's card behind the wheel block`, await p.evaluate(() => !!S.tally.found.teo && S.tally.pocket.indexOf('teo') >= 0), await lastLine(p));
    await tap(p, 'spacedoors'); want(`${name}: the space doors open at launch`, /open at launch/.test(await lastLine(p)), await lastLine(p));
    await shot(p, `tally_${name}_4_hangar`);
    const before = await p.evaluate(() => JSON.stringify({ r: S.tally.room, c: S.cadet, p: S.tally.pocket, f: S.tally.found }));
    await p.reload(); await sleep(1500);
    const after = await p.evaluate(() => ({ s: JSON.stringify({ r: S.tally.room, c: S.cadet, p: S.tally.pocket, f: S.tally.found }), mode: S.mode, pick: !$('cadpick'), vis: !$('tallyview').hidden, story: lines.some(l => /^This is Tally Station/.test(l.text || '')) }));
    want(`${name}: a reload keeps the room, cadet, pocket and secrets, with no picker and no story again`, after.s === before && after.mode === 'tally' && after.pick && after.vis && !after.story, after.s + ' vs ' + before);
    // My ship: change the cadet
    const nc = cad === 3 ? 4 : 3;
    await p.evaluate(() => { menuOpen('ship'); }); await sleep(300);
    await p.evaluate(() => { const bb = document.querySelector('[data-cadetpick]'); if (bb) bb.click(); }); await sleep(400);
    const hasPick = await p.evaluate(() => !!$('cadpick'));
    want(`${name}: My ship's "Change my cadet" opens the picker`, hasPick);
    if (hasPick) { await p.click(`#cadpick [data-cad="${nc}"]`); await sleep(500); }
    want(`${name}: the new cadet is in the picture`, await p.evaluate(n => S.cadet === n && [...document.querySelectorAll('#tallyview .spr img')].filter(i => /cadet_/.test(i.getAttribute('src'))).every(i => new RegExp('cadet_' + n + '_').test(i.getAttribute('src'))), nc));
    await p.evaluate(() => menuOpen(null)).catch(() => {});
    // fly away and dock again
    await goTo(p, 'docking');
    await tap(p, 'ship'); await btn(p, /Fly away/); await sleep(600);
    want(`${name}: fly away from the Docking Bay`, await p.evaluate(() => S.mode === 'space' && $('tallyview').hidden), await p.evaluate(() => S.mode));
    await p.evaluate(() => landTally()); await sleep(900);
    want(`${name}: dock again: no picker, no story, back in the Docking Bay`, await p.evaluate(() => S.mode === 'tally' && !$('cadpick') && /again/.test((lines[lines.length - 1] || {}).text || '')), await lastLine(p));
    // an old save on the six-room ship
    await p.evaluate(() => { S.mode = 'star'; delete S.sd; SD().done.chart = true; SD().finds.push('signal');      /* an old save made by the old ship's own code */ save(); });
    await p.reload(); await sleep(1200);
    const old = await p.evaluate(() => ({ mode: S.mode, vis: !$('tallyview').hidden, cards: S.cards.some(c => c && c.id === 'keepme'), log: S.log.some(l => l && l.what === 'Kept line'), sd: !!S.sd }));
    want(`${name}: an old save on the six-room ship comes back on Tally Station, cards and log kept`, old.mode === 'tally' && old.vis && old.cards && old.log && old.sd, JSON.stringify(old));
    want(`${name}: no page errors`, !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close();
  }

  // THE WHOLE STATION (iPad sideways): every room by its doors, the vent, the trails, the Chief freed, the lights and the glow
  { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-hazards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(FILE); await sleep(600); await p.evaluate(() => { skipIntro(); S.cadet = 1; goStardust(); }); await sleep(1200);
    const reach = await p.evaluate(() => { const A = GMQRooms, out = []; TROOMS.forEach(id => { const R = A.ROOMS[id]; if (!R) return out.push(id + ' missing'); const st = [R.start.x, R.start.y];
      R.spots.forEach(sp => { const pa = A.findPath(R, st, sp.stand); if (!pa) out.push(id + ': ' + sp.id); else { const e = pa[pa.length - 1]; if (Math.hypot(e[0] - sp.stand[0], e[1] - sp.stand[1]) > 60) out.push(id + ': ' + sp.id + ' off the floor'); }
        if (sp.exit && A.ROOMS[sp.exit.to] && !A.walkable(A.ROOMS[sp.exit.to], sp.exit.enter[0], sp.exit.enter[1])) out.push(id + ' -> ' + sp.exit.to + ': enters off the floor'); }); });
      const ways = []; TROOMS.forEach(a => Object.keys(TBOARD[a]).forEach(d => { const b = TBOARD[a][d], R = A.ROOMS[a]; if (!R.spots.some(s => (s.exit && s.exit.to === b) || (s.id === 'vent'))) ways.push(a + ' -> ' + b); })); return out.concat(ways); });
    want('station: all 16 rooms, every stand point on the floor and reachable, every way on the board has a door', !reach.length, reach.join('; '));
    const route = [['toEntry', 'entry'], ['toCommon', 'common'], ['toControl', 'control'], ['x', 'listening']];
    for (const [sp, room] of route) { await goTo(p, room); if (room === 'entry') { await tap(p, 'suit'); await btn(p, /Look in the pockets/); } want(`station: through the door to the ${room}`, await p.evaluate(r => S.tally.room === r, room), await p.evaluate(() => S.tally.room)); }
    await goTo(p, 'observatory'); want('station: the Observatory door is sealed before the power', /shut itself when the power failed/.test(await lastLine(p)) && await p.evaluate(() => S.tally.room === 'listening'), await lastLine(p));
    await tap(p, 'pipes'); want('station: the tapping in the pipes', /Knock, knock, knock/.test(await lastLine(p)), await lastLine(p));
    await tap(p, 'underDesk'); await btn(p, /Feel in the dark/); want("station: Ravi's card under the desk", await p.evaluate(() => !!S.tally.found.ravi));
    await goTo(p, 'living'); await goTo(p, 'greenhouse');
    await goTo(p, 'observatory');
    want('station: the vent: a child fits, up to the Observatory', await p.evaluate(() => S.tally.room === 'observatory' && !!S.tally.found.vent), await p.evaluate(() => S.tally.room));
    await p.evaluate(() => { const t = GMQRooms.THINGS.chief; GMQRooms.tapAt(t.x, t.y - 80); }); await idle(p);
    want('station: the Chief, found early by the vent', /I'm Nok, the Supply Chief/.test(await lastLine(p)), await lastLine(p));
    await tap(p, 'diary'); want("station: the Chief's diary", await p.evaluate(() => !!S.tally.found.diary));
    await goTo(p, 'greenhouse');
    await goTo(p, 'water'); await goTo(p, 'sickbay');
    await tap(p, 'cupboard'); await btn(p, /first-aid kit/); await tap(p, 'underBed'); await btn(p, /Look under the bed/); await tap(p, 'heightChart'); await btn(p, /Look closely/);      /* [v123] the faint marks are looked at by choice */
    want('station: the Sick Bay: the kit, the notebook and Mop\'s mark', await p.evaluate(() => S.tally.pocket.indexOf('firstaid') >= 0 && S.tally.found.notebook && S.tally.found.height), await p.evaluate(() => JSON.stringify(S.tally.found)));
    await goTo(p, 'food'); await tap(p, 'behindCrates'); await btn(p, /Look behind the crates/);
    await tap(p, 'crate2'); want('station: the packing crate (J9, version 117) waits until the stores are sorted', /We sort the stores first/.test(await lastLine(p)), await lastLine(p));
    await goTo(p, 'galley'); await tap(p, 'tinShelf'); await btn(p, /Reach to the back/); await tap(p, 'wallPanel'); await btn(p, /Pull the corner/);
    want('station: the Galley: the cocoa and a half map', await p.evaluate(() => S.tally.found.cocoa && S.tally.found.panel && S.tally.pocket.indexOf('mapB') >= 0));
    await goTo(p, 'entry'); await goTo(p, 'fuel'); await tap(p, 'drumGap');
    want('station: Mop behind the drums; his line does not name the battery (v128, choice A)', /MOP\./.test(await lastLine(p)) && !/battery/i.test(await lastLine(p)) && await p.evaluate(() => !!S.tally.found.mop), await lastLine(p));
    await goTo(p, 'engine'); await tap(p, 'speakingPipe'); await btn(p, /Put your ear/);
    want('station: the speaking pipe: a beep from under the Hangar', await p.evaluate(() => !!S.tally.found.pipe) && /under the Hangar floor/.test(await lastLine(p)), await lastLine(p));
    await goTo(p, 'power'); await tap(p, 'spareBox'); await btn(p, /Take the battery/); await tap(p, 'plan'); await sleep(300); await p.evaluate(() => { const e = document.getElementById('tjplan'); if (e) e.click(); }); await sleep(200);      /* [v125] the board's edge opens the close-up; its "Look behind the board" finds the plan */
    want('station: the Power Room: the battery and the plan', await p.evaluate(() => S.tally.pocket.indexOf('battery') >= 0 && !!S.tally.found.plan));
    await tap(p, 'lever'); await btn(p, /Pull the lever/); want('station: the power lever trips while the heater is stuck (v114; v125: its own button)', /clunks back down by itself/.test(await lastLine(p)), await lastLine(p));
    await goTo(p, 'engine'); await goTo(p, 'fuel'); await tap(p, 'drumGap'); await btn(p, /Try something from your Bag/); await sleep(300); await btn(p, /Walking stick|First-aid kit|Cocoa tin/); await sleep(300);
    want('station: a wrong thing does not wake Mop (v128)', await p.evaluate(() => !S.tally.robotAwake) && /Nothing happens/.test(await lastLine(p)), await lastLine(p));
    await tap(p, 'drumGap'); await btn(p, /Try something from your Bag/); await sleep(300); await btn(p, /Spare battery/); await sleep(300);
    want('station: Mop wakes', await p.evaluate(() => S.tally.robotAwake));
    await goTo(p, 'hangar'); await sleep(1500);
    want('station: Mop follows into the Hangar', await p.evaluate(() => S.tally.robotRoom === 'hangar'), await p.evaluate(() => S.tally.robotRoom));
    await tap(p, 'floorHatch'); want('station: Mop opens the floor hatch: the nook, the presents and the recorder', await p.evaluate(() => S.tally.found.nook && S.tally.pocket.indexOf('presents') >= 0), await lastLine(p));
    await goTo(p, 'docking'); await goTo(p, 'entry'); await goTo(p, 'galley'); await goTo(p, 'water'); await sleep(1500);
    await tap(p, 'drain'); await btn(p, /Ask Mop/); want('station: Mop finds the badge in the drain', await p.evaluate(() => !!S.tally.found.badge), await lastLine(p));
    // the Chief: the kit through the vent, then the power, then the gifts
    await goTo(p, 'greenhouse'); await goTo(p, 'observatory');
    await p.evaluate(() => { const t = GMQRooms.THINGS.chief; GMQRooms.tapAt(t.x, t.y - 80); }); await idle(p); await btn(p, /first-aid kit/);
    want('station: the kit given through the vent: bandaged, still shut in', await p.evaluate(() => S.tally.chief === 'bandaged'), await lastLine(p));
    await p.evaluate(() => tPowerBack()); await sleep(1500);
    want('station: power back: the Chief is free and waits in Food Storage; the sealed doors show open', await p.evaluate(() => S.tally.chief === 'free' && GMQRooms.THINGS.chief.room === 'food' && GMQRooms.roomEls.observatory.querySelector('.bg.lit').getAttribute('src').indexOf('/' + GMQRooms.ROOMS.observatory.open + '_') >= 0), await p.evaluate(() => S.tally.chief));
    await goTo(p, 'listening'); want('station: the Observatory door opens with the power', await p.evaluate(() => S.tally.room === 'listening'));
    await goTo(p, 'living'); await tap(p, 'chiefLocker'); await btn(p, /Try something from your Bag/); await btn(p, /Key card/);      /* [v128: the button is "Key card"; btn() drops the i flag] [v125.1] a clear secret: the child chooses */
    want('station: the key card opens Nok\'s locker: her walking stick', await p.evaluate(() => !!S.tally.gave.locker && S.tally.pocket.indexOf('stick') >= 0), await p.evaluate(() => JSON.stringify([S.tally.pocket, (lines[lines.length - 1] || {}).text, [...document.querySelectorAll('#toy [data-tb]')].map(b => b.textContent)])));
    await tap(p, 'switch'); await btn(p, /lights off/); await sleep(1600);
    want('station: the Living Quarters dark again: the glow stars show', await p.evaluate(() => !S.tally.lit && getComputedStyle(GMQRooms.roomEls.living.querySelector('.onlyDark')).display !== 'none' && getComputedStyle(GMQRooms.roomEls.living.querySelector('.onlyDark')).opacity > 0.5));
    await shot(p, 'tally_station_glow_stars');
    await tap(p, 'ceiling'); await tap(p, 'ravisBunk'); await btn(p, /mattress/);
    want('station: the stars, then half a star map under Ravi\'s mattress', await p.evaluate(() => S.tally.found.stars && S.tally.pocket.indexOf('mapA') >= 0), await lastLine(p));
    await tap(p, 'switch'); await btn(p, /lights on/);
    await goTo(p, 'galley'); await goTo(p, 'food'); await sleep(300);
    await p.evaluate(() => { const t = GMQRooms.THINGS.chief; GMQRooms.tapAt(t.x, t.y - 80); }); await idle(p);
    for (const g of ['cocoa', 'presents', 'badge', 'stick']) { await btn(p, new RegExp('Give her the ' + (g === 'stick' ? 'walking stick' : g))); await p.evaluate(() => { const t = GMQRooms.THINGS.chief; GMQRooms.tapAt(t.x, t.y - 80); }); await idle(p); }
    want('station: the Chief takes the cocoa, the presents, the badge and her stick', await p.evaluate(() => ['cocoa', 'presents', 'badge', 'stick'].every(k => S.tally.gave[k])), await p.evaluate(() => JSON.stringify(S.tally.gave)));
    await shot(p, 'tally_station_chief_free');
    const n = await p.evaluate(() => tFound());
    const want19 = ['keycard', 'ravi', 'pipes', 'vent', 'diary', 'notebook', 'height', 'seeds', 'cocoa', 'panel', 'mop', 'pipe', 'plan', 'nook', 'badge', 'stars'].filter(k => k !== 'pipes');
    const got = await p.evaluate(() => Object.keys(S.tally.found).filter(k => TSECRETS[k]));
    want('station: every secret on this route counted once', want19.every(k => got.indexOf(k) >= 0) && n === got.length, JSON.stringify(got));
    want('station: no page errors', !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close(); }


  // GALAXY DATABA (the main thread's review, 30 November): flying in Databa is not docking. Two reloads in space stay in space;
  // only a dock (a tap on the galaxy, or typed "dock") enters Tally Station, and never the old six-room ship.
  { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(FILE); await sleep(600); await p.evaluate(() => { skipIntro(); goSpace(); S.at = 'databa'; SP.to = null; save(); }); await sleep(500);
    await p.reload(); await sleep(900); await p.reload(); await sleep(900);
    want('databa: two reloads in Galaxy Databa stay in space', await p.evaluate(() => S.mode === 'space' && S.at === 'databa' && $('tallyview').hidden), await p.evaluate(() => S.mode));
    want('databa: the space words offer docking at Tally Station', await p.evaluate(() => hereWords().some(w => w[0] === 'dock' && /Tally Station/.test(w[1]))));
    await p.evaluate(() => act('dock')); await sleep(900);
    want('databa: typed "dock" docks at Tally Station, not the old ship', await p.evaluate(() => S.mode === 'tally' && !$('tallyview').hidden), await p.evaluate(() => S.mode));
    want('databa: docking shows no picker (it came at the start) and the room name shows', await p.evaluate(() => !$('cadpick') && getComputedStyle($('place')).visibility === 'visible'));
    await p.evaluate(() => { tPick(false); }); await sleep(300);
    const pk = await p.evaluate(() => ({ strip: lines.map(l => l.text || '').join(' | '), place: getComputedStyle($('place')).visibility }));
    want('databa: while the picker is open the strip says only "Pick your cadet." and the room name hides', pk.strip === 'Pick your cadet.' && pk.place === 'hidden', JSON.stringify(pk));
    await p.click('#cadpick [data-cad="6"]'); await sleep(600);
    want('databa: after the pick the room name is back', await p.evaluate(() => getComputedStyle($('place')).visibility === 'visible'));
    want('databa: no page errors', !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close(); }
  // THE MAIN ROAD WITHOUT SECRETS (Marc, 30 November, through the main thread: "Is the station still solvable without the secrets?").
  // A child who finds no secret and does no side job walks the main road to the end this version has. In 113: the first-aid kit,
  // the power back (the Teacher's button stands in for part 2's job), through the Observatory's door (never the vent), and the Chief freed.
  // Grows with each part: 114 adds the Handbook and the first jobs; 115 ends at launch.
  { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-hazards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(FILE); await sleep(600); await p.evaluate(() => { skipIntro(); S.cadet = 4; goStardust(); }); await sleep(1200);
    const route = to => p.evaluate(to => { const R = GMQRooms.ROOMS, from = S.tally.room, prev = { [from]: null }, q = [from], power = S.tally.power;      /* the doors only: never the vent, never a sealed door without power */
      while (q.length) { const a = q.shift(); if (a === to) break; R[a].spots.forEach(sp => { if (!sp.exit || sp.id === 'vent' || (sp.sealed && !power) || prev[sp.exit.to] !== undefined) return; prev[sp.exit.to] = a; q.push(sp.exit.to); }); }
      if (prev[to] === undefined) return null; const path = []; for (let r = to; r !== from; r = prev[r]) path.unshift(r); return path; }, to);
    const walkTo = async to => { const path = await route(to); if (!path) return false; for (const r of path) await goTo(p, r); return p.evaluate(to => S.tally.room === to, to); };
    const before = await p.evaluate(() => { const R = GMQRooms.ROOMS, seen = { docking: 1 }, q = ['docking']; while (q.length) { const a = q.shift(); R[a].spots.forEach(sp => { if (sp.exit && sp.id !== 'vent' && !sp.sealed && !seen[sp.exit.to]) { seen[sp.exit.to] = 1; q.push(sp.exit.to); } }); } return Object.keys(seen); });
    want('main road: before the power, every room but the Observatory is reached by doors alone (no vent, no secret)', before.length === 15 && before.indexOf('observatory') < 0, before.join(','));
    want('main road: the way to the Sick Bay', await walkTo('sickbay'));
    await tap(p, 'cupboard'); await btn(p, /first-aid kit/);
    want('main road: the first-aid kit is in plain sight (not a secret)', await p.evaluate(() => S.tally.pocket.indexOf('firstaid') >= 0 && tFound() === 0), await p.evaluate(() => JSON.stringify(S.tally.found)));
    await p.evaluate(() => tPowerBack()); await sleep(1200);
    want('main road: with the power, the Observatory is reached through its door', await walkTo('observatory'), await p.evaluate(() => S.tally.room));
    await p.evaluate(() => { const t = GMQRooms.THINGS.chief; GMQRooms.tapAt(t.x, t.y - 80); }); await idle(p); await btn(p, /first-aid kit/);
    want('main road: the cadet stands beside the Chief, not in front of her', await p.evaluate(() => Math.abs(S.tally.x - GMQRooms.THINGS.chief.x) > 120), await p.evaluate(() => [S.tally.x, GMQRooms.THINGS.chief.x]));
    const end = await p.evaluate(() => ({ chief: S.tally.chief, found: tFound(), finds: ((S.sd && S.sd.finds) || []).filter(f => /^tally-/.test(f)) }));
    want('main road: the Chief is freed, and not one secret was needed or found', end.chief === 'free' && end.found === 0 && !end.finds.length, JSON.stringify(end));
    want('main road: no page errors', !errs.length, errs.slice(0, 3).join(' | '));
    await ctx.close(); }
  // SERVER: a made-up cadet's station state goes to the real PHP server and comes back on another iPad
  let srv = null; try {
    const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqtally-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9800 + Math.floor(Math.random() * 90), URL = `http://127.0.0.1:${PORT}`;
    fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), path.join(WEB, 'play.html'));
    fs.mkdirSync(path.join(WEB, 'rooms', 'img'), { recursive: true }); for (const f of fs.readdirSync(path.join(ROOT, 'docs', 'rooms', 'img'))) if (/\.webp$/.test(f)) fs.copyFileSync(path.join(ROOT, 'docs', 'rooms', 'img', f), path.join(WEB, 'rooms', 'img', f));
    fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`); execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
    srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore' }); await sleep(900);
    let tc = ''; const T = async body => { const q = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = q.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return q.json(); };
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const login = async (p, pin) => { await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 }); await p.fill('#lc', CODE); await p.fill('#ln', 'Nova'); await p.fill('#lp', pin); await p.click('#try'); await p.waitForFunction(() => NET.on, null, { timeout: 15000 }); await sleep(1500); };
    const c1 = await b.newContext({ viewport: { width: 1180, height: 745 } }), p1 = await c1.newPage(), e1 = []; p1.on('pageerror', e => e1.push(e.message));
    await p1.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; });
    await login(p1, '1357');
    await p1.evaluate(() => { try { readOk(true); } catch (e) {} if (widget) closeToy(); S.storyTold = true; if (!S.ship) S.ship = 'Sparkling Satellite'; save(); goStardust(); }); await sleep(800);
    await p1.evaluate(() => { S.cadet = 7; save(); GMQRooms.setCadet(7); try { readOk(true); } catch (e) {} }); await sleep(400);
    await goTo(p1, 'entry'); await tap(p1, 'suit'); await btn(p1, /Look in the pockets/);
    const imgOk = await p1.evaluate(() => [...document.querySelectorAll('#tallyview .room[data-room="entry"] img.bg')].every(i => i.complete && i.naturalWidth > 0));
    want('server: the painted rooms load from rooms/img/ next to the game', imgOk);
    await p1.evaluate(() => save()); await sleep(4000);
    const c2 = await b.newContext({ viewport: { width: 820, height: 1180 } }), p2 = await c2.newPage(), e2 = []; p2.on('pageerror', e => e2.push(e.message));
    await p2.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; });
    await login(p2, '1357'); await sleep(1500);
    const back = await p2.evaluate(() => ({ t: S.tally && { r: S.tally.room, k: S.tally.found.keycard }, c: S.cadet, mode: S.mode }));
    want('server: on another iPad the station comes back (room, cadet, key card)', back.t && back.t.r === 'entry' && back.c === 7 && back.t.k && back.mode === 'tally', JSON.stringify(back));
    want('server: no page errors', !e1.length && !e2.length, e1.concat(e2).slice(0, 3).join(' | '));
    if (OUT) await p2.screenshot({ path: path.join(OUT, 'tally_server_upright.png') });
  } catch (e) { want('server part ran', false, e.message); } finally { if (srv) srv.kill(); }
  await b.close();
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'Tally Station, part 1: every check passed.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

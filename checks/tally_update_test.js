// Before the class link is updated, for a class that is ON TALLY STATION (the main thread, 1 December, version 118).
// class_update_test.js loads saves from the KIS station, Voltara, space and Chronosia, but none from Tally Station, and Marc's class
// is on Tally Station now, part-way through its jobs. This test makes seven Tally Station games on the class copy, in the middle of
// jobs, with the cadet standing where the old rooms let them stand (some of those spots are inside furniture in the new rooms),
// swaps the page for the new copy at the same address, and reloads. It checks:
//   - the new version is showing, and the cadet is in the same room;
//   - every job done, every thermometer read, the J9 packing (tally and tries) and the J12 notes are unchanged;
//   - the cadet's feet are on walkable floor (not inside a table), and a tap on the floor walks them;
//   - the world shows a cue toward an open job (a blinking thing here, or a glowing doorway), or the end of the road is said;
//   - an open job's panel opens again where the child left it; Hint answers; nothing is lost on a second reload; no page errors.
// Run:  node checks/tally_update_test.js [class copy] [new copy]      (defaults: docs/index.html, prototypes/kis_station_sketch.html)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), http = require('http');
/* [main thread, 3 December] the class copy carries Marc's server address (the gmq-api meta, his choice A). Taken out here, so a test never calls his real server. */
const noApi = buf => Buffer.from(String(buf).replace(/\n?<meta name="gmq-api"[^>]*>/, ''));
const OLD = noApi(fs.readFileSync(path.resolve(process.argv[2] || path.join(__dirname, '..', 'docs', 'index.html')))),
  NEW = fs.readFileSync(path.resolve(process.argv[3] || path.join(__dirname, '..', 'prototypes', 'kis_station_sketch.html'))); let serving = OLD;
const verOf = buf => (String(buf).match(/id="t_ver">([^<]*)</) || [0, '?'])[1], VOLD = verOf(OLD), VNEW = verOf(NEW);
// each state: the room, where the cadet's feet were (old stand points that the new rooms put inside furniture), and what to set
const STATES = [
  ['new on the station, by the crate (old stand)', 'docking', [610, 455], ''],
  ['the book done, at the log screen (old stand)', 'hangar', [450, 640], 'J.done.j2 = true; J.asked4 = true;'],
  ['two thermometers read, in the Greenhouse', 'greenhouse', null, 'J.done.j2 = true; J.done.j3 = true; J.asked4 = true; J.rec = {0: 20, 1: 21};'],
  ['the power back, the Chief stuck, at the Sick Bay cupboard (old stand)', 'sickbay', [700, 470], 'J.done.j2 = J.done.j3 = J.done.j4 = J.done.j5 = J.done.j6 = true; J.asked4 = J.asked56 = true; tPowerBack(true); t.chief = "stuck";'],
  ['the Chief free, the stores sorted, by Nok\'s cup (old stand)', 'galley', [1350, 830], 'J.done.j2 = J.done.j3 = J.done.j4 = J.done.j5 = J.done.j6 = J.done.j7 = true; J.asked4 = J.asked56 = J.askedC = J.asked9 = J.asked12 = true; tPowerBack(true); t.chief = "free";'],
  ['packing the food, two trips failed, the panel open', 'food', null, 'J.done.j2 = J.done.j3 = J.done.j4 = J.done.j5 = J.done.j6 = J.done.j7 = J.done.j8 = true; J.asked4 = J.asked56 = J.askedC = J.asked9 = J.asked12 = true; tPowerBack(true); t.chief = "free"; J.j9 = null;', 'j9'],
  ['every built job done', 'control', null, 'J.done.j2 = J.done.j3 = J.done.j4 = J.done.j5 = J.done.j6 = J.done.j7 = J.done.j8 = J.done.j9 = J.done.j12 = true; J.asked4 = J.asked56 = J.askedC = J.asked9 = J.asked12 = true; tPowerBack(true); t.chief = "free";']];
(async () => {
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); r.end(serving); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const URL = `http://127.0.0.1:${srv.address().port}/`;
  const b = await chromium.launch(), bad = [], notes = [];
  for (const [name, room, feet, code, job] of STATES) { serving = OLD;
    const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
    try {
      await p.goto(URL); await p.waitForTimeout(700);
      if (await p.locator('#cadpick').count()) { await p.click('#cadpick [data-cad="2"]'); await p.waitForTimeout(300); }
      await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await p.waitForTimeout(1200);
      await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
      await p.evaluate(([room, feet, code]) => { const t = TS(), J = TJ(); if (!J.rec) J.rec = {}; (new Function('t', 'J', code))(t, J); t.room = room; if (feet) { t.x = feet[0]; t.y = feet[1]; } save(); TALLY.api.refresh(); tLight(); }, [room, feet, code]);
      await p.waitForTimeout(600);
      if (job === 'j9') {      // open J9 the old way, pack it short twice, through the old page's own panel
        await p.evaluate(() => { const J = TJ(); J.seen.batt = true; tjJ9Start(); });
        await p.waitForTimeout(400);
        const st = await p.evaluate(() => { const s = TJ().j9; return s ? { step: s.step } : null; });
        if (!st) bad.push(`"${name}": the class copy did not open J9 (the test's way in is wrong)`);
        else { await p.evaluate(() => { const s = TJ().j9, v = tjNums3(); s.step = 'pack'; s.crate = 0; v.packs.forEach((q, j) => { s.n[0][j] = j === 0 ? 3 : 1; s.n[1][j] = 1; }); s.tally = [[30, 15, 15, 15], [15, 15, 15, 15]]; s.tries = 2; s.trips = 2; save(); tjJ9(); }); await p.waitForTimeout(300); }
      }
      const before = await p.evaluate(() => { save(); const J = TJ(), t = TS(); return { ver: $('t_ver').textContent, mode: S.mode, room: t.room, done: Object.keys(J.done).filter(k => J.done[k]).sort().join(','), rec: JSON.stringify(J.rec || {}), j9: JSON.stringify(J.j9 || null), j12: JSON.stringify(J.j12 || null), chief: t.chief, power: !!t.power, jobOpen: !!($('tjob') && !$('tjob').hidden), cards: S.cards.length }; });
      if (before.ver !== VOLD) bad.push(`"${name}": the class copy shows ${before.ver}`);
      serving = NEW; await p.reload(); await p.waitForTimeout(1500);
      for (let k = 0; k < 10 && await p.locator('#cadpick').count(); k++) { await p.click('#cadpick [data-cad="2"]').catch(() => {}); await p.waitForTimeout(300); }
      const after = await p.evaluate(() => { const J = TJ(), t = TS(), R = GMQRooms.ROOMS[t.room], st = GMQRooms.state || {}; const fx = st.x != null ? st.x : t.x, fy = st.y != null ? st.y : t.y;
        const inFurn = (R.furniture || []).some(f => fx >= f[0] && fx <= f[2] && fy >= f[1] && fy <= f[3]);
        const o = tOpenJobs(), el = TALLY.api.roomEls[t.room], blinks = el ? el.querySelectorAll('.t-tcue .tblink, .t-tface .tblink').length : 0;
        return { ver: $('t_ver').textContent, mode: S.mode, room: t.room, done: Object.keys(J.done).filter(k => J.done[k]).sort().join(','), rec: JSON.stringify(J.rec || {}), j9: JSON.stringify(J.j9 || null), j12: JSON.stringify(J.j12 || null), chief: t.chief, power: !!t.power, cards: S.cards.length,
          feet: [Math.round(fx), Math.round(fy)], walk: GMQRooms.walkable(R, fx, fy), inFurn, open: o.length, here: o.filter(x => x.room === t.room).length, blinks, door: (tCueDoor(t.room) || [])[1] || null, jobOpen: !!($('tjob') && !$('tjob').hidden), jobText: $('tjob') && !$('tjob').hidden ? $('tjob').innerText.slice(0, 160) : '' }; });
      if (after.ver !== VNEW) bad.push(`"${name}": after the update the page shows ${after.ver}`);
      for (const k of ['mode', 'room', 'done', 'rec', 'j9', 'j12', 'chief', 'power', 'cards']) if (before[k] !== after[k]) bad.push(`"${name}": ${k} was ${before[k]}, is ${after[k]} after the update`);
      if (!after.walk || after.inFurn) bad.push(`"${name}": the cadet's feet are at ${after.feet}, ${after.inFurn ? 'inside furniture' : 'not on walkable floor'}`);
      if (after.open && !(after.blinks > 0 && (after.here > 0 || after.door))) bad.push(`"${name}": no cue toward an open job in the ${after.room} (${JSON.stringify(after).slice(0, 200)})`);
      if (before.jobOpen && !after.jobOpen) notes.push(`  note: "${name}": the job panel was open before the update; after the reload it is closed (the child taps the thing again)`);
      // a tap on open floor walks the cadet
      const walked = await p.evaluate(async () => { try { tjClose(); } catch (e) {} const t = TS(), R = GMQRooms.ROOMS[t.room], x0 = t.x, y0 = t.y; let tgt = null;
        for (let y = 600; y < 950 && !tgt; y += 20) for (let x = 300; x < 1700; x += 20) if (GMQRooms.walkable(R, x, y) && Math.hypot(x - x0, y - y0) > 200 && !R.spots.some(s => x >= s.box[0] && x <= s.box[2] && y >= s.box[1] && y <= s.box[3])) { tgt = [x, y]; break; }
        if (!tgt) return 'no floor found'; GMQRooms.tapAt(tgt[0], tgt[1]); await new Promise(r => setTimeout(r, 2500)); const s = GMQRooms.state || t; return Math.hypot(s.x - x0, s.y - y0) > 50 ? '' : `the cadet did not move from ${Math.round(x0)},${Math.round(y0)} toward ${tgt}`; });
      if (walked) bad.push(`"${name}": a tap on the floor: ${walked}`);
      await p.evaluate(() => act('hint')); const hint = await p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
      if (!/^Open jobs: |That's all I need for today|Operation Stardust is complete/.test(hint)) bad.push(`"${name}": Hint said: ${hint.slice(0, 160)}`);
      if (job === 'j9') { await p.evaluate(() => { try { tjJ9(); } catch (e) {} }); await p.waitForTimeout(300); const s = await p.evaluate(() => { const s = TJ().j9; return { tries: s.tries, trips: s.trips, n0: s.n[0].join(','), open: !$('tjob').hidden }; }); if (!s.open || s.tries !== 2) bad.push(`"${name}": J9 after the update: ${JSON.stringify(s)}`); }
      const mid = await p.evaluate(() => { save(); return JSON.stringify([TJ().done, TJ().rec, TJ().j9, TS().room]); }); await p.reload(); await p.waitForTimeout(1200);
      for (let k = 0; k < 10 && await p.locator('#cadpick').count(); k++) { await p.click('#cadpick [data-cad="2"]').catch(() => {}); await p.waitForTimeout(300); }
      const again = await p.evaluate(() => JSON.stringify([TJ().done, TJ().rec, TJ().j9, TS().room])); if (mid !== again) bad.push(`"${name}": a second reload changed the game`);
      notes.push(`${name}: ${before.ver} -> ${after.ver}; in the ${after.room}; jobs done [${after.done}]; feet ${after.feet} (old ${feet ? feet : 'room start'}) on floor: ${after.walk && !after.inFurn}; open jobs ${after.open} (here ${after.here}, blinking ${after.blinks}, door to ${after.door}); Hint: "${hint.slice(0, 70)}..."`);
    } catch (e) { bad.push(`"${name}": stopped: ${String(e.message).split('\n')[0]}`); }
    if (errs.length) bad.push(`"${name}": errors on the page: ${errs.slice(0, 3).join(' | ')}`);
    await ctx.close(); }
  await b.close(); srv.close();
  console.log(`class copy: ${VOLD}. new copy: ${VNEW}.`); notes.forEach(x => console.log(x));
  if (bad.length) { console.log('\nFAILED:'); bad.forEach(x => console.log('  ' + x)); }
  console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0); })().catch(e => { console.error('FAILED', String(e.message).split('\n')[0]); process.exit(1); });

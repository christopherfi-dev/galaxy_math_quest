// [140.2] Ossaline, walked by taps as a child does (the story reviewer, 11 December: OS07 had no floor a cadet could walk on, and every tap
//   there threw "Cannot read properties of null (reading '0')"; ossaline_test calls osSpot directly, so it never saw it). Run from the repo root:
//   node checks/ossaline_walk_test.js [outdir]
//   At 1180x745, 820x1180 and 390x844: every Ossaline screen has ground to walk on, its start is on it, and its ways are tappable above the
//   game's bar (y 1000). On OS07: a tap on the ground walks the cadet there; a tap on the spouts and on the stones answers in the story; the
//   way onto the Flats answers ("not yet" in slice 1); the way back walks to the Wait-House. Ways towards the viewer walk back: OS08 to OS07,
//   OS12 to OS11. All by real mouse taps on the picture, never by calling the handlers. No page errors.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2];
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch();
  for (const [nm, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, reducedMotion: 'reduce' }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await sleep(700); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {}
    await p.evaluate(() => { skipIntro(); S.storyTold = true; goOssaline(); }); await sleep(1500);
    const read = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    const last = () => p.evaluate(() => (lines.slice(-1)[0] || {}).text || '');
    const idle = async () => { for (let i = 0; i < 80; i++) { await sleep(100); if (await p.evaluate(() => OSS.api && !OSS.api.walking && !OSS.api.busy)) break; } await sleep(200); await read(); };
    const put = r => p.evaluate(r => { closeToy(); osJobClose(); const R = OSS.api.ROOMS[r]; OSS.api.place(r, R.start.x, R.start.y); OSP().room = r; save(); osRefresh(); }, r);
    /* a real tap: the logical point (2000 x 1125) turned into a point on the screen, through the room's own picture */
    const tap = async (x, y) => { const at = await p.evaluate(([x, y]) => { const el = OSS.api.roomEls[OSP().room], r = el.getBoundingClientRect(); return [r.left + x / 2000 * r.width, r.top + y / 1125 * r.height, r.width, r.height]; }, [x, y]);
      await p.evaluate(() => closeToy()); await p.mouse.click(at[0], at[1]); await sleep(150); return at; };
    await read();
    const rooms = await p.evaluate(() => Object.keys(OSR).map(r => { const R = OSS.api.ROOMS[r]; let cells = 0; for (let y = 300; y < 1000; y += 20) for (let x = 0; x < 2000; x += 40) if (OSS.api.walkable(R, x, y)) cells++;
      return { r, cells, start: OSS.api.walkable(R, R.start.x, R.start.y), lowWays: (OSR[r].ways || []).filter(v => v[1][1] >= 1000).map(v => v[0]) }; }));
    want(`${nm}: every Ossaline screen has ground to walk on, and its start is on it`, rooms.every(q => q.cells > 20 && q.start), rooms.filter(q => q.cells <= 20 || !q.start));
    want(`${nm}: every way can be tapped above the game's bar`, rooms.every(q => !q.lowWays.length), rooms.filter(q => q.lowWays.length));
    await put('os07'); await sleep(300); await read();
    const st0 = await p.evaluate(() => [OSP().x, OSP().y]); await tap(600, 965); await idle(); const st1 = await p.evaluate(() => [OSP().x, OSP().y, OSP().room]);
    want(`${nm}: OS07, a tap on the ground walks the cadet there`, st1[2] === 'os07' && Math.abs(st1[0] - 600) < 120 && st1[0] !== st0[0], [st0, st1]);
    if (nm === 'ipad' && OUT) await p.screenshot({ path: path.join(OUT, 'os07_walked.png') });
    await tap(1000, 530); await idle(); want(`${nm}: OS07, a tap on the spouts answers`, /holes|spout|rim/i.test(await last()), await last());
    await tap(1500, 800); await idle(); want(`${nm}: OS07, a tap on the stones answers`, (await last()).length > 10, await last());
    await tap(1000, 900); await idle(); want(`${nm}: OS07, the way onto the Flats answers (not yet, in slice 1)`, /stay off|not yet|turning/i.test(await last()) && await p.evaluate(() => OSP().room) === 'os07', await last());
    await tap(180, 990); await idle(); await sleep(400); want(`${nm}: OS07, the way back walks to the Wait-House`, await p.evaluate(() => OSP().room) === 'os06', await p.evaluate(() => OSP().room));
    await p.evaluate(() => { const q = OSP(); q.f.cross1 = true; q.f.cross2 = true; q.p2.solved = true; save(); }); await put('os08'); await sleep(300);
    await tap(1000, 970); await idle(); await sleep(400); want(`${nm}: OS08, the way towards the viewer walks back to OS07`, await p.evaluate(() => OSP().room) === 'os07', await p.evaluate(() => OSP().room));
    await put('os12'); await sleep(300); await tap(915, 970); await idle(); await sleep(400); want(`${nm}: OS12, the way towards the viewer walks back to OS11`, await p.evaluate(() => OSP().room) === 'os11', await p.evaluate(() => OSP().room));
    want(`${nm}: no page errors`, errs.length === 0, errs); await ctx.close(); }
  await b.close(); console.log(`${n} checks, ${bad.length} failed`); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exitCode = bad.length ? 1 : 0; })();

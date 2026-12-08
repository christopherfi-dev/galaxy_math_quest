// Painted rooms test page check (painted rooms thread, 28 November 2026).
// Run from the repo root:  node checks/rooms_test.js [outdir]
// Serves docs/ itself on a free port. Needs Playwright with Chromium (pre-installed in the cloud sessions).
// Checks: walk maps (every stand point can be reached from every other), the number rule on 10,000 seeds,
// a child's play-through with wrong orders, leaving and coming back, closing and reopening,
// pictures at iPad sideways, iPad upright, phone upright and phone sideways, and measures.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'docs');
const OUT = process.argv[2] || path.join(require('os').tmpdir(), 'gmq_rooms_pictures');   // PNGs; pass a folder to keep them
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.js': 'text/javascript' };
const server = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
});
let fails = 0;
function ok(c, msg) { console.log((c ? 'PASS ' : 'FAIL ') + msg); if (!c) fails++; }

(async () => {
  await new Promise(r => server.listen(0, r));
  const URL = 'http://localhost:' + server.address().port + '/rooms/';
  const browser = await chromium.launch();

  // ---------- 1. walk maps and the number rule ----------
  {
    const p = await browser.newPage({ viewport: { width: 1180, height: 745 } });
    await p.goto(URL + '?seed=1'); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(500);
    const r = await p.evaluate(() => {
      const G = GMQRooms, out = [];
      for (const id in G.ROOMS) {
        const R = G.ROOMS[id], pts = [['start', [R.start.x, R.start.y]]];
        R.spots.forEach(s => { pts.push([s.id, s.stand]); }); for (const o in G.ROOMS) G.ROOMS[o].spots.forEach(s => { if (s.exit && s.exit.to === id) pts.push([o + '>' + s.id + '.walkIn', s.exit.walkIn], [o + '>' + s.id + '.enter', s.exit.enter]); });
        for (const k in G.THINGS) if (G.THINGS[k].room === id) { pts.push([k + '.stand', G.THINGS[k].stand]); pts.push([k + '.foot', [G.THINGS[k].x, G.THINGS[k].y], true]); }
        pts.forEach(([n, q, foot]) => out.push({ id, n, walk: G.walkable(R, q[0], q[1]), foot: !!foot }));
        let unreached = 0;
        pts.forEach(a => pts.forEach(b => { if (!a[2] && !b[2] && !G.findPath(R, a[1], b[1])) unreached++; }));
        out.push({ id, n: 'pairs', unreached });
      }
      let bad = 0; const seen = new Set();
      for (let s = 0; s < 10000; s++) { const t = G.bayTemp(s); seen.add(t); if (!(Number.isInteger(t) && t >= 9 && t <= 17)) bad++; }
      const tq = new Set(); let tbad = 0;
      const orders = new Set();
      for (let s = 0; s < 10000; s++) { const qs = [0, 1, 2].map(i => GMQRooms.tankQuarters(s, i)); orders.add(qs.join('')); qs.forEach(q => tq.add(q)); if (new Set(qs).size !== 3 || qs.some(q => !(q >= 1 && q <= 3))) tbad++; }
      if (orders.size !== 6) tbad++;
      return { out, bad, seen: [...seen].sort((a, b) => a - b), tbad, tq: [...tq].sort() };
    });
    r.out.filter(o => o.n !== 'pairs' && !o.foot).forEach(o => ok(o.walk, `${o.id}: ${o.n} stands on the floor`));
    r.out.filter(o => o.foot).forEach(o => ok(o.walk, `${o.id}: ${o.n} (a thing stands on the floor)`));
    r.out.filter(o => o.n === 'pairs').forEach(o => ok(o.unreached === 0, `${o.id}: every stand point reaches every other (${o.unreached} not)`));
    ok(r.tbad === 0 && r.tq.length === 3, `tank gauges on 10,000 seeds: 1, 2 and 3 quarters full, three different tanks, all six orders used`);
    ok(r.bad === 0 && r.seen.length === 9, `bay temperature on 10,000 seeds: whole numbers 9 to 17, all nine used (${r.seen.join(',')})`);
    await p.close();
  }

  // ---------- 2. a child's play-through, with pictures ----------
  async function play(vp, tag, opts = {}) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    let bytes = 0; p.on('response', async res => { try { const b = await res.body(); bytes += b.length; } catch (e) {} });
    await p.goto(URL + '?seed=7'); await p.evaluate(() => localStorage.clear()); await p.reload();
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(400);
    bytes = 0; await p.reload(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(600);
    const loadBytes = await p.evaluate(() => performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).reduce((a, e) => a + (e.transferSize || e.encodedBodySize || 0), 0));
    const idle = async () => { await p.waitForFunction(() => !GMQRooms.walking && !GMQRooms.busy, null, { timeout: 15000 }); await p.waitForTimeout(80); };
    const tap = async (x, y) => {
      const b = await p.evaluate(() => { const r = document.getElementById('stage').getBoundingClientRect(); return [r.left, r.top, r.width / 2000]; });
      await p.mouse.click(b[0] + x * b[2], b[1] + y * b[2]); await p.waitForTimeout(60); await idle();
    };
    const said = () => p.textContent('#say');
    const btn = async (re) => { const l = p.locator('#acts button', { hasText: re }); if (!(await l.count())) return false; await l.first().click(); await p.waitForTimeout(60); await idle(); return true; };
    const shot = async (n) => { if (opts.shots) await p.screenshot({ path: path.join(OUT, `${tag}_${n}.png`) }); };
    const st = () => p.evaluate(() => JSON.parse(JSON.stringify(GMQRooms.state)));

    await shot('1_dark_start');
    await tap(1420, 600);                                             // the robot, before you have a battery
    ok(/battery is flat/.test(await said()), `${tag}: the sleeping robot says its battery is flat`);
    ok(!(await p.locator('#acts button', { hasText: /battery/ }).count()), `${tag}: no "give" button without the battery`);
    await tap(1180, 900);                                             // walk about: frame timing while walking
    await p.evaluate(() => { GMQRooms.frameTimes.length = 0; GMQRooms.workTimes.length = 0; });
    await tap(400, 900); await tap(1500, 600);
    const frames = await p.evaluate(() => GMQRooms.frameTimes.slice()); const work = await p.evaluate(() => GMQRooms.workTimes.slice()).then(a => a.sort((x, y) => x - y));
    await tap(1200, 290);                                             // the light switch
    ok(/switch/.test(await said()), `${tag}: the switch answers`);
    await btn(/Pull it up/); await p.waitForTimeout(1600);
    ok((await st()).lit, `${tag}: the lights come on`);
    await shot('2_lit');
    await tap(80, 680);                                               // the wall screen with the child's number
    const T = await p.evaluate(() => GMQRooms.bayTemp(7));
    ok(new RegExp(T + ' degrees').test(await said()), `${tag}: the wall screen gives this child's number (seed 7: ${T})`);
    ok((await p.textContent('#readout')) === T + '°', `${tag}: the number drawn on the painted screen matches`);
    await btn(/Look closely/); await shot('3_closeup_number'); await btn(/Step back/);
    await tap(750, 380); await btn(/Open the book/); await shot('4_book');
    ok(/supply ship/i.test(await p.textContent('#pgL')), `${tag}: the book's words come from the game`);
    await btn(/Close the book/);
    await tap(1000, 300);                                             // north: the station door
    ok((await st()).room === 'entry', `${tag}: the station door leads north to the Entry Hall`);
    await shot('5_entry_hall');
    await tap(1330, 250); await btn(/Look closely/);
    ok(/Nok/.test(await p.textContent('#gauge')), `${tag}: the duty board's words come from the game`);
    await shot('6_duty_board'); await btn(/Step back/);
    await tap(660, 300); await btn(/Look in the pockets/);
    ok((await st()).pocket.includes('card'), `${tag}: the key card is in the hanging suit's pocket`);
    await tap(250, 500);                                              // west: the Galley, then north to the Living Quarters, then west to the Greenhouse (the board)
    ok((await st()).room === 'galley', `${tag}: the Entry Hall's left doorway leads west to the Galley`);
    await tap(1000, 250);
    ok((await st()).room === 'living', `${tag}: the Galley's back door leads north to the Living Quarters`);
    await tap(230, 500);
    ok((await st()).room === 'greenhouse', `${tag}: the Living Quarters' left doorway leads west to the Greenhouse`);
    await shot('7_greenhouse');
    await tap(700, 560); await btn(/Open the tin/);
    ok(/crumbs/.test(await said()), `${tag}: the tin holds only crumbs`);
    await p.reload(); await p.waitForTimeout(800);                    // close the game and open it again
    let s = await st();
    ok(s.room === 'greenhouse' && s.pocket.includes('card') && s.lit && s.tinOpen, `${tag}: after reopening: same room, the card, the tin open, the lights still on`);
    await tap(1500, 615); await btn(/Take the battery/);
    ok((await st()).pocket.includes('battery'), `${tag}: the battery is taken`);
    await tap(1750, 500);
    ok((await st()).room === 'living', `${tag}: the Greenhouse's right doorway leads back to the Living Quarters`);
    await tap(1000, 960); await tap(1750, 500);
    ok((await st()).room === 'entry', `${tag}: south to the Galley, then east to the Entry Hall`);
    await tap(1000, 960);                                             // south: the walkway between the wall ends
    ok((await st()).room === 'docking', `${tag}: the Entry Hall's south gap leads to the Docking Bay`);
    s = await st();
    await tap(s.rx, s.ry - 50);
    ok(!(await p.locator('#acts button', { hasText: /battery|key card/i }).count()), `${tag}: no button names the thing to use (Marc, 8 December)`);
    await btn(/Try something from your Bag/); const wrong = await p.locator('#acts button').filter({ hasNotText: /battery/i }).count();
    if (wrong) { await p.locator('#acts button').filter({ hasNotText: /battery/i }).first().click(); await p.waitForTimeout(60); await idle(); ok(/Nothing happens/.test(await said()) && !(await st()).robotAwake, `${tag}: the wrong thing from the Bag does nothing`); }
    await tap(s.rx, s.ry - 50); await btn(/Try something from your Bag/); await btn(/battery/i);
    ok((await st()).robotAwake && !(await st()).pocket.includes('battery'), `${tag}: the robot wakes and the battery is used`);
    await tap(1720, 600);                                             // east: the Hangar
    s = await st();
    ok(s.room === 'hangar' && s.robotRoom === 'hangar', `${tag}: the archway leads east to the Hangar, and the robot comes too`);
    await p.waitForTimeout(1200); await shot('8_hangar');
    await tap(1200, 330); await btn(/Look closely/);
    const q = await p.evaluate(() => [0, 1, 2].map(i => document.querySelectorAll('#gauge svg')[i] ? 1 : 0).reduce((a, b) => a + b, 0));
    ok(q === 3, `${tag}: the three gauges are drawn by the game in the close-up`);
    await shot('9_tanks'); await btn(/Step back/);
    await tap(540, 540); await btn(/Try something from your Bag/); await btn(/key card/i);
    ok(/hello/.test(await said()), `${tag}: the key card wakes the launch console`);
    await tap(800, 900); await p.waitForTimeout(1200);                // the robot follows
    s = await st();
    ok(Math.hypot(s.rx - s.x, s.ry - s.y) < 260, `${tag}: the robot follows the cadet (${Math.round(Math.hypot(s.rx - s.x, s.ry - s.y))} away)`);
    await tap(1000, 1060);                                            // a tap on the bar does nothing
    ok(Math.abs((await st()).y - s.y) < 1, `${tag}: a tap on the game's bar does not move the cadet`);
    await tap(400, 985);
    ok((await st()).y < 990, `${tag}: the cadet never walks into the bar`);
    ok(errs.length === 0, `${tag}: no errors in the console${errs.length ? ': ' + errs.join(' | ') : ''}`);

    const cdp = await ctx.newCDPSession(p); await cdp.send('Performance.enable');
    const m = (await cdp.send('Performance.getMetrics')).metrics.reduce((a, x) => (a[x.name] = x.value, a), {});
    await ctx.close();
    frames.sort((a, b) => a - b);
    const pp = await (async () => 0)();
    return { work: work, loadBytes, heapMB: m.JSHeapUsedSize / 1048576, med: frames[Math.floor(frames.length / 2)], p95: frames[Math.floor(frames.length * 0.95)], n: frames.length };
  }

  const sizes = [['ipad_sideways', { width: 1180, height: 745 }], ['ipad_upright', { width: 820, height: 1180 }], ['phone_upright', { width: 390, height: 844 }], ['phone_sideways', { width: 844, height: 390 }]];
  const meas = {};
  for (const [tag, vp] of sizes) meas[tag] = await play(vp, tag, { shots: true });
  console.log('\nMEASURES (Chromium on Linux, not an iPad):');
  for (const k in meas) { const m = meas[k]; console.log(`  ${k}: first load ${(m.loadBytes / 1024).toFixed(0)} KB; JS heap ${m.heapMB.toFixed(1)} MB; frame while walking: median ${m.med.toFixed(1)} ms, 95th ${m.p95.toFixed(1)} ms (${m.n} frames); the page's own work in a frame: median ${m.work[Math.floor(m.work.length/2)].toFixed(2)} ms, slowest ${m.work[m.work.length-1].toFixed(2)} ms`); }
  // the dark: options A, B and C (switches on the page)
  {
    const p = await browser.newPage({ viewport: { width: 1180, height: 745 } });
    await p.goto(URL + '?seed=7'); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(600);
    const op = () => p.evaluate(() => getComputedStyle(document.getElementById('dark')).opacity);
    ok((await op()) === '1' && await p.evaluate(() => GMQRooms.state.darkOpt === 'a1'), 'the standard is A1 (Marc, 29 Nov): the darkness layer is on in a dark room from the start');
    await p.click('#tests [data-a="painted"]'); await p.waitForTimeout(1600);
    ok((await op()) === '0', 'dark A0 (as painted, test switch): no extra darkness');
    await p.click('#tests [data-a="a2"]'); await p.waitForTimeout(1600);
    ok((await op()) === '1', 'dark A2: the darkness layer is on in a dark room');
    await p.click('#lightsBtn'); await p.waitForTimeout(1600);
    ok((await op()) === '0', 'dark A2: the darkness lifts when the lights come on');
    const vis = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); return e ? +getComputedStyle(e).opacity : -1; }, sel);
    ok((await vis('[data-room="entry"] .onlyLit')) === 1 && (await vis('[data-room="hangar"] .onlyDark')) === 0, 'B shows with the lights on; C hides');
    await p.click('#lightsBtn'); await p.waitForTimeout(1600);
    ok((await vis('[data-room="entry"] .onlyLit')) === 0 && (await vis('[data-room="hangar"] .onlyDark')) === 1, 'B hides in the dark; C glows');
    await p.click('#tests [data-t="showC"]');
    ok(await p.evaluate(() => document.getElementById('stage').classList.contains('noC')), 'the C switch turns the glow paint off');
    await p.reload(); await p.waitForTimeout(600);
    ok(await p.evaluate(() => GMQRooms.state.darkOpt === 'a2' && GMQRooms.state.showC === false), 'the switches are remembered after reopening');
    await p.close();
  }
  // Chronosia's first screen (?world=chronosia): the outdoor size rule, walking, the sky's life
  {
    const p = await browser.newPage({ viewport: { width: 1180, height: 745 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL + '?world=chronosia&seed=3'); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
    ok(await p.evaluate(() => GMQRooms.WORLD === 'chrono' && GMQRooms.state.room === 'landing'), 'Chronosia: starts on the Landing Field');
    const sizes = await p.evaluate(() => { const R = GMQRooms.ROOMS.landing, d = R.depth, h = y => d.hBack + (d.hFront - d.hBack) * (y - d.yBack) / (d.yFront - d.yBack); return [h(562) / 1125, h(990) / 1125]; });
    ok(Math.abs(sizes[0] - 0.12) < 0.005 && Math.abs(sizes[1] - 0.27) < 0.005, `Chronosia: the cadet is 12% tall at the back and 27% at the front (${(sizes[0] * 100).toFixed(1)}%, ${(sizes[1] * 100).toFixed(1)}%)`);
    const b = await p.evaluate(() => { const r = document.getElementById('stage').getBoundingClientRect(); return [r.left, r.top, r.width / 2000]; });
    await p.mouse.click(b[0] + 1600 * b[2], b[1] + 750 * b[2]); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 15000 });
    ok(/burrow/.test(await p.textContent('#say')), 'Chronosia: tapping the burrow walks there and says what it is');
    ok(!(await p.isVisible('#tests')), 'Chronosia: the dark switches are hidden (it is afternoon)');
    await p.waitForTimeout(4000);
    ok(await p.evaluate(() => [...document.querySelectorAll('[data-room="landing"] img')].filter(i => /kx3_(cloud|leaf|bird)/.test(i.src)).length >= 5), 'Chronosia: the sky has its moving things (Marc\'s KX3 clouds, leaves and bird)');
    // the path on the right leads to the Cave Mouth (the board's way), and its right-hand path to Tower Square (joined for the test only)
    await p.mouse.click(b[0] + 1960 * b[2], b[1] + 880 * b[2]); await p.waitForFunction(() => !GMQRooms.walking && !GMQRooms.busy && GMQRooms.state.room === 'cave', null, { timeout: 15000 });
    ok(await p.evaluate(() => GMQRooms.state.room === 'cave'), 'Chronosia: the path on the right leads to the Cave Mouth (KD3)');
    await p.waitForTimeout(400);
    // [8 December] the cave mouth leads into the Dark Cave: daylight at the way in, black beyond (rule R18); a light is needed only further in
    await p.mouse.click(b[0] + 1265 * b[2], b[1] + 470 * b[2]); await p.waitForFunction(() => !GMQRooms.walking && !GMQRooms.busy && GMQRooms.state.room === 'darkcave', null, { timeout: 15000 }); await p.waitForTimeout(400);
    ok(/black/.test(await p.textContent('#say')) && await p.evaluate(() => !!document.querySelector('[data-room="darkcave"] [data-draw="black"]')), 'Chronosia: tapping the cave walks in: daylight behind, black ahead');
    await p.screenshot({ path: path.join(OUT, 'chrono_cave.png') });
    await p.mouse.click(b[0] + 150 * b[2], b[1] + 500 * b[2]); await p.waitForFunction(() => !GMQRooms.walking && !GMQRooms.busy && GMQRooms.state.room === 'cave', null, { timeout: 15000 }); await p.waitForTimeout(400);
    // east to the Ring of Stones, over the ford to the Portal Terrace, back to the Council Hall and west past the Chart House to Tower Square
    // [8 December, painted Chronosia step 1: the test-only joins are gone; every way is the board's]
    const go = async (x, y, room) => { await p.mouse.click(b[0] + x * b[2], b[1] + y * b[2]); await p.waitForFunction(r => !GMQRooms.walking && !GMQRooms.busy && GMQRooms.state.room === r, room, { timeout: 15000 }); await p.waitForTimeout(400); };
    await go(1960, 900, 'ring'); ok(await p.evaluate(() => GMQRooms.state.room === 'ring'), 'Chronosia: the Cave Mouth\'s right-hand path leads to the Ring of Stones (KD4)');
    await p.mouse.click(b[0] + 1560 * b[2], b[1] + 530 * b[2]); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 15000 });
    ok(/cannot reach/.test(await p.textContent('#say')), 'Chronosia: the boat\'s post is out of reach, and the words say so');
    await go(720, 570, 'portal'); ok(true, 'Chronosia: the ford crosses to the Portal Terrace (KC4)');
    await go(890, 520, 'hall'); await go(40, 880, 'chart'); await go(40, 880, 'square'); ok(await p.evaluate(() => GMQRooms.state.room === 'square'), 'Chronosia: the Portal Terrace\'s back path leads to the Council Hall (KB4), and west past the Chart House (KB3) to Tower Square (KB2), as on the board');
    // read the time from the drawn hands, not from words: the minute hand must sit ON the 4th minute tick (so it cannot be read as 5:05)
    const readClock = (sel) => p.evaluate((sel) => { const c = document.querySelector(sel); if (!c) return null;
      const m = +c.querySelector('[data-hand="minute"]').dataset.angle, h = +c.querySelector('[data-hand="hour"]').dataset.angle;
      const ticks = c.querySelectorAll('[data-tick]').length, nums = c.querySelectorAll('text').length;
      return { m, h, minute: m / 6, hour: Math.floor(h / 30), hourMatches: Math.abs((h % 30) * 2 - m / 6) < 0.01, tick4: !!c.querySelector('[data-tick="4"]'), ticks, nums }; }, sel);
    const small = await readClock('[data-room="square"] [data-clock="small"]');
    ok(small && small.minute === 4 && small.hour === 5 && small.hourMatches && small.tick4 && small.ticks === 48,
       `Chronosia: the painted clock reads 5:04 from its hands, with the 48 minute ticks the game adds (${JSON.stringify(small)})`);
    await p.waitForTimeout(600);
    await p.mouse.click(b[0] + 1000 * b[2], b[1] + 200 * b[2]); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 15000 }); await p.waitForTimeout(200);
    const big = await readClock('[data-clock="big"]');
    ok(big && big.minute === 4 && big.hour === 5 && big.hourMatches && big.ticks === 60 && big.nums === 12, `Chronosia: tapping the clock opens it big: 60 ticks, 12 numbers, 5:04 (${JSON.stringify(big)})`);
    ok(!/\d/.test(await p.textContent('#say')), 'Chronosia: the words do not say the time (the child reads it)');
    await p.screenshot({ path: path.join(OUT, 'chrono_clock_closeup.png') });
    await p.locator('#acts button', { hasText: /Back/ }).click(); await p.waitForTimeout(200);
    // west past the Hollow Tree to Tick Lane: its six door clocks are covered by the game's blank faces with 5:04
    await go(40, 860, 'hollow'); await go(40, 880, 'lane');
    const doors = await p.evaluate(() => [...document.querySelectorAll('[data-room="lane"] [data-clock^="door"]')].map(c => ({ m: +c.querySelector('[data-hand="minute"]').dataset.angle / 6, h: Math.floor(+c.querySelector('[data-hand="hour"]').dataset.angle / 30), face: !!c.querySelector('circle[fill="#f6eedb"]') })));
    ok(doors.length === 6 && doors.every(d => d.m === 4 && d.h === 5 && d.face), `Chronosia: Tick Lane's six door clocks get blank faces and read 5:04 (${JSON.stringify(doors.slice(0, 2))}...)`);
    await p.screenshot({ path: path.join(OUT, 'chrono_lane.png') });
    // and back: the lane east, the Hollow Tree east, the square's down path to the River Walk, west to the Bridge, over it to the Still Pool, east to the Landing Field
    await go(1960, 870, 'hollow'); await go(1960, 858, 'square'); await go(1000, 975, 'riverwalk'); await go(40, 735, 'bridge'); await go(1000, 975, 'pool'); await go(1960, 880, 'landing');
    ok(await p.evaluate(() => GMQRooms.state.room === 'landing'), 'Chronosia: and back over the bridge and past the Still Pool to the Landing Field');
    ok(errs.length === 0, 'Chronosia: no errors');
    await p.close();
  }
  // a 2x screen picks the big pictures
  {
    const ctx = await browser.newContext({ viewport: { width: 1180, height: 745 }, deviceScaleFactor: 2 });
    const p = await ctx.newPage(); let bytes = 0;
    p.on('response', async res => { try { bytes += (await res.body()).length; } catch (e) {} });
    await p.goto(URL + '?seed=7'); await p.waitForLoadState('networkidle'); await p.waitForTimeout(500);
    const src = await p.evaluate(() => document.querySelector('.room .bg').getAttribute('src'));
    bytes = await p.evaluate(() => performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).reduce((a, e) => a + (e.transferSize || e.encodedBodySize || 0), 0));
    console.log(`  ipad_sideways at 2x: first load ${(bytes / 1024).toFixed(0)} KB; picture ${src}`);
    ok(/2360/.test(src), 'a 2x iPad screen gets the 2360-wide pictures');
    await p.screenshot({ path: path.join(OUT, 'ipad_sideways_2x_start.png') });
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})();

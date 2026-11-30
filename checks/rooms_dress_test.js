// KX8 dressing check (painted rooms thread, 30 November 2026): the trees, bushes, rocks and flowers the game stands at
// each Chronosia outdoor screen's sides and front corners ([Proposal]; stand-in shapes on the test page until KX8 is cut out).
// Run from the repo root:  node checks/rooms_dress_test.js [outdir]
// Checks, for every Chronosia room on docs/rooms/?world=chronosia:
//   1. no piece covers a tap box (only the painted trees, the sky and the cliff may lie behind a piece);
//   2. no piece comes near a way out (each exit box widened by 120 across and 40 up and down);
//   3. every piece stands off the walk floor (the cadet never walks through a trunk);
//   4. no piece hides more than a quarter of the cadet at the start, at any place the cadet stops, or on the walk in from a way in;
//   5. at most two pieces sway on a screen, and nothing stands in the game's icon row (below y 1000, plus 10 for the base line);
//   6. no two screens carry the same set of pieces, no two the same two side trees (joined or not), and screens joined by a
//      way out share at most one piece;
//   7. no errors; pictures at iPad sideways, iPad upright and phone, with the pieces on and off; the cost on a 4x slower CPU.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'docs');
const OUT = process.argv[2] || path.join(require('os').tmpdir(), 'gmq_dress_pictures');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const SCENERY = ['treesL', 'treesR', 'skyC', 'cliff'];   // painted backdrops: a piece may stand in front of them
const KEY = 'gmqRoomsTest_chrono_v1';

(async () => {
  await new Promise(r => server.listen(0, r));
  const URL = 'http://localhost:' + server.address().port + '/rooms/?world=chronosia';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(k => localStorage.removeItem(k), KEY); await p.reload(); await p.waitForTimeout(800);

  const R = await p.evaluate(([SCENERY]) => {
    const G = GMQRooms, out = {};
    const meet = (a, c) => a[0] < c[2] && c[0] < a[2] && a[1] < c[3] && c[1] < a[3];
    const area = (a, c) => Math.max(0, Math.min(a[2], c[2]) - Math.max(a[0], c[0])) * Math.max(0, Math.min(a[3], c[3]) - Math.max(a[1], c[1]));
    for (const id in G.ROOMS) {
      const Rm = G.ROOMS[id]; if (Rm.world !== 'chrono') continue;
      const P = G.dressBoxes(id), r = { pieces: P.map(x => x.piece), tap: [], exit: [], floor: [], hide: [], sway: P.filter(x => x.sway).length, links: [] };
      Rm.spots.forEach(s => {
        P.forEach(x => {
          if (s.exit) { const e = [s.box[0] - 120, s.box[1] - 40, s.box[2] + 120, s.box[3] + 40]; if (meet(x.box, e)) r.exit.push(x.piece + '@' + s.id); if (s.exit.to) r.links.push(s.exit.to); }
          else if (!SCENERY.includes(s.id) && meet(x.box, s.box)) r.tap.push(x.piece + '@' + s.id);
        });
      });
      P.forEach(x => { if (G.walkable(Rm, x.x, x.y - 2)) r.floor.push(x.piece); if (x.box[3] > 1010) r.floor.push(x.piece + ' (in the icon row)'); });
      const stops = [['start', [Rm.start.x, Rm.start.y]]].concat(Rm.spots.map(s => [s.id, s.stand]));
      for (const o in G.ROOMS) G.ROOMS[o].spots.forEach(s => { if (s.exit && s.exit.to === id) {   // the walk in from each way in, at five points
        const a = s.exit.enter, c = s.exit.walkIn; for (let k = 0; k <= 4; k++) stops.push(['walk in from ' + o + ' ' + k, [a[0] + (c[0] - a[0]) * k / 4, a[1] + (c[1] - a[1]) * k / 4]]); } });
      stops.forEach(([n, q]) => { const h = G.depthH(Rm, q[1]), w = h * 0.45, c = [q[0] - w / 2, q[1] - h, q[0] + w / 2, q[1]];
        const hid = P.filter(x => x.y > q[1]).reduce((s, x) => s + area(c, x.box), 0) / (w * h); if (hid > 0.25) r.hide.push(n + ' ' + Math.round(hid * 100) + '%'); });
      out[id] = r;
    }
    return out;
  }, [SCENERY]);
  const ids = Object.keys(R);
  ok(ids.length >= 3, `Chronosia rooms with pieces: ${ids.map(i => i + ' (' + R[i].pieces.join(', ') + ')').join('; ')}`);
  for (const id of ids) {
    const r = R[id];
    ok(r.tap.length === 0, `${id}: no piece covers a tap box${r.tap.length ? ': ' + r.tap.join(', ') : ''}`);
    ok(r.exit.length === 0, `${id}: every way out stays clear${r.exit.length ? ': ' + r.exit.join(', ') : ''}`);
    ok(r.floor.length === 0, `${id}: every piece stands off the walk floor and above the icon row${r.floor.length ? ': ' + r.floor.join(', ') : ''}`);
    ok(r.hide.length === 0, `${id}: the cadet is never more than a quarter hidden where it stops${r.hide.length ? ': ' + r.hide.join(', ') : ''}`);
    ok(r.sway <= 2, `${id}: ${r.sway} pieces sway (at most 2)`);
  }
  const sig = ids.filter(i => R[i].pieces.length).map(i => R[i].pieces.slice().sort().join('+'));   // a screen with no pieces (Tick Lane, the inside places) is not compared
  ok(new Set(sig).size === sig.length, 'no two screens carry the same set of pieces');
  // a child walking the valley meets every screen: no two screens may stand the same two trees at their sides, joined or not
  const TREES = ['pine', 'birch', 'twisted', 'weeping'];
  const pairs = await p.evaluate(([TREES]) => { const G = GMQRooms, out = {};
    for (const id in G.ROOMS) if (G.ROOMS[id].world === 'chrono') { const t = G.dressBoxes(id).filter(x => x.y < 800 && TREES.includes(x.piece)).map(x => x.piece).sort(); if (t.length === 2) out[id] = t.join('+'); }
    return out; }, [TREES]);
  const seenPair = {}, twice = [];
  for (const id in pairs) { if (seenPair[pairs[id]]) twice.push(seenPair[pairs[id]] + ' and ' + id + ': ' + pairs[id]); seenPair[pairs[id]] = id; }
  ok(twice.length === 0, `no two screens have the same two side trees (${Object.keys(pairs).length} screens with two)${twice.length ? ': ' + twice.join('; ') : ''}`);
  let shared = [];
  ids.forEach(a => R[a].links.forEach(c => { if (R[c]) { const s = R[a].pieces.filter(x => R[c].pieces.includes(x)); if (new Set(s).size > 1) shared.push(a + '/' + c + ': ' + s.join(',')); } }));
  ok(shared.length === 0, `screens joined by a way out share at most one piece${shared.length ? ': ' + shared.join('; ') : ''}`);

  // the creatures (props): never near a way out; each answers its own tap
  const props = await p.evaluate(() => { const G = GMQRooms, out = [];
    for (const id in G.ROOMS) { const R = G.ROOMS[id]; if (!R.props) continue;
      R.props.forEach(pr => { const sp = R.spots.find(s => s.id === pr.id), bad = R.spots.filter(s => s.exit && sp.box[0] < s.box[2] + 120 && s.box[0] - 120 < sp.box[2] && sp.box[1] < s.box[3] + 40 && s.box[1] - 40 < sp.box[3]).map(s => s.id);
        out.push({ room: id, id: pr.id, first: R.spots.indexOf(sp) < R.props.length, bad, walk: G.walkable(R, pr.x, pr.y - 4) }); }); }
    return out; });
  ok(props.length >= 3, `creatures on the test page: ${props.map(x => x.id + ' (' + x.room + ')').join(', ')}`);
  props.forEach(x => ok(x.bad.length === 0 && x.first, `${x.id}: clear of every way out, and its tap comes before the ground's${x.bad.length ? ': near ' + x.bad.join(',') : ''}`));
  // the fish on the Rapids: sample 400 jumps' worth of positions; never over the stones, never near the way out
  const fishBad = await p.evaluate(() => { const R = GMQRooms.ROOMS.rapids, z = R.life.fish, st = R.spots.find(s => s.id === 'stones').box, ex = R.spots.find(s => s.id === 'rpEast').box; let bad = 0;
    for (let k = 0; k < 400; k++) { const x0 = z.x[0] + Math.random() * (z.x[1] - z.x[0] - 220); for (let p = 0; p <= 1; p += 0.05) { const x = x0 + p * 200, y = z.y - 4 * z.h * p * (1 - p);
      const b = [x - 35, y - 35, x + 35, y + 35]; if ((b[0] < st[2] && st[0] < b[2] && b[1] < st[3] && st[1] < b[3]) || b[2] > ex[0] - 120) bad++; } } return bad; });
  ok(fishBad === 0, `the Rapids' fish never jumps over the stones or near the way out (${fishBad} bad positions in 400 jumps)`);
  // Reduce Motion: nothing sways
  const pr = await b.newPage({ viewport: { width: 1180, height: 745 }, reducedMotion: 'reduce' }); await pr.goto(URL); await pr.waitForTimeout(500);
  const anim = await pr.evaluate(() => [...document.querySelectorAll('.dress img')].filter(s => getComputedStyle(s).animationName !== 'none').length);
  ok(anim === 0, `Reduce Motion: nothing sways (${anim} swaying)`); await pr.close();
  const anim2 = await p.evaluate(() => [...document.querySelectorAll('.room:not([style*="none"]) .dress img')].filter(s => getComputedStyle(s).animationName !== 'none').length);
  ok(anim2 >= 1, `normal motion: ${anim2} pieces sway on the first screen`);

  // pictures: each room, on and off, at three sizes
  for (const id of ids) {
    for (const [tag, vp] of [['ipad_sideways', { width: 1180, height: 745 }], ['ipad_upright', { width: 820, height: 1180 }], ['phone_sideways', { width: 844, height: 390 }]]) {
      const q = await b.newPage({ viewport: vp }); q.on('pageerror', e => errs.push(e.message));
      await q.goto(URL); await q.evaluate(([k, id]) => { const s = GMQRooms.state; s.room = id; s.x = GMQRooms.ROOMS[id].start.x; s.y = GMQRooms.ROOMS[id].start.y; localStorage.setItem(k, JSON.stringify(s)); }, [KEY, id]);
      await q.reload(); await q.waitForTimeout(900);
      await q.screenshot({ path: path.join(OUT, `dress_${id}_${tag}.png`) });
      if (tag === 'ipad_sideways') { await q.click('#dressBtn'); await q.waitForTimeout(200); await q.screenshot({ path: path.join(OUT, `dress_${id}_${tag}_off.png`) }); }
      await q.close();
    }
  }
  ok(errs.length === 0, `no page errors${errs.length ? ': ' + errs.join(' | ') : ''}`);

  // cost: frames while walking across the Landing Field, pieces on and off, CPU 4x slower (a rough stand-in for an old iPad)
  await p.evaluate(k => localStorage.removeItem(k), KEY); await p.reload(); await p.waitForTimeout(800);
  const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const run = async () => { await p.evaluate(() => { GMQRooms.frameTimes.length = 0; GMQRooms.workTimes.length = 0; });
    for (const x of [1600, 400, 1500, 500]) { await p.evaluate(x => GMQRooms.walkTo(x, 880), x); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 }); }
    return p.evaluate(() => { const f = GMQRooms.frameTimes.slice().sort((a, c) => a - c); return { n: f.length, med: f[f.length >> 1], p95: f[Math.floor(f.length * .95)] }; }); };
  const on = await run(); await p.click('#dressBtn'); const off = await run();
  console.log(`\nMEASURES (Chromium on Linux, CPU slowed 4x; not an iPad): frames while walking, pieces ON median ${on.med.toFixed(1)} ms, 95th ${on.p95.toFixed(1)} ms (${on.n} frames); OFF median ${off.med.toFixed(1)} ms, 95th ${off.p95.toFixed(1)} ms (${off.n} frames).`);
  ok(on.p95 < off.p95 * 1.5 + 4, 'the pieces add little to a frame');
  console.log('pictures in ' + OUT);
  await b.close(); server.close();
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();

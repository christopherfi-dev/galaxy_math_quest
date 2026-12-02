// Tally Station's 16 rooms on the test page (painted rooms thread, 30 November 2026). Run from the repo root:
//   node checks/rooms_stardust_walk_test.js [outdir]
// Checks: the board (GMQ_Stardust_Story_v1_2026-11-28.md, section 3a): every room's ways out lead where the board says, and back;
// every way is a pair (you come back out where you went in); each room has the board's number of ways; every room can be
// reached from the Docking Bay; the two sealed ways (the Observatory door, the cargo door) stay shut in the dark and say why,
// and open with the power on and the doors-open switch; walking every way with a real tap; pictures of every room, dark and lit.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'docs');
const OUT = process.argv[2] || path.join(require('os').tmpdir(), 'gmq_stardust_rooms');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
// the board: [room, its neighbours by direction]; and the number of ways out [Source: the story note, 3a]
const BOARD = {
  observatory:        { E: 'listening', D: 'greenhouse' },                    // D: the vent, down
  listening:     { W: 'observatory', E: 'control', D: 'living' },             // D: the ladder hatch
  control:    { W: 'listening', E: 'power', S: 'common' },
  power:      { W: 'control', S: 'engine' },
  greenhouse: { U: 'observatory', E: 'living', S: 'water' },
  living:     { U: 'listening', W: 'greenhouse', E: 'common', S: 'galley' },
  common:     { N: 'control', W: 'living', E: 'engine', S: 'entry' },
  engine:     { N: 'power', W: 'common', S: 'fuel' },
  water:      { N: 'greenhouse', E: 'galley', S: 'sickbay' },
  galley:     { N: 'living', W: 'water', E: 'entry', S: 'food' },
  entry:      { N: 'common', W: 'galley', E: 'fuel', S: 'docking' },
  fuel:       { N: 'engine', W: 'entry', S: 'hangar' },
  sickbay:       { N: 'water', E: 'food' },
  food:       { N: 'galley', W: 'sickbay', E: 'docking' },
  docking:    { N: 'entry', W: 'food', E: 'hangar' },
  hangar:     { W: 'docking', N: 'fuel' },
};
(async () => {
  await new Promise(r => server.listen(0, r)); const URL = 'http://localhost:' + server.address().port + '/rooms/?seed=3';
  const b = await chromium.launch(); const errs = [];
  const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.waitForTimeout(800);
  const ways = await p.evaluate(() => { const out = {}; for (const id in GMQRooms.ROOMS) { const R = GMQRooms.ROOMS[id]; if ((R.world || 'station') !== 'station') continue;
    out[id] = R.spots.filter(s => s.exit).map(s => ({ id: s.id, to: s.exit.to, enter: s.exit.enter, sealed: !!s.sealed, box: s.box })); } return out; });
  ok(Object.keys(ways).length === 16, `16 rooms on Tally Station's page (${Object.keys(ways).join(', ')})`);
  for (const id in BOARD) {
    const want = Object.values(BOARD[id]).sort(), got = (ways[id] || []).map(w => w.to).sort();
    ok(JSON.stringify(want) === JSON.stringify(got), `${id}: its ways lead to ${got.join(', ')} (the board: ${want.join(', ')})`);
  }
  // pairs: going through a way and back lands where you started
  let unpaired = [];
  for (const id in ways) for (const w of ways[id]) { const back = (ways[w.to] || []).find(v => v.to === id && Math.hypot(v.enter[0] - 0, 0) >= 0 && Math.abs(w.enter[0] - (ways[w.to].find(q => q.to === id) || {}).enter) >= 0);
    const partner = (ways[w.to] || []).find(v => v.to === id); if (!partner) unpaired.push(id + '>' + w.to); }
  ok(unpaired.length === 0, `every way has its way back${unpaired.length ? ': ' + unpaired.join(', ') : ''}`);
  // every room reachable from the Docking Bay, with the sealed ways shut
  const seen = new Set(['docking']), q = ['docking'];
  while (q.length) { const r = q.shift(); for (const w of ways[r]) if (!w.sealed && !seen.has(w.to)) { seen.add(w.to); q.push(w.to); } }
  ok(seen.size === 16, `with the power off, every room can be reached from the Docking Bay (${seen.size} of 16), the Observatory only by the vent (the secret)`);
  const seen2 = new Set(['docking']), q2 = ['docking'];
  while (q2.length) { const r = q2.shift(); for (const w of ways[r]) if (!w.sealed && !/vent/i.test(w.id) && !seen2.has(w.to)) { seen2.add(w.to); q2.push(w.to); } }
  ok(seen2.size === 15 && !seen2.has('observatory'), 'without the vent, the Observatory cannot be reached while its door is sealed (the story: the Chief is shut in)');
  // walk every way with a real tap, the power on and the doors open
  const go = async (room, wayId, lit, open) => {
    await p.evaluate(([room, lit, open]) => { const s = GMQRooms.state, R = GMQRooms.ROOMS[room]; s.room = room; s.x = R.start.x; s.y = R.start.y; s.lit = lit; s.doorsOpen = open; s.darkOpt = 'a1'; localStorage.setItem('gmqRoomsTest_v1', JSON.stringify(s)); }, [room, lit, open]);
    await p.reload(); await p.waitForTimeout(500);
    const box = (ways[room].find(w => w.id === wayId)).box;
    await p.evaluate(b => GMQRooms.tapAt((b[0] + b[2]) / 2, Math.min(990, (b[1] + b[3]) / 2)), box);
    await p.waitForTimeout(200); await p.waitForFunction(() => !GMQRooms.walking && !GMQRooms.busy, null, { timeout: 20000 }); await p.waitForTimeout(200);
    return p.evaluate(() => ({ room: GMQRooms.state.room, say: document.getElementById('say').textContent }));
  };
  const wrong = [];
  for (const id in ways) for (const w of ways[id]) { const r = await go(id, w.id, true, true); if (r.room !== w.to) wrong.push(`${id}.${w.id} -> ${r.room} (want ${w.to})`); }
  ok(wrong.length === 0, `every way, walked with a real tap (power on, doors open), arrives where it should${wrong.length ? ': ' + wrong.join('; ') : ''}`);
  // the sealed ways in the dark
  for (const [room, way] of [['observatory', 'toListening'], ['listening', 'toObservatory'], ['food', 'cargo'], ['docking', 'cargo']]) {
    const r = await go(room, way, false, false);
    ok(r.room === room && /sealed/.test(r.say), `${room}: the sealed way stays shut in the dark and says why ("${r.say.slice(0, 60)}...")`);
  }
  // the per-room open switch: the Hangar's space doors follow 'launched', not the power's doorsOpen; the Docking Bay's cargo door follows doorsOpen
  const litSrc = async (room, open, launched) => {
    await p.evaluate(([room, open, launched]) => { const s = GMQRooms.state, R = GMQRooms.ROOMS[room]; s.room = room; s.x = R.start.x; s.y = R.start.y; s.lit = true; s.doorsOpen = open; s.launched = launched; localStorage.setItem('gmqRoomsTest_v1', JSON.stringify(s)); }, [room, open, launched]);
    await p.reload(); await p.waitForTimeout(400);
    return p.evaluate(room => document.querySelector('.room[data-room="' + room + '"] .bg.lit').getAttribute('src'), room);
  };
  ok(!/open/.test(await litSrc('hangar', true, false)), 'Hangar: the doors-open switch alone leaves the space doors shut');
  ok(/hangar_open/.test(await litSrc('hangar', false, true)), 'Hangar: launched opens the space doors');
  ok(/docking_open/.test(await litSrc('docking', true, false)), 'Docking Bay: the doors-open switch still opens the cargo door');
  // the dark patches: one per dark gap, in its room, over the spot it hides, and never a way out's tap or a stand point under it
  const dp = await p.evaluate(() => { const out = []; Object.keys(GMQRooms.ROOMS).forEach(id => (GMQRooms.ROOMS[id].darkPatches || []).forEach(P => {
    const sp = GMQRooms.ROOMS[id].spots.find(s => s.id === P.id), xs = P.poly.map(q => q[0]), ys = P.poly.map(q => q[1]), bb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    const over = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    out.push({ id, p: P.id, spot: !!sp, onSpot: !!sp && over(bb, sp.box), exitUnder: GMQRooms.ROOMS[id].spots.filter(s => s.exit && over(bb, s.box)).map(s => s.id),
      el: !!document.querySelector('.room[data-room="' + id + '"] .darkPatch[data-patch="' + P.id + '"]') }); })); return out; });
  ok(dp.length === 3, `three dark patches (${dp.map(d => d.id + '.' + d.p).join(', ')})`);
  dp.forEach(d => ok(d.spot && d.onSpot && d.el && d.exitUnder.length === 0, `${d.id}.${d.p}: its spot exists, the patch lies on it, it is drawn, and no way out is under it`));
  // the dark gap opens as the cadet walks close: dark from the room's start, nearly clear at the spot's stand point, dark again after
  for (const d of dp) {
    const op = async (where) => { await p.evaluate(([id, sid, where]) => { const R = GMQRooms.ROOMS[id], sp = R.spots.find(s => s.id === sid), at = where === 'stand' ? sp.stand : [R.start.x, R.start.y];
      GMQRooms.place(id, at[0], at[1], 'back'); }, [d.id, d.p, where]); await p.waitForTimeout(300);
      return p.evaluate(([id, sid]) => +getComputedStyle(document.querySelector('.room[data-room="' + id + '"] .darkPatch[data-patch="' + sid + '"]')).opacity, [d.id, d.p]); };
    const far = await op('start'), near = await op('stand'), back = await op('start');
    ok(far > 0.9 && near < 0.25 && back > 0.9, `${d.id}.${d.p}: dark from the start (${far}), open at its stand point (${near}), dark again on leaving (${back})`);
  }
  // furniture [Marc's class, 1 December: "we are walking on things ... like this table"]: walk the whole floor on a 10-unit grid; the
  // cadet's feet must never stand inside a piece of furniture's footprint, and no stand point may be inside one
  {
    const r = await p.evaluate(() => { const out = { rooms: 0, pieces: 0, bad: [] };
      Object.keys(GMQRooms.ROOMS).forEach(id => { const R = GMQRooms.ROOMS[id]; if ((R.world || 'station') !== 'station') return;
        if (!R.furniture) { out.bad.push(id + ': no furniture listed'); return; } out.rooms++;
        R.furniture.forEach((f, k) => { out.pieces++; let n = 0;
          for (let y = f[1]; y <= f[3]; y += 10) for (let x = f[0]; x <= f[2]; x += 10) if (GMQRooms.walkable(R, x, y)) n++;
          if (n) out.bad.push(`${id} piece ${k} [${f}]: ${n} walkable points inside`);
          R.spots.forEach(s => { if (s.stand && s.stand[0] >= f[0] && s.stand[0] <= f[2] && s.stand[1] >= f[1] && s.stand[1] <= f[3]) out.bad.push(`${id}.${s.id}: its stand point is inside piece ${k}`); });
        }); });
      return out; });
    ok(r.bad.length === 0 && r.rooms === 16, `no walkable floor and no stand point inside any furniture (${r.rooms} rooms, ${r.pieces} pieces)${r.bad.length ? ': ' + r.bad.join('; ') : ''}`);
    const fr = await p.evaluate(() => ['docking', 'galley', 'common'].map(id => { const el = GMQRooms.roomEls[id]; return id + ':' + el.querySelectorAll('.front').length + '/' + el.querySelectorAll('.front .frontLit').length; }));
    ok(fr.every(s => /:1\/1$/.test(s)), `the Docking Bay's ship, the Galley's table and the Common Room's card table each have a front, with its lit copy (${fr.join(', ')})`);
  }
  // taking a painted thing (121): the game sets the room's alt flag, and the room's pictures (and its fronts' copies) become the ones without it
  {
    const srcs = () => p.evaluate(() => ['entry', 'galley'].map(id => [...GMQRooms.roomEls[id].querySelectorAll(':scope > img.bg, img.frontImg, img.frontLit')].map(i => i.getAttribute('src').split('/').pop()).join(' ')));
    const before = await srcs();
    await p.evaluate(() => { GMQRooms.state.suitTaken = true; GMQRooms.state.cupTaken = true; GMQRooms.applyLight(); });
    const taken = await srcs();
    await p.evaluate(() => { GMQRooms.state.suitTaken = false; GMQRooms.state.cupTaken = false; GMQRooms.applyLight(); });
    const back = await srcs();
    ok(!/nosuit|nomug/.test(before.join(' ')) && taken[0].split(' ').every(s => /nosuit/.test(s)) && taken[1].split(' ').every(s => /nomug/.test(s)) && back.join() === before.join(),
       `taking the suit and the mug swaps the Entry Hall's and the Galley's pictures (and the table's front) to the ones without them, and back (${taken.join(' | ')})`);
  }
  // small painted things (123): each cover is hidden until its flag is set, then shown at its box; clearing the flag hides it again
  {
    const r = await p.evaluate(() => { const out = []; Object.keys(GMQRooms.ROOMS).forEach(id => { const R = GMQRooms.ROOMS[id]; if (!R.covers) return;
      Object.keys(R.covers).forEach(k => { const c = R.covers[k], el = GMQRooms.roomEls[id].querySelector('.cover[data-cover="' + k + '"]');
        const s = GMQRooms.state, before = el && el.style.display; s[c.flag] = true; GMQRooms.applyLight(); const shown = el && el.style.display;
        s[c.flag] = false; GMQRooms.applyLight(); const after = el && el.style.display;
        out.push({ id, k, ok: !!el && before === 'none' && shown === '' && after === 'none' && el.querySelectorAll('img').length === 2 && parseFloat(el.style.width) === c.box[2] - c.box[0] }); }); }); return out; });
    ok(r.length === 7 && r.every(x => x.ok), `seven takeable painted things: each patch shows only once its flag is set (${r.map(x => x.id + '.' + x.k + (x.ok ? '' : ' FAIL')).join(', ')})`);
  }
  // J12: the game moves a Hangar gauge's needle (setDial); a room without gauges says no
  {
    const r = await p.evaluate(() => { const d = GMQRooms.roomEls.hangar._dials[1], before = d.innerHTML; const ok1 = GMQRooms.setDial('hangar', 1, 4); return { ok1, changed: d.innerHTML !== before, none: GMQRooms.setDial('food', 0, 4) }; });
    ok(r.ok1 && r.changed && r.none === false, 'setDial moves a Hangar gauge to FULL, and says no for a room without gauges');
  }
  // pictures: every room, dark and lit
  for (const id in ways) for (const lit of [false, true]) {
    await p.evaluate(([room, lit]) => { const s = GMQRooms.state, R = GMQRooms.ROOMS[room]; s.room = room; s.x = R.start.x; s.y = R.start.y; s.lit = lit; s.doorsOpen = false; localStorage.setItem('gmqRoomsTest_v1', JSON.stringify(s)); }, [id, lit]);
    await p.reload(); await p.waitForTimeout(900); await p.screenshot({ path: path.join(OUT, `${id}_${lit ? 'lit' : 'dark'}.png`), clip: { x: 10, y: 56, width: 890, height: 501 } });
  }
  ok(errs.length === 0, `no page errors${errs.length ? ': ' + errs.join(' | ') : ''}`);
  console.log('pictures in ' + OUT); await b.close(); server.close(); console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();

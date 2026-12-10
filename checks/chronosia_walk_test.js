// Painted Chronosia, step 1 (8 December): every screen's walk map, ways out and things, checked on the test page (docs/rooms/?world=chronosia).
// Run from the repo root:  node checks/chronosia_walk_test.js
//   1. the start, every stand point and every walk-in point lie on the floor, and every one reaches every other;
//   2. every way out leads to a screen that has a way back, and the cadet arrives at that way back's own stand point;
//   3. the cadet never stands on a painted thing: no stand point inside a block, and no creature, person or thing stands on the walk floor
//      (so the cadet cannot walk through it); KX8 pieces likewise (rooms_dress_test checks them too);
//   4. every exit, gate and board code is set; the board's 19 screens and 8 places are all there;
//   5. no page errors, and every screen's picture loads.
//   6. [129.2] the cadet is never hidden behind a person at a stand point, day and evening (its picture box against each person nearer the viewer).
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'docs');
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  await new Promise(r => server.listen(0, r)); const URL = 'http://localhost:' + server.address().port + '/rooms/?world=chronosia';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); const errs = [], miss = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400) miss.push(r.url()); });
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(2500);
  const r = await p.evaluate(() => { const G = GMQRooms, out = { rooms: [], boards: [] };
    const propBox = (R, q) => { if (q.box) return q.box; const h = G.depthH(R, q.y) * q.cm / 130, w = h * q.r; return [q.x - w / 2, q.y - h, q.x + w / 2, q.y]; };
    for (const id in G.ROOMS) { const R = G.ROOMS[id]; if (R.world !== 'chrono') continue; const bad = []; out.boards.push(R.board || ({ landing: 'KD2', cave: 'KD3', pool: 'KD1', rapids: 'KN1', ring: 'KD4', portal: 'KC4', lane: 'KN2', darkcave: 'KP5', square: 'KB2' })[id]);
      if (!R.view) { const pts = [['start', [R.start.x, R.start.y]]]; R.spots.forEach(s => pts.push([s.id, s.stand]));
        for (const o in G.ROOMS) G.ROOMS[o].spots.forEach(s => { if (s.exit && s.exit.to === id) pts.push([o + '>' + s.id + ' walk in', s.exit.walkIn], [o + '>' + s.id + ' enter', s.exit.enter]); });
        pts.forEach(a => { if (!G.walkable(R, a[1][0], a[1][1])) bad.push(a[0] + ' is off the floor'); });
        [[false, false], [true, true]].forEach(([ev, la]) => { G.state.evening = ev; G.state.later = la; R._grid = null;   // as the story starts, and once the day has turned and the finds are done
          let un = 0; pts.forEach(a => pts.forEach(c => { if (!G.findPath(R, a[1], c[1])) un++; })); if (un) bad.push(un + ' pairs of points cannot reach each other' + (ev ? ' (evening, later)' : ''));
          pts.forEach(a => { if (!G.walkable(R, a[1][0], a[1][1])) bad.push(a[0] + ' is off the floor' + (ev ? ' (evening, later)' : '')); }); });
        G.state.evening = false; G.state.later = false; R._grid = null;
        (R.props || []).forEach(q => { const S = G.state, keep = [S.evening, S.later]; S.evening = q.only === 'evening'; S.later = q.only === 'later'; R._grid = null;   // checked in the state where it is shown
          if (!q.box && !q.hidden && G.walkable(R, q.x, q.y - 3)) bad.push(q.id + ' stands on the walk floor'); S.evening = keep[0]; S.later = keep[1]; R._grid = null; });
        G.dressBoxes(id).forEach(x => { if (G.walkable(R, x.x, x.y - 3)) bad.push(x.piece + ' stands on the walk floor'); }); }
      R.spots.filter(s => s.exit).forEach(s => { const T = G.ROOMS[s.exit.to]; if (!T) { bad.push(s.id + ' leads nowhere'); return; }
        const back = T.spots.find(q => q.exit && q.exit.to === id); if (!back) bad.push(s.id + ' has no way back from ' + s.exit.to);
        else if (Math.hypot(back.stand[0] - s.exit.enter[0], back.stand[1] - s.exit.enter[1]) > 40) bad.push(s.id + ' arrives away from the way back');
        if (s.gate && ['clocks', 'lantern', 'gears', 'unbolt', 'ford'].indexOf(s.gate) < 0) bad.push(s.id + ': unknown gate ' + s.gate); });
      out.rooms.push({ id, bad, loaded: [...document.querySelectorAll('[data-room="' + id + '"] img.bg')].every(i => i.complete && i.naturalWidth > 0) }); }
    return out; });
  r.rooms.forEach(x => ok(!x.bad.length, `${x.id}: walk map, ways out and things${x.bad.length ? ': ' + x.bad.join('; ') : ''}`));
  const need = ['KA1', 'KA2', 'KA3', 'KA4', 'KB1', 'KB2', 'KB3', 'KB4', 'KC1', 'KC2', 'KC3', 'KC4', 'KD1', 'KD2', 'KD3', 'KD4', 'KN1', 'KN2', 'KN3', 'KP1', 'KP2', 'KP3', 'KP4', 'KP5', 'KP6', 'KP7', 'KP8'];
  ok(need.every(k => r.boards.includes(k)), `every screen and place of the board is on the page (${r.rooms.length} rooms)${need.filter(k => !r.boards.includes(k)).length ? '; missing ' + need.filter(k => !r.boards.includes(k)) : ''}`);
  ok(r.rooms.every(x => x.loaded) && !miss.length, `every picture loads${miss.length ? ': missing ' + miss.slice(0, 5).join(', ') : ''}${r.rooms.filter(x => !x.loaded).map(x => ' ' + x.id).join('')}`);
  // 6. [129.2] the cadet is never hidden behind a person: at every stand point and start, day and evening, the cadet's picture box
  //    against each person nearer the viewer (Marc's people, their front view), and each painted thing the game draws over a cadet behind it; more than a fifth covered is a fault
  const hid = await p.evaluate(() => { const A = GMQRooms, res = [], dh = (R, y) => { const d = R.depth, t = (y - d.yBack) / (d.yFront - d.yBack); return d.hBack + (d.hFront - d.hBack) * t; };
    for (const id in A.ROOMS) { const R = A.ROOMS[id]; if (R.world !== 'chrono' || !R.props) continue; const people = R.props.filter(q => q.who); if (!people.length) continue;
      const pts = R.spots.filter(s => s.stand).map(s => [s.id, s.stand]).concat([['start', [R.start.x, R.start.y]]]);
      for (const ev of [false, true]) { const shown = people.filter(q => !q.only || (q.only === 'evening' ? ev : q.only === 'day' ? !ev : true));
        pts.forEach(([sid, st]) => { const h = dh(R, st[1]), w = h * 0.45, cb = [st[0] - w / 2, st[1] - h, st[0] + w / 2, st[1]];
          shown.forEach(q => { if (q.y <= st[1]) return; const m = A.peopleMeta[q.who].front, P = A.people[q.who], ph = dh(R, q.y) * P.cm / 130 * m[1], pw = ph * m[0], pb = [q.x - pw * m[2], q.y - ph, q.x + pw * (1 - m[2]), q.y];
            const f = Math.max(0, Math.min(cb[2], pb[2]) - Math.max(cb[0], pb[0])) * Math.max(0, Math.min(cb[3], pb[3]) - Math.max(cb[1], pb[1])) / (w * h);
            if (f > 0.2) res.push(`${id}${ev ? ' (evening)' : ''}: at ${sid} ${Math.round(f * 100)}% behind ${q.id}`); });
          (R.fronts || []).forEach(fr => { if (fr.base <= st[1]) return; const xs = fr.poly.map(q => q[0]), ys = fr.poly.map(q => q[1]), pb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];      /* the painted things the game draws over a cadet behind them */
            const f = Math.max(0, Math.min(cb[2], pb[2]) - Math.max(cb[0], pb[0])) * Math.max(0, Math.min(cb[3], pb[3]) - Math.max(cb[1], pb[1])) / (w * h);
            if (f > 0.2) res.push(`${id}${ev ? ' (evening)' : ''}: at ${sid} ${Math.round(f * 100)}% behind a painted thing (front, base ${fr.base})`); }); }); } }
    return res; });
  ok(!hid.length, `the cadet is never hidden behind a person or a painted thing at a stand point (day and evening)${hid.length ? ': ' + hid.join('; ') : ''}`);
  ok(!errs.length, `no page errors${errs.length ? ': ' + errs.join(' | ') : ''}`);
  await b.close(); server.close(); console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();

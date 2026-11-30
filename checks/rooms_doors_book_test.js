// Sliding doors and words on pages (painted rooms thread, 30 November 2026). Run from the repo root:  node checks/rooms_doors_book_test.js
// Checks on Tally Station's test page: the Docking Bay's door slides open before the cadet leaves by it, and is shut again behind;
// coming back, the door is open as the room slides in and shuts behind the cadet; Reduce Motion: no sliding (instant);
// the book's words are mapped onto the tilted page (matrix3d) where they are big enough (13 screen px or more), and open flat
// and big where they would be smaller; no errors.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'docs');
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  await new Promise(r => server.listen(0, r)); const URL = 'http://localhost:' + server.address().port + '/rooms/?seed=3';
  const b = await chromium.launch(); const errs = [];
  const start = async (p, st) => { await p.goto(URL); await p.evaluate(st => { const s = GMQRooms.state; Object.assign(s, st); s.darkOpt = 'a1'; localStorage.setItem('gmqRoomsTest_v1', JSON.stringify(s)); }, st); await p.reload(); await p.waitForTimeout(1000); };
  const doorState = p => p.evaluate(() => { const d = document.querySelector('[data-room="docking"] .door'); return { vis: d.style.visibility, open: d._leaves.every(L => /translateX/.test(L.style.transform)), instant: d.classList.contains('instant') }; });
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(e.message));
    await start(p, { room: 'docking', x: 1000, y: 700, lit: true });
    ok((await doorState(p)).vis === 'hidden', 'the Docking Bay door: shut (the painted door shows) before anything happens');
    await p.evaluate(() => GMQRooms.tapAt(1000, 300));
    await p.waitForFunction(() => { const d = document.querySelector('[data-room="docking"] .door'); return d.style.visibility === 'visible'; }, null, { timeout: 15000 });
    const mid = await doorState(p); const roomThen = await p.evaluate(() => GMQRooms.state.room);
    ok(mid.open && !mid.instant && roomThen === 'docking', 'leaving: the door slides open while the cadet is still in the Docking Bay');
    await p.waitForFunction(() => GMQRooms.state.room === 'entry' && !GMQRooms.busy, null, { timeout: 15000 });
    ok((await doorState(p)).vis === 'hidden', 'after leaving, the door behind is shut again');
    await p.waitForTimeout(1200);
    await p.evaluate(() => GMQRooms.tapAt(1000, 975));
    await p.waitForFunction(() => GMQRooms.state.room === 'docking' && !GMQRooms.busy, null, { timeout: 15000 });
    const arr = await doorState(p); ok(arr.vis === 'visible' && arr.open, 'coming back: the door is open as the cadet walks in');
    await p.waitForTimeout(1300);
    ok((await doorState(p)).vis === 'hidden', 'and it slides shut behind the cadet');
    await p.close();
  }
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 }, reducedMotion: 'reduce' }); p.on('pageerror', e => errs.push(e.message));
    await start(p, { room: 'docking', x: 1000, y: 700, lit: true });
    const t0 = Date.now(); await p.evaluate(() => GMQRooms.tapAt(1000, 300));
    await p.waitForFunction(() => { const d = document.querySelector('[data-room="docking"] .door'); return d.style.visibility === 'visible'; }, null, { timeout: 15000 });
    ok((await doorState(p)).instant, 'Reduce Motion: the door changes at once, without sliding');
    await p.close();
  }
  for (const [tag, vp, want] of [['ipad_sideways', { width: 1180, height: 745 }, 'page'], ['ipad_upright', { width: 820, height: 1180 }, 'flat'], ['phone_sideways', { width: 844, height: 390 }, 'flat']]) {
    const p = await b.newPage({ viewport: vp }); p.on('pageerror', e => errs.push(e.message));
    await start(p, { room: 'docking', x: 760, y: 470, lit: true });
    const box = await p.evaluate(() => GMQRooms.ROOMS.docking.spots.find(s => s.id === 'book').box);
    await p.evaluate(b => GMQRooms.tapAt((b[0] + b[2]) / 2, (b[1] + b[3]) / 2), box); await p.waitForTimeout(300); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 15000 }); await p.waitForTimeout(400);
    await p.click('#acts button'); await p.waitForTimeout(500);
    const r = await p.evaluate(() => ({ px: GMQRooms.bookPx, flat: document.getElementById('bookbox').classList.contains('flat'), tf: getComputedStyle(document.getElementById('pgL')).transform, text: document.getElementById('pgL').textContent }));
    const shown = r.flat ? 'flat' : 'page';
    ok(shown === want && (r.flat || /matrix3d/.test(r.tf)) && /Supply ship/.test(r.text) && (r.flat || r.px >= 13),
       `${tag}: the book's words ${r.flat ? 'open flat and big (' + r.px.toFixed(1) + ' px if fitted: too small)' : 'lie on the tilted page at ' + r.px.toFixed(1) + ' px (4-corner mapping)'}`);
    await p.close();
  }
  ok(errs.length === 0, `no page errors${errs.length ? ': ' + errs.join(' | ') : ''}`);
  await b.close(); server.close(); console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();

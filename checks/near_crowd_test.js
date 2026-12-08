// Version 124.20 (server 0.4.4): a crowd at one start point. [The main thread, 6 December: "16 cadets arriving at the same start point in each kind of place".]
// Nova (a pretend iPad) and 16 pretend classmates (made by the server's own calls; the names are the four test names with letters) all stand on the same
// spot: Tally Station's Docking Bay, the KIS Station's dock, Voltara's landing, and Xylophora's landing (a tile map). In each place:
//   - every classmate is drawn, each on their own spot (none on another), none on or beside a secret, all on floor Nova can stand on
//   - no name tag overlaps another, and at most four show (the nearest)
//   - every classmate can be reached: a tap on each one names that one
//   - pictures at 1180 x 745, 820 x 1180 and 390 x 844 when a folder is given
// Run: node checks/near_crowd_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqnearcr-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9300 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(GAME, path.join(WEB, 'play.html')); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.symlinkSync(path.join(ROOT, 'docs', 'rooms'), path.join(WEB, 'rooms'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 500) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
function client() { let cookie = '', tok = ''; return async body => { const h = { 'Content-Type': 'application/json' }; if (cookie) h.Cookie = cookie; if (tok) h['X-GMQ-Session'] = tok;
  const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: h, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
  const j = await r.json().catch(() => ({ ok: false })); j.http = r.status; if (j.session) tok = j.session; return j; }; }
const T = client();
/* the four places: where Nova goes, and where the 16 stand (the same spot as Nova's start) */
const PLACES = [
  { name: 'Tally Station, the Docking Bay', id: 'tally', go: () => { tidy(); closeToy(); widget = null; S.at = 'databa'; if (S.mode !== 'tally') landTally(); }, after: () => { TALLY.api.place('docking', 1000, 760, 'front'); save(); },
    at: { where: 'place', g: 'databa', place: 'tally', room: 'docking', x: 1000, y: 760, face: 'front' } },
  { name: 'the KIS Station, the dock', id: 'station', go: () => { tidy(); closeToy(); widget = null; S.mode = 'station'; S.room = 'dock'; S.x = 14; S.y = 10; P.x = 14; P.y = 10; P.route = []; snap = true; save(); drawStatus(); }, after: () => {},
    at: { where: 'place', g: 'station', place: 'station', room: 'dock', x: 14, y: 10, face: 'front' } },
  { name: 'Voltara, the landing', id: 'planet', go: () => { tidy(); closeToy(); widget = null; S.at = 'numerix'; delete S.vFirst; S.mode = 'planet'; V().sc = 'meadow'; PL.x = .13; PL.to = null; PL.fade = 0; save(); drawStatus(); }, after: () => {},
    at: { where: 'place', g: 'numerix', place: 'planet', room: 'meadow', x: .13, y: 0, face: 'right' } },
  { name: 'Xylophora, the landing (a tile map)', id: 'xylo', go: () => { tidy(); closeToy(); widget = null; S.at = 'metrica'; landXylo(); }, after: () => {},
    at: { where: 'place', g: 'metrica', place: 'xylo', room: 'map', x: 6, y: 21, face: 'front' } }];
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); let crowdOn = true; const crowd = []; let errs = [];
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; await T({ action: 't_set', class: CODE, near: 'on', show: 'cadet' });
    const ctx = await browser.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } catch (e) {} });
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', CODE); await p.fill('#ln', 'Nova'); await p.fill('#lp', '2468'); await p.click('#try'); await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    await p.evaluate(() => { skipIntro(); S.storyTold = true; S.cadetAsked = true; S.cadet = 2; save(); netPush(true); }); await sleep(900);
    const NAMES = [' B', ' C', ' D', ' E'].flatMap(x => ['Nova', 'Orbit', 'Lyra', 'Vega'].map(n => n + x));
    for (let i = 0; i < 16; i++) { const c = client(); await c({ action: 'join', class: CODE, name: NAMES[i], pin: '2468' }); await c({ action: 'save', state: { cadet: 1 + i % 8, pv: {} }, rev: 0, caps: ['rev', 'cards'] }); crowd.push(c); }
    let here = null; (async () => { while (crowdOn) { if (here) await Promise.all(crowd.map(c => c(Object.assign({ action: 'near' }, here)))); await sleep(1500); } })();
    const last = () => p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
    for (const P of PLACES) {
      await p.setViewportSize({ width: 1180, height: 745 }); await p.evaluate(src => (0, eval)('(' + src + ')')(), P.go.toString()); if (P.id === 'tally') await p.waitForFunction(() => TALLY.api && S.mode === 'tally', null, { timeout: 15000 }); await p.evaluate(src => (0, eval)('(' + src + ')')(), P.after.toString());
      here = P.at; await sleep(500);
      const count = { tally: () => TALLY.api.matesAt().length, station: () => Object.keys(NEARST).length, planet: () => Object.keys(NEARLN).length, xylo: () => Object.keys(NEARTL).length }[P.id];
      const okAll = await (async () => { for (let t = 0; t < 60; t++) { if (await p.evaluate(src => (0, eval)('(' + src + ')')(), count.toString()) === 16) return true; await sleep(250); } return false; })();
      want(`${P.name}: all 16 classmates are drawn`, okAll, await p.evaluate(src => (0, eval)('(' + src + ')')(), count.toString()));
      await sleep(1500);      /* they walk apart to their spots */
      const r = await p.evaluate(id => {
        if (id === 'tally') { const ms = TALLY.api.matesAt(), keep = nearTallyKeep('docking'), R = TALLY.api.ROOMS.docking;
          const tags = [...document.querySelectorAll('.rm-mate')].filter(e => e.style.display !== 'none' && e.offsetParent).map(e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; });
          return { spots: ms.map(o => [Math.round(o.x), Math.round(o.y)]), dup: ms.some((a, i) => ms.some((b, j) => j > i && Math.hypot(a.x - b.x, (a.y - b.y) * 1.6) < 100)), secret: ms.some(o => keep.some(b => o.x > b[0] && o.x < b[2] && o.y > b[1] && o.y < b[3])), floor: ms.every(o => TALLY.api.walkable(R, o.x, o.y)), tags }; }
        if (id === 'station') { const ms = Object.keys(NEARST).map(k => NEARST[k]), sec = nearSecTiles();
          return { spots: ms.map(o => [o.tx, o.ty]), dup: ms.some((a, i) => ms.some((b, j) => j > i && a.tx === b.tx && a.ty === b.ty)), secret: ms.some(o => sec.some(t => Math.abs(t[0] - o.tx) <= 1 && Math.abs(t[1] - o.ty) <= 1)), floor: ms.every(o => walkable(o.tx, o.ty) && G[o.ty][o.tx].room === 'dock'), tags: (NEAR.tagBoxes || []) }; }
        if (id === 'planet') { const ms = Object.keys(NEARLN).map(k => NEARLN[k]), keep = NEARLINE.planet.keep.meadow;
          return { spots: ms.map(o => [+o.tx.toFixed(3), o.row]), dup: ms.some((a, i) => ms.some((b, j) => j > i && a.row === b.row && Math.abs(a.tx - b.tx) < .04)), secret: ms.some(o => keep.some(k => Math.abs(o.tx - k) < .08)), floor: ms.every(o => o.tx >= .03 && o.tx <= .97), tags: (NEAR.tagBoxes || []) }; }
        const ms = Object.keys(NEARTL).map(k => NEARTL[k]), T = NEARTILE.xylo, keep = T.keep();
        return { spots: ms.map(o => [o.tx, o.ty]), dup: ms.some((a, i) => ms.some((b, j) => j > i && a.tx === b.tx && a.ty === b.ty)), secret: ms.some(o => keep.some(t => Math.abs(t[0] - o.tx) <= 1 && Math.abs(t[1] - o.ty) <= 1)), floor: ms.every(o => T.open(o.tx, o.ty) && T.seen(o.tx, o.ty)), tags: (NEAR.tagBoxes || []) }; }, P.id);
      const vwh = await p.evaluate(() => [vw, vh]), outside = r.tags.some(b => b[0] < -1 || b[2] > (P.id === 'tally' ? 1e9 : vwh[0] + 1));
      want(`${P.name}: every name tag inside the picture`, !outside, JSON.stringify(r.tags));
      const over = r.tags.some((a, i) => r.tags.some((b, j) => j > i && a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]));
      want(`${P.name}: each on their own spot (none on another)`, !r.dup, JSON.stringify(r.spots));
      want(`${P.name}: none on or beside a secret`, !r.secret, JSON.stringify(r.spots));
      want(`${P.name}: all on floor Nova can stand on`, r.floor, JSON.stringify(r.spots));
      if (P.id !== 'tally') { const tk = await p.evaluate(() => NEAR.tagTaken || []), cover = r.tags.some(b => tk.some(c => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]));
        want(`${P.name}: no name tag over or under the game's own words (door signs, labels, the minimap)`, !cover, JSON.stringify([r.tags, tk.length])); }
      want(`${P.name}: no name tag over another, at most four shown (${r.tags.length})`, !over && r.tags.length >= 1 && r.tags.length <= 4, JSON.stringify(r.tags));
      /* every classmate can be reached: tap each one, the words name that one */
      const pts = await p.evaluate(id => { const r = cv.getBoundingClientRect();
        if (id === 'tally') { const st = document.querySelector('#tallyview .rm-stage').getBoundingClientRect(), k = st.width / 2000; return TALLY.api.matesAt().map(o => ({ id: o.id, x: st.left + o.x * k, y: st.top + (o.y - o.h * .45) * k })); }
        if (id === 'station') return Object.keys(NEARST).map(k => ({ id: k, x: r.left + (NEARST[k].x - cam.x + .5) * ts, y: r.top + (NEARST[k].y - cam.y + .25) * ts }));
        const L = id === 'planet' ? NEAR.lineDrawn : NEAR.tileDrawn, box = o => [o.X - o.s * .3, o.Y - o.s * .62, o.X + o.s * .3, o.Y + o.s * .42];
        /* where each one can be seen: a point in its body that no cadet drawn after it covers (a child taps what they see) */
        return L.map((o, i) => { const b = box(o), later = L.slice(i + 1).map(box); for (let fy = .2; fy <= .9; fy += .1) for (let fx = .5; fx >= 0 && fx <= 1; fx = fx === .5 ? .35 : fx < .5 ? 1 - fx : 1 - fx - .15) { const x = b[0] + (b[2] - b[0]) * fx, y = b[1] + (b[3] - b[1]) * fy; if (!later.some(c => x > c[0] && x < c[2] && y > c[1] && y < c[3])) return { id: o.m.id, x: r.left + x, y: r.top + y }; }
          return { id: o.m.id, x: r.left + o.X, y: r.top + o.Y - o.s * .1 }; }); }, P.id);
      let reached = 0, missed = [];
      for (const q of pts) { const want1 = await p.evaluate(id => { const m = NEAR.mates.find(z => z.id === id); return m ? m.cadet : ''; }, q.id); await p.mouse.click(q.x, q.y); await sleep(120);
        if ((await last()).startsWith(want1 + ' is here too')) reached++; else missed.push(want1 + ' -> ' + (await last()).slice(0, 40)); }
      want(`${P.name}: every classmate can be reached by a tap (${reached} of ${pts.length})`, reached === 16, missed.join(' | '));
      if (OUT) for (const [w, h, nm] of [[1180, 745, 'ipad'], [820, 1180, 'upright'], [390, 844, 'phone']]) { await p.setViewportSize({ width: w, height: h }); await sleep(900); await p.screenshot({ path: path.join(OUT, `nearcrowd_${P.id}_${nm}.png`) }); }
    }
    want('no error on the page', !errs.length, errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { crowdOn = false; await browser.close(); srv.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

// Version 124.18 (server 0.4.4): classmates in places (Tally Station and the KIS Station), played on pretend iPads through the real PHP server.
// [Source: Marc, 6 December, decisions 2 and 3 (a): classmates drawn where they really stand, never on or beside a secret's spot, never where my world has
//  a wall or a closed door; each as their own painted cadet, and the child's own figure too.] Made-up cadets only (Nova, Orbit, Lyra).
//   1. Tally Station: Orbit in Nova's room is drawn as Orbit's own painted cadet, with the name; Lyra (another class) never; the server sends a spot only to the same room
//   2. Orbit walks: Nova sees Orbit walk there (with "reduce motion": at once)
//   3. Orbit stands where a secret is found (the book's stand, under the bunk): Nova sees Orbit on plain floor away from it
//   4. tap and typed: look at, under, behind, in
//   5. the KIS Station: Orbit in the Dock is drawn on a floor tile of Nova's own map, never on or beside a secret tile; Nova's own figure is Nova's painted cadet
//   6. a room or a spot not on the lists is refused
//   7. pictures at 1180 x 745, 820 x 1180 and 390 x 844 when a folder is given
// Run: node checks/near_places_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqnearpl-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9300 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(GAME, path.join(WEB, 'play.html')); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.symlinkSync(path.join(ROOT, 'docs', 'rooms'), path.join(WEB, 'rooms'));      /* the painted rooms and cadets, next to play.html as on the server */
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); let CODE = '', CODE2 = ''; const all = [];
  async function iPad(name, w, h, code, look, opts) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }, opts || {})), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } catch (e) {} });
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', code); await p.fill('#ln', name); await p.fill('#lp', '2468'); await p.click('#try');
    await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    await p.evaluate(look => { skipIntro(); S.storyTold = true; S.cadetAsked = true; S.cadet = look; save(); netPush(true); }, look); await sleep(900);
    const me = { name, p, ctx, errs }; all.push(me); return me; }
  const toTally = async (me, room, x, y) => { await me.p.evaluate(() => { tidy(); closeToy(); widget = null; S.at = 'databa'; if (S.mode !== 'tally') landTally(); }); await me.p.waitForFunction(() => TALLY.api && TALLY.api.state && S.mode === 'tally', null, { timeout: 15000 });
    await me.p.evaluate(([room, x, y]) => { closeToy(); widget = null; TALLY.api.place(room, x, y, 'front'); save(); }, [room, x, y]); };
  const toStation = (me, x, y) => me.p.evaluate(([x, y]) => { tidy(); closeToy(); widget = null; S.mode = 'station'; S.room = 'dock'; S.x = x; S.y = y; P.x = x; P.y = y; P.route = []; snap = true; save(); drawStatus(); }, [x, y]);
  const until = async (me, fn, arg, ms) => { for (let t = 0; t < (ms || 12000) / 250; t++) { if (await me.p.evaluate(fn, arg).catch(() => false)) return true; await sleep(250); } return false; };
  const last = me => me.p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
  const type = async (me, t) => { await me.p.fill('#cmd', t); await me.p.press('#cmd', 'Enter'); await sleep(200); return last(me); };
  const shot = async (me, n) => { if (OUT) { await sleep(700); await me.p.screenshot({ path: path.join(OUT, `nearpl_${n}.png`) }); } };
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; CODE2 = (await T({ action: 't_new_class', name: 'Pretend 3D' })).code;
    for (const c of [CODE, CODE2]) await T({ action: 't_set', class: c, near: 'on', show: 'cadet' });
    const A = await iPad('Nova', 1180, 745, CODE, 2), B = await iPad('Orbit', 820, 1180, CODE, 5), C = await iPad('Lyra', 390, 844, CODE2, 7);
    await B.p.evaluate(() => netCall({ action: 'ship_pick', name: 'Swift Comet' }));
    for (const me of [A, B, C]) await me.p.evaluate(() => { save(); netPush(true); });
    // ---- 1. Tally Station
    await toTally(A, 'docking', 700, 800); await toTally(B, 'docking', 1300, 820); await toTally(C, 'docking', 1000, 780);
    want('Nova sees Orbit in the Docking Bay as Orbit\'s own painted cadet (cadet 5), named', await until(A, () => TALLY.api.matesAt().length === 1 && /cadet_5_/.test(document.querySelector('.rm-stage .spr.mate img').src) && document.querySelector('.rm-mate').textContent === 'Cadet Orbit', null, 15000),
      await A.p.evaluate(() => JSON.stringify([TALLY.api.matesAt(), (document.querySelector('.rm-mate') || {}).textContent])));
    want('Nova never sees Lyra (another class); Lyra sees nobody', await A.p.evaluate(() => !NEAR.mates.some(m => /Lyra/.test(m.cadet))) && await C.p.evaluate(() => TALLY.api.matesAt().length === 0));
    want('Orbit drawn where Orbit stands (plain floor), within the next position updates', await until(A, () => { const o = TALLY.api.matesAt()[0]; return !!o && Math.abs(o.x - 1300) < 2 && Math.abs(o.y - 820) < 2; }, null, 15000),      /* [main thread, 6 Dec] Orbit is seen first where Orbit landed; the placed spot arrives with the next update (about 3 s) */
      await A.p.evaluate(() => JSON.stringify(TALLY.api.matesAt())));
    await shot(A, '1_tally_ipad'); await shot(B, '1_tally_upright');
    await toTally(B, 'galley', 1000, 800);
    want('Orbit goes to the Galley: gone from Nova\'s Docking Bay', await until(A, () => TALLY.api.matesAt().length === 0));
    want('and the server no longer sends Nova where Orbit stands (only the place)', await A.p.evaluate(() => { const m = NEAR.mates.find(q => q.cadet === 'Cadet Orbit'); return m && m.place === 'tally' && m.x === undefined && m.room === undefined; }), await A.p.evaluate(() => JSON.stringify(NEAR.mates)));
    // ---- 2. walking
    await toTally(B, 'docking', 1300, 820); await until(A, () => TALLY.api.matesAt().length === 1);
    await B.p.evaluate(() => { TALLY.api.place('docking', 1500, 760, 'right'); save(); });
    await until(A, () => NEAR.mates.some(m => m.x === 1500));
    const steps = []; for (let i = 0; i < 6; i++) { steps.push(await A.p.evaluate(() => Math.round(TALLY.api.matesAt()[0].x))); await sleep(120); }
    want('Orbit walks to the new spot on Nova\'s iPad (not a jump)', new Set(steps).size >= 3 && steps[steps.length - 1] > steps[0], steps.join(' '));
    // ---- 3. a secret's spot
    const keep = await A.p.evaluate(() => { const R = TALLY.api.ROOMS.docking, sp = R.spots.find(s => s.id === 'book'); return sp.stand || [(sp.box[0] + sp.box[2]) / 2, sp.box[3] + 60]; });
    await B.p.evaluate(k => { TALLY.api.place('docking', k[0], k[1], 'back'); save(); }, keep);
    await until(A, k => NEAR.mates.some(m => Math.abs(m.x - k[0]) < 2), keep); await sleep(1500);
    const at = await A.p.evaluate(() => TALLY.api.matesAt()[0]);
    want(`Orbit at the visitors' book (where a find is): Nova sees Orbit on plain floor, not there (${Math.round(at.x)}, ${Math.round(at.y)})`, at && Math.hypot(at.x - keep[0], at.y - keep[1]) > 150 && await A.p.evaluate(o => TALLY.api.walkable(TALLY.api.ROOMS.docking, o.x, o.y), at), JSON.stringify([at, keep]));
    await toTally(A, 'living', 1100, 800); await B.p.evaluate(() => { TALLY.api.place('living', 510, 600, 'front'); save(); });
    await until(A, () => TALLY.api.matesAt().length === 1); await sleep(1500);
    const at2 = await A.p.evaluate(() => TALLY.api.matesAt()[0]), ub = await A.p.evaluate(() => TALLY.api.ROOMS.living.spots.find(s => s.id === 'underBunk').box);
    want(`Orbit by the space under the bunk: drawn away from it (${Math.round(at2.x)}, ${Math.round(at2.y)})`, at2 && !(at2.x > ub[0] - 110 && at2.x < ub[2] + 110 && at2.y > ub[1] - 110 && at2.y < ub[3] + 160), JSON.stringify([at2, ub]));
    await shot(A, '2_tally_living_ipad');
    // ---- 4. tap and typed
    const tp = await A.p.evaluate(() => { const o = TALLY.api.matesAt()[0]; return [o.x, o.y - o.h / 2]; });
    await A.p.evaluate(p => TALLY.api.tapAt(p[0], p[1]), tp); await sleep(200);
    want('tapped: "Cadet Orbit is here too, on their own job. Their ship is the Swift Comet."', /^Cadet Orbit is here too, on their own job\. Their ship is the Swift Comet\.$/.test(await last(A)), await last(A));
    want('"look at orbit"', /^Cadet Orbit is here too, on their own job\./.test(await type(A, 'look at orbit')), await last(A));
    want('"look under orbit"', /^You can't look under Cadet Orbit\. Cadets stand on the floor, like you\.$/.test(await type(A, 'look under orbit')), await last(A));
    want('"look behind orbit"', /^You look behind Cadet Orbit\. Only the room, and the way they came in\.$/.test(await type(A, 'look behind orbit')), await last(A));
    want('"look in orbit"', /^You can't look inside a classmate! Look at them instead\.$/.test(await type(A, 'look in orbit')), await last(A));
    want('"look at the bed" still answers the room (classmates do not take over every look)', !/Orbit/.test(await type(A, 'look at the bunks')), await last(A));
    // ---- 5. the KIS Station
    await toStation(A, 14, 10); await toStation(B, 15, 13);      /* [15,14] is the gap (a secret): Orbit stands beside it */
    await until(A, () => Object.keys(NEARST).length === 1, null, 15000); await sleep(800);
    const st = await A.p.evaluate(() => { const o = NEARST[Object.keys(NEARST)[0]], sec = nearSecTiles(); return { x: o.tx, y: o.ty, walk: walkable(o.tx, o.ty), room: G[o.ty][o.tx].room, near: sec.some(t => Math.abs(t[0] - o.tx) <= 1 && Math.abs(t[1] - o.ty) <= 1), name: o.name, look: o.look }; });
    want(`the KIS Station: Orbit beside the gap (a secret) is drawn on a plain floor tile of Nova's Dock, not beside a secret (${st.x}, ${st.y})`, st.walk && st.room === 'dock' && !st.near && !(st.x === 15 && st.y === 13), JSON.stringify(st));
    want('drawn as Orbit\'s painted cadet (5), named "Cadet Orbit"', st.look === 5 && st.name === 'Cadet Orbit' && await until(A, () => Object.keys(NEARIMG).some(k => /cadet_5_/.test(k) && NEARIMG[k].ok)), JSON.stringify(st));
    want('Nova\'s own figure is Nova\'s painted cadet (2) on the station', await until(A, () => Object.keys(NEARIMG).some(k => /cadet_2_/.test(k) && NEARIMG[k].ok)));
    const sp = await A.p.evaluate(() => { const o = NEARST[Object.keys(NEARST)[0]], r = cv.getBoundingClientRect(); return [r.left + (o.x - cam.x + .5) * ts, r.top + (o.y - cam.y + .2) * ts]; });
    await A.p.mouse.click(sp[0], sp[1]); await sleep(250);
    want('tapped on the station: "Cadet Orbit is here too, on their own job."', /^Cadet Orbit is here too, on their own job\./.test(await last(A)), await last(A));
    for (const me of [[A, 'ipad'], [B, 'upright'], [C, 'phone']]) await shot(me[0], '3_station_' + me[1]);
    await toStation(C, 14, 10); await shot(C, '3_station_phone');
    // ---- 6. refused
    const r1 = await B.p.evaluate(() => netCall({ action: 'near', where: 'place', g: 'station', place: 'station', room: 'bridge', x: 3, y: 3 })), r2 = await B.p.evaluate(() => netCall({ action: 'near', where: 'place', g: 'databa', place: 'tally', room: 'galley', x: 5000, y: 3 }));
    want('a room not on the list, or a spot outside the picture, is refused', !r1.ok && r1.http === 400 && !r2.ok && r2.http === 400, JSON.stringify([r1, r2]));
    // ---- reduce motion
    const D = await iPad('Vega', 820, 1180, CODE, 3, { reducedMotion: 'reduce' }); await toTally(D, 'docking', 900, 800); await toTally(B, 'docking', 1300, 820);
    await until(D, () => TALLY.api.matesAt().some(o => Math.abs(o.x - 1300) < 2), null, 15000);
    await B.p.evaluate(() => { TALLY.api.place('docking', 1600, 760, 'right'); save(); }); await until(D, () => NEAR.mates.some(m => m.x === 1600));
    const rs = []; for (let i = 0; i < 4; i++) { rs.push(await D.p.evaluate(() => Math.round((TALLY.api.matesAt().find(o => o.x > 1000) || {}).x))); await sleep(120); }
    want('"reduce motion": Orbit is at the new spot at once', rs.every(x => x === rs[0]) && Math.abs(rs[0] - 1600) < 220, rs.join(' '));
    for (const me of all) want(`no error on ${me.name}'s page`, !me.errs.length, me.errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

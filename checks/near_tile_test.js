// Version 124.18 (server 0.4.4): classmates on the tile maps (Chronosia's map, Xylophora, the mission ship), on pretend iPads through the real PHP server.
// [Source: Marc, 6 December, decisions 2 and 3 (a).] Made-up cadets only (Nova, Orbit).
//   For each map: Orbit on a tile Nova has seen is drawn there, as Orbit's painted cadet, named; on a tile still in Nova's fog (or a ship's room Nova has not
//   been in) Orbit is not drawn; Orbit on a find's tile is drawn clear of it, or not at all; tap and "look at orbit". Pictures at three sizes.
// Run: node checks/near_tile_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqneartl-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9300 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(GAME, path.join(WEB, 'play.html')); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.symlinkSync(path.join(ROOT, 'docs', 'rooms'), path.join(WEB, 'rooms'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
/* each map: go there, stand on a tile; show it all to the child, or hide one tile (or room) in the fog; a find's tile; a plain tile */
const MAPS = [
  { mode: 'chrono', name: 'Chronosia\'s map', land: () => { S.at = 'metrica'; landChrono(); }, put: (x, y) => { const c = C(); c.x = x; c.y = y; CM.px = x; CM.py = y; CM.route = []; cSee(); save(); },
    all: () => { C().seen = '1'.repeat(CW * CH); }, fog: (x, y) => { const a = C().seen.split(''); a[y * CW + x] = '0'; C().seen = a.join(''); }, me: [7, 10], plain: [5, 10], find: [10, 11] },
  { mode: 'xylo', name: 'Xylophora', land: () => { S.at = 'metrica'; landXylo(); }, put: (x, y) => { const c = XY(); c.x = x; c.y = y; XM.px = x; XM.py = y; XM.route = []; xSee(); save(); },
    all: () => { XY().seen = '1'.repeat(XW * XH); }, fog: (x, y) => { const a = XY().seen.split(''); a[y * XW + x] = '0'; XY().seen = a.join(''); }, me: [6, 21], plain: [9, 21], find: [33, 21] },
  { mode: 'star', name: 'the mission ship', land: () => { S.at = 'databa'; landStar(); }, put: (x, y) => { const c = SD(); c.x = x; c.y = y; SM.px = x; SM.py = y; SM.route = []; save(); },
    all: () => { SD().seen = ['control', 'living', 'green', 'food', 'engine', 'lock']; }, fogRoom: () => { SD().seen = ['lock']; }, me: [22, 13], plain: [20, 13], dark: [12, 3], find: null }];
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); const all = [];
  async function iPad(name, w, h, code, look) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { try { localStorage.setItem('gmq-cpaint', 'off'); } catch (e) {}      /* [126] this test checks Chronosia's map of squares and its model; painted Chronosia is checked by chronosia_painted_test.js */  window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } catch (e) {} });
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', code); await p.fill('#ln', name); await p.fill('#lp', '2468'); await p.click('#try');
    await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    await p.evaluate(look => { skipIntro(); S.storyTold = true; S.cadetAsked = true; S.cadet = look; save(); netPush(true); }, look); await sleep(900);
    const me = { name, p, ctx, errs }; all.push(me); return me; }
  const until = async (me, fn, arg, ms) => { for (let t = 0; t < (ms || 12000) / 250; t++) { if (await me.p.evaluate(fn, arg).catch(() => false)) return true; await sleep(250); } return false; };
  const last = me => me.p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
  const type = async (me, t) => { await me.p.fill('#cmd', t); await me.p.press('#cmd', 'Enter'); await sleep(200); return last(me); };
  const shot = async (me, n) => { if (OUT) { await sleep(600); await me.p.screenshot({ path: path.join(OUT, `neartl_${n}.png`) }); } };
  const run = (me, fn, ...a) => me.p.evaluate(([src, a]) => (0, eval)('(' + src + ')')(...a), [fn.toString(), a]);
  const drawn = me => me.p.evaluate(() => Object.keys(NEARTL).filter(k => NEARTL[k].mode === S.mode).map(k => ({ x: NEARTL[k].tx, y: NEARTL[k].ty, name: NEARTL[k].name, look: NEARTL[k].look })));
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; await T({ action: 't_set', class: CODE, near: 'on', show: 'cadet' });
    const A = await iPad('Nova', 1180, 745, CODE, 2), B = await iPad('Orbit', 820, 1180, CODE, 5);
    for (const me of [A, B]) await me.p.evaluate(() => { save(); netPush(true); });
    for (const M of MAPS) {
      for (const me of [A, B]) { await me.p.evaluate(() => { tidy(); closeToy(); widget = null; }); await run(me, M.land); }
      await run(A, M.put, M.me[0], M.me[1]); await run(A, M.all);
      await run(B, M.put, M.plain[0], M.plain[1]);
      want(`${M.name}: Orbit on a tile Nova has seen is drawn there, named, as Orbit's painted cadet`, await until(A, p => { const d = Object.keys(NEARTL).map(k => NEARTL[k]); return d.length === 1 && d[0].tx === p[0] && d[0].ty === p[1] && d[0].name === 'Cadet Orbit' && d[0].look === 5; }, M.plain, 15000), JSON.stringify(await drawn(A)));
      want(`${M.name}: the pictures loaded`, await until(A, () => Object.keys(NEARIMG).some(k => /cadet_5_/.test(k) && NEARIMG[k].ok), null, 15000));
      await shot(A, `${M.mode}_ipad`); await shot(B, `${M.mode}_upright`);
      const tp = await A.p.evaluate(() => { const o = NEAR.tileDrawn && NEAR.tileDrawn[0], r = cv.getBoundingClientRect(); return o ? [r.left + o.X, r.top + o.Y - o.s * .2] : null; });
      if (tp) { await A.p.mouse.click(tp[0], tp[1]); await sleep(250); }
      want(`${M.name}: tapped: "Cadet Orbit is here too, on their own job."`, /^Cadet Orbit is here too, on their own job\./.test(await last(A)), await last(A));
      want(`${M.name}: "look at orbit"`, /^Cadet Orbit is here too, on their own job\./.test(await type(A, 'look at orbit')), await last(A));
      if (M.fog) { await run(A, M.fog, M.plain[0], M.plain[1]); await sleep(2600);
        want(`${M.name}: Orbit on a tile still in Nova's fog is not drawn`, (await drawn(A)).length === 0 || !(await drawn(A)).some(d => d.x === M.plain[0] && d.y === M.plain[1]), JSON.stringify(await drawn(A))); await run(A, M.all); }
      if (M.fogRoom) { await run(B, M.put, M.dark[0], M.dark[1]); await run(A, M.fogRoom); await until(A, p => NEAR.mates.some(m => m.x === p[0] && m.y === p[1]), M.dark); await sleep(600);
        want(`${M.name}: Orbit in a room Nova has not been in (still dark) is not drawn`, (await drawn(A)).length === 0, JSON.stringify(await drawn(A)));
        await run(A, M.all); await until(A, () => Object.keys(NEARTL).length === 1, null, 8000); want(`${M.name}: once Nova has been in that room, Orbit there is drawn`, (await drawn(A)).length === 1, JSON.stringify(await drawn(A))); }
      if (M.find) { await run(B, M.put, M.find[0], M.find[1]); await until(A, p => NEAR.mates.some(m => m.x === p[0] && m.y === p[1]), M.find); await sleep(600);
        const d = await drawn(A); want(`${M.name}: Orbit on a find's tile (${M.find}) is drawn clear of it (${d.map(q => q.x + ',' + q.y)}) or not at all`, d.every(q => Math.max(Math.abs(q.x - M.find[0]), Math.abs(q.y - M.find[1])) >= 2), JSON.stringify(d)); }
    }
    for (const me of all) want(`no error on ${me.name}'s page`, !me.errs.length, me.errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

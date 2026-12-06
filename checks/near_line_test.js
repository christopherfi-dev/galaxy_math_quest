// Version 124.18 (server 0.4.4): classmates on the walking-line places (Voltara, the small worlds, Brindaro, Chronosia's scenes), on pretend iPads through the real PHP server.
// [Source: Marc, 6 December, decisions 2 and 3 (a).] Made-up cadets only (Nova, Orbit, Lyra).
//   For each place: Orbit in Nova's scene is drawn as Orbit's painted cadet with the name; Lyra (another class) never; Orbit standing on a secret's spot is drawn
//   clear of it; Orbit in another scene is not drawn; tap and "look at orbit"; Nova's own figure is Nova's painted cadet. Voltara's river: before Nova has
//   crossed, Orbit on the far bank is not drawn; on Nova's bank, Orbit is. Pictures at 1180 x 745, 820 x 1180 and 390 x 844 when a folder is given.
// Run: node checks/near_line_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqnearln-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9300 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(GAME, path.join(WEB, 'play.html')); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.symlinkSync(path.join(ROOT, 'docs', 'rooms'), path.join(WEB, 'rooms'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
/* each place: how to go there, and one secret's spot to stand on */
const PLACES = [
  { mode: 'planet', name: 'Voltara', go: (sc, x) => { tidy(); closeToy(); widget = null; S.at = 'numerix'; delete S.vFirst; S.mode = 'planet'; V().sc = sc; PL.x = x; PL.to = null; PL.fade = 0; save(); drawStatus(); }, scene: 'meadow', other: 'plaza', secret: .20 },
  { mode: 'world', name: 'small world A', go: (sc, x) => { tidy(); closeToy(); widget = null; S.at = 'numerix'; S.mode = 'world'; WORLD().at = sc; PL.x = x; PL.to = null; PL.fade = 0; save(); drawStatus(); }, scene: 'A', other: 'B', secret: .66 },
  { mode: 'len', name: 'Brindaro', go: (sc, x) => { tidy(); closeToy(); widget = null; S.at = 'metrica'; S.mode = 'len'; LEN().sc = sc; PL.x = x; PL.to = null; PL.fade = 0; save(); drawStatus(); }, scene: 'strip', other: 'shop', secret: null },
  { mode: 'chrono', name: 'Chronosia (the grove)', go: (sc, x) => { tidy(); closeToy(); widget = null; S.at = 'metrica'; S.mode = 'chrono'; C().at = sc; PL.x = x; PL.to = null; PL.fade = 0; save(); drawStatus(); }, scene: 'grove', other: 'ridge', secret: .84 }];
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); const all = [];
  async function iPad(name, w, h, code, look) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } catch (e) {} });
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', code); await p.fill('#ln', name); await p.fill('#lp', '2468'); await p.click('#try');
    await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    await p.evaluate(look => { skipIntro(); S.storyTold = true; S.cadetAsked = true; S.cadet = look; save(); netPush(true); }, look); await sleep(900);
    const me = { name, p, ctx, errs }; all.push(me); return me; }
  const until = async (me, fn, arg, ms) => { for (let t = 0; t < (ms || 12000) / 250; t++) { if (await me.p.evaluate(fn, arg).catch(() => false)) return true; await sleep(250); } return false; };
  const last = me => me.p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
  const type = async (me, t) => { await me.p.fill('#cmd', t); await me.p.press('#cmd', 'Enter'); await sleep(200); return last(me); };
  const shot = async (me, n) => { if (OUT) { await sleep(600); await me.p.screenshot({ path: path.join(OUT, `nearln_${n}.png`) }); } };
  const goTo = (me, P, sc, x) => me.p.evaluate(([src, sc, x]) => { (0, eval)('(' + src + ')')(sc, x); }, [P.go.toString(), sc, x]);
  const drawn = me => me.p.evaluate(() => Object.keys(NEARLN).filter(k => NEARLN[k].mode === S.mode).map(k => ({ x: NEARLN[k].tx, name: NEARLN[k].name, look: NEARLN[k].look })));
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code, CODE2 = (await T({ action: 't_new_class', name: 'Pretend 3D' })).code;
    for (const c of [CODE, CODE2]) await T({ action: 't_set', class: c, near: 'on', show: 'cadet' });
    const A = await iPad('Nova', 1180, 745, CODE, 2), B = await iPad('Orbit', 820, 1180, CODE, 5), C = await iPad('Lyra', 390, 844, CODE2, 7);
    for (const me of [A, B, C]) await me.p.evaluate(() => { save(); netPush(true); });
    for (const P of PLACES) {
      await goTo(A, P, P.scene, .15); await goTo(B, P, P.scene, .5); await goTo(C, P, P.scene, .3);
      want(`${P.name}: Nova sees Orbit, named, as Orbit's painted cadet (5)`, await until(A, () => { const d = Object.keys(NEARLN).map(k => NEARLN[k]); return d.length === 1 && d[0].name === 'Cadet Orbit' && d[0].look === 5; }, null, 15000), JSON.stringify(await drawn(A)));
      want(`${P.name}: and Orbit sees Nova, named, as Nova's painted cadet (2)`, await until(B, () => { const d = Object.keys(NEARLN).map(k => NEARLN[k]); return d.length === 1 && d[0].name === 'Cadet Nova' && d[0].look === 2; }, null, 15000), await B.p.evaluate(() => JSON.stringify(Object.keys(NEARLN).map(k => [NEARLN[k].name, NEARLN[k].tx]))));
      want(`${P.name}: Lyra (another class) sees nobody`, await C.p.evaluate(() => !Object.keys(NEARLN).length));
      want(`${P.name}: the pictures are loaded (Orbit's and Nova's own)`, await until(A, () => Object.keys(NEARIMG).some(k => /cadet_5_/.test(k) && NEARIMG[k].ok) && Object.keys(NEARIMG).some(k => /cadet_2_/.test(k) && NEARIMG[k].ok), null, 15000));
      await shot(A, `${P.mode}_ipad`); await shot(B, `${P.mode}_upright`); await goTo(C, P, P.scene, .5); await shot(C, `${P.mode}_phone_alone`);
      // tap and typed
      const tp = await A.p.evaluate(() => { const o = NEAR.lineDrawn && NEAR.lineDrawn[0], r = cv.getBoundingClientRect(); return o ? [r.left + o.X, r.top + o.Y - o.s * .2] : null; });
      if (tp) { await A.p.mouse.click(tp[0], tp[1]); await sleep(250); }
      want(`${P.name}: tapped: "Cadet Orbit is here too, on their own job."`, /^Cadet Orbit is here too, on their own job\./.test(await last(A)), await last(A));
      want(`${P.name}: "look at orbit"`, /^Cadet Orbit is here too, on their own job\./.test(await type(A, 'look at orbit')), await last(A));
      // a secret's spot
      if (P.secret != null) { await goTo(B, P, P.scene, P.secret); await until(A, s => NEAR.mates.some(m => Math.abs(m.x - s) < .005), P.secret); await sleep(300);
        const d = await drawn(A); want(`${P.name}: Orbit on a secret's spot (${P.secret}) is drawn clear of it (${d[0] && d[0].x.toFixed(2)})`, d.length === 1 && Math.abs(d[0].x - P.secret) >= .08, JSON.stringify(d)); }
      // another scene
      await goTo(B, P, P.other, .5); want(`${P.name}: Orbit in another scene is not drawn`, await until(A, () => !Object.keys(NEARLN).length));
    }
    // Voltara's river: Nova has not crossed; Orbit on the far bank
    await A.p.evaluate(() => { V().crossed = false; }); await goTo(A, PLACES[0], 'river', .1); await B.p.evaluate(() => { V().crossed = true; }); await goTo(B, PLACES[0], 'river', .82);
    await until(A, () => NEAR.mates.some(m => m.room === 'river'), null, 12000); await sleep(400);
    const rv = await drawn(A); want(`Voltara's river: Nova has not crossed; Orbit on the far bank (where Nova cannot go yet) is not drawn`, rv.length === 0, JSON.stringify(rv));
    await goTo(B, PLACES[0], 'river', .12); want('and Orbit on Nova\'s bank is drawn', await until(A, () => Object.keys(NEARLN).length === 1, null, 12000));
    await shot(A, 'river_ipad');
    for (const me of all) want(`no error on ${me.name}'s page`, !me.errs.length, me.errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

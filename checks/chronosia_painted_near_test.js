// Version 126.1: classmates on painted Chronosia, on pretend iPads through the real PHP server (0.4.4, unchanged).
// [Source: the main thread, 9 December: "Classmates on the painted screens: build it, as Tally Station does."] Made-up cadets only (Nova, Orbit, Lyra, Vega).
// The server knows Chronosia's map in squares and its places as scenes, so a painted game says its screen and spot in those terms (cpNearWhere in the game).
//   1. Nova and Orbit on the same painted screen see each other, near where each stands; on different screens, not at all.
//   2. In a place (the Council Hall): the same. The tower and the top of the tower are told apart.
//   3. Orbit on a find's stand point (the Hollow Tree) is drawn clear of it; in the black cave with no lantern, nobody is drawn.
//   4. A tap on Orbit, and "look at orbit": the same words as everywhere else.
//   5. Vega plays on the map of squares (gmq-cpaint off, as an older game does): Nova sees Vega on the screen of Vega's square, and Vega sees Nova on that square.
//   6. Pictures at three sizes (Nova 1180 x 745, Orbit 820 x 1180, Lyra 390 x 844). No page errors.
// Run: node checks/chronosia_painted_near_test.js [folder for pictures]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqcpnear-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9600 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(GAME, path.join(WEB, 'play.html')); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.symlinkSync(path.join(ROOT, 'docs', 'rooms'), path.join(WEB, 'rooms'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; if (OUT) fs.mkdirSync(OUT, { recursive: true });
function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); const all = [];
  async function iPad(name, w, h, code, look, squares) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(sq => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { if (sq) localStorage.setItem('gmq-cpaint', 'off'); ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} }, !!squares);
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', code); await p.fill('#ln', name); await p.fill('#lp', '2468'); await p.click('#try');
    await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    await p.evaluate(look => { skipIntro(); S.storyTold = true; S.cadetAsked = true; S.cadet = look; save(); netPush(true); }, look); await sleep(900);
    await p.evaluate(() => { tidy(); closeToy(); widget = null; S.at = 'metrica'; landChrono(); }); await sleep(2000);
    await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    const me = { name, p, ctx, errs }; all.push(me); return me; }
  const until = async (me, fn, arg, ms) => { for (let t = 0; t < (ms || 12000) / 250; t++) { if (await me.p.evaluate(fn, arg).catch(() => false)) return true; await sleep(250); } return false; };
  const last = me => me.p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
  const type = async (me, t) => { await me.p.fill('#cmd', t); await me.p.press('#cmd', 'Enter'); await sleep(300); return last(me); };
  const shot = async (me, n) => { if (OUT) { await sleep(900); await me.p.screenshot({ path: path.join(OUT, `cpnear_${n}.png`) }); } };
  /* stand on a painted screen (a place's screen sets the place, as walking in does) */
  const put = (me, room, x, y) => me.p.evaluate(([r, x, y]) => { closeToy(); const R = CPAINT.api.ROOMS[r], c = C(); if (CPPLACE[r]) c.at = CPPLACE[r]; else { c.at = 'map'; c.x = CPSQ[r][0]; c.y = CPSQ[r][1]; CM.px = c.x; CM.py = c.y; } CPS().room = r; CPAINT.api.place(r, x, y); save(); nearPlaceSync(); netPush(true); }, [room, x, y]);
  /* who this painted game draws: [{ name, x, y, room }] */
  const drawn = me => me.p.evaluate(() => (CPAINT.api ? CPAINT.api.matesAt() : []).map(o => { const m = NEAR.mates.find(q => q.id === o.id) || {}; return { name: m.cadet || '', x: Math.round(o.x), y: Math.round(o.y), room: CPS().room }; }));
  const sees = (me, name, near, ms) => until(me, ([name, near]) => { const d = (CPAINT.api ? CPAINT.api.matesAt() : []).map(o => [NEAR.mates.find(q => q.id === o.id), o]).filter(z => z[0] && z[0].cadet === name);
    return d.length === 1 && (!near || Math.hypot(d[0][1].x - near[0], (d[0][1].y - near[1]) * 1.6) < near[2]); }, [name, near], ms || 15000);
  /* [126.2] no classmate drawn in front of or inside a story person shown on this screen: their feet, and their whole picture, clear of each shown prop */
  const clear = me => me.p.evaluate(() => { const R = CPAINT.api.ROOMS[CPS().room], shown = cpPropsShown(R), hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    const bad = cpMates().map(o => [o, cpMateBody(R, o.x, o.y)])      /* where the game stands each one (a classmate walking there crosses the floor in a straight line) */.filter(z => shown.some(b => hit(z[1], b) || (z[0].x > b[0] && z[0].x < b[2] && z[0].y > b[1] && z[0].y < b[3])));
    return bad.length ? JSON.stringify(bad.map(z => [CPS().room, Math.round(z[0].x), Math.round(z[0].y)])) : ''; });
  const seesNone = async (me, name) => { await sleep(4500); return !(await drawn(me)).some(d => d.name === name); };
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; await T({ action: 't_set', class: CODE, near: 'on', show: 'cadet' });
    const A = await iPad('Nova', 1180, 745, CODE, 2), B = await iPad('Orbit', 820, 1180, CODE, 5), L = await iPad('Lyra', 390, 844, CODE, 3);
    want('the three iPads show painted Chronosia', (await Promise.all([A, B, L].map(me => me.p.evaluate(() => cpOn() && !!CPAINT.api)))).every(Boolean));

    // 1. the same screen, then different screens
    await put(A, 'square', 880, 940); await put(L, 'square', 1420, 960); await put(B, 'square', 1250, 800);      /* [129] open ground: the runners wait at both sides */
    want('1. Nova sees Orbit on Tower Square, near where Orbit stands (1250, 800)', await sees(A, 'Cadet Orbit', [1250, 800, 300]), JSON.stringify(await drawn(A)));
    want('1. Orbit sees Nova on Tower Square, near (880, 940)', await sees(B, 'Cadet Nova', [880, 940, 300]), JSON.stringify(await drawn(B)));
    want('1. the cadet pictures loaded', await until(A, () => [...document.querySelectorAll('.rm-wrap[data-world="chrono"] .mate img')].some(i => i.complete && i.naturalWidth > 0), null, 15000));
    await sleep(2500); want('1. on Tower Square no classmate stands in front of or inside a runner (Nova\'s iPad)', !(await clear(A)), await clear(A));
    want('1. ... nor on Orbit\'s iPad', !(await clear(B)), await clear(B)); want('1. ... nor on Lyra\'s iPad', !(await clear(L)), await clear(L));
    await shot(A, 'square_ipad'); await shot(B, 'square_upright'); await shot(L, 'square_phone');
    const mp = await A.p.evaluate(() => { const o = CPAINT.api.matesAt().find(q => (NEAR.mates.find(m => m.id === q.id) || {}).cadet === 'Cadet Orbit'); return o ? [o.x, o.y] : null; });
    if (mp) { await A.p.evaluate(([x, y]) => CPAINT.api.tapAt(x, y - 60), mp); await sleep(400); }
    want('4. a tap on Orbit: "Cadet Orbit is here too, on their own job."', /^Cadet Orbit is here too, on their own job\./.test(await last(A)), await last(A));
    want('4. "look at orbit": the same words', /^Cadet Orbit is here too, on their own job\./.test(await type(A, 'look at orbit')), await last(A));
    await put(B, 'hall', 1000, 850);
    want('1. Orbit gone to the Council Hall square: Nova on Tower Square no longer sees Orbit', await seesNone(A, 'Cadet Orbit'), JSON.stringify(await drawn(A)));
    await put(A, 'hall', 500, 900);
    want('1. Nova goes there too: Orbit is drawn there', await sees(A, 'Cadet Orbit', [1000, 850, 300]), JSON.stringify(await drawn(A)));

    // 2. a place: the Council Hall; the tower and the top of the tower
    await put(B, 'council', 1080, 950); await put(A, 'council', 600, 960);
    want('2. in the Council Hall, Nova sees Orbit near (1080, 950)', await sees(A, 'Cadet Orbit', [1080, 950, 320]), JSON.stringify(await drawn(A)));
    await put(B, 'towertop', 1000, 900); await put(A, 'tower', 1000, 900);
    want('2. Orbit on top of the tower: Nova inside the tower does not see Orbit', await seesNone(A, 'Cadet Orbit'), JSON.stringify(await drawn(A)));
    await put(A, 'towertop', 600, 950);
    want('2. Nova climbs up: Orbit is there', await sees(A, 'Cadet Orbit'), JSON.stringify(await drawn(A)));

    // 3. a find's stand point; the black cave
    const st = await A.p.evaluate(() => CPAINT.api.ROOMS.hollow.spots.find(s => s.id === 'hbHollow').stand);
    await put(B, 'hollow', st[0], st[1]); await put(A, 'hollow', 1700, 950);
    want('3. Orbit on the Hollow Tree\'s stand point is drawn, but clear of it', await sees(A, 'Cadet Orbit') && (await drawn(A)).every(d => Math.abs(d.x - st[0]) >= 120 || Math.abs(d.y - st[1]) >= 90), JSON.stringify([st, await drawn(A)]));
    const dc = await A.p.evaluate(() => { const R = CPAINT.api.ROOMS.darkcave; return [R.start.x, R.start.y]; });
    await A.p.evaluate(() => { S.inv = S.inv.filter(k => k !== 'lantern' && k !== 'blantern'); save(); });
    await put(B, 'darkcave', dc[0] + 300, dc[1]); await put(A, 'darkcave', dc[0], dc[1]);
    want('3. in the black cave with no lantern, Nova sees nobody', await seesNone(A, 'Cadet Orbit'), JSON.stringify(await drawn(A)));

    // 3b. [126.2] every screen with story people: Orbit sent to stand on each one shown; Nova there sees Orbit clear of them all
    await A.p.evaluate(() => { give('lantern'); save(); });
    const withProps = await A.p.evaluate(() => Object.keys(CPAINT.api.ROOMS).filter(r => CPAINT.api.ROOMS[r].world === 'chrono' && (CPAINT.api.ROOMS[r].props || []).length));
    let checked = 0;
    for (const r of withProps) {
      await put(A, r, ...(await A.p.evaluate(r => { const R = CPAINT.api.ROOMS[r]; return [R.start.x, R.start.y]; }, r)));
      const targets = await A.p.evaluate(() => { const R = CPAINT.api.ROOMS[CPS().room]; return cpPropsShown(R).map(b => [Math.round((b[0] + b[2]) / 2), Math.round(b[3] - 20)]); });
      for (const t of targets.slice(0, 3)) {
        await put(B, r, t[0], t[1]); await until(A, () => CPAINT.api.matesAt().length > 0, null, 9000); await sleep(1200);
        const c = await clear(A); want(`3b. ${r}: Orbit sent to a story person at ${t}: drawn clear of every one shown`, !c, c); checked++; } }
    console.log(`3b: ${checked} spots on ${withProps.length} screens with story people`);

    // 5. a game on the map of squares (an older game)
    const V = await iPad('Vega', 1180, 745, CODE, 4, true);
    want('5. Vega plays on the map of squares', await V.p.evaluate(() => !cpOn()));
    await V.p.evaluate(() => { const c = C(); c.at = 'map'; c.x = 16; c.y = 2; CM.px = 16; CM.py = 2; CM.route = []; C().seen = '1'.repeat(CW * CH); cSee(); save(); netPush(true); });
    await put(A, 'arch', 400, 900);
    want('5. Nova at the White Arch sees Vega, who stands on its square on the old map', await sees(A, 'Cadet Vega'), JSON.stringify(await drawn(A)));
    want('5. Vega sees Nova at the White Arch\'s square (16, 2), or moved clear of the arch\'s find as the map of squares does', await until(V, () => Object.keys(NEARTL).some(k => NEARTL[k].name === 'Cadet Nova' && Math.max(Math.abs(NEARTL[k].tx - 16), Math.abs(NEARTL[k].ty - 2)) <= 3), null, 15000),
      await V.p.evaluate(() => JSON.stringify(Object.keys(NEARTL).map(k => [NEARTL[k].name, NEARTL[k].tx, NEARTL[k].ty]))));

    for (const me of all) want(`no error on ${me.name}'s page`, !me.errs.length, me.errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

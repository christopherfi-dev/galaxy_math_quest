// Version 124.18 (server 0.4.4): seeing each other, step 1: classmates' own ships on the space map, through the real PHP server.
// [Source: Marc, 6 December: "Yes to having them see each other." The plan: proposals/GMQ_Seeing_Each_Other_Plan_v1_2026-12-06.md; the battle from space and the
//  places wait on Marc's answers, so they are not tested here.] Played as children on pretend iPads; made-up cadets only (Nova, Orbit, Lyra, Vega, and Nova B ... for the crowd).
//   1. the Desk switch off (as after the update): no 'near' calls at all, and the two pretend ships fly as before
//   2. on: Nova sees Orbit (same class) and never Lyra (another class); names and ship names come from the server, never the page
//   3. Orbit flies: Nova sees the ship move smoothly; tapped: "It is flying to Galaxy Numerix."; parked far: "Fly there to meet it."; landed: dim, "on Planet Voltara now"
//   4. typed: look at, look under, look behind, look in; "look" counts the ships; same galaxy: "right here"; busy in the belt: "busy now"
//   5. a page that sends another name, or a place not on the list, is refused or ignored
//   6. "reduce motion": a flying ship moves in steps; a hidden page stops calling and disappears; a closed game disappears within about 10 seconds
//   7. the Desk switch off again: the calls stop, the pretend ships are back
//   8. the preview (the game file with no server): no calls, no error, the pretend ships
//   9. crowds: 2, 6 and 16 classmates parked at one galaxy (and at Numerix's close view): every ship 44 px apart at least, inside the picture, clear of the child's own ship;
//      pictures at 1180 x 745, 820 x 1180 and 390 x 844 when a folder is given
// Run: node checks/near_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqnear-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9300 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(GAME, path.join(WEB, 'play.html')); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
function client() { let cookie = '', tok = ''; return async body => { const h = { 'Content-Type': 'application/json' }; if (cookie) h.Cookie = cookie; if (tok) h['X-GMQ-Session'] = tok;
  const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: h, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
  const j = await r.json().catch(() => ({ ok: false })); j.http = r.status; if (j.session) tok = j.session; return j; }; }
const T = client();
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); let CODE = '', CODE2 = ''; const all = [];
  async function page(w, h, opts) { const ctx = await browser.newContext(Object.assign({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }, opts || {})), p = await ctx.newPage(), errs = [], me = { p, ctx, errs, nearCalls: 0 };
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    p.on('request', r => { if (/"action":"near"/.test(r.postData() || '')) me.nearCalls++; });
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } catch (e) {} });
    all.push(me); return me; }
  async function iPad(name, w, h, code, opts) { const me = await page(w, h, opts); me.name = name; const p = me.p;
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', code); await p.fill('#ln', name); await p.fill('#lp', '2468'); await p.click('#try');
    await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    await p.evaluate(() => { skipIntro(); S.storyTold = true; S.cadetAsked = true; S.cadet = S.cadet || 2; S.pv = { 'Engine Core': { i: 1 }, Navigation: { i: 2 }, Shield: { i: 0 }, Weapons: { i: 3 }, Power: { i: 1 } }; save(); netPush(true); }); await sleep(700);
    return me; }
  /* into space, parked at a galaxy (the station's tasks are not what this test is about) */
  const toSpace = (me, g) => me.p.evaluate(g => { tidy(); closeToy(); delete S.vFirst; S.mode = 'space'; S.launched = true; S.ended = true; S.at = g; SP.x = GAL[g].x; SP.y = GAL[g].y; SP.to = null; SP.zoom = 0; save(); drawStatus(); }, g);
  const mates = me => me.p.evaluate(() => NEAR.mates.map(m => ({ id: m.id, cadet: m.cadet, ship: m.ship, where: m.where, g: m.g, to: m.to, place: m.place, busy: m.busy })));
  const until = async (me, fn, arg, ms) => { for (let t = 0; t < (ms || 12000) / 250; t++) { if (await me.p.evaluate(fn, arg)) return true; await sleep(250); } return false; };
  const last = me => me.p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
  const type = async (me, t) => { await me.p.fill('#cmd', t); await me.p.press('#cmd', 'Enter'); await sleep(150); return last(me); };
  const tapShip = async (me, who) => { const at = await me.p.evaluate(w => { const m = NEAR.mates.find(q => q.cadet === w), d = m && NEAR.drawn.find(o => o.id === m.id), r = cv.getBoundingClientRect(); return d ? [r.left + d.x, r.top + d.y] : null; }, who);
    if (!at) return '(not drawn)'; await me.p.mouse.click(at[0], at[1]); await sleep(200); return last(me); };
  const shot = async (me, n) => { if (OUT) { await sleep(400); await me.p.screenshot({ path: path.join(OUT, `near_${n}.png`) }); } };
  const crowd = []; let crowdOn = false;
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; CODE2 = (await T({ action: 't_new_class', name: 'Pretend 3D' })).code;
    const A = await iPad('Nova', 1180, 745, CODE), B = await iPad('Orbit', 820, 1180, CODE), C = await iPad('Lyra', 390, 844, CODE2);
    await B.p.evaluate(() => netCall({ action: 'ship_pick', name: 'Swift Comet' }));
    // ---- 1. the switch off
    for (const me of [A, B, C]) await toSpace(me, 'metrica');
    const c0 = A.nearCalls + B.nearCalls + C.nearCalls; await sleep(5000);
    want('the Desk switch is off after the update: no "near" calls at all', A.nearCalls + B.nearCalls + C.nearCalls === c0 && c0 === 0, A.nearCalls + B.nearCalls + C.nearCalls);
    want('off: the two pretend ships fly as before (none of the new ships)', await A.p.evaluate(() => !NEAR.live && !NEAR.drawn.length));
    const cl = await T({ action: 't_class', class: CODE }); want('the Desk reads the switch as off', cl.ok && cl.class.near === 'off', JSON.stringify(cl.class));
    // ---- 2. on
    await T({ action: 't_set', class: CODE, near: 'on' }); await T({ action: 't_set', class: CODE2, near: 'on' });
    for (const me of [A, B, C]) await me.p.evaluate(() => { save(); netPush(true); });
    want('a new class shows ship names only (the Desk\'s setting): the ship\'s name, and no cadet name', await until(A, () => NEAR.mates.some(m => m.ship === 'Swift Comet' && m.cadet === '')), JSON.stringify(await mates(A)));
    want('tapped: "The Swift Comet, a classmate\'s ship."', /^The Swift Comet, a classmate's ship\. It is right here, beside your ship\./.test(await A.p.evaluate(() => nearAbout(NEAR.mates[0]))), await A.p.evaluate(() => nearAbout(NEAR.mates[0])));
    await T({ action: 't_set', class: CODE, show: 'cadet' }); await T({ action: 't_set', class: CODE2, show: 'cadet' });      /* the rest: "Cadet Orbit", with the ship */
    want('Nova sees Cadet Orbit\'s ship, the Swift Comet, parked at Galaxy Metrica', await until(A, () => NEAR.mates.some(m => m.cadet === 'Cadet Orbit' && m.ship === 'Swift Comet' && m.where === 'galaxy' && m.g === 'metrica')), JSON.stringify(await mates(A)));
    want('Nova never sees Lyra (another class)', !(await mates(A)).some(m => /Lyra/.test(m.cadet)), JSON.stringify(await mates(A)));
    want('Lyra, alone in that class, sees no ships; "look" says so', (await mates(C)).length === 0 && /No classmates' ships are out now\./.test(await type(C, 'look')), await last(C));
    want('the part colours come from the saved game (green, light blue, red, gold, green)', await A.p.evaluate(() => JSON.stringify(NEAR.mates[0].tiers) === '[1,2,0,3,1]'), await A.p.evaluate(() => JSON.stringify(NEAR.mates[0].tiers)));
    want('the answer holds only ids, names, ship, colours, where, busy and "own ship or not" (as the battle room; nothing from a quest)', await A.p.evaluate(() => Object.keys(NEAR.mates[0]).sort().join(',') === 'busy,cadet,g,got,id,own,ship,tiers,where'), await A.p.evaluate(() => Object.keys(NEAR.mates[0]).sort().join(',')));
    want('same galaxy, not busy: "right here, beside your ship", and the desk asks "Battle Cadet Orbit?"', /^The Swift Comet, Cadet Orbit's ship\. It is right here, beside your ship\.$/.test(await tapShip(A, 'Cadet Orbit')) && /Battle Cadet Orbit\?/.test(await A.p.evaluate(() => $('toy').innerText)), await last(A));
    await shot(A, '1_two_ipad'); await A.p.click('#nearnot'); await sleep(200);
    // ---- 3. Orbit flies
    await B.p.evaluate(() => flyTo('numerix', say));
    want('Nova sees Orbit flying from Metrica to Numerix', await until(A, () => NEAR.mates.some(m => m.cadet === 'Cadet Orbit' && m.where === 'fly' && m.to === 'numerix')), JSON.stringify(await mates(A)));
    const pos = []; for (let i = 0; i < 4; i++) { pos.push(await A.p.evaluate(() => { const m = NEAR.mates.find(q => q.cadet === 'Cadet Orbit'), d = m && NEAR.drawn.find(o => o.id === m.id); return d ? Math.round(d.x) + ',' + Math.round(d.y) : ''; })); await sleep(300); }
    want('the flying ship moves between updates (smooth)', new Set(pos).size >= 3, pos.join(' | '));
    want('tapped while flying: "It is flying to Galaxy Numerix."', /^The Swift Comet, Cadet Orbit's ship\. It is flying to Galaxy Numerix\.$/.test(await tapShip(A, 'Cadet Orbit')), await last(A));
    await shot(A, '2_flying_ipad');
    await B.p.waitForFunction(() => S.at === 'numerix', null, { timeout: 15000 });
    want('parked far away: "It is at Galaxy Numerix. Fly there to meet it."', await until(A, () => NEAR.mates.some(m => m.where === 'galaxy' && m.g === 'numerix')) && /It is at Galaxy Numerix\. Fly there to meet it\.$/.test(await tapShip(A, 'Cadet Orbit')), await last(A));
    await B.p.evaluate(() => land()); await sleep(300);
    want('Orbit lands on Voltara: Nova sees the ship dim, parked by Numerix', await until(A, () => NEAR.mates.some(m => m.where === 'place' && m.place === 'planet' && m.g === 'numerix')), JSON.stringify(await mates(A)));
    want('tapped: "Cadet Orbit is on Planet Voltara now."', /^The Swift Comet, Cadet Orbit's ship\. It is parked by Galaxy Numerix\. Cadet Orbit is on Planet Voltara now\.$/.test(await tapShip(A, 'Cadet Orbit')), await last(A));
    // ---- 4. typed
    want('"look at orbit"', /Cadet Orbit is on Planet Voltara now\./.test(await type(A, 'look at orbit')), await last(A));
    want('"look under the swift comet"', /^You look under the Swift Comet\. There is nothing under it but stars, far away\.$/.test(await type(A, 'look under the swift comet')), await last(A));
    want('"look behind orbit"', /^Behind the Swift Comet, its engine is cool and quiet\.$/.test(await type(A, 'look behind orbit')), await last(A));
    want('"look in orbit\'s ship"', /^You peek in a window of the Swift Comet\. Nobody is on board\. Cadet Orbit is on Planet Voltara\.$/.test(await type(A, "look in orbit's ship")), await last(A));
    want('"look": the galaxies, and one classmate\'s ship out in space', /^Space\. Five galaxies glow around the station\. One classmate's ship is out in space\.$/.test(await type(A, 'look')), await last(A));
    want('"look at the ships"', /One classmate's ship is out in space\. Tap a ship to see whose it is\./.test(await type(A, 'look at the ships')), await last(A));
    await shot(A, '3_dim_ipad');
    await toSpace(B, 'metrica'); await B.p.evaluate(() => actSpace('practice belt', say));
    want('Orbit in the asteroid belt at Metrica: "busy now"', await until(A, () => NEAR.mates.some(m => m.g === 'metrica' && m.busy && m.where === 'galaxy')) && /It is right here, but Cadet Orbit is busy now\.$/.test(await tapShip(A, 'Cadet Orbit')), await last(A));
    await B.p.evaluate(() => { tidy(); closeToy(); widget = null; });
    // ---- 5. a page cannot claim a name, or a place not on the list
    const sp = await B.p.evaluate(() => netCall({ action: 'near', where: 'galaxy', g: 'metrica', cadet: 'Cadet Vega', ship: 'Fake Ship', name: 'Vega' }));
    await sleep(2500); want('a page that sends another name: the server keeps its own ("Cadet Orbit", "Swift Comet")', sp.ok && (await mates(A)).some(m => m.cadet === 'Cadet Orbit' && m.ship === 'Swift Comet') && !(await mates(A)).some(m => /Vega|Fake/.test(m.cadet + m.ship)), JSON.stringify(await mates(A)));
    const r1 = await B.p.evaluate(() => netCall({ action: 'near', where: 'galaxy', g: 'mars' })), r2 = await B.p.evaluate(() => netCall({ action: 'near', where: 'fly', from: 'metrica', to: 'metrica', part: .5 })), r3 = await B.p.evaluate(() => netCall({ action: 'near', where: 'place', g: 'numerix', place: '<b>hi</b>' }));
    want('a galaxy, a flight or a place not on the list is refused', [r1, r2, r3].every(r => !r.ok && r.http === 400), JSON.stringify([r1, r2, r3]));
    const anon = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'near', where: 'galaxy', g: 'metrica' }) });
    want('no log-in: refused', anon.status === 401, anon.status);
    // ---- 6. reduce motion; hidden; closed
    const D = await iPad('Vega', 820, 1180, CODE, { reducedMotion: 'reduce' }); await toSpace(D, 'metrica'); await D.p.evaluate(() => { save(); netPush(true); });
    await toSpace(B, 'metrica'); await B.p.evaluate(() => flyTo('geometrica', say));
    await until(D, () => NEAR.mates.some(m => m.cadet === 'Cadet Orbit' && m.where === 'fly'));
    const st = []; for (let i = 0; i < 8; i++) { st.push(await D.p.evaluate(() => { const m = NEAR.mates.find(q => q.cadet === 'Cadet Orbit'), d = m && NEAR.drawn.find(o => o.id === m.id); return d ? Math.round(d.x) + ',' + Math.round(d.y) : ''; })); await sleep(200); }
    want('"reduce motion": the flying ship moves only in steps (at most 2 places in 1.6 s)', new Set(st).size <= 2, st.join(' | '));
    await B.p.waitForFunction(() => S.at === 'geometrica', null, { timeout: 15000 }).catch(() => {});
    const before = D.nearCalls; await D.p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await sleep(300); const atHide = D.nearCalls; await sleep(4500);
    want('a hidden page stops asking (one "gone" call, then none)', D.nearCalls - before <= 1 && D.nearCalls === atHide, `${before} ${atHide} ${D.nearCalls}`);
    want('and disappears from classmates at once', await until(A, () => !NEAR.mates.some(m => m.cadet === 'Cadet Vega'), null, 5000), JSON.stringify(await mates(A)));
    await D.p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
    want('shown again: back on classmates\' maps', await until(A, () => NEAR.mates.some(m => m.cadet === 'Cadet Vega'), null, 8000));
    const t0 = Date.now(); await B.ctx.close(); all.splice(all.indexOf(B), 1);
    const goneOk = await until(A, () => !NEAR.mates.some(m => m.cadet === 'Cadet Orbit'), null, 16000);
    want(`a closed game disappears within about 10 seconds (${Math.round((Date.now() - t0) / 1000)} s)`, goneOk && Date.now() - t0 < 15000, JSON.stringify(await mates(A)));
    await D.ctx.close(); all.splice(all.indexOf(D), 1);
    // ---- 7. off again
    await T({ action: 't_set', class: CODE, near: 'off' }); await A.p.evaluate(() => { save(); netPush(true); }); await sleep(1500);
    const a0 = A.nearCalls; await sleep(5000);
    want('the Desk turns it off: Nova\'s iPad stops asking, and the pretend ships are back', A.nearCalls === a0 && await A.p.evaluate(() => !NEAR.on && !NEAR.live), `${a0} ${A.nearCalls}`);
    // ---- 8. the preview: the game file with no server
    const P = await page(390, 844); await P.p.goto('file://' + GAME); await P.p.waitForFunction(() => typeof S !== 'undefined' && typeof NEAR !== 'undefined', null, { timeout: 10000 });
    await P.p.evaluate(() => { try { skipIntro(); } catch (e) {} S.storyTold = true; S.cadetAsked = true; S.cadet = 1; }); await toSpace(P, 'metrica'); await sleep(4000);
    want('the preview (no server): no calls, nothing new, no error', P.nearCalls === 0 && await P.p.evaluate(() => !NEAR.on && !NEAR.live && !NEAR.drawn.length) && !P.errs.length, `${P.nearCalls} ${P.errs.join(' | ')}`);
    await shot(P, '0_preview_phone');
    // ---- 9. crowds
    await T({ action: 't_set', class: CODE, near: 'on' }); await A.p.evaluate(() => { save(); netPush(true); });
    const NAMES = [' B', ' C', ' D', ' E'].flatMap(x => ['Nova', 'Orbit', 'Lyra', 'Vega'].map(n => n + x)), SHIPS = ['Swift Nebula', 'Brave Rocket', 'Bright Meteor', 'Bold Pulsar', 'Calm Quasar', 'Clever Planet', 'Cosmic Moon', 'Daring Aurora', 'Eager Eclipse', 'Gentle Asteroid', 'Glad Satellite', 'Glowing Lander', 'Golden Rover', 'Grand Orbiter', 'Happy Nebula', 'Hopeful Rocket'];      /* from the server's own list of ship names */
    for (let i = 0; i < 16; i++) { const c = client(); await c({ action: 'join', class: CODE, name: NAMES[i], pin: '2468' }); await c({ action: 'ship_pick', name: SHIPS[i] });
      await c({ action: 'save', state: { pv: { 'Engine Core': { i: i % 4 }, Navigation: { i: (i + 1) % 4 }, Shield: { i: (i + 2) % 4 }, Weapons: { i: (i + 3) % 4 }, Power: { i: i % 4 } } }, rev: 0, caps: ['rev', 'cards'] }); crowd.push({ c, g: 'metrica', on: false }); }
    crowdOn = true; (async () => { while (crowdOn) { await Promise.all(crowd.filter(k => k.on).map(k => k.c(Object.assign({ action: 'near' }, k.fly ? { where: 'fly', from: 'station', to: 'databa', part: k.fly } : { where: k.place ? 'place' : 'galaxy', g: k.g, place: k.place })))); await sleep(1500); } })();
    const checkLayout = async (label, g) => { const r = await A.p.evaluate(() => { const own = SP.zoom > .6 ? [vw * .17, vh * .76] : [SP.x * vw, SP.y * vh], d = NEAR.drawn; let minGap = 1e9, out = 0, onOwn = 0;
        d.forEach((a, i) => { const hw = a.chip ? 42 : 18; if (a.x < hw || a.y < 18 || a.x > vw - hw || a.y > vh - 18) out++; if (Math.hypot(a.x - own[0], a.y - own[1]) < 40) onOwn++; d.forEach((b, j) => { if (j > i) minGap = Math.min(minGap, Math.hypot(a.x - b.x, a.y - b.y)); }); });
        const R = Math.min(vw, vh) * .135, far = d.filter(o => { const m = o.chip ? null : NEAR.mates.find(q => q.id === o.id), g = o.chip || (m && m.where !== 'fly' ? m.g : null); return g && SP.zoom < .6 && Math.hypot(o.x - GAL[g].x * vw, o.y - GAL[g].y * vh) > R * 3.05; }).length;
        const ships = d.filter(o => !o.chip).length, inChips = d.filter(o => o.chip).reduce((a, o) => a + o.ids.length, 0), chip = d.find(o => o.chip);
        return { ships, inChips, mates: NEAR.mates.length, minGap: Math.round(minGap), out, onOwn, far, chipWords: chip ? nearChipWords(chip) : '' }; });
      want(`${label}: every ship drawn (${r.ships}) or named on a "+N ships" sign (${r.inChips}), 44 px apart at least, inside the picture, by its galaxy, clear of Nova's own ship`, r.ships + r.inChips === r.mates && r.minGap >= 44 && !r.out && !r.onOwn && !r.far, JSON.stringify(r));
      if (r.inChips) want(`${label}: the sign names the ships: "${r.chipWords.slice(0, 90)}..."`, new RegExp('^' + r.inChips + ' more ships are parked by Galaxy \\w+: the \\w+ \\w+ \\(Cadet ').test(r.chipWords), r.chipWords); };
    const sizes = [[1180, 745, 'ipad'], [820, 1180, 'upright'], [390, 844, 'phone']];
    for (const n of [2, 6, 16]) { crowd.forEach((k, i) => { k.on = i < n; k.g = 'metrica'; k.place = i % 5 === 4 ? 'xylo' : null; k.fly = n === 6 && i === 5 ? .4 : 0; });
      await toSpace(A, 'metrica'); await until(A, n => NEAR.mates.length === n, n, 8000);
      for (const [w, h, nm] of sizes) { await A.p.setViewportSize({ width: w, height: h }); await sleep(700); await checkLayout(`${n} classmates at ${w} x ${h}`); await shot(A, `4_crowd${n}_${nm}`); } }
    crowd.forEach(k => { k.g = 'numerix'; k.place = null; k.fly = 0; }); await A.p.evaluate(() => { tidy(); S.at = 'numerix'; SP.x = GAL.numerix.x; SP.y = GAL.numerix.y; SP.to = null; SP.zoom = 1; save(); });
    await until(A, () => NEAR.mates.filter(m => m.g === 'numerix').length === 16, null, 8000);
    for (const [w, h, nm] of sizes) { await A.p.setViewportSize({ width: w, height: h }); await sleep(700); await checkLayout(`16 at Numerix's close view at ${w} x ${h}`); await shot(A, `5_numerix16_${nm}`); }
    want('the close view: the trade beacon and the planet still answer a tap', await A.p.evaluate(() => { let got = ''; const sv = say; say = t => { got += t; }; try { const r = cv.getBoundingClientRect(); tapSpace({ clientX: r.left + vw * .56, clientY: r.top + vh * .5 }); } finally { say = sv; } return /Voltara|land/i.test(got) || S.mode === 'planet'; }));
    crowdOn = false;
    for (const me of all) want(`no error on ${me.name || 'the preview'}'s page`, !me.errs.length, me.errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { crowdOn = false; await browser.close(); srv.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

// Version 124.9 with server 0.4.3 (5 December): live battles that end, played as children on three iPads through the real PHP server.
// [Source: Marc, 5 December: "one player leaves, the other player cannot start another battle with someone else because it says they are still in a
//  battle ... they come out and they go back in and then it says now your battle's ended."] The server side is checks/live_end_test.js; this is the game.
//   A. Nova's iPad goes off mid-battle (no Leave). Orbit plays to the end against the computer, opens the battle room, and invites Lyra: it works.
//   G. Orbit and Lyra battle; Orbit taps Leave but the Leave never reaches the server (Wi-Fi). In the battle room Orbit is told the truth,
//      "You are still in a battle with Cadet Lyra.", with "Back to my battle" (it opens the battle) and "Leave the battle".
//   F. Nova's iPad comes back after the battle ended: one clear sentence, "Your battle with Cadet Orbit ended while you were away.", not
//      "Your live battle is still going." and not an error; after a reload, not again.
//   Job 2. Vega finishes the 15th task and walks straight into the room: the room's first answer knows Vega's ship is ready.
//   Job 3. Vega taps Nova (no ship yet): "Friendly battle" is offered, with who flies what (Marc, 5 December).
//   Pictures (iPad sideways, iPad upright, phone) when a folder is given. Made-up cadets only (Nova, Orbit, Lyra, Vega).
// Run: node checks/live_end_game_test.js [folder for screenshots]     (about 2 minutes)
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqendg-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9100 + Math.floor(Math.random() * 190), URL = `http://127.0.0.1:${PORT}`;
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), path.join(WEB, 'play.html'));
fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => ''], 'live_seconds' => 12, 'live_away' => 3, 'live_gone' => 8];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); let CODE = '';
  async function iPad(name, w, h, setup) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } catch (e) {} });
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', CODE); await p.fill('#ln', name); await p.fill('#lp', '2468'); await p.click('#try');
    await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    await p.evaluate(s => { skipIntro(); S.storyTold = true; if (s) Object.assign(S, JSON.parse(s)); save(); netPush(true); }, setup ? JSON.stringify(setup) : ''); await sleep(700);
    const me = { name, p, ctx, errs, fr: p.frameLocator('#gmqbattle iframe') };
    me.inner = async fn => { const f = p.frames().find(x => x !== p.mainFrame() && /srcdoc/.test(x.url())); return f ? f.evaluate(fn) : null; };
    return me;
  }
  const toRoom = async me => { await me.p.evaluate(() => { tidy(); S.mode = 'station'; S.room = 'launch'; S.x = 32; S.y = 3; P.x = S.x; P.y = S.y; if (S.seen.indexOf('launch') < 0) S.seen.push('launch'); snap = true; save(); });
    await me.p.fill('#cmd', 'use screen'); await me.p.press('#cmd', 'Enter'); await me.p.waitForSelector('#trylive', { timeout: 15000 }); await me.p.click('#trylive'); await me.p.waitForFunction(() => widget && widget.kind === 'liveroom'); };
  const desk = me => me.p.evaluate(() => $('toy').hidden ? '' : $('toy').innerText.replace(/\s+/g, ' '));
  const pic = me => me.p.evaluate(() => { const sv = $('stageview'); return sv.hidden ? '' : sv.textContent.replace(/\s+/g, ' '); });
  const waitDesk = async (me, re, ms) => { for (let t = 0; t < (ms || 12000) / 200; t++) { if (re.test(await desk(me))) return true; await sleep(200); } return false; };
  const tapMate = async (me, cadet) => { const g = me.p.locator('#stageview [data-mate]').filter({ hasText: cadet }); await g.first().click(); };
  const last = me => me.p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
  const shot = async (me, n) => { if (OUT) { await sleep(300); await me.p.screenshot({ path: path.join(OUT, `liveend_${n}.png`) }); } };
  /* one child's taps in a battle: the start, a card, a choice (the computer's clever pick, as a quick child) */
  async function child(me) { const s = await me.inner(() => { const U = GMQB.U, LV = GMQB.LV; if (!U.S || !LV || !LV.begun) return 'start'; if (U.S.over) return 'over'; if (U.anim) return 'busy'; if (U.phase === 'pick') return 'pick'; if (U.req && LV.done) return 'choose'; return 'wait'; }).catch(() => 'busy');
    if (s === 'start') await me.fr.locator('#ogo').click({ timeout: 2000 }).catch(() => {});
    else if (s === 'pick') { const k = await me.fr.locator('.hc.mine').count(); if (k) { await me.fr.locator('.hc.mine').nth(Math.floor(Math.random() * k)).click({ timeout: 2000 }).catch(() => {}); await me.fr.locator('#playit').click({ timeout: 2000 }).catch(() => {}); } }
    else if (s === 'choose') await me.inner(() => { const U = GMQB.U, T = JSON.parse(JSON.stringify(U.S)); T.opts.cpu = 'clever'; const ch = GMQB.B.cpuChoose(T, U.req); if (GMQB.LV.done) GMQB.LV.done(ch); });
    return s; }
  const isOpen = me => me.p.evaluate(() => GMQBattleOwn.isOpen()).catch(() => false);
  const nMoves = me => me.inner(() => GMQB.U.S ? GMQB.U.S.lv.n : 0).catch(() => 0);
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const A = await iPad('Nova', 1180, 745), B = await iPad('Orbit', 820, 1180), L = await iPad('Lyra', 390, 844);
    // ---- A. Nova's iPad goes off; Orbit plays on and finishes
    await toRoom(A); await toRoom(B); await A.p.waitForFunction(() => /Cadet Orbit/.test($('stageview').textContent), null, { timeout: 12000 }).catch(() => {});
    await tapMate(A, 'Cadet Orbit'); await A.p.click('#liveinv'); await waitDesk(B, /invites you/); await B.p.click('#liveyes');
    await A.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {}); await B.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    want('A: Nova and Orbit are in a battle', await isOpen(A) && await isOpen(B));
    for (let t = 0; t < 600 && (await nMoves(B)) < 3; t++) { await child(A); await child(B); await sleep(60); }
    await A.ctx.close();                                                   // Nova's iPad goes off: no Leave
    for (let t = 0; t < 4000 && await isOpen(B); t++) { const s = await child(B); if (s === 'over') await B.fr.locator('#goback').click({ timeout: 1500 }).catch(() => {}); await sleep(50); }
    want('A: Orbit finishes the battle alone and is back in the Launch Bay', !(await isOpen(B)), await last(B));
    await toRoom(B); await toRoom(L); await B.p.waitForFunction(() => /Cadet Lyra/.test($('stageview').textContent), null, { timeout: 12000 }).catch(() => {});
    want('A: in the room Orbit sees Lyra, free (no "in a battle")', /Cadet Lyra/.test(await pic(B)) && !/in a battle/.test(await pic(B)), await pic(B));
    await tapMate(B, 'Cadet Lyra'); await B.p.click('#liveinv').catch(() => {});
    want('A: Orbit invites Lyra within seconds, and it works (not "You are in a battle already.")', await waitDesk(B, /You invited Cadet Lyra to a practice battle/) && !/in a battle already/.test(await desk(B)), await desk(B));
    await shot(B, '1_invite_after_upright');
    // ---- G. a Leave that never reaches the server
    await waitDesk(L, /invites you/); await L.p.click('#liveyes');
    await B.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {}); await L.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    want('G: Orbit and Lyra are in a battle', await isOpen(B) && await isOpen(L));
    for (let t = 0; t < 600 && (await nMoves(B)) < 2; t++) { await child(B); await child(L); await sleep(60); }
    const drop = route => { const b = route.request().postData() || ''; if (/"live_leave"/.test(b)) return route.abort(); return route.continue(); };
    await B.p.route('**/gmq-world-api.php', drop); await B.fr.locator('#bnew').click(); await sleep(800); await B.p.unroute('**/gmq-world-api.php', drop);
    await toRoom(B);
    want('G: the room tells Orbit the truth: "You are still in a battle with Cadet Lyra." with "Back to my battle" and "Leave the battle"', await waitDesk(B, /You are still in a battle with Cadet Lyra\..*Back to my battle.*Leave the battle/), await desk(B));
    want('G: and offers no invite while so', !(await B.p.$('#liveinv')) && !/Tap a classmate/.test(await desk(B)), await desk(B));
    await shot(B, '2_still_upright');
    await B.p.click('#liveback'); await B.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    want('G: "Back to my battle" opens the battle again', await isOpen(B));
    for (let t = 0; t < 200 && (await child(B)) === 'start'; t++) { await child(L); await sleep(80); }      // the child taps Start on the battle's first screen
    await B.fr.locator('#bnew').click(); await sleep(800);
    want('G: Orbit leaves (heard this time): "You leave the battle. The computer flies your ship against Cadet Lyra."', /You leave the battle\. The computer flies your ship against Cadet Lyra\./.test(await last(B)), await last(B));
    await toRoom(B); await sleep(2500);
    want('G: Orbit, who left, is free at once: no "still in a battle", and the classmates can be chosen', !/still in a battle|in a battle already/.test(await desk(B)), await desk(B));
    // ---- F. Nova's iPad comes back
    await sleep(9000);                                                      // longer than live_gone (8 s): both of Nova's old battle's seats are long gone anyway
    const N2 = await iPad('Nova', 1180, 745); await sleep(2500);
    const told = await N2.p.evaluate(() => lines.map(l => l.text).filter(t => /ended while you were away/.test(t)));
    want('F: Nova comes back: one clear sentence, "Your battle with Cadet Orbit ended while you were away." and who won', told.length === 1 && /^Your battle with Cadet Orbit ended while you were away\. (Cadet Orbit won\.|The computer flew your ship, and your ship won\.|Nobody won\.)$/.test(told[0]), told);
    want('F: it is the newest line in the words strip (no tip after it)', /ended while you were away/.test(await N2.p.evaluate(() => lines.slice(-3).map(l => l.text).join(' | '))), await N2.p.evaluate(() => lines.slice(-3).map(l => l.text).join(' | ')));
    want('F: not "Your live battle is still going." and no error', !/still going|cannot open|has ended/.test(await desk(N2) + await last(N2)) && !(await N2.p.evaluate(() => widget && widget.kind === 'liveback')), (await desk(N2)) + ' | ' + (await last(N2)));
    await shot(N2, '3_back_ipad');
    await N2.p.reload(); await N2.p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 }); await sleep(2500);
    want('F: after a reload, the sentence does not come again', !(await N2.p.evaluate(() => lines.some(l => /ended while you were away/.test(l.text)))));
    await toRoom(N2); await sleep(2500);
    want('F: Nova\'s room: no battle to go back to, and the classmates can be chosen', !/still in a battle|still going/.test(await desk(N2)) && /Tap a classmate|Nobody else/.test(await desk(N2) + await pic(N2)), await desk(N2));
    await shot(N2, '4_room_ipad'); await shot(L, '5_lyra_phone');
    // ---- Job 2 (Marc, 5 December: "it says it is not ready to let them use their own cards"): Vega finishes the 15th task and walks straight into
    //      the battle room. The room's first answer must judge Vega's ship from the newest save, and the words must say whose ship is not ready.
    const V = await iPad('Vega', 390, 844);
    await V.p.evaluate(() => { TASKS.forEach(t => { S.done[t[0]] = true; }); syncParts(); save(); });
    await V.p.evaluate(() => { tidy(); S.mode = 'station'; S.room = 'launch'; S.x = 32; S.y = 3; P.x = S.x; P.y = S.y; if (S.seen.indexOf('launch') < 0) S.seen.push('launch'); snap = true; save(); liveRoom(); });
    await V.p.waitForFunction(() => LIVE.last && LIVE.last.me, null, { timeout: 12000 }).catch(() => {});
    want('Job 2: the room\'s first answer already knows Vega\'s ship is ready (the room waits for the save)', await V.p.evaluate(() => !!(LIVE.last && LIVE.last.me && LIVE.last.me.own)), await V.p.evaluate(() => JSON.stringify(LIVE.last && LIVE.last.me)));
    await V.p.waitForFunction(() => /Cadet Nova/.test($('stageview').textContent), null, { timeout: 12000 }).catch(() => {}); await tapMate(V, 'Cadet Nova');
    want('Job 3: Vega (her own ship) taps Nova (none yet): "Friendly battle" is offered, and says who flies what', await waitDesk(V, /Friendly battle You fly your own ship\. Cadet Nova flies the station's practice ship\. Nothing is won or lost\./) && !!(await V.p.$('#liveinvfr')), await desk(V));
    await shot(V, '6_notready_phone');
    for (const me of [B, L, N2, V]) want(`no error on ${me.name}'s page`, !me.errs.length, me.errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

// [Main thread, 3 December] THE SAME TEST, CROSS-SITE: the class link's way (Marc's choice A, game 124.4, server 0.4.2).
// The game is served from one site (http://localhost:A, as GitHub Pages), with <meta name="gmq-api"> pointing at the server on another
// (http://127.0.0.1:B), whose config.php has 'allow_origin' set, as step 7 of docs/teacher/server-update.html does. Everything else is
// live_room_test.js unchanged (made by script from it). Made-up cadets only. Run: node checks/live_room_cross_site_test.js [folder for screenshots]
// Version 112: the battle room at the Launch Bay, played as children on two (and three) iPads, through the real PHP server (engines/gmq-world/server, 0.4.0 or later).
// [Source: Marc, 29 November, decision 1: live battles go, the practice deck first; 1 minute to choose; a child who leaves: the computer flies their ship;
//  a live battle uses one battle from the same count. Decision 3: in class, "Cadet Mia (Swift Comet)".]
// [friendly, 30 November] the room now offers two kinds (Practice battle, Friendly battle); these made-up cadets have no ship of their own, so only Practice shows.
// The game here does its own polling and carries the moves (the wiring note, section 15). This test only taps, as a child would:
//   1. both open the room from the training screen: each sees the other in the picture as "Cadet ..." with the ship name; battles left on the desk
//   2. wrong taps: Invite before choosing (no button), a classmate tapped twice; a no thanks ("Cadet Orbit said no thanks.")
//   3. an invite, a yes: the battle opens on both iPads; played to the end; both told who won; one log line each; the server closes it as over
//   4. a second battle: one child reloads in the middle (the game offers "Back to my battle", and it goes on); then the other leaves: the computer flies their ship
//   5. a child with 0 battles left: their room says so and what earns the next; a classmate's invite to them is refused kindly
//   6. pictures of the room at 1180 x 745, 820 x 1180 and a phone (390 x 844), when a folder is given
// Made-up cadets only. Run: node checks/live_room_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqroom-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9300 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`, PA = PORT + 400, PAGEURL = `http://localhost:${PA}`, PAGE = path.join(TMP, 'page');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.mkdirSync(PAGE); { const g = fs.readFileSync(process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), 'utf8').replace(/\n?<meta name="gmq-api"[^>]*>/, ''); const i = g.indexOf('</title>') + 8;
  fs.writeFileSync(path.join(PAGE, 'index.html'), g.slice(0, i) + `\n<meta name="gmq-api" content="${URL}/api/gmq-world-api.php">` + g.slice(i)); }
fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => ''], 'live_seconds' => 12, 'allow_origin' => ${JSON.stringify(PAGEURL)}];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const srvA = spawn('php', ['-S', `localhost:${PA}`, '-t', PAGE], { stdio: 'ignore' }); await sleep(600); const browser = await chromium.launch(); let CODE = '';
  async function iPad(name, w, h, setup) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } catch (e) {} });
    await p.goto(PAGEURL + '/index.html'); if (!/^http:\/\/localhost/.test(p.url())) errs.push('not the other site'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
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
  const shot = async (me, n) => { if (OUT) { await sleep(300); await me.p.screenshot({ path: path.join(OUT, `roomxs_${n}.png`) }); } };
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
    const A = await iPad('Nova', 1180, 745), B = await iPad('Orbit', 820, 1180);
    await B.p.evaluate(() => netCall({ action: 'ship_pick', name: 'Swift Comet' }));
    const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), 'utf8')).version;
    want('the game\'s piece and the server\'s cards.json carry the same card-list version (' + v + ')', (await A.p.evaluate(() => GMQBattleOwn.cardList().version)) === v);
    // ---- 1. the room
    await toRoom(A); await toRoom(B);
    await A.p.waitForFunction(() => /Cadet Orbit/.test($('stageview').textContent), null, { timeout: 12000 }).catch(() => {});
    want('A sees "Cadet Orbit" with the ship name "Swift Comet" in the picture', /Cadet Orbit\s*Swift Comet/.test(await pic(A)), await pic(A));
    want('B sees "Cadet Nova" in the picture', /Cadet Nova/.test(await pic(B)), await pic(B));
    want('the desk says the battles left and the rule (1 minute; the computer flies a ship that is left)', /You have 3 battles left\./.test(await desk(A)) && /1 minute to choose\. If one of you leaves, the computer flies that ship\./.test(await desk(A)), await desk(A));
    want('the classmates are in the picture area, not on the desk', !(await A.p.evaluate(() => !!document.querySelector('#toy [data-mate]'))) && await A.p.evaluate(() => !!document.querySelector('#stageview [data-mate]')));
    // ---- 2. wrong taps, and a no thanks
    want('before a classmate is chosen there is no Invite button, and the desk says to tap one', !(await A.p.$('#liveinv')) && /Tap a classmate in the picture to choose them\./.test(await desk(A)));
    await shot(A, '1_room_ipad'); await shot(B, '1_room_upright');
    await tapMate(A, 'Cadet Orbit'); await tapMate(A, 'Cadet Orbit');
    want('a tap on a classmate chooses them (twice is the same as once)', /Invite Cadet Orbit \(Swift Comet\) to a battle\. Which kind\? Practice battle You both fly the practice deck/.test(await desk(A)) && !!(await A.p.$('#liveinv')), await desk(A));
    await shot(A, '2_chosen_ipad');
    await A.p.click('#liveinv'); await A.p.click('#liveinv').catch(() => {});
    want('A: "You invited Cadet Orbit. Waiting for an answer…" with the seconds', await waitDesk(A, /You invited Cadet Orbit \(Swift Comet\) to a practice battle\. Waiting for an answer… \(\d+ seconds\)/), await desk(A));
    want('B: "Cadet Nova invites you to a practice battle." Yes / No thanks', await waitDesk(B, /Cadet Nova invites you to a practice battle\. \(\d+ seconds\) You both fly the practice deck and the practice ship: the same 20 cards and the same five parts\. Yes No thanks/), await desk(B));
    await shot(B, '3_invited_upright');
    await B.p.click('#liveno');
    want('A is told "Cadet Orbit said no thanks."', await waitDesk(A, /Cadet Orbit said no thanks\./), await desk(A));
    // ---- 3. a whole battle
    await tapMate(A, 'Cadet Orbit'); await A.p.click('#liveinv'); await waitDesk(B, /invites you/); await B.p.click('#liveyes');
    await A.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {}); await B.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    want('a yes opens the battle on both iPads', await isOpen(A) && await isOpen(B));
    await A.fr.locator('#ownsetup.open').waitFor({ timeout: 15000 }).catch(() => {});
    want('the first screen names the classmate ("A live battle with Cadet Orbit")', (await A.fr.locator('#otitle').textContent().catch(() => '')) === 'A live battle with Cadet Orbit', await A.fr.locator('#otitle').textContent().catch(() => ''));
    await shot(A, '4_battle_ipad');
    /* [124.7] the very first move (Marc's class, 3 December: "All of his cards were grayed out on the very first start"): both tap Start; the child who
       goes first can choose a card within 2 s, their hand not grey, "You go first". Before, move 0 counted as already sent, and the computer chose it after 60 s. */
    await A.fr.locator('#ogo').click({ timeout: 5000 }).catch(() => {}); await B.fr.locator('#ogo').click({ timeout: 5000 }).catch(() => {}); const t0 = Date.now(); let lead = null, both = null;
    for (let i = 0; i < 40 && !lead; i++) { both = await Promise.all([A, B].map(me => me.inner(() => { const U = GMQB.U, LV = GMQB.LV, w = U.S && LV && LV.begun ? GMQB.B.liveWait(U.S) : null; if (!w) return null;
        return { lead: w.seat === GMQB.own.live.seat, n: w.n, phase: U.phase, dim: document.querySelectorAll('.hc.mine.dim').length, mine: document.querySelectorAll('.hc.mine').length, msg: ((document.getElementById('msg') || {}).textContent || '').slice(0, 80) }; }).catch(() => null)));
      const L = both.find(x => x && x.lead); if (L && L.phase === 'pick') lead = L; else await sleep(100); }
    want('the first move: the child who goes first can choose a card within 2 s (hand not grey, "You go first")', !!lead && Date.now() - t0 < 2500 && lead.n === 0 && lead.dim === 0 && lead.mine > 0 && /You go first/.test(lead.msg), both);
    const cpu = {};
    for (let t = 0; t < 8000 && (await isOpen(A) || await isOpen(B)); t++) {      /* [5 December] practice battles are longer at 5 AP a part */
      const sa = await child(A), sb = await child(B);
      for (const [k, me, st] of [['A', A, sa], ['B', B, sb]]) if (st === 'over' && !cpu[k]) cpu[k] = await me.inner(() => GMQB.U.S.lv.cpu.slice()).catch(() => null);
      if (sa === 'over') await A.fr.locator('#goback').click({ timeout: 1500 }).catch(() => {}); if (sb === 'over') await B.fr.locator('#goback').click({ timeout: 1500 }).catch(() => {});
      await sleep(60); }
    want('the battle ends and both are back in the Launch Bay', !(await isOpen(A)) && !(await isOpen(B)));
    want('nobody left the battle, so the computer chose nothing (S.lv.cpu is [0,0] on both iPads)', JSON.stringify(cpu.A) === '[0,0]' && JSON.stringify(cpu.B) === '[0,0]', cpu);
    const la = await last(A), lb = await last(B);
    want('each is told who won', /You are back in the Launch Bay\. (You won the battle with Cadet Orbit!|Cadet Orbit won this battle\. You flew well\.|Nobody won the battle with Cadet Orbit\.)/.test(la) && /You are back in the Launch Bay\. (You won the battle with Cadet Nova!|Cadet Nova won this battle\. You flew well\.|Nobody won the battle with Cadet Nova\.)/.test(lb), la + ' | ' + lb);
    want('one log line each, "Practice battle" (not counted as a job)', (await A.p.evaluate(() => S.log.filter(l => l.what === 'Practice battle' && /live battle/.test(l.skill)).length)) === 1 && (await B.p.evaluate(() => S.log.filter(l => l.what === 'Practice battle' && /live battle/.test(l.skill)).length)) === 1);
    const desk1 = await T({ action: 't_live', class: CODE }); const row1 = (desk1.live || [])[0] || {};
    want('the server closed it as over (both reported the same winner)', row1.status === 'over', JSON.stringify(row1).slice(0, 300));
    // ---- 4. reload, then leave
    await toRoom(A); await toRoom(B); await A.p.waitForFunction(() => /Cadet Orbit/.test($('stageview').textContent), null, { timeout: 12000 }).catch(() => {});
    want('after one battle: 2 battles left', /You have 2 battles left\./.test(await desk(A)), await desk(A));
    await tapMate(A, 'Cadet Orbit'); await A.p.click('#liveinv'); await waitDesk(B, /invites you/); await B.p.click('#liveyes');
    await A.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    for (let t = 0; t < 600 && (await nMoves(A)) < 4; t++) { await child(A); await child(B); await sleep(60); }
    await B.p.reload(); await B.p.waitForFunction(() => widget && widget.kind === 'liveback', null, { timeout: 15000 }).catch(() => {});
    want('B reloads mid-battle: "Your live battle is still going." with "Back to my battle"', /Your live battle is still going\..*Back to my battle/.test(await desk(B)), await desk(B));
    await shot(B, '5_back_upright');
    await B.p.click('#try'); await B.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    let caught = false; for (let t = 0; t < 400 && !caught; t++) { await child(A); await child(B); const x = await nMoves(A), y = await nMoves(B); caught = x > 3 && x === y; await sleep(80); }
    want('B is back in the same battle, at the same move as A', caught);
    await A.fr.locator('#bnew').click(); await sleep(800);
    want('A leaves: "You leave the battle. The computer flies your ship against Cadet Orbit."', /You leave the battle\. The computer flies your ship against Cadet Orbit\./.test(await last(A)), await last(A));
    const said = new Set(); for (let t = 0; t < 8000 && await isOpen(B); t++) { const s = await child(B); if (s === 'over') await B.fr.locator('#goback').click({ timeout: 1500 }).catch(() => {}); if (t % 5 === 0) said.add(await B.fr.locator('#msg').textContent().catch(() => '')); await sleep(50); }
    want('B finishes the battle alone, and was told the computer flies Cadet Nova\'s ship', !(await isOpen(B)) && [...said].some(x => /Cadet Nova is away: the computer flies their ship\./.test(x)), [...said].slice(0, 4).join(' | '));
    // ---- 5. a child with 0 battles left
    const C = await iPad('Vega', 390, 844, { bat: { used: 3 } }); await toRoom(C); await toRoom(A);
    want('Vega (0 left): "You have no battles left." and what earns the next', await waitDesk(C, /You have no battles left\..*(Another battle|job|quest|belt)/), await desk(C));
    want('and no Invite', !(await C.p.$('#liveinv')));
    await shot(C, '6_none_phone');
    await A.p.waitForFunction(() => /Cadet Vega/.test($('stageview').textContent), null, { timeout: 12000 }).catch(() => {});
    await tapMate(A, 'Cadet Vega'); await A.p.click('#liveinv').catch(() => {});
    want('A\'s invite to Vega is refused kindly: "Cadet Vega cannot battle now."', await waitDesk(A, /Cadet Vega cannot battle now\./), await desk(A));
    await toRoom(B); await sleep(2500); await shot(C, '7_room_phone');
    await A.p.click('#leave'); want('Leave closes the room', await A.p.evaluate(() => !widget && $('toy').hidden));
    for (const me of [A, B, C]) want(`no error on ${me.name}'s page`, !me.errs.length, me.errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); srvA.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

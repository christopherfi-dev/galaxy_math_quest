// Version 144: a picture of each screen the review's rows changed, at 1180x745, 820x1180 and a phone (390x844).
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/review_144_pictures.js proposals/pictures_144_2026-12-11
// Each screen is set up the way its own test does. A screen that cannot be set up is listed as MISSING (the run says so; it never fakes one).
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2] || 'proposals/pictures_144_2026-12-11';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const READ = `try { while (READ.open) readOk(true); } catch (e) {}`;
// [name, set-up code run in the page, then optional clicks]
const SCREENS = [
  ['01_tally_heater', `skipIntro(); S.storyTold = true; goStardust();`, `${READ} const J = TJ(); J.asked4 = true; J.diag = 1; J.offered = true; J.tries.j4 = 0; J.j4 = { bars: TJROOMS.map((r, i) => tjWarmOf(i).t), chartOk: true }; save(); const i = tjWarm().bad; TS().room = TJROOMS[i][1]; tjTherm(TJROOMS[i][1]); const w = tjWarmOf(i); for (let k = 0; k < 2; k++) $(w.hot ? 'tjdown' : 'tjup').click();`],
  ['02_probe', `skipIntro(); S.judge = null; startJudge();`, ''],
  ['03_dorr_example', `skipIntro(); S.judge = null; startJudge();`, `hxShowMe('judge'); setTimeout(() => { const b = $('hxnext'); if (b) b.click(); }, 100);`],
  ['04_cannons_lock', `skipIntro(); delete S.wcode; startDrones();`, ''],
  ['05_emergency_power_break', `skipIntro(); S.emp = empRound1(); S.emp.step = 'send'; save(); empShow();`, `$('brk').click(); const t = document.querySelector('#pic [data-s="t"]') || document.querySelector('#pic [data-s="h"]'); if (t) t.dispatchEvent(new MouseEvent('click', { bubbles: true }));`],
  ['06_handbook_question', `skipIntro(); S.storyTold = true; goStardust();`, `${READ} tPowerBack(); startSkill('bar_multi', 'the Station Handbook', 'stardust', { noCard: true });`],
  ['07_gumblefish', `skipIntro(); goVoltara();`, `${READ} startStones();`],
  ['08_gumblefish_second_miss', `skipIntro(); goVoltara();`, `${READ} startStones(); $('try').click(); const w = widget, bad = () => document.querySelector('#toy .opt[data-n="' + (w.ans === w.lo ? w.lo + 100 : w.lo) + '"]'); bad().click(); bad().click();`],
  ['09_energy_store_help', `skipIntro(); goVoltara();`, `${READ} startCount(); widget.step = 1; countStep(); const ins = [...document.querySelectorAll('#toy .code input')]; for (let n = 0; n < 2; n++) { ins.forEach(i => i.value = '1'); $('try').click(); }`],
  ['10_stardust_old_chart', `skipIntro(); S.storyTold = true; goStardust();`, `${READ} if (typeof sChart === 'function') { const c = SD(); c.sawOld = false; sChart(true); }`],
  ['11_trade_example', 'TRADE', ''],
  ['12_starmap_gems', `skipIntro(); const sm = olSm(); sm.k = sm.k.map((k, i) => i % 4); save(); olStart('starmap');`, `if (!olSm().path) { $('try').click(); } setTimeout(() => { hxShowMe('starmap'); }, 200);`],
  ['13_small_world_lock', `skipIntro(); S.ended = true;`, `let L = 'ABCDEFGHIJKLMNOPQRST'.split('').find(n => { try { return wKit(n).lock < 2; } catch (e) { return false; } }); landWorld(L); startWLock(wKit(L));`],
  ['14_belt', `skipIntro(); S.ended = true;`, `startHaz(1, 'numerix');`],
  ['15_tamber_bridge', `skipIntro(); goTamber();`, `${READ} closeToy(); const P = TM(); P.w = P.w || {}; P.w.done = true; save(); tmBridgeOpen();`],
  ['16_tamber_lift', `skipIntro(); goTamber();`, `${READ} closeToy(); tmLiftOpen();`],
  ['17_tamber_frame', `skipIntro(); goTamber();`, `${READ} closeToy(); tmPanesOpen();`],
  ['19_asteroid_example', `skipIntro(); startBattle();`, `for (let k = 0; k < 2; k++) { $('ans').value = '1'; $('try').click(); } $('hxshow').click(); setTimeout(() => { const b = $('hxnext'); if (b) b.click(); }, 150);`],
  ['20_grid_example', `skipIntro(); startGrid();`, `for (let k = 0; k < 2; k++) { $('ans').value = '1'; $('try').click(); } $('hxshow').click(); setTimeout(() => { const b = $('hxnext'); if (b) b.click(); }, 150);`],
  ['18_mission_report', `skipIntro(); S.ended = true; S.mode = 'space'; S.at = 'station'; const P = TM(); P.rec = P.rec || {}; P.rec.cradle = { start: Date.now(), miss: 2, help: 1, done: 0 }; save();`, `showEnding(); $('report').scrollIntoView({ block: 'start' });`] ];
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const b = await chromium.launch(), missing = [], errs = [];
  for (const [sz, W, H] of [['1180', 1180, 745], ['820', 820, 1180], ['390', 390, 844]]) {
    for (const [nm, setup, then] of SCREENS) {
      const c = await b.newContext({ viewport: { width: W, height: H } }), p = await c.newPage(); p.on('pageerror', e => errs.push(`${nm} ${sz}: ${e.message}`));
      await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
      if (setup === 'TRADE') { try { await p.goto('file://' + path.resolve(__dirname, '..', 'docs', 'trade', 'index.html') + '?fast=1&seed=7&fresh=1'); await p.waitForFunction(() => window.GMQ_PAGE && document.querySelector('#toy h3'));
          for (let k = 0; k < 4; k++) { await p.click('#try'); await sleep(120); } await p.click('#trshow'); await sleep(200); await p.click('#try'); await sleep(400); await p.screenshot({ path: path.join(OUT, `p144_${nm}_${sz}.png`) }); }
        catch (e) { missing.push(`${nm} ${sz}: ${String(e.message).split('\n')[0].slice(0, 160)}`); } await c.close(); continue; }
      await p.goto(FILE); await sleep(500); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1200 }); } catch (e) {}
      try { await p.evaluate(setup); await sleep(1600); if (then) { await p.evaluate(then); await sleep(1200); } await p.screenshot({ path: path.join(OUT, `p144_${nm}_${sz}.png`) }); }
      catch (e) { missing.push(`${nm} ${sz}: ${String(e.message).split('\n')[0].slice(0, 160)}`); }
      await c.close(); } }
  await b.close();
  console.log('MISSING (' + missing.length + '):\n  ' + missing.join('\n  ')); console.log('PAGE ERRORS (' + errs.length + '):\n  ' + errs.slice(0, 20).join('\n  '));
})();

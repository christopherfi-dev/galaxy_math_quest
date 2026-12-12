// [147] Pictures of every changed Chronosia screen, at 1180x745, 820x1180 and 390x844 (deviceScaleFactor 1), into proposals/pictures_147/.
// Run from the repo root: node checks/chronosia_147_pictures.js
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const OUT = path.resolve(__dirname, '..', 'proposals', 'pictures_147'); fs.mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), report = [];
(async () => { const b = await chromium.launch();
  for (const [sz, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto('file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html')); await sleep(900);
    const read = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    const shot = async nm => { await sleep(350); await p.screenshot({ path: path.join(OUT, `${nm}_${sz}.png`) }); report.push(`${nm}_${sz}.png: ` + (await p.evaluate(() => ($('toy') && !$('toy').hidden ? $('toy').innerText : lines.slice(-1)[0].text).replace(/\s+/g, ' ').slice(0, 300)))); };
    await p.evaluate(() => { skipIntro(); goChronosia(); C().seed = 4; save(); }); await sleep(2300); await read(); await shot('01_landing');
    await p.evaluate(() => { const c = C(); c.at = 'tower'; CPS().room = 'tower'; CPAINT.api.place('tower', CPAINT.api.ROOMS.tower.start.x, CPAINT.api.ROOMS.tower.start.y); save(); }); await sleep(600); await read();
    await p.evaluate(() => cpSay(CSC.tower.things[0].talk())); await shot('02_keeper_first');
    await p.evaluate(() => startClocks()); await shot('03_board');
    await p.evaluate(() => startClocks(1)); await p.fill('#ah', '11'); await p.fill('#am', '9'); await p.click('#toy .cmk[data-mk="PM"]'); await shot('04_board_typing_pm');
    await p.click('#set'); await sleep(100); await p.click('#try'); await sleep(200); await shot('05_board_first_miss');
    await p.click('#try'); await sleep(200); await shot('06_board_second_miss_offer');
    for (const k of ['sp2410', 'sp162', 'sp1320', 'sp750', 'sp640']) { if (sz !== 'ipad' && k !== 'sp2410') continue; await p.evaluate(k => { HX().ex[k] = { k: 0, h: {} }; HXEX[k](() => startClocks()); }, k); await shot(`07_spare_${k}_i`); await p.click('#hxnext'); await sleep(150); await shot(`07_spare_${k}_we`); await p.evaluate(() => { closeToy(); delete C().spOut; }); }
    await p.evaluate(() => { const c = C(); c.cl = {}; cBd().forEach((k, i) => { if (k.k !== 'true') c.cl[i] = [cT12(k.t)[0], k.t % 60, '']; }); c.plate = 1; delete c.gr; save(); startClocks(); }); await shot('08_board_all_set_with_plate');
    await p.click('#try'); await sleep(500); await read(); await shot('09_clocks_won');
    await p.evaluate(() => { const c = C(); c.at = 'quake'; CPS().room = 'quake'; CPAINT.api.place('quake', CPAINT.api.ROOMS.quake.start.x, CPAINT.api.ROOMS.quake.start.y); save(); }); await sleep(600); await read();
    await p.evaluate(() => cpSay(cWatcher())); await shot('10_watcher_first');
    await p.evaluate(() => startStab()); await shot('11_stabilizer');
    for (const [id, v] of [['ah', '5'], ['am', '34'], ['bh', '6'], ['bm', '09']]) await p.fill('#' + id, v); await p.click('#toy .cmk[data-d="a"][data-mk="AM"]'); await p.click('#try'); await sleep(200); await shot('12_stabilizer_am');
    for (const [id, v] of [['ah', '5'], ['am', '30'], ['bh', '6'], ['bm', '09']]) await p.fill('#' + id, v); await p.evaluate(() => { const x = document.querySelector('#toy .cmk[data-d="a"][aria-pressed="true"]'); if (x) x.click(); }); await p.click('#try'); await sleep(200); await shot('13_stabilizer_early_offer');
    await p.click('#hxshow'); await sleep(200); await shot('14_slate_i'); await p.click('#hxnext'); await sleep(150); await shot('14_slate_we'); await p.click('#hxleave'); await sleep(200); await shot('15_stabilizer_with_slate');
    await p.evaluate(() => { C().q7.charge = 3; save(); startStab(); }); for (const [id, v] of [['ah', '5'], ['am', '34'], ['bh', '6'], ['bm', '09']]) await p.fill('#' + id, v); await p.click('#try'); await sleep(600); await read(); await shot('16_quake_held');
    await p.evaluate(() => { try { while (SAYQ.length) sayNextPart(); } catch (e) {} }); await shot('16b_quake_held_last');
    await p.evaluate(() => { const c = C(); c.at = 'map'; CPS().room = 'square'; c.x = CPSQ.square[0]; c.y = CPSQ.square[1]; CPAINT.api.place('square', CPAINT.api.ROOMS.square.start.x, CPAINT.api.ROOMS.square.start.y); save(); cpSay(cEveArrive('square')); }); await sleep(700); await shot('17_evening_square');
    await p.evaluate(() => { const c = C(); c.at = 'hall'; CPS().room = 'council'; CPAINT.api.place('council', CPAINT.api.ROOMS.council.start.x, CPAINT.api.ROOMS.council.start.y); save(); cpSay(CSC.hall.things.find(t => t.id === 'zara').talk()); }); await sleep(700); await shot('18_zara_first');
    await p.evaluate(() => { C().done.match = true; save(); startDay(); }); await shot('19_week');
    for (const v of [[3, 0, 7, 0], [3, 0, 7, 0]]) { for (let i = 0; i < 4; i++) await p.fill('#d' + i, String(v[i])); await p.click('#try'); await sleep(200); } await shot('20_week_zara_second_miss');
    await p.click('#hxshow'); await sleep(200); await shot('21_robot_dog_i'); await p.click('#hxnext'); await sleep(150); await shot('21_robot_dog_we'); await p.click('#hxleave'); await sleep(200);
    for (let i = 0; i < 4; i++) await p.fill('#d' + i, String([3, 0, 7, 5][i])); await p.click('#try'); await sleep(700); await read(); await shot('22_plan_works');
    await p.evaluate(() => { try { while (SAYQ.length) sayNextPart(); } catch (e) {} }); await shot('23_core');
    if (errs.length) report.push(`${sz} PAGE ERRORS: ${errs.join(' | ')}`); await ctx.close(); }
  fs.writeFileSync(path.join(OUT, 'WORDS.txt'), report.join('\n') + '\n'); console.log(report.length + ' pictures'); await b.close(); })();

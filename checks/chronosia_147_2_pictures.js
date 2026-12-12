// [147.2] Pictures of every screen 147.2 changed, at 1180x745, 820x1180 and 390x844 (deviceScaleFactor 1), into proposals/pictures_147_2/, with WORDS.txt.
// Run from the repo root: node checks/chronosia_147_2_pictures.js
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const OUT = path.resolve(__dirname, '..', 'proposals', 'pictures_147_2'); fs.mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), report = [];
(async () => { for (const [sz, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto('file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html')); await sleep(900);
    const read = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} try { while (SAYQ.length) sayNextPart(); } catch (e) {} });
    const go = r => p.evaluate(r => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); const R = CPAINT.api.ROOMS[r], c = C(); if (CPPLACE[r]) c.at = CPPLACE[r]; else { c.at = 'map'; c.x = CPSQ[r][0]; c.y = CPSQ[r][1]; } CPS().room = r; CPAINT.api.place(r, R.start.x, R.start.y); save(); }, r);
    const shot = async nm => { await sleep(400); await p.screenshot({ path: path.join(OUT, `${nm}_${sz}.png`) }); report.push(`${nm}_${sz}.png: ` + (await p.evaluate(() => ($('toy') && !$('toy').hidden ? $('toy').innerText : lines.slice(-1)[0].text).replace(/\s+/g, ' ').slice(0, 320)))); };
    const type = async t => { await p.evaluate(() => closeToy()); await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); await sleep(500); await read(); };
    await p.evaluate(() => { skipIntro(); goChronosia(); C().seed = 4; save(); }); await sleep(2300); await read();
    await go('square'); await sleep(500); await p.evaluate(() => { cpArrive('square', 'riverwalk'); }); await sleep(300); await shot('01_square_runner_meets_you');
    await type('look'); await shot('02_square_look');
    await go('tower'); await sleep(500); await p.evaluate(() => startClocks()); await shot('03_board_plate_and_buttons');
    await p.evaluate(() => startClocks(4)); await p.fill('#ah', '8'); await p.fill('#am', '39'); await p.click('#toy .cmk[data-mk="PM"]'); await shot('04_board_pm_toggled');
    await p.click('#set'); await sleep(100); await p.click('#try'); await sleep(250); await shot('05_board_miss_spoken_clock');
    await p.evaluate(() => { const c = C(); c.cl = {}; cBd().forEach((k, i) => { if (k.k !== 'true') { const t = cT12(k.t); c.cl[i] = [t[0], t[1], '']; } }); delete c.gr; save(); startClocks(); }); await p.click('#try'); await sleep(600); await read(); await shot('06_keeper_names_the_watchers_hut');
    await go('quake'); await sleep(400); await p.evaluate(() => startStab()); await shot('07_stabilizer_am_pm_only');
    for (const [id, v] of [['ah', '5'], ['am', '34'], ['bh', '6'], ['bm', '09']]) await p.fill('#' + id, v); await p.click('#try'); await sleep(700); await read(); await shot('08_quake_held_note_to_the_hall');
    await go('council'); await sleep(500); await p.evaluate(() => cpSay(CSC.hall.things.find(t => t.id === 'tim').talk())); await shot('09_tim_first_talk');
    await p.evaluate(() => { C().loves = { Sara: 1, Tim: 1 }; startMatch(); }); await shot('10_who_goes_where_in_the_picture');
    await p.evaluate(() => { ['m0a', 'm0b', 'm1a', 'm1b', 'm2a', 'm2b', 'm3a', 'm3b'].forEach((id, i) => { $(id).value = [3, 9, 4, 5, 7, 8, 6, 10][i]; }); $('try').click(); }); await shot('11_who_goes_where_miss');
    await p.evaluate(() => { startBook(7); }); await shot('12_book_page_in_the_picture');
    await p.evaluate(() => { const c = C(); c.done.match = true; c.lim = { Sara: 1, Tim: 1, Zara: 1 }; startDay(); }); await shot('13_week_in_the_picture');
    await go('quakehill'); await sleep(500); await type('look'); await shot('14_quakehill_look');
    if (errs.length) report.push(`${sz} PAGE ERRORS: ${errs.join(' | ')}`); await b.close(); }
  fs.writeFileSync(path.join(OUT, 'WORDS.txt'), report.join('\n') + '\n'); console.log(report.length + ' pictures'); })();

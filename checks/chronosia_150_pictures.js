// [150] Pictures of two samples in the Bag (a tuft of moss, a grey pebble), the moss's look line from the Bag, and the climber's coat, at 1180x745, 820x1180
//   and a phone (iPhone 13), into proposals/pictures_150/, with WORDS.txt. Run from the repo root: node checks/chronosia_150_pictures.js
const { chromium, devices } = require('playwright'); const path = require('path'), fs = require('fs');
const OUT = path.resolve(__dirname, '..', 'proposals', 'pictures_150'); fs.mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), report = [];
(async () => { for (const [sz, opt] of [['ipad', { viewport: { width: 1180, height: 745 }, hasTouch: true, deviceScaleFactor: 2 }], ['upright', { viewport: { width: 820, height: 1180 }, hasTouch: true, deviceScaleFactor: 2 }], ['phone', devices['iPhone 13']]]) {
    const b = await chromium.launch(), ctx = await b.newContext(opt), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto('file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html')); await sleep(900);
    const read = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} try { while (SAYQ.length) sayNextPart(); } catch (e) {} });
    const go = r => p.evaluate(r => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); const R = CPAINT.api.ROOMS[r], c = C(); c.at = 'map'; c.x = CPSQ[r][0]; c.y = CPSQ[r][1]; CPS().room = r; CPAINT.api.place(r, R.start.x, R.start.y); save(); }, r);
    const said = () => p.evaluate(() => ($('toy') && !$('toy').hidden ? $('toy').innerText : lines.slice(-1)[0].text).replace(/\s+/g, ' ').slice(0, 320));
    const bag = () => p.evaluate(() => $('bag').innerText.replace(/\s+/g, ' '));
    const shot = async nm => { await sleep(500); await p.screenshot({ path: path.join(OUT, `${nm}_${sz}.png`) }); report.push(`${nm}_${sz}.png: said "${await said()}" | Bag: ${await bag()}`); };
    const type = async t => { await p.evaluate(() => closeToy()); await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); await sleep(500); await read(); };
    await p.evaluate(() => { skipIntro(); goChronosia(); C().seed = 4; save(); }); await sleep(2300); await read();
    await go('mountain'); await sleep(600); await read();
    await type('take moss'); await type('take pebbles'); await shot('01_two_samples_in_the_bag');
    if (sz === 'phone') { await p.evaluate(() => $('bag').scrollIntoView({ block: 'center' })); await shot('01b_the_bag_row'); await p.evaluate(() => window.scrollTo(0, 0)); }
    await p.click('#bag .word[data-cs="moss"]'); await sleep(300); await shot('02_the_moss_from_the_bag');
    if (sz === 'phone') { await p.evaluate(() => window.scrollTo(0, 0)); await shot('02b_the_moss_line_at_the_top'); }
    await type('drop pebble'); await shot('04_the_pebble_put_down');
    await type('take coat'); await shot('03_the_climbers_coat');
    if (errs.length) report.push(`${sz} PAGE ERRORS: ${errs.join(' | ')}`); await b.close(); }
  fs.writeFileSync(path.join(OUT, 'WORDS.txt'), report.join('\n') + '\n'); console.log(report.length + ' pictures'); })();

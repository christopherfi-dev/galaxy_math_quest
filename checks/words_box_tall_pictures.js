// Version 144.3: what a child sees when a line is taller than the words box, at 1180x745, 820x1180 and a phone (390x844), on the station and on Voltara.
// For each: the box's height, the line's height, whether the box scrolls, whether the end is out of view, whether the "more" cue shows; and a picture.
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/words_box_tall_pictures.js [folder]
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2] || 'proposals/pictures_144_3_2026-12-11';
const LONG = 'This is a long line, made only to test the words box. It goes on and on, the way a long story line does, with one sentence after another, so that it is taller than the box. A child reads the top of it first. Then the middle. Then the end, if the end can be reached at all. This last sentence is the end of the line.';
(async () => { const b = await chromium.launch(), rows = [];
  for (const [sz, W, H] of [['1180', 1180, 745], ['820', 820, 1180], ['390', 390, 844]]) for (const [w, enter] of [['station', ''], ['voltara', 'goVoltara();']]) {
    const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage(); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });
    await p.goto(FILE); await p.waitForTimeout(500); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1200 }); } catch (e) {}
    await p.evaluate(e => { skipIntro(); (new Function(e))(); }, enter); await p.waitForTimeout(1200);
    const r = await p.evaluate(t => { try { while (READ.open) readOk(true); } catch (e) {} READ.on = false; closeToy(); say(t); const L = $('log'), box = L.parentNode, nw = L.querySelector('.new'), q = box.getBoundingClientRect(), n = nw.getBoundingClientRect(), cue = $('logmore');
      return { box: Math.round(q.height), line: Math.round(n.height), scrolls: box.scrollHeight > box.clientHeight + 1 && getComputedStyle(box).overflowY !== 'hidden', endHidden: n.bottom > q.bottom + 1, cue: !!(cue && !cue.hidden && cue.getClientRects().length), overflow: getComputedStyle(box).overflowY }; }, LONG);
    await p.waitForTimeout(400); await p.screenshot({ path: path.join(OUT, `tall_${w}_${sz}.png`) }); rows.push({ size: sz, world: w, ...r }); await p.context().close(); }
  await b.close(); console.table(rows); })();

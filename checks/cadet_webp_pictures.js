// 144.4: the soft edges. Each painted world in the game, twice: the cadet drawn from its png, then from its webp (everything else the same),
// over the world's arrival painting, at iPad sideways (1180 x 745) and pixel ratio 2, with Reduce Motion on so the cadet stands still.
// Writes proposals/pictures_144_4_2026-12-11/<world>_cadet6_front_full.png (one per world) and the raw crops; checks/cadet_webp_compare.py puts them side by side.
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/cadet_webp_pictures.js
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), FILE = 'file://' + path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), OUT = path.join(ROOT, 'proposals', 'pictures_144_4_2026-12-11'), RAW = process.env.RAW || '/tmp/cadet_raw';
fs.mkdirSync(RAW, { recursive: true });
const WORLDS = [['tally', 'S.storyTold = true; goStardust()'], ['chronosia', 'goChronosia()'], ['tamber', 'goTamber()'], ['orrindell', 'goOrrindell()'], ['ossaline', 'goOssaline()']];
(async () => { const b = await chromium.launch(), boxes = {};
  for (const cad of [6, 1]) for (const [w, enter] of WORLDS) for (const face of ['front', 'right']) for (const kind of ['png', 'webp']) {
    const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, deviceScaleFactor: 2, reducedMotion: 'reduce' }), p = await ctx.newPage();
    if (kind === 'png') await p.route(/rooms\/img\/cadet_[^/]*\.webp$/, r => { const f = path.join(ROOT, 'docs', 'rooms', 'img', r.request().url().split('/').pop().replace(/\.webp$/, '.png')); r.fulfill({ status: 200, contentType: 'image/png', body: fs.readFileSync(f) }); });      /* the same game, the png bytes under the webp's name */
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-flyin', 'off'); } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(800); await p.click(`#cadpick [data-cad="${cad}"]`);
    await p.evaluate(e => { skipIntro(); (new Function(e))(); }, enter); await p.waitForTimeout(4000);
    if (face !== 'front') { await p.evaluate(([w, f]) => { const A = { tally: () => [TALLY.api, TS()], chronosia: () => [CPAINT.api, CPS()], tamber: () => [TAM.api, TM()], orrindell: () => [ORR.api, OR()], ossaline: () => [OSS.api, OSP()] }[w](); A[0].place(A[1].room, A[1].x, A[1].y, f); }, [w, face]); await p.waitForTimeout(1500); }      /* side-on: the drawn frame 2 */
    const box = await p.evaluate(() => { const v = [...document.querySelectorAll('#tallyview .spr')].filter(d => d.querySelector('.cad') && d.style.display !== 'none' && d.offsetParent);
      const r = v.length ? v[v.length - 1].getBoundingClientRect() : null; return r && { x: r.x, y: r.y, w: r.width, h: r.height }; });
    const key = `${w}_cadet${cad}_${face}`; boxes[key] = box;
    await p.screenshot({ path: path.join(RAW, `${key}_${kind}.png`) });
    if (kind === 'webp' && cad === 6 && face === 'front') fs.copyFileSync(path.join(RAW, `${key}_${kind}.png`), path.join(OUT, `${key}_full.png`));
    console.log(key, kind, JSON.stringify(box)); await ctx.close(); }
  fs.writeFileSync(path.join(RAW, 'boxes.json'), JSON.stringify(boxes)); await b.close(); })();

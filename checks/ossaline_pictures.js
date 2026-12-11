// [142] Pictures of each Ossaline slice-2 job at three sizes (the Ossaline builder, 10 December 2026).
// Run from the repo root: node checks/ossaline_pictures.js [outdir]   (default proposals/pictures_ossaline_142). On the phone, number boxes are focused, so the pad shows.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2] || path.resolve(__dirname, '..', 'proposals', 'pictures_ossaline_142');
fs.mkdirSync(OUT, { recursive: true }); const sleep = ms => new Promise(r => setTimeout(r, ms));
const JOBS = {
  '1_cross': `place('os07'); osSpot('toOS08'); [...document.querySelectorAll('#toy button')].find(b => b.textContent === 'Cross the Flats').click();`,
  '2_os08_kettle': `place('os08'); osSpot('kettle_rim');`,
  '3_strips': `place('os10'); osIvet(); for (let i = 0; i < 5; i++) osStripLay(1);`,
  '4_count': `place('os10'); OSS.job = { kind: 'strips', n: 5 }; osJobShow('os10', osStripsSvg(5)); osHorn();`,
  '5_pour': `place('os08'); OSP().f.crustTold = true; OSP().bag.push('skin_full'); osPourOpen();`,
  '6_grumble': `place('os06'); OSP().f.kettleBack = true; OSP().p5.pegged = true; osWheel2Open();`,
  '7_loaves': `place('os06'); osLoaves();`,
  '8_end': `place('os06'); osHome();`,
  '9_ledge': `place('os11'); osArrive('os11');` };
(async () => { const b = await chromium.launch();
  for (const [W, H, nm] of [[1180, 745, 'ipad_wide'], [820, 1180, 'ipad_tall'], [390, 844, 'phone']]) for (const [job, code] of Object.entries(JOBS)) {
    const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, reducedMotion: 'reduce' }), p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await sleep(700); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {}
    await p.evaluate(() => { skipIntro(); S.oss = null; OSP().seed = 11; goOssaline(); }); await sleep(1500);
    await p.evaluate(code => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); const q = OSP(); Object.assign(q.f, { asked: true, p1done: true }); q.p1.done = q.p1.solved = q.p2.solved = true; q.p1.wheel = true; q.p1.laid = ['grumble', 'featherfall', 'copperthroat', 'yawn', 'grumble', 'featherfall', 'copperthroat', 'yawn']; q.bag.push('boots'); save();
      window.place = r => { closeToy(); osJobClose(); const R = OSS.api.ROOMS[r]; OSS.api.place(r, R.start.x, R.start.y); OSP().room = r; save(); }; (new Function(code))(); }, code);
    await sleep(900); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    if (W < 500) { try { await p.focus('#ans', { timeout: 300 }); await sleep(300); } catch (e) {} }
    await p.screenshot({ path: path.join(OUT, `${job}_${nm}.png`) }); if (errs.length) console.log(job, nm, errs); await c.close(); }
  await b.close(); console.log('pictures in', OUT); })();

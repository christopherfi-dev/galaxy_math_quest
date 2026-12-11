const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve('prototypes/kis_station_sketch.html'), OUT = 'proposals/pictures_144_2_2026-12-11';
(async () => { const b = await chromium.launch(), errs = [];
  for (const [sz, W, H] of [['1180', 1180, 745], ['820', 820, 1180], ['390', 390, 844]]) for (const [nm, sc, c] of [['hall_talk_lumi', 'hall', 'talk lumi'], ['homes_talk_doctor', 'homes', 'talk doctor'], ['meadow_drop_fruit', 'meadow', 'drop fruit'], ['works_look_belt', 'works', 'look under belt']]) {
    const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-rats', 'off'); } catch (e) {} }); await p.goto(FILE); await new Promise(r => setTimeout(r, 500));
    try { await p.click('#cadpick [data-cad="6"]', { timeout: 1200 }); } catch (e) {}
    await p.evaluate(([sc, c]) => { skipIntro(); goVoltara(); try { while (READ.open) readOk(true); } catch (e) {} if (c === 'drop fruit') give('burst'); V().sc = sc; PL.x = .5; act(c); }, [sc, c]); await new Promise(r => setTimeout(r, 2500));
    await p.screenshot({ path: `${OUT}/v1442_${nm}_${sz}.png` }); await p.context().close(); }
  await b.close(); console.log('errors', errs.length, errs.slice(0, 3)); })();

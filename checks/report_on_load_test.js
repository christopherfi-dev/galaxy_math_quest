// Version 121 (the main thread's fifth item): the KIS station's "Mission report" opens on load only at the station or in space.
// On a world (Tally Station, Voltara...) it used to open after a reload, with the station's secret count ("0 of 24... Six are on Voltara").
// Checks: after the launch, a reload on Tally Station keeps #report hidden; a reload at the station shows it as before, with Play again.
// Run: node checks/report_on_load_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + x : '')); console.log('FAIL ' + l); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
  await p.goto(FILE); await sleep(700); await p.click('#cadpick [data-cad="6"]'); await sleep(200);
  await p.evaluate(() => { skipIntro(); S.storyTold = true; S.ended = true; S.launched = true; save(); goStardust(); save(); }); await sleep(1200);
  await p.reload(); await sleep(1500);
  want('a reload on Tally Station keeps the Mission report hidden', await p.evaluate(() => S.mode === 'tally' && $('report').hidden), await p.evaluate(() => S.mode));
  await p.evaluate(() => { S.mode = 'station'; save(); }); await p.reload(); await sleep(1500);
  want('a reload at the station after the launch shows the Mission report, as before', await p.evaluate(() => !$('report').hidden && /Mission report/.test($('report').innerText) && !!$('again')));
  await p.evaluate(() => { S.mode = 'space'; save(); }); await p.reload(); await sleep(1500);
  want('a reload in space shows it too', await p.evaluate(() => !$('report').hidden));
  want('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close(); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

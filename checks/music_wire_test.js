// Music v2c in the game: after checks/music_wire.py has wired GMQMusic into a game file, play it.   [Marc's mix and "off at first", 29 November]
//   Off at first, and a tap with music off makes no sound; the Music button turns it on and the station's song plays (station A);
//   every place plays its song in Marc's mix (space A, Voltara B, the small worlds B, Chronosia B, its cave A, Xylophora B, the mission ship A, Lengthar B, the start screens B);
//   softer while a task box is open, and back after; a moment plays while the music is on; musStop() (the card battle) pauses it and a tap wakes it;
//   off stops it and is remembered after closing; no errors on the page. It cannot check how it sounds, and it runs on Chromium, not an iPad.
// Run: node checks/music_wire_test.js [game file; default prototypes/kis_station_sketch.html]
const { chromium } = require('playwright'), path = require('path');
const FILE = path.resolve(process.argv[2] || path.join(__dirname, '..', 'prototypes', 'kis_station_sketch.html'));
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] }), ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true }), p = await ctx.newPage(), errs = [], bad = [], ok = (c, what) => { if (!c) bad.push(what); };
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { localStorage.setItem('gmq-test-set', '1'); localStorage.setItem('gmq-cards', 'off'); } } catch (e) {} });
  await p.goto('file://' + FILE); await p.waitForTimeout(600);
  if (!(await p.evaluate(() => typeof GMQMusic !== 'undefined'))) { console.log('FAILED: this game file has no GMQMusic (run checks/music_wire.py first)\nRESULT: FAIL'); await b.close(); process.exit(1); }
  const w = ms => p.waitForTimeout(ms);
  ok(await p.evaluate(() => !GMQMusic.isOn() && $('mus').textContent === 'Music: off'), 'not off at first');
  await p.evaluate(() => skipIntro()); await p.mouse.click(590, 60); await w(300);
  ok(await p.evaluate(() => GMQMusic.stats().notes === 0), 'a tap with music off made sound');
  await p.evaluate(() => $('mus').click()); await p.mouse.click(590, 60); await w(2500);
  const on = await p.evaluate(() => [$('mus').textContent, GMQMusic.stats().tune, GMQMusic.stats().notes]);
  ok(on[0] === 'Music: on' && on[1] === 'station.A' && on[2] > 0, 'the Music button does not play the station: ' + JSON.stringify(on));
  const places = await p.evaluate(async () => { const r = {}, keep = S.mode, z = ms => new Promise(f => setTimeout(f, ms));
    for (const m of ['space', 'planet', 'world', 'xylo', 'star', 'len', 'intro', 'station']) { S.mode = m; await z(600); r[m] = GMQMusic.stats().tune; }
    S.mode = 'chrono'; const c = C(), at = c.at; for (const a of ['map', 'cave']) { c.at = a; await z(600); r['chrono ' + a] = GMQMusic.stats().tune; } c.at = at; S.mode = keep; await z(600); return r; });
  const want = { space: 'space.A', planet: 'voltara.B', world: 'worlds.B', xylo: 'xylo.B', star: 'star.A', len: 'len.B', intro: 'title.B', station: 'station.A', 'chrono map': 'chrono.B', 'chrono cave': 'cave.A' };
  for (const k in want) ok(places[k] === want[k], `${k}: plays ${places[k]}, not ${want[k]}`);
  const duck = await p.evaluate(async () => { const z = ms => new Promise(f => setTimeout(f, ms)); widget = { kind: 'test' }; await z(1800); const d1 = GMQMusic.stats().duck; widget = null; await z(1800); return [d1, GMQMusic.stats().duck]; });
  ok(duck[0] < .4 && duck[1] > .9, 'a task box does not turn it down and back: ' + duck);
  ok(await p.evaluate(() => GMQMusic.moment('solved') > 0), 'a moment does not play while the music is on');
  await p.evaluate(() => musStop()); await w(900); const pz = await p.evaluate(() => [GMQMusic.isOn(), GMQMusic.stats().master]);
  ok(pz[0] && pz[1] < .01, 'musStop() (the card battle) does not pause it: ' + pz);
  await p.mouse.click(590, 60); await w(1600); ok(await p.evaluate(() => GMQMusic.stats().master > .1), 'a tap does not wake it after a pause');
  await p.evaluate(() => $('mus').click()); await w(1000); const off = await p.evaluate(() => [$('mus').textContent, GMQMusic.isOn(), localStorage.getItem('gmq-music'), GMQMusic.stats().master]);
  ok(off[0] === 'Music: off' && !off[1] && off[2] === 'off' && off[3] < .01, 'off does not stop it: ' + off);
  ok(await p.evaluate(() => GMQMusic.moment('card') === 0), 'a moment plays while the music is off');
  await p.reload(); await w(600); ok(await p.evaluate(() => !GMQMusic.isOn() && $('mus').textContent === 'Music: off'), 'off is not remembered after closing');
  await p.evaluate(() => { setKeep('gmq-music', 'on'); }); /* the game keeps settings in both storages */ await p.reload(); await w(600); await p.evaluate(() => skipIntro()); await p.mouse.click(590, 60); await w(1500);
  const again = await p.evaluate(() => [GMQMusic.isOn(), GMQMusic.stats().notes, AC && AC.state]);
  ok(again[0] && again[1] > 0, 'on is not remembered after closing, or the first tap does not start it: ' + again);
  ok(!errs.length, 'page errors: ' + [...new Set(errs)].join('; '));
  console.log('places:', JSON.stringify(places));
  await b.close(); console.log(bad.length ? 'FAILED:\n  ' + bad.join('\n  ') : 'all checks passed'); console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

// Mock-ups of the full picture with a menu button (Marc's decision of 28 November; asked for again on 3 December). NOT the game:
// CSS and a static overlay laid over the real game (version 124.3) in a browser. The game file is never changed.
// Run: node proposals/pictures_menu_2026-12-03/mock_menu.js     Pictures go next to this file.
const { chromium, devices } = require('playwright'); const path = require('path'); const OUT = __dirname;
const GAME = 'file://' + path.resolve(__dirname, '..', '..', 'prototypes', 'kis_station_sketch.html');
/* the ☰ way, outside a task: the side panel leaves; the picture takes the whole screen; two see-through buttons sit in the top right corner */
const FULL = `
body.mk:not(.task) #side { display: none !important; }
body.mk:not(.task) .wrap { display: block !important; max-width: none !important; padding: 6px !important; }
body.mk:not(.task) .wrap > .console { height: calc(100dvh - 12px) !important; min-height: 0 !important; position: relative; grid-template-rows: minmax(0,1fr) !important; grid-template-columns: minmax(0,1fr) !important; }
body.mk:not(.task) .console > .log { position: absolute !important; left: 10px; right: 10px; bottom: 10px; height: auto !important; max-height: none !important; min-height: 0 !important; overflow: visible !important;
  background: rgba(8,14,28,.78) !important; border: 0 !important; border-radius: 14px; z-index: 6; padding: 8px 14px !important; grid-column: auto !important; grid-row: auto !important; }
body.mk:not(.task) .console > .log .you, body.mk:not(.task) .console > .log .tip { display: none; }
body.mk:not(.task) .console > .log .new { display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
#mkbtns { position: fixed; top: 14px; right: 14px; z-index: 99; display: flex; gap: 8px; }
#mkbtns span { width: 54px; height: 54px; border-radius: 14px; background: rgba(16,24,44,.55); border: 2px solid rgba(232,238,248,.55); color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; font: 700 22px/1 system-ui; backdrop-filter: blur(2px); }
#mkbtns span small { font: 600 10px system-ui; margin-top: 2px; } #mkbtns span.on { background: rgba(255,178,62,.9); color: #101a30; }
body.task #mkbtns, body:not(.mk) #mkbtns { display: none; }
#mkpanel { position: fixed; top: 78px; right: 14px; bottom: 14px; width: min(380px, calc(100vw - 28px)); overflow: auto; z-index: 98; background: rgba(232,238,248,.84); border-radius: 16px; padding: 12px; box-shadow: 0 8px 30px rgba(0,0,0,.35); }
#mkpanel.bag { bottom: auto; }
`;
const SHOT = async (p, name) => { await p.waitForTimeout(500); await p.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 80 }); };
(async () => { const b = await chromium.launch(); const measures = [];
  for (const [size, opts] of [['ipadL', { viewport: { width: 1180, height: 745 } }], ['ipadP', { viewport: { width: 820, height: 1180 } }], ['phone', Object.assign({}, devices['iPhone 13'], { defaultBrowserType: undefined })]]) {
    for (const [place, state] of [['tally', 'now'], ['tally', 'walk'], ['tally', 'menu'], ['tally', 'bag'], ['dock', 'now'], ['dock', 'walk'], ['dock', 'menu'], ['task', 'now'], ['task', 'walk']]) {
      const o = Object.assign({ hasTouch: true, deviceScaleFactor: size === 'phone' ? 2 : 1 }, opts); delete o.defaultBrowserType; const ctx = await b.newContext(o); const p = await ctx.newPage();
      await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin', 'gmq-cards'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
      await p.goto(GAME); await p.waitForTimeout(900); await p.addStyleTag({ content: FULL });
      await p.evaluate(pl => { skipIntro(); closeToy(); S.cadet = 2; S.cadetAsked = true; S.storyTold = true; S.inv = ['wrench']; if (pl === 'tally') goStardust(); save(); drawBag(); }, place); await p.waitForTimeout(1400);
      if (place === 'tally') await p.evaluate(() => { try { readOk(true); } catch (e) {} closeToy(); say('Mission Control: "Welcome to Tally Station, cadet. Nobody has come to meet you. Start in the Docking Bay: the logbook on the stand says who visited each month. Then make a picture graph. What was the first month with no visits at all?"'); });
      if (place === 'dock') await p.evaluate(() => { try { readOk(true); } catch (e) {} say('Your ship limps into the dock. The station is a mess. Look around. A crate is stuck in the doorway to the Shield Bay.'); });
      if (place === 'task') { await p.evaluate(() => { try { readOk(true); } catch (e) {} act('go to engine'); }); await p.waitForTimeout(400); await p.evaluate(() => { try { readOk(true); } catch (e) {} act('open cage'); }); }
      await p.waitForTimeout(700); await p.evaluate(() => { try { readOk(true); } catch (e) {} });
      if (state !== 'now') { await p.evaluate(st => { document.body.classList.add('mk'); const bt = document.createElement('div'); bt.id = 'mkbtns'; bt.innerHTML = `<span class="${st === 'bag' ? 'on' : ''}">🎒<small>Bag</small></span><span class="${st === 'menu' ? 'on' : ''}">☰<small>Menu</small></span>`; document.body.appendChild(bt);
          if (st === 'menu' || st === 'bag') { const pn = document.createElement('div'); pn.id = 'mkpanel'; pn.className = st; if (st === 'menu') { ['say', 'wbtn', 'verbs', 'bag', 'menu'].forEach(id => { const e = document.getElementById(id); if (e) pn.appendChild(e.cloneNode(true)); }); } else { const e = document.getElementById('bag'); pn.appendChild(e.cloneNode(true)); } document.body.appendChild(pn); }
          try { fit(); size(); window.dispatchEvent(new Event('resize')); } catch (e) {} }, state); await p.waitForTimeout(900); }
      const m = await p.evaluate(() => { const r = e => { const x = document.querySelector(e); if (!x || x.hidden) return null; const b = x.getBoundingClientRect(); return b.width ? Math.round(b.width) + '×' + Math.round(b.height) : null; }; const tv = document.querySelector('#tallyview img, #tallyview canvas, #tallyview .room'); return { stage: r('.stage'), task: document.body.classList.contains('task'), tally: tv ? Math.round(tv.getBoundingClientRect().width) + '×' + Math.round(tv.getBoundingClientRect().height) : null, ts: typeof ts === 'number' ? Math.round(ts * 10) / 10 : null }; });
      measures.push([size, place, state, JSON.stringify(m)]); await SHOT(p, `${place}_${state}_${size}`); await ctx.close(); } }
  measures.forEach(m => console.log(m.join('  '))); await b.close(); })();

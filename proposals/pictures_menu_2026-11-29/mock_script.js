// Mock-ups of the bottom icon bar (Marc's decision 2), CSS and a static bar laid over the real game. Not the game.
const { chromium } = require('playwright'); const OUT = __dirname + '/menu/';
const BAR = `
body:not(.task) #side { display: none !important; }
@media (orientation: landscape) and (min-width: 900px) { body:not(.task) .wrap { grid-template-columns: minmax(0,1fr) !important; } body:not(.task) .wrap > .console { height: calc(100dvh - 16px) !important; } }
body:not(.task) .wrap { padding-bottom: 0 !important; }
body:not(.task) .console { position: relative; grid-template-rows: minmax(0,1fr) !important; height: calc(100dvh - 16px) !important; }
body:not(.task) .console .log { position: absolute !important; left: 12px; right: 12px; bottom: 96px; max-height: 18%; min-height: 0 !important; background: rgba(8,14,28,.80) !important; border-radius: 12px; z-index: 5; padding: 6px 12px !important; }
body:not(.task) #card { bottom: 92px !important; }
#mkbar { position: fixed; left: 50%; transform: translateX(-50%); bottom: 12px; z-index: 99; display: flex; gap: 8px; padding: 7px 10px; background: rgba(16,24,44,.92); border: 2px solid #34507f; border-radius: 18px; }
#mkbar span { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 70px; height: 62px; border-radius: 12px; background: #1d2c4f; color: #dfe8ff; font: 600 13px system-ui; } #mkbar b { font-size: 25px; line-height: 30px; }
#mkbar span.on { background: #ffb23e; color: #101a30; }
body.task #mkbar { display: none; }
@media (max-width: 480px) { #mkbar { gap: 4px; padding: 5px 6px; bottom: 8px; } #mkbar span { width: 48px; height: 56px; font-size: 11px; } #mkbar b { font-size: 22px; line-height: 26px; } }
#mkpanel { position: fixed; right: 14px; bottom: 100px; width: min(400px, calc(100vw - 28px)); max-height: calc(100dvh - 130px); overflow: auto; z-index: 98; background: rgba(232,238,248,.93); border-radius: 16px; padding: 12px; box-shadow: 0 8px 30px rgba(0,0,0,.45); display: flex; flex-direction: column; gap: 8px; }
@media (max-width: 480px) { #mkpanel { right: 8px; left: 8px; width: auto; bottom: 84px; } }`;
const ROWS = `
body.rows:not(.task) .console .log { position: static !important; max-height: 62px !important; min-height: 62px !important; overflow-y: auto; background: #0b1322 !important; border-radius: 0 0 14px 14px; padding: 6px 12px !important; }
body.rows:not(.task) .console { height: calc(100dvh - 104px) !important; grid-template-rows: minmax(0,1fr) auto !important; }
@media (orientation: landscape) and (min-width: 900px) { body.rows:not(.task) .wrap > .console { height: calc(100dvh - 104px) !important; } }
@media (max-width: 480px) { body.rows:not(.task) .console { height: calc(100dvh - 86px) !important; } }
body.rows:not(.task) #card { bottom: 8px !important; }
body.rows #mkpanel { bottom: 96px; }
`;
const ICONS = [['🎒', 'Bag', 'bag'], ['🃏', 'Cards', 'cards'], ['🚀', 'Ship', 'ship'], ['🎯', 'Mission', 'mission'], ['💡', 'Hint', 'hint'], ['⌨️', 'Type', 'type'], ['⚙️', 'More', 'more']];
(async () => { const b = await chromium.launch(); const sizes = {};
 for (const [name, w, h] of [['ipadL', 1180, 745], ['ipadP', 820, 1180], ['phone', 390, 760]]) for (const [sc, st] of (process.argv[2] === 'rows' ? [['dock', 'walk'], ['voltara', 'walk'], ['dock', 'type'], ['voltara', 'more']] : [['dock', 'walk'], ['voltara', 'walk'], ['dock', 'type'], ['dock', 'more'], ['voltara', 'bag'], ['chrono', 'task']])) {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 2 }); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
  await p.goto('file:///home/user/galaxy_math_quest/prototypes/kis_station_sketch.html'); await p.waitForTimeout(900);
  await p.evaluate(sc => { skipIntro(); S.storyTold = true; if (sc === 'voltara') { goVoltara(); S.inv = ['burst']; } if (sc === 'chrono') goChronosia(); save(); }, sc); await p.waitForTimeout(500);
  await p.evaluate(() => { const c = $('card'); if (c && !c.hidden) { const ok = $('cardok'); ok.disabled = false; ok.click(); } }); await p.waitForTimeout(200);
  await p.addStyleTag({ content: BAR + (process.argv[2] === 'rows' ? ROWS : '') }); if (process.argv[2] === 'rows') await p.evaluate(() => document.body.classList.add('rows'));
  await p.evaluate(([st, sc, ICONS]) => { const d = document.createElement('div'); d.id = 'mkbar'; d.innerHTML = ICONS.filter(x => x[2] !== 'mission' || sc === 'voltara').map(x => `<span class="${x[2] === st ? 'on' : ''}"><b>${x[0]}</b>${x[1]}</span>`).join(''); document.body.appendChild(d);
    if (st === 'type' || st === 'more' || st === 'bag') { const pn = document.createElement('div'); pn.id = 'mkpanel'; const side = $('side');
      const take = sel => { const e = side.querySelector(sel); if (e) { const c = e.cloneNode(true); c.hidden = false; c.removeAttribute('hidden'); pn.appendChild(c); } };
      if (st === 'type') { take('#say'); try { $('wbtn').click(); } catch (e) {} take('#verbs'); take('#dirs'); take('#nouns'); }
      if (st === 'bag') { take('#bag'); }
      if (st === 'more') { const m = side.querySelector('#menu').cloneNode(true); m.querySelectorAll('[data-m="ship"],[data-m="cards"],[data-m="mission"]').forEach(x => x.remove()); pn.appendChild(m); }
      document.body.appendChild(pn); }
    if (st === 'task') { cqStart('cougar'); }
    window.dispatchEvent(new Event('resize')); try { fit(); } catch (e) {} try { size(); } catch (e) {} }, [st, sc, ICONS]);
  await p.waitForTimeout(700);
  if (st === 'walk') sizes[name + ' ' + sc] = await p.evaluate(() => { const s = document.querySelector('.stage').getBoundingClientRect(); return [Math.round(s.width), Math.round(s.height), typeof ts === 'number' ? Math.round(ts * 10) / 10 : null]; });
  await p.screenshot({ path: OUT + `${process.argv[2] === 'rows' ? 'rows' : 'bar'}_${sc}_${st}_${name}.png` }); await p.close(); }
 console.log(JSON.stringify(sizes)); await b.close(); })();

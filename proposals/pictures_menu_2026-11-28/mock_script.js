// Mock-ups of the menu button (two ways), on a copy of the game. Not the game: CSS laid on top by this script.
const { chromium } = require('playwright'); const path = require('path');
const M = process.argv[2], FILE = 'file://' + path.join(M, 'game.html');
const BASE = `@media (orientation: landscape) and (min-width: 900px) { body .wrap { grid-template-columns: minmax(0,1fr) !important; } body .wrap > .console { height: calc(100dvh - 16px) !important; } }
#side { display: none !important; } .console { position: relative; grid-template-rows: minmax(0,1fr) !important; }
.console .log { position: absolute !important; left: 14px; right: 14px; bottom: 12px; max-height: 21%; background: rgba(8,14,28,.74) !important; border-radius: 12px; z-index: 5; }`;
const A_BTN = `#mk { position: fixed; top: 16px; right: 22px; z-index: 99; font: 700 17px system-ui; color: #fff; background: rgba(18,40,90,.88); border: 2px solid #8fb4ff; border-radius: 14px; padding: 10px 16px; }`;
const A_OPEN = `#side { display: flex !important; position: fixed !important; top: 64px; right: 14px; width: 370px; max-height: calc(100dvh - 78px); overflow: auto; background: rgba(232,238,248,.90) !important; border-radius: 16px; padding: 12px; z-index: 98; box-shadow: 0 8px 30px rgba(0,0,0,.45); }`;
const B_BAR = `#mkbar { position: fixed; left: 50%; transform: translateX(-50%); bottom: 10px; z-index: 99; display: flex; gap: 10px; padding: 8px 12px; background: rgba(16,24,44,.88); border: 2px solid #34507f; border-radius: 18px; }
#mkbar span { display: flex; flex-direction: column; align-items: center; width: 74px; padding: 6px 0 4px; border-radius: 12px; background: #1d2c4f; color: #dfe8ff; font: 600 13px system-ui; } #mkbar b { font-size: 26px; line-height: 32px; }
.console .log { bottom: 104px !important; }`;
(async () => {
  const b = await chromium.launch(); const res = {};
  for (const [scene, setup] of [['dock', () => { skipIntro(); S.storyTold = true; save(); }], ['voltara', () => { skipIntro(); S.storyTold = true; goVoltara(); save(); }]]) {
    for (const v of ['now', 'A_closed', 'A_open', 'B_bar']) {
      const p = await b.newPage({ viewport: { width: 1180, height: 745 } });
      await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
      await p.goto(FILE); await p.waitForTimeout(1200); await p.evaluate(setup); await p.waitForTimeout(400);
      if (v !== 'now') { await p.addStyleTag({ content: BASE + (v.startsWith('A') ? A_BTN : B_BAR) + (v === 'A_open' ? A_OPEN : '') });
        await p.evaluate(v => { const d = document.createElement('div'); if (v.startsWith('A')) { d.id = 'mk'; d.textContent = v === 'A_open' ? '✕ Close' : '☰ Actions'; }
          else { d.id = 'mkbar'; d.innerHTML = [['🎒', 'Bag'], ['🃏', 'Cards'], ['🚀', 'Ship'], ['🎯', 'Mission'], ['⌨️', 'Type'], ['⚙️', 'More']].map(x => `<span><b>${x[0]}</b>${x[1]}</span>`).join(''); }
          document.body.appendChild(d); window.dispatchEvent(new Event('resize')); try { size(); } catch (e) {} }, v); }
      await p.waitForTimeout(600);
      if (scene === 'dock') res[v] = await p.evaluate(() => typeof ts === 'number' ? ts : null);
      await p.screenshot({ path: path.join(M, `${scene}_${v}.png`) }); await p.close(); } }
  console.log('Arrival Dock tile size:', JSON.stringify(res)); await b.close(); })();

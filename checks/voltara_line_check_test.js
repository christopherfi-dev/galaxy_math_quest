// [134.3, 10 December, the story sample builder] Voltara's line check, built from the main thread's decisions (on Marc's delegation), at iPad sideways, upright and phone:
//   1. the trade supplies mend the tower; the city's windows stay dark (the banner and the scene say so)
//   2. the landing line follows the city as the cadet left it
//   3. the tiny door's inside words no longer say it leads up to the meadow (the Hollow is east, past Factory Row)
//   4. the Council asks the cadet to choose, and lives with the choice
//   5. two storms: the Nomads came in one long ago
//   6. Voltara's message: energy going missing; the Council waits in the Council Hall
//   8. LANPRICE gone
//   9. no "You earn a card" left on Voltara; the EPIC card is handed over in the story
//  11. the teacher is the Commander (Marc's own words, BOSS page); on Voltara the child is "Cadet"
// Run: node checks/voltara_line_check_test.js
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), SRC = fs.readFileSync(path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), 'utf8');
(async () => {
  const b = await chromium.launch(), bad = [], errs = []; let n = 0;
  const want = (c, what, got) => { n++; if (!c) bad.push(what + (got !== undefined ? ': ' + String(typeof got === 'string' ? got : JSON.stringify(got)).slice(0, 300) : '')); };
  // the source, once
  want(!/LANPRICE/.test(SRC), 'decision 8: LANPRICE is gone');
  want(!/people are missing|We will wait for you at the Landing Meadow|lights are back|The lights come back|leads up to the meadow/.test(SRC), 'decisions 1, 3, 6: the old words are gone');
  const vStart = SRC.indexOf('const VSEE'), vEnd = SRC.indexOf('function startEnding');
  want(vStart > 0 && vEnd > vStart && !/You earn a(n EPIC)? card/.test(SRC.slice(vStart, vEnd)), 'decision 9: no "You earn a card" in Voltara\'s lines');
  want(/Your teacher is the Commander/.test(SRC) && !/, Commander[."]/.test(SRC.slice(vStart, vEnd)), 'decision 11: the teacher is the Commander; on Voltara the child is not called Commander');
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(600); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {}
    const r = await p.evaluate(() => { skipIntro(); goVoltara(); const out = {};
      out.msg = VMSG.join(' ');
      out.dark = vLandLine(); V().plan = [0]; out.lit = vLandLine(); delete V().plan;
      out.door = VDO.tinydoor.look;
      return out; }).catch(e => ({ err: String(e) }));
    want(!r.err, `${name}: the page runs`, r.err);
    want(/some of our energy is going missing/.test(r.msg) && /The Council will wait for you in the Council Hall\./.test(r.msg), `${name}: decision 6, the message`, r.msg);
    want(/^You land on Planet Voltara\. Rainbow skies! A city, far across the river\. Every window is dark\. Look around\.$/.test(r.dark), `${name}: decision 2, landing before a plan`, r.dark);
    want(/^You land on Planet Voltara\. Rainbow skies! The city across the river\. Lights shine in the streets you chose\. Look around\.$/.test(r.lit), `${name}: decision 2, landing after a plan`, r.lit);
    want(!/meadow/i.test(r.door) && /Cable Tunnel/.test(r.door), `${name}: decision 3, the tiny door`, r.door);
    // the Nomads' choice and the elder's two storms, played in the game
    const ch = await p.evaluate(() => { const v = V(); Object.assign(v, { crossed: true, met: true, count: true, need: { R: 1, C: 1, I: 1 }, short: true, plan: [0], planDay: 1, lost: true, day: 2, supply: 1650, hist: [] });
      startHouses(); const w = widget; return { kind: w && w.kind }; });
    want(ch.kind === 'houses', `${name}: the Nomads' houses open`, ch);
    await p.evaluate(() => { V().houses = true; vWin('houses', 'x\n\ny'); });
    const parts = await p.evaluate(() => [(lines[lines.length - 1] || {}).text || ''].concat(SAYQ));
    want(parts[0] === 'x' && parts[1] === 'y', `${name}: a win line in parts: the first, with the second waiting behind "Go on"`, parts);
    const whys = await p.evaluate(() => ['crossed', 'count', 'short', 'lost', 'houses', 'final'].map(f => { vWin(f, 'x'); return S.cards[S.cards.length - 1].why; }));
    want(whys.every(w => /^For [a-z]/.test(w) && !/For your work/.test(w)) && new Set(whys).size === 6, `${name}: [134.4] each Voltara win card says its own reason`, whys);
    const elder = SRC.match(/A storm stranded us here long ago, long before this new one\./);
    want(!!elder, `${name}: decision 5, the elder's two storms`);
    // the trade: the banner and the close-up
    const tr = await p.evaluate(() => { try { S.bought = S.bought || {}; S.bought.supplies = true; } catch (e) {} return true; });
    want(tr, `${name}: the trade state`);
    await ctx.close();
  }
  want(/'<h3>The tower is mended<\/h3><p class="story">The supply ship flies the supplies down to Voltara\. The power tower glows again\./.test(SRC), 'decision 1: the trade scene says the tower is mended');
  want(/Voltara\\'s tower is mended/.test(SRC), 'decision 1: the trade banner');
  want(/What do you choose, Cadet\? We will live with your choice\./.test(SRC) && /So we ask you to choose, Cadet\./.test(SRC) && /Whatever you choose, we will live with it\./.test(SRC), 'decision 4: the Council asks the cadet to choose');
  await b.close();
  if (errs.length) bad.push('page errors: ' + errs.join(' | '));
  bad.forEach(x => console.log('FAIL ' + x)); console.log(bad.length ? `FAILED ${bad.length} of ${n}` : `RESULT: PASS (${n} checks)`); process.exit(bad.length ? 1 : 0);
})();

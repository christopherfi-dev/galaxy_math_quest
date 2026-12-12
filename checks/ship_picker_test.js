// Version 112: the ship-name picker [Source: Marc, 29 November, decision 3: ship names from a generator, three at a time, a big list; no typing].
// Part A, without a server (the class link), at 1180 x 745, 820 x 1180 and 390 x 844:
//   - the game's copy of the list (GMQ SHIPNAMES) equals the server's api/shipnames.json; the rule makes 3,586 names, as the server's check says
//   - 20,000 offers: three names, no word twice, each on the list, none in never, none with two words that start alike, never the ship's own name
//   - the ship report: "Pick a name for my ship"; the picker: "Pick a name for your ship.", three big buttons, the ship in the picture area, "Show me three more"
//   - the longest names fit one button, on one line, and fit the hull's plate
//   - a tap paints the name; reload keeps it; My ship: "Change the name", "Keep my name"
//   - typed: "name ship sparkling satellite" (cut to 12 letters before 112) paints "Sparkling Satellite"; "name ship rocket rex" opens the picker, kindly
// Part B, with the real PHP server (0.4.0): the offers come from the server; a tap paints at once and the server keeps it; a name a classmate took a
//   moment ago brings three others; the typed long name works; the first log-in without a ship name opens the picker.
// Made-up cadets only. Run: node checks/ship_picker_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), OUT = process.argv[2], bad = []; const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (!ok && x !== undefined ? ': ' + String(x).slice(0, 300) : '')); if (!ok) bad.push(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const LIST = JSON.parse(fs.readFileSync(path.join(ROOT, 'engines', 'gmq-world', 'server', 'api', 'shipnames.json'), 'utf8'));
(async () => {
  const b = await chromium.launch();
  const st = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); fs.createReadStream(f).pipe(r); });
  await new Promise(res => st.listen(0, '127.0.0.1', res)); const FILE = `http://127.0.0.1:${st.address().port}/prototypes/kis_station_sketch.html`;
  const init = () => { window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { localStorage.setItem('gmq-test-set', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } } catch (e) {} };
  // ---------------- A
  let first = true;
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(init); await p.goto(FILE); await p.waitForTimeout(500);
    const desk = () => p.evaluate(() => $('toy').hidden ? '' : $('toy').innerText.replace(/\s+/g, ' ')), last = () => p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
    const shot = async n => { if (OUT) { await sleep(300); await p.screenshot({ path: path.join(OUT, `ship112_${name}_${n}.png`) }); } };
    try {
      if (first) { first = false;
        const r = await p.evaluate(L => { const same = JSON.stringify(SHIPNAMES.first) === JSON.stringify(L.first) && JSON.stringify(SHIPNAMES.second) === JSON.stringify(L.second) && JSON.stringify(SHIPNAMES.never) === JSON.stringify(L.never) && SHIPNAMES.version === L.version;
          let all = 0; SHIPNAMES.first.forEach(a => SHIPNAMES.second.forEach(c => { if (shipPairOk(a, c)) all++; }));
          const nev = SHIPNAMES.never.map(x => x.toLowerCase()); let worst = ''; S.ship = 'Swift Comet';
          for (let i = 0; i < 20000 && !worst; i++) { const o = shipOffer(); const ws = o.flatMap(n => n.split(' '));
            if (o.length !== 3) worst = 'not three: ' + o; else if (new Set(ws).size !== 6) worst = 'a word twice: ' + o; else if (o.some(n => shipFind(n) !== n)) worst = 'not on the list: ' + o;
            else if (o.some(n => nev.includes(n.toLowerCase()))) worst = 'a never pair: ' + o; else if (o.some(n => { const [a, c] = n.split(' '); return a.slice(0, 4).toLowerCase() === c.slice(0, 4).toLowerCase(); })) worst = 'two words alike: ' + o; else if (o.includes('Swift Comet')) worst = 'the ship\'s own name'; }
          S.ship = ''; return { same, all, worst, find: [shipFind('swift  comet'), shipFind('SwiftComet'), shipFind('swift'), shipFind('swift comets')] }; }, LIST);
        want('the game\'s list equals the server\'s shipnames.json', r.same);
        want('the rule makes 3,586 names (the server\'s count)', r.all === 3586, r.all);
        want('20,000 offers: three names, no word twice, all on the list, no never pair, no two words alike, never the ship\'s own name', !r.worst, r.worst);
        want('a typed name is found in any case and spacing, and only whole', r.find.join('|') === 'Swift Comet|Swift Comet||', r.find.join('|'));
      }
      await p.evaluate(() => { skipIntro(); S.ship = ''; save(); shipReport(); }); await sleep(200);
      want(name + ': the ship report offers "Pick a name for my ship" and "Later", and no box to type in', await p.locator('#pickname').count() === 1 && await p.locator('#later').count() === 1 && !(await p.locator('#toy input').count()));
      await p.click('#pickname'); await sleep(200);
      const d = await desk(); want(name + ': "Pick a name for your ship." with three names', /Pick a name for your ship\./.test(d) && (await p.locator('#toy [data-ship]').count()) === 3, d);
      want(name + ': the ship is in the picture area, with a blank plate', await p.evaluate(() => !$('stageview').hidden && /Your ship/.test($('stageview').querySelector('svg').getAttribute('aria-label')) && !document.querySelector('#toy svg')));
      const o1 = await p.evaluate(() => SHIPPICK.offers.join()); await p.click('#shipmore'); await sleep(150); const o2 = await p.evaluate(() => SHIPPICK.offers.join());
      want(name + ': "Show me three more" brings three others', o1 !== o2 && o2.split(',').length === 3);
      await shot('1_picker');
      // the longest names
      const longest = [...LIST.first].sort((x, y) => y.length - x.length).slice(0, 3).map((a, i) => a + ' ' + [...LIST.second].sort((x, y) => y.length - x.length)[i]);
      await p.evaluate(L => { SHIPPICK.offers = L; S.ship = L[0]; shipPickDraw(''); }, longest); await sleep(150);
      const fit = await p.evaluate(() => [...document.querySelectorAll('#toy [data-ship]')].map(x => { const cs = getComputedStyle(x), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.3; return { t: x.textContent, over: x.scrollWidth > x.clientWidth + 1, lines: Math.round((x.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) / lh), right: x.getBoundingClientRect().right <= $('toy').getBoundingClientRect().right + 1 }; }));
      want(name + ': the longest names (' + longest.join(', ') + ') fit one button each, on one line', fit.every(f => !f.over && f.lines <= 1 && f.right), JSON.stringify(fit));
      const plate = await p.evaluate(() => { const t = [...$('stageview').querySelectorAll('text')].pop(); return t.getBBox().width; }); want(name + ': the longest name fits the hull\'s plate (' + Math.round(plate) + ' of 370)', plate <= 366, plate);
      await shot('2_longest');
      await p.evaluate(() => { S.ship = ''; SHIPPICK.offers = shipOffer(); shipPickDraw(''); }); const pick = await p.evaluate(() => SHIPPICK.offers[1]);
      await p.click('#toy [data-ship="1"]'); await sleep(200);
      want(name + ': a tap paints the name, and the welcome follows', (await p.evaluate(() => S.ship)) === pick && (await last()) === `You paint the name on the hull: ${pick}. Welcome to your journey, cadet. The universe awaits.`, await last());
      await p.reload(); await sleep(500); want(name + ': closed and opened again, the name stays', (await p.evaluate(() => S.ship)) === pick);
      await p.evaluate(() => { closeToy(); menuOpen('ship'); }); await sleep(200);
      want(name + ': My ship shows the name and "Change the name"', new RegExp(`Your ship's name: ${pick} Change the name`).test(await p.evaluate(() => $('partsbox').innerText.replace(/\s+/g, ' '))));
      await p.click('#partsbox [data-shipname]'); await sleep(200); await shot('3_change');
      want(name + ': from My ship, the picker says the old name and offers to keep it', new RegExp(`Your ship is called the ${pick}\\.`).test(await desk()) && /Keep my name/.test(await desk()));
      await p.click('#leave'); want(name + ': "Keep my name" keeps it', (await p.evaluate(() => S.ship)) === pick && new RegExp(`Your ship keeps its name: ${pick}\\.`).test(await last()));
      await p.evaluate(() => menuOpen(null));
      const cmd = async t => { await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); await sleep(300); };
      await cmd('name ship sparkling satellite'); want(name + ': typed "name ship sparkling satellite" paints Sparkling Satellite (12 letters before 112)', (await p.evaluate(() => S.ship)) === 'Sparkling Satellite' && /You paint the name on the hull: Sparkling Satellite\./.test(await last()), await last());
      await cmd('name ship rocket rex'); await sleep(200);
      want(name + ': typed "name ship rocket rex" (not on the list) opens the picker, kindly', (await p.evaluate(() => widget && widget.kind === 'shippick')) && /Ship names come from a list\. Pick one of these/.test(await desk()) && !/kind name/.test(await desk() + await last()), await desk());
      await shot('4_typed');
      await p.click('#leave');
      want(name + ': no page error', !errs.length, errs.join(' | '));
    } catch (e) { want(name + ': the test ran to the end', false, e.stack); }
    await ctx.close();
  }
  st.close();
  // ---------------- B: the real server
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqship-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9600 + Math.floor(Math.random() * 90), URL = `http://127.0.0.1:${PORT}`;
  fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), path.join(WEB, 'play.html'));
  fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
  fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`); execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore' }); await sleep(900);
  let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const kid = async (nm, w, h) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => __set(k, 'off')); __set('gmq-words', 'open'); } catch (e) {} });
      await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
      await p.fill('#lc', CODE); await p.fill('#ln', nm); await p.fill('#lp', '2468'); await p.click('#try'); await p.waitForFunction(() => NET.on, null, { timeout: 15000 }); await sleep(800); return { p, ctx, errs }; };
    const shipOf = async nm => ((await T({ action: 't_class', class: CODE })).cadets || []).find(c => c.name === nm);
    const A = await kid('Nova', 1180, 745);
    want('server: a new cadet with no story told yet is not stopped by the picker at log-in', await A.p.evaluate(() => !(widget && widget.kind === 'shippick')));
    await A.p.evaluate(() => { skipIntro(); S.ship = ''; save(); shipReport(); }); await A.p.click('#pickname'); await A.p.waitForFunction(() => widget && widget.kind === 'shippick');
    const offers = await A.p.evaluate(() => SHIPPICK.offers); want('server: three offers from the server, each on the list', offers.length === 3 && (await A.p.evaluate(o => o.every(n => shipFind(n) === n), offers)), offers.join());
    await A.p.click('#toy [data-ship="0"]'); await sleep(800);
    const rowA = await shipOf('Nova'); want('server: a tap paints at once, and the server keeps it', (await A.p.evaluate(() => S.ship)) === offers[0] && rowA && JSON.stringify(rowA).includes(offers[0]), JSON.stringify(rowA).slice(0, 300));
    const B = await kid('Orbit', 820, 1180); await B.p.evaluate(() => { skipIntro(); S.storyTold = true; S.ship = ''; save(); }); await B.p.evaluate(() => netPush(true)); await sleep(600);
    await B.p.reload(); await B.p.waitForFunction(() => widget && widget.kind === 'shippick', null, { timeout: 10000 }).catch(() => {});
    want('server: the first log-in without a ship name opens the picker ("Classmates see your ship\'s name.")', await B.p.evaluate(() => widget && widget.kind === 'shippick' && /Classmates see your ship's name\./.test($('toy').innerText)));
    if (OUT) await B.p.screenshot({ path: path.join(OUT, 'ship112_server_login_upright.png') });
    await B.p.evaluate(n => { SHIPPICK.offers = [n, 'Calm Orbit', 'Bold Pulsar']; shipPickDraw(''); }, offers[0]); await B.p.click('#toy [data-ship="0"]'); await sleep(800);
    want('server: a name a classmate flies brings three others and says why', /A classmate flies a ship with that name\. Pick another one\./.test(await B.p.evaluate(() => $('toy').innerText)) && (await B.p.evaluate(() => SHIPPICK.offers.length)) === 3 && !(await B.p.evaluate(() => S.ship)));
    await B.p.click('#leave'); await B.p.fill('#cmd', 'name ship twinkling starlight'); await B.p.press('#cmd', 'Enter'); await sleep(900);
    const rowB = await shipOf('Orbit'); want('server: typed "name ship twinkling starlight" paints it, and the server keeps it', (await B.p.evaluate(() => S.ship)) === 'Twinkling Starlight' && JSON.stringify(rowB).includes('Twinkling Starlight'), JSON.stringify(rowB).slice(0, 300));
    want('server: no page error', !A.errs.length && !B.errs.length, A.errs.concat(B.errs).join(' | '));
  } catch (e) { want('server part ran to the end', false, e.stack); }
  finally { srv.kill(); await b.close(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();

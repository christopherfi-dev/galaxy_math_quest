// Version 139: Hethra, slice 1 (HE01 to HE06 and D1, the storm watch). [design/databa_world2/SLICE_1.md, its acceptance checks 1 to 9]
//   NUMBERS: the game's own D1 rule on 10,000 seeds (even, all different, 2 to 16, the largest 10 or more, every jar holds a pebble before the live
//            storms, every side can lead, the four answers of Q2 differ), and python3 -I checks/hethra_numbers_check.py.
//   GETTING THERE: in space at Galaxy Databa, "land on Hethra" is offered and lands; a real tap walks HE01 to HE02.
//   LOOKS: every thing in every slice-1 screen answers look at, under, behind and in; looking at never does the looking under.
//   TAKE, USE, LEAVE: the hood, the chalk, the stick, the lost pebble under the fur (only after looking under); put back, taken again.
//   THE WATCH, played as a child at iPad sideways: Teffin (after the child comes back without going in), the pouch, Hussa, the show-how;
//     three storms, each first missed (the opposite jar's line; a side jar's line), the storm and the streamer drawn; the jars hold the seed's counts;
//     the cloth: a wrong count, then each jar counted; the board: one-a-storm (the row-full line, or the one-for-each line), a wrong row, then
//     "Do one together" (the calves, I do, we do, you do), then the right board; Q1 missed then right; Q2: half, then c_max, then the loom
//     together, then right; the ending; S.log; the words key and difference.
//   NO COUNT SHOWN EARLY: no line before the cloth holds a number; a jar seen close up shows pebbles and no number.
//   LEAVING AND COMING BACK: a reload mid-storm keeps the storm, the storms seen and the jars; a reload mid-count keeps the jars counted.
//   HE03 -> HE07 is shut, with its line. On a phone, the storm and the board get buttons too. Pictures at three sizes (with a folder).
// Run: node checks/hethra_test.js [folder for pictures]
const { chromium } = require('playwright'); const path = require('path'); const { execFileSync } = require('child_process');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2], bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function open(b, w, h, touch) { const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-cards', 'off'); localStorage.setItem('gmq-flyin', 'off'); } catch (e) {} });
  await p.goto(FILE); await sleep(700); await p.click('#cadpick [data-cad="6"]'); await sleep(200); return { ctx, p, errs }; }
(async () => { const b = await chromium.launch();
  // ---------- numbers ----------
  try { const o = execFileSync('python3', ['-I', path.join(__dirname, 'hethra_numbers_check.py')], { encoding: 'utf8' }); want('python3 -I checks/hethra_numbers_check.py passes', /PASS/.test(o) && !/FAIL/.test(o), o.slice(-300)); } catch (e) { want('python3 -I checks/hethra_numbers_check.py passes', false, String(e.stdout || e.message).slice(-300)); }
  { const { ctx, p } = await open(b, 1180, 745);
    const r = await p.evaluate(() => { const lead = [0, 0, 0, 0], badS = []; for (let s = 1; s <= 10000; s++) { const d = heD1(s), c = d.counts, mx = Math.max(...c), mn = Math.min(...c);
        const ok = c.length === 4 && new Set(c).size === 4 && c.every(x => x % 2 === 0 && x >= 2 && x <= 16) && mx >= 10 && d.live.length === 3 && d.before.every((x, i) => x >= 1 && x === c[i] - d.live.filter(q => q === i).length)
          && new Set([mx - mn, (mx - mn) / 2, mx, mx + mn]).size === 4 && c.every(x => x / 2 <= 8); if (!ok) badS.push(s); lead[c.indexOf(mx)]++; } return { badS: badS.slice(0, 5), n: badS.length, lead }; });
    want('numbers: the D1 rule holds on 10,000 seeds (even, all different, 2 to 16, the largest 10 or more, a pebble in every jar before, half fits a row of eight, the four answers differ)', r.n === 0, JSON.stringify(r));
    want('numbers: every side leads for some children', r.lead.every(x => x > 500), JSON.stringify(r.lead));
    // ---------- getting there ----------
    await p.evaluate(() => { skipIntro(); S.mode = 'space'; S.ended = true; S.at = 'databa'; SP.to = null; save(); drawWords(); }); await sleep(300);
    const words = await p.evaluate(() => hereWords().map(w => w[1]).join('|')); want('space at Galaxy Databa: "land on Hethra" is offered, beside Tally Station', /land on Hethra/.test(words) && /Tally Station/.test(words), words);
    await p.evaluate(() => act('land hethra')); await sleep(1800); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    want('"land hethra" lands on Hethra, on the landing shelf, and says so', await p.evaluate(() => S.mode === 'hethra' && HE().room === 'he01' && /You land on Hethra/.test(lines.map(l => l.text).join(' '))));
    await p.evaluate(() => { const b = HER.he01.ways[0][1]; HEDATA.api.tapAt((b[0] + b[2]) / 2, (b[1] + b[3]) / 2); }); await p.waitForFunction(() => HE().room === 'he02', null, { timeout: 15000 }).catch(() => {}); await sleep(800);
    want('a real tap on the way down walks to Hollowside lane', await p.evaluate(() => HE().room === 'he02'));
    await ctx.close(); }
  // ---------- looks, takes, the watch (iPad sideways) ----------
  { const { ctx, p, errs } = await open(b, 1180, 745); await p.evaluate(() => { skipIntro(); goHethra(); }); await p.waitForFunction(() => !!HEDATA.api && !!HEDATA.api.roomEls.he01, null, { timeout: 20000 }).catch(() => {}); await sleep(600);
    const rd = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    const said = async () => { await rd(); return p.evaluate(() => (lines[lines.length - 1] || {}).text || ''); };
    const btns = async () => { await rd(); await sleep(120); return p.evaluate(() => [...document.querySelectorAll('#toy button')].map(b => b.textContent)); };
    const press = async re => { await rd(); await sleep(120); const ok = await p.evaluate(src => { const b = [...document.querySelectorAll('#toy button')].find(e => new RegExp(src).test(e.textContent)); if (b) b.click(); return !!b; }, re.source); await sleep(260); return ok; };
    const go = r => p.evaluate(r => { const api = HEDATA.api, R = api.ROOMS[r]; HE().room = r; api.place(r, R.start.x, R.start.y, R.start.face); heArrive(r); }, r);
    const type = async c => { await p.evaluate(c => { window.__s = []; const o = window.say; window.say = function (t) { window.__s.push(t); return o.apply(this, arguments); }; act(c); window.say = o; }, c); await rd(); return p.evaluate(() => window.__s.slice(-1)[0] || (lines[lines.length - 1] || {}).text || ''); };
    const all = []; await p.evaluate(() => { const o = window.say; window.say = function (t) { (window.__all = window.__all || []).push(String(t)); return o.apply(this, arguments); }; });
    // looks in every room
    for (const room of ['he01', 'he02', 'he03', 'he04', 'he05', 'he06']) { await go(room); await sleep(300); await rd();
      const things = await p.evaluate(r => Object.keys(HEV).filter(k => k.startsWith(r + '.')).map(k => [k.split('.')[1], HEV[k][0].split('|')[0]]), room);
      for (const [k, w] of things) { const vis = await p.evaluate(([r, k]) => { const sp = HEDATA.api.ROOMS[r].spots.find(s => s.id.replace(/\$\d+$/, '') === k); return !!sp && (!sp.when || sp.when(HE())); }, [room, k]); if (!vis) continue;
        const L = {}; for (const prep of ['at', 'under', 'behind', 'in']) { L[prep] = await type(`look ${prep === 'at' ? 'at' : prep} ${w}`); await p.evaluate(() => { try { closeToy(); heJobClose(); } catch (e) {} }); }
        want(`${room}: "${w}" answers look at, under, behind and in`, Object.values(L).every(t => t && !/do not see/.test(t)), JSON.stringify(L));
        const under = await p.evaluate(([r, k]) => (heV(r, k) || [])[2], [room, k]); want(`${room}: looking at "${w}" never does the looking under`, !under || L.at.indexOf(under) < 0, L.at); } }
    // take, use, leave
    await go('he02'); await sleep(300); await p.evaluate(() => heSpot('hood')); await press(/Take the hood/); want('the grit-hood can be taken', await p.evaluate(() => heHas('hood')));
    await type('drop hood'); want('and put back (it goes home, to its peg)', await p.evaluate(() => !heHas('hood') && HEDATA.api.ROOMS.he02.spots.find(s => s.id === 'hood').when(HE())));
    await type('take hood'); want('and taken again, by typing', await p.evaluate(() => heHas('hood')));
    await go('he04'); await sleep(300); await type('take stick'); await type('take chalk'); want('the grass stick and the marking chalk can be taken', await p.evaluate(() => heHas('stick') && heHas('chalk')));
    await go('he06'); await sleep(300); await p.evaluate(() => heSpot('fur')); const b0 = await btns(); want('the shorn fur: looking at it offers a look under, never the pebble itself', b0.join('|') === 'Look under the fur' && await p.evaluate(() => !heHas('pebble')), b0.join('|'));
    await press(/Look under the fur/); await press(/Take the pebble/); want('under the fur, a lost pebble, taken', await p.evaluate(() => heHas('pebble')));
    await p.evaluate(() => heSpot('nub')); await go('he03'); await sleep(400); want('Nub follows the child out of the fold', await p.evaluate(() => HE().f.nub && /<g transform/.test(HEDATA.api.roomEls.he03.querySelector('svg.hemarks').innerHTML)));
    // HE03 -> HE07 shut
    await p.evaluate(() => heSpot('toHE07')); want('HE03 -> HE07 is shut, with its line', /Not in the Scour, not without knowing which way/.test(await said()) && await p.evaluate(() => HE().room === 'he03'));
    // Teffin, the pouch, Hussa, the show-how
    await p.evaluate(() => heSpot('pole')); want('before meeting Teffin, the pole gives no "Wait for the Scour"', (await btns()).indexOf('Wait for the Scour') < 0);
    await p.evaluate(() => { HE().f.inHE04 = false; HE().f.he02n = 1; save(); });      /* the sweep went into his home: start again from 'came back without going in' */
    await go('he02'); await sleep(300); want('Teffin comes out when the child comes back without going in', /steps out/.test(await said()) && (await btns()).includes('Talk to him'));
    await press(/Talk to him/); for (let k = 0; k < 3; k++) await press(/Teffin goes on/);
    want('Teffin tells the trouble in his own words, then gives the pouch', await p.evaluate(() => heHas('pouch') && HE().f.met) && /Pebbles/.test(await said()), await said());
    await go('he05'); await sleep(300); await p.evaluate(() => { HE().f.hussa = false; save(); heSpot('hussa'); });      /* the sweep's "look at hussa" was her first talk */ want('Hussa: "Lowfold. Always Lowfold..."', /Always Lowfold/.test(await said()));
    await p.evaluate(() => heSpot('hussa')); want('asked again, Hussa says nothing', /says nothing/.test(await said()));
    await go('he03'); await sleep(300); await p.evaluate(() => heSpot('pole')); want('the show-how, once: the streamer, never which jar', /flies away from the storm/.test(await said()) && (await btns()).includes('Wait for the Scour'));
    const d = await p.evaluate(() => heNums());
    // three storms
    for (let k = 0; k < 3; k++) { await press(/Wait for the Scour/); const side = d.live[k], opp = [1, 0, 3, 2][side], other = [0, 1, 2, 3].find(i => i !== side && i !== opp);
      want(`storm ${k + 1}: the storm fills the square; grit from its side; the streamer flies the other way`, await p.evaluate(() => HE().st.on && /hegrit/.test(HEDATA.api.roomEls.he03.querySelector('svg.hemarks').innerHTML)));
      if (k === 0 && OUT) await p.screenshot({ path: path.join(OUT, 'hethra_ipad_storm.png') });
      await p.evaluate(() => heSpot('toHE02')); want(`storm ${k + 1}: no walking away in the Scour`, /Not in the Scour/.test(await said()) && await p.evaluate(() => HE().room === 'he03'));
      await p.evaluate(i => heSpot('jar_' + HESIDES[i]), opp); want(`storm ${k + 1}: the jar the streamer points to gives its line; the pebble comes back`, /streamer is flying toward/.test(await said()) && await p.evaluate(n => HE().st.n === n && HE().st.on, k));
      await p.evaluate(i => heSpot('jar_' + HESIDES[i]), other); want(`storm ${k + 1}: a side jar gives its line`, /isn't coming from that side/.test(await said()));
      if (k === 1) { await p.reload(); await p.waitForFunction(() => typeof S !== 'undefined' && S.mode === 'hethra' && typeof HEDATA !== 'undefined' && !!HEDATA.api, null, { timeout: 20000 }).catch(() => {}); await sleep(600); await rd();
        want('a reload mid-storm keeps the storm on, the storms seen and the room', await p.evaluate(() => S.mode === 'hethra' && HE().room === 'he03' && HE().st.on && HE().st.n === 1)); await p.evaluate(() => { const o = window.say; window.say = function (t) { (window.__all = window.__all || []).push(String(t)); return o.apply(this, arguments); }; }); }
      await p.evaluate(i => heSpot('jar_' + HESIDES[i]), side); want(`storm ${k + 1}: the right jar: "Good. That one's counted."`, /That one's counted/.test(await said()) && await p.evaluate(n => HE().st.n === n + 1 && !HE().st.on, k));
      await press(/Go on/); await press(/Go on/); }
    want('after three storms every jar holds the seed\'s count', JSON.stringify(await p.evaluate(() => [0, 1, 2, 3].map(heJarNow))) === JSON.stringify(d.counts), JSON.stringify(await p.evaluate(() => [0, 1, 2, 3].map(heJarNow))) + ' vs ' + JSON.stringify(d.counts));
    await p.evaluate(() => { HEDATA.job = null; heJarLook(1); }); want('a jar seen close up shows loose pebbles and no number', await p.evaluate(() => document.querySelectorAll('#hejob circle').length === heJarNow(1) && heJarNow(1) > 0 && !document.querySelector('#hejob text')));
    await press(/Step back/);
    const early = await p.evaluate(() => (window.__all || []).filter(t => /\d/.test(t))); want('no line before the cloth holds a number', early.length === 0, early.join(' | '));
    // the cloth
    await press(/Empty the jars/); if (!(await p.evaluate(() => HEDATA.job && HEDATA.job.kind === 'cloth'))) { await p.evaluate(() => heClothStart()); await sleep(200); }
    if (OUT) await p.screenshot({ path: path.join(OUT, 'hethra_ipad_cloth.png') });
    want('the cloth fills the picture, the pebbles loose', await p.evaluate(() => !$('hejob').hidden && document.querySelectorAll('#hejob [data-k^="pb"]').length === heNums().counts[0]));
    await p.evaluate(() => { const g = document.querySelector('#hejob [data-k="pb0"]'); heJobTap({ target: g }); }); want('a tap marks a pebble with chalk', await p.evaluate(() => HE().cl.marks['0:0'] === true));
    await p.evaluate(() => { $('hen').value = '1'; $('heok').click(); }); want('a wrong count says what it did and how to count', /You said 1\. That's fewer/.test(await said()), await said());
    for (let i = 0; i < 2; i++) await p.evaluate(c => { $('hen').value = String(c); $('heok').click(); }, d.counts[i]);
    await p.reload(); await p.waitForFunction(() => typeof S !== 'undefined' && S.mode === 'hethra' && typeof HEDATA !== 'undefined' && !!HEDATA.api, null, { timeout: 20000 }).catch(() => {}); await sleep(600); await rd(); want('a reload mid-count keeps the jars counted', await p.evaluate(() => HE().cl.i === 2 && HE().cl.got[1] != null && S.mode === 'hethra'));
    await p.evaluate(() => heClothStart()); await sleep(200);
    for (let i = 2; i < 4; i++) await p.evaluate(c => { $('hen').value = String(c); $('heok').click(); }, d.counts[i]);
    want('Hussa counts the holes: the largest jar would never fit', /Eight holes in a row/.test(await said()), await said()); await press(/Go on/); want('the families agree, hands flat: one pebble for two storms', /One pebble for two storms/.test(await said()));
    await press(/Fill the board/); if (OUT) await p.screenshot({ path: path.join(OUT, 'hethra_ipad_board.png') });
    // the board
    const big = d.counts.indexOf(Math.max(...d.counts)), small = d.counts.findIndex(c => c <= 8);
    await p.evaluate(r => { for (let k = 0; k < 9; k++) heBoardTap('row' + r); }, big); want('one pebble a storm on the largest row: the row-full line', /The row is full and there are still storms left/.test(await said()), await said());
    await p.evaluate(([r, c]) => { const p = HE(); p.bd.rows = [0, 1, 2, 3].map(i => i === r ? c : p.cl.got[i] / 2); save(); heJobSvg(heBoardSvg()); }, [small, d.counts[small]]); await press(/That's the board/);
    want('one pebble a storm on a row that fits: the one-for-each line', /that's one for each storm/.test(await said()), await said());
    await p.evaluate(() => { HE().bd.rows = [1, 1, 1, 1]; save(); heJobSvg(heBoardSvg()); }); await press(/That's the board/); want('another wrong row: "That row shows n storms. The jar held c."', /shows 2 storms\. The jar held/.test(await said()), await said());
    want('after two misses: "Do one together"', (await btns()).includes('Do one together'), (await btns()).join('|'));
    await press(/Do one together/); want('the calves: I do (one pebble, two calves)', /six calves/.test(await said()) && (await btns()).includes('Your turn')); await press(/Your turn/);
    await p.evaluate(() => heJobTap({ target: document.querySelector('#hejob [data-k="ch1"]') })); want('we do: the child places the second pebble', /you finish/i.test(await said()), await said());
    await p.evaluate(() => heJobTap({ target: document.querySelector('#hejob [data-k="ch2"]') })); await press(/That's all the calves/); want('you do: three pebbles, six calves', /Three pebbles: six calves/.test(await said()), await said());
    await press(/Back to the board/); want('then back to the board, the child\'s rows kept', await p.evaluate(() => HEDATA.job.kind === 'board' && HE().bd.rows.join() === '1,1,1,1'));
    await p.evaluate(() => { HE().bd.rows = HE().cl.got.map(c => c / 2); save(); heJobSvg(heBoardSvg()); }); await press(/That's the board/); want('the right board: "The whole season, on one stone."', /whole season, on one stone/.test(await said()));
    await press(/Go on/); want('the word key, named by Teffin after the board', await p.evaluate(() => !!(S.words && S.words.key)) && /call that a key/.test(await said())); await press(/Go on/);
    // Q1, Q2
    await p.evaluate(w => heQ1(w), (big + 1) % 4); want('Q1 missed: its line', /shorter than another/.test(await said())); await p.evaluate(t => heQ1(t), big);
    const mx = Math.max(...d.counts), mn = Math.min(...d.counts);
    await p.evaluate(v => { $('hen').value = String(v); $('heok').click(); }, (mx - mn) / 2); want('Q2: half the answer: "how many more pebbles"', /how many more pebbles/.test(await said()), await said());
    await p.evaluate(v => { $('hen').value = String(v); $('heok').click(); }, mx); want('Q2: c_max: "all the storms from"', /all the storms from/.test(await said()), await said());
    await press(/Do one together/); want('the loom: I do', /Hussa's loom/.test(await said())); await press(/Your turn/); await p.evaluate(() => { $('hen').value = '2'; $('heok').click(); }); await p.evaluate(() => { $('hen').value = '4'; $('heok').click(); });
    want('the loom: we do, then you do (four skeins)', /Four more skeins/.test(await said()), await said()); await press(/Back to the board/);
    await p.evaluate(v => { $('hen').value = String(v); $('heok').click(); }, mx - mn); want('Q2 right: the word difference, named by Hussa', /calls that the difference/.test(await said()) && await p.evaluate(() => !!S.words.difference));
    const ends = []; for (let i = 0; i < 3; i++) { await press(/Go on/); ends.push(await said()); }
    want('the end: Hussa by the Grit Stone, her verdict from the child\'s own board, then Teffin', /chose by guessing/.test(ends[0]) && (big === 1 ? /Sunset\. Into Lowfold's mouth/ : /Not the sunset/).test(ends[1]) && /look at the grit/.test(ends[2]), ends.join(' | '));
    want('S.log has the storm watch', await p.evaluate(() => S.log.some(l => /Hethra: the storm watch/.test(l.what))));
    if (OUT) { await go('he03'); await sleep(500); await p.screenshot({ path: path.join(OUT, 'hethra_ipad_after.png') }); }
    want('no page errors (iPad sideways)', !errs.length, errs.slice(0, 3).join(' | ')); await ctx.close(); }
  // ---------- iPad upright and a phone: the screens, the storm buttons, the board buttons ----------
  for (const [nm, w, h] of [['upright', 820, 1180], ['phone', 390, 844]]) { const { ctx, p, errs } = await open(b, w, h, nm === 'phone');
    await p.evaluate(() => { skipIntro(); goHethra(); const p = HE(); p.f.met = true; p.f.showHow = true; p.bag.push('pouch'); save(); }); await sleep(1500);
    if (OUT) await p.screenshot({ path: path.join(OUT, `hethra_${nm}_he01.png`) });
    await p.evaluate(() => { const api = HEDATA.api, R = api.ROOMS.he03; HE().room = 'he03'; api.place('he03', R.start.x, R.start.y, R.start.face); heArrive('he03'); try { while (READ.open) readOk(true); } catch (e) {} heWait(); }); await sleep(600); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); await sleep(300);
    const jb = await p.evaluate(() => [...document.querySelectorAll('#toy button')].map(b => b.textContent));
    if (nm === 'phone') want('phone: the storm gives a button for each jar', ['sunrise', 'sunset', 'cold', 'warm'].every(s => jb.some(t => t.includes(s))), jb.join('|'));
    if (OUT) await p.screenshot({ path: path.join(OUT, `hethra_${nm}_storm.png`) });
    await p.evaluate(() => { const p = HE(), d = heNums(); p.st = { n: 3, on: false, miss: 0 }; p.f.emptied = true; p.cl.got = d.counts.slice(); save(); heBoardOpen(); }); await sleep(400);
    if (nm === 'phone') want('phone: the board gives + and − buttons for each row', await p.evaluate(() => document.querySelectorAll('#toy [data-her]').length === 4 && document.querySelectorAll('#toy [data-hem]').length === 4));
    if (OUT) await p.screenshot({ path: path.join(OUT, `hethra_${nm}_board.png`) });
    want(`${nm}: no page errors`, !errs.length, errs.slice(0, 3).join(' | ')); await ctx.close(); }
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'Hethra, slice 1: the numbers, the way there, every look, take and leave, the storm watch with every miss and both examples done together, and leaving and coming back.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();

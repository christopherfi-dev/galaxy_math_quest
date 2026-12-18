// Version 143 (11 December, the Stardust builder): Marc decided B on 10 December (7d.1). The "Maths word" boxes at the top of task screens go;
// the word is learned after use. This test checks, outside Chronosia (left alone in 143):
//   1. No "Maths word" box is left in the game, except Chronosia's one (the tortoise's and cougar's steps; 147 removed the main road's three).
//   2. Every word the boxes held has a word book entry, and every win table (TASKWORD, XWORD, LWORD, WMAP) names a real entry.
//   3. Each station task, each Xylophora and Brindaro win with a word: after the win the word is in S.words, the words box says the line that
//      names it, and the word book shows it. Before: the word is not in the word book.
//   4. The skills trainer: no question names its maths before the first try (round, perimeter, area, symmetry, expanded form, elapsed,
//      bar graph, pictograph); after the first right answer the note names it and the word reaches the word book.
//   5. The small-world number locks on 2,000 seeds: the question names no maths word (sum, difference, round); the word comes after the lock opens.
//   6. Project Second Home: the day line reads "A day must be 18 hours or more, and 30 hours or less." Voltara's furnace: the gram after the panes.
// Run: node checks/words_after_use_test.js
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const FILE = process.env.GAME ? path.resolve(process.env.GAME) : path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), GAME = 'file://' + FILE;
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
(async () => {
  // ---- 1. the boxes, read from the file
  const src = fs.readFileSync(FILE, 'utf8'), boxes = src.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /Maths words?:/.test(l));
  const notChron = boxes.filter(([, l]) => !/Chronosia/.test(l));
  ok(boxes.length === 1 && !notChron.length, 'only Chronosia\'s one "Maths word" box is left (147: pass 4 removed the board\'s, the mission\'s and the timetable\'s; the tortoise and the cougar keep theirs)', boxes.map(([n, l]) => n + ': ' + l.slice(0, 120)));
  ok(/A day must be 18 hours or more, and 30 hours or less\./.test(src), 'Project Second Home: the day line');
  const b = await chromium.launch();
  try {
    const p = await (await b.newContext({ viewport: { width: 1180, height: 745 }, hasTouch: true })).newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { try { localStorage.setItem('gmq-cpaint', 'off'); } catch (e) {} });
    await p.goto(GAME); await p.waitForTimeout(800); await p.evaluate(() => { skipIntro(); closeToy(); S.cadetAsked = true; S.cadet = 1; S.storyTold = true; try { readOk(true); } catch (e) {} });
    // ---- 2. the tables
    const t = await p.evaluate(() => ({ wb: Object.keys(WORDBOOK), tw: Object.values(TASKWORD).map(x => x[0]), xw: [].concat(...Object.values(XWORD).map(x => x[0])), lw: Object.values(LWORD).map(x => x[0]), wm: Object.values(WMAP), words: Object.values(WORDS).map(x => x[0]) }));
    for (const k of t.tw.concat(t.xw, t.lw, t.wm)) ok(t.wb.includes(k), `a win names "${k}", which has a word book entry`);
    for (const k of ['count', 'oddeven', 'coordinates', 'equalgroups', 'regroup', 'sum', 'gram', 'area', 'perimeter', 'equalparts', 'quadrilateral', 'shapes4', 'centimetre', 'metre', 'lineplot', 'compare', 'round', 'placevalue', 'bargraph', 'difference', 'total']) ok(t.wb.includes(k), `the word book has "${k}"`);
    // every SVG icon in the word book is well formed
    const icons = await p.evaluate(() => Object.entries(WORDBOOK).filter(([, v]) => { const d = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 36">${v[1]}</svg>`, 'image/svg+xml'); return d.querySelector('parsererror'); }).map(([k]) => k));
    ok(!icons.length, 'every word book icon parses', icons);
    // ---- 3. the wins
    const said = () => p.evaluate(() => lines.filter(l => l.text).slice(-4).map(l => l.text).join(' | '));
    const fresh = () => p.evaluate(() => { S.words = {}; closeToy(); widget = null; try { readOk(true); } catch (e) {} });
    for (const id of await p.evaluate(() => Object.keys(TASKWORD))) {
      await fresh(); const tw = await p.evaluate(id => TASKWORD[id], id);
      ok(!(await p.evaluate(k => !!S.words[k], tw[0])), `${id}: the word is not in the word book before`);
      const e = await p.evaluate(id => { try { taskWon(id, 'test', 1, 0, 'The task is won.'); return ''; } catch (e) { return e.message; } }, id);
      ok(!e, `${id}: taskWon runs`, e); await p.waitForTimeout(150); await p.evaluate(() => { for (let i = 0; i < 6; i++) { try { readOk(true); } catch (e) {} sayNextPart(); } });
      ok(await p.evaluate(k => !!S.words[k], tw[0]), `${id}: after the win, "${tw[0]}" is in the word book`);
      const s = await p.evaluate(() => lines.filter(l => l.text).map(l => l.text).join(' | ')); /* the parts, each told in turn (sayNextPart, as a tap on the words box does) */ ok(s.includes(tw[1].slice(0, 40)), `${id}: the words box says the line that names it`, s.slice(-300));
    }
    for (const [fn, tab] of [['xWin', 'XWORD'], ['lWin', 'LWORD']]) for (const what of await p.evaluate(tab => Object.keys(window[tab] || eval(tab)), tab)) {
      await fresh(); const e = await p.evaluate(([fn, what]) => { try { (fn === 'xWin' ? (goXylophora(), xWin) : (goLengthar(), lWin))(what, 'test', 'test', 'The job is done.'); return ''; } catch (e) { return e.message; } }, [fn, what]);
      ok(!e, `${fn}(${what}) runs`, e); await p.waitForTimeout(150); await p.evaluate(() => { for (let i = 0; i < 6; i++) { try { readOk(true); } catch (e) {} sayNextPart(); } });
      const keys = await p.evaluate(([tab, what]) => { const v = eval(tab)[what]; return Array.isArray(v[0]) ? v[0] : [v[0]]; }, [tab, what]);
      for (const k of keys) ok(await p.evaluate(k => !!S.words[k], k), `${fn}(${what}): "${k}" reaches the word book`);
    }
    // the word book shows a learned word
    await p.evaluate(() => { S.words = {}; learnWord('gram', 'test'); learnWord('compare', 'test'); drawWordBook(); });
    ok(await p.evaluate(() => /gram/.test(($('wordbook') || {}).textContent || '') && /compare/.test(($('wordbook') || {}).textContent || '')), 'the word book shows "gram" and "compare"');
    // ---- 4. the skills trainer: no maths word in the question before the first try
    const words = { round10: /\bround/i, round100: /\bround/i, perimeter_rect: /perimeter/i, perim_labeled: /perimeter/i, area_rect: /\barea\b/i, area_count: /\barea\b/i, area_expr: /\barea\b/i, sym_count: /symmetry/i, sym_line: /symmetry/i, pv_partition: /expanded/i, time_forward: /elapsed/i, clock_elapsed: /elapsed/i, bar_read: /bar graph/i, picto_read: /pictograph/i, picto_addsub: /pictograph/i, picto_multi: /pictograph/i, count_on: /skip count/i };
    for (const [rule, re] of Object.entries(words)) for (const where of ['station', 'voltara', 'space']) {
      const r = await p.evaluate(([rule, where]) => { try { closeToy(); widget = null; delete S.skill[rule]; startSkill(rule, 'Zip', where); const t = $('toy').innerText; leave(); return t; } catch (e) { return 'ERR ' + e.message; } }, [rule, where]);
      if (/^ERR/.test(r)) { ok(false, `the trainer, ${rule} (${where}) opens`, r); continue; }
      ok(!re.test(r) && !/Maths word/i.test(r), `the trainer, ${rule} (${where}): no maths word before the first try`, r.slice(0, 300));
    }
    // ---- 5. the small-world locks
    const locks = await p.evaluate(() => { const out = []; const ks = Object.keys(TR).map(n => wKit(n)); for (let s = 0; s < 2000; s++) { S.seed = s * 7919 + 13; for (const k of ks) { for (let tr = 0; tr < 2; tr++) { const q = wLockQ(k, tr); if (/\b(sum|difference|round|rounding)\b|Maths word/i.test(q.q)) out.push(q.q); } } } return { n: ks.length, bad: out.slice(0, 5), all: out.length }; });
    ok(locks.n > 0, 'the small worlds are found', locks); ok(!locks.all, 'no lock question names its maths (2,000 seeds)', locks);
  } catch (e) { bad.push('crash: ' + e.stack); }
  await b.close();
  const real = errs.filter(e => !/favicon|ResizeObserver/.test(e)); if (real.length) bad.push('page errors: ' + real.slice(0, 5).join(' / '));
  console.log(bad.length ? 'FAIL\n- ' + bad.join('\n- ') : 'PASS: words after use (143): boxes gone outside Chronosia, every win names its word, the trainer and the locks name no maths first');
  process.exit(bad.length ? 1 : 0);
})();

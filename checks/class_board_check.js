// The class board draft (docs/board/draft.html, 11 December): every number checked, and pictures at three sizes.
//   1. the page's PVER is the game's PVER, part for part (names, HP, AP)
//   2. every cadet's total HP and AP on the board is the sum of the five fitted parts, worked out here again from the game's own table (plus 4 HP, 5 AP for an upgrade card)
//   3. the ship level [Proposal] is the part levels added, plus one for each upgrade card
//   4. wins, losses and ties are counted again from the battle log (the result is from the challenger's side); across the class, wins = losses
//   5. the draws follow the game's rules: a sure part is green; no cadet has more than two gold parts; five draws give at least one gold
//   6. names: only made-up space names; each ship name is two words from the game's SHIPNAMES lists, and none is on its "never" list
//   7. view A: places run in order of wins (then fewer losses); view C: in order of names, no place shown but the viewer's own
//   8. the record of battles opens for the viewer's own row only (a cadet's iPad), and for every row on the teacher's screen; every line in it is whole sentences
//  10. ultra cards [Marc, 11 December, night]: the count on each row is the cadet's own list; the record shows which quests, each card marked a placeholder
//   9. nothing outside this machine is asked for except the game's fonts; no page errors; nothing runs past the screen's edge at any size
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/class_board_check.js [picture folder]
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), FILE = 'file://' + path.join(ROOT, 'docs', 'board', 'draft.html'), OUT = process.argv[2];
const game = fs.readFileSync(path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), 'utf8');
const GPVER = (() => { const i = game.indexOf('const PVER = {'), j = game.indexOf(']] };', game.indexOf("'Power':", i)) + 5; return (new Function('return ' + game.slice(i + 12, j)))(); })();
const SN = JSON.parse(game.match(/const SHIPNAMES = (\{.*?\});/)[1]);
const bad = []; let n = 0; const want = (l, ok, x) => { n++; console.log((ok ? 'ok   ' : 'FAIL ') + l + (!ok && x !== undefined ? ': ' + JSON.stringify(x).slice(0, 400) : '')); if (!ok) bad.push(l); };
(async () => { const b = await chromium.launch(), errs = [], outside = [];
  const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, deviceScaleFactor: OUT ? 2 : 1 }), p = await ctx.newPage();      /* pictures for people: pixel ratio 2 */ p.on('pageerror', e => errs.push(e.message));
  await ctx.route(u => !/^(file|data):/.test(u.protocol) && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname), r => { outside.push(r.request().url()); r.abort(); });
  await p.goto(FILE); await p.waitForTimeout(400);
  const D = await p.evaluate(() => ({ PVER, BOARD, UPGRADE }));
  // 1
  const diffs = []; Object.keys(GPVER).forEach(k => GPVER[k].forEach((v, i) => { const w = (D.PVER[k] || [])[i] || []; if (v[0] !== w[0] || v[1] !== w[1] || v[2] !== w[2]) diffs.push([k, i, v.slice(0, 3), w]); }));
  want("1. the page's PVER is the game's (20 parts: names, HP and AP)", !diffs.length && Object.keys(D.PVER).length === 5, diffs);
  want('   the upgrade card adds 4 HP and 5 AP, as the battle\'s upgrade cards say', D.UPGRADE.hp === 4 && D.UPGRADE.ap === 5 && /"op": "upgrade", "hp": 4, "ap": 5/.test(fs.readFileSync(path.join(ROOT, 'docs', 'battle', 'index.html'), 'utf8')));
  // 2, 3: from the game's table, here
  const PARTS = ['Engine Core', 'Navigation', 'Shield', 'Weapons', 'Power'];
  const mine = c => { const up = c.upgrades.map(u => u[2]); let hp = 0, ap = 0, lv = up.length; PARTS.forEach(q => { const i = c.pv[q].i, v = GPVER[q][i]; hp += v[1] + (up.includes(q) ? 4 : 0); ap += v[2] + (up.includes(q) ? 5 : 0); lv += i + 1; }); return { hp, ap, lv }; };
  const shown = await p.evaluate(() => [...document.querySelectorAll('.row')].map(r => ({ id: r.dataset.id, hp: +r.querySelector('.hp b').textContent, ap: +r.querySelector('.ap b').textContent, lv: +r.querySelector('.lvl b').textContent,
    sums: [...r.querySelectorAll('.sum')].map(s => s.textContent), w: +r.querySelector('.w b').textContent, l: +r.querySelector('.l b').textContent, t: +r.querySelector('.t b').textContent })));
  const off = []; D.BOARD.cadets.forEach(c => { const m = mine(c), s = shown.find(x => x.id === c.id); if (!s || s.hp !== m.hp || s.ap !== m.ap || s.lv !== m.lv) off.push([c.name, m, s]);
    const sm = s && s.sums.map(t => t.match(/: ([\d +]+) = (\d+)/)); if (!sm || sm.some(x => !x || x[1].split(' + ').reduce((a, y) => a + +y, 0) !== +x[2])) off.push([c.name, 'sum written out', s && s.sums]); });
  want(`2. every total HP and AP on the board is the sum of the fitted parts (14 cadets), and each sum written out adds up`, shown.length === 14 && !off.length, off);
  want('3. every ship level [Proposal] is the part levels added, plus one for each upgrade card', !off.some(o => o[1] && o[1].lv !== undefined && o[2] && o[2].lv !== o[1].lv));
  // 4
  const rec = {}; D.BOARD.cadets.forEach(c => rec[c.id] = { w: 0, l: 0, t: 0 });
  D.BOARD.battles.filter(x => x.status === 'done').forEach(x => { const r = x.result; rec[x.a.id][r === 'won' ? 'w' : r === 'lost' ? 'l' : 't']++; rec[x.b.id][r === 'won' ? 'l' : r === 'lost' ? 'w' : 't']++; });
  const wl = D.BOARD.cadets.filter(c => { const s = shown.find(x => x.id === c.id), r = rec[c.id]; return s.w !== r.w || s.l !== r.l || s.t !== r.t; }).map(c => c.name);
  const tw = Object.values(rec).reduce((a, r) => a + r.w, 0), tl = Object.values(rec).reduce((a, r) => a + r.l, 0);
  want(`4. wins, losses and ties match the battle log for every cadet; across the class ${tw} wins and ${tl} losses`, !wl.length && tw === tl, wl);
  const fields = ['bid', 'kind', 'rule', 'started', 'status', 'seed', 'a', 'b'], miss = D.BOARD.battles.filter(x => fields.some(f => !(f in x)) || (x.status === 'done' && !['won', 'lost', 'tie'].includes(x.result)) || !x.ended);
  want("   every battle has the server's fields (bid, kind, rule, started, ended, status, seed, a, b; a finished one its result and moved)", !miss.length, miss.slice(0, 2));
  const mv = D.BOARD.battles.filter(x => x.status === 'done' && (x.kind === 'challenge' ? (x.result === 'tie') !== !x.moved : !!x.moved));
  want('   a card moves only in a challenge that someone won, and always then', !mv.length, mv.slice(0, 2));
  // 5
  const rules = D.BOARD.cadets.filter(c => { const v = PARTS.map(q => c.pv[q]); return v.some(o => o.how !== 'draw' && o.i !== 1) || v.filter(o => o.i === 3).length > 2 || (v.every(o => o.how === 'draw') && !v.some(o => o.i === 3)); }).map(c => c.name);
  want("5. the draws follow the game's rules (a sure part is green; at most two gold; five draws give a gold)", !rules.length, rules);
  // 6
  const OK = ['Nova', 'Orbit', 'Lyra', 'Vega', 'Altair', 'Sirius', 'Rigel', 'Deneb', 'Juno', 'Cosmo', 'Astra', 'Kepler', 'Polaris', 'Mira'];
  const nm = D.BOARD.cadets.filter(c => !OK.includes(c.name) || !(() => { const [a, z, ...rest] = c.ship.split(' '); return !rest.length && SN.first.includes(a) && SN.second.includes(z) && !SN.never.includes(c.ship); })());
  want('6. only made-up space names; every ship name is from the game\'s lists and none is on its "never" list', !nm.length && new Set(D.BOARD.cadets.map(c => c.ship)).size === 14, nm.map(c => c.name + ': ' + c.ship));
  const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
  const uc = await p.evaluate(() => [...document.querySelectorAll('.row')].map(r => ({ id: r.dataset.id, t: r.querySelector('.ultra').textContent })));
  const ub = D.BOARD.cadets.filter(c => { const t = uc.find(x => x.id === c.id).t, n = c.ultra.length; return t !== (n === 0 ? 'No ultra card yet.' : n === 1 ? 'One ultra card.' : words[n] + ' ultra cards.') || new Set(c.ultra.map(u => u.quest)).size !== n || c.ultra.some(u => !D.BOARD.quests.includes(u.quest)); }).map(c => c.name);
  want('10. every row shows its ultra card count, the length of the cadet\'s own list (no quest twice, each a quest on the list)', !ub.length, ub);
  // 7: view A
  const A = await p.evaluate(() => [...document.querySelectorAll('.row')].map(r => ({ id: r.dataset.id, place: +(r.querySelector('.place').firstChild.textContent) })));
  const orderOk = A.every((x, k) => { if (!k) return x.place === 1; const a = rec[A[k - 1].id], z = rec[x.id]; return (a.w > z.w || (a.w === z.w && a.l <= z.l)) && (x.place === (a.w === z.w && a.l === z.l ? A[k - 1].place : k + 1)); });
  want('7. view A: places run in order of wins, then fewer losses; the same wins and losses share a place', orderOk, A.map(x => x.place).join(' '));
  const kid = D.BOARD.cadets.find(c => c.name === 'Lyra');
  await p.selectOption('#who', kid.id); await p.click('[data-view="C"]'); await p.waitForTimeout(150);
  const C = await p.evaluate(id => ({ names: [...document.querySelectorAll('.row .cad b')].map(b => b.firstChild.textContent.replace('Cadet ', '')), places: [...document.querySelectorAll('.place')].map(x => x.textContent.trim()),
    mine: [...document.querySelectorAll('.myplace')].map(x => ({ t: x.textContent, own: x.closest('.row').dataset.id === id })), opens: [...document.querySelectorAll('[data-rec]')].map(x => x.dataset.rec) }), kid.id);
  want('   view C: in order of names, with no place shown but the viewer\'s own', C.names.join() === C.names.slice().sort().join() && C.places.every(t => /^[A-Z]$/.test(t)) && C.mine.length === 1 && C.mine[0].own && /^Your place: \d+(st|nd|rd|th) of 14\.$/.test(C.mine[0].t), C);
  // 8
  want("8. on a cadet's iPad only their own record opens", C.opens.length === 1 && C.opens[0] === kid.id, C.opens);
  await p.click(`[data-rec="${kid.id}"]`); await p.waitForTimeout(150);
  const R = await p.evaluate(() => ({ on: document.getElementById('veil').classList.contains('on'), lead: document.querySelector('.rec .lead').textContent, lines: [...document.querySelectorAll('.fight p')].map(x => x.textContent), n: document.querySelectorAll('.fight').length }));
  const kidAll = D.BOARD.battles.filter(x => x.a.id === kid.id || x.b.id === kid.id).length;
  want(`   Lyra's record opens with all ${kidAll} of the cadet's battles, and every line ends as a sentence`, R.on && R.n === kidAll && R.lines.every(t => /[.!?]$/.test(t.trim())) && /^You have had \w+ finished battles?: \w+ won, \w+ lost and \w+ tied\./.test(R.lead) && !/\bno (won|lost|tied)\b/.test(R.lead), R);
  if (OUT) { fs.mkdirSync(OUT, { recursive: true }); await p.screenshot({ path: path.join(OUT, 'board_record_1180.png') }); }
  // 10
  const U = await p.evaluate(() => ({ got: [...document.querySelectorAll('.ucard:not(.missing) b')].map(x => x.textContent), all: document.querySelectorAll('.ucard').length,
    ph: [...document.querySelectorAll('.ucard:not(.missing) small')].every(x => /placeholder/i.test(x.textContent)), say: document.querySelector('.rec h4 + p').textContent }));
  want(`10. Lyra's record shows the ultra cards by quest (${kid.ultra.length} of ${D.BOARD.quests.length}), each marked a placeholder, in a whole sentence`, U.got.join() === kid.ultra.map(u => u.quest).join() && U.all === D.BOARD.quests.length && U.ph && /\.$/.test(U.say.trim()) && /^You have /.test(U.say), U);
  await p.keyboard.press('Escape'); await p.selectOption('#who', 'teacher'); await p.waitForTimeout(100);
  want("   on the teacher's screen every record opens", (await p.evaluate(() => document.querySelectorAll('[data-rec]').length)) === 14);
  // 9: three sizes, both views; no line runs off the screen
  for (const [nm2, W, H] of [['ipad_side', 1180, 745], ['ipad_up', 820, 1180], ['phone', 390, 844]]) {
    await p.setViewportSize({ width: W, height: H });
    for (const v of ['A', 'C']) { await p.selectOption('#who', v === 'C' ? kid.id : 'teacher'); await p.click(`[data-view="${v}"]`); await p.waitForTimeout(200);
      const o = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: innerWidth, clip: [...document.querySelectorAll('.row *')].filter(e => { const r = e.getBoundingClientRect(), q = e.closest('.row').getBoundingClientRect(); return r.width && (r.right > q.right + 1 || r.left < q.left - 1); }).length }));
      want(`9. ${nm2}, view ${v}: nothing runs past the screen's or a row's edge`, o.sw <= o.w && o.clip === 0, o);
      if (OUT) await p.screenshot({ path: path.join(OUT, `board_${v}_${nm2}.png`), fullPage: v === 'A' && nm2 === 'ipad_side' }); }
    if (OUT) { await p.click(`[data-more="${kid.id}"]`); await p.waitForTimeout(100); const el = await p.$(`.row[data-id="${kid.id}"]`); await el.screenshot({ path: path.join(OUT, `board_row_open_${nm2}.png`) }); }
  }
  want('   no page errors, and nothing asked of any other host but the game\'s fonts', !errs.length && !outside.length, errs.concat(outside));
  await b.close(); console.log(bad.length ? `FAILED ${bad.length} of ${n}` : `RESULT: PASS (${n} checks)`); process.exit(bad.length ? 1 : 0); })();

// [147] Each cadet's own clock board on Chronosia (D1 A, by pass 3a addendum 1). Runs the game's own rule (the CBOARD block in the game file) in Node.
//   1. 10,000 seeds: four minute slips (one on a starship hour after 12), one hour slip past 23, three true clocks each with AM or PM;
//      no 0-hour reading; no slipped clock true in the 0 or 12 hour; no clock past both 59 and 23; no reading or answer matches a spare's
//      (1:62, 2:02, 24:10, 0:10, 13:20, 1:20, 7:50, 6:40), by hour and minute with the mark ignored; the same board for the same seed;
//      no minute slip has hour 1 (each is bigger than the 1:62 spare: the main thread, 12 December).
//   2. A model of the board: on 400 seeds, every hour 0 to 29, every minute 0 to 99 and every mark (AM, PM, none) on every clock,
//      and exactly the right entries pass (worked out here another way, from the true time).
//   3. Marc's eight (with clock 8 as 2:90) under the same rule give exactly the addendum's list (part 7).
//   4. The spare rule on 20,000 random states of the board, and the clock the Keeper speaks about agrees with the spare (147.2).
// Run: node checks/chronosia_board_rule_check.js        (prints five sample boards)
const fs = require('fs'), path = require('path');
const g = fs.readFileSync(path.join(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), 'utf8');
const wl = g.split('\n').find(l => l.startsWith('const wrng = ')); const a = g.indexOf('/* CBOARD: start'), z = g.indexOf('/* CBOARD: end */');
if (!wl || a < 0 || z < 0) { console.log('RESULT: FAIL (the CBOARD block or wrng is not in the game)'); process.exit(1); }
const M = new Function(wl + '\n' + g.slice(a, z) + '\nreturn { wrng, cBoard, cRead, cClockTrue, cFault, cSparePick, cFocus, cShow, CSPARE_HM };')();
const bad = [], B = m => { if (bad.length < 40) bad.push(m); }, fmt = c => `${c.h}:${String(c.m).padStart(2, '0')}${c.mk ? ' ' + c.mk : ''}`;
const SP = [[1, 62], [2, 2], [24, 10], [0, 10], [13, 20], [1, 20], [7, 50], [6, 40]], sp = (h, m) => SP.some(s => s[0] === h && s[1] === m);
const H24 = t => [Math.floor(t / 60), t % 60], H12 = t => [Math.floor(t / 60) % 12 || 12, t % 60];
// 1. the rule on 10,000 seeds
const stats = { minH: {}, hourH: {}, am: 0, pm: 0 };
for (let s = 1; s <= 10000; s++) { const b = M.cBoard(s); if (!b) { B(`seed ${s}: no board`); continue; }
  if (JSON.stringify(b) !== JSON.stringify(M.cBoard(s))) B(`seed ${s}: not the same board twice`);
  if (b.length !== 8) B(`seed ${s}: ${b.length} clocks`);
  const mins = b.filter(c => c.k === 'min'), hrs = b.filter(c => c.k === 'hour'), tru = b.filter(c => c.k === 'true');
  if (mins.length !== 4 || hrs.length !== 1 || tru.length !== 3) B(`seed ${s}: kinds ${mins.length}/${hrs.length}/${tru.length}`);
  if (mins.filter(c => c.h > 12).length !== 1) B(`seed ${s}: not exactly one minute slip on a starship hour after 12`);
  b.forEach((c, i) => { const w = `seed ${s} clock ${i + 1} (${fmt(c)})`;
    // the true time, worked out again: a minute slip carries one hour; the hour slip goes back to 0 after 23; a true clock is its own time
    const t = c.k === 'min' ? (c.h + 1) * 60 + c.m - 60 : c.k === 'hour' ? (c.h - 24) * 60 + c.m : ((c.h % 12) + (c.mk === 'PM' ? 12 : 0)) * 60 + c.m;
    if (t !== c.t) B(`${w}: true time ${c.t}, worked out ${t}`);
    if (c.k === 'min' && !(c.m >= 60 && c.m <= 99 && c.h <= 23 && !c.mk)) B(`${w}: not a plain minute slip`);
    if (c.k === 'min' && c.h < 2) B(`${w}: a minute slip with hour ${c.h}: it must be bigger than the 1:62 spare (the main thread, 12 December)`);
    if (c.k === 'hour' && !(c.h >= 24 && c.m <= 59 && !c.mk)) B(`${w}: not a plain hour slip`);
    if (c.k === 'true' && !(c.mk && c.h >= 1 && c.h <= 12 && c.m <= 59)) B(`${w}: a true clock without AM or PM`);
    if (c.h === 0) B(`${w}: a 0-hour reading`); if (c.m > 59 && c.h > 23) B(`${w}: past both 59 and 23`);
    if (c.k !== 'true' && (H24(c.t)[0] === 0 || H24(c.t)[0] === 12)) B(`${w}: a slipped clock true in the 0 or 12 hour`);
    if (sp(c.h, c.m) || sp(...H24(c.t)) || sp(...H12(c.t))) B(`${w}: matches a spare`);
    if (c.k === 'min') stats.minH[c.h] = (stats.minH[c.h] || 0) + 1; if (c.k === 'hour') stats.hourH[c.h] = (stats.hourH[c.h] || 0) + 1; if (c.mk === 'AM') stats.am++; if (c.mk === 'PM') stats.pm++; }); }
// 2. the model: every hour 0-29, minute 0-99, mark, on every clock of 400 boards
let tried = 0, passed = 0;
const right = (c, h, m, mk) => { const [H, mm] = H24(c.t), [h12] = H12(c.t), half = c.t >= 720 ? 'PM' : 'AM'; if (m !== mm) return false;
  if (mk) return mk === half && h === h12;            // a mark: only the true half, written 1 to 12
  return h === h12 || (h === H && (H === 0 || H >= 13)); };      // plain: 1 to 12 (read in the gear's half), or the starship hour
for (let s = 1; s <= 400; s++) { const b = M.cBoard(s * 37); b.forEach((c, i) => { for (let h = 0; h <= 29; h++) for (let m = 0; m <= 99; m++) for (const mk of ['', 'AM', 'PM']) {
  if (mk && (h < 1 || h > 12)) continue;      // the board offers AM or PM only for hours 1 to 12
  tried++; const got = M.cClockTrue(c, [h, m, mk]), want = right(c, h, m, mk); if (got) passed++; if (got !== want) B(`seed ${s * 37} clock ${i + 1} (${fmt(c)}): ${h}:${m} ${mk || 'plain'} gives ${got}, should be ${want}`); } }); }
// 3. Marc's eight, with clock 8 as 2:90 [Decided], against the addendum's part 7
const MARC = [['3:67', 'min', '', 247, ['4:07', '4:07 AM']], ['12:15', 'true', 'PM', 735, ['12:15', '12:15 PM']], ['14:75', 'min', '', 915, ['3:15', '3:15 PM', '15:15']], ['9:42', 'true', 'AM', 582, ['9:42', '9:42 AM']],
  ['25:00', 'hour', '', 60, ['1:00', '1:00 AM']], ['7:99', 'min', '', 519, ['8:39', '8:39 AM']], ['5:30', 'true', 'PM', 1050, ['5:30', '5:30 PM', '17:30']], ['2:90', 'min', '', 210, ['3:30', '3:30 AM']]];
MARC.forEach(([rd, k, mk, t, list]) => { const [h, m] = rd.split(':').map(Number), c = { k, h, m, mk, t }, got = [];
  for (let hh = 0; hh <= 29; hh++) for (let mm = 0; mm <= 99; mm++) for (const x of ['', 'AM', 'PM']) { if (x && (hh < 1 || hh > 12)) continue; if (M.cClockTrue(c, [hh, mm, x])) got.push(`${hh}:${String(mm).padStart(2, '0')}${x ? ' ' + x : ''}`); }
  if (got.sort().join() !== list.slice().sort().join()) B(`Marc's ${rd}: the board takes ${got.join(', ')}; the addendum lists ${list.join(', ')}`); });
// 4. the spare rule on random states
const r = M.wrng(99), pick = { '1:62': 0, '24:10': 0, '13:20': 0, '7:50': 0, '6:40': 0 };
for (let n = 0; n < 20000; n++) { const b = M.cBoard(1 + Math.floor(r() * 99990)), E = {};
  b.forEach((c, j) => { const x = r(); const tt = H12(c.t), half = c.t >= 720 ? 'PM' : 'AM', other = half === 'AM' ? 'PM' : 'AM';
    if (x < .25) return; if (x < .45) E[j] = [tt[0], tt[1], '']; else if (x < .6) E[j] = [tt[0], tt[1], other]; else if (x < .75) E[j] = [tt[0], tt[1], half]; else E[j] = [Math.floor(r() * 30), Math.floor(r() * 100), r() < .5 ? '' : half]; if (E[j][2] && (E[j][0] < 1 || E[j][0] > 12)) E[j][2] = ''; });
  const want = (() => { let i = b.findIndex((c, j) => c.k !== 'true' && !M.cClockTrue(c, E[j]) && !(E[j] && E[j][2] && M.cRead(E[j][0], E[j][1], '', c.t) === c.t)); if (i >= 0) return b[i].k === 'hour' ? '24:10' : '1:62';
    i = b.findIndex((c, j) => c.k !== 'true' && !M.cClockTrue(c, E[j])); if (i >= 0) return b[i].t >= 720 ? '13:20' : '7:50'; return b.some((c, j) => !M.cClockTrue(c, E[j])) ? '6:40' : null; })();
  const got = M.cSparePick(b, E); if (got !== want) B(`spare rule: got ${got}, want ${want}`); if (got) pick[got]++;
  if (got) { const fi = M.cFocus(b, E), fk = b[fi], ff = M.cFault(fk, E[fi]), kind = ff === 'slip' ? (fk.k === 'hour' ? '24:10' : '1:62') : ff === 'mark' && fk.k !== 'true' ? (fk.t >= 720 ? '13:20' : '7:50') : '6:40';
    if (kind !== got) B(`the clock the Keeper speaks about (${fi + 1}, ${ff}) is not the one the spare is about (${got})`); } }      /* [147.2] the spoken clock and the spare agree */
console.log('Five sample boards (seed: the eight windows, then the true times):');
[1, 2, 3, 4, 5].forEach(s => { const b = M.cBoard(s); console.log(`  seed ${s}: ${b.map(fmt).join(' | ')}`); console.log(`          true: ${b.map(c => { const t = H12(c.t); return `${t[0]}:${String(t[1]).padStart(2, '0')} ${c.t >= 720 ? 'PM' : 'AM'}`; }).join(' | ')}`); });
console.log(`Model: ${tried} entries tried on 400 boards, ${passed} passed (each one a clock's true time, written one of its right ways).`);
console.log('Minute-slip hours used:', JSON.stringify(stats.minH), ' hour-slip hours:', JSON.stringify(stats.hourH), ` true clocks: ${stats.am} AM, ${stats.pm} PM`);
console.log('Spares picked on 20,000 states:', JSON.stringify(pick));
bad.forEach(m => console.log('  BAD: ' + m)); console.log('RESULT:', bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0);

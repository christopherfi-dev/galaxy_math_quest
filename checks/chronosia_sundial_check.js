// [147.6] The Quake Hill sundial's lock (129.6, brought into the 147 line): "A child's chalk mark on the dial says h:mm. Now the shadow is stuck at 5:04.
//   How many minutes did the shadow walk?" Runs the game's own lock (FLOCK.stuck) on 20,000 seeds and checks, worked out another way:
//   the chalk time is 2:30 to 4:58 in the afternoon, to the minute, before 5:04; the answer is the minutes from it to 5:04 (6 to 154); the time in the words
//   reads back to the same minute; 5:04 is the main road's own minute (the last quake ends then: CQUAKES); and every start minute 2:30 to 4:58 can come up.
// Run: node checks/chronosia_sundial_check.js
const fs = require('fs'), path = require('path');
const g = fs.readFileSync(path.join(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), 'utf8'), line = s => g.split('\n').find(l => l.trimStart().startsWith(s));
const wl = line('const wrng = '), ft = line('const FTIME = '), st = line('stuck: (r, o) => '), cq = line('const CQUAKES = '), fq = line('function fQ(');
if (!wl || !ft || !st || !cq || !fq) { console.log('RESULT: FAIL (a piece is missing from the game)'); process.exit(1); }
const M = new Function(`${wl}\n${ft}\n${cq.replace(/\/\*.*$/, '')}\nconst FLOCK = { ${st.trim().replace(/,\s*$/, '')} };\nreturn { wrng, FTIME, FLOCK, CQUAKES };`)();
const seedOf = fq.match(/\* 13[^)]*\)/); const bad = [], B = m => { if (bad.length < 20) bad.push(m); };
if (M.CQUAKES[M.CQUAKES.length - 1][1] !== 304 + 720) B(`the last quake should end at 5:04 PM (1024), the game has ${M.CQUAKES[M.CQUAKES.length - 1][1]}`);
const seen = new Set(); let lo = 1e9, hi = -1;
for (let s = 1; s <= 20000; s++) { const r = M.wrng(s * 7919 + 13), q = M.FLOCK.stuck(r, { lead: 'A child\'s chalk mark on the dial says' });
  const mt = q.q.match(/says (\d+):(\d\d)\. Now the shadow is stuck at 5:04\./); if (!mt) { B(`seed ${s}: the words do not read: ${q.q}`); continue; }
  const t = +mt[1] * 60 + +mt[2]; seen.add(t); lo = Math.min(lo, q.a); hi = Math.max(hi, q.a);
  if (t < 150 || t > 298) B(`seed ${s}: chalk time ${mt[1]}:${mt[2]} is outside 2:30 to 4:58`);
  if (q.a !== 304 - t) B(`seed ${s}: answer ${q.a}, worked out ${304 - t}`);
  if (+mt[1] < 2 || +mt[1] > 4) B(`seed ${s}: hour ${mt[1]}`);
  if (q.unit !== 'minutes') B(`seed ${s}: unit ${q.unit}`); }
for (let t = 150; t <= 298; t++) if (!seen.has(t)) B(`start minute ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} never comes up`);
console.log(`20,000 seeds: answers ${lo} to ${hi} minutes; ${seen.size} different chalk times (2:30 to 4:58 is 149).`);
bad.forEach(m => console.log('  BAD: ' + m)); console.log('RESULT:', bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0);

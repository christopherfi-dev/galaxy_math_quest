// Makes the pictures for the trips from KIS to every galaxy.   node bake.js   (about a minute)   or   node bake.js numerix   for the ones with that in their name
// The five galaxies and KIS Station are Gemini's paintings from 30 December, cut out again at full size.
// The dark planets are drawn here in the same way as the planets a child can land on (../art/bake.js). There are four kinds, and each galaxy has its own:
// no air (holes from rocks), melted, frozen, and all cloud. Zephyron follows Marc's 2023 page: fields of singing grass, and a drink that turns from mango to blueberry.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const KIS = path.join(__dirname, '../../archive/2026-12-30-gemini-26'), OLD = fs.readFileSync(path.join(__dirname, '../art/bake.js'), 'utf8');
const uri = f => `data:image/${f.endsWith('jpg') ? 'jpeg' : 'webp'};base64,` + fs.readFileSync(f).toString('base64');
const shared = OLD.slice(OLD.indexOf('const hash ='), OLD.indexOf('Object.assign(window,'));
const more = `
const PITS = Array.from({ length: 34 }, (_, i) => { const a = hash(i, 3, 1) * 6.283, z = hash(i, 4, 2) * 1.5 - .5, r = Math.sqrt(Math.max(0, 1 - z * z)); return [Math.cos(a) * r, Math.sin(a) * r, z, .05 + .17 * Math.pow(hash(i, 5, 3), 2)]; });
const at = (x, y, z, o) => [x + o * 1.7, y - o * .9, z + o * 2.3];      /* another place on the same kind of ground, so no two planets match */
const airless = (o, rim, cols, hole, edge) => ({ rim, s(x, y, z) { const [X, Y, Z] = at(x, y, z, o), f = fbm(X * 6, Y * 6, Z * 6), n = fbm(X * 1.7 + 4, Y * 1.7, Z * 1.7), t = o * 1.3, cx = x * Math.cos(t) - y * Math.sin(t), cy = x * Math.sin(t) + y * Math.cos(t); let c = ramp(cols.map(hx), n * 1.5 - .25 + (f - .5) * .5);
  for (const [a, b, e, r] of PITS) { const d = Math.hypot(cx - a, cy - b, z - e) / r; if (d < 1) c = mix(c, hole, .7 * sm(1, .55, d)); else if (d < 1.28) c = mix(c, edge, .6 * sm(1.28, 1.02, d)); } return c; } });
const molten = (o, rim, cols, a, b, much) => ({ rim, s(x, y, z) { [x, y, z] = at(x, y, z, o); const q = fbm(x * 2 + 1, y * 2, z * 2), n = fbm(x * 3 + q * 2.6, y * 3 + q * 1.4, z * 3), f = fbm(x * 9, y * 9, z * 9), hot = ramp(cols.map(hx), (n - .3) * 2.3 + (f - .5) * .3);
  return mix(hot, mix(a, b, f), sm(much, much + .09, fbm(x * 2.6 + 7, y * 2.6 + 3, z * 2.6))); } });
const cloudy = (o, rim, cols, k, storm) => ({ rim, s(x, y, z) { const [X, Y, Z] = at(x, y, z, o), w = fbm(X * 2.2, Y * 9, Z * 2.2) - .5, b = y * k + w * 1.5; let c = ramp(cols.map(hx), (Math.sin(b * 1.9 + o) * .5 + .5) * .8 + (fbm(X * 5, Y * 22, Z * 5) - .5) * .5 + .08);
  const sx = (x - storm[0]) / .24, sy = (y - storm[1]) / .12, d = Math.hypot(sx, sy); if (d < 1.15) { const sw = Math.sin(Math.atan2(sy, sx) * 2 + d * 9); c = mix(c, mix(storm[2], storm[3], sw * .5 + .5), sm(1.15, .8, d)); } return c; } });
const frozen = (o, rim, cols, crack, fine, big) => ({ rim, s(x, y, z) { [x, y, z] = at(x, y, z, o); const n = fbm(x * 2 + 8, y * 2, z * 2), f = fbm(x * 8, y * 8, z * 8), e = cells(x + 5, y + 2, z + 6, big)[0], e2 = cells(x + 1, y + 7, z + 2, big * 2.4)[0]; let c = ramp(cols.map(hx), n * 1.6 - .3 + (f - .5) * .4);
  c = mix(crack, c, sm(.015, .075, e)); return mix(fine, c, .55 + .45 * sm(.01, .05, e2)); } });
const STORM = [.28, .33, [196, 84, 66], [248, 190, 150]];
Object.assign(WORLD, {
  airless: airless(0, '#aeb4c8', ['#6b6a74', '#8f8c90', '#b9b3ac'], [58, 56, 68], [214, 208, 200]),
  molten: molten(0, '#ff9a5a', ['#b3240f', '#ee5a18', '#ffad33', '#ffe89a'], [44, 26, 34], [88, 52, 50], .47),
  cloudy: cloudy(0, '#ffe2c0', ['#8d5f86', '#c98f7e', '#f0cf9f', '#fff0d2', '#d9a07c', '#a86f84'], 4.6, STORM),
  frozen: frozen(0, '#d6f4ff', ['#8fc0de', '#c4e4f2', '#f3fbff'], [62, 118, 172], [128, 178, 214], 2.1),
  /* Numerix: rust, violet cloud, green ice, and a cinder that is nearly cold */
  numerix_airless: airless(2, '#e8b890', ['#7a4630', '#a8643f', '#d09a6c'], [74, 40, 34], [236, 190, 146]),
  numerix_molten: molten(3, '#ff7a4a', ['#7d1620', '#d8331c', '#ff8a2a', '#ffd76a'], [30, 24, 40], [66, 50, 66], .4),
  numerix_cloudy: cloudy(4, '#d9c8ff', ['#4c3f8f', '#7a63b8', '#b59be0', '#e9dcff', '#8f78cc', '#5b4a9e'], 5.6, [-.3, -.28, [112, 78, 190], [236, 214, 255]]),
  numerix_frozen: frozen(5, '#d2ffe9', ['#7cc4b4', '#b8ead8', '#effff6'], [40, 122, 116], [112, 186, 172], 1.7),
  /* Databa: slate, yellow sulphur cloud, a red melt, pink ice */
  databa_airless: airless(6, '#9fb6d8', ['#3d4a66', '#5c6c8c', '#8f9fba'], [34, 40, 60], [168, 184, 214]),
  databa_molten: molten(7, '#ffb04a', ['#c2410c', '#f97316', '#fcd34d', '#fff3b0'], [56, 30, 26], [104, 66, 48], .5),
  databa_cloudy: cloudy(8, '#fff0b0', ['#9a7a2c', '#d0ab46', '#f2dc8a', '#fff8cf', '#e0bf5c', '#b08f38'], 3.8, [.34, -.3, [176, 122, 40], [255, 238, 176]]),
  databa_frozen: frozen(9, '#ffe2f0', ['#d79ab8', '#f2c9dc', '#fff3f9'], [150, 82, 122], [210, 150, 182], 2.4),
  /* Geometrica: a pale stone, teal cloud, violet ice, a melt with a green skin */
  geometrica_airless: airless(10, '#e6e0c8', ['#8a8468', '#b5ae8c', '#dcd6b8'], [84, 78, 62], [244, 238, 214]),
  geometrica_molten: molten(11, '#ff8f6a', ['#9a1f3a', '#e2444a', '#ff9a5c', '#ffe0a0'], [26, 44, 42], [56, 84, 74], .44),
  geometrica_cloudy: cloudy(12, '#b8fff0', ['#1f6f74', '#3c9c9a', '#86d4c4', '#dafcf0', '#58b4ac', '#2c8286'], 5, [.26, .3, [30, 110, 124], [200, 255, 238]]),
  geometrica_frozen: frozen(13, '#e6dcff', ['#9a92d8', '#c8c2f2', '#f5f2ff'], [92, 80, 170], [158, 148, 216], 1.9),
  zephyron: { rim: '#d8ffb0', s(x, y, z) { const q = fbm(x * 1.3 + 3, y * 1.3 + 8, z * 1.3), n = fbm(x * 1.9 + q * 1.5 + 2, y * 1.9 + 5, z * 1.9 + q), f = fbm(x * 8, y * 8, z * 8), sea = sm(.5, .46, n);
    const wave = Math.sin((x * 1.1 + y * 2.3 + fbm(x * 2.4, y * 2.4, z * 2.4) * 2.6) * 15) * .5 + .5;      /* grass in long rows, as if something is singing through it */
    let land = ramp(['#2f9a5a', '#63c566', '#b4e36a', '#e9f59a'].map(hx), (n - .46) * 3.2 + (f - .5) * .35 + .12); land = mix(land, mix([36, 128, 84], [214, 248, 150], wave), .34);
    let drink = ramp(['#ffb02e', '#ff8a4c', '#f2609a', '#a95fd8', '#5f62e0'].map(hx), y * .5 + .5 + (fbm(x * 2 + 9, y * 3, z * 2) - .5) * .8); drink = mix(drink, [255, 244, 224], .55 * sm(.1, .0, Math.abs(n - .455)) * sm(.35, .6, f));
    let c = mix(land, drink, sea); const cl = fbm(x * 2.6 + 11, y * 5.4 + 1, z * 2.6); return mix(c, [255, 255, 255], .8 * sm(.56, .7, cl)); } } });
/* a planet of cloud, with a ring that passes behind it and in front of it */
function ringed(D, id, ink) { const [c, g] = sheet(Math.round(D * 1.9), Math.round(D * 1.16)), X = c.width / 2, Y = c.height / 2, half = front => { g.save(); g.translate(X, Y); g.rotate(-.2); g.beginPath(); g.rect(-c.width, front ? 0 : -c.height, c.width * 2, c.height); g.clip();
    for (let i = 0; i < 60; i++) { const r = D * (.6 + i * .0052); if (i > 33 && i < 39) continue; g.strokeStyle = 'rgba(' + (ink || ['255,232,200,', '196,168,160,'])[front ? 0 : 1] + (.16 + .6 * hash(i, 9, 2)) + ')'; g.lineWidth = D * .0058; g.beginPath(); g.ellipse(0, 0, r, r * .22, 0, 0, 7); g.stroke(); } g.restore(); };
  half(false); g.drawImage(planet(id || 'cloudy', D), X - D / 2, Y - D / 2); half(true); return c; }
/* one galaxy out of the painting: the dark sky around it fades away, the light stays */
function cut(img, x, y, w, D) { const [c, g] = sheet(D, D); g.imageSmoothingQuality = 'high'; g.drawImage(img, x - w / 2, y - w / 2, w, w, 0, 0, D, D); const im = g.getImageData(0, 0, D, D), d = im.data;
  for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) { const k = (j * D + i) * 4, r = Math.hypot(i - D / 2, j - D / 2) / (D / 2), v = Math.max(d[k] - 14, d[k + 1] - 20, d[k + 2] - 52) / 255, a = sm(.02, .34, v) * sm(1, .82, r), up = a > .02 ? 1 / Math.max(.45, a) : 1; for (let q = 0; q < 3; q++) d[k + q] = Math.min(255, d[k + q] * (1 + (up - 1) * .35)); d[k + 3] = 255 * a; }
  g.putImageData(im, 0, 0); return c; }
Object.assign(window, { planet, ringed, cut, inside, shrink, WORLD, sheet });`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { throw e; }); await p.setContent('<body></body>'); await p.addScriptTag({ content: '(()=>{' + shared + more + '})()' });
  const load = (k, src) => p.evaluate(([k, s]) => new Promise((r, no) => { const i = new Image(); i.onload = () => { window[k] = i; r(); }; i.onerror = no; i.src = s; }), [k, src]);
  await load('five', uri(KIS + '/originals/M4.jpg')); await load('wheel', uri(KIS + '/textures/Station_wheel.webp')); await load('panels', uri(KIS + '/textures/Station_panels.webp'));
  const jobs = { airless: ["planet('airless',220)", .84], molten: ["planet('molten',240)", .84], frozen: ["planet('frozen',240)", .84], cloudy: ['ringed(330)', .84], wheel: ['shrink(wheel,460)', .84], panels: ['shrink(panels,900)', .82],
    in_metrica: ['inside(five,2000,1156,760,1500,1200)', .6], in_numerix: ['inside(five,548,482,760,1500,1200)', .6], in_databa: ['inside(five,1630,330,640,1500,1200)', .6], in_geometrica: ['inside(five,660,1150,760,1500,1200)', .6],
    zephyron: ["planet('zephyron',560)", .84], geometrica_cloudy: ["ringed(300,'geometrica_cloudy',['206,255,240,','120,176,170,'])", .84] };
  for (const g of ['numerix', 'databa', 'geometrica']) for (const k of ['airless', 'molten', 'frozen', 'cloudy']) if (!jobs[g + '_' + k]) jobs[g + '_' + k] = [`planet('${g}_${k}',${k === 'cloudy' ? 280 : 230})`, .84];
  for (const [n, x, y, w] of [['numerix', 548, 482, 640], ['databa', 1630, 330, 560], ['patternox', 2280, 584, 560], ['geometrica', 660, 1150, 640], ['metrica', 2000, 1156, 690]]) jobs['g_' + n] = [`cut(five,${x},${y},${w},620)`, .8];
  const only = process.argv[2]; let all = 0;
  for (const [n, [js, q]] of Object.entries(jobs)) { if (only && !n.includes(only)) continue; const u = await p.evaluate(`${js}.toDataURL('image/webp',${q})`), bytes = Buffer.from(u.split(',')[1], 'base64'); all += bytes.length; fs.writeFileSync(path.join(__dirname, 'art', n + '.webp'), bytes); }
  console.log('all', Math.round(all / 1024) + ' KB'); await b.close();
})();

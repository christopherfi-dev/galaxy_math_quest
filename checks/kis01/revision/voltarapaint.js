/* VOLTARA, PAINTED.
   [Marc, 2 January 2027: the Voltarans come from an original drawing, and Gemini painted them. "Fit these seven pictures into Voltara." "Include the child's actual ship."
   "Adjust walking and touch positions to the paintings, particularly at the river." "Keep the maths, dialogue, choices, rewards and saves unchanged."]
   Four places are paintings: the Landing Meadow, the Sparkling River, the Power Plaza and the Council Hall. The three streets, the tunnel and Nomad Hollow are still drawn by code.
   A painting is 2720 by 1530 in its own measure. Where a place on it is written as a fraction, it is a fraction of the painting, whatever the screen's shape.
   The lights are made by code: each painting has one picture of what shines, and what the child chose decides which parts of it show. */
const VPW = 2720, VPH = 1530, VPLIGHTS = /*VPLIGHTS*/, VPSMALL = /*VPSMALL*/;
const vpAlong = (points, x) => { let i = 1; while (i < points.length - 1 && x > points[i][0]) i++; const [a, b] = [points[i - 1], points[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); };
/* tall: the cadet. row: where the feet go. top: how much sky may be cut off on a wide, low screen. has: the painted things that code puts into the picture. back: where a game opened again begins. */
const VPLACE = {
  meadow: { tall: .19, top: .07, row: () => .882, has: ['door', 'rock'] },
  river: { tall: .17, top: .12, has: ['citysign'], row: x => vpAlong([[0, .782], [.14, .768], [.2, .757], [.255, .743], [.3, .758], [.35, .765], [.65, .765], [.7, .757], [.745, .735], [.8, .746], [.86, .766], [1, .79]], x) },
  plaza: { tall: .19, top: .05, back: .3, row: () => .885, has: ['sos', 'opendoor', 'heap1', 'heap2'] },
  hall: { tall: .26, top: .2, row: () => .885, has: ['plate', 'log'] }
};
/* From bank to bank: where the cadet stops. The four in the middle are the stones. */
const VPSTOPS = [.255, ...STONEX, .745];

/* ---------- pictures ---------- */
var VPIMG = {}, VPSPR = {}, VPSIZE = '';
function vpImg(name) {
  let o = VPIMG[name]; if (o) return o; if (!TWEBP.done) return { ok: false };
  o = VPIMG[name] = { im: new Image(), ok: false, tries: 0 }; const url = TALLY_IMG + name + (TWEBP.ok ? '.webp' : '.png');
  o.im.onload = () => { o.ok = true; }; o.im.onerror = () => { if (o.tries++ < 6) setTimeout(() => { o.im.src = url; }, 2500); }; o.im.src = url; return o;
}
/* The pictures for the places ahead come while the child looks round. What shines comes only when it can be needed. */
function vpFetch(power) {
  const places = Object.keys(VPLACE), get = names => names.forEach(n => vpImg('voltara_' + n));
  if (power) return get(places.map(p => p + '_lit').concat('hall_eve'));
  get(['cloud1', 'cloud2', 'cloud3', 'meadow', 'butterfly_open', 'butterfly_side', 'door', 'rock']); vpCraft(100);
  setTimeout(() => get(['river', 'gumble_calm', 'gumble_laugh', 'citysign', 'stone1', 'stone2', 'stone3', 'stone4', 'plaza', 'sos', 'hall', 'plate', 'green', 'blue', 'lumi', 'lumi_lean', 'lumi_jump', 'lumi_rest', 'key']), 1200);
}
/* One figure, made ready at the size it is drawn. how: e, in evening colours; w, standing in water. */
function vpSprite(name, tall, how = '') {
  const f = vpImg(name); if (!f.ok) return null;
  const size = vw + 'x' + vh; if (VPSIZE !== size) { VPSIZE = size; VPSPR = {}; }
  const h = Math.max(2, Math.round(tall * cv.width / vw)), key = name + '|' + h + '|' + how; if (VPSPR[key]) return VPSPR[key];
  const c = VPSPR[key] = document.createElement('canvas'), w = c.width = Math.max(1, Math.round(h * f.im.naturalWidth / f.im.naturalHeight)), g = c.getContext('2d'); c.height = h;
  g.imageSmoothingQuality = 'high'; g.drawImage(f.im, 0, 0, w, h);
  if (how.includes('e')) { g.globalCompositeOperation = 'multiply'; g.fillStyle = VPDIM; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-in'; g.drawImage(f.im, 0, 0, w, h); }
  if (how.includes('w')) { const r = g.createLinearGradient(0, h * .76, 0, h); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(.4, 'rgba(0,0,0,.62)'); r.addColorStop(1, 'rgba(0,0,0,.95)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = r; g.fillRect(0, 0, w, h); }
  return c;
}
/* Cadets out of doors take the evening's colours too. */
const VPDIM = '#b09cce';
function vpTint(im) {
  if (!vpIs() || !VPV.eve || VPV.sc === 'hall' || !im.naturalWidth) return im;
  if (!im.vpDusk) { const c = im.vpDusk = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.naturalWidth = im.naturalWidth; c.height = c.naturalHeight = im.naturalHeight;
    g.drawImage(im, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = VPDIM; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(im, 0, 0); }
  return im.vpDusk;
}

/* ---------- the view ---------- */
/* A painting keeps its shape. It fills the picture from side to side. On an upright screen it is wider than the picture, and follows the cadet. The other places keep the view they had. */
var VPV = { sc: '', on: false, W: 1, H: 1, ox: 0, oy: 0, s: 48, gy: 0, eve: false, signs: [] };
function vpCam(o, x, zoom = 1, y) {
  const W = Math.max(vw, vh * VPW / VPH) * zoom, H = W * VPH / VPW, d = cv.width / vw || 1, top = VPLACE[o.sc].top;
  o.W = W; o.H = H; o.ox = Math.round(Math.max(vw - W, Math.min(0, vw / 2 - x * W)) * d) / d;
  o.oy = Math.round((y == null ? Math.min(vh - .94 * H, Math.max(vh - H, -top * H)) : Math.max(vh - H, Math.min(0, vh / 2 - y * H))) * d) / d; return o;
}
function vpSee() {
  const o = VPV, v = V(), sc = v.sc, p = VPLACE[sc], h = Math.max(220, vh);
  if (!o.sc && p && p.back && PL.to == null) PL.x = p.back;
  if (o.sc !== sc) { o.sc = sc; o.since = tNow; o.wave = false; }
  o.on = !!p; o.eve = !!p && !!v.plan && v.planDay === v.day && !(widget && widget.kind === 'log');      // while the morning report is open, it is morning
  if (!p) return Object.assign(o, { W: vw, H: h, ox: 0, oy: 0, s: vTall(h), gy: h * .86 });
  vpCam(o, PL.x); o.s = p.tall * o.H / .95; o.gy = o.oy + p.row(PL.x) * o.H - .07 * o.s; return o;
}
const vpX = x => VPV.ox + x * VPV.W, vpY = y => VPV.oy + y * VPV.H, vpIs = () => VPV.on && S.mode === 'planet', vpAt = (x, w) => vpIs() ? vpX(x) : x * w;
/* How much lower or higher the ground is somewhere else. Only the river's banks slope. */
function vpLift(x) { const p = vpIs() && VPLACE[VPV.sc]; return p && x != null ? (p.row(x) - p.row(PL.x)) * VPV.H : 0; }
/* From stone to stone in one hop each. */
function vpHop() { if (VPV.sc !== 'river' || PL.to == null) return 0; const i = VPSTOPS.findIndex(b => PL.x < b); return i < 1 ? 0 : -Math.sin(Math.PI * (PL.x - VPSTOPS[i - 1]) / (VPSTOPS[i] - VPSTOPS[i - 1])) * VPV.H * .07; }
/* A figure in the picture: x, foot and tall are fractions of the painting. crop hides what is below that row, behind the desk. */
function vpPut(name, x, foot, tall, o = {}) {
  const h = tall * VPV.H, c = vpSprite(name, h, (VPV.eve && VPV.sc !== 'hall' ? 'e' : '') + (o.wet ? 'w' : '')); if (!c) return false;
  const w = h * c.width / c.height; cx.save();
  if (o.crop != null) { cx.beginPath(); cx.rect(-9, -9, vw + 18, vpY(o.crop) + 9); cx.clip(); }
  cx.translate(vpX(x), vpY(foot)); if (o.turn) { cx.translate(0, -h / 2); cx.rotate(o.turn); cx.translate(0, h / 2); }
  cx.scale((o.flip ? -1 : 1) * (o.sx || 1), o.sy || 1); if (o.alpha != null) cx.globalAlpha = o.alpha; cx.drawImage(c, -w / 2, -h, w, h); cx.restore(); return true;
}
/* a soft light: x and y are fractions, r is a part of the painting's width */
function vpShine(x, y, r, rgb, a) {
  const X = vpX(x), Y = vpY(y), R = r * VPV.W, g = cx.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  cx.save(); cx.globalCompositeOperation = 'lighter'; cx.fillStyle = g; cx.fillRect(X - R, Y - R, 2 * R, 2 * R); cx.restore();
}

/* ---------- the lights ---------- */
/* What shines, group by group. T: the energy tower's ball. L: the plaza's lamps, then the hall's door and windows. W: the plaza's other windows. R, C, I: the far city's windows, one
   group for each street. on(group, n, of) says how bright one light is, from 0 to 1. The soft light round them is the same lights made small, then large again. */
const VPSOFT = [590, 295, 148, 74, 37, 74, 148, 295].map(w => { const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * VPH / VPW); return c; });
function vpLights(c, sc, W, H, ox, oy, on, strong, glow) {
  const lit = vpImg('voltara_' + sc + '_lit'); if (!lit.ok) return;
  const all = Object.entries(VPLIGHTS[sc]).flatMap(([g, boxes]) => boxes.map((b, i) => [b, Math.min(1, on(g, i, boxes.length))])).filter(([, a]) => a > .01), q = lit.im.naturalWidth / VPW;
  const draw = (to, x, y, k, strong) => { for (const [[x0, y0, x1, y1], a] of all) { to.globalAlpha = a * strong; to.drawImage(lit.im, x0 * q, y0 * q, (x1 - x0) * q, (y1 - y0) * q, x + x0 * k, y + y0 * k, (x1 - x0) * k, (y1 - y0) * k); } to.globalAlpha = 1; };
  if (!all.length) return; c.save(); draw(c, ox, oy, W / VPW, strong);
  const small = VPSOFT.map(s => s.getContext('2d')), step = (i, from) => small[i].drawImage(from, 0, 0, VPSOFT[i].width, VPSOFT[i].height); small.forEach((g, i) => g.clearRect(0, 0, VPSOFT[i].width, VPSOFT[i].height));
  draw(small[0], 0, 0, VPSOFT[0].width / VPW, 1); for (let i = 1; i < 7; i++) step(i, VPSOFT[i - 1]);
  small[6].globalCompositeOperation = 'lighter'; small[6].globalAlpha = .5; step(6, VPSOFT[2]); small[6].globalCompositeOperation = 'source-over'; small[6].globalAlpha = 1; step(7, VPSOFT[6]);
  c.globalCompositeOperation = 'lighter'; c.imageSmoothingQuality = 'high'; for (let a = glow; a > .01; a--) { c.globalAlpha = Math.min(1, a); c.drawImage(VPSOFT[7], ox, oy, W, H); }
  c.restore();
}
/* Which lights the child's plan puts on. In the plaza the lamps and the hall come on, and one more window for each place, starting beside the tower. In the far city, each street by how much of its energy it gets. */
const VPNEAR = (() => { const far = VPLIGHTS.plaza.W.map((b, i) => [Math.abs((b[0] + b[2]) / 2 - 1049), i]).sort((a, b) => a[0] - b[0]), rank = []; far.forEach(([, i], r) => { rank[i] = r; }); return rank; })();
function vpPlanned() {
  const n = (V().plan || []).length, f = { R: litFrac('R'), C: litFrac('C'), I: litFrac('I') };
  return (g, i, of) => g === 'T' || g === 'L' ? 1 : g === 'W' ? +(VPNEAR[i] < n) : +((i * 7) % of < Math.ceil(f[g] * of - 1e-9));
}

/* ---------- the painting, with its things and its light ---------- */
/* It is put together once, and again only when something in it changes. look: now (before the first plan), dusk (evening, no lights yet), eve, day (lights on, by day). */
var VPB = { key: '', cv: null };
const VPGLOW = { plaza: 1.1, meadow: 1.85, river: 1.85, hall: 2 };
const VPDUSK = { plaza: [[0, 70, 62, 128], [.3, 112, 84, 150], [.5, 168, 112, 148], [.62, 134, 110, 166], [1, 122, 112, 174]], open: [[0, 66, 60, 126], [.3, 118, 86, 150], [.55, 172, 116, 146], [.66, 142, 118, 172], [1, 124, 112, 174]] };
const vpLook = () => !V().plan ? 'now' : VPV.eve ? 'eve' : 'day';
const vpLitter = () => !!lastDay() && lastDay().dark.includes('Recycling Plant');
function vpBack(sc, W, look) {
  const base = vpImg('voltara_' + sc); if (!base.ok) return null;
  const v = V(), bw = Math.min(2360, Math.round(W * cv.width / vw)), has = VPLACE[sc].has.filter(n => n === 'log' ? v.plan : n === 'opendoor' ? v.count : /^heap/.test(n) ? vpLitter() : true), lit = look === 'eve' || look === 'day';
  const extra = lit ? [sc + '_lit'].concat(sc === 'hall' && look === 'eve' ? 'hall_eve' : []) : [], ready = has.concat(extra).filter(n => vpImg('voltara_' + n).ok);
  const key = [sc, bw, look, ready, sc === 'meadow' ? [!!S.rock, S.holes] : 0, lit && VPLIGHTS[sc].R ? 'RCI'.split('').map(k => litFrac(k).toFixed(3)) : 0, lit && sc === 'plaza' ? v.plan.length : 0].join('|');
  if (VPB.key === key) return VPB.cv;
  const o = VPB.cv || (VPB.cv = document.createElement('canvas')), g = o.getContext('2d'), k = bw / VPW, bh = Math.round(bw * VPH / VPW); o.width = bw; o.height = bh; VPB.key = key; g.imageSmoothingQuality = 'high';
  g.drawImage(base.im, 0, 0, bw, bh);
  const put = (n, mid, foot, wide, turn) => { const f = vpImg('voltara_' + n); if (!ready.includes(n)) return; const w = wide * k, h = w * f.im.naturalHeight / f.im.naturalWidth; g.save(); g.translate(mid * k, foot * k); if (turn) { g.translate(0, -h / 2); g.rotate(turn); g.translate(0, h / 2); } g.drawImage(f.im, -w / 2, -h, w, h); g.restore(); };
  if (sc === 'meadow') {
    put('door', 2462, 1280, 278); if (S.rock) put('rock', 2618, 1312, 208, .5); else put('rock', 2458, 1298, 226);
    S.holes.forEach(x => { const X = x * VPW * k, Y = 1393 * k, r = 36 * k; g.fillStyle = '#8a6a3c'; g.beginPath(); g.ellipse(X, Y, r * 1.35, r * .42, 0, 0, 7); g.fill(); g.fillStyle = '#4b3423'; g.beginPath(); g.ellipse(X, Y + r * .04, r, r * .28, 0, 0, 7); g.fill();
      g.strokeStyle = '#43302f'; g.lineWidth = Math.max(1, 3.5 * k); g.beginPath(); g.ellipse(X, Y, r * 1.35, r * .42, 0, .1, 2.9); g.stroke(); });
  }
  if (sc === 'river') put('citysign', 2236, 1082, 262);
  if (sc === 'plaza') { put('sos', 492, 1147, 252); put('opendoor', 1049, 1050, 78); [[150, 1290, 1], [860, 1236, 2], [1262, 1292, 1], [1950, 1262, 2], [2440, 1288, 1]].forEach(([x, y, n]) => put('heap' + n, x, y, n === 1 ? 168 : 138)); }
  if (sc === 'hall') { put('plate', 1781, 1071, 226); put('log', 2516, 905, 220); }
  if (sc === 'hall' && look === 'eve') { g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(255,242,224)'; g.fillRect(0, 0, bw, bh); g.globalCompositeOperation = 'source-over'; if (ready.includes('hall_eve')) g.drawImage(vpImg('voltara_hall_eve').im, 0, 0, bw, bh); }
  else if (look === 'eve' || look === 'dusk') {
    const t = g.createLinearGradient(0, 0, 0, bh); (VPDUSK[sc] || VPDUSK.open).forEach(([y, ...rgb]) => t.addColorStop(y, `rgb(${rgb})`)); g.globalCompositeOperation = 'multiply'; g.fillStyle = t; g.fillRect(0, 0, bw, bh); g.globalCompositeOperation = 'source-over';
    if (sc === 'meadow') { const X = 2200 * k, Y = 470 * k, r = 520 * k, s = g.createRadialGradient(X, Y, r * .1, X, Y, r); s.addColorStop(0, 'rgba(96,214,150,.3)'); s.addColorStop(1, 'rgba(96,214,150,0)'); g.globalCompositeOperation = 'lighter'; g.fillStyle = s; g.fillRect(X - r, Y - r, 2 * r, 2 * r); g.globalCompositeOperation = 'source-over'; }      // the tall tree's leaves glow in the dark
  }
  if (lit) vpLights(g, sc, bw, bh, 0, 0, vpPlanned(), look === 'eve' ? 1 : .8, VPGLOW[sc] * (look === 'eve' ? 1 : .3));
  return o;
}

/* ---------- the child's own ship ---------- */
/* KIS Station's own ship: its hull, its five parts as the child chose them, and the name on its side. The drawing code is taken from the station when the game is built. */
const VPSHIP = (() => {
  const ink = '#0c2439', path = (d, fill = 'none', line = ink, l = 2) => '<path d="' + d + '" fill="' + fill + '" stroke="' + line + '" stroke-width="' + l + '" stroke-linejoin="round" stroke-linecap="round"/>', gunArt = () => '', roomArt = { sizes: {} };
/*KISSHIP*/
  return { legs: () => leg(24, 82) + leg(51, 88) + leg(74, 87), decals: shipDecals, near: gunNear, far: gunFar };
})();
var VPCRAFT = { key: '', cv: null, wait: '' };
/* wide: the hull. What comes back is 104 parts wide and 70 tall: the hull is 100 of them, with 2 to spare on each side. */
function vpCraft(wide) {
  const gun = (S.pv || {}).Weapons, hull = vpImg('myship'), near = gun && vpImg('myship_gun' + gun.i), far = gun && vpImg('myship_gun' + gun.i + '_far'); if (!hull.ok || gun && !(near.ok && far.ok)) return null;
  const px = Math.round(wide * 1.04 * cv.width / vw), ph = Math.round(px * 70 / 104), dusk = VPV.on && VPV.eve, key = [px, dusk, S.ship, JSON.stringify(S.pv || {})].join('|'); if (VPCRAFT.key === key || VPCRAFT.wait === key) return VPCRAFT.cv;
  VPCRAFT.wait = key; const u = px / 104, drawn = inner => new Promise(done => { const im = new Image(); im.onload = () => done(im); im.onerror = () => done(null);
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${ph}" viewBox="-2 -2 104 70"><g transform="scale(1 .68)">${inner}</g></svg>`); });
  Promise.all([drawn(VPSHIP.legs()), drawn(VPSHIP.decals())]).then(([legs, decals]) => {
    if (VPCRAFT.wait !== key) return; const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = px; c.height = ph; g.imageSmoothingQuality = 'high';
    const part = (im, x, y, w) => g.drawImage(im, (x + 2) * u, (y * .68 + 2) * u, w * u, 26.92 * u * near.im.naturalHeight / near.im.naturalWidth);
    if (legs) g.drawImage(legs, 0, 0); if (gun) part(far.im, 90.68, VPSHIP.far[gun.i], 7.54); g.drawImage(hull.im, 2 * u, 2 * u, 100 * u, 48.34 * u); if (decals) g.drawImage(decals, 0, 0); if (gun) part(near.im, 59.91, VPSHIP.near[gun.i], 26.92);
    if (dusk) { const t = document.createElement('canvas'); t.width = px; t.height = ph; t.getContext('2d').drawImage(c, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = VPDIM; g.fillRect(0, 0, px, ph); g.globalCompositeOperation = 'destination-in'; g.drawImage(t, 0, 0); }
    VPCRAFT = { key, cv: c, wait: '' }; });
  return VPCRAFT.cv;
}
const VPSPOT = [.112, .797];      // where the ship stands: the middle, and the ground under its legs
/* up: how far above the ground it still is, 1 to 0 */
function vpShip(up = 0) {
  const wide = .215 * VPV.W, u = wide / 100, X = vpX(VPSPOT[0]) - up * .05 * VPV.W, G = vpY(VPSPOT[1]), Y = G - up * .86 * VPV.H, c = vpCraft(wide);
  cx.fillStyle = `rgba(24,40,30,${.3 * (1 - up)})`; cx.beginPath(); cx.ellipse(vpX(VPSPOT[0]), G - u, 44 * u * (1 - up * .5), 5.5 * u * (1 - up * .5), 0, 0, 7); cx.fill(); if (!c) return;
  cx.save(); cx.translate(X, Y); cx.rotate(-up * .1);
  if (up > .004) for (const x of [-27, 1, 22]) { const long = (9 + 15 * Math.min(1, up * 3)) * u * (calm ? 1 : 1 + Math.sin(tNow * 44 + x) * .16), g = cx.createLinearGradient(0, -9 * u, 0, -9 * u + long); g.addColorStop(0, 'rgba(255,252,226,.95)'); g.addColorStop(.35, 'rgba(255,196,92,.85)'); g.addColorStop(1, 'rgba(255,120,60,0)');
    cx.fillStyle = g; cx.beginPath(); cx.moveTo(x * u - 3.4 * u, -9 * u); cx.quadraticCurveTo(x * u - 2.6 * u, -9 * u + long * .6, x * u, -9 * u + long); cx.quadraticCurveTo(x * u + 2.6 * u, -9 * u + long * .6, x * u + 3.4 * u, -9 * u); cx.closePath(); cx.fill(); }
  cx.drawImage(c, -52 * u, -63.9 * u, 104 * u, 70 * u); cx.restore();
}
/* The flight down is the flight thread's film (leaving/trip/film.js): Voltara as a real ball, the dive over its woods, and the city going dark.
   Here its houses, trees and clouds are cut out of the paintings (fly.json says where each one is), and it ends inside the clouds. Behind them lies the painted meadow. */
const VPFLY = /*VPFLY*/, VPHOME = ['domel', 'hornl', 'spire', 'domer', 'hornr', 'bighorn', 'pincer', 'bigdome', 'hornthin', 'small', 'spire', 'lowdome', 'tower'], VPTREE = ['tree1', 'tree2', 'tree4', 'tree2'];
let VPSOON = false;
/* Its pictures have to be here before the child touches the planet, so they come when Galaxy Numerix opens. */
function vpSoon() { if (VPSOON || !TWEBP.done) return; VPSOON = true; for (const n of ['land', 'sky']) SPIMG['voltara_' + n] = vpImg('voltara_' + n).im; for (const n of ['fly', 'cloud1', 'cloud2', 'cloud3', 'meadow']) vpImg('voltara_' + n); }
/* One card of the film, for a picture h points high: what it shows, its size, and whether it stands on the ground. */
function vpCard(name, h) {
  const home = /^home([01])(\d+)$/.exec(name), tree = /^tree(\d)$/.exec(name), cloud = { puff: 1, pink: 2, blue: 3 }[name], im = vpImg(cloud ? 'voltara_cloud' + cloud : 'voltara_fly'); if (!im.ok || !(home || tree || cloud)) return null;
  if (cloud) { const w = h * .23; return { im: im.im, r: [0, 0, im.im.naturalWidth, im.im.naturalHeight], w, h: w * im.im.naturalHeight / im.im.naturalWidth, res: 2 }; }
  const r = VPFLY[home ? VPHOME[+home[2]] + (home[1] === '1' ? '+' : '') : VPTREE[tree[1] - 1]], tall = home ? r[3] * .0007 * h : h * .25; return { im: im.im, r, w: tall * r[2] / r[3], h: tall, foot: true };
}
/* Which houses have light. On the first visit they all do from far away, and go out one by one, the tower last. After that it is the child's own plan. */
function vpHome(k, T, off, i) { if (V().plan) return k === 12 || (k * .618) % 1 < (litFrac('R') + litFrac('C') + litFrac('I')) / 3; if (k === 12) off = 4.35; return T < off && (T < off - .4 || (T * 9 + i * .31) % 1 > .45); }
/* After the clouds, the child's own ship comes down onto the grass. Then the cadet stands beside it, and the landing words come. A tap ends it. */
var VPDOWN = null;
function vpDown(then) {
  if (calm || S.mode !== 'planet' || V().sc !== 'meadow') return then();
  const d = VPDOWN = { t: 0, end: () => { if (VPDOWN !== d) return; VPDOWN = null; if (FLY === me) FLY = null; PL.idle = 0; then(); } }, me = FLY = { stop: () => { if (VPDOWN === d) VPDOWN = null; } };
}
const vpHere = () => !(VPV.sc === 'meadow' && FLY);      // the cadet is still in the ship

/* ---------- what moves ---------- */
/* The words on the card, all its pages, and the page now showing. */
const vpSaid = () => READ.open ? READ.q.map(p => p.join(' ')).join(' ') : '', vpPage = () => READ.open ? (READ.q[READ.i] || []).join(' ') : '';
const vpAir = () => calm ? [.47, .605] : [.47 + .016 * Math.sin(tNow * .8), .605 + .02 * Math.sin(tNow * 1.7)];      // the butterfly
function vpMeadow(dt) {
  if (VPDOWN) { VPDOWN.t += dt; const p = Math.min(1, VPDOWN.t / 2.1), up = Math.pow(1 - p, 2.1); vpShip(up); if (p === 1) { VPV.dust = tNow; VPDOWN.end(); } } else if (!FLY) vpShip();
  const age = tNow - (VPV.dust || -9); if (age < .7) { cx.fillStyle = `rgba(232,224,190,${.5 * (1 - age / .7)})`; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { cx.beginPath(); cx.ellipse(vpX(VPSPOT[0]) + s * (.05 + .025 * i + age * .07) * VPV.W, vpY(VPSPOT[1] - .008 * i), .018 * VPV.W * (1 + age), .008 * VPV.W * (1 + age), 0, 0, 7); cx.fill(); } }
  const [x, y] = vpAir(), rest = (tNow * .19) % 1 > .72 && !calm; vpPut(rest ? 'voltara_butterfly_side' : 'voltara_butterfly_open', x, y + .035, rest ? .066 : .075, { sx: calm || rest ? 1 : .42 + .58 * Math.abs(Math.cos(tNow * 6.5)), turn: calm ? 0 : Math.sin(tNow * 1.7) * .08 });
}
var VPFED = -9;      // when the Gumblefish was fed
function vpRiver() {
  const v = V(), busy = widget && widget.kind === 'stones', k = VPV.W / VPW; if (/The Gumblefish spins/.test(vpPage()) && tNow - VPFED > 30) VPFED = tNow;
  const age = tNow - VPFED;
  if (v.fed) STONEX.forEach((x, i) => { const up = Math.max(0, Math.min(1, (age - .7 - i * .16) / .6)), rise = calm ? 1 : 1 - Math.pow(1 - up, 3); if (rise <= 0) return;
    cx.strokeStyle = `rgba(255,255,255,${.5 * rise})`; cx.lineWidth = Math.max(1, 4 * k); cx.beginPath(); cx.ellipse(vpX(x), vpY(.795), .049 * VPV.W * (1 + .05 * Math.sin(tNow * 1.6 + i)), .0125 * VPV.W, 0, 0, 7); cx.stroke();
    cx.save(); cx.beginPath(); cx.rect(-9, -9, vw + 18, vpY(.806) + 9); cx.clip(); vpPut('voltara_stone' + (i + 1), x, .823 + (1 - rise) * .07, .084, { alpha: Math.min(1, rise * 2) }); cx.restore();
    if (busy && widget.hop === i) vpShine(x, .765, .06, '255,222,130', calm ? .5 : .42 + .16 * Math.sin(tNow * 4)); });
  const spin = age >= 0 && age < 1 && !calm ? age : 0, west = !v.fed || PL.x < .5, bob = calm ? 0 : Math.sin(tNow * 2) * .006, foot = .985 + bob - (spin ? Math.sin(Math.PI * spin) * .1 : 0);
  cx.strokeStyle = 'rgba(255,255,255,.62)'; cx.lineWidth = Math.max(1, 4 * k);
  vpPut(v.fed ? 'voltara_gumble_laugh' : 'voltara_gumble_calm', .5, foot, .19, { flip: west, wet: !spin, turn: spin ? spin * 2 * Math.PI : calm ? 0 : Math.sin(tNow * 1.3) * .05 });
  for (const r of [.052, .072]) { cx.globalAlpha = r > .06 ? .5 : .9; cx.beginPath(); cx.ellipse(vpX(.5), vpY(.962), r * VPV.W * (calm ? 1 : 1 + .04 * Math.sin(tNow * 2 + r * 50)), r * .17 * VPV.W, 0, .15, 2.99); cx.stroke(); } cx.globalAlpha = 1;
  if (busy) vpLine(vw, vh);
}
/* The number line for the stones stays in the picture, as before. */
function vpLine(w, h) {
/*VPLINE*/
}
function vpPlaza() {
  const v = V(), on = !!v.plan;
  if (!v.count) vpShine(1072 / VPW, 993 / VPH, .02, '190,230,255', calm ? .5 : .42 + .2 * Math.sin(tNow * 2.2)); else if (!on) vpShine(1049 / VPW, 1000 / VPH, .035, '214,200,255', calm ? .3 : .26 + .1 * Math.sin(tNow * 2));
  if (on) { vpFountain(1); if (!S.secrets.includes('coin')) { const a = calm ? .9 : Math.max(0, Math.sin(tNow * 2.4)), X = vpX(1700 / VPW), Y = vpY(1126 / VPH), z = .009 * VPV.W * (.5 + .5 * a); vpShine(1700 / VPW, 1126 / VPH, .016, '255,220,120', .7 * a); cx.fillStyle = `rgba(255,244,190,${a})`; cx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? z * .28 : z, t = i * Math.PI / 4; cx.lineTo(X + Math.sin(t) * r, Y - Math.cos(t) * r); } cx.closePath(); cx.fill(); } }
  if (/Lumi waves from the hall door/.test(vpPage())) VPV.wave = true;
  if (VPV.wave) vpPut('voltara_lumi_jump', 2176 / VPW, 1046 / VPH - (calm ? 0 : Math.abs(Math.sin(tNow * 4)) * .008), .118);
}
/* The fountain's water. much: 0 to 1, as it starts. */
function vpFountain(much) {
  const k = VPV.W / VPW, X = x => VPV.ox + x * k, Y = y => VPV.oy + y * k, t = calm ? 0 : tNow, pool = (x, y, rx, ry, a) => { cx.beginPath(); cx.ellipse(X(x), Y(y), rx * k, ry * k, 0, 0, 7); cx.fillStyle = `rgba(126,200,236,${a * much})`; };
  cx.save(); cx.lineCap = 'round';
  pool(1595, 1123, 193, 21, .78); cx.moveTo(X(1548), Y(1146)); cx.lineTo(X(1553), Y(1116)); cx.lineTo(X(1569), Y(1099)); cx.lineTo(X(1623), Y(1099)); cx.lineTo(X(1639), Y(1116)); cx.lineTo(X(1645), Y(1146)); cx.closePath(); cx.fill('evenodd'); pool(1596, 1030, 82, 6.5, .8); cx.fill();
  cx.strokeStyle = `rgba(255,255,255,${.55 * much})`; cx.lineWidth = Math.max(.7, 2.4 * k); for (let i = 0; i < 4; i++) { const r = (i / 4 + t * .22) % 1; cx.globalAlpha = 1 - r; for (const x of [1478, 1712]) { cx.beginPath(); cx.ellipse(X(x), Y(1125), (10 + 34 * r) * k, (2 + 5 * r) * k, 0, 0, 7); cx.stroke(); } } cx.globalAlpha = 1;
  const fall = (x0, y0, mx, my, x1, y1, w, a, n) => { cx.strokeStyle = `rgba(222,243,255,${a * much})`; cx.lineWidth = Math.max(.8, w * k); cx.setLineDash([26 * k, 7 * k, 12 * k, 9 * k]); cx.lineDashOffset = -(t * 190 + n * 17) * k; cx.beginPath(); cx.moveTo(X(x0), Y(y0)); cx.quadraticCurveTo(X(mx), Y(my), X(x1), Y(y1)); cx.stroke(); };
  for (let i = 0; i < 9; i++) { const u = i / 4 - 1; fall(1597, 966, 1597 + u * 36, 966 - (150 - Math.abs(u) * 30) * much, 1597 + u * 70, 1030, 6.5 - Math.abs(u) * 2, .85, i); }
  for (let i = 0; i < 12; i++) { const u = i / 5.5 - 1, e = Math.sqrt(1 - u * u * .98); fall(1596 + u * 97, 1037 + e * 9, 1596 + u * 112, 1052 + e * 10, 1596 + u * 122, 1112 + e * 22, 5, .7, i * 3); }
  cx.setLineDash([]); cx.restore();
}
/* The map's screen and the log's screen, each from its own four corners: u goes across, v goes down. */
const vpOn = (c, u, v) => [0, 1].map(i => (c[0][i] * (1 - u) + c[1][i] * u) * (1 - v) + (c[3][i] * (1 - u) + c[2][i] * u) * v), VPMAP = [[620, 592], [865, 622], [865, 874], [620, 890]], VPLOG = [[2422, 673], [2596, 647], [2596, 882], [2425, 868]];
var VPLUMI = { pose: '', since: -9 };
function vpHall() {
  const v = V(), k = VPV.W / VPW, at = (c, u, w) => { const [x, y] = vpOn(c, u, w); return [VPV.ox + x * k, VPV.oy + y * k]; };
  // the city map: three streets, and the 21 places with the ones that have power
  'RCI'.split('').forEach((s, r) => { const row = .24 + r * .27, ps = SPOTS.filter(p => p.k === s); cx.strokeStyle = rgba(CITY[s].col, .3); cx.lineWidth = Math.max(1, 3 * k); cx.beginPath(); cx.moveTo(...at(VPMAP, .07, row)); cx.lineTo(...at(VPMAP, .93, row)); cx.stroke();
    ps.forEach(p => { const [X, Y] = at(VPMAP, .1 + p.j * .8 / 7.5, row), on = powered(p.i); cx.fillStyle = on ? '#fff0a8' : rgba(CITY[s].col, .45); circ(X, Y, Math.max(2, 9 * k)); cx.fill(); if (on) { cx.globalCompositeOperation = 'lighter'; cx.fillStyle = 'rgba(255,235,150,.35)'; circ(X, Y, 19 * k); cx.fill(); cx.globalCompositeOperation = 'source-over'; } }); });
  // the small tower of light over the plan table
  const beat = calm ? .8 : .8 + .2 * Math.sin(tNow * 3); if (v.plan) vpShine(1058 / VPW, 830 / VPH, .05, '255,206,110', .5 * beat); else vpShine(1058 / VPW, 830 / VPH, .055, '120,206,255', .6 * beat);
  // the tower log
  if (v.plan && vpImg('voltara_log').ok) { const [a, b, c, d] = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, w]) => at(VPLOG, u, w)); cx.strokeStyle = v.lost ? '#6fd08a' : `rgba(255,90,77,${calm ? .9 : .6 + .4 * Math.sin(tNow * 6)})`; cx.lineWidth = Math.max(2, 7 * k); cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(...a); [b, c, d].forEach(p => cx.lineTo(...p)); cx.closePath(); cx.stroke();
    for (let i = 0; i < 4; i++) for (const [u0, u1, col] of [[.14, .44, '#6db3ff'], [.56, .86, '#ff9486']]) { cx.strokeStyle = col; cx.lineWidth = Math.max(2, 9 * k); cx.beginPath(); cx.moveTo(...at(VPLOG, u0, .2 + i * .2)); cx.lineTo(...at(VPLOG, u1, .2 + i * .2)); cx.stroke(); } }
  // the three councillors, behind their desk
  const breath = n => calm ? 1 : 1 + .009 * Math.sin(tNow * 1.5 + n * 2.1), desk = .625;
  vpPut('voltara_blue', .765, .775, .44, { crop: desk, sy: breath(0) }); vpPut('voltara_green', .545, .705, .2244, { crop: desk, sy: breath(1) });
  const said = vpSaid(), pose = /jumps up|Lumi grins/.test(said) ? 'jump' : v.met ? 'rest' : !calm && Math.sin(tNow * 1.15) > .25 ? 'lean' : 'stand'; if (VPLUMI.pose !== pose) { VPLUMI = { pose, since: tNow }; }
  const age = tNow - VPLUMI.since;
  if (pose === 'jump') { const p = calm ? 1 : Math.min(1, age / .5), hop = Math.sin(Math.PI * p) * .1 + (calm ? 0 : Math.max(0, Math.sin(age * 5.5)) * .012 * (p === 1)); vpPut('voltara_lumi_jump', .665, .725 - .08 * p - hop, .283, { crop: p < .55 ? desk : null, sy: p === 1 ? breath(2) : 1 }); }
  else if (pose === 'rest') vpPut('voltara_lumi_rest', .662, .67, .2195, { crop: desk, sy: breath(2) });
  else if (pose === 'lean') vpPut('voltara_lumi_lean', .655, .74, .2772, { crop: desk, flip: true, sy: breath(2) });      // she glances at the door
  else vpPut('voltara_lumi', .655, .74, .308, { crop: desk, sy: breath(2) });
}
/* "Lumi presses something cool into your hand": the crystal key floats from her hand to the cadet, grows, and shines there above the card for as long as she talks about it. */
var VPKEY = 0;
function vpKey() {
  if (VPV.sc !== 'hall' || !/presses something cool/.test(vpPage())) { VPKEY = 0; return; } if (!VPKEY) VPKEY = tNow;
  const card = document.getElementById('cardbox').getBoundingClientRect().top - cv.getBoundingClientRect().top, clear = Math.max(.3, Math.min(.59, (card - VPV.oy) / VPV.H - .02));
  const p = calm ? 1 : Math.min(1, (tNow - VPKEY) / 1.5), e = p * p * (3 - 2 * p), x1 = PL.x + (PL.x < .66 ? .052 : -.052), x = .638 + (x1 - .638) * e, y = .56 + (clear - .56) * e - Math.sin(Math.PI * e) * .05 + (calm ? 0 : Math.sin(tNow * 2) * .004 * e), tall = .07 + .085 * e, mid = y - tall / 2;
  const X = vpX(x), Y = vpY(mid), R = tall * .9 * VPV.H, g = cx.createRadialGradient(X, Y, R * .1, X, Y, R); g.addColorStop(0, `rgba(44,34,92,${.78 * e})`); g.addColorStop(.55, `rgba(44,34,92,${.5 * e})`); g.addColorStop(1, 'rgba(44,34,92,0)'); cx.fillStyle = g; circ(X, Y, R); cx.fill();
  cx.save(); cx.translate(X, Y); cx.globalCompositeOperation = 'lighter'; const ray = cx.createRadialGradient(0, 0, R * .2, 0, 0, R * 1.15); ray.addColorStop(0, `rgba(176,226,255,${.3 * e})`); ray.addColorStop(1, 'rgba(150,200,255,0)'); cx.fillStyle = ray; for (let i = 0; i < 9; i++) { const t = i * .698 + (calm ? 0 : tNow * .35); cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(Math.cos(t) * R * 1.15, Math.sin(t) * R * 1.15); cx.lineTo(Math.cos(t + .22) * R * 1.15, Math.sin(t + .22) * R * 1.15); cx.closePath(); cx.fill(); } cx.restore();
  vpShine(x, mid, tall * .42, '190,236,255', calm ? .5 : .45 + .15 * Math.sin(tNow * 5)); vpPut('voltara_key', x, y, tall, { turn: calm ? 0 : Math.sin(tNow * 2.4) * .1 });
  for (let i = 0; i < 6; i++) { const a = calm ? .7 : Math.max(0, Math.sin(tNow * 3.1 + i * 1.9)), t = i * 1.047 + .4, z = .007 * VPV.W * a; cx.fillStyle = `rgba(255,255,255,${a})`; cx.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? z * .3 : z, q = j * Math.PI / 4; cx.lineTo(X + Math.cos(t) * R * .62 + Math.sin(q) * r, Y + Math.sin(t) * R * .58 - Math.cos(q) * r); } cx.closePath(); cx.fill(); }
}

/* ---------- drawing a painted place ---------- */
const VPMOVES = { meadow: vpMeadow, river: vpRiver, plaza: vpPlaza, hall: vpHall };
function vpBase(sc, look) {
  const b = vpBack(sc, VPV.W, look), { ox, oy, W, H } = VPV; if (b) { cx.drawImage(b, ox, oy, W, H); return true; }
  let s = VPIMG['small ' + sc]; if (!s) { s = VPIMG['small ' + sc] = { im: new Image(), ok: false }; s.im.onload = () => { s.ok = true; }; s.im.src = VPSMALL[sc]; }
  cx.fillStyle = '#8d80a8'; cx.fillRect(0, 0, vw, vh); if (s.ok) cx.drawImage(s.im, ox, oy, W, H); return false;
}
function vpDraw(dt) {
  const { sc } = VPV; VPV.signs = []; if (V().plan) vpFetch(true);
  if (!vpBase(sc, vpLook()) && tNow - VPV.since < 1.5) PL.fade = 1;      // a moment of dark, then a soft picture until the sharp one is here
  VPMOVES[sc](dt);
}
/* The name over a thing nearby: clear of the thing itself. */
const VPTAGS = { ship: .52, fruit: .435, butterfly: .53, tree: .6, rock: .675, door: .655, rolled: .7, gumble: .74, stones: .7, notice: .585, tower: .565, fountain: .6, hall: .5, exit: .235, map: .35, table: .485, council: .3, log: .38 };
const vpTag = t => Math.max(vh * .12, vpY(VPTAGS[t.id] || .6));
/* The signs at the two edges. A tap on one of them goes that way. */
function vpSign(d, x, y, w) { if (!VPV.on) return y; y = Math.min(vpY(.93), vh - 30); VPV.signs.push({ d, x, y, w }); return y; }

/* ---------- touching a painted place ---------- */
/* How far to the side the cadet stops, so the thing stays in sight, and how near they must be to read its name. */
const VPGAPS = { ship: .115, fruit: .055, tree: .055, rock: .075, door: .075, rolled: .04, notice: .088, fountain: .105, table: .1 }, VPREACH = { ship: .13, gumble: .26 };
/* What is under the finger, from front to back. [thing, left, top, right, bottom] */
const VPHITS = {
  meadow: [['rolled', .925, .7, 1, .875], ['rock', .855, .7, .95, .87], ['door', .85, .69, .955, .86], ['ship', 0, .5, .2, .83], ['fruit', .195, .44, .362, .7], ['fruit', .25, .7, .3, .825], ['tree', .655, .07, .975, .55], ['tree', .755, .55, .86, .83], ['scen_flowers', .565, .7, .68, .805],
    ['farcity', 0, .27, .25, .6], ['farcity', .32, .33, .56, .61], ['farcity', .56, .28, .76, .6], ['scen_hills', .76, .48, 1, .68], ['sky', 0, 0, 1, .5]],
  river: [['gumble', .415, .79, .585, 1], ['stones', .3, .62, .7, 1], ['sky', 0, 0, 1, .4]],
  plaza: [['notice', .108, .59, .256, .83], ['fountain', .488, .61, .684, .83], ['tower', .33, .08, .445, .28], ['tower', .35, .28, .42, .56], ['tower', .288, .55, .484, .735], ['hall', .665, .24, 1, .74], ['sky', 0, 0, 1, .32]],
  hall: [['exit', .035, .22, .15, .885], ['map', .212, .36, .33, .61], ['table', .295, .5, .48, .8], ['council', .475, .26, .835, .8], ['log', .87, .38, .985, .62]]
};
function vpHit(x, y, draft) {
  const sc = VPV.sc, v = V(), things = vThings(), get = id => things.find(t => t.id === id), [bx, by] = vpAir();
  if (sc === 'meadow' && Math.hypot((x - bx) * VPW / VPH, y - by) < .075) return get('butterfly');
  for (const [id, x0, y0, x1, y1] of VPHITS[sc]) { const t = x >= x0 && x <= x1 && y >= y0 && y <= y1 && get(id); if (!t) continue;
    if (t.x == null) return draft === 'dig' ? null : { words: t.words };      // far away: only to look at
    if (id !== 'stones') return t; if (y > .88) continue;      // open water in front: nothing to touch
    return v.fed && (v.crossed || y > .7 && STONEX.some(s => Math.abs(s - x) < .052)) ? { ...t, tap: 'use' } : t; }
  return null;
}
/* Off to the next place: a sign, or the edge of the painting itself. */
function vpEdge(px, py, x, y) {
  const sign = VPV.signs.find(s => px > s.x - 8 && px < s.x + s.w + 8 && py > s.y - 10 && py < s.y + 36); if (sign) return sign.d;
  const t = vpHit(x, y), to = VSC[VPV.sc]; if (t && t.x != null) return ''; return x > .955 && to.e ? 'e' : x < .045 && to.w ? 'w' : '';
}

/* ---------- the power comes back ---------- */
/* The first time the child switches the plan on, the picture leaves the hall for a few seconds. In the plaza the tower wakes, then the lamps, the windows and the fountain. Then the far city, seen from
   the meadow: each street lights up by what it was given. A tap ends it. The words come afterwards, as they were. */
var VPSHOW = null;
const VPEND = 8.2, VPCUT = 4.6;
const vpReady = () => ['plaza', 'meadow'].every(p => vpImg('voltara_' + p).ok && vpImg('voltara_' + p + '_lit').ok);
function vpPower(first, then) {
  vpFetch(true); if (!first || calm || document.hidden || V().sc !== 'hall') return then();
  const name = document.getElementById('place').style; name.visibility = 'hidden';      // the picture leaves the hall, so the hall's name goes too
  const f = VPSHOW = { t: 0, held: 0, rung: 0, end: () => { if (VPSHOW !== f) return; VPSHOW = null; name.visibility = ''; if (FLY === me) FLY = null; PL.fade = 1; PL.idle = 0; then(); } }, me = FLY = { stop: () => { if (VPSHOW === f) { VPSHOW = null; name.visibility = ''; } } };
  setTimeout(() => { if (f.t + f.held < 1) f.end(); }, 6000);      // the picture stands still: go on
}
function vpFilm(dt) {
  const f = VPSHOW; if (!f || S.mode !== 'planet') return false;
  if (!f.t && !vpReady()) { if ((f.held += dt) > 3) f.end(); else { cx.fillStyle = '#04060e'; cx.fillRect(0, 0, vw, vh); } return true; }      // dark until its pictures are here, for three seconds at most
  f.t += dt; const t = f.t, ease = (a, b) => { const p = Math.max(0, Math.min(1, (t - a) / (b - a))); return p * p * (3 - 2 * p); }; if (t >= VPEND) { f.end(); return true; }
  const plaza = t < VPCUT, sc = plaza ? 'plaza' : 'meadow', wide = Math.max(vw, vh * VPW / VPH) < vw * 1.02, plan = vpPlanned();
  Object.assign(VPV, { sc, on: true, eve: true, signs: [] });
  if (plaza) vpCam(VPV, wide ? .5 : .386 + .2 * ease(1.6, 4.2), 1 + .05 * ease(0, VPCUT), .5); else vpCam(VPV, wide ? .36 : .2 + .26 * ease(4.9, 7.4), 1.22 + .06 * ease(VPCUT, VPEND), .5);
  vpBase(sc, 'dusk');
  const on = plaza ? (g, i) => g === 'T' ? ease(.7, 1.7) : g === 'L' ? ease(1.7 + Math.min(4, i) * .25, 1.9 + Math.min(4, i) * .25) : plan(g, i) * ease(2.5 + VPNEAR[i] * .07, 2.7 + VPNEAR[i] * .07)
    : (g, i, of) => g === 'T' ? 1 : plan(g, i, of) * ease(5.1 + 'RCI'.indexOf(g) * .5 + (i * 7 % of) / of * .7, 5.25 + 'RCI'.indexOf(g) * .5 + (i * 7 % of) / of * .7);
  vpLights(cx, sc, VPV.W, VPV.H, VPV.ox, VPV.oy, on, 1, VPGLOW[sc]); if (plaza) { const much = ease(3.2, 4); if (much > 0) vpFountain(much); } else vpShip();
  for (const [when, note, long, kind] of [[.7, 130, 1, 'triangle'], [1.7, 523, .16], [1.95, 587, .16], [2.2, 659, .16], [2.45, 784, .16], [2.7, 880, .3], [5.1, 523, .22], [5.6, 659, .22], [6.1, 784, .4]]) if (t >= when && f.rung < when) { f.rung = when; beep(note, long, kind); }
  const dark = Math.max(1 - ease(0, .5), plaza ? ease(VPCUT - .35, VPCUT) : 1 - ease(VPCUT, VPCUT + .35), ease(VPEND - .4, VPEND)); if (dark > 0) { cx.fillStyle = `rgba(4,6,14,${dark})`; cx.fillRect(0, 0, vw, vh); }
  return true;
}
/* A tap or a key while something plays ends it, and does nothing else. So does putting the game away. */
function vpSkip() { const on = VPSHOW || VPDOWN; if (on) on.end(); return !!on; }
document.addEventListener('click', e => {
  const t = e.target, fall = FLY && FLY.skip && V().sc === 'meadow' && (t.id === 'flycv' || t.closest('#roomReading') && !t.closest('#cardbox')); if (fall) FLY.skip();      // the card lies over the picture, so a tap beside its words counts
  if (fall || t !== cv && vpSkip()) { e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener('keydown', e => { if (!e.repeat && vpSkip()) { e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) vpSkip(); });

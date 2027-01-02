/* ===== KIS TO EVERY GALAXY: the space map, the wormholes, and the scan =====
   Marc, 1 January: KIS in the middle. Each galaxy has its own wormhole and its own planets. "We are trying to find new planets. The ones that are safe
   for humans to walk on and breathe are able to be tapped or lit up." Metrica was first. Then: "the galaxy should have like a number of planets, but only
   one of them is lit up with the name on it" and "Do that for every galaxy." Patternox stays shut: its wormhole is broken.
   trip.py puts this into the children's version of the flight. The planets, their jobs, cards, battles and KIS stay as they are. */
const SPIMG = {}; for (const n in SPPIC) SPIMG[n] = Object.assign(new Image(), { src: SPPIC[n] });
const spImg = n => { const i = SPIMG[n]; return i && i.complete && i.naturalWidth ? i : null; };
function spPut(n, X, Y, W, turn) { const i = spImg(n); if (!i) return; const H = W * i.naturalHeight / i.naturalWidth; cx.save(); cx.translate(X, Y); if (turn) cx.rotate(turn); cx.drawImage(i, -W / 2, -H / 2, W, H); cx.restore(); }
const spEase = k => k * k * (3 - 2 * k), spStep = (a, b, x) => spEase(Math.max(0, Math.min(1, (x - a) / (b - a))));
const spTall = () => vw < vh;
const ktFloor = (y, up) => Math.min(y, vh - (KT.cap || 70) - up);      /* a name never hides behind the words: KT.cap is how tall the words are now */

/* ---- the words Marc has been shown ---- */
const KTW = {
  space: 'You are in space. Earth needs a new home, and your ship can search for one. Tap a galaxy to fly there.',
  worm: 'Hold on! The wormhole pulls you in.',
  metrica: 'Galaxy Metrica. Your ship scans every planet. The ones that light up have air you can breathe and ground you can walk on.',
  numerix: 'Galaxy Numerix. Your ship scans every planet. Only Voltara lights up. It has air you can breathe and ground you can walk on. Tap it to land.',
  numerixOpen: 'Galaxy Numerix. Your ship scans every planet. Only Voltara lights up. It has air you can breathe and ground you can walk on. Tap it to land, or tap the trade beacon to trade.',
  databa: 'Galaxy Databa. Your ship scans every planet, and not one of them is safe. But Tally Station floats here, dark and quiet. A mission called Operation Stardust waits inside. Tap the station to dock.',
  databaLit: 'Galaxy Databa. Your ship scans every planet, and not one of them is safe. But look at Tally Station! Its windows are shining, because you brought the power back. Tap the station to dock.',
  geometrica: "Galaxy Geometrica. Your ship scans every planet, and none of them light up. But one is a possible planet: Zephyron. You can't land yet.",
  zephyron: "Your radio picks up a strange sound from Zephyron. Is that singing? Your scanner finds huge fields of grass, waving in the wind. We are currently running tests, so you can't land yet.",
  sign: ['Possible planet', 'We are currently running tests.'],
  hint: { metrica: 'Tap a planet that is lit up to land on it.', numerix: 'Tap Voltara to land.', numerixOpen: 'Tap the trade beacon to trade. Or tap Voltara to land.', databa: 'Tap Tally Station to dock.', geometrica: "You can't land here yet." },
  back: ' To see all the galaxies, tap Space map.',
  map: 'Tap a galaxy to fly there.',
  sos: 'Your radio picks up a distress signal. A computer voice says, "Help! This is Tally Station, in Galaxy Databa. Help!" You call back, but nobody answers.',
  way: (galaxy, place) => `You are taking the wormhole to ${galaxy}. Then your ship will follow the coordinates to ${place}.`,
  coords: 'Your ship knows the way to these places.',
  quiet: 'No new messages.',
  airless: "There is no air here. You can't land.",
  molten: "The ground is melted rock. Your ship would sink. You can't land.",
  cloudy: "This planet is all cloud. There is no ground to stand on. You can't land.",
  frozen: "It is so cold here that the air has frozen. You can't land." };

/* ---- what is in each galaxy. "wide" is for a screen on its side, "tall" for one held upright: across, down, size. The dark ones come in four kinds, and
   the kind says why nobody can land. stay: a touch is answered from where the ship is. open: nothing to scan, it is always bright. soft: it isn't round, so its light has no edge. sign: dark, but it might be safe, so it carries a warning sign.
   pic: which picture it has now, when that isn't its own name ---- */
const KTG = {
  metrica: { wide: [.13, .79], tall: [.2, .8], here: [
    { id: 'chronosia', name: 'Chronosia', rim: '#ffc9b0', wide: [.31, .33, .15], tall: [.29, .25, .175], go: () => landChrono() },
    { id: 'brindaro', name: 'Brindaro', rim: '#8fe0dc', wide: [.66, .25, .115], tall: [.74, .2, .135], go: () => landLen() },
    { id: 'xylophora', name: 'Xylophora', rim: '#9fe8d8', wide: [.77, .62, .14], tall: [.72, .55, .16], go: () => landXylo() },
    { id: 'tamber', name: 'Tamber', rim: '#ffb870', wide: [.45, .68, .078], tall: [.33, .58, .095], go: () => landTamber() },
    { id: 'cloudy', dark: 'cloudy', span: 1.9, wide: [.905, .32, .07], tall: [.86, .385, .064] },
    { id: 'airless', dark: 'airless', wide: [.11, .5, .042], tall: [.53, .36, .05] },
    { id: 'molten', dark: 'molten', wide: [.5, .41, .05], tall: [.11, .43, .055] },
    { id: 'frozen', dark: 'frozen', wide: [.595, .8, .048], tall: [.56, .74, .055] }] },
  numerix: { wide: [.13, .79], tall: [.2, .8], here: [
    { id: 'numerix_cloudy', dark: 'cloudy', wide: [.86, .3, .1], tall: [.82, .2, .11] },
    { id: 'numerix_airless', dark: 'airless', wide: [.1, .5, .05], tall: [.12, .46, .06] },
    { id: 'numerix_molten', dark: 'molten', wide: [.82, .68, .062], tall: [.87, .62, .07] },
    { id: 'numerix_frozen', dark: 'frozen', wide: [.37, .71, .056], tall: [.4, .67, .065] },
    { id: 'voltara', name: 'Voltara', rim: '#ffb0e0', wide: [.57, .42, .2], tall: [.55, .44, .225], go: () => landSay(vLandLine(), say) },
    { id: 'beacon', name: () => tradeOpen() ? 'Trade beacon' : 'Trade beacon (silent)', open: true, stay: true, span: 1.25, wide: [.28, .3, .075], tall: [.25, .2, .095], go: () => say(tradeTry()) }] },
  databa: { wide: [.13, .79], tall: [.2, .8], here: [
    { id: 'databa_molten', dark: 'molten', wide: [.29, .31, .08], tall: [.24, .23, .1] },
    { id: 'databa_cloudy', dark: 'cloudy', wide: [.87, .62, .11], tall: [.84, .63, .12] },
    { id: 'databa_frozen', dark: 'frozen', wide: [.8, .25, .056], tall: [.83, .2, .068] },
    { id: 'databa_airless', dark: 'airless', wide: [.36, .7, .05], tall: [.16, .55, .06] },
    { id: 'tally', name: 'Tally Station', pic: () => ktLit('databa') ? 'tally_lit' : 'tally_dark', rim: '#8fe3e0', soft: true, span: .61, wide: [.57, .43, .22], tall: [.52, .42, .24], go: () => landTally() }] },
  geometrica: { wide: [.13, .79], tall: [.2, .8], here: [
    { id: 'geometrica_cloudy', dark: 'cloudy', span: 1.9, wide: [.27, .32, .085], tall: [.26, .22, .085] },
    { id: 'geometrica_frozen', dark: 'frozen', wide: [.86, .27, .065], tall: [.84, .22, .075] },
    { id: 'geometrica_airless', dark: 'airless', wide: [.79, .71, .075], tall: [.85, .67, .08] },
    { id: 'geometrica_molten', dark: 'molten', wide: [.39, .7, .05], tall: [.15, .56, .06] },
    { id: 'zephyron', dark: 'zephyron', sign: true, wide: [.58, .42, .19], tall: [.54, .41, .225] }] } };
/* what the child did, seen from space: the power is back on Tally Station, or Voltara's city has light */
const ktLit = g => g === 'databa' ? !!(S.tally && S.tally.power) : g === 'numerix' && !!S.v && !!(lastDay() || V().plan);
const spSpot = o => { const a = spTall() ? o.tall : o.wide, m = Math.min(vw, vh); return { x: a[0] * vw, y: a[1] * vh, r: (a[2] || 0) * m }; };
const SPMODE = { planet: 'voltara', world: 'beacon', chrono: 'chronosia', xylo: 'xylophora', len: 'brindaro', tamber: 'tamber', tally: 'tally', star: 'tally' };      /* which planet the ship rises from */
const SPBELT = { x: .5, y: .735 };      /* the belt is one more place on the map, for those who want it */
const KT = { g: 'metrica', worm: null, scan: null, hop: null, in: 0, ask: null, full: null, dest: null, card: null, tray: null, free: 0 };
const ktIn = () => S.mode === 'space' && !!KTG[S.at] && !SP.to && !SP.out;      /* inside a galaxy. KT.g: the one that is on the screen */
const ktDone = () => !KT.scan || tNow - KT.scan.t0 > KT.scan.t;
const spBusy = () => !!(widget && widget.kind !== 'nearask');

/* ---- drawing: the sky, the ship, the names ---- */
const SPSKY = { key: '', c: null };
function spSky() { const dpr = cv.width / Math.max(1, vw), key = cv.width + 'x' + cv.height; if (SPSKY.key !== key) { const c = SPSKY.c = document.createElement('canvas'), g = c.getContext('2d'); SPSKY.key = key; c.width = Math.max(1, cv.width); c.height = Math.max(1, cv.height); g.scale(dpr, dpr);
    g.fillStyle = '#0a1230'; g.fillRect(0, 0, vw, vh); const M = Math.max(vw, vh); for (const [x, y, r, q] of [[.5, .5, .8, 'rgba(52,62,130,.5)'], [.16, .2, .5, 'rgba(70,52,120,.3)'], [.86, .74, .5, 'rgba(30,86,140,.34)']]) { const G = g.createRadialGradient(vw * x, vh * y, 0, vw * x, vh * y, M * r); G.addColorStop(0, q); G.addColorStop(1, 'rgba(6,8,28,0)'); g.fillStyle = G; g.fillRect(0, 0, vw, vh); }
    for (let i = 0; i < 260; i++) { const r = .45 + Math.pow(beltHash(i, 31), 4) * 1.7; g.fillStyle = `rgba(255,244,226,${.3 + .6 * beltHash(i, 41)})`; g.beginPath(); g.arc(beltHash(i, 11) * vw, beltHash(i, 21) * vh, r, 0, 7); g.fill(); } }
  cx.drawImage(SPSKY.c, 0, 0, vw, vh);
  if (!calm) for (let i = 0; i < 16; i++) { const a = .35 + .35 * Math.sin(tNow * (1 + beltHash(i, 3)) + i * 2); cx.fillStyle = `rgba(255,248,232,${a})`; circ(beltHash(i, 71) * vw, beltHash(i, 81) * vh, 1.7); cx.fill(); } }
/* the child's own painted ship. It is a side view, so it tips up or down and turns round, and never spins */
function spShip(X, Y, W, tilt, flip, flame, pic) { const i = spImg(pic || 'ship'); if (!i) return rocket(X, Y, W * .7, flip ? Math.PI : 0, { flame }); const H = W * i.naturalHeight / i.naturalWidth; cx.save(); cx.translate(X, Y); if (flip) cx.scale(-1, 1); cx.rotate(tilt || 0);
  if (flame) { const f = calm ? 1 : 1 + Math.sin(tNow * 40) * .15; for (const [ex, ey] of [[-.45, -.27], [-.44, 0]]) for (const [l, t, c] of [[.28, .07, 'rgba(255,150,50,.9)'], [.16, .038, '#fff0b0']]) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(W * (ex + .02), H * ey - W * t * .6); cx.lineTo(W * (ex - l * f), H * ey); cx.lineTo(W * (ex + .02), H * ey + W * t * .6); cx.fill(); } }
  cx.drawImage(i, -W / 2, -H / 2, W, H); cx.restore(); }
const spTilt = (dx, dy) => Math.max(-.42, Math.min(.42, Math.atan2(dy, Math.abs(dx) + 1e-6) * .6));
function spTag(text, X, Y, fs, bold, bg, col) { cx.font = `${bold ? 700 : 400} ${fs}px "Andika", "Trebuchet MS", sans-serif`; const w = cx.measureText(text).width + 16, h = fs * 1.6, x = Math.max(w / 2 + 4, Math.min(vw - w / 2 - 4, X)); cx.fillStyle = bg; rr(x - w / 2, Y - h / 2, w, h, 7); cx.fill(); cx.fillStyle = col; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, x, Y + 1); cx.textBaseline = 'alphabetic'; return [x - w / 2, Y - h / 2, x + w / 2, Y + h / 2]; }
const spName = (t, X, Y, fs) => spTag(t, X, Y, fs || Math.max(15, Math.min(20, vw * .02)), true, 'rgba(6,9,18,.82)', '#fff'), spLine = (t, X, Y) => spTag(t, X, Y, Math.max(13, Math.min(16, vw * .0155)), false, 'rgba(6,9,18,.6)', '#dfe6f0');
/* what a finger can touch right now. Each frame writes it afresh, so nothing hidden can be touched */
let SPHIT = [];
const spHit = (px, py) => { let best = null, bs = 1; for (const h of SPHIT) { let s = h.r ? Math.hypot(px - h.x, py - h.y) / h.r : 9; for (const b of h.box || []) if (b && px > b[0] - 5 && px < b[2] + 5 && py > b[1] - 5 && py < b[3] + 5) s = Math.min(s, .5); if (s <= bs) { bs = s; best = h; } } return best; };

/* ---- the map: KIS in the middle, five galaxies around it ---- */
function ktMap(R, dt) { const S0 = GAL.station, live = KT.in === 0 && !KT.worm;
  for (const [id, g] of Object.entries(GAL)) { if (id === 'station') continue; const bad = id === 'patternox'; cx.strokeStyle = bad ? 'rgba(255,90,77,.45)' : 'rgba(170,200,255,.3)'; cx.lineWidth = 2; cx.setLineDash([3, 8]); cx.lineDashOffset = calm ? 0 : -tNow * 12; cx.beginPath(); cx.moveTo(S0.x * vw, S0.y * vh); cx.lineTo(g.x * vw, g.y * vh); cx.stroke(); cx.setLineDash([]);
    if (bad) { const at = vw < 520 ? .36 : .5, mx = (S0.x + (g.x - S0.x) * at) * vw, my = (S0.y + (g.y - S0.y) * at) * vh; cx.strokeStyle = '#ff5a4d'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(mx - 9, my - 9); cx.lineTo(mx + 9, my + 9); cx.moveTo(mx + 9, my - 9); cx.lineTo(mx - 9, my + 9); cx.stroke(); } }
  for (const [id, g] of Object.entries(GAL)) { const X = g.x * vw, Y = g.y * vh; if (id === 'station') { const gl = cx.createRadialGradient(X, Y, 0, X, Y, R * 1.5); gl.addColorStop(0, 'rgba(160,200,255,.32)'); gl.addColorStop(1, 'rgba(160,200,255,0)'); cx.fillStyle = gl; circ(X, Y, R * 1.5); cx.fill(); spPut('panels', X, Y, R * 2.5, .12); spPut('wheel', X, Y, R * 1.24, .12 + (calm ? 0 : tNow * .08)); } else { cx.globalAlpha = id === 'patternox' ? .55 : 1; spPut('g_' + id, X, Y, R * 2.9, calm ? 0 : Math.sin(tNow * .12 + X) * .04); cx.globalAlpha = 1; } }
  if (HAZON.on) { const X = SPBELT.x * vw, Y = SPBELT.y * vh, Q = R * .74; for (let i = 0; i < 9; i++) { const u = (i - 4) / 4; spPut('rock' + i % 5, X + u * Q * 1.15 + (beltHash(i, 2) - .5) * Q * .2, Y + u * u * Q * .22 + (beltHash(i, 4) - .5) * Q * .5 + (calm ? 0 : Math.sin(tNow * .8 + i * 1.9) * 2), Q * (.26 + .3 * beltHash(i, 6)) * (1.15 - Math.abs(u) * .35), (calm ? 0 : tNow * (.05 + .05 * beltHash(i, 8)) * (i % 2 ? 1 : -1)) + i); } }
  if (S.pullZone) { const g = GAL.databa, X = g.x * vw + R * 1.55, Y = g.y * vh + R * .35, rz = R * .55, gr = cx.createRadialGradient(X, Y, 0, X, Y, rz);      /* [v120] the pull's trail end, as it was */
    gr.addColorStop(0, 'rgba(190,90,255,.45)'); gr.addColorStop(1, 'rgba(190,90,255,0)'); cx.fillStyle = gr; circ(X, Y, rz); cx.fill(); cx.setLineDash([4, 6]); cx.strokeStyle = 'rgba(220,170,255,.8)'; cx.lineWidth = 2; circ(X, Y, rz * .8); cx.stroke(); cx.setLineDash([]); cx.font = `${Math.max(12, vw * .016)}px "Andika", sans-serif`; cx.fillStyle = '#e9d6ff'; cx.textAlign = 'center'; cx.fillText('the pull', X, Y + 5); }
  if (!live) return;
  for (const [id, g] of Object.entries(GAL)) { const X = g.x * vw, Y = g.y * vh, ly = ktFloor(Y + R * (id === 'station' ? .84 : .98), vw >= 520 ? 42 : 18), box = [spName(g.name, X, ly)]; if (vw >= 520) box.push(spLine(g.line, X, ly + 27)); SPHIT.push({ kind: 'galaxy', id, x: X, y: Y, r: R * (id === 'station' ? .85 : 1.1), box }); }
  if (HAZON.on) { const X = SPBELT.x * vw, Y = SPBELT.y * vh; SPHIT.push({ kind: 'belt', id: 'belt', x: X, y: Y, r: Math.max(28, R * .7), box: [spName('Asteroid belt', X, vw < 520 ? Y - R * .6 : ktFloor(Y + R * .62 + 6, 18), Math.max(13, Math.min(16, vw * .0155)))] }); } }
const spPark = id => id === 'station' ? (spTall() ? [.26, .5] : [.35, .38]) : [GAL[id].x + (GAL[id].x > .7 ? -.09 : .09) * (spTall() ? 1.25 : 1), GAL[id].y + .045];      /* the ship waits beside a place, never on top of it */
function ktFly(R, dt) { let dx = 1, dy = -.3, W = R * 1.02, flame = false, ox = 0, oy = 0; const w = KT.worm;
  if (w) { const q = w.mouth ? spEase(w.q) : 0; if (!w.mouth) return; dx = w.left ? -1 : 1; dy = .3; const a = q * 2.2, L = Math.hypot(w.sx - w.x, w.sy - w.y) * (1 - q), A = Math.atan2(w.sy - w.y, w.sx - w.x) + a; return spShip(w.x + Math.cos(A) * L, w.y + Math.sin(A) * L, W * (1 - .93 * q), spTilt(dx, dy), dx < 0, true); }
  if (SP.to) { const T = GAL[SP.to]; dx = (T.x - SP.x) * vw; dy = (T.y - SP.y) * vh; const d = Math.hypot(T.x - SP.x, T.y - SP.y), step = .26 * dt, stop = KTG[SP.to] ? .13 : .085; flame = true; SP.ang = Math.atan2(dy, dx);
    if (KT.d0 == null || KT.to !== SP.to) { KT.d0 = d; KT.to = SP.to; const S0 = GAL.station; KT.side = dx * (S0.y - SP.y) * vh - dy * (S0.x - SP.x) * vw > 0 ? -1 : 1; } if (d <= step + stop) { KT.to = null; if (KTG[SP.to]) return ktWorm('in'); return ktArrive(); } SP.x += (T.x - SP.x) / d * step; SP.y += (T.y - SP.y) / d * step; const L = Math.hypot(dx, dy) || 1, o = Math.sin(Math.PI * Math.max(0, Math.min(1, (KT.d0 - d) / Math.max(.01, KT.d0 - stop)))) * R * 1.35 * KT.side; ox = -dy / L * o; oy = dx / L * o; }
  else if (S.at) { const h = KT.hop && KT.hop.id === 'belt' ? KT.hop : null, p = h ? [SPBELT.x, SPBELT.y] : spPark(S.at), q = Math.min(1, dt * (h ? 3.2 : 4)); if (h) { dx = (p[0] - SP.x) * vw; dy = (p[1] - SP.y) * vh; flame = true; W *= 1 - .75 * spEase(Math.min(1, (tNow - h.t0) / h.t)); } SP.x += (p[0] - SP.x) * q; SP.y += (p[1] - SP.y) * q; }
  cx.globalCompositeOperation = 'lighter'; for (const t of TRAIL) { t[2] -= dt * .9; cx.fillStyle = `rgba(255,190,90,${Math.max(0, t[2]) * .6})`; circ(t[0] * vw, t[1] * vh, R * .045 * (1.4 - t[2])); cx.fill(); } cx.globalCompositeOperation = 'source-over'; while (TRAIL.length && TRAIL[0][2] <= 0) TRAIL.shift();
  const X = KT.px = SP.x * vw + ox, Y = KT.py = SP.y * vh + oy; if (SP.to) TRAIL.push([X / vw, Y / vh, 1]); spShip(X, Y, W, spTilt(dx, dy), dx < 0, flame);
  if (S.at && !SP.to && !KT.hop && KT.in === 0) SPHIT.push({ kind: 'ship', id: 'ship', x: X, y: Y, r: Math.max(30, W * .5) });
  if (S.ship && !KT.hop && !SP.to) { cx.font = `italic 700 ${Math.max(13, Math.min(16, vw * .016))}px "Andika", "Trebuchet MS", sans-serif`; cx.textAlign = 'center'; const tw = cx.measureText(S.ship).width / 2, x = Math.max(tw + 4, Math.min(vw - tw - 4, X)), free = y => !SPHIT.some(h => (h.box || []).some(b => b && x + tw > b[0] && x - tw < b[2] && y + 5 > b[1] && y - 13 < b[3])), y = [Y - R * .36, Y + R * .5].find(free);
    if (y) { cx.lineJoin = 'round'; cx.lineWidth = 4; cx.strokeStyle = 'rgba(6,9,18,.85)'; cx.strokeText(S.ship, x, y); cx.fillStyle = '#ffd98a'; cx.fillText(S.ship, x, y); } } }
function ktArrive() { const id = SP.to; SP.to = null; SP.out = false; S.at = id; delete S.fly; save(); beep(520, .15); drawWords();
  if (KT.dest === id) { KT.dest = null; return dockStation(say); } if (KT.dest) return;      /* home from Coordinates: straight inside */
  say(id === 'station' ? 'The KIS Station. Home. Tap it, or type dock, to go inside.' : KTW[id === 'numerix' && tradeOpen() ? 'numerixOpen' : id === 'databa' && ktLit(id) ? 'databaLit' : id]); }      /* no invitation to trade while the beacon is silent */

/* ---- the wormholes. Each one shows what its galaxy is about: measuring tapes for Metrica, the numbers 1 to 100 for Numerix, bar graphs for Databa, shapes for
   Geometrica. cols: deep, bright, second colour, ridges, ring, light at the end, flash. glow and haze: the mouth on the map. V: how long the picture on the walls is,
   the first time and later. len: how far the ship flies ---- */
const KTHOLE = {
  metrica: { def: 'TAPE', glow: '120,215,255', haze: '60,120,255', flash: '206,238,255', line: '90,180,255', cols: [[.015, .04, .17], [.06, .33, .80], [.34, .10, .55], [.42, .88, 1], [.3, .7, 1], [.55, .84, 1], [.80, .93, 1]] },
  numerix: { def: 'ONCE', glow: '255,214,122', haze: '255,140,40', flash: '255,246,220', line: '255,178,62', V: [9, 6.4], len: [10.5, 7.8], cols: [[.10, .035, .05], [.62, .27, .05], [.42, .07, .20], [1, .74, .34], [1, .72, .3], [1, .88, .6], [1, .96, .86]] },
  databa: { def: 'LOOP', glow: '255,170,150', haze: '230,60,90', flash: '255,236,228', line: '255,120,105', V: [7.5, 7.5], cols: [[.10, .015, .07], [.55, .12, .20], [.28, .08, .46], [1, .60, .52], [1, .5, .42], [1, .8, .72], [1, .93, .89]] },
  geometrica: { def: 'ONCE', glow: '150,255,196', haze: '30,170,120', flash: '226,255,238', line: '90,230,150', V: [8.4, 6.4], len: [10, 7.8], cols: [[.01, .06, .08], [.03, .34, .24], [.05, .16, .46], [.50, 1, .72], [.4, 1, .65], [.72, 1, .84], [.89, 1, .94]] } };
/* the pictures on the walls, 1024 by 1024: once round the tunnel, and from its start to its end. "out" is the way home, so it is seen from the other end */
const ktBox = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
const KTWALL = {
  /* 1 to 100, ten in every ring. On the way there they go up. On the way home they go down */
  numerix(c, out) { const q = 102.4; for (let row = 0; row < 10; row++) for (let i = 0; i < 10; i++) { const n = (out ? 9 - row : row) * 10 + i + 1, x = i * q, y = row * q, ten = n % 10 === 0;
    ktBox(c, x + 6, y + 6, q - 12, q - 12, 18); c.fillStyle = ten ? 'rgba(255,190,70,.95)' : 'rgba(34,14,52,.78)'; c.fill(); c.strokeStyle = ten ? '#fff6d4' : 'rgba(255,206,110,.95)'; c.lineWidth = 4; c.stroke();
    c.fillStyle = ten ? '#40160c' : '#fff6dc'; c.font = `700 ${n === 100 ? 46 : 58}px "Andika", "Trebuchet MS", sans-serif`; c.fillText(n, x + q / 2, y + q / 2 + 3); } },
  /* every bar and the tally marks under it say the same number */
  databa(c) { [[3, 7, 5, 9, 2, 6, 10, 4], [8, 1, 6, 4, 10, 5, 3, 7]].forEach((bars, b) => { const base = b * 512 + 374; c.fillStyle = 'rgba(255,232,220,.95)'; c.fillRect(0, base + 3, 1024, 7);
    bars.forEach((n, i) => { const x = i * 128; c.fillStyle = ['#ff8a72', '#ffd166', '#ff6f9f', '#7fe3d6'][(i + b) % 4]; for (let k = 0; k < n; k++) { ktBox(c, x + 24, base - (k + 1) * 35, 80, 31, 6); c.fill(); }
      c.strokeStyle = '#fff6ee'; c.lineWidth = 8; c.lineCap = 'round'; const five = Math.ceil(n / 5), x0 = x + 64 - five * 27 + 6; for (let k = 0; k < n; k++) { const gx = x0 + Math.floor(k / 5) * 56, j = k % 5; c.beginPath(); if (j < 4) { c.moveTo(gx + j * 12 + 3, base + 30); c.lineTo(gx + j * 12 + 3, base + 100); } else { c.moveTo(gx - 6, base + 90); c.lineTo(gx + 47, base + 42); } c.stroke(); } }); }); },
  /* cut glass: every ring has one side more than the ring before it, from 3 to 10. On the way home, one side fewer */
  geometrica(c, out) { const q = 128; for (let row = 0; row < 8; row++) for (let i = 0; i < 8; i++) { const sides = 3 + (out ? 7 - row : row), hue = 72 + (sides - 3) * 27, X = (i + .5) * q, Y = (row + .5) * q, r = (sides < 5 ? 58 : 54) * (i % 2 ? .86 : 1), turn = -Math.PI / 2 + (sides % 2 ? 0 : Math.PI / sides) + (i % 2 ? Math.PI / sides : 0), at = k => [X + Math.cos(turn + k * 2 * Math.PI / sides) * r, Y + Math.sin(turn + k * 2 * Math.PI / sides) * r];
    for (let k = 0; k < sides; k++) { const a = at(k), b = at(k + 1); c.beginPath(); c.moveTo(X, Y); c.lineTo(...a); c.lineTo(...b); c.closePath(); c.fillStyle = `hsla(${hue + (k % 3) * 9},82%,${46 + 22 * beltHash(k + row * 9, i + 3)}%,.88)`; c.fill(); }
    c.beginPath(); for (let k = 0; k < sides; k++) c.lineTo(...at(k)); c.closePath(); c.strokeStyle = 'rgba(244,255,248,.96)'; c.lineWidth = 4; c.stroke(); } } };
const KTGL = { c: null, g: null, p: {}, tex: null, wall: '', no: false, px: 900, slow: 0 };      /* px: how finely it is drawn. An older iPad that falls behind gets a softer tunnel, never a jerky one */
const KTFRAG = `precision highp float; uniform vec2 R; uniform float T, Z, E, V; uniform sampler2D P;
float h(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fb(vec3 p) { return .55 * n(p) + .28 * n(p * 2.03 + 3.1) + .17 * n(p * 4.1 + 7.7); }
void main() { vec2 p = (gl_FragCoord.xy - .5 * R) / min(R.x, R.y) * 2.; p += .3 * vec2(sin(T * .9), cos(T * .7)) * (1. - smoothstep(0., 1.5, length(p)));
  float r = length(p) + 1e-4, a = atan(p.y, p.x), d = .6 / r + Z;
#ifdef TAPE
  float sw = .5 * sin(d * .32) + d * .16;
#else
  float sw = .22 * sin(d * .32) + d * .05;
#endif
  float tw = a + sw; vec3 q = vec3(cos(tw) * 1.5, sin(tw) * 1.5, d * .8);
  float f = fb(q * 1.25), g = fb(q * vec3(3.4, 3.4, .55) + 9.), rg = pow(1. - abs(2. * g - 1.), 6.), near = smoothstep(.10, .34, r);
  vec3 c = mix(C0, C1, smoothstep(.3, .68, f)); c += C2 * smoothstep(.48, .74, fb(q * .8 + 20.)); c += C3 * rg * .85;
#ifdef TAPE
  float k = fract(tw * 3. / 6.28318), s = (k - .5) / .085, al = d * 6., i = floor(al + .5), e = abs(al - i), big = step(mod(i, 5.), .5);
  float tape = smoothstep(1., .88, abs(s)), edge = smoothstep(.78, .88, abs(s)), tick = smoothstep(.13, .07, e) * step(s, mix(-.1, .5, big));
  vec3 gold = mix(vec3(.99, .84, .48), vec3(.86, .55, .22), edge); gold = mix(gold, vec3(.20, .11, .10), tick * near); c = mix(c, gold * (.55 + .6 * f) * (.35 + .75 * near), tape * smoothstep(.05, .2, r));
#else
  float v = (d - .5) / V; vec4 w1 = texture2D(P, vec2(.5 - tw / 6.28318, v)), w2 = texture2D(P, vec2(.5 - (atan(-p.y, -p.x) + 3.14159265 + sw) / 6.28318, v)), w = (p.x > 0. ? w1 : w2) * smoothstep(.035, .15, r);      /* looked up twice, so the line where the angle starts again can't be seen */
#ifdef ONCE
  w *= step(0., v) * step(v, 1.);
#endif
  c = c * (1. - w.a) + w.rgb * (.62 + .5 * f) * (.5 + .62 * near);
#endif
  float ring = smoothstep(.10, .0, abs(fract(d * .5) - .5)) * .5; c += C4 * ring * ring * near;
  c *= .22 + 1.05 * smoothstep(.02, .8, r); c += C5 * exp(-r * 7.) * 1.1; c *= 1. - .3 * smoothstep(1.1, 2.2, r);
  float w0 = E * 2.6; c = mix(c, C6, smoothstep(w0, w0 * .35 - .02, r) * step(.001, E)); gl_FragColor = vec4(c, 1.); }`;
/* one small program for each wormhole, made the first time a child flies there */
function ktGl(id) { if (KTGL.no) return null; try {
    if (!KTGL.g) { const c = document.createElement('canvas'), g = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!g) throw 0; g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); c.addEventListener('webglcontextlost', () => { KTGL.no = true; KTGL.g = null; }); KTGL.c = c; KTGL.g = g; }
    const g = KTGL.g; if (!KTGL.p[id]) { const H = KTHOLE[id], pr = g.createProgram(), head = `#define ${H.def}\n` + H.cols.map((v, i) => `#define C${i} vec3(${v.map(n => n.toFixed(3)).join(',')})\n`).join(''); for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }'], [g.FRAGMENT_SHADER, head + KTFRAG]]) { const sh = g.createShader(t); g.shaderSource(sh, s); g.compileShader(sh); if (!g.getShaderParameter(sh, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(sh)); g.attachShader(pr, sh); }
      g.bindAttribLocation(pr, 0, 'p'); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr)); KTGL.p[id] = { pr, u: Object.fromEntries(['R', 'T', 'Z', 'E', 'V'].map(n => [n, g.getUniformLocation(pr, n)])) }; }
    return KTGL.p[id]; } catch (e) { console.warn('wormhole: drawn the simple way', e); KTGL.no = true; } return null; }
/* paint the walls for this flight. Done as the ship sets off, so nothing waits when the wormhole opens */
function ktWall(id, out) { const key = id + out; if (!ktGl(id) || !KTWALL[id] || KTGL.wall === key) return; const g = KTGL.g, k = document.createElement('canvas'), c = k.getContext('2d'); k.width = k.height = 1024; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; KTWALL[id](c, out);
  if (!KTGL.tex) { KTGL.tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, KTGL.tex); const an = g.getExtension('EXT_texture_filter_anisotropic'); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, g.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); }
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, k); g.generateMipmap(g.TEXTURE_2D); KTGL.wall = key; }
/* the tunnel, painted into a box of the picture. On a device that can't run the shader, rings do */
function ktTunnel(x, y, w, h, t, W0, end) { const H0 = KTHOLE[W0.g], z = W0.z, P = ktGl(W0.g); if (P) { const g = KTGL.g, c = KTGL.c, s = Math.min(1, KTGL.px / Math.max(vw, vh)), W = Math.round(vw * s), H = Math.round(vh * s); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; g.viewport(0, 0, W, H); } g.useProgram(P.pr); g.uniform2f(P.u.R, W, H); g.uniform1f(P.u.T, t); g.uniform1f(P.u.Z, z); g.uniform1f(P.u.E, end); g.uniform1f(P.u.V, H0.V ? H0.V[W0.seen ? 1 : 0] : 1); g.drawArrays(g.TRIANGLES, 0, 3); return cx.drawImage(c, x, y, w, h); }
  cx.fillStyle = '#071036'; cx.fillRect(x, y, w, h); const X = x + w / 2, Y = y + h / 2, M = Math.hypot(w, h) / 2; for (let i = 14; i > 0; i--) { const q = ((i - ((z * 2 % 1) + 1) % 1) / 14), r = M * q * q; cx.strokeStyle = i % 5 ? `rgba(${H0.line},${q})` : `rgba(255,214,122,${q})`; cx.lineWidth = 2 + q * 12; circ(X, Y, Math.max(1, r)); cx.stroke(); } if (end > 0) { cx.fillStyle = `rgba(${H0.flash},${Math.min(1, end)})`; circ(X, Y, M * end); cx.fill(); } }
/* the window of the ship, seen from the pilot's seat */
function ktCockpit(al, t) { const j = calm ? 0 : Math.sin(t * 23) * 1.6 + Math.sin(t * 37) * 1.1, tall = spTall(), b = vh * (tall ? .84 : .8), e = Math.min(vw, vh) * .045; cx.save(); cx.globalAlpha = al; cx.translate(j, j * .7);
  const hole = () => { cx.moveTo(-20, b); cx.quadraticCurveTo(vw / 2, b - vh * .07, vw + 20, b); cx.lineTo(vw - e * .9, vh * .3); cx.quadraticCurveTo(vw - e * 1.4, e, vw - e * 5, e); cx.lineTo(e * 5, e); cx.quadraticCurveTo(e * 1.4, e, e * .9, vh * .3); cx.closePath(); };
  cx.beginPath(); cx.rect(-30, -30, vw + 60, vh + 60); hole(); const g = cx.createLinearGradient(0, 0, 0, vh); g.addColorStop(0, '#1b2444'); g.addColorStop(.75, '#121a35'); g.addColorStop(1, '#0a1024'); cx.fillStyle = g; cx.fill('evenodd');
  cx.beginPath(); hole(); cx.strokeStyle = '#e88a3a'; cx.lineWidth = Math.max(3, e * .16); cx.stroke(); cx.strokeStyle = 'rgba(150,220,255,.55)'; cx.lineWidth = 1.5; cx.stroke();
  for (const s of [-1, 1]) { cx.beginPath(); cx.moveTo(vw / 2 + s * vw * .17, -10); cx.lineTo(vw / 2 + s * vw * .3, b - vh * .028); cx.strokeStyle = '#16203f'; cx.lineWidth = e * .62; cx.stroke(); cx.strokeStyle = 'rgba(150,220,255,.3)'; cx.lineWidth = 1.5; cx.stroke(); }
  const n = tall ? 2 : 4; for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) / n, X = vw / 2 + (u + Math.sign(u) * .1) * vw * (tall ? 1.1 : .98), Y = b + vh * .02 + u * u * vh * .09, r = e * .52; cx.fillStyle = '#060b1c'; circ(X, Y + r, r); cx.fill(); cx.strokeStyle = '#f2dcae'; cx.lineWidth = 2; cx.stroke(); const A = -2.4 + 1.6 * (1 + Math.sin(t * (2.1 + i * .7) + i)); cx.strokeStyle = '#ffb23e'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(X, Y + r); cx.lineTo(X + Math.sin(A) * r * .75, Y + r - Math.cos(A) * r * .75); cx.stroke(); }
  cx.restore(); }
/* in: from the map into a galaxy. out: from a galaxy back to KIS */
function ktWorm(way) { const g = way === 'in' ? SP.to : SP.from, seen = !!(S.worm || {})[g], R = Math.min(vw, vh) * .135, X = (way === 'in' ? GAL[g].x : SP.x) * vw, Y = (way === 'in' ? GAL[g].y : SP.y) * vh, b = calm ? .9 : seen ? 2.6 : 4.2, far = KTHOLE[g].len; ktWall(g, way === 'out');
  const sp = far ? far[seen ? 1 : 0] / (b * 2.85) : 1;      /* 2.85: how far the ship flies in a second, on average */ KT.worm = { g, way, t0: tNow, a: calm ? .01 : 1.25, b, sp, mouth: true, q: 0, x: X, y: Y, sx: way === 'in' ? KT.px : X - R * 1.4, sy: way === 'in' ? KT.py : Y, left: way === 'in' && X < KT.px, z: far && !calm ? -1.25 * .9 * sp : 0, seen }; TRAIL.length = 0; if (!ktPlace(KT.dest)) say(KTW.worm);      /* on a direct trip the words about where it goes stay up, so there is time to read them */
  beep(90, 1.1, 'sawtooth'); }
function ktWormDraw(dt) { const w = KT.worm, t = tNow - w.t0, H0 = KTHOLE[w.g]; KTGL.slow = KTGL.slow * .9 + dt * .1; if (KTGL.slow > .036 && KTGL.px > 500) KTGL.px = 500; if (w.skip || t >= w.a + w.b) return ktWormEnd(); w.q = Math.min(1, t / w.a); w.mouth = w.q < 1; const u = Math.max(0, (t - w.a) / w.b); w.z += dt * w.sp * (.9 + 2.6 * spStep(0, .5, u)); if (calm) w.z = 0;
  const end = spStep(.74, 1, u), m = Math.min(vw, vh) * .49, k = .03 + .97 * spStep(0, .78, w.q), f = spStep(.62, 1, w.q), r = m * k + (Math.hypot(vw, vh) * .51 - m) * f * k, X = w.x + (vw / 2 - w.x) * k, Y = w.y + (vh / 2 - w.y) * k, W = vw * (k + .25 * f * (1 - k)), H = vh * (k + .25 * f * (1 - k));
  if (w.mouth) { const gl = cx.createRadialGradient(X, Y, r * .8, X, Y, r * 1.25 + 14); gl.addColorStop(0, `rgba(${H0.glow},.85)`); gl.addColorStop(1, `rgba(${H0.haze},0)`); cx.fillStyle = gl; circ(X, Y, r * 1.25 + 14); cx.fill(); cx.save(); circ(X, Y, r); cx.clip(); ktTunnel(X - W / 2, Y - H / 2, W, H, t, w, 0); cx.restore(); } else { ktTunnel(0, 0, vw, vh, t, w, end); ktCockpit(spStep(0, .1, u), t); } }
function ktWormEnd() { const w = KT.worm; KT.worm = null; (S.worm || (S.worm = {}))[w.g] = 1; KT.glow = tNow; KT.flash = KTHOLE[w.g].flash; beep(620, .35);
  if (w.way === 'in') { ktArrive(); const p = spPark(w.g); SP.x = p[0]; SP.y = p[1]; KT.g = w.g; KT.in = 1; if (!KT.dest) KT.scan = { t0: tNow + (calm ? 0 : .5), t: calm ? .01 : w.seen ? 1.5 : 3.4 }; return; }
  const p = spPark('station'); SP.x = p[0]; SP.y = p[1]; KT.in = 0; if (SP.to === 'station') return ktArrive(); save(); }
const ktGlow = () => { const k = KT.glow == null ? 1 : (tNow - KT.glow) / .7; if (k >= 1) return; cx.fillStyle = `rgba(${KT.flash},${(1 - spEase(k)) * .95})`; cx.fillRect(0, 0, vw, vh); };

/* ---- inside a galaxy: the scan goes out from the ship. A planet that is safe lights up. The others stay dark ---- */
const KTDARK = {};
function ktDark(id) { const i = spImg(id); if (!i) return null; if (!KTDARK[id]) { const c = KTDARK[id] = document.createElement('canvas'), g = c.getContext('2d'); c.width = i.naturalWidth; c.height = i.naturalHeight; g.filter = 'none'; g.drawImage(i, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(14,20,50,.74)'; g.fillRect(0, 0, c.width, c.height); } return KTDARK[id]; }
const ktHome = () => { const p = spSpot(KTG[KT.g]), W = Math.min(vw, vh) * .23; return [p.x, p.y - (KT.up || 0), W]; };      /* KT.up: the ship floats up a little when the words are long, so they never cover it */
function ktReach(p) { const s = KT.scan; if (!s) return 1; const h = ktHome(), d = Math.hypot(p.x - h[0], p.y - h[1]), far = Math.hypot(vw, vh), r = far * (tNow - s.t0) / s.t; return Math.max(0, Math.min(1, (r - d) / (far * .09))); }
function ktInside(k, dt) { const bg = spImg('in_' + KT.g); cx.globalAlpha = spStep(.1, .7, k); if (bg) { const s = Math.max(vw / bg.naturalWidth, vh / bg.naturalHeight) * (1.02 + .1 * k), W = bg.naturalWidth * s, H = bg.naturalHeight * s; cx.fillStyle = '#070d22'; cx.fillRect(0, 0, vw, vh); cx.drawImage(bg, vw / 2 - W / 2, vh / 2 - H / 2, W, H); }
  for (let i = 0; i < 90; i++) { cx.fillStyle = `rgba(226,240,255,${.3 + .5 * beltHash(i, 13) + (calm || i % 6 ? 0 : .2 * Math.sin(tNow * 1.4 + i))})`; circ(beltHash(i, 17) * vw, beltHash(i, 19) * vh, .5 + Math.pow(beltHash(i, 23), 4) * 1.7); cx.fill(); }
  { const y = spSpot(KTG[KT.g]).y, W = Math.min(vw, vh) * .23; KT.up = (KT.up || 0) + (y - ktFloor(y, W * .3) - (KT.up || 0)) * Math.min(1, dt * 5); }
  const big = .25 + .75 * spEase(k), list = KTG[KT.g].here, at = list.map(spSpot), done = ktDone(); if (done && KT.scan) KT.scan = null; cx.save(); cx.translate(vw / 2, vh / 2); cx.scale(big, big); cx.translate(-vw / 2, -vh / 2);
  list.forEach((o, i) => { const p = at[i], W = p.r * 2 * (o.span || 1), Y = p.y + (calm ? 0 : Math.sin(tNow * .5 + p.x) * 2.2), q = o.open ? 1 : ktReach(p), lit = o.dark ? 0 : spEase(q), n = o.pic ? o.pic() : o.id, im = spImg(n), dk = o.open ? null : ktDark(n); if (!im) return; const H = W * im.naturalHeight / im.naturalWidth;
    if (lit > 0 && o.rim) { const pu = calm ? 1 : 1 + .1 * Math.sin(tNow * 1.7 + i), R1 = p.r * (1.5 + .25 * (1 - lit)) * pu, g = cx.createRadialGradient(p.x, Y, o.soft ? 0 : p.r * .85, p.x, Y, R1); g.addColorStop(0, rgba(o.rim, .62 * lit)); if (o.soft) g.addColorStop(.45, rgba(o.rim, .3 * lit)); g.addColorStop(1, rgba(o.rim, 0)); cx.fillStyle = g; circ(p.x, Y, R1); cx.fill(); }
    if (dk && lit < 1) cx.drawImage(dk, p.x - W / 2, Y - H / 2, W, H); const ask = KT.ask && KT.ask.id === o.id ? 1 - Math.min(1, (tNow - KT.ask.t0) / 5) : 0, al = k * (o.dark ? .5 * spStep(0, .25, ask) : lit); if (al > 0) { const A = cx.globalAlpha; cx.globalAlpha = A * al; cx.drawImage(im, p.x - W / 2, Y - H / 2, W, H); if (KTON[o.id]) KTON[o.id](p.x, Y, W); cx.globalAlpha = A; }
    if (KT.scan && q > 0 && q < 1 || ask > .8) { const z = ask > .8 ? (1 - ask) * 5 : q; cx.strokeStyle = o.dark ? `rgba(190,205,240,${.8 * (1 - z)})` : rgba(o.rim, .95 * (1 - z)); cx.lineWidth = 3; circ(p.x, Y, p.r * (1.05 + .4 * z)); cx.stroke(); }
    if (o.sign && q > 0) ktSign(p.x, Y, p.r * .62 * (.5 + .5 * spEase(q)) * (calm ? 1 : 1 + .035 * Math.sin(tNow * 2.4)), k * spEase(q)); });
  if (KT.scan) { const s = KT.scan, h = ktHome(), far = Math.hypot(vw, vh), r = far * (tNow - s.t0) / s.t; if (r > 0) { const g = cx.createRadialGradient(h[0], h[1], Math.max(0, r - far * .13), h[0], h[1], r); g.addColorStop(0, 'rgba(110,235,200,0)'); g.addColorStop(1, 'rgba(140,255,220,.3)'); cx.fillStyle = g; circ(h[0], h[1], r); cx.fill(); cx.strokeStyle = 'rgba(190,255,232,.85)'; cx.lineWidth = 2.5; circ(h[0], h[1], r); cx.stroke(); } }
  cx.restore(); cx.globalAlpha = 1;
  if (k > .9) list.forEach((o, i) => { const p = at[i]; if (o.dark) { if (ktReach(p) < 1) return; const ly = ktFloor(p.y + p.r + 20, 44); SPHIT.push({ kind: 'dark', id: o.id, o, x: p.x, y: p.y, r: Math.max(30, p.r * (o.sign ? 1.08 : 1.25)), box: o.sign ? ktSaid(p.x, ly) : [] }); return; } const q = o.open ? 1 : ktReach(p); if (q < 1) return; SPHIT.push({ kind: 'planet', id: o.id, o, x: p.x, y: p.y, r: Math.max(30, p.r * 1.08), box: [spName(typeof o.name === 'function' ? o.name() : o.name, p.x, ktFloor(p.y + p.r + 20, 20))] }); });
  ktOwn(k, list, at); }
/* a planet that might be safe stays dark and carries this. Marc, 1 January: "Maybe have an exclamation warning symbol. It says like possible planet. We are currently running tests" */
const ktSaid = (X, Y) => { const m = Math.min(vw, vh); return [spName(KTW.sign[0], X, Y, Math.max(16, Math.min(21, m * .025))), spTag(KTW.sign[1], X, Y + Math.max(25, Math.min(30, m * .036)), Math.max(14, Math.min(17, m * .0205)), false, 'rgba(6,9,18,.72)', '#ffe9b0')]; };
let KTSIGN = null;
function ktSign(X, Y, s, al) { if (!KTSIGN) { const k = KTSIGN = document.createElement('canvas'), c = k.getContext('2d'), a = 200, h = a * .88, dot = (x, y, r, from, to) => c.arc(x, y, r, from, to); k.width = k.height = 280; c.translate(140, 148); c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, -h * .56); c.lineTo(a * .5, h * .44); c.lineTo(-a * .5, h * .44); c.closePath(); c.strokeStyle = '#0b1026'; c.lineWidth = a * .3; c.stroke(); c.strokeStyle = c.fillStyle = '#ffc93c'; c.lineWidth = a * .2; c.stroke(); c.fill();
    c.fillStyle = '#20183a'; c.beginPath(); dot(0, -h * .25, a * .066, Math.PI, 0); dot(0, h * .13, a * .04, 0, Math.PI); c.closePath(); c.fill(); c.beginPath(); dot(0, h * .32, a * .066, 0, 7); c.fill(); }
  const A = cx.globalAlpha, W = s * 1.4; cx.globalAlpha = A * al; cx.drawImage(KTSIGN, X - W / 2, Y - W * .53, W, W); cx.globalAlpha = A; }
/* the lights on them: Voltara's city, once the child has turned some on (until then the words say the city is dark), and the lamp of the trade beacon */
const ktAdd = draw => { cx.globalCompositeOperation = 'lighter'; draw(); cx.globalCompositeOperation = 'source-over'; };
const KTON = {
  voltara(X, Y, W) { const i = ktLit('numerix') && spImg('voltara_city'), A = cx.globalAlpha; if (!i) return; cx.globalAlpha = A * (calm ? 1 : .86 + .14 * Math.sin(tNow * 1.5)); ktAdd(() => cx.drawImage(i, X - W / 2, Y - W / 2, W, W)); cx.globalAlpha = A; },
  beacon(X, Y, W) { if (!tradeOpen()) return; const y = Y - W * .297, on = calm || Math.sin(tNow * 5) > 0; cx.fillStyle = on ? '#ffe58a' : '#a8862f'; circ(X, y, W * .036); cx.fill(); if (!on) return; const g = cx.createRadialGradient(X, y, 0, X, y, W * .17); g.addColorStop(0, 'rgba(255,229,138,.85)'); g.addColorStop(.35, 'rgba(255,229,138,.3)'); g.addColorStop(1, 'rgba(255,229,138,0)'); cx.fillStyle = g; circ(X, y, W * .17); ktAdd(() => cx.fill()); } };
/* the ship in the galaxy: it waits low on the left, shrinks as it flies to a planet, and grows as it comes back from one */
function ktOwn(k, list, at) { const h = ktHome(), hop = KT.hop; let x = h[0], y = h[1] + (calm ? 0 : Math.sin(tNow * .6) * 3), w = h[2], dx = 1, dy = -.45, q0 = spStep(.3, 1, k); if (q0 <= 0) return;
  if (hop) { const i = list.findIndex(o => o.id === hop.id), p = at[i]; if (p) { const u = spEase(Math.max(0, Math.min(1, (tNow - hop.t0) / hop.t))), q = hop.back ? 1 - u : u; x = h[0] + (p.x - h[0]) * q; y = h[1] + (p.y - h[1]) * q - Math.sin(q * Math.PI) * vh * .05; w = h[2] * (1 - .9 * q); dx = (p.x - h[0]) * (hop.back ? -1 : 1); dy = (p.y - h[1]) * (hop.back ? -1 : 1); if (hop.back && u > .8) dx = 1; } } else if (k < 1) x = h[0] - (1 - q0) * (h[0] + h[2]);
  spShip(x, y, w, spTilt(dx, dy), dx < 0, !!hop || k < 1); if (!hop && k > .9) SPHIT.push({ kind: 'ship', id: 'ship', x, y, r: w * .42 }); }

/* classmates' ships park near the child's own ship, clear of the planets, the names, the buttons and the words */
function nearZoomAvoid() { const h = ktHome(), c = cv.getBoundingClientRect(), bars = ['ktbar', 'log', 'ktdock'].map(id => document.getElementById(id)).filter(e => e && e.offsetWidth).map(e => { const a = e.getBoundingClientRect(); return [a.left - c.left, a.top - c.top, a.right - c.left, a.bottom - c.top]; });
  return [SPHIT.filter(q => q.kind !== 'ship').map(q => [q.x, q.y, q.r * 1.1 + 14]), nearTitle().concat([[h[0] - h[2] / 2, h[1] - h[2] * .3, h[0] + h[2] / 2, h[1] + h[2] * .3]], bars, SPHIT.flatMap(q => q.box || []))]; }

/* ---- one frame of space ---- */
function drawSpace(dt) {
  if (widget && widget.kind === 'haz') return drawBelt(dt);
  if (widget && widget.kind === 'market') return GMQTrade.frame(dt);
  if (widget && widget.kind === 'trade') return drawTrade(dt);
  if (SP.seen == null || tNow - SP.seen > .4) { const from = SP.seen == null ? null : KT.last; SP.out = false; KT.hop = null; KT.worm = null; KT.scan = null; KT.ask = null; KT.dest = null; KT.in = ktIn() ? 1 : 0; if (KT.in && SPMODE[from]) KT.hop = { id: SPMODE[from], t0: tNow, t: calm ? .5 : 1.3, back: true }; KT.last = null; if (KTG[SP.to] && !S.at) { S.at = SP.to; SP.to = null; delete S.fly; KT.in = 1; } if (KTG[S.at]) KT.g = S.at; }      /* back in space from a world: open inside the galaxy, with the ship rising from it */
  SP.seen = tNow; SPHIT = []; const R = Math.min(vw, vh) * .135;
  if (KT.worm && !KT.worm.mouth) { ktWormDraw(dt); return ktGlow(); }
  if (ktIn()) KT.g = S.at; KT.in = SP.zoom = Math.max(0, Math.min(1, KT.in + (ktIn() ? 1.3 : -1.7) * (calm ? 3 : 1) * dt)); const k = KT.in;
  if (k < 1) { spSky(); cx.save(); if (k > 0) { const e = spEase(k), z = 1 + e * 3.4, X = GAL[KT.g].x * vw, Y = GAL[KT.g].y * vh; cx.translate(X + (vw / 2 - X) * e, Y + (vh / 2 - Y) * e); cx.scale(z, z); cx.translate(-X, -Y); } ktMap(R, dt); if (k === 0 && !KT.worm) nearDraw(R, dt); if (KT.worm) ktWormDraw(dt); if (k < .3) ktFly(R, dt); cx.restore(); }
  if (k > 0) { NEAR.drawn = []; ktInside(k, dt); if (k > .9 && ktIn() && !KT.scan) nearDrawZoom(); }
  if (KT.dest && KT.in === 1 && ktIn() && !KT.hop && !KT.worm && !spBusy()) { const a = ktPlace(KT.dest); KT.dest = null; if (a && a.g === S.at) { KT.scan = null; beep(200, .4, 'sawtooth'); KT.hop = { id: a.o.id, t0: tNow, t: calm ? .5 : 1.6, done: a.o.go }; } }
  ktGlow(); const hop = KT.hop; if (hop && tNow - hop.t0 >= hop.t) { KT.hop = null; if (!hop.back && hop.done) hop.done(); } }

/* ---- choosing ---- */
function flyTo(id, out) {
  if (id === 'patternox') return out('The wormhole to Patternox is broken. It is closed for now.');
  if (spBusy()) return out('You are in the middle of a task. Finish it first.');
  if (SP.to || !S.at) return out(`Your ship is on its way to ${galName(SP.to || id)}. Wait until it gets there.`);
  if (KT.hop && !KT.hop.back) return;
  if (id === 'station' && S.at === 'station') return dockStation(out);
  if (id === S.at) { if (!SP.out) return out('You are here already.'); SP.out = false; drawWords(); beep(420, .1); return out(spaceHint()); }
  const from = S.at; widget = null; closeToy(); KT.hop = null; KT.ask = null; SP.out = false; hazFly(id); save(); drawWords(); out(`You fly to ${galName(id)}.`); if (KTG[from]) ktWorm('out'); else if (KTG[id]) ktWall(id, false); }
function hazFly(id) { SP.from = S.at || SP.from || null; SP.to = id; S.at = null; S.fly = id; beep(200, .4, 'sawtooth'); }      /* S.fly: where the ship is going, so a game closed on the way opens there */
function ktOut() { if (!ktIn() || spBusy() || (KT.hop && !KT.hop.back)) return; KT.hop = null; KT.scan = null; KT.ask = null; SP.out = true; const p = spPark(S.at); SP.x = p[0]; SP.y = p[1]; drawWords(); beep(320, .12); say(KTW.map); }
function ktBelt() { beep(200, .4, 'sawtooth'); KT.hop = { id: 'belt', t0: tNow, t: calm ? .4 : 1.2, done: () => { say('You fly to the asteroid belt.'); startHaz(BELT().lvl, null); } }; }
function tapSpace(e) { const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * vw, py = (e.clientY - r.top) / r.height * vh;
  if (widget && widget.kind === 'market') return GMQTrade.tap(px, py);
  if (widget && widget.kind === 'trade') return tradeTap(px / vw, py / vh);
  if (widget && widget.kind === 'haz') return;
  if (KT.worm || (KT.hop && !KT.hop.back) || performance.now() - (KT.shut || 0) < 400) return;      /* the touch that closes a tray does nothing else */
  if (ktIn() && KT.scan) { KT.scan.t0 = tNow - KT.scan.t; return beep(520, .04); }      /* a touch finishes the scan */
  const own = spHit(px, py), sure = own && (own.kind === 'planet' || Math.hypot(px - own.x, py - own.y) < own.r * .6), mate = sure ? null : nearHit(px, py);
  if (mate) { if (mate.chip) { beep(520, .04); return say(nearChipWords(mate)); } NEAR.sel = mate.id; beep(520, .04); say(nearAbout(mate)); if (nearCanAsk(mate)) nearAsk(mate); return; }      /* [124.18] a classmate's ship; at my galaxy: ask for a battle */
  if (!own) { if (!NEAR.live && KT.in === 0 && GHOSTS.some(g => { const [gx, gy] = ghostPos(g); return Math.hypot(px - gx * vw, py - gy * vh) < 28; })) say("Another cadet. Battles with other cadets come later. A practice battle waits in the station's Launch Bay."); return; }
  if (spBusy()) return say('You are in the middle of a task. Finish it first.');
  if (own.kind === 'ship') { beep(520, .04); return ktShip(); }
  if (own.kind === 'dark') { KT.ask = { id: own.id, t0: tNow }; beep(180, .18); return say(KTW[own.o.dark]); }
  if (own.kind === 'belt') return SP.to ? say(spaceHint()) : ktBelt();
  if (own.kind === 'galaxy') return flyTo(own.id, say);
  if (own.o.stay) { beep(420, .1); return own.o.go(); }
  beep(200, .4, 'sawtooth'); KT.ask = null; if (!widget) closeToy(); KT.hop = { id: own.id, t0: tNow, t: calm ? .5 : 1.4, done: own.o.go }; }
function spaceHint() { if (SP.to) return 'Your ship is on its way. Wait until it arrives.';
  if (ktIn()) return KTW.hint[S.at === 'numerix' && tradeOpen() ? 'numerixOpen' : S.at] + KTW.back;
  return S.at === 'station' ? 'Tap the KIS Station to dock. Or tap a galaxy to fly there.' : KTW.map; }

/* ---- the picture fills the screen while you fly. The bar is the one KIS has, in the same place, with the ship's own buttons. Marc, 1 January: "When they['re in] their ship, it needs to be the
   similar menu as when they're on KIS station". On a wide screen it sits beside the words. On a narrow one it sits under the picture ---- */
function ktTick() { if (S.mode !== 'space') { KT.last = S.mode; const id = SPMODE[S.mode]; if (ktPlace(id) && !(S.been || {})[id]) { (S.been || (S.been = {}))[id] = 1; save(); } }      /* S.been: the worlds this child has landed on */
  const full = S.mode === 'space' && !widget && !FLY, b = document.body, w = KT.worm; if (KT.full !== full) { KT.full = full; if (full && READ.open) readOk(true); b.classList.toggle('trip', full); if (!full) { b.classList.remove('tripwide'); ktShut(); } KT.size = ''; }
  if (full) { const wide = innerWidth >= 900 && innerHeight > 560, d = $('ktdock'), size = innerWidth + 'x' + innerHeight + 'x' + d.offsetHeight; if (KT.size !== size) { KT.size = size; b.classList.toggle('tripwide', wide); document.documentElement.style.setProperty('--ktd', $('ktdock').offsetHeight + 'px'); try { fit(); } catch (e) {} if (vw !== cv.clientWidth || vh !== cv.clientHeight) window.dispatchEvent(new Event('resize')); }
    if (!((KT.n = (KT.n | 0) + 1) % 8)) { const low = cv.getBoundingClientRect().bottom, l = $('log'); KT.cap = Math.max(20, ...[l, wide && d].filter(e => e && e.offsetHeight).map(e => low - e.getBoundingClientRect().top + 6)); }
    if (!S.at || SP.to || w || KT.hop || KT.scan || KT.card || KT.tray || NETGATE.on) KT.free = tNow; else if (!S.sos && !(S.tally && S.tally.told) && tNow - KT.free > 1) { S.sos = 1; save(); beep(880, .1); setTimeout(() => beep(880, .1), 170); setTimeout(() => beep(880, .1), 340); ktMessage(true); }      /* the first time out, Tally Station's distress signal comes in */
    if ((SP.to || (KT.hop && !KT.hop.back)) && (KT.tray || KT.card)) ktShut();
    const wait = ktWaiting(); if ($('ktdot').hidden === wait) $('ktdot').hidden = !wait; if ($('ktb_cards').classList.contains('new') !== $('m_cards').classList.contains('new')) $('ktb_cards').classList.toggle('new'); }
  const show = (id, on) => { const el = $(id); if (el.hidden === on) el.hidden = !on; }; show('ktmap', full && !w && !(KT.hop && !KT.hop.back) && ktIn() && !KT.tray); show('ktskip', full && !!w && w.seen); if (b.classList.contains('tripworm') !== !!w) b.classList.toggle('tripworm', !!w); }
$('ktmap').addEventListener('click', () => { ktShut(); ktOut(); });
$('ktskip').addEventListener('click', () => { if (KT.worm) KT.worm.skip = true; });
$('ktgoin').addEventListener('click', () => ktAboard());

/* ---- Messages and Coordinates ---- */
const ktPlace = id => { for (const g in KTG) { const o = KTG[g].here.find(o => o.id === id && o.go); if (o) return { g, o }; } return null; };
const ktWaiting = () => !!S.sos && !(S.tally && S.tally.told);      /* the message waits until the child has been to Tally Station */
/* a place is on the list when somebody has sent it (KIS and Voltara from the start, Tally Station with its message) or when the child has landed there */
function ktKnown() { const old = { chronosia: S.c && S.c.seen, xylophora: S.xy && S.xy.seen, brindaro: S.ln, tamber: S.tam, tally: S.sos || (S.tally && S.tally.told), voltara: true }, been = S.been || {}; return ['voltara', 'tally', 'chronosia', 'brindaro', 'xylophora', 'tamber'].filter(id => been[id] || old[id]); }
function ktGo(id) { ktShut(); if (spBusy()) return say('You are in the middle of a task. Finish it first.'); if (!S.at || SP.to || KT.worm || (KT.hop && !KT.hop.back)) return say(spaceHint());
  if (id === 'station') { if (S.at === 'station') return dockStation(say); KT.dest = id; return flyTo(id, say); }
  const a = ktPlace(id); KT.dest = id; if (S.at === a.g) { KT.scan = null; if (SP.out) { SP.out = false; drawWords(); } return; }
  flyTo(a.g, () => say(KTW.way(GAL[a.g].name, a.o.name))); }
function ktCard(kind, html) { ktShut(); KT.card = kind; $('ktbox').innerHTML = html; $('ktcard').hidden = false; $('ktdock').querySelector(`[data-kt="${kind}"]`)?.classList.add('on'); $('ktbox').querySelectorAll('[data-go]').forEach(b => b.onclick = () => { beep(420, .05); ktGo(b.dataset.go); }); $('ktbox').querySelectorAll('[data-shut]').forEach(b => b.onclick = ktShut); }
/* ---- Going inside the ship. Marc said yes on 1 January. The rooms are on KIS's page, so this changes the page through the saved game, the way docking does. S.kisAboard says where the ship is, what its window shows (lit), and where
   the child stood at KIS, so nothing at KIS moves. aboard.js is the other half: the rooms in space, and the pilot's seat to fly again ---- */
function ktShip() { ktCard('in', `<p>Your ship${S.ship ? ', the ' + esc(S.ship) : ''}.</p><div class="ktrow"><button type="button" data-in>Go inside</button><button type="button" class="ktq" data-shut>Not now</button></div>`); $('ktbox').querySelector('[data-in]').onclick = ktAboard; }
function ktAboard() { ktShut(); if (spBusy()) return say('You are in the middle of a task. Finish it first.'); if (!S.kisHome || !kisTab.current()) return; if (!S.at || SP.to || KT.worm || (KT.hop && !KT.hop.back)) return say(spaceHint());
  const spot = ktIn() ? ktHome() : [KT.px, KT.py], { room, x, y, face } = S.kisHome, home = { ...S, mode: 'tally', at: 'station', kisAway: S.tally, tally: { ...S.kisHome, room: 'ks_cabin', x: 900, y: 850, face: 'back' }, kisAboard: { at: S.at, lit: ktLit(S.at), room, x, y, face }, t: Date.now() }; delete home.kisHome; delete home.fly;
  const raw = JSON.stringify(home); try { if (!kisTab.store(KEY, raw)) return; } catch (e) { return say('Your game couldn’t save. Ask a grown-up for help, then try again.'); } try { sessionStorage.setItem(KEY, raw); } catch (e) {}
  delete S.kisHome; KT.hold = true; try { speechSynthesis.cancel(); } catch (e) {} beep(300, .3); cv.style.transformOrigin = `${spot[0]}px ${spot[1]}px`; document.documentElement.classList.add('ktin'); if (calm) document.documentElement.classList.add('ktcalm');
  setTimeout(() => location.replace('Station.html' + (REALON.on ? '?real' : '')), calm ? 60 : 520); }
function ktMessage(first) { if (!ktWaiting()) return ktCard('messages', `<p>${KTW.quiet}</p><div class="ktrow"><button type="button" class="ktq" data-shut>Close</button></div>`);
  ktCard('messages', `<p>${esc(KTW.sos)}</p><div class="ktrow"><button type="button" data-go="tally">Fly to Tally Station</button><button type="button" class="ktq" data-shut>Not now</button></div>`);
  if (!first || !READ.on) return; const bs = [...$('ktbox').querySelectorAll('button')], box = $('ktbox').firstChild; bs.forEach(b => b.disabled = true); KT.hold = true; setTimeout(() => { KT.hold = false; if (box.isConnected) bs.forEach(b => b.disabled = false); }, Math.min(3500, 500 + READW(KTW.sos) * 160)); }      /* the same pause to read as every other card in the game */
function ktCoords() { const row = (id, name, where) => `<button type="button" class="ktp" data-go="${id}"><b>${esc(name)}</b><span>${esc(where)}</span></button>`;
  ktCard('coords', `<h3>Coordinates</h3><p>${KTW.coords}</p><div class="ktlist">${row('station', 'KIS Station', 'Home')}${ktKnown().map(id => { const a = ktPlace(id); return row(id, a.o.name, GAL[a.g].name); }).join('')}</div><div class="ktrow"><button type="button" class="ktq" data-shut>Close</button></div>`); }

/* ---- the trays: Bag, My ship, My cards and More open above the bar ---- */
function ktShut() { KT.card = KT.tray = null; $('ktcard').hidden = true; delete document.body.dataset.kt; document.querySelectorAll('#ktdock .on').forEach(b => b.classList.remove('on')); if (MENU.open) menuOpen(null); }
function ktTray(k) { const was = KT.tray; ktShut(); if (was === k) return; KT.tray = k; document.body.dataset.kt = k; $('ktb_' + k).classList.add('on'); if (k === 'bag') ktBag(); if (k === 'ship' || k === 'cards') menuOpen(k); $('side').scrollTop = 0; setTimeout(() => { $('side').scrollTop = 0; }, 60); }      /* again after menuOpen has scrolled */
/* the Bag shows what the child carries, from KIS too. KIS keeps its own things in its own save, so their names and pictures come from things.json. What stands on the ship's shelves isn't in the Bag */
function ktBag() { let kis = []; try { const s = JSON.parse(localStorage.getItem('kis-fg-story-01')) || {}; kis = (s.pocket || []).filter(k => !(s.tied && k === 'string') && !((s.myShip || {}).shelf || []).includes(k)).map(k => KTTHINGS[k === 'magnet' && s.tied ? 'magnet-tied' : k]).filter(Boolean); } catch (e) {}
  const plain = n => [String(n).charAt(0).toUpperCase() + String(n).slice(1), '', ''], more = (S.inv || []).filter(i => ITEMS[i]).map(i => plain(ITEMS[i])).concat(((S.tally || {}).pocket || []).map(k => plain(TPOCKET[k] || k)), ((S.tam || {}).bag || []).map(k => plain(tmItemName(k).replace(/^(a|an|the) /, ''))), S.xy && S.xy.bag ? [plain('square leaves × ' + S.xy.bag)] : []), all = kis.concat(more);
  $('ktbag').innerHTML = `<h3>Your things</h3>${all.length ? `<div class="ktthings">${all.map(t => `<div>${t[2] ? `<img src="${t[2]}" alt="">` : ''}<p><b>${esc(t[0])}</b>${t[1] ? `<br>${esc(t[1])}` : ''}</p></div>`).join('')}</div>` : '<p>Your bag is empty. You can keep things you find as you explore.</p>'}`; }
$('ktdock').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || KT.worm || KT.hold) return; beep(420, .05); const k = b.dataset.kt; if (k === 'hint') { ktShut(); say(spaceHint()); return flashLog(); } if (KT.card === k) return ktShut(); if (k === 'messages') return ktMessage(); if (k === 'coords') return ktCoords(); ktTray(k); });
document.addEventListener('pointerdown', e => { if (!KT.full || KT.hold || !(KT.tray || KT.card) || !e.target.closest('.stage, .log, #ktcard') || e.target.closest('#ktbox')) return; KT.shut = performance.now(); ktShut(); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && KT.full && !KT.hold) ktShut(); });
$('say').addEventListener('submit', () => { if (KT.full) ktShut(); });

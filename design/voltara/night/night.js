/* THE FIRST NIGHT ON VOLTARA: the first time a child switches on the city, they see what they have done.

   Marc, 1 January 2027: "Let's make the first Switch on something genuinely special. I want children to recognise the actual places they
   chose coming alive. Include movement and little signs of life. Keep the mysterious light underneath the hill, without explaining it."

   Lumi takes the cadet up the power tower. The child pulls the switch. Power runs along each street and wakes only the places on the plan;
   the rest stay dark. A tap anywhere wakes the next place at once. Then the whole city is there to look at, place by place.
   The view looks east from the Power Plaza, so the streets lie as they do on foot: Home Street, Market Street, Factory Row, then the hill.

   THE LIGHT UNDER THE HILL is nobody's on the plan. Nothing in the game may name it, point to it or explain it. If a child taps it, it goes out.

   vNight.open(done) plays it and calls done() once. It changes no number and no save. The 21 drawings are in places.js. */
const vNight = (() => {
  const { D, TAU, clamp, glow, bulb, person, bus, car, rod, light, folk, use } = VNPlaces;
  const lerp = (a, b, t) => a + (b - a) * t, soft = t => t * t * (3 - 2 * t);
  const el = (tag, id) => { const e = document.createElement(tag); if (id) e.id = id; return e; };
  const random = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;      /* the same city every time */
  const WORDS = {      /* DRAFT lines, for Marc */
    start: ['Lumi takes you up the power tower. It’s night, and the whole city is dark.', 'Lumi: “Everyone is waiting. Pull the switch, Cadet!”'],
    look: ['Lumi: “Look, Cadet! Every light down there is yours.”', 'Tap a place to see it up close.'] };
  /* how high each drawing is, so its name sits just above it */
  const TOP = { 'Round Houses': 58, 'Stilt Houses': 104, 'Schools': 98, 'Hospital': 104, 'Parks': 70, 'Zoo': 76, 'Swimming Pool': 56, 'Supermarket': 76,
    'Shopping Mall': 78, 'Office Buildings': 118, 'Hotels': 96, 'Restaurants': 74, 'Sports Arena': 72, 'Arts Theater': 80, 'Bus Stop': 66, 'Amusement Park': 98,
    'Factory': 92, 'Solar Power Plant': 64, 'Warehouse': 56, 'Recycling Plant': 54, 'Gas Station': 66 };
  let R = null, g = null;      /* the night that is playing, and its canvas */

  /* ---------- where everything stands ---------- */
  function build() {
    const W = R.W, H = R.H, wide = R.wide = W > H * 1.05, of = k => SPOTS.filter(p => p.k === k), home = of('R'), shops = of('C'), works = of('I');
    const sets = wide ? [home, shops, works] : [home.slice(0, 4), home.slice(4), shops.slice(0, 4), shops.slice(4), works];      /* an iPad held upright gets shorter streets */
    const n = sets.length, strip = R.words.offsetHeight + 14, size = i => lerp(1, .76, i / (n - 1));      /* streets get smaller further away */
    R.bust = wide ? Math.min(H * .2, 165) : Math.min(H * .115, 128);      /* the two on the balcony */
    R.foot = wide ? H : H - strip;
    R.hz = H * (wide ? .25 : .17);
    R.arc = H * (wide ? .016 : .006);
    const near0 = H * .966 - (wide ? Math.max(strip, H * .15) : strip + R.bust * .72), far = R.hz + H * (wide ? .125 : .085);
    let sum = 0, y = near0; for (let i = 0; i < n - 1; i++) sum += size(i);
    const old = R.at || {}; R.at = {};
    R.rows = sets.map((set, r) => {
      const last = r === n - 1, x0 = W * (last ? .03 : .015), x1 = W * (last ? .8 : .985), slot = (x1 - x0) / set.length, room = (near0 - far) * size(r) / sum;
      const row = { r, y, slot, u: Math.min(slot / 95, room / 117) };
      row.places = set.map((p, j) => { const x = x0 + (j + .5) * slot, was = old[p.i];
        return R.at[p.i] = { id: p.i, name: p.name, k: p.k, row, x, y: ground(y, x), u: row.u, on: R.plan.has(p.i), born: was ? was.born : null, nth: was && was.nth, share: p.need / SUPPLY }; });
      row.trees = trees(row, last ? W * .83 : W * 1.28);
      y -= room; return row; });
    const f = R.rows[n - 1];
    R.hill = { x: W * (wide ? .93 : .915), y: f.y + 8 * f.u, rx: W * (wide ? .17 : .21), ry: H * (wide ? .15 : .075), u: f.u };
    R.glim = { x: R.hill.x - R.hill.rx * .2 }; R.glim.y = ground(f.y, R.glim.x) - 5 * f.u;
    if (!R.folk) crowd(); sky(); road(); }
  const ground = (y, x) => y + R.arc * (2 * x / R.W - 1) ** 2;
  /* round trees and hedges behind each street: dark, so that only the places stand out */
  function trees(row, end) { const rnd = random(31 + row.r * 17), u = row.u, out = [];
    for (let x = -R.W * .28; x < end; x += (16 + rnd() * 30) * u) { const big = rnd() > .6; out.push([x, ground(row.y, x), (big ? 30 + rnd() * 20 : 7 + rnd() * 6) * u, (big ? 10 + rnd() * 5 : 8 + rnd() * 5) * u, big]); }
    return out; }
  /* close enough to see faces, far enough to see the neighbours */
  function near(p) { const z = clamp(Math.min(.47 * R.H / (100 * p.u), R.W / ((R.wide ? 1.7 : 1.35) * p.row.slot)), 1.25, 4.2); return { x: p.x, y: p.y - Math.max(40 * p.u, .17 * R.H / z), z }; }
  const whole = () => ({ x: R.W / 2, y: R.H / 2, z: 1 });
  const seen = (x, y, r) => Math.abs(x - R.cam.x) < R.W / 2 / R.cam.z + r && Math.abs(y - R.cam.y) < R.H / 2 / R.cam.z + r;

  /* ---------- the road the power takes: along each street, up to the next one, and back along it ---------- */
  function road() { const path = [{ x: R.W / 2, y: R.H * 1.02, t: 0, stay: 0, row: R.rows[0] }]; let t = .15, lights = 0;
    for (const w of R.rows) (w.r % 2 ? w.places.slice().reverse() : w.places).forEach((p, j) => {
      t += !w.r && !j ? 1.35 : !j ? .62 : p.on ? .38 : .27;      /* past a dark place it hurries */
      const stay = p.on ? (lights++ ? Math.max(.42, .66 - lights * .015) : 1.5) : 0;      /* the first light gets the longest look */
      path.push({ x: p.x, y: p.y, t, stay, p, row: w }); t += stay; });
    R.path = path; R.end = t + .5; }
  function spark() { const P = R.path, T = R.T; let i = 0; while (i < P.length - 1 && P[i + 1].t <= T) i++;
    const a = P[i], b = P[i + 1]; if (!b) return { x: a.x, y: a.y, row: a.row, i };
    const q = soft(clamp((T - a.t - a.stay) / (b.t - a.t - a.stay))); return { x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q), row: q > .5 ? b.row : a.row, i }; }
  /* how much of a street's cable glows: [from, to], or nothing yet */
  function cable(w) { const ends = w.r % 2 ? [R.W * 1.3, -R.W * .3] : [-R.W * .3, R.W * 1.3], s = R.spark;
    if (R.phase === 'start') return null; if (R.phase !== 'run') return ends;
    return !s || !s.i || s.row.r < w.r ? null : s.row.r > w.r ? ends : [ends[0], s.x]; }

  /* ---------- the people: one for about every ten that the plan makes happy ---------- */
  function crowd() { const rnd = random(7); R.folk = [];
    for (const p of Object.values(R.at)) { const [happy, sad] = VAL[p.name];
      if (p.on) for (let i = 0, n = Math.round(happy / 10); i < n; i++) { const kid = rnd() < .3, a = (rnd() - .5) * 84, b = a + (rnd() < .5 ? -1 : 1) * (26 + rnd() * 52);
        R.folk.push({ id: p.id, v: Math.floor(rnd() * 6), size: kid ? 10 : 13.5 + rnd() * 2.5, lane: 3 + rnd() * 10, door: (rnd() - .5) * 14, a, b,
          pace: kid ? 17 : 9 + rnd() * 6, rest: 1 + rnd() * 2.4, late: .25 + i * .1, out: .8 + rnd() * .7, ph: rnd() * 9 }); }
      else if (sad >= 60 && p.name !== 'Hospital') for (let i = 0; i < (sad > 100 ? 4 : 2); i++)      /* families wait in front of a dark home */
        R.folk.push({ id: p.id, v: Math.floor(rnd() * 6), size: i % 3 === 2 ? 10 : 14, lane: 2 + rnd() * 5, a: -26 + i * 16 + rnd() * 8, wait: 1, ph: rnd() * 9 }); }
    R.folk.sort((a, b) => a.lane - b.lane); }
  function walk(f) { const p = R.at[f.id], wave = Math.sin(R.clock * 9 + f.ph) > 0 ? 3 : 0;
    const put = (x, lane, frame, l, flip) => { const X = p.x + x * p.u, h = f.size * p.u, Y = ground(p.row.y, X) + lane * p.u; if (seen(X, Y, h * 2)) person(X, Y, h, f.v, frame, l, flip); };
    if (f.wait) return put(f.a, f.lane, 0, .1, Math.sin(f.ph) > 0 ? 1 : -1);
    if (p.born == null) return; const age = R.walk - p.born - f.late; if (age < 0) return;
    if (calm) return put(f.a, f.lane, 0, clamp(age * 2), 1);
    if (age < f.out) { const q = soft(age / f.out); return put(lerp(f.door, f.a, q), lerp(-1, f.lane, q), 1 + Math.floor(age * 8) % 2, clamp(age * 4), f.a > f.door ? 1 : -1); }      /* out of the door */
    /* then up and down the street, with a stop at each end */
    const go = Math.abs(f.b - f.a) / f.pace, c = (age - f.out + f.rest * .5) % (2 * (go + f.rest)), back = c > go + f.rest, d = back ? c - go - f.rest : c, dir = (f.b > f.a ? 1 : -1) * (back ? -1 : 1);
    if (d < f.rest) return put(back ? f.b : f.a, f.lane, R.hail > 0 || Math.sin(f.ph * 3) > .2 ? wave : 0, 1, dir);
    const q = (d - f.rest) / go; put(back ? lerp(f.b, f.a, q) : lerp(f.a, f.b, q), f.lane, R.hail > 0 ? wave : 1 + Math.floor((R.clock + f.ph) * 7) % 2, 1, dir); }

  /* ---------- the sky, drawn once: Voltara's own, with the rainbow asleep ---------- */
  const STARSN = Array.from({ length: 150 }, (_, i) => [(i * .61803) % 1, (i * .37719 + .03) % 1, (i * 7 % 10) / 10, i % 6]);
  function sky() {
    const W = Math.ceil(R.W * 1.3), H = Math.ceil(R.H * .9), c = R.sky = el('canvas'), k = Math.min(1.5, R.dpr), q = c.getContext('2d'), hz = R.hz + R.H * .1, m = Math.min(R.W, R.H), dot = (x, y, r) => { q.beginPath(); q.arc(x, y, r, 0, TAU); q.fill(); };
    c.width = W * k; c.height = H * k; q.scale(k, k);
    const d = q.createLinearGradient(0, 0, 0, H); [[0, '#05051c'], [.2, '#0e0c38'], [hz / H * .75, '#2a1a5e'], [hz / H, '#4d2a7c'], [1, '#4d2a7c']].forEach(([a, b]) => d.addColorStop(a, b)); q.fillStyle = d; q.fillRect(0, 0, W, H);
    for (const [x, y, z] of STARSN) { q.fillStyle = `rgba(255,255,255,${.25 + z * .55})`; dot(x * W, y * hz, .5 + z); }
    ['#ff6b6b', '#ffb347', '#fff275', '#7bd88f', '#6db3ff', '#b28dff'].forEach((col, i) => { q.globalAlpha = .13; q.strokeStyle = col; q.lineWidth = m * .012; q.beginPath(); q.arc(W * .36, hz + m * .16, m * (.5 - i * .0125), Math.PI, TAU); q.stroke(); }); q.globalAlpha = 1;
    /* the ringed giant */
    const px = W * .76, py = hz * .42, pr = m * (R.wide ? .105 : .085), ring = (a, b) => { q.strokeStyle = 'rgba(226,206,255,.55)'; q.lineWidth = pr * .1; q.beginPath(); q.ellipse(px, py, pr * 1.72, pr * .4, -.35, a, b); q.stroke(); };
    ring(Math.PI * .98, TAU * 1.01); q.save(); q.beginPath(); q.arc(px, py, pr, 0, TAU); q.clip(); q.fillStyle = '#8d78b8'; q.fillRect(px - pr, py - pr, pr * 2, pr * 2);
    ['#7f68ad', '#9a76ad', '#a58cc4', '#7a62a6'].forEach((col, i) => { q.fillStyle = col; q.fillRect(px - pr, py - pr * .7 + i * pr * .42, pr * 2, pr * .2); });
    const sh = q.createRadialGradient(px - pr * .45, py - pr * .45, pr * .2, px, py, pr * 1.15); sh.addColorStop(0, 'rgba(12,8,44,0)'); sh.addColorStop(1, 'rgba(12,8,44,.85)'); q.fillStyle = sh; q.fillRect(px - pr, py - pr, pr * 2, pr * 2); q.restore(); ring(.02 * Math.PI, Math.PI * .98);
    /* the moon, and the islands that float */
    const mx = W * .55, my = hz * .2, mg = q.createRadialGradient(mx, my, pr * .2, mx, my, pr * 1.5); mg.addColorStop(0, 'rgba(220,210,255,.3)'); mg.addColorStop(1, 'rgba(220,210,255,0)'); q.fillStyle = mg; dot(mx, my, pr * 1.5); q.fillStyle = '#efeaff'; dot(mx, my, pr * .2);
    for (const [ix, iy, ir] of [[.63, .78, .036], [.9, .7, .025]]) { const X = ix * W, Y = iy * hz, r = ir * W;
      q.fillStyle = '#1e1850'; q.beginPath(); q.moveTo(X - r, Y); q.lineTo(X + r, Y); q.lineTo(X + r * .3, Y + r * 1.05); q.lineTo(X - r * .4, Y + r * .75); q.closePath(); q.fill();
      q.fillStyle = '#26406a'; q.beginPath(); q.roundRect(X - r * 1.05, Y - r * .2, r * 2.1, r * .28, r * .14); q.fill();
      q.fillStyle = 'rgba(150,255,230,.55)'; q.beginPath(); q.moveTo(X + r * .22, Y - r * .2); q.lineTo(X + r * .34, Y - r * .62); q.lineTo(X + r * .46, Y - r * .2); q.fill(); }
    for (const [x, y, s] of [[.1, .3, 1], [.3, .55, .7], [.93, .22, .8], [.47, .44, .55]]) { const r = m * .03 * s; q.fillStyle = 'rgba(70,52,128,.5)'; for (const [dx, dy, z] of [[0, 0, 1], [1.1, .25, .78], [-1.1, .28, .74], [.4, -.5, .7]]) dot(x * W + dx * r, y * hz + dy * r, r * z); } }

  /* ---------- one picture ---------- */
  function paint() {
    const { W, H, dpr, cam, clock: t } = R; g = R.ctx; use(g); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0c0b2b'; g.fillRect(0, 0, W, H);
    /* the sky moves less than the city does */
    const pz = 1 + (cam.z - 1) * .42, sw = W * 1.3 * pz, sh = H * .9 * pz, sx = (W - sw) / 2 - (cam.x - W / 2) * cam.z * .3, sy = (R.hz - cam.y) * cam.z + H / 2 - (R.hz + H * .03) * pz; g.drawImage(R.sky, sx, sy, sw, sh);
    if (!calm) for (let i = 0; i < STARSN.length; i += 3) { const [x, y, , n] = STARSN[i], a = .5 + .5 * Math.sin(t * (1 + n * .3) + i); if (a > .55) { g.fillStyle = `rgba(255,255,255,${(a - .5) * 1.3})`; g.fillRect(sx + x * sw - 1, sy + y * (R.hz + H * .1) * pz - 1, 2, 2); } }
    g.save(); g.translate(W / 2, H / 2); g.scale(cam.z, cam.z); g.translate(-cam.x, -cam.y);
    land(); hill(t); for (let r = R.rows.length - 1; r >= 0; r--) street(R.rows[r], t); comet();
    g.restore(); balcony(); names();
    if (R.flash > 0) { g.fillStyle = `rgba(255,246,205,${R.flash * .55})`; g.fillRect(0, 0, W, H); } }
  function land() { const { W, H } = R;
    if (R.power > 0) { const q = g.createLinearGradient(0, R.hz - H * .26, 0, R.hz); q.addColorStop(0, 'rgba(255,150,120,0)'); q.addColorStop(1, `rgba(255,158,128,${.34 * R.power})`); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(-W, R.hz - H * .26, W * 3, H * .27); g.globalCompositeOperation = 'source-over'; }      /* a lit city glows on the sky */
    for (const [col, amp, fq, b] of [['#241a56', .075, 5.2, .012], ['#1a1546', .05, 8.3, 0]]) { g.fillStyle = col; g.beginPath(); g.moveTo(-W, R.hz + H * .05);
      for (let x = -W * .5; x <= W * 1.5; x += W / 36) { const u = x / W; g.lineTo(x, R.hz - H * (b + amp * (.55 + .45 * Math.abs(Math.sin(u * fq + 1)) * (.7 + .3 * Math.sin(u * fq * 2.7))))); } g.lineTo(W * 2, R.hz + H * .05); g.fill(); }
    const q = g.createLinearGradient(0, R.hz, 0, H); q.addColorStop(0, '#1c1848'); q.addColorStop(.35, '#15133c'); q.addColorStop(1, '#0c0b2b'); g.fillStyle = q; g.fillRect(-W, R.hz - 1, W * 3, H * 3);
    /* the round stones of the Power Plaza, at the tower's foot */
    const f = R.rows[0]; g.strokeStyle = '#1b1947'; g.lineWidth = 2 * f.u; for (let i = 1; i < 5; i++) { g.beginPath(); g.ellipse(W / 2, f.y + 120 * f.u, W * .16 * i, 24 * i * f.u, 0, Math.PI, TAU); g.stroke(); } }
  function hill(t) { const h = R.hill, u = h.u, top = x => h.y - h.ry * Math.sqrt(1 - x * x), q = g.createLinearGradient(0, h.y - h.ry, 0, h.y); if (!seen(h.x, h.y - h.ry / 2, h.rx + h.ry)) return;
    g.fillStyle = '#16143f'; for (const [x, s] of [[-.66, .8], [-.5, 1.15], [.1, 1], [.26, 1.3], [.5, .9]]) { const X = h.x + x * h.rx, Y = top(x); g.fillRect(X - .8 * u, Y - 9 * u * s, 1.6 * u, 12 * u * s); for (const [dx, dy, r] of [[-3.4, -9, 3.8], [3.4, -9, 3.8], [0, -13, 4.6]]) { g.beginPath(); g.arc(X + dx * u * s, Y + dy * u * s, r * u * s, 0, TAU); g.fill(); } }
    q.addColorStop(0, '#27236a'); q.addColorStop(.5, '#1a1750'); q.addColorStop(1, '#0e0d30'); g.fillStyle = q; g.beginPath(); g.ellipse(h.x, h.y, h.rx, h.ry, 0, Math.PI, TAU); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(170,160,255,.28)'; g.lineWidth = 1.2 * u; g.beginPath(); g.ellipse(h.x, h.y, h.rx, h.ry, 0, Math.PI * 1.08, Math.PI * 1.86); g.stroke();
    /* the light that nobody switched on */
    if (R.phase !== 'look' || R.glow < .01) return; const p = R.glim, s = Math.max(1, u), f = R.glow * (.82 + .12 * Math.sin(t * 2.3) + .06 * Math.sin(t * 7.1)) * (Math.sin(t * .47) > .985 ? .25 : 1);
    glow(p.x, p.y - 1.5 * s, 20 * s, '#ffc66b', .62 * f); g.fillStyle = `rgba(255,205,120,${.26 * f})`; g.beginPath(); g.ellipse(p.x, p.y + 1.6 * s, 10 * s, 1.8 * s, 0, 0, TAU); g.fill();
    g.fillStyle = `rgba(255,238,188,${f})`; g.beginPath(); g.arc(p.x, p.y - 2 * s, 1.9 * s, Math.PI, TAU); g.lineTo(p.x + 1.9 * s, p.y + .6 * s); g.lineTo(p.x - 1.9 * s, p.y + .6 * s); g.fill(); }
  function street(w, t) { const { W } = R, u = w.u, N = 24; if (!seen(R.cam.x, w.y - 30 * u, 110 * u)) return;
    const along = (dy, a = -W * .3, b = W * 1.3) => { for (let i = 0; i <= N; i++) { const x = lerp(a, b, i / N); g.lineTo(x, ground(w.y, x) + dy * u); } };
    const stroke = (dy, wd, col, a, b) => { g.beginPath(); along(dy, a, b); g.strokeStyle = col; g.lineWidth = wd * u; g.stroke(); };
    g.fillStyle = '#181640'; for (const [x, y, h, r, big] of w.trees) { if (!seen(x, y - h, r * 2)) continue;
      if (big) { g.fillRect(x - 1.2 * u, y - h, 2.4 * u, h); for (const [dx, dy, q] of [[-.6, .2, .75], [.6, .2, .75], [0, -.4, .85]]) { g.beginPath(); g.arc(x + r * dx, y - h + r * dy, r * q, 0, TAU); g.fill(); } } else { g.beginPath(); g.ellipse(x, y, r, h, 0, Math.PI, TAU); g.fill(); } }
    g.beginPath(); along(-1); along(17, W * 1.3, -W * .3); g.closePath(); g.fillStyle = '#1e1c4c'; g.fill(); stroke(17, 1.6, '#0a0a24'); stroke(15.4, .9, '#37356f');
    const c = cable(w); if (c) { g.globalCompositeOperation = 'lighter'; stroke(15.4, 4.5, 'rgba(255,196,90,.16)', ...c); stroke(15.4, 1.2, 'rgba(255,214,120,.75)', ...c); g.globalCompositeOperation = 'source-over'; }
    for (const p of w.places) { if (!seen(p.x, p.y - 45 * u, 80 * u)) continue; const age = p.born == null ? -1 : R.clock - p.born, a = clamp(age * 2.2); g.save(); g.translate(p.x, p.y); g.scale(u, u);
      if (a) glow(0, 2, 78, '#ffdc94', .3 * a + .5 * Math.max(0, 1 - age * 1.6)); light(a); D[p.name](a, a ? age : -1, t); g.restore(); }
    for (const p of w.places) { const x = p.x - w.slot / 2, y = ground(w.y, x), l = p.born == null ? 0 : clamp((R.clock - p.born) * 3); if (!seen(x, y, 30 * u)) continue;      /* a street lamp for each place */
      g.save(); g.translate(x, y + 4 * u); g.scale(u, u); light(l); rod(0, 0, 0, -27, 1.8, '#8f9fc0'); rod(0, -27, 5, -29, 1.6, '#8f9fc0'); bulb(5.5, -27.5, 2, '#ffe9a0', l); if (l) glow(5.5, -14, 24, '#ffe9a0', .22 * l); g.restore(); }
    for (const f of R.folk) if (R.at[f.id].row === w) walk(f);
    if (!calm) traffic(w, t); }
  /* the hover-bus needs the Bus Stop, and hover-cars need the Gas Station */
  function traffic(w, t) { const { W } = R, u = w.u, stop = R.at[14], pump = R.at[20], put = (x, dy, draw) => { g.save(); g.translate(x, ground(w.y, x) + dy * u); g.scale(u, u); draw(); g.restore(); };
    if (stop.row === w && stop.born != null) { const T = (R.walk - stop.born) % 13, from = -W * .12 - 30 * u, mid = stop.x - 8 * u, out = W * 1.12 + 30 * u;
      const x = T < 2.6 ? lerp(from, mid, 1 - (1 - T / 2.6) ** 2) : T < 5.2 ? mid : T < 9 ? lerp(mid, out, ((T - 5.2) / 3.8) ** 2) : null; if (x != null) put(x, 13.5, () => bus(0, 0, t)); }
    if (pump.born != null && R.walk - pump.born > 1.5) { const T = (R.walk - pump.born - 1.5) * (30 + w.r * 5) * u + w.r * W * .37, dir = w.r % 2 ? -1 : 1, q = T % (W * 1.4) - W * .2;
      put(dir > 0 ? q : W - q, 15, () => car(0, 0, t, dir, ['#ff8f6b', '#6fd08a', '#ffcf5a', '#b9a3ff', '#6db3ff'][w.r])); } }
  function comet() { const s = R.spark; if (R.phase !== 'run' || !s || R.T > R.end - .5) return; const u = s.row.u, y = s.y + 15.4 * u, n = R.trail.length;
    glow(s.x, y, 26 * u, '#ffd25e', .9); glow(s.x, y, 9 * u, '#ffffff', 1); g.globalCompositeOperation = 'lighter'; R.trail.forEach(([a, b], i) => { g.fillStyle = `rgba(255,214,110,${.4 * i / n})`; g.beginPath(); g.arc(a, b, 2.6 * u * i / n, 0, TAU); g.fill(); }); g.globalCompositeOperation = 'source-over';
    R.trail.push([s.x, y]); if (n > 15) R.trail.shift(); }

  /* ---------- the balcony: the child's own cadet, and Lumi. Dark at first; the city's light brings their colours out ---------- */
  function figure(w, h, draw) { return [0, 1].map(dark => { const c = el('canvas'), q = c.getContext('2d'); c.width = w; c.height = h; q.save(); draw(q); q.restore(); if (dark) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(18,16,62,.58)'; q.fillRect(0, 0, w, h); } return c; }); }
  function balcony() {
    const { W, H, cam } = R, b = R.bust, k = 1 + (cam.z - 1) * .5, down = (cam.z - 1) * .5 * H + R.sink; if (down > b + 60) return;
    const base = R.foot + down, rail = base - b * (R.wide ? .5 : .42), warm = Math.min(1, R.power * 1.25), tall = b * 1.62, foot = base + tall - b, cx = W * (R.wide ? .075 : .17), lx = W * (R.wide ? .175 : .4), jump = !calm && R.hop > 0 ? Math.abs(Math.sin(R.clock * 9)) * b * .07 : 0;
    g.save(); g.translate(W / 2, base); g.scale(k, k); g.translate(-W / 2, -base);
    for (let x = (W % 46) / 2 - 46; x < W + 46; x += 46) { g.fillStyle = '#141236'; g.fillRect(x, rail, 7, H - rail + 60 + down); g.fillStyle = `rgba(255,214,150,${.12 + .4 * warm})`; g.fillRect(x, rail, 1.5, H - rail + 60); }
    g.fillStyle = '#1d1a4a'; g.fillRect(-20, rail - 5, W + 40, 11); g.fillStyle = `rgba(255,220,160,${.25 + .6 * warm})`; g.fillRect(-20, rail - 5, W + 40, 2.2);
    const put = ([lit, dark], x, y, w, h) => { g.drawImage(lit, x, y, w, h); if (warm < 1) { g.globalAlpha = 1 - warm; g.drawImage(dark, x, y, w, h); g.globalAlpha = 1; } };
    const im = nearImg(myCadet(), 'back'); if (im && im.ok) { R.me = R.me || figure(Math.round(360 * im.ratio), 360, q => q.drawImage(im.im, 0, 0, q.canvas.width, 360)); const w = tall * im.ratio; put(R.me, cx - w / 2, foot - tall - jump * .5, w, tall); }
    R.lumi = R.lumi || [0, 3].map(f => figure(300, 372, q => { q.translate(150, 360); q.scale(3, 3); folk(q, 9, f); })); const lh = b * 1.5, lw = lh * 300 / 372; put(R.lumi[R.hop > 0 && Math.sin(R.clock * 9) > 0 ? 1 : 0], lx - lw / 2, foot - b * .06 - lh - jump, lw, lh);
    for (const x of [cx, lx]) glow(x, base - b * .2, b * 1.1, '#ffd9a0', .16 * warm); g.restore(); }

  /* ---------- a place's name, as it wakes ---------- */
  function names() { if (R.phase !== 'run' && R.phase !== 'back') return; const c = R.cam, fs = clamp(R.W * .024, 16, 26);
    for (const p of Object.values(R.at).filter(p => p.born != null && p.nth > R.lit - 3 && seen(p.x, p.y - 40 * p.u, 20 * p.u))) { const age = R.clock - p.born, a = clamp(age * 6) * clamp((1.7 - age) * 3); if (a <= 0) continue;
      g.font = `700 ${fs}px "Andika", "Trebuchet MS", sans-serif`; const w = g.measureText(p.name).width + fs * 1.2, h = fs * 1.6, x = clamp((p.x - c.x) * c.z + R.W / 2, w / 2 + 8, R.W - w / 2 - 8), y = Math.max(h / 2 + 10, (p.y - TOP[p.name] * p.u - c.y) * c.z + R.H / 2 - 12 - h / 2);
      g.globalAlpha = a; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h * .32); g.fillStyle = '#fff7dc'; g.fill(); g.strokeStyle = CITY[p.k].col; g.lineWidth = 3; g.stroke(); g.fillStyle = '#1a1640'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.name, x, y + 1); g.globalAlpha = 1; } }

  /* ---------- sound, only when the child has it on: each light sings one note higher ---------- */
  function tone(f, d, v, type, wait = 0) { if (!soundOn) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const at = AC.currentTime + wait, o = AC.createOscillator(), q = AC.createGain(); o.type = type || 'sine'; o.frequency.value = f;
    q.gain.setValueAtTime(.0001, at); q.gain.exponentialRampToValueAtTime(v, at + .015); q.gain.exponentialRampToValueAtTime(.0001, at + d); o.connect(q); q.connect(AC.destination); o.start(at); o.stop(at + d + .05); } catch (e) {} }
  const note = n => 261.63 * 2 ** (([0, 2, 4, 7, 9][n % 5] + 12 * Math.floor(n / 5)) / 12);
  const sing = n => { const f = note(n % 15); tone(f, .9, .07, 'triangle'); tone(f * 2, .6, .03, 'sine', .03); tone(f * 3, .35, .012, 'sine', .05); };

  /* ---------- time passes ---------- */
  function wake(p) { if (p.born != null) return; p.born = R.clock; p.nth = R.lit; sing(R.lit++); R.power = Math.min(1, R.power + p.share); R.hop = .9; }
  function tick(now) {
    if (!R) return; R.raf = requestAnimationFrame(tick); const dt = Math.min(.05, (now - (R.was || now)) / 1000); R.was = now; if (R.cv.clientWidth !== R.W || R.cv.clientHeight !== R.H) fit();
    R.clock += dt; if (!(R.hail > 0)) R.walk += dt; R.hail -= dt; R.hop -= dt; R.flash = Math.max(0, R.flash - dt * 1.9); R.sink = lerp(R.sink, 0, 1 - Math.exp(-dt * 4));
    let aim = whole(), pull = 3.3;
    if (R.phase === 'run') { R.T += dt; for (const q of R.path) if (q.p && q.p.on && q.t <= R.T) wake(q.p); const s = R.spark = spark(); pull = R.T < 1.6 ? 1.9 : 3.6; if (!calm && R.T > .35) aim = near({ x: s.x, y: s.y, u: s.row.u, row: s.row });
      if (R.T >= R.end) { R.phase = 'back'; R.since = R.clock; R.trail = []; R.hail = 5; R.hop = 4.5; [0, 4, 7, 12].forEach((n, i) => tone(261.63 * 2 ** (n / 12), 2.4, .045, 'triangle', .2 + i * .12)); } }
    if (R.phase === 'back') { aim = whole(); pull = 1.9; if (R.clock - R.since > (calm ? .3 : 2.3)) { R.phase = 'look'; R.since = R.clock; talk('look'); } }
    if (R.phase === 'look') { pull = 4.2; if (R.sel) { aim = near(R.sel); aim.y += R.words.offsetHeight * .42 / aim.z; }
      const up = R.hidden && R.clock - R.since > 4 && R.clock > R.hush; R.glow = clamp(R.glow + dt * (up ? .5 : -9)); }
    const e = calm ? 1 : 1 - Math.exp(-dt * pull), c = R.cam; c.x = lerp(c.x, aim.x, e); c.y = lerp(c.y, aim.y, e); c.z = Math.exp(lerp(Math.log(c.z), Math.log(aim.z), e));
    /* an older iPad gets fewer dots, not fewer pictures */
    R.beat += dt; if (++R.beats === 45) { if (R.beat / 45 > .027 && R.dpr > 1) { R.dpr = Math.max(1, R.dpr - .5); fit(); } R.beat = R.beats = 0; }
    paint(); }
  function fit() { R.W = R.cv.clientWidth; R.H = R.cv.clientHeight; R.cv.width = Math.round(R.W * R.dpr); R.cv.height = Math.round(R.H * R.dpr); R.cam = R.cam || whole(); build(); if (R.sel) R.sel = R.at[R.sel.id]; if (R.phase !== 'run' && R.phase !== 'back' && !R.sel) R.cam = whole(); }

  /* ---------- the words and the buttons ---------- */
  function talk(key, place) { const words = R.words.querySelector('.vnp'), buttons = R.words.querySelector('.vnb'); words.textContent = ''; buttons.textContent = '';
    const line = (t, cls) => { const e = el('p'); if (cls) e.className = cls; e.textContent = t; words.append(e); }, button = (t, f, cls) => { const e = el('button'); e.type = 'button'; e.textContent = t; if (cls) e.className = cls; e.onclick = () => { beep(520, .05); f(); }; buttons.append(e); };
    R.words.classList.toggle('pull', key === 'start'); R.box.classList.remove('quiet');
    if (place) { line(place.name, 'vnt'); line(SPOT_SAY[place.name][place.on ? 1 : 0]); button('Whole city', () => { R.sel = null; talk('look'); }, 'soft'); } else WORDS[key].forEach((t, i) => line(t, key === 'look' && i ? 'vnn' : ''));
    if (key === 'start') buttons.append(R.pull); else button('Go back down', close); }
  function lever() { const b = el('button', 'vnpull'); let y0 = null; b.type = 'button'; b.setAttribute('aria-label', 'Pull the switch');
    b.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="12" y="74" width="96" height="38" rx="9" fill="#26335e" stroke="#ffcf5a" stroke-width="3"/><path d="M22 106l12-26h12l-12 26zM50 106l12-26h12l-12 26zM78 106l12-26h12l-12 26z" fill="#ffcf5a" opacity=".3"/><g class="arm"><path d="M60 92V34" stroke="#0a0a22" stroke-width="15" stroke-linecap="round"/><path d="M60 92V34" stroke="#c9d2df" stroke-width="9" stroke-linecap="round"/><circle class="halo" cx="60" cy="26" r="25" fill="#ff7a5c" opacity=".3"/><circle cx="60" cy="26" r="17" fill="#ff5f52" stroke="#0a0a22" stroke-width="3.5"/><circle cx="54" cy="20" r="5" fill="#fff" opacity=".75"/></g><circle cx="60" cy="92" r="11" fill="#8f9fc0" stroke="#0a0a22" stroke-width="3"/></svg>';
    b.onpointerdown = e => { y0 = e.clientY; }; b.onpointermove = e => { if (y0 != null && Math.abs(e.clientY - y0) > 14) go(); }; b.onclick = go; return b; }      /* a tap or a real pull */
  function go() { if (!R || R.phase !== 'start' || R.pulled) return; R.pulled = true; R.pull.classList.add('on'); tone(95, .35, .16, 'square'); tone(55, 2.6, .09, 'sawtooth', .12); tone(110, 2.4, .05, 'sine', .15);
    const me = R; setTimeout(() => { if (R !== me) return; R.flash = 1; R.phase = 'run'; R.T = 0; R.hop = 1; R.box.classList.add('quiet'); }, calm ? 250 : 420); }
  function tap(e) { if (!R) return;
    if (R.phase === 'run') { const q = R.path.find(q => q.p && q.p.on && q.p.born == null); R.T = Math.max(R.T, q ? q.t - .06 : R.end - .1); return; }      /* in a hurry: the next light comes on now */
    if (R.phase !== 'look') return; const r = R.cv.getBoundingClientRect(), c = R.cam, x = (e.clientX - r.left - R.W / 2) / c.z + c.x, y = (e.clientY - r.top - R.H / 2) / c.z + c.y;
    if (R.glow > .2 && Math.hypot(x - R.glim.x, y - R.glim.y) * c.z < 30) { R.hush = R.clock + 7; tone(1480, .07, .02, 'sine'); tone(1240, .09, .016, 'sine', .08); return; }      /* seen! It goes out, and comes back later */
    const hit = Object.values(R.at).find(p => Math.abs(x - p.x) < p.row.slot * .5 && y < p.y + 17 * p.u && y > p.y - Math.max(62, TOP[p.name]) * p.u);
    if (hit && hit !== R.sel) { R.sel = hit; beep(520, .05); talk('', hit); } else if (R.sel) { R.sel = null; talk('look'); } }

  /* ---------- open and close ---------- */
  function open(done) { if (R) return; const box = el('div', 'vnight'), cv = el('canvas'), words = el('div', 'vnwords'), game = document.querySelector('.wrap');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'The city at night, from the top of the power tower'); words.setAttribute('aria-live', 'polite'); words.innerHTML = '<div class="vnp"></div><div class="vnb"></div>'; box.append(cv, words); document.body.append(box);
    try { document.activeElement.blur(); } catch (e) {} if (game) game.inert = true; cv.onclick = tap;
    R = { box, cv, ctx: cv.getContext('2d'), words, done, game, plan: new Set(V().plan), hidden: !V().final || V().plan.includes(NOMAD.i),      /* the Nomads have light: taken until the Council's choice, and after it only if the plan gives it */
      dpr: Math.min(2, window.devicePixelRatio || 1), phase: 'start', clock: 0, walk: 0, T: 0, cam: null, at: null, folk: null, sel: null, lit: 0, power: 0, hop: 0, hail: 0, flash: 0, glow: 0, hush: 0, sink: 0, trail: [], beat: 0, beats: 0 };
    R.pull = lever(); talk('start'); fit(); R.sink = calm ? 0 : R.bust * .5; requestAnimationFrame(() => box.classList.add('in')); R.raf = requestAnimationFrame(tick); }
  function close() { if (!R || R.gone) return; R.gone = true; R.box.classList.remove('in'); const me = R;
    setTimeout(() => { cancelAnimationFrame(me.raf); me.box.remove(); if (me.game) me.game.inert = false; R = null; me.done(); }, calm ? 60 : 480); }
  return { open, get at() { return R; } };
})();

/* The game's side. The card and the words wait until the cadet is back in the Council Hall. A game closed up on the tower opens there again. */
function vFirstNight() { widget = { kind: 'vnight' };
  vNight.open(() => { const v = V(), pp = peopleFor(powered), n = v.plan.length; widget = null; v.night = 2; save(); drawStatus(); cardsSoon();
    say(`Lights are on in ${n} ${n === 1 ? 'place' : 'places'}. ${num(pp.happy)} people are happy. ${num(pp.unhappy)} are unhappy. Walk the streets and see what you chose. In the morning, read the tower log. Lumi grins and hands you a card: "For our first lights."`); }); }
if (S && S.mode === 'planet' && V().night === 1 && V().plan) vFirstNight();

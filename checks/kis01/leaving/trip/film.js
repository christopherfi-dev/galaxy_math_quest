/* The film of the first landing on Voltara, the part in space: up to the clouds. film.py puts each part where the old one was.
   It starts with the view the child just tapped: the painted planet, in its galaxy, with the trade beacon. The planet is a real ball with the painting wrapped round it. The ship dives over its edge,
   levels out above the woods, and sees the dark city on the horizon. From the clouds down, the film is the same as before.
   Directions are those of the painted picture (../gemini/fit/fit.py): x to the right, y up, z towards the child, the planet 1 from its middle to its ground. */
/* ==== shader ==== */
  // the sky, the galaxy behind, and the ball: every point of the screen sends out one line, and the line finds the ground
  function pictures(g, list) { if (g.pics) return; var t0 = performance.now(), x = g.gl; x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.pics = list.map(function (im, i) { var t = x.createTexture(); x.activeTexture(x.TEXTURE1 + i); x.bindTexture(x.TEXTURE_2D, t); x.texImage2D(x.TEXTURE_2D, 0, x.RGBA, x.RGBA, x.UNSIGNED_BYTE, im); x.generateMipmap(x.TEXTURE_2D);
      x.texParameteri(x.TEXTURE_2D, x.TEXTURE_MIN_FILTER, x.LINEAR_MIPMAP_LINEAR); x.texParameteri(x.TEXTURE_2D, x.TEXTURE_MAG_FILTER, x.LINEAR); x.texParameteri(x.TEXTURE_2D, x.TEXTURE_WRAP_S, x.CLAMP_TO_EDGE); x.texParameteri(x.TEXTURE_2D, x.TEXTURE_WRAP_T, x.CLAMP_TO_EDGE); return t; });
    x.activeTexture(x.TEXTURE0); x.finish(); g.picms = performance.now() - t0; }
  function putAway(g) { if (g && g.pics) { g.pics.forEach(function (t) { g.gl.deleteTexture(t); }); g.pics = null; } }      // the film is over: an older iPad needs that memory for the game
  var TILT = -10 * Math.PI / 180, MAPW = 1360;
  var FS_PLANET = ['#version 300 es', 'precision highp float;', 'uniform vec2 uRes, uG;', 'uniform vec3 uC;', 'uniform mat3 uM, uM0;', 'uniform float uFo, uT, uN, uH, uL;', 'uniform sampler2D uMap, uCity, uGal, uSky;', 'in vec2 vU; in vec4 vC; out vec4 o;', GLSL,
    'float star(vec2 a, float n, float k){ a *= n; vec2 i = floor(a); float h = h2(i + k); vec2 p = .2 + .6 * vec2(h2(i + k + 3.), h2(i + k + 7.)); float z = .55 + 1.1 * h * h;',
    '  return step(.42, h) * max(0., .4 + .5 * sin(uT * 1.5 + h * 90.)) * RS(z + .8, z - .4, length(a - i - p) / n * uFo * 1150. / (uFo + 450.)); }',
    'vec2 onmap(vec3 P, float cT, float sT){ return .5 + vec2(atan(P.x * cT - P.y * sT, P.z), asin(clamp(-P.y * cT - P.x * sT, -1., 1.))) / 3.14159265; }',
    'void main(){',
    '  vec2 q = (gl_FragCoord.xy - .5 * uRes) / uFo; vec3 rd = normalize(uM * vec3(q, 1.)), g = rd * uM0;',
    '  float cc = dot(uC, uC), b = dot(uC, rd), im = b < 0. ? sqrt(max(0., cc - b * b)) : sqrt(cc), px = fwidth(im) + 1e-5, hi = im - 1.;',      // im: how close to the middle of the planet this line comes. At 1 it just touches the ground
    '  vec3 col = vec3(.027, .047, .125);',
    '  if (g.z > .05) { vec2 u = .5 + vec2(g.x, -g.y) / g.z * uG, e = smoothstep(vec2(0.), vec2(.05), u) * (1. - smoothstep(vec2(.95), vec2(1.), u)); col = mix(col, textureLod(uGal, u, 0.).rgb, e.x * e.y); }',
    '  vec2 a = vec2(asin(clamp(g.x, -1., 1.)), atan(g.y, g.z)); col += vec3(.9, .94, 1.) * (star(a, 17., 1.) + .6 * star(a, 31., 40.));',
    '  col += vec3(1., .69, .88) * .55 * clamp(1. - (im - .92) / .42, 0., 1.) * (1. - .6 * uN);',                                                 // the pink light round the planet, as on the map of the galaxy
    '  vec3 dusk = mix(mix(mix(vec3(1., .80, .56), vec3(1., .54, .70), smoothstep(0., .035, hi)), vec3(.50, .32, .80), smoothstep(.02, .10, hi)), vec3(.13, .11, .36), smoothstep(.07, .24, hi));',      // low down it is the evening sky
    '  col = mix(col, dusk, uN * (1. - smoothstep(.02, .42, hi) * .75));',
    '  float t = -b - sqrt(max(0., b * b - cc + 1.)), cT = ' + Math.cos(TILT).toFixed(5) + ', sT = ' + Math.sin(TILT).toFixed(5) + '; vec3 P = normalize(uC + t * rd); vec2 uv = onmap(P, cT, sT), m = uv * ' + MAPW + '.;',
    '  float fp = max(max(length(dFdx(m)), length(dFdy(m))), 1e-4), det = 1. - smoothstep(.15, .8, fp);',                                          // det: how far we are past the painting's own sharpness. There the edges get small bends and leaves, so nothing looks blurred
    '  if (im < 1. + px) {',
    '    float fz = clamp(-dot(P, rd), 0., 1.); vec3 PC = normalize(uC + (-b - sqrt(max(0., b * b - cc + 1.036))) * rd);',                          // PC: where the line meets the rainbow clouds, a little above the ground
    '    vec2 w = det > 0. ? (vec2(n2(m * .33), n2(m * .33 + 19.)) - .5) * 3.2 + (vec2(n2(m * 1.07 + 5.), n2(m * 1.07 + 31.)) - .5) * 1.5 : vec2(0.);',
    '    vec2 um = uv + w * det / ' + MAPW + '.; vec3 c = textureLod(uMap, um, max(0., log2(fp))).rgb;',
    '    vec3 f = textureLod(uMap, um, max(2.6, log2(fp))).rgb; c = clamp(c + (c - f) * det * .75, 0., 1.);',
    '    if (uN > 0.) { f = textureLod(uMap, uv, max(4., log2(fp))).rgb; c = mix(c, mix(vec3(.05, .31, .25), vec3(.19, .58, .37), n2(m * .045) * .6 + n2(m * .2 + 3.) * .4), smoothstep(.43, .60, min(f.r, min(f.g, f.b))) * (1. - smoothstep(.16, .30, f.b - f.r)) * uN); }',      // clouds are painted on the land too. Close by there are woods under them
    '    if (det > 0.) {',
    '      float wood = smoothstep(.0, .1, c.g - max(c.r, c.b)), wet = smoothstep(.16, .34, c.b - c.r) * smoothstep(.5, .7, c.b), leaf = n2(m * 1.7) * .6 + n2(m * 3.9 + 7.) * .4;',
    '      c *= 1. + det * wood * (leaf - .5) * .9; c = mix(c, vec3(.30, .68, 1.), det * wet * uN * .55);',
    '      vec2 s = m * 1.15, si = floor(s); float sh = h2(si); c += det * wet * step(.72, sh) * max(0., sin(uT * 3.2 + sh * 70.)) * RS(.30, .12, length(s - si - .5)) * .8;',      // the river sparkles
    '      s = m * .62; si = floor(s); sh = h2(si + 11.); vec2 sp = s - si - .3 - .4 * vec2(h2(si + 2.), h2(si + 5.)); float gl = step(.66, sh) * wood * det * uN * (.65 + .35 * sin(uT * 2. + sh * 50.));',      // and there are lights in the woods
    '      c += gl * (vec3(.42, .95, .76) * RS(.10, .05, length(sp)) + vec3(.10, .34, .26) * RS(.42, 0., length(sp))); }',
    '    vec4 k = textureLod(uSky, onmap(PC, cT, sT), max(0., log2(fp * .41))); c = c * (1. - k.a * (1. - uN)) + k.rgb * (1. - uN);',      // we dive through them, and then the land lies open
    '    float l = P.x * -.55 + P.y * .5 + P.z * .67, lt = smoothstep(-.35, .75, l);',                                                            // the same light as on the painted ball
    '    c *= vec3(.42, .40, .5) + vec3(.66, .67, .54) * mix(lt, .66, uN); vec3 dk = mix(c, vec3(.102, .086, .243), .72); c = mix(dk, c, max(uN * .8, smoothstep(-.32, .3, l)));',
    '    c = mix(c, vec3(1., .69, .878), pow(1. - fz, 2.6) * .75 * smoothstep(-.25, .6, l) * (1. - uN)); c = mix(c, vec3(1.), pow(clamp(l, 0., 1.), 14.) * .16 * (1. - uN));',
    '    c = mix(c, c * vec3(.84, .78, .98), uN); if (P.z > 0.) c += textureLod(uCity, .5 + .4973 * vec2(P.x, -P.y), max(0., log2(fp * .85))).rgb * uL;',
    '    c = mix(c, vec3(.063, .063, .157), smoothstep(.972, .995, im) * .85 * (1. - uN)); c = mix(c, mix(vec3(.50, .36, .74), vec3(1., .62, .70), smoothstep(.90, 1., im)), uN * smoothstep(.72, 1., im) * .62);',      // far away the land fades into the evening
    '    col = mix(col, c, RS(1. + px, 1. - px, im)); }',
    '  o = vec4(mix(col, vec3(.86, .62, .93), uH), 1.);', '}'].join('\n');

/* ==== cards ==== */
    // the trade beacon, as it is painted. Its lamp is a card of its own, so it can blink
    var bw = m * .19, bi = o.pics && o.pics.beacon, bh = bi ? bw * bi.naturalHeight / bi.naturalWidth : bw * .68; S('beacon', bw, bh, bw / 2, bh / 2, function () { if (bi) { c.imageSmoothingQuality = 'high'; c.drawImage(bi, -bw / 2, -bh / 2, bw, bh); } });
    // the city's houses, one by one, so that each can stand on the round ground. The same houses as the row behind the meadow: dark, and with the lights on
    'RCI'.split('').forEach(function (k, i) { var f = (o.lit || {})[k] || 0; for (var b = 0; b < 4; b++) [0, 1].forEach(function (b, all) { var w0 = h * .05, h0 = h * (.07 + ((b * 7 + i * 3) % 5) * .024) * 1.35;
      S('home' + all + (i * 4 + b), w0 + 8, h0 + 10, w0 / 2 + 4, h0 + 6, function () { c.translate(-w0 / 2, -h0); c.fillStyle = f > 0 || all ? '#3d3684' : '#2a2560'; c.fillRect(0, 0, w0, h0 + 2); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(0, 0, w0, h0 + 2); c.fillStyle = ['#ff8f6b', '#35d0c4', '#f0c23b'][i]; c.fillRect(-1, 0, w0 + 2, 5);
        for (var r = 0; r < 3; r++) for (var q = 0; q < 2; q++) { c.fillStyle = all || ((b * 6 + r * 2 + q) * 7 % 24) < f * 24 ? '#fff0a8' : '#141136'; c.fillRect(w0 * (.2 + q * .4), h0 * (.18 + r * .26), w0 * .22, h0 * .14); } }); }.bind(null, b)); });

/* ==== world ==== */
    // ---- space: what stands on the ball. Places are given as on the painted map, in degrees: east, and south of its middle ----
    var DEG = Math.PI / 180, AZ = -17.6 * DEG, WAY = [Math.sin(AZ), -Math.cos(AZ), 0], SIDE = [Math.cos(AZ), Math.sin(AZ), 0], land = null;      // WAY: where the ship goes over the edge, down and a little to the left. Coming back from there it crosses the big river, then the woods, and the city lies ahead
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function add(a, b, k) { return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
    function unit(a) { var n = Math.sqrt(dot(a, a)) || 1; return [a[0] / n, a[1] / n, a[2] / n]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function spot(east, south) { var X = Math.cos(south * DEG) * Math.sin(east * DEG), Y = Math.sin(south * DEG), co = Math.cos(TILT), si = Math.sin(TILT); return [X * co - Y * si, -(X * si + Y * co), Math.cos(south * DEG) * Math.cos(east * DEG)]; }
    function along(a, b) { var ca = Math.cos(a * DEG), sa_ = Math.sin(a * DEG), cb = Math.cos(b * DEG), sb = Math.sin(b * DEG); return [cb * sa_ * WAY[0] + sb * SIDE[0], cb * sa_ * WAY[1] + sb * SIDE[1], cb * ca]; }      // a place on the way: a degrees from the middle of the picture, b degrees to the right
    function settle() {      // the trees stand where the painting has woods, not in a river, a cloud or the city
      land = []; var k = document.createElement('canvas'), n = 120, i, x; k.width = k.height = n; x = k.getContext('2d'); x.drawImage(opts.pics.land, 0, 0, n, n); var d = x.getImageData(0, 0, n, n).data, rnd = function (i, s) { return fr(Math.sin(i * 12.9898 + s * 78.233) * 43758.5453); }, co = Math.cos(TILT), si = Math.sin(TILT);
      for (i = 0; i < 700 && land.length < 96; i++) { var P = along(19 + 45 * rnd(i, 1), (rnd(i, 2) - .5) * 62), e = Math.atan2(P[0] * co - P[1] * si, P[2]) / DEG, s = Math.asin(-P[1] * co - P[0] * si) / DEG, p = ((s / 180 + .5) * n | 0) * n + ((e / 180 + .5) * n | 0) << 2;
        if (Math.hypot((e - 4) / 30, (s + 2) / 33) < 1.16 || !(d[p + 1] > d[p] + 22 && d[p + 1] > d[p + 2] + 4 && d[p + 1] < 178 || Math.min(d[p], d[p + 1], d[p + 2]) > 140)) continue; land.push({ p: P, h: .030 + .020 * rnd(i, 3), s: 'tree' + (1 + i % 4), glow: 1, t: i * 1.7 }); }
      // the city: twelve houses along the edge that we see first, and two rows behind them
      [[-15, -7], [-15.5, -2], [-15, 3], [-13, 7.5], [-10.5, 11], [-7, 13.5], [-3.5, 15.5], [0, 17.5], [4, 19], [8, 20], [11.5, 19], [14.5, 15.5]].forEach(function (a, i) { land.push({ p: spot(a[0], a[1]), home: i, front: 1 }); [[.34, 5, 2], [.64, 7, 5]].forEach(function (q) { land.push({ p: spot(a[0] + (5 - a[0]) * q[0] + 1.3, a[1] + (-3 - a[1]) * q[0]), home: (i * q[1] + q[2]) % 12 }); }); });
      // clouds on both sides of the way, never in front of the city
      for (i = 0; i < 16; i++) { var w = 14 + 48 * rnd(i, 7); land.push({ p: along(w, (i % 2 ? 1 : -1) * ((w < 34 ? 27 : 15) + 20 * rnd(i, 8))), up: .035 + .05 * rnd(i, 9), h: .03 + .035 * rnd(i, 10), s: ['puff', 'pink', 'blue'][i % 3], t: i }); }
    }
    function camera(T) {
      var e = .07 * ss(0, 1.5, T) + .75 * ss(.9, 3.1, T) + .18 * ss(2.6, TS, T), up = 3.05 * Math.pow(.125 / 3.05, e), a = (63 * ss(.9, 3.1, T) - 27 * ss(2.25, TS + .2, T)) * DEG, psi = 50 * DEG * ss(1.15, 3.3, T), ca = Math.cos(a), sa_ = Math.sin(a);
      var u = add([0, 0, ca], WAY, sa_), on = add([0, 0, sa_], WAY, -ca), r = cross(on, u), rho = AZ * (1 - ss(.7, 2.8, T)) - .10 * Math.sin(Math.PI * ss(1.2, 3.9, T)), y = add([on[0] * Math.cos(rho), on[1] * Math.cos(rho), on[2] * Math.cos(rho)], r, Math.sin(rho));
      r = cross(y, u); var f = add([-u[0] * Math.cos(psi), -u[1] * Math.cos(psi), -u[2] * Math.cos(psi)], y, Math.sin(psi)), v = cross(r, f), k = 1 - ss(.5, 2.3, T);      // y: the way the ship heads
      f = unit(add(add(f, r, -.07 * W / m * k), v, -.08 * H / m * k)); r = unit(add(r, f, -dot(r, f))); return { C: [u[0] * (1 + up), u[1] * (1 + up), u[2] * (1 + up)], u: u, r: r, v: cross(r, f), f: f, up: up, near: 1 - ss(.16, .85, up) };
    }
    function stand(s, x, y, kx, ky, rot, c, cut) { var hgt = s[7] * ky, mx = (s[4] / 2 - s[6]) * kx, co = Math.cos(rot), si = Math.sin(rot), keep = s, my = (s[5] / 2 - s[7]) * ky, hh = s[5] * ky / 2;      // a card that stands on its own point. cut: how much of its foot is behind the horizon
      if (cut) { keep = [s[0], s[1], s[2], s[1] + (s[3] - s[1]) * (1 - cut)]; hh *= 1 - cut; my = -hh; } sq(keep, x + mx * co - my * si, y + mx * si + my * co, s[4] * kx / 2, hh, rot, c); return hgt; }

/* ==== draw ==== */
        // ---- space: Voltara as the child tapped it. The ship dives over its edge and levels out above the woods ----
        var R0 = m * .33, K = camera(T), K0 = camera(0), D = Math.sqrt(dot(K.C, K.C)), list = [], X, Y, z, sc; if (!land) settle();
        var see = function (P) { var d = add(P, K.C, -1); z = dot(d, K.f); X = W / 2 + m * dot(d, K.r) / z; Y = H / 2 - m * dot(d, K.v) / z; return z; };
        // the trade beacon hangs in front of us, where the galaxy has it, and we leave it behind
        var open = opts.beacon !== false, blink = open && Math.sin(t * 5) > 0, tall = H > W, bq = 1.15, B = add(add(add(K0.C, K0.f, bq), K0.r, ((tall ? .25 : .28) - .5) * W / m * bq), K0.v, (.5 - (tall ? .2 : .3)) * H / m * bq); a = 1 - ss(1.3, 1.75, T);
        if (a > 0 && see(B) > .12) { sc = bq / z; sa(SP.beacon, X, Y, sc, 0, col4(c, 1, 1, 1, a)); z = m * .19 * sc; if (open) { s = hex(blink ? '#ffe58a' : '#a8862f'); sq(SP.disc, X, Y - z * .297, z * .039, z * .039, 0, col4(c, s[0], s[1], s[2], a)); } if (blink) { col4(c, 1, .9, .54, .8 * a); c[3] = 0; sq(SP.glow, X, Y - z * .297, z * .19, z * .19, 0, c); } }
        // the woods, the city and the clouds. What is far is drawn first
        var show = 1 - ss(.9, 1.7, K.up), grow = 1 - ss(.35, 1.5, K.up), edgeC = 1 / D; if (show > 0) {
          for (i = 0; i < land.length; i++) { var q0 = land[i], tp = q0.up ? 1 + q0.up : 1, cs = dot(q0.p, K.u), cut = 0; q0.z = see([q0.p[0] * tp, q0.p[1] * tp, q0.p[2] * tp]); if (q0.z < .05 || X < -W * .3 || X > W * 1.3) continue;
            if (cs < edgeC) { if (!q0.home && q0.home !== 0) { if (!q0.up) continue; } else cut = 1 / Math.cos(Math.acos(cs) - Math.acos(edgeC)) - 1; } q0.cut = cut; list.push(q0); }
          list.sort(function (a, b) { return b.z - a.z; });
          for (i = 0; i < list.length; i++) { q0 = list[i]; var far = ss(.25, .75, q0.z), dim = 1 - .28 * far;
            if (q0.up) { tp = 1 + q0.up; see([q0.p[0] * tp, q0.p[1] * tp, q0.p[2] * tp]); a = show * ss(.07, .2, z) * .94; sa(SP[q0.s], X, Y, m * q0.h / z / (H * .058 * 1.4), 0, col4(c, 1 - .12 * far, .93 - .14 * far, .98, a)); continue; }
            var ht = q0.h, sp; if (q0.home >= 0) { sp = SP['home0' + q0.home]; ht = sp[7] / H * .74; if (q0.cut > ht * .8) continue; } else sp = SP[q0.s]; ht *= grow;
            var lo = 1 + (q0.cut || 0); see([q0.p[0] * lo, q0.p[1] * lo, q0.p[2] * lo]); var x1 = X, y1 = Y, z1 = z, ho = ht * (1 - (q0.cut || 0) / ht); see([q0.p[0] * (lo + ho), q0.p[1] * (lo + ho), q0.p[2] * (lo + ho)]);
            var dx = X - x1, dy = Y - y1, rot1 = Math.atan2(dx, -dy), kx = m * ht / z1 / sp[7], ky = Math.sqrt(dx * dx + dy * dy) / sp[7] / (1 - (q0.cut || 0) / ht);
            if (q0.glow) { a = show * (.26 + .10 * Math.sin(t * 2 + q0.t)) * K.near * (1 - far); col4(c, .47, 1, .82, a); c[3] = 0; sq(SP.glow, x1 + dx * .8, y1 + dy * .8, kx * sp[7] * .62, kx * sp[7] * .62, 0, c); stand(sp, x1, y1, kx, ky, rot1, col4(c, dim, dim * .96, 1, show)); continue; }
            var off = 2.95 + 1.15 * fr(q0.home * .618 + .13) + (q0.front ? 0 : .2), on = !q0.front && T < off && (T < off - .4 || fr(T * 9 + i * .31) > .45); if (on) sp = SP['home1' + q0.home];
            a = q0.front ? 1 : .86; stand(sp, x1, y1, kx, ky, rot1, col4(c, a, a, 1, show), (q0.cut || 0) / ht);
            if (q0.front) for (var n = 0; n < 6; n++) { off = 2.95 + 1.0 * fr(q0.home * .618 + .13) + .2 * fr((q0.home * 6 + n) * .37); if (!(T < off && (T < off - .45 || fr(T * 9 + (q0.home * 6 + n) * .31) > .45))) continue;      // its windows go out one by one
              var wx = (-.19 + (n % 2) * .4) * (sp[4] - 8) * kx, wy = -(1 - .25 - (n >> 1) * .26) * sp[7] * ky, co = Math.cos(rot1), si = Math.sin(rot1); if (-wy < (q0.cut || 0) / ht * sp[7] * ky) continue; wy += (q0.cut || 0) / ht * sp[7] * ky; sq(SP.white, x1 + wx * co - wy * si, y1 + wx * si + wy * co, (sp[4] - 8) * .11 * kx, sp[7] * .068 * ky, rot1, col4(c, 1, .941, .659, show)); } } }

/* ==== send ==== */
        gl.disable(gl.BLEND); gl.useProgram(g.planet.p); var u = g.planet.u, gs = Math.max(W / 1500, H / 1200) * 1.12;
        gl.uniform2f(u.uRes, pw, ph); gl.uniform2f(u.uG, m / (1500 * gs), m / (1200 * gs)); gl.uniform3fv(u.uC, K.C); gl.uniformMatrix3fv(u.uM, false, K.r.concat(K.v, K.f)); gl.uniformMatrix3fv(u.uM0, false, K0.r.concat(K0.v, K0.f));
        gl.uniform1f(u.uFo, m * pw / W); gl.uniform1f(u.uT, t); gl.uniform1f(u.uN, K.near); gl.uniform1f(u.uH, .62 * ss(TS - 1, TS, T)); gl.uniform1f(u.uL, (.86 + .14 * Math.sin(t * 1.5)) * (opts.town ? 1 : .8 * ss(.35, 1.35, T) * (1 - ss(2.95, 4.1, T))));      // a dark city: from far away we can't see its lights. They twinkle as we come near, and then they go out
        gl.uniform1i(u.uMap, 1); gl.uniform1i(u.uCity, 2); gl.uniform1i(u.uGal, 3); gl.uniform1i(u.uSky, 4);

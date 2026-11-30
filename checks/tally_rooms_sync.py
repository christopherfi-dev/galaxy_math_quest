# Version 113: the game's copy of the painted rooms piece, made from the painted rooms thread's test page.
#   python3 -I checks/tally_rooms_sync.py          checks that the game's copy is byte for byte the test page's piece (exit 1 if not)
#   (PATCH below is how the hook was first made; the painted rooms thread pasted it into its page in 6162aaf, and it is kept only as the record)
#   python3 -I checks/tally_rooms_sync.py --write  copies the piece (between GMQ ROOMS: start/end) and its styles (GMQ ROOMS CSS) into the game
# The HOST hook (marked [HOST] in the code): when the game sets window.GMQ_ROOMS_HOST, the piece builds its stage in the game's box,
# takes the state, saving, words and cadet from the game, and asks the game first about every spot and thing. With no HOST, the test page runs as before.
import sys, re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEST = os.path.join(ROOT, 'docs', 'rooms', 'index.html'); GAME = os.path.join(ROOT, 'prototypes', 'kis_station_sketch.html')

PATCH = r'''
def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:80])
    s = s.replace(old, new)
rep("  'use strict';\n", "  'use strict';\n  var HOST = (typeof window !== 'undefined' && window.GMQ_ROOMS_HOST) || null;   // [HOST] embedded in the game: the game gives the stage, the state, the words and the cadet; no HOST: the test page, as before\n")
rep("  var WORLD = /[?&]world=chronosia/", "  var WORLD = HOST ? (HOST.world || 'station') : /[?&]world=chronosia/")
rep("  var IMG = 'img/';", "  var IMG = HOST ? HOST.img : 'img/';")
rep("  var PERMS = ", "  if (HOST && HOST.rooms) Object.keys(HOST.rooms).forEach(function (k) { ROOMS[k] = HOST.rooms[k]; });   // [HOST] the game's own rooms (or drafts) over the piece's\n  var PERMS = ")
# THINGS and ratios
i = s.index("  var SPRITE_RATIO = "); j = s.index("\n", i)
s = s[:j+1] + "  if (HOST && HOST.things) THINGS = HOST.things;   // [HOST] the game's things\n  if (HOST && HOST.ratio) Object.keys(HOST.ratio).forEach(function (k) { SPRITE_RATIO[k] = HOST.ratio[k]; });\n" + s[j+1:]
rep("  function save() { try {", "  function save() { if (HOST) return HOST.save(); try {")
rep("    var defs = document.querySelector('#lightDefs defs'),", "    var defs = els.defs || document.querySelector('#lightDefs defs'),")
rep("    els.where.textContent = ROOMS[S.room].name;", "    if (els.where) els.where.textContent = ROOMS[S.room].name;\n    if (HOST && HOST.room) HOST.room(S.room);")
rep("  function say(text, buttons) {\n", "  function say(text, buttons) {\n    if (HOST) return HOST.say(text, buttons || []);\n")
rep("  function drawPocket() {\n", "  function drawPocket() {\n    if (!els.pocket) return;\n")
rep("  function showThing(k) {\n", "  function showThing(k) {\n    if (HOST && HOST.thing && HOST.thing(k, S)) return;\n")
rep("  function showSpot(id) {\n", "  function showSpot(id) {\n    if (HOST && HOST.spot && HOST.spot(id, S)) return;\n")
rep("      say({ square:", "      if (HOST && HOST.arrive) HOST.arrive(toId, fromId); else say({ square:")
# exits: the game may hold a door shut (sealed doors)
rep("          var shut = sp.sealed && !(S.lit && S.doorsOpen);", "          var shut = (sp.sealed && !(S.lit && S.doorsOpen)) || !!(sp.exit && HOST && HOST.shut && HOST.shut(sp.id, S));   // [HOST] the game may hold a way shut too")
rep("  function walkTo(x, y, then) {\n", "  function walkTo(x, y, then) {\n    if (HOST && HOST.walk) HOST.walk();\n")
# tick: paused while the game shows another place
rep("  function tick(now) {\n", "  function tick(now) {\n    if (HOST && HOST.paused && HOST.paused()) { last = 0; requestAnimationFrame(tick); return; }\n")
# layout
rep("  function layout() {\n", "  function layout() {\n    if (HOST) {   // [HOST] the whole picture fits the game's picture area, centred\n      var hr = HOST.el.getBoundingClientRect(); if (!hr.width || !hr.height) return;\n      view.scale = Math.min(hr.width / W, hr.height / H); var ww = Math.floor(W * view.scale), wh = Math.round(H * view.scale);\n      els.wrap.style.width = ww + 'px'; els.wrap.style.height = wh + 'px'; els.wrap.style.left = Math.floor((hr.width - ww) / 2) + 'px'; els.wrap.style.top = Math.floor((hr.height - wh) / 2) + 'px';\n      els.stage.style.transform = 'scale(' + view.scale + ')'; return;\n    }\n")
# init
rep("  function init() {\n", """  function hostInit() {   // [HOST] build the stage inside the game's box; no test switches
    var mk = function (tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; (parent || els.stage).appendChild(e); return e; };
    els.wrap = mk('div', 'rm-wrap', HOST.el); els.stage = mk('div', 'rm-stage', els.wrap);
    els.bar = mk('div', 'rm-bar'); els.close = mk('div', 'rm-close');
    els.bookbox = mk('div', 'rm-bookbox', els.close); els.bookbox.innerHTML = '<img alt=""><div class="page"></div><div class="page"></div>';
    els.pgL = els.bookbox.children[1]; els.pgR = els.bookbox.children[2];
    els.gauge = mk('div', 'rm-gauge', els.close); els.gauge.innerHTML = '<div class="scr"><small></small><b></b></div><div class="knobs"><i></i><i></i></div>'; els.gnum = els.gauge.querySelector('b');
    els.dbg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); els.dbg.setAttribute('class', 'rm-dbg'); els.dbg.setAttribute('viewBox', '0 0 2000 1125'); els.stage.appendChild(els.dbg);
    var ld = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ld.setAttribute('width', '0'); ld.setAttribute('height', '0'); ld.style.cssText = 'position:absolute;width:0;height:0'; ld.innerHTML = '<defs></defs>'; els.stage.appendChild(ld); els.defs = ld.firstChild;
    S = HOST.state(); if (S.darkOpt == null) { S.darkOpt = 'a1'; S.showB = true; S.showC = true; }
    layout(); initProps();
    Object.keys(ROOMS).filter(function (id) { return (ROOMS[id].world || 'station') === WORLD && (!HOST.only || HOST.only.indexOf(id) >= 0); }).forEach(buildRoom);
    darkCv = document.createElement('canvas'); darkCv.className = 'rm-dark'; darkCv.width = 500; darkCv.height = 281; darkCv.style.width = '2000px'; darkCv.style.height = '1125px'; darkCtx = darkCv.getContext('2d');
    els.stage.insertBefore(darkCv, els.bar);
    setCadet(HOST.cadet ? HOST.cadet() : 1);
    robotSpr = makeSprite(THINGS.robot ? THINGS.robot.img : 'robot', SPRITE_RATIO.robot); thingSpr.robot = robotSpr;
    Object.keys(THINGS).forEach(function (k) { if (k !== 'robot') thingSpr[k] = makeSprite(THINGS[k].img, SPRITE_RATIO[THINGS[k].img] || 1); });
    if (S.robotAwake) wakeRobot();
    refreshRoom(); drawSwitches();
    els.wrap.addEventListener('click', onTap);
    window.addEventListener('resize', function () { layout(); });
    requestAnimationFrame(tick);
  }
  var CADETS = { 1: { front: ['cadet_1_front', 184 / 438, [['cadet_1_walk_F_1', 'cadet_1_walk_F_2', 'cadet_1_walk_F_3', 'cadet_1_walk_F_4'], 200 / 440]], back: ['cadet_1_back', 190 / 437, [['cadet_1_walk_B_1', 'cadet_1_walk_B_2', 'cadet_1_walk_B_3', 'cadet_1_walk_B_4'], 212 / 440]],
      left: ['cadet_1_left', 160 / 441, [['cadet_1_walk_R_1', 'cadet_1_walk_R_2', 'cadet_1_walk_R_3', 'cadet_1_walk_R_4'], 209 / 440]], right: ['cadet_1_right', 160 / 441, [['cadet_1_walk_R_1', 'cadet_1_walk_R_2', 'cadet_1_walk_R_3', 'cadet_1_walk_R_4'], 209 / 440]] },
    2: { front: [180, 420], back: [174, 418], left: [159, 440], right: [159, 440] }, 3: { front: [184, 437], back: [190, 437], left: [160, 440], right: [160, 440] },
    4: { front: [187, 430], back: [188, 429], left: [167, 441], right: [167, 441] }, 5: { front: [181, 436], back: [188, 434], left: [160, 440], right: [159, 440] },
    6: { front: [194, 440], back: [189, 439], left: [178, 440], right: [178, 440] }, 7: { front: [183, 437], back: [191, 437], left: [160, 440], right: [160, 441] },
    8: { front: [209, 439], back: [212, 439], left: [178, 440], right: [179, 440] } };   // [HOST] cadets 2 to 8: [width, height] of each cut view; the cut-out legs walk them (no drawn steps yet)
  function setCadet(n) {   // [HOST] the child's own cadet, one of eight
    var C = CADETS[n] || CADETS[1];
    ['front', 'back', 'left', 'right'].forEach(function (f) {
      if (cadet[f]) { cadet[f].remove(); cadet[f]._shadow.remove(); }
      var v = C[f], spec = typeof v[0] === 'string' ? v : ['cadet_' + n + '_' + f, v[0] / v[1], null];
      cadet[f] = makeCadet(spec[0], spec[1], f === 'left' || f === 'right', spec[2] || null);
    });
    LIGHT.cur = {}; if (S && rooms[S.room] && robotSpr) refreshRoom();
  }
  function init() {
    if (HOST) return hostInit();
""")
rep("  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();", "  if (!HOST) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init(); }")
rep("  return {\n", "  return {\n    init: init, setCadet: setCadet, refresh: function () { if (S) refreshRoom(); }, layout: layout, applyLight: function () { applyLight(); drawReadout(); }, openPanel: openPanel, closeUp: closeUp, take: take, drop: drop, wakeRobot: wakeRobot, get roomEls() { return rooms; }, get scale() { return view.scale; },\n    place: function (id, x, y, face) { walk = null; S.room = id; S.x = x; S.y = y; if (face) S.face = face; robotTrail = []; LIGHT.cur = {}; refreshRoom(); },\n")
'''

def hostify(s):
    ns = {'s': s}
    exec(PATCH, ns)
    return ns['s']

def scoped_css(src):
    import re
    css = src[src.index('<style>')+7:src.index('</style>')]
    keep_skip = ('#top', '#main', '#wrap', '#desk', '#where', '#say', '#acts', 'button', '#pocket', '#tests', '#note', '#dressTests', 'html', 'body', ':root', '*', '#gauge .scr', 'x')
    out = []
    # split into rules (naive: top-level; handles @media/@keyframes blocks by brace depth)
    i = 0; depth = 0; start = 0; rules = []
    while i < len(css):
        c = css[i]
        if c == '{': depth += 1
        elif c == '}':
            depth -= 1
            if depth == 0: rules.append(css[start:i+1].strip()); start = i+1
        i += 1
    ren = [('#stage', '.rm-stage'), ('#close', '.rm-close'), ('#bookbox', '.rm-bookbox'), ('#gauge', '.rm-gauge'), ('#dark', '.rm-dark'), ('#dbg', '.rm-dbg'), ('#bar', '.rm-bar')]
    def scope_sel(sel):
        sel = sel.strip()
        for a, b in ren: sel = re.sub(re.escape(a) + r'(?![\w-])', b, sel)
        return '#tallyview ' + sel
    for r in rules:
        if r.startswith('/*'):
            r = re.sub(r'^/\*.*?\*/\s*', '', r, flags=re.S)
        head = r[:r.index('{')].strip()
        if head.startswith('@keyframes'): out.append(r); continue
        if head.startswith('@media'):
            inner = r[r.index('{')+1:r.rindex('}')]
            sub = []
            for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', inner):
                sels = [x for x in m.group(1).split(',')]
                sub.append(', '.join(scope_sel(x) for x in sels) + ' {' + m.group(2) + '}')
            out.append(head + ' { ' + ' '.join(sub) + ' }'); continue
        sels = [x.strip() for x in head.split(',')]
        if any(x.startswith(keep_skip[:-1]) and not x.startswith(('#gauge', '#stage', '#dark', '#dbg', '#bar', '#close', '#bookbox')) for x in sels):
            if not any(x.startswith(('.room', '.spr', '.door', '#readout', '.onlyLit', '.onlyDark', '.dress', '.puff', '.shadow')) for x in sels): continue
        out.append(', '.join(scope_sel(x) for x in sels) + ' ' + r[r.index('{'):])

    return '\n'.join(out)

def main():
    test = open(TEST).read(); game = open(GAME).read()
    a = test.index('/* GMQ ROOMS: start */'); z = test.index('/* GMQ ROOMS: end */') + len('/* GMQ ROOMS: end */')
    piece = test[a:z]; css = scoped_css(test)      # since the painted rooms thread's 6162aaf the HOST hook is in its page: the copy is byte for byte
    ga = game.index('/* GMQ ROOMS: start */'); gz = game.index('/* GMQ ROOMS: end */') + len('/* GMQ ROOMS: end */')
    ca = game.index('/* GMQ ROOMS CSS: start'); ca = game.index('*/\n', ca) + 3; cz = game.index('\n/* GMQ ROOMS CSS: end */')
    same = game[ga:gz] == piece and game[ca:cz] == css
    if '--write' in sys.argv:
        game = game[:ca] + css + game[cz:]; ga = game.index('/* GMQ ROOMS: start */'); gz = game.index('/* GMQ ROOMS: end */') + len('/* GMQ ROOMS: end */')
        game = game[:ga] + piece + game[gz:]; open(GAME, 'w').write(game); print('written: the piece (%d characters) and its styles' % len(piece)); return 0
    print('The game\'s rooms piece is byte for byte the test page\'s (the HOST hook is in both): ' + ('yes' if game[ga:gz] == piece else 'NO'))
    print('The game\'s rooms styles are the test page\'s, scoped to #tallyview: ' + ('yes' if game[ca:cz] == css else 'NO'))
    print('RESULT: ' + ('PASS' if same else 'FAIL')); return 0 if same else 1
if __name__ == '__main__': sys.exit(main())

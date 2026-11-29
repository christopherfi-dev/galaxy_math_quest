# Music v2c: wire GMQMusic into the game.   [Brief: HANDOFF_Music_2026-11-28.md §5; Marc's mix, 29 November]
#   Run by the main thread (the game file is the main thread's): python3 checks/music_wire.py prototypes/kis_station_sketch.html [out file]
#   With no out file it writes the game file in place. It changes three things, and stops with a message if the game has changed so that any one is not found:
#     1. The old music (from "const TUNES = {" to the line that adds musWake to taps) is replaced by: the piece (GMQ MUSIC: start ... end, from
#        docs/music/index.html), the game's own musPick() kept as it is except that it asks GMQMusic.TUNES, and four small stand-ins that keep the
#        game's other calls working: MUS.on, musStart() (on), musStop() (a pause, for the card battle), musWake() (on a tap; not during a card battle).
#     2. The Music button: off calls GMQMusic.setOn(false).
#   Then test it: node checks/music_wire_test.js prototypes/kis_station_sketch.html
#   checks/music_test.js (version 88's test) reads TUNES, musParse and MUS.count, which are gone: retire it, or point it at checks/music_wire_test.js.
import sys
src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else src
g = open(src, encoding='utf-8').read(); import os; page = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', 'music', 'index.html'), encoding='utf-8').read()
def need(cond, what):
    if not cond: sys.exit('STOPPED, nothing written: ' + what)
need('/* GMQ MUSIC: start' in page and '/* GMQ MUSIC: end */' in page, 'the piece is not in docs/music/index.html')
piece = page[page.index('/* GMQ MUSIC: start'):page.index('/* GMQ MUSIC: end */') + len('/* GMQ MUSIC: end */')]
need('GMQMusic' not in g, 'the game already has GMQMusic (wired before?)')
A = 'const TUNES = {'; B = 'function musPick()'; C = 'function musNote'; END = "['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, musWake, true));"
for x in (A, B, C, END): need(g.count(x) == 1, 'expected once in the game: ' + x)
a, b, c, e = g.index(A), g.index(B), g.index(C), g.index(END)
need(a < b < c < e, 'the old music block is not in the expected order')
pick = g[b:c]; need(": TUNES[m] ? m : 'station'" in pick, "musPick() does not end as expected (TUNES[m] ? m : 'station')")
pick = pick.replace(": TUNES[m] ? m : 'station'", ": GMQMusic.TUNES[m] ? m : 'station'")
glue = """
/* The game's side of the music (v2c, music thread, 29 November): the old names stay, so the rest of the game is unchanged. */
const MUS = { on: getKeep('gmq-music') === 'on' };      /* off until "Music" is tapped, remembered on this iPad [Source: Marc, 29 November: off when a child first opens the game] */
""" + pick + """GMQMusic.setup({ ctx: function () { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); return AC; }, pick: musPick,
  busy: function () { let t = false; try { t = speechSynthesis.speaking; } catch (e) {} return !!((typeof widget !== 'undefined' && widget) || READ.open || t); } });
function musStart() { if (MUS.on) GMQMusic.setOn(true); }
function musStop() { GMQMusic.pause(); }
function musWake() { if (!MUS.on || (typeof widget !== 'undefined' && widget && widget.kind === 'cardbattle')) return; if (!GMQMusic.isOn()) GMQMusic.setOn(true); else GMQMusic.wake(); }      /* an iPad lets sound start only after a tap; music saved as on starts at the first tap, not while the page loads */
"""
g2 = g[:a] + piece + '\n' + glue + g[e:]
BTN = 'if (MUS.on) musStart(); else musStop(); };'
need(g2.count(BTN) == 1, 'the Music button line was not found: ' + BTN)
g2 = g2.replace(BTN, 'if (MUS.on) musStart(); else GMQMusic.setOn(false); };')
open(out, 'w', encoding='utf-8').write(g2)
print('wired:', out, '(%d characters, was %d)' % (len(g2), len(g)))
print('RESULT: PASS')

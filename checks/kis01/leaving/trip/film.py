"""The film of the first landing on Voltara starts with the painted planet, as a real ball (film.js). Marc said yes on 2 January 2027. trip.py calls this.

Only the part in space is new, up to the clouds. From there down to the meadow, the two-second film of later landings, Skip, the times and the words are as they were.
"""
from pathlib import Path

HERE = Path(__file__).resolve().parent


def parts():
    out = {}
    for piece in (HERE / "film.js").read_text(encoding="utf8").split("/* ==== ")[1:]:
        name, body = piece.split(" ==== */\n", 1)
        out[name] = body.rstrip("\n") + "\n"
    return out


def paint(html):
    film = parts()

    def patch(before, after):
        nonlocal html
        assert html.count(before) == 1, (html.count(before), before[:140])
        html = html.replace(before, after)

    def cut(start, end, put):
        nonlocal html
        assert html.count(start) == 1, (html.count(start), start)
        a = html.index(start)
        html = html[:a] + put + html[html.index(end, a):]

    cut("  // space and the planet from orbit: the same colours, curved bands and clouds", "  /* ---------- set up once: the context and the programs ---------- */", film["shader"] + "\n")
    cut("    // the trade beacon of the space view (its lamp is a card of its own, so it can blink)\n", "    var dh = h * .2, cwd", film["cards"])
    patch("    // Where everything stands. Each thing is given by its place in the game's finished meadow picture", film["world"] + "\n    // Where everything stands. Each thing is given by its place in the game's finished meadow picture")
    cut("        // ---- space: Voltara ahead, growing, and the camera dives at its night side ----\n", "        // the ship flies ahead of us, into the planet\n", film["draw"])
    cut("        gl.disable(gl.BLEND); gl.useProgram(g.planet.p); var u = g.planet.u;\n", "        gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);\n", film["send"])
    # The pictures the ball is made of go to the graphics chip once. The two-second film of later landings doesn't show the planet, so it doesn't need them
    patch("if (!run) cancelAnimationFrame(raf); if (done) done(why); }", "if (!run) { cancelAnimationFrame(raf); putAway(g); } if (done) done(why); }")
    patch("texture(g, cv.clientWidth || 2, cv.clientHeight || 2, opts); } }", "texture(g, cv.clientWidth || 2, cv.clientHeight || 2, opts); if (!opts.short) pictures(g, [opts.pics.land, opts.pics.city, opts.pics.galaxy, opts.pics.sky]); } }")
    patch("  const lit = { R: litFrac('R'), C: litFrac('C'), I: litFrac('I') }; let me = null,", "  const pics = { land: spImg('voltara_land'), sky: spImg('voltara_sky'), city: spImg('voltara_city'), galaxy: spImg('in_numerix'), beacon: spImg('beacon') }; if (!S.flown && !(pics.land && pics.sky && pics.city && pics.galaxy)) { c.hidden = true; return false; }      /* not loaded yet: land as before, without the film */\n"
          "  const lit = { R: litFrac('R'), C: litFrac('C'), I: litFrac('I') }; let me = null,")
    patch("beacon: tradeOpen(), lit, tower: !!V().plan }, why =>", "beacon: tradeOpen(), lit, tower: !!V().plan, pics, town: ktLit('numerix') }, why =>")
    return html

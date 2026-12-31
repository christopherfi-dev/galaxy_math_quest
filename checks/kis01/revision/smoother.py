"""Less work for the iPad on every frame. Nothing looks different.

Marc: on an older iPad "it moves a bit slowish". Two things cost the most, and neither could be seen:
- The painted rooms cover the old drawing canvas, but the game still filled it with one dark colour on every frame.
  Now it is filled once, and again after anything else has drawn on it.
- A style rule looked for a sliding room by searching every style on the page, again each time anybody moved.
  Now the game says when a room is sliding.
"""


def apply(html):
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)
    patch("function drawTally() { const v = $('tallyview'); if (v.hidden) tShow(); cx.fillStyle = '#050a12'; cx.fillRect(0, 0, vw, vh); }",
          "function drawTally() { const v = $('tallyview'); if (v.hidden) tShow(); const size = cv.width + 'x' + cv.height; if (frame.was !== size) { cx.fillStyle = '#050a12'; cx.fillRect(0, 0, vw, vh); } frame.dark = size; }")
    patch("function frame1(now) {\n", "function frame1(now) {\n  frame.was = frame.dark; frame.dark = '';      // which size is already filled for the rooms\n")
    patch("\nfunction size() { const ", "\nfunction size() { frame.dark = ''; const ")
    patch(".console:has(#tallyview .rm-stage > [style*=\"transform: translate(\"]) > .log {visibility:hidden}",
          ".console.roomSlides > .log {visibility:hidden}")
    patch("    busy = true; if (darkCv) darkCv.style.opacity = '0';\n    need(ex.to);",
          "    busy = true; if (darkCv) darkCv.style.opacity = '0';\n    roomSlides(true);\n    need(ex.to);")
    patch("      busy = false; darkKey = ''; refreshRoom(); save();\n      if (leftBy)",
          "      busy = false; darkKey = ''; refreshRoom(); roomSlides(false); save();\n      if (leftBy)")
    patch("  function goThrough(ex, leftBy) {\n",
          "  function roomSlides(on) { var c = els.wrap.closest('.console'); if (c) c.classList.toggle('roomSlides', on); }\n  function goThrough(ex, leftBy) {\n")
    return html

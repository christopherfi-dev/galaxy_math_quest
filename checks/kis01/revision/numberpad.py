"""The small number pad, on Tally and every planet. Marc said yes on 2 January 2027, for the children's play link.

After a wrong answer the boxes stay full, and a full box took no new number until the child rubbed out the old one.
  1. A number that has been tried is finished, like on a calculator. The next number key starts a new one in that box.
  2. So does touching a box that has no room left. A half-typed number that hasn't been tried still goes on growing.
  3. Rub out works as before: it takes off one digit, and the next number key adds to what is left.
  4. Touching a box no longer slides it away. If it has slid out of sight, pressing a key, or Next, brings its row back.
KIS's own jobs have their own number buttons with Clear, so Station.html is unchanged. No job, number or word changes, and nothing new is saved.
"""


def apply(html):
    def patch(before, after):
        nonlocal html
        assert html.count(before) == 1, (html.count(before), before[:120])
        html = html.replace(before, after)

    patch("function padKey(k) {", """/* What the next number key does. 'touched': it starts a new number if the box has no room left. 'tried': it starts a new number. */
const PADOLD = new WeakMap(), padTouched = t => { if (PADOLD.get(t) !== 'tried') PADOLD.set(t, 'touched'); };
const padSee = t => { const r = t.getBoundingClientRect(), b = (t.closest('#toy') || document.documentElement).getBoundingClientRect(), strip = $('pad').classList.contains('strip') ? $('pad').getBoundingClientRect().top : innerHeight;
  if (r.top < Math.max(0, b.top) || r.bottom > Math.min(innerHeight, b.bottom, strip)) (t.closest('.field') || t).scrollIntoView({ block: 'nearest' }); };
document.addEventListener('click', e => { const t = e.target; if (!t || !t.closest) return; if (t.tagName === 'INPUT') { if (padBoxes().indexOf(t) >= 0) padTouched(t); return; }
  if (t.closest('#toy .btn:not(.quiet), #tjob .btn:not(.quiet)')) setTimeout(() => padBoxes().forEach(i => { if (i.value) PADOLD.set(i, 'tried'); }), 0); }, true);      /* after the job has answered, because many jobs draw their boxes again */
function padKey(k) {""")
    patch("function padShow(t) { PAD.target = t;", "function padShow(t) { PAD.target = t; if (t) padTouched(t); const was = $('pad').hidden ? 0 : $('pad').offsetHeight;")
    patch("if (n) n.focus({ preventScroll: true }); return; }\n  const max = ", "if (n) { n.focus({ preventScroll: true }); padSee(n); } return; }\n  const max = ")
    patch("""let v = t.value; if (k === 'del') v = v.slice(0, -1); else if (max === 1) v = k; else if (v.length < max) v += k; t.value = v; beep(k === 'del' ? 300 : 620, .03);
  try { t.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} if (document.activeElement !== t && document.body.contains(t)) t.focus({ preventScroll: true }); }
""", """const old = /\\d/.test(k) && PADOLD.get(t), had = t.value, put = v => { t.value = v; try { t.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} };
  put(k === 'del' ? had.slice(0, -1) : max === 1 || old === 'tried' ? k : had.length < max ? had + k : had); if (old && had && t.value === had) put(k); beep(k === 'del' ? 300 : 620, .03);      /* some boxes keep their limit in the job, so the box itself is asked */
  if (document.body.contains(t)) { if (document.activeElement !== t) t.focus({ preventScroll: true }); padSee(t); } PADOLD.delete(t); }
""")

    # The task moves to keep Check in view when the pad arrives or changes size. It did so on every touch, and took the boxes with it.
    patch("el.hidden = false; padPlace(); }", "el.hidden = false; padPlace(was === el.offsetHeight); }")
    patch("function padPlace() {", "function padPlace(same) {")
    patch("    toySee(); return; }\n  if (el.classList.contains('strip')", "    if (!same) toySee(); return; }\n  if (el.classList.contains('strip')")
    return html

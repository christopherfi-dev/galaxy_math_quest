"""Voltara: a promise to the Nomads is kept. Marc, 1 January 2027: "Their choice should carry through automatically, with the ability
to deliberately change it. Count the energy once."

A cadet told the Council "share", but the next energy plan left Nomad Hollow off, and the morning report said that they had sat in the dark.
Now "share" switches Nomad Hollow on in the plan. The cadet can still switch it off at the plan table, and then it stays off.
The 240 is counted once: in the plan, like any other place. From the Council's choice on, nothing goes missing in the night.
Every changed word, old next to new: design/voltara/night/README.md on the branch claude/voltara.
"""

PROMISE = """/* THE PROMISE. A cadet who tells the Council "share" finds Nomad Hollow switched on in the plan, once: from then on the plan itself remembers.
   This looks for a promise that hasn't reached the plan yet: made before the very first plan, or in a game saved before this was repaired. */
const vOwed = () => { const v = V(); return !!(v.final && v.shared && !v.kept && !(v.hist || []).some(d => d.day >= v.finalDay && !d.dark.includes(NOMAD.name))); };
"""


def apply(html):
    for before, after in (
        ("function startPlan() { const v = V(), sup = v.supply,", PROMISE + "function startPlan() { const v = V(), sup = v.supply,"),
        ("on: new Set((v.plan || []).filter(i => spots.some(p => p.i === i)))",
         "on: new Set((v.plan || []).concat(vOwed() ? [NOMAD.i] : []).filter(i => spots.some(p => p.i === i)))"),
        ("v.plan = [...w.on].sort((a, b) => a - b); v.planDay = v.day;",
         "v.plan = [...w.on].sort((a, b) => a - b); v.planDay = v.day; if (v.final) v.kept = true;"),
        # The choice itself. If today's plan is already running and 240 more doesn't fit, the cadet plans the day again and chooses what goes dark.
        ("v.shared = w.share;\n", """v.shared = w.share; let over = false;
        if (w.share && v.plan) { over = v.planDay === v.day && used() + NOMAD.need > v.supply; v.plan = v.plan.concat(NOMAD.i); v.kept = true; if (over) v.planDay = null; }
"""),
        ("""w.share ? 'Lumi bows. "We will share, Cadet." She hands you an EPIC card. Nomad Hollow is on the plan table now. What you do next decides how you leave Voltara.' : 'Lumi nods.""",
         """w.share ? `Lumi bows. "We will share, Cadet." She hands you an EPIC card. Nomad Hollow is switched on in the plan now. ${over ? 'But that is more energy than the tower holds today. Go to the plan table and choose what to switch off.' : 'You can still change it at the plan table.'} What you do next decides how you leave Voltara.` : 'Lumi nods."""),
        ("return v.final ? 'The places float over the table. Nomad Hollow is among them now.'",
         "return v.final ? v.shared && powered(NOMAD.i) ? 'The places float over the table. Nomad Hollow is switched on, as you promised.' : 'The places float over the table. Nomad Hollow is among them now.'"),
    ):
        assert html.count(before) == 1, (html.count(before), before[:140])
        html = html.replace(before, after)
    return html

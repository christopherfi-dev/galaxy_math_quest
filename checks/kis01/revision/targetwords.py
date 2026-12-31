"""Target Practice in easier words. The task, its numbers, clock and lights are unchanged.

Marc, 28 December: "For the target practice. If you can make it easier to understand. That's fine", then "But you. Cannot change
the task". It opened with five rules. Now it opens with what to do. The second chance is explained when the lights change, and the
equal share when the child makes it. Nia still answers "Why 32 to 40 points?".
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch("<p>Tap any lit number. Add your hits as you go. Each cannon needs 16 to 20 points. Both need the same amount.</p>",
          "<p>Tap the lit numbers and add them up. Stop on an even total from 32 to 40.</p>")
    patch('<p class=\\"muted\\">You have <b>6 seconds</b> to hit or stop. You can let the lights change once. If time runs out again, the round ends.</p>',
          '<p class=\\"muted\\">In a quick round, you get <b>6 seconds</b> for each tap.</p>')
    patch("s.refreshes?'1 wait left':'No waits left'", "s.refreshes?'Lights can change once':'Last chance'")
    patch("     put('note',paused?(s.quick?", "     put('note',!paused&&waited?'Time ran out! If it runs out again, the round ends.':paused?(s.quick?")
    patch("'You waited twice. Try a round without a timer.'", "'Time ran out twice. Try a round without a timer.'")
    # A round that ran out before a single hit has no hits to look back at. It offers a fresh go instead.
    patch("function inspectTarget(){\n const phase=s.targetRound?.phase;\n",
          "function inspectTarget(){\n const phase=s.targetRound?.phase;\n"
          " if(phase==='over'&&!s.targetRound.hits.length)return say('Time ran out before you hit a light. Nia says, “Have another go!”',[\n"
          "   ['Try again',()=>{s.targetRound=null;targetHost=null;openWall()},true],leave]);\n")
    return html

"""Voltara's morning report: three lines. Marc approved the words on 1 January 2027.

The plan table says the tower is full at 2,000. The report asked how much the tower "should hold", and the right answer can be more than 2,000,
so a child who typed 2,000 heard that the tower should hold more. Now it asks for the sum. The numbers and the answers are the same.
"""

def apply(html):
    for before, after in (
        ("How much energy should the tower hold this morning?", "How much energy is that altogether?"),
        ("} than the tower should hold.`", "} than all of it together.`"),
        ("The tower should hold ${num(w.expected)}. But it holds only ${num(got)}.", "That makes ${num(w.expected)}. But the tower log counted only ${num(got)}."),
    ):
        assert html.count(before) == 1, (html.count(before), before)
        html = html.replace(before, after)
    return html

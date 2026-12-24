"""Say plainly that Sal's island is on another planet. Marc agreed these words on 24 December."""

WORDS = (
    ("Explorers need fresh ideas. You might spot something the grown-ups missed. What would you ask Sal about this photo?",
     "Sal just came back from another planet! Could people live there one day? Look at Sal’s photo. What would you ask?"),
    ("'Sal says, “I took another photo from the shore. It’s beside my jar in the Observatory.”'",
     "'Sal says, “Something green is growing on that hill! I took a closer photo. It’s beside my jar in the Observatory.”'"),
    ("'Sal says, “I brought back some water. Look for my jar in the Observatory.”'",
     "'Sal says, “I brought some of that water home! There’s something strange in it. Look for my jar in the Observatory.”'"),
    ("The photo is on its side. Leo wrote “Trees?” on the back.",
     "This photo is from another planet! It’s on its side. Leo wrote “Trees?” on the back."),
    ("From high above, the island looks like a bent finger. What could that green patch be?",
     "You’re looking down at an island on another planet. See the green patch on the hill? Is something growing there?"),
    ("“That green patch looked like a forest to me. I wish I could see it from the shore.”",
     "“If those are trees, things can grow on that planet. Maybe we could grow food there, too!”"),
    ("say(s.aerial?'It’s the same bent island! What can you see on the hill from the shore?':'Sal took both photos of the same island. What can you see better from the shore?',",
     "say('Sal stood on this shore, on another planet! Look up at the hill. What’s growing there?',"),
    ("Yes! I sat under one to dry my socks. Look up the hill in my photo.",
     "Yes! Real trees, on another planet! I sat under one to dry my socks."),
)


def apply(html: str) -> str:
    for old, new in WORDS:
        assert html.count(old) == 1, (html.count(old), old[:60])
        html = html.replace(old, new, 1)
    return html

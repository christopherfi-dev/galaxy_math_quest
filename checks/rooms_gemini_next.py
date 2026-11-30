"""Write the next Gemini batches for Stardust (painted rooms thread, 30 November 2026).
Run from the repo root:  python3 -I checks/rooms_gemini_next.py
Writes proposals/GMQ_Gemini_Batches_Next_v1_2026-11-30.md. The cadet boxes are copied word for word from the walk boxes A, B and C
in GMQ_Painted_Rooms_Cadet_Alive_v1_2026-11-30.md (section 9), with one sentence added (FLAGS) before "No shadows". The props boxes
are new [Proposal]; their list is PROPS below. checks/rooms_gemini_next_test.py reads the written file and proves it."""
import re

SRC = 'proposals/GMQ_Painted_Rooms_Cadet_Alive_v1_2026-11-30.md'
OUT = 'proposals/GMQ_Gemini_Batches_Next_v1_2026-11-30.md'
FLAGS = 'No flags, no country patches, no badges with words: plain orange shoulder patches.'
# the file Marc attaches for each cadet (the cadets are named by their place in C1; the sheets' own numbers do not all match)
SHEET = {2: 'CV2', 3: 'CV3', 4: 'CV3_first_C1place4', 5: 'CV4', 6: 'CV6', 7: 'CV7', 8: 'CV8'}
LOOK = {2: 'the girl with braids', 3: 'the boy with straight black hair', 4: 'the girl with red hair and freckles', 5: 'the boy with curly brown hair and blue gloves',
        6: 'the girl with curly hair', 7: 'the blond boy', 8: 'the girl with her hair in two puffs'}
WAY = {'A': ('R', 'walking to the right (left is the same picture, mirrored)'), 'B': ('F', 'walking towards you'), 'C': ('B', 'walking away')}

def attach(n): return '%s_for_gemini_cadet_%d.png' % (SHEET[n], n)

def boxes():
    t = open(SRC).read(); out = {}
    for k in 'ABC':
        m = re.search(r'\*\*Box %s\*\*[^\n]*\n```\n(.*?)\n```' % k, t, re.S); out[k] = m.group(1)
    return out

def with_flags(b):
    assert b.count(' No shadows on the background.') == 1
    return b.replace(' No shadows on the background.', ' ' + FLAGS + ' No shadows on the background.')

SHEET_RULES = 'Spread out and not touching, nothing cut off by the edge, every thing about the same size on the page. No shadows on the background. No text, letters or numbers.'
PROPS = [
  ('C8', "the birthday hunt (part 2)", [
    ("the left half of the star map", "under Ravi's mattress"), ("the right half of the star map", "behind the Galley's loose wall panel"),
    ("the Chief's diary, open", "the Observatory; the game writes her two lines"), ("Ravi's notebook, open", "under the Sick Bay bed; the game writes the plan and clue 1"),
    ("the beeper with its tag", "under the Hangar floor; the game writes \"Last clue: ask Mop.\""), ("three wrapped presents", "the stowaway nook"),
    ("the birthday card, closed", "the stowaway nook; the game writes \"Happy birthday, Nok!\""), ("Ravi's recorder", "the stowaway nook, then the radio")],
   "draw these things separately: the left half of a hand-drawn star chart on old paper, its right edge torn in a zigzag, with dots for stars joined by thin lines and small blank label boxes; the right half of the same star chart, its left edge torn in the matching zigzag, so the two halves fit together; a small notebook with a dark green cover, lying open, both pages blank with faint lines; a small notebook with an orange cover, lying open, both pages blank with faint lines; a small round beeper with one tiny light, with a blank paper tag tied to it on a string; three wrapped presents of different sizes, in three different wrapping papers with ribbons, each its own thing; a closed birthday card, its front blank; a small handheld voice recorder with a short cable and plug"),
  ('C9', "Mop's trail, the cook's tin and the hatch (parts 2 and 3)", [
    ("Mop's charging cable", "the Power Room floor"), ("a light switch, up", "the Living Quarters and the Hangar (C: a child switches the room dark)"),
    ("the same light switch, down", "the same"), ("the duty wheel", "behind the Entry Hall's right-hand frame; the game writes the names and the chores"),
    ("the floor hatch's lid, open", "the Hangar's stowaway nook, once Mop bumps the catch")],
   "draw these things separately: a coiled black charging cable with a round plug at one end; a small square light switch plate on a wall, its switch up; the same light switch plate with its switch down; a round cardboard chore wheel with eight blank segments and a pointer in the middle, pinned to a small board; a small square metal floor hatch lid with a grille, standing open on its hinge, seen from the front and a little above"),
]

def main():
    B = boxes(); L = []
    w = L.append
    w('# Stardust in Gemini: the next batches')
    w('')
    w('**Date:** 30 November 2026. **From:** the painted rooms thread. **For:** Marc, to run in Google Gemini while the Stardust build goes on.')
    w('**Made by** `checks/rooms_gemini_next.py`. The cadet boxes are copied word for word from boxes A, B and C (`GMQ_Painted_Rooms_Cadet_Alive_v1_2026-11-30.md`, section 9), with one sentence added about flags. `checks/rooms_gemini_next_test.py` proves it: it reads this file and finds each box in the source, the right attachment for each cadet, and the order.')
    w('')
    w('---')
    w('')
    w('## 0. How to run them')
    w('')
    w('- **Use the OLD Gemini chat,** the Stardust one, where you made the eight cadets. Not the Chronosia chat.')
    w('- **One box, one message.** Copy one grey box, attach what it says, and send.')
    w('- **Each cadet attaches its own sheet,** so the cadets go one at a time. (Gemini gives every attachment to every picture in a message, so mixing cadets in one message could mix their faces.)')
    w('- **Attach the `_for_gemini` file,** not the first sheet. It is the same sheet at full size, with every shoulder flag already painted over as a plain orange star badge, so Gemini has no flag to copy. They are in `proposals/pictures_stardust_2026-11-28/batch3/` (made by `checks/rooms_cv_for_gemini.py`).')
    w('- **Download each picture on its own,** with the download button on that picture. That keeps it full size (2730 × 1536).')
    w('- **Name each picture as the box says,** for example `CW2-R.png`. Zip them and put the zip in your Drive folder **"Galaxy Math Quest / Gemini images"**, as before.')
    w('- **If one fails,** write: "Try again. Keep everything, but ..." and say what to change. Two tries are enough. If box B or C still fails, that cadet keeps the cut-out legs for that direction; they read well from the front and back.')
    w('- **Hot pink instead of magenta is fine:** the tools take the colour from the corners.')
    w('')
    w('**Check each walk sheet for:**')
    w('- four steps of the same child, the same size, feet on one line;')
    w('- no flag or writing on the shoulders;')
    w('- from the side: nothing one-sided (a name patch, a side parting), because walking left is the mirror.')
    w('')
    w('## 1. The order')
    w('')
    w('1. **All the A boxes first** (cadets 2 to 8 walking to the right). The side walk matters most: it is where the cut-out legs look worst. 7 pictures, about 15 minutes.')
    w('2. **Then all the B boxes** (walking towards you). 7 pictures, about 15 minutes.')
    w('3. **Then all the C boxes** (walking away). 7 pictures, about 15 minutes.')
    w('4. **Then the two props sheets** (C8, C9). 2 pictures, about 5 minutes.')
    w('')
    w('**Count:** 21 cadet pictures and 2 sheets, 23 in all, about 50 minutes. Cadet 1 already has its three (CW1-R, CW1-F, CW1-B).')
    w('')
    w('**Which file for which cadet** (the cadets are numbered by their place in C1, the row of eight; three sheets have other numbers):')
    w('')
    w('| Cadet | Who | Attach |')
    w('|---|---|---|')
    for n in SHEET: w('| %d | %s | `%s` |' % (n, LOOK[n], attach(n)))
    w('')
    step = 0
    for k in 'ABC':
        code, what = WAY[k]
        w('## %d. Box %s: %s' % ('ABC'.index(k) + 2, k, what))
        w('')
        for n in SHEET:
            step += 1
            w('### Step %d. Cadet %d, box %s' % (step, n, k))
            w('')
            w('**Attach:** `%s`.  **Save as:** `CW%d-%s.png`.' % (attach(n), n, code))
            w('')
            w('<!-- step %d; cadet %d; box %s; attach %s; save CW%d-%s -->' % (step, n, k, attach(n), n, code))
            w('```'); w(with_flags(B[k])); w('```'); w('')
    w('## 5. The Stardust things still missing (parts 2 and 3)')
    w('')
    w('I went through every link of the five trails and every other secret (`GMQ_Stardust_Story_Scope_v1_2026-11-28.md`, sections 5a to 5c) and the cut-outs that are already made. These are the things a child finds, carries or changes that have **no picture yet**. Everything with words on it is **blank**: the game writes the words, so each child can read them and nothing has to be redrawn to change a line.')
    w('')
    w('**Already made, and used:** the key card, the battery, the snack tin, the book (batch 1); the awake robot (C2); the first-aid box, cocoa, folded map (it can be the station plan), stick and closed notebook (C3b); the badge, sticky note, folded sheet and printer strip (C6: the notes from Teo, Ada and Ravi, the pilot\'s note and the snack tin note are folded sheets and sticky notes, so they need nothing new); the crew photo (C7); the plants and the sprout (C5).')
    w('')
    w('**Attach for both sheets:** your sheet of six things on magenta (picture 5), as for C3b and C6.')
    w('')
    for code, title, items, words in PROPS:
        step += 1
        w('### Step %d. %s: %s (one picture, about 2 minutes)' % (step, code, title))
        w('')
        w('| Thing | Where the game uses it |'); w('|---|---|')
        for a, b in items: w('| %s | %s |' % (a, b))
        w('')
        w('**Attach:** your sheet of six things on magenta (picture 5).  **Save as:** `%s.png`.' % code)
        w('')
        w('<!-- step %d; props %s -->' % (step, code))
        w('```'); w('In the same drawing style, on the same plain, flat, bright magenta background, ' + words + '. ' + SHEET_RULES); w('```'); w('')
        w('*Check:* every thing separate; all paper blank.' + (' The two map halves fit at the torn edge.' if code == 'C8' else ' The two switches are the same plate.'))
        w('')
    w('**The crew\'s three cards need no picture** [Source: the cards thread, 30 November]. Teo\'s, Ada\'s and Ravi\'s cards are drawn as GMQ card **backs**, which the cards page already draws. The crew\'s cards go back to the crew and never enter the child\'s book (your Stardust pick 6), and no card\'s face shows before a child earns it. Whose card is whose comes from the notes and the seat at the table.')
    w('')
    w('**Not on these sheets, on purpose:**')
    w('- the swinging picture frame in the Entry Hall: the game can hide the painted frame and show the duty wheel behind it;')
    w('- the scoreboard and the signal\'s bar graph: the game draws them (numbers are never painted);')
    w('- the bike films: those are the story\'s, not pictures.')
    w('')
    w('## 6. What next: the KIS Station in the painted style (no prompts yet)')
    w('')
    w('You asked whether to redo the KIS Station in the painted style. Here is what it would take. **Your call.**')
    w('')
    w('- **The places** [Source: the world map]: the Arrival Dock, five bays (Engine Core, Navigation, Shield, Weapons, Power), the Launch Bay and the Heart of the Learning Station. **8 rooms.**')
    w('- **One picture a room.** The KIS Station has no power cut in its story, so it needs no dark and lit pairs. The Launch Bay may want a second picture with its doors open (as the Hangar has). **8 or 9 pictures, about 20 minutes in Gemini,** plus about 5 minutes of redos.')
    w('- **It should not look like Tally Station.** Both are space stations in the same style. [Proposal] Give the KIS Station its own colours (for example white and teal, a newer school station) so a child always knows which one they are on.')
    w('- **Which first** [Proposal]: the Arrival Dock (every child starts there) and the Engine Core Bay (tasks 1-1 to 1-3, the first repairs). Then play them on the test page before making the rest.')
    w('- **My side:** a walk map for each room, about 30 minutes each (about 4 hours for 8), and the tasks\' pictures stay the game\'s own (the picture shows the task).')
    w('- **What could make it not worth it:** the 15 station tasks already work, and the class knows the station as it is. Changing its look mid-year could confuse some children. One way to check: show the class the first two painted rooms and ask.')
    w('')
    open(OUT, 'w').write('\n'.join(L))
    print('written', OUT, '| steps:', step)

if __name__ == '__main__': main()

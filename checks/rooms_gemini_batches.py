"""Write the Gemini batches document (painted rooms thread, 29 November 2026).
Run from the repo root:  python3 -I checks/rooms_gemini_batches.py
Then check it:          python3 -I checks/rooms_gemini_batches_test.py

It reads the Chronosia prompt book as Marc has it (the .md file), takes every box from it word for word,
and groups the pictures still to make into Gemini batches. Nothing in a box is typed here, except:
  - the short wrapper that asks Gemini for several pictures (marked [Proposal]);
  - KX7 and KX8, new sheets this thread proposes (marked [Proposal]; they are not in the book yet).
Writes proposals/GMQ_Gemini_Batches_v1_2026-11-29.md."""
import re

OUT = 'proposals/GMQ_Gemini_Batches_v1_2026-11-29.md'
CHRONO = 'proposals/GMQ_Chronosia_Prompts_v1_2026-11-29.md'
MIN_EACH = 2  # minutes a picture: about 1 for Gemini [Source: Marc's tests] + about 1 to look and save [Proposal]
MAX_BATCH = 7  # Marc's Stardust batch 1 was 7 pictures, all kept [Source]


def blocks_after(path):
    """Every code block in a book, with the header line nearest above it (the bold line or numbered line)."""
    lines = open(path).read().split('\n')
    out, i = [], 0
    while i < len(lines):
        if lines[i].strip() == '```':
            j = i + 1
            while lines[j].strip() != '```':
                j += 1
            k = i - 1
            while k >= 0 and not (lines[k].startswith('**') or re.match(r'^\d+\. \*\*', lines[k])):
                k -= 1
            out.append((lines[k] if k >= 0 else '', '\n'.join(lines[i + 1:j])))
            i = j + 1
        else:
            i += 1
    return out


CB = blocks_after(CHRONO)


def one(found, what):
    if len(found) != 1:
        raise SystemExit(f'{what}: found {len(found)} boxes, wanted 1')
    return found[0]


# ---- Chronosia: find a code's box and its attachments in the book -------------------------------------------------
def chrono(code):
    base = code[:3]
    def fits(h):
        if not h.startswith(f'**{base} '):
            return False
        if code.endswith('e'):
            return ', evening.**' in h
        if code.endswith('r'):
            return 'try again' in h
        return ', evening.**' not in h and 'try again' not in h
    h, text = one([(h, t) for h, t in CB if fits(h)], code)
    att = re.search(r'Attach (.+?)(?: only(?: \(it is the picture to change\))?)?\. Save as', h).group(1)
    name = re.match(r'\*\*' + base + r' ([^*]+?)(?:\.|, evening\.|: try again[^*]*)?\*\*', h)
    return dict(code=code, text=text, attach=att, name=(name.group(1) if name else base), header=h)


# ---- KX7: a new small sheet [Proposal], in the same words as the book's sheets ---------------------------------------
SHEET_HEAD = one([t for h, t in CB if h.startswith('**KX6 ')], 'KX6').split(' on a plain, flat, bright magenta background, ')[0]
KX7_WHAT = ("draw these things separately: a coil of rope with a small iron hook tied to one end; the same rope thrown out "
            "straight, with the hook flying at its end; a small, old, round metal time capsule with a tight lid and a carrying "
            "handle, a little dented; a brass pendulum, a long thin rod with a round shiny weight at the bottom, hanging straight.")
KX7 = dict(code='KX7', name='the hook, the capsule and the pendulum [Proposal]', attach='the Docking Bay and `CT1_new_chat`',
           text=(SHEET_HEAD + " on a plain, flat, bright magenta background, " + KX7_WHAT +
                 " Spread out and not touching. No shadows on the background. No text, letters or numbers."))

# ---- KX8: plants and rocks the game places at each screen's sides and front corners [Proposal, 30 November] ------------
# Marc, 29 November: "certain items like trees ... that you could move around to different places ... different styles of trees."
# Nothing here may look like a find (no fruit, holes, nests, doors, faces, rings or flat marked faces): those are taps elsewhere.
KX8_WHAT = ("draw twelve plants and rocks for the outdoor screens, each one whole and standing upright on its own flat base, seen "
            "from the front and a little above like the attached Landing Field. Along the top half, in a row, six trees, each as "
            "tall as the top half: a tall, slim, dark green tree shaped like a candle flame; a wide tree with a flat top like an "
            "open umbrella, on a thin, bent trunk; a weeping tree with long pale green branches hanging down like a curtain; a "
            "round tree covered in rose-pink blossom; a tree with golden autumn leaves; an old tree whose trunk twists round and "
            "round like a spring, with a small crown of lilac leaves. Along the bottom half, in a row, six small things, each as "
            "tall as the bottom half: a round bush with small peach flowers; a clump of tall reeds and grasses; two round mossy "
            "boulders side by side; a low patch of wildflowers in mint, lilac and peach; a low clump of curling ferns; a round "
            "stone tub of flowers. No fruit, no holes, no nests, no doors, no faces and no marks on any of them.")
KX8 = dict(code='KX8', name='trees, bushes, rocks and flowers [Proposal]', attach='the Docking Bay and `CT1_new_chat`',
           text=(SHEET_HEAD + " on a plain, flat, bright magenta background, " + KX8_WHAT +
                 " Spread out and not touching. No shadows on the background. No text, letters or numbers."))
NEW_SHEETS = {'KX7': KX7, 'KX8': KX8}

# ---- the plan: steps in order. A step is one Gemini message: one picture, or a batch of several. --------------------
# kind: 'redo' or 'evening' or 'lit' pictures depend on another picture, so they always go alone.
C = 'Chronosia (the new chat)'
PLAN = [
  # (chat, title, codes, why, source tag)
  (C, 'The Cave Mouth redo (holding up the test page)', ['KD3r'], 'it changes one picture, so it goes alone', '[Source: prompt book, sitting 1]'),
  (C, 'Optional: the Tower Square redo', ['KB2r'], 'optional; CT2 already works. My pick: skip it', '[Source: prompt book; the skip is my Proposal]'),
  (C, 'The main road and the middle row', ['KA2', 'KB4', 'KB1', 'KB3', 'KN2'], 'outdoor screens, the same two attachments', '[Proposal: the grouping]'),
  (C, 'Inside places', ['KP1', 'KP2', 'KP3', 'KP5', 'KP6', 'KP7'], 'inside, the Docking Bay only', '[Proposal: the grouping]'),
  (C, 'People', ['KQ1', 'KQ2', 'KQ3', 'KQ4'], 'cut-outs on magenta, kept apart from scenes', '[Proposal: the grouping]'),
  (C, 'The top row, the grove and the tower-top view', ['KA1', 'KA3', 'KA4', 'KN3', 'KP4', 'KP8'], 'outdoor scenes, the same two attachments', '[Proposal: the grouping]'),
  (C, 'The river', ['KC1', 'KC2', 'KC3', 'KC4', 'KN1', 'KD1', 'KD4'], 'the river screens together, so the water matches', '[Proposal: the grouping]'),
  (C, 'Creatures and things', ['KX1', 'KX2', 'KX3', 'KX4', 'KX5', 'KX6'], 'cut-outs on magenta', '[Proposal: the grouping]'),
  (C, 'New, if Marc agrees: the hook, the capsule and the pendulum', ['KX7'], 'not in the book yet (section 4)', '[Proposal: new sheet]'),
  (C, 'New, if Marc agrees: trees, bushes, rocks and flowers', ['KX8'], 'not in the book yet (section 4); one sheet of twelve, so the trees get the top half', '[Proposal: new sheet, 30 November]'),
  (C, 'Evening: the Landing Field', ['KD2e'], 'an evening copy attaches its own daytime picture', '[Source: prompt book]'),
  (C, 'Evening: Tower Square', ['KB2e'], 'if you skipped KB2r, its daytime picture is `CT2_new_chat`, which you keep as KB2', '[Source: prompt book]'),
  (C, 'Evening: the Hollow Tree', ['KB1e'], 'after KB1 is saved', '[Source: prompt book]'),
  (C, 'Evening: the Council Hall', ['KB4e'], 'after KB4 is saved', '[Source: prompt book]'),
  (C, 'Evening: Tick Lane', ['KN2e'], 'after KN2 is saved', '[Source: prompt book]'),
  (C, 'Evening: the tower-top view', ['KP8e'], 'after KP8 is saved', '[Source: prompt book]'),
]


def item(code):
    if code in NEW_SHEETS:
        return NEW_SHEETS[code]
    return chrono(code)


def box(t):
    return '```\n' + t + '\n```\n'


def wrapper(items):
    n = len(items)
    head = (f"Please make {n} separate pictures, one after another, in this order. Each one is its own picture: never put two "
            f"in one picture. Use the attached pictures for every one of them. Above each picture, in the chat and not in the "
            f"picture, write its code.")
    parts = [head]
    for k, it in enumerate(items, 1):
        parts.append(f"Picture {k} of {n} ({it['code']}):\n{it['text']}")
    return '\n\n'.join(parts)


lines = []
A = lines.append
A('# Chronosia in Gemini, in batches\n')
A('**Date:** 29 November 2026. **From:** the painted rooms thread. **For:** Marc, to run in Google Gemini.')
A('**Made by** `checks/rooms_gemini_batches.py`. It copies all 42 boxes word for word from the Chronosia prompt book '
  '(`GMQ_Chronosia_Prompts_v1_2026-11-29.md`) and arranges them into Gemini batches. '
  '`checks/rooms_gemini_batches_test.py` proves it: it reads this file and the book and finds every box in the book. '
  'The book stays the place for what each picture is for. This file only says how to send them. Stardust is not in it: '
  'its own prompt book (section 6d) lists what is still to make.\n')
A('---\n')

total_c = sum(len(p[2]) for p in PLAN if p[0] == C and p[2] not in (['KX7'], ['KX8']))
A("## Marc's calls (each with my pick; 6 is new on 30 November)\n")
A('1. **The Tower Square redo (KB2r).** CT2 already works. *My pick: skip it.* Running it costs 2 minutes, and its evening copy then waits for it.')
A('2. **More evening copies.** Today: six (the Landing Field, Tower Square, the Hollow Tree, the Council Hall, Tick Lane and the '
  'tower-top view). The other screens get the game\'s dusk tint. Every screen would add 13 pictures (about 26 minutes), one at a time. '
  '*My pick: keep six.* The tint is enough for screens a child walks through; the six are where the evening is the story.')
A('3. **A new small sheet, KX7** (a rope with a hook, Sara\'s time capsule, a pendulum). The game uses all three, '
  'and no sheet has them (section 4). *My pick: make it* (one picture, 2 minutes).')
A(f'4. **Batch size.** *My pick: at most {MAX_BATCH} pictures a message.* Your Stardust batch 1 was 7, and all 7 were kept. '
  'If Gemini starts to join pictures or drift, go down to 4.')
A('5. **What Chronosians look like** (KQ1 to KQ4 carry it: "friendly grown-ups of many shapes and skin colours, some with one eye '
  'and some with three ..."). It is my [Proposal]. *My pick: as written.* Change it before the people batch if you want another look.')
A('6. **A plants-and-rocks sheet, KX8** (six trees, six small things), so the game can give each outdoor screen its own trees '
  'at the sides and front corners, some swaying (your words of 29 November). *My pick: make it* (one picture, 2 minutes; '
  'twice if Gemini crowds the twelve). The game\'s side of it is on the test page with stand-in shapes.\n')

A('## 0. How a batch works\n')
A('- **One Gemini message asks for several pictures.** Copy one grey box, attach what it says, and send. Gemini makes the pictures one after another.')
A('- **The attachments go with every picture in the message.** So a batch holds only pictures that need the same attachments.')
A('- **Download each picture on its own,** with the download button on that picture. That keeps it full size (2730 × 1536). '
  '"Download all" makes them smaller (1344 × 756) [Source: found by the main thread, 28 November; prompt book 6c].')
A('- **Name each picture by its code,** for example `KA2.png`, `KB1-evening.png`. In a batch, Gemini writes the code above each picture.')
A('- **Zip them yourself,** and put the zip in your Drive folder **"Galaxy Math Quest / Gemini images"**.')
A('- **Use the NEW chat,** where you made CT1, CT2 and CT3 (its outlines are nearest the station\'s). Do not mix Chronosia into the Stardust chat.')
A('- **If one picture in a batch fails,** redo only that code, alone, with the same attachments. Find its own box in its prompt book '
  '(search for the code), or copy its "Picture k" part from the batch box. Do not redo the whole batch.')
A('- **If Gemini makes fewer pictures than asked,** or puts two in one, write: "Now make pictures 4 to 6, each on its own." '
  '(with the numbers it missed).\n')

A('## 1. The batch rules\n')
A('- **Nothing in a batch depends on another picture in the same batch.** Each picture needs only the attached pictures.')
A('- **An evening copy waits for its daytime picture.** It attaches that picture, so it can only be made once the daytime one is saved and checked.')
A('- **Redos and evening copies go one at a time.** Each attaches only the picture being changed, and each needs a different one. '
  'Gemini could be given several attachments with "picture 1 goes with box 1", but if it mixes them up it redraws the wrong room, '
  'and that is hard to see at a glance. One at a time costs only the pasting. *I chose one at a time for that reason* [Proposal].')
A(f'- **At most {MAX_BATCH} pictures a batch** [Source: your batch 1 of 7, all kept]. Most batches here are 4 to 7.')
A('- **Magenta sheets and scenes are in different batches,** even when they attach the same pictures, so a sheet does not '
  'pick up a sky, or a scene a magenta floor [Proposal].')
A('- **Each grey box is complete.** A batch box starts with one short request (my [Proposal]); after it, each picture\'s words are '
  'exactly its box in the prompt book.\n')

# ---- the order ----
A('## 2. The order\n')
A('1. **KD3 first:** the Cave Mouth redo. It is holding up the test page (Cave Mouth joins east of the Landing Field). '
  'KB2 next only if you choose to run it (call 1).')
A('2. **Then the rest of Chronosia,** in the new chat: the main road first, then the inside places and the people, then the rest '
  'of the valley, then the creatures and things. **The evening copies last,** each after its daytime picture.')
A(f'3. **Count:** {total_c} pictures, the book\'s 42 (41 without KB2r), plus KX7 and KX8 if you agree. Each appears once (the check proves it).\n')

step = 0
minutes = 0
rows = []
for chat in (C,):
    A(f'## 3. The steps, in order\n')
    A('**Attach for outdoor pictures and magenta sheets:** the dark Docking Bay and `CT1_new_chat`. **For inside places:** '
      'the Docking Bay only. **For a redo or an evening copy:** only the picture being changed. (Each step says which.)\n')
    for ch, title, codes, why, tag in PLAN:
        if ch != chat:
            continue
        step += 1
        items = [item(c) for c in codes]
        atts = {it['attach'] for it in items}
        if len(atts) != 1:
            raise SystemExit(f'step {step}: attachments differ: {atts}')
        if len(items) > MAX_BATCH:
            raise SystemExit(f'step {step}: {len(items)} pictures')
        n = len(items)
        minutes += MIN_EACH * n
        kind = 'one picture' if n == 1 else f'a batch of {n}'
        A(f'### Step {step}. {title} ({kind}, about {MIN_EACH * n} minutes)\n')
        A(f'**Attach:** {items[0]["attach"]}.  **Save as:** ' + ', '.join(f'`{c[:3]}-evening.png`' if c.endswith('e') and c[0] == 'K'
          else f'`{c[:3]}.png`' if c.endswith('r') and c[0] == 'K' else f'`{c}.png`' for c in codes) + '.')
        A(f'*Why this way:* {why}. {tag}\n')
        A(f'<!-- step {step}; book: {"chronosia" if chat == C else "stardust"}; codes: {" ".join(codes)} -->')
        A(box(items[0]['text'] if n == 1 else wrapper(items)))
        if n > 1:
            A('*In this batch:* ' + '; '.join(f"{it['code']} {it['name']}" for it in items) + '.\n')
        rows.append((step, codes, chat, items[0]['attach'], MIN_EACH * n, minutes, tag))

A('## 4. The props, checked for gaps\n')
A('I went through every moving or living thing in the life table (`GMQ_Chronosia_Painted_v1_2026-11-29.md`, section 9) '
  'and every thing a child takes, uses or gives in the story (`GMQ_Chronosia_Story_v1_2026-11-23.md`, sections 2c and 2d). Each needs a cut-out on magenta, so the game can move it, hand it over or change it.\n')
A('**Chronosia: things that move or live**\n')
A('| Thing | Cut-out | Where the game uses it |\n|---|---|---|')
for r in [
  ('A bird (sometimes flying backwards)', 'KX3 (wings up, wings down)', 'the sky of every screen'),
  ('Striped clouds', 'KX3', 'the sky of every screen'),
  ('Leaves that fall upwards', 'KX3', 'under the side trees'),
  ('A pendulum', '**none: gap** → KX7', 'the wall clock above the Landing Field door; the great clock in Tower Square'),
  ('The far Temporal Tortoise', 'KX1 (side views, drawn small)', 'the far hills'),
  ('Time wisps', 'none needed: the game draws them [Built]', 'the walking ground'),
  ('Fish that jump', 'KX3', 'the Rapids (KN1)'),
  ('The tortoise, her eggs, the hatchlings', 'KX1', 'Tortoise Grove (KP4)'),
  ('The Clockwork Cougar', 'KX2', 'Cougar Rock, then the portal by night'),
  ('The cat and the digger', 'KX4', 'Tick Lane; the burrow'),
  ('The Keeper, the Watcher, the Council, the runners, the climber, the family, the baker, the children', 'KQ1 to KQ4',
   'the tower, the Quake Station, the Council Hall, Mountain Foot, the Hollow Tree, Tick Lane')]:
    A(f'| {r[0]} | {r[1]} | {r[2]} |')
A('')
A('**Chronosia: things to take, use or give**\n')
A('| Thing | Cut-out | Where the game uses it |\n|---|---|---|')
for r in [
  ('Warm stones', 'KX5', 'Cougar Rock → the tortoise\'s nest'),
  ('The bottle and the Clockmaker\'s note', 'KX5', 'the slow pond → the bag'),
  ('The boat and the tin box', 'KX6, KX5', 'the river; Tin Box Bank (KC3)'),
  ('The guard key', 'KX5 (the gear-shaped key)', 'the tin box → the cougar'),
  ('The broken lantern, then mended', 'KX5 (both)', 'the cave mouth → Nomad Hollow → the cave'),
  ('The glow stone', 'KX5', 'inside the lantern'),
  ('The Long Spring', 'KX5 (the coiled spring)', 'the workbench → the ship'),
  ('Sara\'s old map', 'KX6', 'Sara → the bag'),
  ('TimeTweak fruit', 'KX5', 'the tree by the White Arch → the bag'),
  ('The baker\'s loaf', 'KX5; KQ4 holds one', 'Tick Lane → the Hollow Tree'),
  ('**The hook** that catches the boat (Task 16)', '**none: gap** → KX7 (coiled, and thrown)', 'the Ring of Stones (KD4)'),
  ('**Sara\'s time capsule**', '**none: gap** → KX7', 'the mountain top → Sara, at the Council Hall')]:
    A(f'| {r[0]} | {r[1]} | {r[2]} |')
A('')
A('**Left out, and why:** soft sand comes from Xylophora, so it belongs to that planet\'s pictures. The Engine Core is the ship\'s part, '
  'drawn with the ship. Things that stay where they are (the sundial, the count stone, the boards, the eight small clocks, the gear door) '
  'are painted blank in their screen, and the game draws what a child reads on them.\n')
A('**Chronosia plants and rocks: KX8** [Proposal, 30 November; changed from "no sheet" on 29 November]. Marc asked for screens '
  'that do not all look the same, with "different styles of trees" that "you could move around" [Source: Marc, 29 November]. '
  'Measured on 30 November: 14 of the 17 outdoor screens made so far carry the same side trees as CT1. KX8 gives the game six '
  'trees and six small things (bushes, reeds, boulders, flowers, ferns, a flower tub) to stand at each screen\'s sides and '
  'front corners, a different set on each screen, some swaying. Nothing on it may look like a thing to tap (no fruit, holes, '
  'nests, doors or faces). The plan: `GMQ_Chronosia_Painted_v1_2026-11-29.md`, its note of 30 November.\n')
A('**KX7, the new sheet** [Proposal]. Its words are the book\'s sheet style, word for word, with only the list of things new. '
  'It is in step ' + str(next(r[0] for r in rows if r[1] == ['KX7'])) + '. *Check:* the same rope in both; no words or numbers on the capsule.\n')
A('**KX8, the second new sheet** [Proposal]. The same sheet words, with only the list new. It is in step ' +
  str(next(r[0] for r in rows if r[1] == ['KX8'])) + '. *Check:* six trees along the top, six small things along the bottom; '
  'every piece whole, upright, on a flat base, not touching; no fruit, holes, nests, doors or faces. '
  '*If Gemini crowds the twelve,* make it twice: the six trees alone, then the six small things alone.\n')

A('## 5. The whole plan in one table\n')
A('| Step | Codes | Chat | Attach | Minutes | Running total | From |\n|---|---|---|---|---|---|---|')
for s, codes, chat, att, m, run, tag in rows:
    A(f"| {s} | {', '.join(codes)} | new | {att} | {m} | {run} | {tag} |")
n_all = sum(len(r[1]) for r in rows)
A(f'| **All** | **{n_all} pictures** in {len(rows)} messages | | | | **{minutes} minutes** | |\n')
A(f'Without the optional KB2r and the proposed KX7 and KX8: {n_all - 3} pictures, about {minutes - 3 * MIN_EACH} minutes. '
  'The minutes are my estimate: about 1 for Gemini a picture [Source: your tests], and about 1 to look and save [Proposal]. '
  'A batch may be quicker, since you wait once.\n')

A('## 6. What could prove this wrong\n')
A('- **Gemini may join a batch into one picture,** or draw fewer than asked. Watch the first batch (step 3). If it does, go down to 4 a batch, or one at a time.')
A('- **Gemini may drift within a long batch:** the seventh picture less like the Docking Bay than the first. Compare the last with the first of the river batch (step 7).')
A('- **The two attachments may not stay with every picture in a batch.** If the later pictures lose the outlines, attach again and ask for the rest.')
A('- **If you made any of these already,** skip them.\n')
open(OUT, 'w').write('\n'.join(lines))
print('wrote', OUT, n_all, 'pictures in', len(rows), 'messages,', minutes, 'minutes')

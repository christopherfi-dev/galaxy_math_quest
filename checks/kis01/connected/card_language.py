"""Display copy for the painted KIS card book and reward. Leave the battle page intact."""
import json


def _face(card):
    """Use the amounts from the actual operations, including mixed cards."""
    ops = card['ops']
    first = ops[0]
    kind, n = first['op'], first.get('n')
    if kind == 'atk_per_part':
        return f'Count the parts that still work. Add {n} to your attack for each one.'
    if kind == 'atk_double':
        return 'Double your ship’s attack points for this attack.'
    if kind == 'atk_round100':
        return 'Round your attack points up to the next hundred. Keep a number that already ends in 00.'
    if kind == 'spy':
        targets = first['parts']
        if targets == 5:
            return f'Every working part on the other ship takes {n} points of damage.'
        if targets == 1:
            return f'Choose one working part on the other ship. It takes {n} points of damage.'
        count = {2: 'two', 3: 'three'}[targets]
        unit = 'point' if n == 1 else 'points'
        return f'Choose {count} working parts on the other ship. Each takes {n} {unit} of damage.'
    if kind == 'round_up10':
        return 'Round each part’s HP up to a number ending in 0. If it ends in 0, leave it. Stop at full HP.'
    if kind == 'trap':
        return 'If the other ship fires with an attack card, you dodge and fire its shot back. Otherwise you don’t fire.'
    if kind == 'cloak':
        return (f'If the hit is {n} or more, dodge and add {first["add"]} to your attack. '
                f'If it’s under {n}, you don’t fire.')
    if kind == 'block_dodge':
        if card['rarity'] == 'common':
            return 'You dodge and still fire. Rare and epic attack cards can still hit you.'
        return 'Three ships fool your rival. You dodge and still fire. An epic attack card can still hit you.'
    if kind == 'block_per_card':
        return (f'Block {n} points of damage for each other card you hold. '
                'A broken shield gets that total in HP instead.')
    if kind == 'shield_per_card':
        return f'Add {n} HP to your shield for each other card you hold. This works even if your shield broke.'

    effects = []
    for effect in ops:
        kind, n = effect['op'], effect.get('n')
        if kind == 'block':
            effects.append(f'Block up to {n} points of damage. A broken shield gets {n} HP instead.')
        elif kind == 'shield_add':
            effects.append(f'Add {n} HP to your main shield, even if it broke.')
        elif kind == 'shield_rebuild':
            effects.append(f'Bring your main shield back to {n} HP, even if it broke.')
        elif len(ops) == 1:
            return card['text']
        elif kind == 'atk_add':
            effects.append(f'Add {n} to your attack.')
        elif kind == 'repair_one':
            effects.append(f'Repair {n} HP on one working part.')
        elif kind == 'repair_all':
            effects.append(f'Repair {n} HP on every working part.')
        elif kind == 'repair_full':
            effects.append('Bring every working part back to full HP.')
        else:
            raise ValueError(f'Check combined card {card["id"]}')
    return ' '.join(effects)


def _display_copy(html):
    # GMQCards.use reads the page embedded in GMQBattleOwn. Avoid changing
    # either copy of the catalogue or the text matched by the battle engine.
    page = json.JSONDecoder().raw_decode(html.split('/*PAGE-BEGIN*/', 1)[1])[0]
    raw = page.split('<script id="carddata" type="application/json">', 1)[1].split('</script>', 1)[0]
    cards = json.loads(raw)['cards']
    assert len(cards) == len({c['id'] for c in cards}) == 95
    return {c['id']: text for c in cards if (text := _face(c)) != c['text']}


def adapt(html: str) -> str:
    def once(old, new):
        nonlocal html
        assert html.count(old) == 1, old
        html = html.replace(old, new, 1)

    copy = json.dumps(_display_copy(html), ensure_ascii=False)
    once('function norm(c, hint) {', 'var kisCardText = ' + copy + ';\nfunction norm(c, hint) {')
    once('e.look = e.sym || e.type;', """if (g === 'battle' && kisCardText[e.id]) e.text = kisCardText[e.id];
  e.look = e.sym || e.type;""")

    # Short help beside the large face. Some repair cards restore a shield.
    once('A defence card. In a battle, it keeps your ship safe from an attack.',
         'In battle, a defence card can block damage or help your shield recover.')
    once('A dodge card. In a battle, the other ship’s attack misses you.',
         'In battle, a dodge card can make a shot miss you.')
    once('A repair card. In a battle, it fixes the parts of your ship.',
         'In battle, repair cards help keep your ship working.')
    once("type: TYPEW[e.look] || TYPEW[e.type] || ''",
         """type: (e.id === 'D29' ? 'In battle, rare and epic attack cards can still hit you when you dodge.' :
    TYPEW[e.look] || TYPEW[e.type] || '') + (/\\bHP\\b/.test(e.text) ? ' HP means health points.' : '')""")

    # The menu counts every record. Keep name and rarity hidden until the flip.
    once('Your cards: ${S.cards.length}', "Your cards · ${S.cards.length} in all${S.cards.length > 1 ? ', including copies' : ''}")
    once('Read each card, and see what it does.', 'In your book, tap a card to see what it does.')
    once('S.cards.map((c, i) => `<div class="card ${c.r}',
         """S.cards.map((c, i) => c.unseen ? '<div class="card"><span class="pic" aria-hidden="true">?</span><span class="n">New card waiting</span></div>' : `<div class="card ${c.r}""")

    # The reveal counts saved kinds, the book counts opened kinds. A waiting
    # duplicate can be the third or later copy, including a second Spy.
    once("return 'Cards found: ' + got + ' of ' + tot;",
         "return 'Different cards saved · ' + got + ' of ' + tot + (all.filter(function (c) { return c && c.unseen; }).length>1 ? ' (counts cards you haven’t opened yet)' : '');")
    once("<p>Cards found: ' + got + ' of ' + tot + '</p></div>",
         "<p>Different cards opened · ' + got + ' of ' + tot + '</p></div><p class=\"gmqc-none\">This book shows the full set. You can earn some of these cards at KIS.</p>")
    once('Still to find: ', 'Empty spaces · ')
    once('That card is not found yet. Tasks, secrets and quests give cards.',
         'This space is empty. Engine and Shield tasks earn cards. You can find cards as you explore too.')
    once('No cards yet. Finish a task to earn your first card.',
         'Finish an Engine or Shield task to earn your first card.')
    once("e2(nm + (n > 1 ? ', ' + n + ' of them' : ''))",
         "e2(nm + (n > 1 ? ', ' + n + ' copies' : '') + (isNew ? ', latest card' : ''))")
    once('class="gmqc-nw">New</b>', 'class="gmqc-nw">Latest</b>')
    once("'You have ' + n + ' of this card.'", "'You have ' + n + ' copies of this card.'")
    once("n > 1 ? 'A double!' : 'A new card!'", "n > 1 ? 'Another copy!' : 'A new card!'")
    once("'You already have this card. Now you have ' + n + '.'", "'You now have ' + n + ' copies.'")
    start = html.index('/* what a double is for:')
    end = html.index('/* the six cards of the game', start)
    once(html[start:end], """var spare = 'Your card book keeps every copy.';
var DUPW = { common: spare, rare: spare, epic: spare };
""")

    # Read complete sentences without changing the word count used by readWait.
    once("lab.textContent = 'Read…';", "lab.textContent = c.kind === 'show' ? 'Take a look…' : 'Read…';")
    once('<b>Read…</b></button><button class="btn quiet" type="button" id="gmqc-read">Read to me</button></div>\');\n  var add',
         '<b>Take a look…</b></button><button class="btn quiet" type="button" id="gmqc-read">Read to me</button></div>\');\n  var add')
    once('function bigView(c, o) {', r"""function readCard(view) {
  var parts = view.words.querySelectorAll('.gmqc-nm,.gmqc-kd,.gmqc-tx,.gmqc-ty,.gmqc-dup p');
  speak(Array.prototype.map.call(parts, function (p) {
    var line = p.textContent.trim().replace(/(^|\. )For /g, '$1You earned this card for ');
    return /[.!?]$/.test(line) ? line : line + '.';
  }).join(' '));
}
function bigView(c, o) {""")
    once("speak(v.text.replace(/^A new card! |^A double! /, ''));", "readCard(v);")
    once(r"speak(view.text.replace(/^My cards · \d+ of \d+ /, ''));", "readCard(view);")
    return html

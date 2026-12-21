"""Focused self-check. Pass the pinned Tally client and the new painted KIS guest."""
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright


def block(source, start, stop):
    begin = source.index(start)
    return source[begin:source.index(stop, begin)]


old, guest = [Path(path).read_text() for path in sys.argv[1:]]
for start, stop in [('window.GMQC_LIST =', '/* ===== GMQ CARDS: start'),
                    ('/* ===== GMQ BATTLE: start', '/* ===== GMQ BATTLE: end'),
                    ('/* DRAW-BEGIN:', '/* DRAW-END */'),
                    ('/* STARTER-BEGIN:', '/* STARTER-END */'),
                    ('function playIn(v, after)', 'function readWait(')]:
    assert block(old, start, stop) == block(guest, start, stop), start
print('Unchanged catalogue, battle, drawing, starter and reveal animation')

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page()
    page.set_content('<div id="stage" style="width:780px;height:520px;position:relative"></div>'
                     '<div id="desk"></div><div id="cards"></div>')
    page.add_script_tag(content=block(guest, 'window.GMQC_LIST =', '/* ===== GMQ CARDS: end'))
    page.add_script_tag(content=block(guest, '/* ===== GMQ BATTLE: start', '/* ===== GMQ BATTLE: end'))
    page.add_script_tag(content=block(guest, 'const CARD_ART =', 'function card(force, why)'))
    page.add_script_tag(content="""
    const game = GMQCards, raw = GMQBattleOwn.cardList(), $ = id=>document.getElementById(id);
    const S = {cards:[]}, esc = s=>s, CARDNAME = {}, cardsBook = ()=>{};
    let spoken = '', saves = 0;
    const host = {stage:()=>$('stage'), toy:h=>$('desk').innerHTML=h, closeToy:()=>$('desk').innerHTML='',
      save:()=>saves++, speak:text=>spoken=text, cards:()=>S.cards, calm:true, fast:true};
    const seen = (id, why)=>{ const c=game.record(id, why); delete c.unseen; return c; };
    game.use(raw);
    S.cards=raw.cards.map(c=>seen(c.id));
    game.book(host,S.cards);
    """)
    assert page.evaluate('JSON.stringify(raw.cards)===JSON.stringify(GMQC_LIST.cards)')
    assert page.evaluate("['common','rare','epic'].map(k=>game.pool(k).length)") == [45, 40, 10]
    assert page.locator('.gmqc-tile[data-o]').count() == 95
    stats = page.evaluate("""() => {
      let changed=0, edges=[];
      for (let c of raw.cards) {
        const shown=game.get(c.id), f=shown.face, info=game.info(c);
        let svg=document.querySelector('[data-o="'+raw.cards.indexOf(c)+'"] svg');
        if (['id','name','badge','type','rarity','sym'].some(k=>f[k]!==c[k])) throw Error(c.id);
        let lines=[...svg.querySelectorAll('.tx')];
        if (lines.map(l=>l.textContent).join(' ')!==info.what || !svg.getAttribute('aria-label').endsWith(info.what))
          throw Error(c.id+' face vs description');
        if (/HP/.test(info.what) && !info.type.includes('HP means health points')) throw Error(c.id+' units');
        changed+=Number(c.text!==info.what);
        for(let l of lines){let b=l.getBBox();if(b.x<10 || b.x+b.width>240 || b.y+b.height>318)edges.push([c.id,l.textContent,b.x,b.y]);}
      }
      return {changed,edges};
    }""")
    print('95 faces checked against catalogue names, IDs, badges, types, rarities, symbols, accessible names and detail. ', stats)
    assert not stats['edges']
    page.evaluate("""() => {
      game.close(true);
      S.cards = [seen('A01','For matching every plug to a socket in Engine Bay.'),
                 seen('A01','For repairing the robot’s arm.'),
                 game.record('A01','For opening the vent with the wrench.'),
                 game.record('D29','For repairing Shuttle 3’s shield at the Arrival Dock.')];
      drawCards();
      game.book(host,S.cards);
    }""")
    assert 'Shadow Cloak' not in page.locator('#cards').inner_text()
    assert page.locator('#cards .card').count() == 4
    assert page.locator('.gmqc-wait').count() == 2
    assert '1 of 95' in page.locator('.gmqc-bkh').inner_text()
    page.locator('.gmqc-empty').first.click()
    assert 'Engine and Shield' in page.locator('#gmqc-msg').inner_text()
    page.locator('[data-w="2"]').click()
    assert 'Another copy!' in page.locator('.gmqc-eye').text_content()
    assert '2 of 95' in page.locator('.gmqc-ct').text_content()
    assert '3 copies' in page.locator('.gmqc-dup').text_content()
    page.locator('#gmqc-read').click()
    assert page.evaluate('spoken').startswith('Spark Shot. Common card. Add 5 to your attack this round.')
    assert page.evaluate('saves===0 && S.cards.filter(c=>c.unseen).length===2')
    page.locator('#gmqc-add').click()
    assert page.evaluate('saves===1 && S.cards.length===4 && S.cards[3].unseen && !S.cards[2].unseen')
    tile = page.locator('[data-o="0"]')
    assert tile.get_attribute('aria-label')=='Spark Shot, 3 copies, latest card'
    tile.click()
    page.locator('#gmqc-read').click()
    words = page.evaluate('spoken')
    print('Speech string from book:', words)
    assert words.count('You earned this card for ')==3
    page.locator('#gmqc-back').click()
    page.locator('[data-w="3"]').click()
    assert 'A new card!' in page.locator('.gmqc-eye').text_content()
    assert 'under 40' in page.locator('.gmqc-tx').first.text_content()
    assert 'rare and epic' in page.locator('.gmqc-ty').text_content()
    page.locator('#gmqc-add').click()
    assert '2 of 95' in page.locator('.gmqc-bkh').text_content()
    assert page.evaluate('saves===2 && S.cards.length===4 && game.unseen(S.cards).length===0')
    print('Waiting rewards, distinct totals, third copy, first copy, empty tiles, read-aloud and two acknowledgements passed')
    browser.close()

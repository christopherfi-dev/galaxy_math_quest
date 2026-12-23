"""Probe two Tally interactions in isolated fixtures, without walking the full mission."""
from playwright.sync_api import sync_playwright
from compare import page_for
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/chromium')
    p = page_for(b, 'tally-demo')
    e = p.evaluate
    e('READ.on=false')
    p.locator('#cadpick button').first.tap()
    p.wait_for_timeout(800)
    def choices():
        return p.locator('#toy button:visible').all_inner_texts()
    def choose(label):
        p.locator('#toy button:visible').filter(has_text=label).first.tap()
        p.wait_for_timeout(500)
    def links():
        return e("""() => {
            renderDeck();
            return [...deckDialog.querySelectorAll('.dm-link.dm-vent')].map(a=>a.getAttribute('aria-label'))
        }""")
    e("""() => {
        if (widget) closeToy();
        TS().power = false; TALLY.api.place('greenhouse',720,520,'back');
    }""")
    print('Observatory door locked',e("TSEALED.listening==='observatory'&&!TS().power"))
    print('Map before',links())
    e("TALLY.api.tapAt(720,75)")
    for _ in range(100):
        if e("TS().room==='observatory' && !TALLY.api.busy"):
            break
        p.wait_for_timeout(140)
    print('Map after vent tap',links())
    print('Reached',e('[TS().room,TS().power]'))
    for items in [[], ['cup'], ['cup','keycard']]:
        e("""items => {
            if(widget) closeToy();
            Object.assign(TS(), {room:'living', pocket:items});
            tSpot('chiefLocker');
        }""",items)
        print('Locker with', items, choices())
        if items:
            choose('Try something from your Bag')
            print('Available options',choices())
            if len(items)==1:
                p.locator('#toy button:visible').first.tap()
                print('After trying wrong item',e('[TS().pocket,!!TS().gave.locker]'))
    b.close()

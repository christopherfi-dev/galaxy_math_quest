from pathlib import Path
import sys
mode=sys.argv[1]
s=Path('check.py').read_text()
exec(s[:s.index("        save('arrival')")].replace('mode = sys.argv[1]',"mode = 'sight'").replace('    try:\n        if mode==','    if True:\n        if mode==').replace('    if True:\n        if mode==','    try:\n        if mode==')+'''
        mode=sys.argv[1]
        def shot(label):
            print(label,e('[rehearsal.story.room, S.secrets, S.cards.length, document.body.innerText.slice(-275)]'))
            save(label)
        def walk(*places):
            for dest in places:
                exits(dest)
                shot(dest)
        def use(k,target):
            bag(k);tap(target);shot(k+'-'+target)
        if mode=='map':
            p.touchscreen.tap(949,40);delay(600);shot('first')
            p.keyboard.press('Escape');delay(500)
            walk('nav')
            tap('nav_power');shot('blocked');read()
            walk('launch')
            tap('launch_club');shot('locked');read()
            walk('survey');tap('survey_grille');shot('grille');choose('Leave')
            walk('mess','engine','shield','weapons','shield','engine','mess','survey','launch','nav','dock','mess','dock')
            walk('shield')
            p.tap('#acts');p.tap('[data-v="look behind"]:visible');shot('choices')

            if p.locator('[data-w="poster"]:visible').count():p.tap('[data-w="poster"]:visible');wait();shot('action')
            else:p.tap('#acts');tap('poster');choose('Look behind');shot('direct')
            choose('Leave');reload();tap('poster');shot('left')
            choose('Press');read();tap('poster');shot('again');read()
            walk('dock')
            tap('dock_tunnel');choose('Push');delay(900);shot('lit-first')
            choose('Go down');wait();shot('tunnel')
            tap('tunnel_store');choose('Follow the tracks');wait();shot('store')
            tap('chest');shot('chest');choose('Open');shot('chestopen');choose('Leave');read()
            finish_card();reload();tap('chest');shot('reopen')
        if mode=='deep':
            tap('locker');choose('Enter passcode')
            for k in str(e('rehearsal.story.pipNumber')):
                p.locator('#moonView').get_by_role('button',name=k,exact=True).tap()
            p.locator('#moonView').get_by_role('button',name='Unlock',exact=True).tap();delay(710)
            choose('Take magnet');read()
            walk('mess');tap('fridge');choose('No, leave it');read()
            tap('fridge');choose('Yes, take it');read()
            walk('survey');use('mustard','kit');choose('Share');shot('string');choose('Take');read()
            walk('mess','dock','shield')
            bag('magnet');choose('Use');tap('well');shot('short');choose('Leave');read()
            bag('string');choose('Use');tap('well');shot('slip');read()
            bag('magnet');choose('Join with…');choose('String');choose('Use');tap('well');shot('hook')
            choose('Look at the key');choose('Take');read()
            bag('magnet');choose('Use');tap('grate');shot('clip');choose('Take');read()
            walk('dock','nav')
            use('card','drawer');choose('Take');read()
            walk('launch');use('chart','console');choose('Map');delay(520);shot('scanned');p.keyboard.press('Escape');delay(500)
            use('key','launch_club');choose('Go in');wait();shot('club')
            tap('lost');shot('moon');choose('Take');read()
            walk('launch','nav','dock');use('keepsake','jo');choose('Give it back');shot('gift');choose('Tell me about it');choose('Keep it, Jo');read();reload();shot('home')
        print('PASS',mode)
    except Exception:
        print('Exception',errors,e('document.body.innerText.slice(-400)'));save('failure');raise
    finally:browser.close()
''')

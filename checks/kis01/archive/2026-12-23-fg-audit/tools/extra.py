from pathlib import Path
import sys
s=Path('check.py').read_text()
exec(s[:s.index("        save('arrival')")].replace('mode = sys.argv[1]',"mode = 'sight'")+"""
        mode=sys.argv[1]
        def look(label):
            save(label);print(label,e('[S.secrets,S.cards.length,document.body.innerText.slice(-210)]'))
        if mode=='weap':
            e('''()=>{for(const t of ['racks','target','drones'])S.done[t]=true;S.ship='Skipper';save()}''')
            reload();delay(1200)
            for _ in range(3):
                read()
                if e('GMQCards.isOpen()'):finish_card();delay(900)
            exits('shield','weapons')
            r=e('''()=>{const r=rehearsal.engine.roomEls.ks_weapons.querySelector('.mate img').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}''')
            p.touchscreen.tap(*r);wait();look('coach');choose('Choose my Weapons');look('options')
            choose('Take Standard');delay(800);look('safe');choose('Back to the bay')
            exits('shield','dock');tap('calib');look('ship');choose('Add Weapons');look('installed')
            choose('Test my Weapons');look('test');choose('Leave');reload();look('back')
        elif mode=='label':
            p.touchscreen.tap(421,322);wait();look('behind')
            tap('cap');choose('Take');read();bag('cap')
            m=e('''()=>{let b=document.querySelector('.rm-stage').getBoundingClientRect();return [b.x+TS().x*b.width/2000,b.y+(TS().y-135)*b.height/1125]}''')
            p.touchscreen.tap(*m);wait();look('self')
            if p.locator('#aim').is_visible():p.tap('#aim')
            tap('wing');choose('Look closer');look('handle');choose('Open');choose('Take the wrench');read()
            bag('wrench');tap('locker');look('wrong');read()
            tap('earth');choose('Look closer');look('earth');read()
        elif mode=='bag':
            for k in ['cap','button','spoon','pencil','ball','bird','key','magnet','wrench','chart']:
                e('''k=>{rehearsal.story.taken[k]=true;rehearsal.story.pocket.push(k)}''',k)
            p.set_viewport_size(dict(width=390,height=660));delay(800);p.tap('#packBtn');delay(500);look('top')
            el=p.locator('[data-inv]').last
            el.scroll_into_view_if_needed();delay(450);look('bottom')
            el.tap();delay(500);look('last');p.set_viewport_size(dict(width=768,height=1024));delay(600);look('turned')
        print('PASS',mode)
    except Exception:
        print(errors,e('document.body.innerText.slice(-300)'));save('fail');raise
    finally:browser.close()
""")

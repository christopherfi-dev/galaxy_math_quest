from pathlib import Path
import sys
s=Path('check.py').read_text()
exec(s[:s.index("        save('arrival')")].replace('mode = sys.argv[1]',"mode = 'sight'")+"""
        mode='verbs'
        def snap(label):
            print(label,e('[rehearsal.story.turned,rehearsal.story.light,document.body.innerText.slice(-280)]'));save(label)
        exits('shield')
        tap('poster');choose('Leave')
        p.tap('#acts');p.tap('[data-v="look behind"]:visible');snap('seen')
        if p.locator('[data-w="poster"]:visible').count():p.tap('[data-w="poster"]:visible')
        else:
            pt=e('''()=>{const b=document.querySelector('.rm-stage').getBoundingClientRect(),[x,y,u,v]=rehearsal.world.here('poster').box;return [b.left+(x+u)*b.width/4000,b.top+(y+v)*b.height/2250]}''')
            p.touchscreen.tap(*pt)
        wait();snap('action')
        if p.get_by_role('button',name='Leave',exact=True).is_visible():choose('Leave')
        read();e("act('look behind poster')");wait();snap('typed')
        if p.get_by_role('button',name='Press',exact=True).is_visible():choose('Press');read()
        reload();e("act('look behind poster')");wait();snap('again')
    finally:browser.close()
""")

from pathlib import Path
from time import sleep
s=Path('extra.py').read_text().replace("mode=sys.argv[1]","mode='swipe'").replace("elif mode=='bag':","elif mode=='swipe':")
s=s.replace("el.scroll_into_view_if_needed();delay(450);look('bottom')", """cd=ctx.new_cdp_session(p)
            def swipe():
                for k in range(14):
                    points=[] if k==13 else [dict(x=172,y=242-k*13)]
                    cd.send('Input.dispatchTouchEvent',dict(type='touchStart' if k==0 else 'touchEnd' if k==13 else 'touchMove',touchPoints=points));sleep(.03)
                delay(700)
            print('Before',el.bounding_box());swipe();print('After',el.bounding_box());look('bottom')""")
s=s.replace("        print('PASS',mode)", """            choose('Close');p.tap('#moreBtn');p.tap('#m_ship');delay(850);look('ship')
            for w,h in [(1024,768),(768,1024),(390,760),(760,390),(390,760)]:
                p.set_viewport_size(dict(width=w,height=h));delay(900);look('ship'+str(w))
                print('Ship shown',p.locator('.kis-course:visible').count())
        print('PASS',mode)""")
exec(s)

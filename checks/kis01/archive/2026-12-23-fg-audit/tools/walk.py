from pathlib import Path
s=Path('check.py').read_text()
exec(s[:s.index("        save('arrival')")].replace('mode = sys.argv[1]',"mode = 'sight'")+"""
        mode='walk'
        p.touchscreen.tap(421,319);wait();save('behind')
        p.touchscreen.tap(422,465)
        for i in range(7):
            delay(45);save(str(i))
            print(i,e('[TS().x,TS().y,rehearsal.engine.walking]'))
        wait()
        print('Stop',e('document.body.innerText.slice(-200)'))
        print('Errors',errors)
    finally:browser.close()
""")

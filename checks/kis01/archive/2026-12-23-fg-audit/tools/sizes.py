from pathlib import Path
s=Path('check.py').read_text()
exec(s[:s.index("        save('arrival')")].replace("mode = sys.argv[1]","mode='cells'")+"""
        exits('shield');tap('battle');choose('Try it')
        points=[(1024,768),(1180,820),(768,1024),(820,1180),(390,660),(390,760),(844,390)]
        def cycle(label):
            for w,h in points:
                p.set_viewport_size(dict(width=w,height=h));delay(360)
                print(label,w,h,[round(p.get_by_role('button',name=k,exact=True).bounding_box()['y'],1) for k in ('1','Charge')])
                save(label+str(w))
        cycle('first');choose('1');choose('Charge');delay(500);cycle('wrong')
    finally:browser.close()
""")

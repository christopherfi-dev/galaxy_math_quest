from pathlib import Path
s=Path('target/test.py').read_text()
s=s[:s.index(" walk('target');tap('See my round')")].replace("out=here/('saved' if old else 'release')","out=here/'model'")
exec(s+"""
 walk('model');capture('choice');tap('Fire one');p.wait_for_timeout(1900);capture('one')
 while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(400)
 walk('model');tap('Fire both');p.wait_for_timeout(2000);capture('both')
 while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(400)
 p.reload(timeout=90000);p.wait_for_timeout(1200);walk('target');tap('See my round');capture('later')
 assert e('rehearsal.story.testedCannons && S.cards.length===2')
 print('PASS model')
 b.close()
""")

"""Independent Jo check, with synthetic radio answer and later marks."""
from compare import check,start,tap,status,snap,story
def walk(p,key):
 p.evaluate('i=>rehearsal.engine.tapSpot(i)',key)
 p.wait_for_timeout(250)
 for _ in range(200):
  if not p.evaluate('rehearsal.engine.walking || rehearsal.engine.busy'):break
  p.wait_for_timeout(100)
 else:raise AssertionError(key)
 p.wait_for_timeout(170)
 print(key,p.locator('#cardtext').inner_text())
def jo(c):
 a=start(c)
 tap(a,'Cadet 1');tap(a,'Skip');tap(a,'Later')
 a.evaluate("rehearsal.story.radioCrew.reply='taps'")
 walk(a,'jo');tap(a,'Earth answered!')
 print(a.locator('#cardtext').inner_text())
 assert snap(a)[1]['knowsKnock']
 tap(a,'Leave')
 walk(a,'calib');tap(a,'Knock twice')
 a.tap('#cardok')
 walk(a,'jo')
 assert 'Come back safe' in a.locator('#cardtext').inner_text()
 tap(a,'Leave')
 print('Synthetic grid-first, then repair, then waves, then pending decision and installation')
 for action,word in [("S.done.grid=true",'backup is running'),("S.done.calib=true",'started the backup'),("S.done.battle=true",'Coach Rae'),("S.kisShield.choice={how:'safe',i:1}",'Take it over'),("S.pv={Shield:{how:'safe',i:1,n:1}}",'light up')]:
  a.evaluate('()=>{'+action+';save()}')
  walk(a,'jo')
  assert word in a.locator('#cardtext').inner_text()
  tap(a,'Leave')
 print('PASS')
check(jo)

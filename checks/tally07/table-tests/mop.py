from probe import *
import probe as j
with sync_playwright() as p:
 boot(p,'before')
 E=j.e
 try:
  E("Object.assign(TS(),{room:'observatory',chief:'stuck',metNok:true,power:false});TALLY.api.place('observatory',1540,740);tLight();save();tChief()")
  def press(q):
   j.t.get_by_role('button',name=re.compile(q,re.I)).first.tap()
  print('Nok',opts())
  press('alone');press('Who.s Mop');press('look for him')
  assert E("!!TJ().promisedMop")
  reload()
  E("TS().robotAwake=true;tChief()")
  assert E("!!TJ().metMop")
  print('reunited',E("document.getElementById('log').innerText"))
  E("tCall()");print('control',opts());press('Report what');press('someone called')
  assert E("TJ().report07==='idea'")
  reload();E("tCall()");press('Report what')
  text=E("document.getElementById('log').innerText")
  print('theory recalled',text)
  assert 'evidence' in text
  E("Object.assign(TS(),{chief:'free',power:true});TJ().done.launch=true;TALLY.api.place('common',958,836);BAT().used=500;tTableHome()")
  j.tap('#deal07');j.tap('[data-chair=ada]');assert not j.t.locator('#go07').count()
  j.tap('[data-chair=nok]');assert j.t.locator('#go07').is_visible()
  print('exhausted allowance keeps free Nok')
  assert not j.errors
 except Exception:
  print('FAIL',j.errors,opts());raise
 finally:j.b.close()


"""Final rescue beats through invitation and the table. No account or network."""
from probe import *
import probe as j
with sync_playwright() as p:
 boot(p,'before');E=j.e
 try:
  assert E('tjLaunchReady()&&!TJ().done.launch&&!TJ().table')
  common()
  spot('cardTable')
  print('old route',opts())
  assert not E('!!document.querySelector("#deal07")')
  E("Object.assign(TS(),{room:'hangar',x:1000,y:800});TALLY.api.place('hangar',1000,800);tLight();S.cards.forEach(c=>c.unseen=0);window.GMQ_NO_CARDPOP=false;save();tjLaunch()")
  for k in range(7):j.tap('#tjgo')
  j.wait(850)
  print('invite',opts(),E('[TS().room,TJ().done.launch,widget,S.cards.filter(c=>c.id==="U-EC").length]'))
  assert E('TJ().done.launch&&TS().room==="common"&&S.cards.filter(c=>c.id==="U-EC").length===1')
  print('room',room()[:360])
  assert len(j.t.locator('[data-chair]').all())==4
  assert 'Maybe later' in room()
  j.tap('#leave07');j.wait(780)
  print('later',opts())
  assert E('TJ().done.launch')
  reload();assert E('TJ().done.launch&&TS().room==="common"&&!TJ().table')
  spot('cardTable');print('tap',room()[:320])
  assert j.t.locator('#deal07').is_visible()
  j.tap('#deal07');j.tap('[data-chair=ada]');j.tap('#go07')
  f=cards();assert f.evaluate('GMQB.own.foe.name')=='Ada'
  f.locator('#oback').tap();j.wait(410)
  assert E('!GMQBattleOwn.isOpen()&&batLeft()===7&&!tCrewStats("ada").last')
  print('cancelled',opts(),j.errors)
  spot('bigScreen');j.wait(2300);print('wall',opts(),room()[:400])
  assert j.t.locator('.board07').is_visible()
  assert not j.errors
 except Exception:
  print('FAIL',opts(),room()[:310],j.errors)
  raise
 finally:j.b.close()


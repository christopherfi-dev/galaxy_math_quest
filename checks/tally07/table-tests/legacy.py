from probe import *
import probe as j
with sync_playwright() as p:
 boot(p,'nokold');allowance=j.e('batLeft()')
 try:
  print(j.e("[TS().room,tCrewHalf('nok'),tCrewHalf('ravi'),tCrewFree('nok')]"))
  reload()
  assert j.e("tCrewHalf('nok')&&!tCrewHalf('ravi')&&tCrewFree('nok')")
  j.e("tCrewPlay('nok')")
  f=cards();assert verify_crew(f,314)
  crew_finish(f);reload()
  assert j.e("!tCrewHalf('nok')&&!tCrewFree('nok')&&TJ().cgPlayed===1") and j.e('batLeft()')==allowance
  print(j.e("tCrewStats('nok')"))
 finally:j.b.close()

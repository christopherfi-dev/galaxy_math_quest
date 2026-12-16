from probe import *
import probe as j
with sync_playwright() as p:
 boot(p,'nokold')
 print('pre', j.e("[TJ().cardSeat,Object.keys(localStorage)]"))
 j.e("tTableHome()")
 print('now', j.e("[tCrewHalf('nok'),TJ().cardSeat,Object.keys(localStorage), localStorage.getItem('trail-demo-gmq-station-sketch-v6').includes('cardSeat')]"))
 reload()
 print('after',j.e("[tCrewHalf('nok'),TJ().cardSeat,Object.keys(localStorage)]"))
 assert j.e("!!tCrewHalf('nok')")
 j.b.close()

"""Nia's test: the corner words, the start screen, the first codes. niapic.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2); g.close(); go(g,'dock_mess','mess_survey','survey_launch'); g.w(400); g.shot('n0'); say=lambda:g.ev("[...document.querySelectorAll('.patrol .reply')].map(e=>e.innerText)[0]")
    ok='to start Weapons Coding, Nia’s safety test.' in g.ev("document.body.innerText"); g.spot('drones'); g.w(900); a=say(); g.shot('n1'); g.p.get_by_role('button',name='Play without a timer').tap(); g.w(700); b=say(); g.shot('n2')
    n=g.ev("[...document.querySelectorAll('.patrol .space button')].find(b=>+b.textContent%2).dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}))"); g.w(300); c=say(); print(ok,[a,b,c],g.errors); good=ok and a=='' and b.startswith('Tap the ODD codes to fire. Tap Finished') and c.startswith('Hit!') and not g.errors; print('PASS' if good else 'FAILED'); sys.exit(not good)

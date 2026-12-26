"""Tap Pip's photo on the wall, look closer, read the number, turn it over. lnphoto.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2); g.close(); go(g,'dock_mess','mess_survey','survey_launch')
    x,y=g.xy(533,155); g.p.touchscreen.tap(x,y); g.w(900); g.settle(); g.w(400); ok='old photo of Pip' in g.text(); print(g.text()[:90],g.buttons()); g.shot('photo')
    g.w(3500); g.p.get_by_role('button',name='Look closer').first.click(timeout=9000); g.w(700); n=str(g.ev('rehearsal.story.pipNumber')); box=g.p.locator('dialog[open] svg').first
    seen=box.get_attribute('aria-label') or ''; print('number',n,seen,box.bounding_box()); ok=ok and n in seen; g.shot('closer')
    g.p.locator('dialog[open] .moonLeave').click(); g.w(500); print(g.ev("rehearsal.story.room"),'errors',g.errors); print('PASS' if ok and not g.errors else 'FAILED'); sys.exit(not ok or bool(g.errors))

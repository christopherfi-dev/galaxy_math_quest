"""Jar and photo screens: one way back, and it leads to a screen with a way out. People still say goodbye."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out=sys.argv[1:3]
with sync_playwright() as pw:
    g=Play(pw,dev,out,scale=2); g.close()
    for r,d in (('mess','dock_mess'),('survey','mess_survey')):
        for _ in range(4):
            if g.ev('rehearsal.story.room')==r: break
            g.close(); g.spot(d); g.w(500)
    g.close(); g.spot('sample'); t=g.text() or g.pic(); print(t[:140],g.buttons()); assert 'from another planet' in t; g.shot('words1')
    vis=lambda:[x.strip() for x in g.p.locator('dialog[open] button:visible').all_text_contents() if x.strip()] or g.buttons()
    for step in ('Tilt the jar','See the shore','Ask Sal'):
        g.choose(step); g.w(700); v=vis(); print(step,v); assert 'Back' in v and 'Step back' not in v
        if step=='Tilt the jar': g.w(1500); assert 'alien life' in (g.pic() or g.text()); g.shot('words2')
        if step=='Ask Sal':
            g.choose('Is the water safe?'); v=vis(); print(v); assert v==['Back']
            g.choose('Back')
        else: g.choose('Back')
        assert 'Step back' in vis(),vis()
    g.choose('Step back'); g.w(500); assert not g.ev('READ.open') and not g.ev("!!document.querySelector('dialog[open]')")
    g.spot('kit'); v=vis(); print('Leo',v); assert any(x in OUT and x!='Step back' for x in v); assert not g.errors; print('PASS')

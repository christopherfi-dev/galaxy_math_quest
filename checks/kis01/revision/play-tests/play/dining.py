import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out=sys.argv[1:3]
with sync_playwright() as pw:
    g=Play(pw,dev,out,scale=2,port=3100,page='galaxy_math_quest/kis-dev/rooms/'); g.spot('dock_mess'); g.close(); g.shot('dining')
    g.tapxy(1100,200); assert 'Earth' in g.text(); g.choose('Look closer'); g.w(400); g.shot('closer'); g.close()
    for i in ('fridge','bea','mugs','note','photo','breakfast','spoon'):
        g.spot(i); t=g.text() or g.pic(); print(i,'|',t[:70].replace('\n',' ')); assert t; 
        if i=='spoon': g.choose('Take')
        g.close()
    g.spot('mess_survey'); g.close(); g.shot('survey'); g.spot('pencil'); g.choose('Take'); g.close(); g.p.reload(); g.w(1500); g.close(); print(g.ev('rehearsal.story.pocket')); g.shot('gone'); assert not g.errors; print('PASS')

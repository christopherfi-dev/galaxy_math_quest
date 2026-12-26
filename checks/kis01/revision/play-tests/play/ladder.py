"""Hidden route: poster light -> Dock steps -> tunnel -> Store -> ladder up to Survey -> down again -> reload."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out=sys.argv[1:3]
with sync_playwright() as pw:
    g=Play(pw,dev,out)
    def say(t): print('  ',t,'|',g.ev("rehearsal.story.room"),'|',(g.text() or g.pic())[:120].replace('\n',' / '),'|',g.buttons())
    def pick(*names):
        for n in names: g.choose(n); g.settle()
    g.spot('dock_shield'); g.close(); g.spot('poster'); pick('Look behind','Press'); say('light'); g.close()
    g.spot('shield_dock'); g.close(); g.spot('dock_tunnel'); pick('Push'); g.w(900); pick('Go down'); say('tunnel'); g.close()
    g.spot('tunnel_store'); pick('Follow the tracks'); say('store'); g.close(); g.shot('1-store')
    g.spot('store_grille'); say('handle'); pick('Lift the yellow handle'); say('open'); g.shot('2-ladder'); pick('Climb up'); g.w(500); say('up'); g.close(); g.shot('3-survey-open')
    pos=g.ev("[S.tally.x,S.tally.y]"); print('cadet at',pos)
    g.spot('survey_grille'); say('grille'); g.shot('4-grille-open'); pick('Climb down'); g.w(500); say('down'); g.close()
    g.spot('store_grille'); say('again'); pick('Climb up'); g.w(500); g.close()
    g.p.reload(timeout=90000); g.w(1500); g.close(); g.shot('5-reload'); say('reload')
    print('errors',g.errors)

"""Walk to a spot by a wall in the Dock, close the game, open it again. stuck.py PORT DEV [PAGE]"""
import sys; sys.path.insert(0,sys.path[0]); port,dev=int(sys.argv[1]),sys.argv[2]; page=sys.argv[3] if len(sys.argv)>3 else 'Station.html'; from kit import *
with sync_playwright() as pw:
    g=Play(pw,dev,'.',port=port,page=page); g.close(); g.tapxy(446,803); g.w(900); at=g.ev("[S.tally.x,S.tally.y,S.room]"); g.p.reload(timeout=90000); g.w(3000 if dev!="phone" else 6000)
    try: up=g.ev("typeof rehearsal!=='undefined'&&!!rehearsal.engine&&S.room==='dock'")
    except Exception as e: up=str(e)[:80]
    print('stood at',at,'| opens again:',up,'|',g.errors[:1]); sys.exit(up is not True or bool(g.errors))

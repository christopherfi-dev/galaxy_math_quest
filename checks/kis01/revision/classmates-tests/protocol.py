"""Exercise the original live server in its disposable guest directory."""
import argparse
import json
from pathlib import Path
import sys
import tempfile

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from classmates import GuestRoom

args = argparse.ArgumentParser(description=__doc__)
args.add_argument('--php', default='php')
args.add_argument('--directory', required=True, type=Path)
opts = args.parse_args()
tasks = 'battle grid calib core species starmap drones racks target fuel hop cargo board alloc blocks'.split()
parts = {'Engine Core': 0, 'Navigation': 1, 'Shield': 2, 'Weapons': 3, 'Power': 1}


def call(seat, action, expected=200, **body):
    if action == 'room':
        body['progress'] = progress[seat]
    result = server.call(str(seat), dict(action=action, **body))
    assert result['http'] == expected, (action, result)
    return result


def invite(kind='practice', expected=200):
    return call(0,'invite',to=mate,kind=kind,expected=expected)


def accept(kind):
    iid = invite(kind)['invite']['id']
    return call(1,'invite_answer',id=iid,yes=True)['battle']['id']


with tempfile.TemporaryDirectory() as folder:
    tmp = Path(folder)
    server = GuestRoom(opts.php, (opts.directory / 'Station.html').read_text(), tmp)
    progress = [dict(done={}, parts={}, cards=[], seed=53+i, used=0, computer=0, jobs=0, quests=0, belts=0)
                for i in range(2)]
    assert call(1,'room')['left']==3
    mate = call(0,'room')['here'][0]['id']
    iid = invite()['invite']['id']
    assert call(1,'room')['invites'][0]['id']==iid
    call(0,'invite_cancel',id=iid)
    assert not call(1,'room')['invites']
    call(1,'invite_answer',id=invite()['invite']['id'],yes=False)
    assert 'no thanks' in call(0,'room')['answer']
    progress[0].update(done=dict.fromkeys(tasks[:14],True),parts=parts,cards=['A13','A13','missing'])
    assert not call(0,'room')['me']['own']
    assert '15' in invite('friendly',409)['error']
    progress[0]['done'][tasks[-1]] = True
    assert call(0,'room')['me']['own']
    bid = accept('friendly')
    view = call(1,'live',battle=bid)
    assert view['deck']=='own' and view['own'][1]=={'practice':True}
    assert view['own'][0]['cards']==['A13','A13']
    assert [(x['hp'],x['ap']) for x in view['own'][0]['ship']]==[(23,0),(15,5),(40,5),(15,20),(25,5)]
    assert view['seconds']==60 and view['seat']==1 and view['liveUsed']==1
    print('Invites cancelled and declined. 14 jobs blocked friendly. At 15 the pilot flew five correct fitted parts, two copies of A13 and the other pilot flew practice.')
    assert call(1,'room',here=False)['battle']['id']==bid
    move = dict(n=0, round=1, seat=0, kind='card', value=0)
    call(1,'live_move',409,battle=bid,move=move)
    assert call(0,'live_move',battle=bid,move=move)['moves']==[move]
    call(0,'live_move',409,battle=bid,move=move)
    call(0,'live_leave',battle=bid)
    answer = call(1,'live',battle=bid,seen=1,wait=dict(n=1,round=1,seat=0))
    assert answer['away']==[True,False] and answer['moves'][0]['timeout']
    assert call(1,'live_end',battle=bid,result=dict(winner=1,rounds=1))['status']=='over'
    print('Return, ordered moves, rejected replay and wrong seat, computer takeover after Leave and one-sided finish checked.')
    progress[1].update(done=dict.fromkeys(tasks,True),parts=parts,cards=['A13'])
    assert call(0,'room')['left']==call(1,'room')['left']==2
    own = accept('friendly')
    assert [x['cards'] for x in call(0,'live',battle=own)['own']]==[['A13','A13'],['A13']]
    # Move just the synthetic clock back to test the official limit with its grace period.
    clock = call(0,'live',battle=own,wait=dict(n=0,round=1,seat=0))['clock']
    assert 59000 <= clock['left_ms'] <= 60000
    path = tmp / 'live/test' / f'b-{own}.json'
    battle = json.loads(path.read_text())
    battle['clock'][0] -= 63
    path.write_text(json.dumps(battle))
    assert call(0,'live',battle=own)['moves'] == [dict(n=0,round=1,seat=0,timeout=True)]
    call(0,'live',battle=own,wait=dict(n=1,round=1,seat=0))
    assert call(1,'live',battle=own,wait=dict(n=1,round=1,seat=1))['status']=='broken'
    assert call(0,'room')['left']==call(1,'room')['left']==2
    for i in range(2):
        bid = accept('practice')
        call(0,'live_leave',battle=bid)
        assert call(1,'live_leave',battle=bid)['status']=='unfinished'
    assert call(0,'room')['left']==0
    assert 'no battles left' in invite('practice',403)['error']
    progress[0].update(jobs=6,quests=1,belts=2,computer=1)
    assert call(0,'room')['left']==3
    print('Two personal decks, simulated clock expiry, refund on disagreement over whose turn it was, count exhaustion and earning new battles checked.')

    # The server has no general file or login routes. Use an ephemeral port.
    import http.client
    import threading
    from http.server import ThreadingHTTPServer
    from classmates import Handler

    with ThreadingHTTPServer(('127.0.0.1',0), Handler) as httpd:
        httpd.pages = {'/': b'station', '/Station.html': b'station', '/flight.html': b'flight'}
        httpd.room = server
        t = threading.Thread(target=httpd.serve_forever)
        t.start()
        def post(action, cross=False):
            headers = {'Content-Type':'application/json', 'X-KIS-Guest':'b'*32}
            if cross:
                headers['Sec-Fetch-Site']='cross-site'
            msg = json.dumps(dict(action=action,progress=progress[1]))
            c = http.client.HTTPConnection('127.0.0.1',httpd.server_port)
            c.request('POST','/classmates',msg,headers)
            return c.getresponse().status
        try:
            for path, status in [('/',200),('/Station.html?v=1',200),('/flight.html',200),
                                 ('/rooms/img/battery.webp',200),('/rooms/img/battery.png',200),
                                 ('/rooms/img/',404),('/classmates',404),('/api/gmq-world-api.php',404),
                                 ('/classmates-guest.php',404),('/README.md',404)]:
                c = http.client.HTTPConnection('127.0.0.1',httpd.server_port)
                c.request('HEAD',path)
                response = c.getresponse()
                assert response.status==status, path
                if path in ('/','/Station.html?v=1'):
                    assert response.getheader('X-KIS-Classmates')=='guest-v1'
                if path.endswith('.webp'):
                    assert response.getheader('Content-Type')=='image/webp'
                c.close()
            assert post('room')==200 and post('room',True)==403
            assert post('join')==post('save')==post('load')==400
            print('HTTP allowlist, guest capability marker, image MIME and rejection of cross-site, login and save requests checked.')
        finally:
            httpd.shutdown()
            t.join()

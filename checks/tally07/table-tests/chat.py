from probe import *
import probe as j
with sync_playwright() as p:
 boot(p);common();E=j.e
 tap=lambda s:j.tap('#'+s)
 chair=lambda k:j.tap('[data-chair='+k+']')
 def table():E('tTableHome()')
 try:
  table();tap('talk07')
  first={}
  for k in ['ravi','ada','nok','teo']:
   chair(k);tap('ask070');first[k]=room();print(k,first[k][:95])
  tap('ask071');print('teo extra',room()[:120])
  chair('nok');tap('ask071');print('nok extra',room()[:120])
  chair('ravi');tap('ask071');tap('yes07');assert E("TJ().chat07.voyage==='yes'")
  reload();table()
  for k in first:
   chair(k);tap('ask070');second=room();print('again',k,second[:100]);assert second!=first[k]
  chair('ravi');tap('ask071');print('voyage',room()[:160]);assert 'seat' in room()
  E("tGive('rocket');TS().gave.presents=true;save()")
  for k in ['teo','nok']:
   chair(k);tap('ask071');print('gift',k,room()[:145])
  tap('back07');tap('live07');print('offline',room()[:125]);assert j.t.locator('#play07').is_visible()
  tap('back07');tap('wins07')
  assert 'Your games' in E("document.querySelector('#tjob').innerText")
  tap('back07');net()
  E("NET.tallyNames=false");tap("live07");assert not E("LIVE.on");tap("back07");E("NET.tallyNames=true")
  E("""window.regular07=netCall;window.rows07=[{cadet:"Cadet Stacy",ship:"ZebraSail",live:4,crew:1},{cadet:"Mai",me:true,live:4,crew:3},{cadet:"Cadet An",live:1,crew:7},{cadet:"Cadet Cadet Ba",crew:0,live:0}];
  netCall=async m=>m.action==='tally_scores'?{ok:true,rows:rows07}:regular07(m);true""")
  tap('wins07');j.wait(140)
  rows=lambda:E("Array.from(document.querySelectorAll('.board07 tbody tr')).map(r=>Array.from(r.cells).map(c=>c.innerText))")
  print('rank live',rows())
  assert names(str(rows())) and [r[0] for r in rows()]==['1','1','3','–']
  assert any(r[1].startswith('Cadet Mai') for r in rows()[:2])
  tap('sort07');print('rank crew',rows())
  assert rows()[0][1]=='Cadet An'
  E("netCall=async m=>({ok:true,paused:true});true");tap('refresh07');j.wait(150)
  print('paused',rows());assert not any("Stacy" in str(r) for r in rows())
  E("netCall=async m=>m.action==='tally_scores'?new Promise(r=>window.response07=r):regular07(m);true")
  tap('refresh07');tap('back07');E("response07({ok:true,rows:rows07})");j.wait(120)
  assert j.t.locator('#talk07').is_visible()
  print('stale answer ignored')
  assert not j.errors
 except Exception:
  print('FAIL',j.errors,opts(),room()[:170]);raise
 finally:j.b.close()


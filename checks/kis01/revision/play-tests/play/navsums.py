"""Navigation Bay's flight map and fuel gauge, played by touch from the painted room, with a wrong answer and a reload in each. navsums.py PORT OUT DEV [hop|fuel]"""
import sys,os; sys.path.insert(0,'@WORK@/kx'); from navkit import *
part=sys.argv[4]; port,out,dev=int(sys.argv[1]),*sys.argv[2:4]; os.makedirs(out,exist_ok=True); bad=[]
def ok(c,m):
    print(('ok   ' if c else 'FAIL ')+m,flush=True); 
    if not c: bad.append(m)
def cards(g):
    # collect every new card; stop after 7 quiet seconds
    quiet=0
    while quiet<35:
        a=g.p.locator('button:visible',has_text='Add to my cards')
        if a.count():
            quiet=0
            for _ in range(60):
                if a.first.is_enabled(): break
                g.w(300)
            a.first.tap(timeout=8000); g.w(900)
        else: quiet+=1; g.w(200)
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=1); g.close(); go(g,'dock_nav')
    tap=lambda q:(g.p.locator(q).first.tap(timeout=8000),g.w(180))
    sig=lambda:g.ev("rehearsal.story.signalLog"); fuel=lambda:g.ev("rehearsal.story.fuelPlan")
    done=lambda t:g.ev("t=>!!S.done[t]",t)
    if part=='hop':
      # the flight map
      g.spot('hop'); ok(P(g)[0]=='nav','walked to the flight map '+str(P(g)[1:])); g.choose('Look closer'); g.w(600); g.shot('s0'); tap('[data-sig="open"]'); g.shot('s1map')
      n=len(sig()['signals'])
      for i in range(n):
          x,y=sig()['signals'][i]
          if i==0:
              tap(f'[data-point="{(x%9)+1},0"]'); ok(len(sig()['stops'])==0,'a wrong tap does not count'); g.shot('s2wrong')
          tap(f'[data-point="{x},0"]'); tap(f'[data-point="{x},{y}"]'); ok(len(sig()['stops'])==i+1,f'photo {i+1} of {n}')
          if i==1:
              tap('[data-sig="next"]'); g.shot('s3two'); load(g); cards(g); g.close(); ok(len(sig()['stops'])==2,'two photos kept after a reload'); g.spot('hop'); g.choose('Keep tracing'); g.w(500)
          elif i<n-1: tap('[data-sig="next"]')
      ok(done('hop'),'the map counts as done'); g.shot('s4done')
      if g.p.locator('[data-sig="collect"]').count(): tap('[data-sig="collect"]'); g.w(700)
      cards(g); g.close(); g.shot('s5room'); g.spot('hop'); g.shot('s6again'); print('     over it:',g.ev("[READ.open,[...document.querySelectorAll('dialog[open]')].map(d=>d.id+d.className),document.body.innerText.slice(0,160)]")); print('     again:',(g.text() or '')[:90].replace('\n',' '),g.buttons()); g.close()
      load(g); cards(g); g.close(); ok(done('hop') and P(g)[0]=='nav','still done after a reload')
    else:
      # the fuel gauge
      g.spot('fuel'); ok(P(g)[0]=='nav','walked to the fuel gauge '+str(P(g)[1:])); g.choose('Test routes'); g.w(600); g.shot('f0')
      wrong=False; reloaded=False
      for step in range(90):
          d=fuel(); filed=[f['stage']=='filed' for f in d['flights']]
          if all(filed): break
          if sum(filed)==2 and not reloaded:
              load(g); cards(g); g.close(); reloaded=True; ok(sum(f['stage']=='filed' for f in fuel()['flights'])==2,'two routes kept after a reload'); g.spot('fuel'); g.choose('Keep testing'); g.w(500); continue
          if d['active'] is None: tap(f'[data-fuel="route{filed.index(False)}"]'); continue
          f=d['flights'][d['active']]; r=d['routes'][d['active']]; st=f['stage']
          need=0 if st=='mark' else r['add'] if st=='fill' else r['cost'][f['leg']-1 if st=='left' else f['leg']]
          if st=='ask': tap(f'[data-fuel="decide{str(f["tank"]>=need).lower()}"]'); g.w(650)
          elif st=='mark': tap(f'[data-fuel="decide{str(f["leg"]==3).lower()}"]')
          else:
              v=f['tank']-need if st=='left' else f['tank']+need if st=='fill' else need-f['tank']
              if not wrong:
                  wrong=True; [tap(f'[data-fuel="digit{c}"]') for c in str(v+1)]; tap('[data-fuel="check"]'); ok(fuel()['flights'][d['active']]['stage']==st,'a wrong amount does not count'); g.shot('f1wrong')
                  for _ in str(v+1): tap('[data-fuel="erase"]')
              [tap(f'[data-fuel="digit{c}"]') for c in str(v)]; tap('[data-fuel="check"]')
      d=fuel(); ok(all(f['stage']=='filed' for f in d['flights']),'all five routes tested'); g.shot('f2best')
      good=[i for i,f in enumerate(d['flights']) if f['leg']==3]; best=max(good,key=lambda i:d['flights'][i]['tank']); tap(f'[data-fuel="route{min(good,key=lambda i:d["flights"][i]["tank"])}"]'); ok(fuel()['winner'] is None,'the route with less fuel is not accepted')
      tap(f'[data-fuel="route{best}"]'); ok(fuel()['winner']==best and done('fuel'),'the best route counts as done'); g.shot('f3done')
      if g.p.locator('[data-fuel="collect"]').count(): tap('[data-fuel="collect"]'); g.w(700)
      cards(g); g.close(); g.shot('f4room'); load(g); cards(g); g.close(); ok(done('fuel') and P(g)[0]=='nav','still done after a reload'); g.shot('f5reload')
    ok(not g.errors,'page errors '+str(g.errors)); print('PASS' if not bad else 'FAILED '+str(bad)); sys.exit(bool(bad))

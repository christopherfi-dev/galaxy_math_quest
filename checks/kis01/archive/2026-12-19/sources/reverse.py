import review as r
r.start('kis')
t,e=r.t,r.e
t.clock.pause_at(e('Date.now()+400')/1000)
tick=t.clock.run_for
for room in ['nav','launch']:
 e("kisTravel(['"+room+"'])")
 tick(4400);t.wait_for_timeout(400);tick(200)
 print(e('[S.room,kisFeet(),P.route,kisStage.ink.filter(x=>x.exit)]'))
for y in [580,617]:
 e('kisStopWalk();kisWalkState.pos=kisPt([500,774]);snap=true')
 tick(80)
 t.touchscreen.tap(511,y)
 print('reverse',y,e('P.route'))

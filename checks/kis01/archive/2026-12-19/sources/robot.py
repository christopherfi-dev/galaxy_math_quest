import review as r
r.start('kis')
t,e=r.t,r.e
t.clock.pause_at(e('Date.now()+400')/1000)
tick=t.clock.run_for
e('startLocker()');tick(150);r.shot('lock')
e("closeToy();kisTravel(['shield'])");tick(3300);t.wait_for_timeout(250);tick(200)
print(e('[S.room,kisFeet()]'))
e("kisApproach(kisPt([702,758]))");tick(3200);r.shot('beforeRobot')
e('DO.robot.use("wrench")');tick(200);t.wait_for_timeout(300);tick(250)
r.shot('afterRobot')
print(e('[S.bot,kisWalkState.bot]'))

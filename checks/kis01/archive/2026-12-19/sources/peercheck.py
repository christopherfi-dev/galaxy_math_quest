import review as r
r.start('kis')
t,e=r.t,r.e
print(e('''() => {let pts=[];for(let y=4;y<14;y++)for(let x=12;x<25;x++){let p=nearStationSpot(x,y);if(p&&p[0]===x&&p[1]===y)pts.push(p)}return [pts,P.x,P.y,S.room,calm]}'''))
def test(x,y,n):
 print(e('''([x,y])=>{NEAR.live=true;NEAR.mates=[{id:'test',cadet:'Sample',look:3,face:'front',place:'station',room:'dock',x,y}];nearPlaceSync();return NEARST.test}''',[x,y]))
 t.wait_for_timeout(1250)
 print(e('''[kisStage.room,NEARST.test,kisStage.ink.filter(i=>i.peer),pvBag('Shield')]'''))
 r.shot(n)
test(16,12,'firstpeer')
test(21,12,'secondpeer')
t.close()
r.b.close()

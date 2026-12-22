"""Open a synthetic returning guest with the first four parts, two Power marks."""
def pilot(p,robots=True):
    for name in ('Cadet 1','Skip','Later'):
        p.get_by_role('button',name=name,exact=True).tap()
        p.wait_for_timeout(350)
    while p.evaluate('READ.open'):
        p.tap('#cardok');p.wait_for_timeout(350)
    p.evaluate("""robots=>{
      for(const task of ['calib','battle','grid','core','species','starmap','racks','target','drones','fuel','hop','cargo','board',...(robots?['alloc']:[])]){
        S.done[task]=true;
        const id=GMQCards.starterNext(rnd(2147483647),S.cards,GMQCards.starter().size-S.cards.length,11);
        const card=GMQCards.record(id,'Pilot test',{st:1,task});
        delete card.unseen;S.cards.push(card);
      }
      S.parts=['Engine Core','Navigation','Shield','Weapons'];S.pvN=4;
      S.pv={Shield:{i:2,n:1,how:'draw'},'Engine Core':{i:1,n:2,how:'safe'},Weapons:{i:3,n:3,how:'draw'},Navigation:{i:1,n:4,how:'safe'}};
      S.kisLastPart='Navigation';S.ship='Comet';save();
      Object.assign(rehearsal.story,{cargoOffset:0,loaded:true,load:[0,1,2,4,5,7,9],total:'30'});
      kisTab.store('kis-cadet-story-01',JSON.stringify(rehearsal.story));
    }""",robots)
    p.reload(timeout=90000);p.wait_for_timeout(1200)
    assert p.evaluate('S.cards.length')==13+int(robots) and p.evaluate('rehearsal.story.loaded')
    walk(p,'dock_nav')
    walk(p,'nav_power')
    assert p.evaluate("rehearsal.story.room==='power'")
def walk(p,key):
    p.evaluate('id=>rehearsal.engine.tapSpot(id)',key)
    p.wait_for_timeout(390)
    for _ in range(180):
        if p.evaluate('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
        p.wait_for_timeout(100)
    p.wait_for_timeout(490)

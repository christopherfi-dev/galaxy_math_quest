"""The five faults from Codex's room audit of 26 December, by touch. audit.py PORT DEV OUT sum|typing|bag|menu|dock|shield|tunnel|store|shelf|pip|wrong"""
import sys,json,re; sys.path.insert(0,sys.path[0]); from kit import *
port,dev,out,part=int(sys.argv[1]),*sys.argv[2:5]
bad=[]
def want(ok,name,got=''):
    print('ok  ' if ok else 'FAIL',name,'' if ok and got=='' else str(got)[:220],flush=True)
    if not ok: bad.append(name)
def go(g,room,extra={},xy=(1000,840)):
    g.ev("""([r,x,xy])=>{const s=rehearsal.story;Object.assign(s,{room:r,light:true},x);if(!s.seen.includes(r))s.seen.push(r);kisTab.store('kis-fg-story-01',JSON.stringify(s));
      S.tally.room='ks_'+r;S.tally.x=xy[0];S.tally.y=xy[1];save()}""",[room,extra,list(xy)])
    again(g)
def again(g):
    g.p.reload(timeout=90000); g.w(1500); g.close()
    for _ in range(12):  # A thing already in the Bag can bring its battle card. Put the card away, then read the news.
        if g.ev("GMQCards.isOpen()"): g.p.get_by_role('button',name='Add to my cards').tap(); g.w(500); g.close()
        elif g.ev("!!GMQCards.unseen(S.cards).length"): g.w(300)
        else: break
    g.close()
def carry(*k): return {'pocket':list(k),'taken':dict.fromkeys(k,True)}
def bag(g,k,how='use'):
    """Open the Bag, find a thing and use it."""
    g.p.locator('#packBtn').tap(); g.w(400); it=g.p.locator(f'[data-inv="kis:{k}"]')
    for _ in range(6):
        if it.count(): break
        g.p.locator('[data-ipg="1"]').tap(); g.w(200)
    it.first.tap(); g.w(300); g.p.locator(f'[data-iv="{how}"]').tap(); g.w(400)
# A line the child has read before goes straight under the picture.
told=lambda g:g.text() or g.ev("document.getElementById('log').innerText.trim()")
tray=lambda g:g.ev("document.body.dataset.tray||''")

def firefly(g):
    line=lambda:re.sub(r'\s+',' ',g.p.locator('.sr .sr-equation').inner_text()).strip()
    said=lambda:g.p.locator('.sr .sr-feedback').inner_text().strip()
    key=lambda *k:[(g.p.locator('.sr').get_by_role('button',name=n,exact=True).first.tap(),g.w(120)) for n in k]
    def start(left,full):
        go(g,'dock',{'shuttleRepair':{'version':1,'left':left,'full':full,'phase':'order','levels':[left//5]*5,'digits':'','reserve':0,'notice':'','method':'choose','groups':[0]*5,'take':False,'moves':[],'from':None}}); show()
    def show():
        for _ in range(3):
            if g.p.locator('.sr .sr-equation').count(): return
            g.spot('rescue_monitor'); g.w(400)
            if 'Continue repair' in g.buttons(): g.choose('Continue repair'); g.w(500)
    return line,said,key,start,show

def sums(g):
    line,said,key,start,show=firefly(g)
    for left,full in [(60,95),(55,85),(65,85),(50,85),(65,95),(55,75)]:
        gap=full-left; start(left,full); want(line()==f'{left} + ? = {full}',f'{left} to {full} asks',line())
        for n in (gap-10,gap+5):
            key(*str(n),'Get energy'); want(line()==f'{left} + {n} = {left+n}',f'{left} to {full}, tries {n}',line())
            want(f'That makes {left+n}.' in said() and str(full) in g.p.locator('.sr .sr-context').inner_text(),'  the words agree and the goal stays',said())
            if (left,full)==(65,95) and n<gap:
                g.shot('sum'); again(g); show(); want(line()==f'65 + {n} = {65+n}','  still true after closing the game',line())
                key('Help'); key('Back to repair'); want(line()==f'65 + {n} = {65+n}','  still true after Help',line())
        key(str(gap)[0]); want(line()==f'{left} + {str(gap)[0]} = ?','  the next key asks again',line())
        key(str(gap)[1],'Get energy'); g.w(300); want(g.ev("rehearsal.story.shuttleRepair.phase")=='share',f'  {gap} is right')

def typing(g):
    """The sum never says something false, at any key. The goal stays in the question and beside the bar."""
    line,said,key,start,show=firefly(g); BACK='Delete a digit'
    spots=lambda:g.ev("[...document.querySelectorAll('.sr .sr-equation output,.sr .sr-equation .sr-makes')].map(e=>{const r=e.getBoundingClientRect();return [r.x,r.width].map(Math.round)})")
    goal=lambda full:str(full) in g.p.locator('.sr .sr-context').inner_text() and f'Full {full}' in re.sub(r'\s+',' ',g.ev("document.querySelector('.sr').textContent"))
    def is_(now,name): want(line()==now and goal(full),name,line())
    for left,full in [(60,95),(55,85),(65,85),(50,85),(65,95),(55,75)]:
        right=full-left; a,b=str(right); start(left,full); ask=f'{left} + ? = {full}'; at=spots()
        is_(ask,f'{left} to {full}: nothing typed asks'); key('Get energy'); is_(ask,'  Get energy with nothing typed still asks')
        key(a); is_(f'{left} + {a} = ?','  one digit'); key(b); is_(f'{left} + {right} = ?','  the right number is not given away'); want(said()=='','  and nothing is said yet',said())
        key(BACK); is_(f'{left} + {a} = ?','  one digit deleted'); key(BACK); is_(ask,'  both deleted'); key(a,b,'Clear'); is_(ask,'  Clear')
        key('9','9'); is_(f'{left} + 99 = ?','  a big number'); want(spots()==at,'  nothing moves sideways',(at,spots()))
        key('Get energy'); is_(f'{left} + 99 = {left+99}','  sent: what it really makes'); want(spots()==at,'  still nothing moves',(at,spots()))
        key(BACK); is_(f'{left} + 9 = ?','  deleting a digit after a miss'); key('Get energy'); is_(f'{left} + 9 = {left+9}','  sent again'); key('Clear'); is_(ask,'  Clear after a miss')
        if (left,full)!=(65,95): continue
        key('2','0'); g.shot('typing'); again(g); show(); is_('65 + 20 = ?','  typed, then closed and opened'); key('Help','Back to repair'); is_('65 + 20 = ?','  typed, then Help')
        g.close(); go(g,'mess'); go(g,'dock'); show(); is_('65 + 20 = ?','  typed, then away and back')
        g.ev("()=>{window.spoke=[];speechSynthesis.speak=u=>spoke.push(u.text)}"); hear=lambda:(g.p.locator('.sr').get_by_role('button',name=re.compile('Read|Listen')).first.tap(),g.w(200),g.ev("spoke.at(-1)||''"))[2]
        said_=hear(); want('You entered 20 units' in said_ and '95' in said_ and '85' not in said_,'  read aloud while typing',said_)
        key('Get energy'); said_=hear(); want('That makes 85.' in said_,'  read aloud after sending',said_); g.shot('typing-sent')
        key('Help'); g.shot('typing-help'); key('Back to repair'); g.close(); go(g,'mess'); go(g,'dock'); show(); is_('65 + 20 = 85','  sent, then away and back')
        key('Clear','3','0','Get energy'); g.w(300); want(g.ev("rehearsal.story.shuttleRepair.phase")=='share','  30 is right')
        want('65 + 30 = ?' not in g.ev("document.querySelector('.sr').innerText"),'  no unfinished sum is left')

def bags(g):
    row=lambda:g.ev("[...document.querySelectorAll('#bag .word')].map(b=>b.textContent)")
    names=lambda:g.ev("invAll().map(t=>t.name)")
    go(g,'store',carry()); g.p.locator('#acts').tap(); g.w(300); want('Your bag is empty.' in g.p.locator('#bag').inner_text(),'an empty Bag says so'); g.p.locator('#acts').tap()
    go(g,'store',carry('bird','copy')); g.p.locator('#acts').tap(); g.w(300); g.shot('bag2')
    want(row()==['Inventory']+names() and len(names())==2 and 'empty' not in g.p.locator('#bag').inner_text(),'two things show',row())
    g.p.locator('#bag .item').first.tap(); g.w(500); want(tray(g)=='' and names()[0] in g.p.locator('.invdet h4').inner_text(),'a tap opens that thing in the Bag',names()[0]); g.shot('bagitem')
    g.p.locator('#leave').tap(); g.w(300)
    go(g,'store',carry('bird','copy','magnet','wrench','card','badge','keepsake')); g.p.locator('#acts').tap(); g.w(300); all=names()
    want(row()==['Inventory']+all[:4]+['+ 3 more'],'seven things fold',row()); g.p.locator('#bag .fold').tap(); g.w(300); g.shot('bag7')
    want(row()==['Inventory']+all+['fewer'] and tray(g)=='actions','and unfold',row())
    g.p.locator('#bag .invb').tap(); g.w(400); want(g.p.locator('.invgrid').count()>0 and tray(g)=='','Inventory opens the Bag'); g.p.locator('#leave').tap()
    # Something picked up in the room is there the next time Actions opens.
    go(g,'mess',carry()); g.spot('fridge'); g.choose('Yes, take it'); g.close(); g.p.locator('#acts').tap(); g.w(300); want(len(row())==2,'a new find shows',row())

def menus(g):
    aim=lambda:g.ev("$('aim').hidden?'':$('aim').textContent")
    go(g,'nav',{},(1000,840)); g.p.locator('#acts').tap(); g.w(300)
    verbs=[v for v in g.ev("[...document.querySelectorAll('#verbs [data-v]')].map(b=>b.dataset.v)") if v not in ('use','put','give','go')]; g.p.locator('#acts').tap(); print(verbs)
    for v in verbs:
        g.p.locator('#acts').tap(); g.w(200); b=g.p.locator(f'#verbs [data-v="{v}"]'); b.tap(); g.w(200)
        want(tray(g)=='' and 'Tap a person or object' in aim() and g.ev("$('acts').textContent")=='Actions ▾',f'{v}: the menu folds',aim())
        if v=='sit':
            g.shot('sit'); x=g.ev("rehearsal.world.here('chair').box"); want(not g.ev("([x,y])=>!!document.elementFromPoint(x,y)?.closest('#side')",g.xy((x[0]+x[2])/2,(x[1]+x[3])/2)),'the chair is in view')
            g.spot('chair'); g.w(300); print('    chair says:',g.text()[:120]); want(bool(g.text()) and 'Tap one thing' not in g.text(),'Sit, then the chair',g.text()); g.close()
        elif aim(): g.p.locator('#aim').tap(); g.w(150); want(not aim() and not g.ev("$('cmd').value"),'  × cancels it')
    # Opening Actions again keeps the word, so the list still works. Another opening starts clean.
    go(g,'mess',{},(1000,840)); g.spot('mugs'); g.close(); g.p.locator('#acts').tap(); g.w(200); g.p.locator('#verbs [data-v="look under"]').tap(); g.w(200); g.p.locator('#acts').tap(); g.w(300)
    want(g.ev("$('cmd').value").strip()=='look under' and 'Look under' in aim().capitalize(),'Actions again keeps the doing word',aim())
    w=g.ev("[...document.querySelectorAll('#nouns [data-w]')].map(b=>b.dataset.w)"); g.p.locator('#nouns [data-w="mugs"]').tap(); g.w(400); g.settle(); want('star mug' in g.text().lower() and tray(g)=='','Look under, then a word',(g.text(),w)); g.close()
    g.p.locator('#acts').tap(); g.w(200); want(not g.ev("$('cmd').value") and not aim(),'the next opening starts clean',aim()); g.p.locator('#acts').tap()

def floors(g,r):
    edge=lambda y:512-(y-473)*294/441
    go(g,r,{},(1000,740)); inside=g.ev("k=>{const r=rehearsal.world.rooms[k],a=[];for(let y=430;y<1000;y+=6)for(let x=0;x<2000;x+=10)if(rehearsal.engine.walkable(r,x,y))a.push([x,y]);return a}",'ks_'+r)
    door=lambda x,y:(590<=y<=750 and (x<620 or x>1380)) or (y>914 and 840<x<1160 and r in('shield','tunnel'))
    off=[p for p in inside if not door(*p) and (p[0]<edge(p[1])-1 or p[0]>2001-edge(p[1]) or p[1]>915)]
    want(len(inside)>1500 and not off,r+': the floor stops at the walls',(len(inside),off[:5]))
    dead=g.ev("([k,a])=>{const r=rehearsal.world.rooms[k];return a.filter((p,i)=>i%7===0&&!rehearsal.engine.findPath(r,[r.start.x,r.start.y],p))}",['ks_'+r,inside]); want(not dead,r+': the cadet can reach all of it',dead[:8])
    for x,y in ((220,65),(330,440),(1670,440),(110,880),(1890,880),(300,940),(1700,940)):
        g.tapxy(x,y)
        if g.ev("S.tally.room")!='ks_'+r: go(g,r,{},(1000,740)); continue
        t=g.text() or g.pic(); g.close(); a,b=g.ev("[S.tally.x,S.tally.y]"); want((a,b)!=(1000,740),f'{r}: tap {x},{y} walks',(a,b))
        if (x,y)==(220,65): g.shot('floor-'+r)
        want(door(a,b) or edge(b)-1<=a<=2001-edge(b) and b<=915,f'{r}: tap {x},{y}',(round(a),round(b),t[:40]))
    # Boots an older save left on the wall come back onto the floor.
    g.ev("([k])=>{Object.assign(S.tally,{room:k,x:300,y:470,layout:14});save()}",['ks_'+r]); again(g); a,b,l=g.ev("[S.tally.x,S.tally.y,S.tally.layout]"); want(l==16 and a>=edge(b),r+': an older save steps off the wall',(a,b,l))

def shelf(g):
    """The Crawl Tunnel's work shelf. Wherever the cadet stops, no shelf leg shows between their boots."""
    at=lambda:g.ev("[S.tally.x,S.tally.y]"); T='ks_tunnel'
    go(g,'tunnel',carry('bird'),(1000,740)); art=g.ev("rehearsal.world.rooms.ks_tunnel.furniture"); print('    footprint',art)
    # The shelf is low enough to sit on: under half the cadet's height beside it. The hose is narrower than the shelf.
    tall=g.ev("rehearsal.engine.depthH(rehearsal.world.rooms.ks_tunnel,540)"); sw,sh,hw=g.ev("()=>{const e=k=>document.querySelector(`[data-prop=${k}]`).style;return [parseFloat(e('shelf').width),parseFloat(e('shelf').height),parseFloat(e('pipe').width)]}")
    want(sh<tall/2 and hw<sw<tall,'the shelf is low enough to sit on and the hose fits on it',(tall,sw,sh,hw))
    # The painted feet of the front legs, from the picture: left, right and bottom.
    legs=[(1266,1275,487),(1385,1394,487)]
    # Clear means the leg is higher than the boots, or outside the cadet's hands.
    clear=lambda x,y:all(y-46>=foot or x+42<=l or x-42>=r for l,r,foot in legs)
    pts=g.ev("()=>{const r=rehearsal.world.rooms.ks_tunnel,a=[];for(let y=470;y<700;y+=3)for(let x=1050;x<1750;x+=5)if(rehearsal.engine.walkable(r,x,y))a.push([x,y]);return a}")
    want(len(pts)>1000 and not [p for p in pts if not clear(*p)],'nowhere to stand shows a leg between the boots',[p for p in pts if not clear(*p)][:6])
    dead=g.ev("a=>{const r=rehearsal.world.rooms.ks_tunnel;return a.filter((p,i)=>i%9===0&&!rehearsal.engine.findPath(r,p,[r.start.x,r.start.y]))}",pts); want(not dead,'the cadet can walk away from all of it',dead[:6])
    for i,x in enumerate((1170,1215,1245,1330,1385,1415,1445,1480)):
        g.ev("([x])=>{S.tally.x=x>1500?1500:x;S.tally.y=740;save()}",[x]); again(g); g.tapxy(x,505); a=at(); t=g.text() or g.pic(); g.close(); want(clear(*a) and a[1]<700,f'up to the shelf at {x}',[round(v) for v in a]+[t[:30]])
        if i in (2,5): g.shot(f'shelf-{i}')
    for x,y in ((1600,620),(1130,520),(1500,560),(1180,500),(1420,560)): g.tapxy(x,y); a=at(); g.close(); want(clear(*a),f'round it, by {x},{y}',[round(v) for v in a])
    go(g,'tunnel',{},(1000,740)); g.spot('pipe'); want('A coil of hose.' in told(g),'the hose answers',told(g)); g.shot('shelf-hose'); g.close(); a=at(); want(clear(*a),'  and the cadet stands clear',a)
    g.spot('shelf'); want('low enough to sit on' in told(g),'the shelf answers',told(g)); g.close()
    for d in g.ev("rehearsal.world.rooms.ks_tunnel.spots.filter(s=>s.exit).map(s=>[s.id,s.exit.to])"):
        go(g,'tunnel',{'loose':True},(1480,560)); g.spot(d[0])
        if 'Follow the tracks' in g.buttons(): g.choose('Follow the tracks')
        g.settle(); g.w(600); g.close()
        want(g.ev("S.tally.room")==d[1],f'from the shelf through {d[0]}',g.ev("S.tally.room"))
    # Boots that an older save left among the legs come out in front. So would a dropped thing.
    lost=g.ev("""()=>{const r=rehearsal.world.rooms.ks_tunnel,w=rehearsal.engine.walkable,bad=[];
      for(let l=1;l<16;l++)for(let y=440;y<1000;y+=7)for(let x=0;x<2000;x+=11){
        const f=r.formerFloor.find(({from,box:[a,b,c,d]})=>from===l&&x>=a&&x<=c&&y>=b&&y<=d);
        if(f&&!(w(r,...f.feet)&&w(r,...f.drop)))bad.push([l,x,y])}return bad}"""); want(not lost,'from every older layout, each step out ends on the floor',lost[:6])
    for l,x,y in ((14,1205,500),(14,1480,505),(15,1155,500),(15,1205,500),(15,1331,505),(15,1480,505),(15,1500,520)):
        g.ev("([x,y,l])=>{Object.assign(S.tally,{room:'ks_tunnel',x,y,layout:l});rehearsal.story.room='tunnel';kisTab.store('kis-fg-story-01',JSON.stringify(rehearsal.story));save()}",[x,y,l]); again(g); a=at()
        want(g.ev("[S.tally.room,S.tally.layout]")==[T,16] and clear(*a) and a[1]<600,f'a save from layout {l} at {x},{y} steps out',a)

def pips(g):
    have=lambda:g.ev("rehearsal.story.pocket.includes('pippass')")
    for asked,line in ((False,'You found my key card before I even asked!'),(True,'That’s my key card!')):
        go(g,'engine',{**carry('pippass','bird'),'open':True,'pipAsked':asked}); bag(g,'pippass'); g.spot('tools'); t=g.text(); g.shot('pip-'+('asked' if asked else 'new'))
        want(line in t and 'Can I have it back? I need to open the tool cupboard.' in t and 'Give Pip the key card' in g.buttons(),'Pip notices his card',(t,g.buttons())); want(have(),'  and the child still has it')
        g.w(300); g.choose('Leave'); g.close(); want(have(),'  Leave keeps it')
    n=g.ev("S.cards.length"); bag(g,'pippass'); g.spot('tools'); g.choose('Give Pip the key card'); g.w(700); want('Now I can get my tools.' in (g.text()+g.ev("document.body.innerText")) and not have(),'giving it opens the cupboard',g.text()[:80])
    for _ in range(20):
        if g.ev("S.cards.length")>n: break
        g.w(200)
    want(g.ev("S.cards.length")==n+1,'and earns one card'); g.shot('pip-given'); again(g); want(not have() and g.ev("S.cards.length")==n+1,'once, after opening again')
def wrongs(g):
    have=lambda:g.ev("rehearsal.story.pocket.includes('pippass')"); NEW='That doesn’t work here. You keep it in your bag.'
    for room,spot in (('engine','core'),('dock','rescue_monitor'),('store','chest'),('mess','fridge')):
        go(g,room,{**carry('pippass'),'open':True}); bag(g,'pippass'); g.spot(spot); want(told(g)==NEW and have(),f'{room} {spot}: the new line',told(g)); g.close()
    go(g,'engine',{**carry('bird'),'open':True}); bag(g,'bird'); g.spot('tools'); want(told(g)==NEW,'another thing on the cupboard',told(g))

with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port); g.close()
    if part in ('dock','shield','tunnel','store'): floors(g,part)
    else: {'sum':sums,'typing':typing,'shelf':shelf,'bag':bags,'menu':menus,'pip':pips,'wrong':wrongs}[part](g)
    want(not g.errors,'no errors',g.errors)
print('FAILED '+', '.join(bad) if bad else 'PASS'); sys.exit(bool(bad))

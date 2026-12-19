"""Isolated three-door Crew Mess blocking study. Uses Tally's actual guest control loop."""
import argparse,json,sys
from pathlib import Path
here=Path(__file__).resolve().parent
shared=here.parents[3]/'mechanics'
sys.path.insert(0,str(shared))
from preview import build, serve, IMAGES, CSP, asset

def definition(revised=False,threshold=False,mustard=False,play=False):
    if play: revised=threshold=mustard=True
    data=json.loads((shared/'example.json').read_text())
    def room(kind,name,include):
        r=json.loads(json.dumps(data['rooms'][kind]))
        r['spots']=[s for s in r['spots'] if s['id'] in include]
        r.update(name=name,hint='Look around the room or try another door.')
        for key in ('formerFloor','readyHint'):r.pop(key,None)
        return r
    dock=room('labdock','Arrival Dock',['hallway','stores','eastbay','vessel'])
    mess=room('labhall','Crew Mess',['westhall','easthall','backtodock'])
    mess.update(lit='entry_lit_nosuit',dark='entry_dark_nosuit',start=dict(x=1000,y=868,face='back'))
    # Each outer room is only a return approach. Only the Mess has three usable exits.
    engine=room('labdock','Engine Bay',['eastbay'])
    survey=room('labhall','Survey Room',['westhall'])
    engine['spots'][0]['id']='engineback'
    survey['spots'][0]['id']='surveyback'
    rooms=dict(breakfast=mess,arrival=dock,motor=engine,research=survey)
    if threshold:
        mess['name']='Dining Hall'
    def spot(r,id):return next(x for x in rooms[r]['spots'] if x['id']==id)
    def pair(a,ida,b,idb,dx,dy,in_a,in_b):
        for r,key,to,dest,x,y,walk in [(a,ida,b,idb,dx,dy,in_b),(b,idb,a,ida,-dx,-dy,in_a)]:
            obj=spot(r,key)
            obj.pop('requires',None)
            obj.update(name=rooms[to]['name'].lower(),text='The way to '+rooms[to]['name']+'.',
                       exit=dict(to=to,dx=x,dy=y,enter=spot(to,dest)['stand'],walkIn=walk))
    pair('breakfast','backtodock','arrival','hallway',0,1,[1000,857],[1020,605])
    pair('breakfast','westhall','motor','engineback',-1,0,[613,650],[1370,660])
    pair('breakfast','easthall','research','surveyback',1,0,[1387,650],[620,650])
    if threshold:
        # Negative control. Even a larger box cannot receive taps in the reserved band.
        spot('breakfast','backtodock')['box'][3]=1125
    for key,name,box,stand in [
        ('cooler','fridge',[589,112,809,434],[702,518]),
        ('cook','bea',[857,130,1005,396],[893,519]),
        ('cups','mugs',[1188,235,1468,386],[1350,525]),
        ('parcel','parcel',[1012,294,1176,431],[1110,511]),
        ('island','photo',[427,350,560,485],[606,605])]:
        mess['spots'].append(dict(id=key,name=name,box=box,stand=stand,face='back',text='Look closer.'))
    if mustard:
        spot('breakfast','cooler').update(item='mustard',label='mustard',
            words=['jar','mustard'],text='You see a jar of mustard. Do you want to take it?',
            empty='The shelf is empty.',description='A jar of mustard.')
    if play:
        mess.update(edgeExit='backtodock',hint='Try a door or look at something near Bea.')
        spot('breakfast','cups')['examine']={'under':'Each mug has a name underneath. The star mug says “Jo”.'}
        spot('breakfast','parcel')['words']=['present','gift']
    if revised:
        # Stand beside the mug rather than in front of its picture.
        spot('breakfast','parcel').update(stand=[1190,543],face='left')
    # Rear counter occupies the old sealed doorway. The projecting fridge
    # occupies real floor between the aisle and back wall, even with its door shut.
    mess['blocks'].append([[584,420],[810,420],[810,475],[584,475]])
    mess['furniture'].append([590,420,806,473])
    return dict(roomControls=play,id='dining-hall' if play else 'breakfast-study',name='Dining Hall' if play else 'Dining Hall walk' if threshold else 'Crew Mess walk',start='breakfast',rooms=rooms,
                mission='Explore the room. Go out and come back when you like.',
                control='You can visit the rooms on both sides and the dock below.',
                hint='Look for something you can use.')
def page(client,revised=False,threshold=False,mustard=False,play=False):
    if play: revised=threshold=mustard=True
    html=build(definition(revised,threshold,mustard,play),client)
    def change(anchor,more):
        nonlocal html
        assert html.count(anchor)==1,anchor
        html=html.replace(anchor,anchor+'\n'+more)
    # Only add content to the isolated host. Keep the original movement,
    # interaction dispatch, door travel, saving and dialogue functions.
    change('if (gear.offer(s)) return true;', 'if (breakfastAction(id)) return true;')
    change('store(); gear.draw(); drawWords();','stageBreakfast();')
    change('gear.changed();drawStatus();', 'stageBreakfast();')
    change('const gear=stationItems(world,engine,store);', (here/'fixtures.js').read_text())
    if play:
        # The trial has a jar drawing but no final item sheet. Give both Bag
        # sizes the same picture as the shelf, without changing other items.
        change("const invPic = (t, size) => {", """if (t.id==='tp:mustard') return 'data:image/svg+xml,'+encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="19" y="21" width="62" height="70" rx="14" fill="#ffc54f" stroke="#211e39" stroke-width="4"/><rect x="18" y="11" width="64" height="17" rx="5" fill="#c65536" stroke="#211e39" stroke-width="4"/><rect x="18" y="42" width="64" height="32" fill="#fff6db"/><path d="M35 69V49L50 62L65 49V69" stroke="#213254" fill="none" stroke-width="6"/></svg>');""")
        change("host.appendChild(el);\n  }", """prop(690,912,630,200,10,
          '<path d="M0 10H100" stroke="#ffd874" stroke-width="4"/>'+
          '<path d="M41 19L50 36L59 19 M41 40L50 57L59 40" fill="none" stroke="#ffeab2" stroke-width="4"/>');""")
    elif threshold:
        # Show the end of the floor above the guest engine's reserved band.
        change("host.appendChild(el);\n  }", """prop(690,906,630,83,10,
          '<path d="M0 10H100M0 90H100" stroke="#f7c356" stroke-width="6"/>'+
          '<path d="M40 22L50 68L60 22" fill="none" stroke="#fff3cc" stroke-width="6"/>');
        prop(0,1000,2000,125,10,'<rect width="100" height="100" fill="#122537"/>');""")
    if mustard:
        # Keep tOfferFind's own callbacks and duplicate guard. Adapt only the
        # wording of the two buttons in this in-memory, single-item study.
        change("gear.changed(); tSay('You put the '+s.label+' in your bag.');","stageBreakfast();")
        a=html.index('function tOfferFind(')
        b=html.index('function tSpot(',a)
        offer=html[a:b]
        for old,new in [("['Take '+label,","['Yes, take it',"),("['Leave it here',()=>tSay('You leave it where it is. You can come back for it.')","['No, leave it',()=>tSay('You leave the mustard in the fridge.')")]:
            assert offer.count(old)==1,old
            offer=offer.replace(old,new)
        html=html[:a]+offer+html[b:]
    return html

if __name__=='__main__':
    opt=argparse.ArgumentParser()
    opt.add_argument('--client',type=Path)
    opt.add_argument('--images',type=Path,default=IMAGES)
    opt.add_argument('--port',type=int,default=8341)
    opt.add_argument('--revised',action='store_true')
    opt.add_argument('--threshold',action='store_true')
    opt.add_argument('--mustard',action='store_true')
    opt.add_argument('--play',action='store_true',help='Current Dining Hall with all controls enabled')
    args=opt.parse_args()
    serve(page(args.client,args.revised,args.threshold,args.mustard,args.play),args.images,args.port)

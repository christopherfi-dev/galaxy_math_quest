"""Open the jar by touch, tilt it, and photograph the slosh. Dots must stay in the water, and water must stay level at the end."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out=sys.argv[1:3]; calm=len(sys.argv)>3
SIZES['small']=(308,520)
with sync_playwright() as pw:
    g=Play(pw,dev,out,scale=2)
    if calm: g.p.emulate_media(reduced_motion='reduce')
    g.close()
    for r,d in (('mess','dock_mess'),('survey','mess_survey')):
        for _ in range(4):
            if g.ev('rehearsal.story.room')==r: break
            g.close(); g.spot(d); g.w(500)
    g.close(); g.spot('sample'); print(g.text()[:90],g.buttons())
    g.p.get_by_role('button',name='Tilt the jar',exact=True).first.tap()
    box=lambda:g.p.locator('.sloshJar')
    ang=lambda:g.ev("document.querySelector('.sloshJar [data-jar]').getAttribute('transform')")
    box().wait_for(timeout=4000)
    fit=g.ev("(()=>{const m=document.querySelector('dialog[open]'),b=[...m.querySelectorAll('button')].filter(b=>b.offsetParent);return [m.scrollHeight-m.clientHeight,b.map(x=>Math.round(x.getBoundingClientRect().bottom)),innerHeight]})()"); print('fit',fit)
    if calm:
        a=ang(); g.w(900); g.shot('jar-calm'); assert ang()==a and '-20' in a; assert not g.errors; print('CALM PASS'); sys.exit()
    # every frame for 6 s: angle, biggest swing of the surface, any dot outside the water
    rec="""ms=>new Promise(done=>{const j=document.querySelector('.sloshJar'),t0=performance.now(),o=[];const f=()=>{
      const t=performance.now()-t0,a=parseFloat(j.querySelector('[data-jar]').getAttribute('transform').slice(7));
      const P=j.querySelector('[data-top]').getAttribute('d').slice(1,-1).split('L').map(q=>q.split(' ').map(Number)),L=P[0],R=P[24];
      const slope=Math.atan2(R[1]-L[1],R[0]-L[0])*180/Math.PI+a;const w=j.querySelector('[data-water]');
      const out=[...j.querySelectorAll('circle')].filter(c=>{const q=j.querySelector('svg').createSVGPoint();q.x=+c.getAttribute('cx');q.y=+c.getAttribute('cy');return!w.isPointInFill(q)}).length;
      o.push([Math.round(t),+a.toFixed(1),+slope.toFixed(1),out]);t<ms?requestAnimationFrame(f):done(o)};f()})"""
    def report(name,o):
        print(name,'frames',len(o),'jar',min(x[1] for x in o),max(x[1] for x in o),'surface',min(x[2] for x in o),max(x[2] for x in o),'last',o[-1],'dots out',max(x[3] for x in o)); return o
    o=report('open',g.ev(rec,6000)); 
    assert max(abs(x[2]) for x in o)>8 and abs(o[-1][2])<2.5 and max(x[3] for x in o)==0
    g.shot('jar-rest')
    box().tap(); o=report('tap',g.ev(rec,6000)); assert max(abs(x[2]) for x in o)>8 and abs(o[-1][1]+20)<1.5 and max(x[3] for x in o)==0
    box().tap(); b=box().bounding_box(); clip=dict(x=b['x'],y=b['y'],width=b['width'],height=b['height'])
    for i in range(8): g.p.screenshot(path=f'{out}/{dev}-slosh{i}.png',clip=clip); g.w(60)
    print(g.buttons()); g.choose('Back'); print(g.buttons()); assert not g.errors,g.errors; print('PASS')

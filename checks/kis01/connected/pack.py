"""Assemble the walking design study from the pinned Tally guest and the picture story."""
import argparse,base64,json,sys
from pathlib import Path
here=Path(__file__).resolve().parent
shared=here.parents[2]/'mechanics'
story=here.parent/'discoveries'
sys.path.insert(0,str(shared))
from preview import source, IMAGES

def build(client=None,images=IMAGES):
    html=source(client).replace('trail-demo-gmq-', 'gmq-rehearsal-kis-connected-01-')
    def once(old,new):
        nonlocal html
        assert html.count(old)==1,old
        html=html.replace(old,new)
    pictures={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode()
              for p in sorted(images.glob('cadet_[1234]_*.webp'))}
    assert 'cadet_1_front' in pictures
    pictures['robot']='data:image/webp;base64,'+base64.b64encode((images/'robot.webp').read_bytes()).decode()
    pictures['dockShip']='data:image/webp;base64,'+base64.b64encode((here.parent/'story/ship.webp').read_bytes()).decode()
    power=here.parent/'power'
    survey=here.parent/'survey'
    fuel=here.parent/'navigation/fuel'
    signal=here.parent/'navigation/signal'
    sys.path.insert(0,str(signal))
    from scout_art import scout_art
    drawing=(power/'air'/'bay.css').read_text()+(power/'swap'/'swap.css').read_text()+(signal/'game.css').read_text()+(fuel/'simulator.css').read_text()+(survey/'flight.css').read_text()+(here.parent/'engine/heat.css').read_text()+(power/'schematic.css').read_text().replace('.schematic','#closeLook .schematic')
    header='<meta charset="utf-8">'
    assert html.startswith(header)
    html=header+"""<meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <style>"""+drawing+(here/'close.css').read_text()+'</style><script>const roomArt='+json.dumps(pictures,separators=(',',':'))+';</script>'+html[len(header):]
    once('function bgSrc(name, bigW) {','function bgSrc(name, bigW) { if(window.stationRooms?.[name])return window.stationRooms[name];')
    once('function sprSrc(name) {','function sprSrc(name) { if(roomArt[name])return roomArt[name];')
    once('const invPic = (t, size) => {','const invPic = (t, size) => { if(window.stationIcons?.[t.id])return stationIcons[t.id];')
    # Keep the existing Tally companion trail. This wheeled robot has no
    # jumping idle animation. Let a following robot yield taps to scenery.
    once('S.robotFlip, S.robotAwake ? -Math.abs(Math.sin(performance.now() / 160)) * 6 : 0','S.robotFlip, 0')
    once("var st = k === 'robot' ? [S.rx - 90, S.ry + 40]", "var st = k === 'robot' ? [S.rx - 132, S.ry + 40]")
    once('var k = hitThing(x, y);', '''var k = hitThing(x, y);
    if(k==='robot' && S.robotAwake && ROOMS[S.room].spots.some(sp=>(!sp.when||sp.when(S))&&inBox(x,y,sp.box)))k=null;''')
    controls='\n'.join((shared/f).read_text() for f in ('world.js','items.js','room-controls.js','shell.js'))
    # The story renders into a private template. The walking scene takes the
    # interaction panel only, so a room can never change via the paper links.
    adapter="""const rehearsal=(function(giveCard){
    const root=window.document.createElement('main');
    root.innerHTML='<header><h1></h1><button id="map"></button><button id="bag"></button></header><div id="scene"></div><div id="box"><p id="msg" role="status"></p><div id="actions"></div></div><nav></nav><button id="reset"></button><span id="save"></span>';
    const cache=Object.fromEntries([...root.querySelectorAll('[id]')].map(x=>[x.id,x]));
    const document={getElementById:id=>cache[id]||cache.box.querySelector('#'+id),
      querySelector:q=>root.querySelector(q),createElement:t=>window.document.createElement(t)};
    """
    source_js='\n'.join((story/f).read_text() for f in ('rooms.js','art.js','lock.js','story.js'))
    for old,new in [
      ('...photos,leave]',"...photos,['Scout’s photo',askBeaAboutSignal],leave]"),
      ('spec=definition()', 'spec=withWorkshop(definition())'),
      ("key='kis-between-flights-v1'", "key='kis-connected-story-01'"),
      ("b.onclick=fn;", "b.onclick=panel.id==='numbers'?fn:()=>present(fn);"),
      ("s.room=to;if(!s.seen.includes(to))s.seen.push(to);\n show();idle();", "goThere(spot.id);"),
      ("if(e.key==='Enter')check()", "if(e.key==='Enter')present(check)"),
      ('show();idle();\n\nfunction picture','function picture')]:
        assert source_js.count(old)==1,old
        source_js=source_js.replace(old,new)
    # The equipment uses the same rock arrays and ship as the practice study.
    practice=(here.parent/'flight-checks/index.html').read_text()
    import re
    pairs=re.findall(r'[{]rows:(\d+),width:(\d+),',practice)
    assert len(pairs)==4 and pairs[0]==('4','3')
    picture=practice[practice.index('function stars('):practice.index('function sectors(')]
    arrays=[dict(rows=int(r),width=int(w)) for r,w in pairs]
    adapter+='const formations='+json.dumps(arrays)+';'+picture
    target=here.parent/'weapons/targets'
    page=(target/'wall.html').read_text()
    css=page.split('<style>',1)[1].split('</style>',1)[0].replace(':root',':host')
    main=page[page.index('<main>'):page.index('</main>')+7]
    css+='''
    :host{display:block;color:var(--text);width:100%}
    main{width:100%;margin:0}
    header{margin-bottom:10px}
    #grid{max-width:52dvh;margin:auto}
    #intro:has(details[open])>:not(details){display:none}
    @media(max-width:700px){#grid{max-width:38dvh}aside{padding:9px}}
    '''
    adapter+='const targetTemplate='+json.dumps('<style>'+css+'</style>'+main)+';'
    adapter+='\n'.join((target/f).read_text() for f in ('rules.js','wall.js'))
    adapter+='\n'.join((power/f).read_text() for f in ('wires.js','schematic.js'))
    adapter+='\n'.join((here.parent/'engine'/f).read_text() for f in ('heat.js','scan.js'))
    adapter+='\n'.join((survey/f).read_text() for f in ('routes.js','sky.js','flight.js'))
    adapter+='\n'.join((fuel/f).read_text() for f in ('fuel.js','instruments.js','simulator.js'))
    adapter+='\n'.join((power/'swap'/f).read_text() for f in ('model.js','crew.js','illustrations.js','play.js'))
    adapter+='\n'.join((power/'air'/f).read_text() for f in ('model.js','panel.js','play.js'))
    adapter+=scout_art()+'\n'.join((signal/f).read_text() for f in ('route.js','pictures.js','game.js'))
    scene='\n'.join((here/f).read_text() for f in ('layout.js','cradle.js','scenery.js','crew.js','arrival.js','workshop.js','shield.js','mat-model.js','mat.js','circuit-model.js','circuit.js','racks-model.js','racks.js','plugs-model.js','plugs.js','heat.js','starmap.js','fuel.js','signal.js','allocation.js','emergency.js','target.js','connect.js'))
    once('netWhenIn(caseInit);',controls+'\n'+adapter+source_js+'\n'+scene+'\n})(card);')
    return html
if __name__=='__main__':
    opt=argparse.ArgumentParser()
    opt.add_argument('--client',type=Path)
    opt.add_argument('--images',type=Path,default=IMAGES)
    opt.add_argument('out',type=Path)
    args=opt.parse_args()
    args.out.write_text(build(args.client,args.images))

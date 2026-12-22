"""For isolated touch tests only. Start at the dock with a working plug panel."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
def fixture(path,stage="ready"):
    html=path.read_text()
    start='const rehearsal=(function(giveCard,storeShip){'
    assert html.count(start)==1
    html=html.replace(start,'''const firstTestVisit=S.kisOpening==="choose";
    if(firstTestVisit){
      S.kisOpening="done";S.cadet=1;S.ship="Skylark";
    }
    '''+start)
    html=html.replace("const plugKinds=", '''if(firstTestVisit){
      plugs.started=true;
      plugs.order=[0,1,2,3].map(k=>plugs.slots.filter(n=>n===k).length);
      GMQPlugs.test(plugs);
    }
    const plugKinds=''')
    html=html.replace('||GMQHeat.fresh();','||({...GMQHeat.fresh(),spots:[2,7,5,8],other:0});')
    if stage!="plugs":
        html=html.replace('const coolReport=',"""if(firstTestVisit){
          scan.started=true;
          scan.bars=scan.spots.slice();
          GMQHeat.act(scan,'check');GMQHeat.act(scan,'first',3);
          GMQHeat.act(scan,'digit',6);GMQHeat.act(scan,'send');
        }
        const coolReport=""")
    if stage in ("complete","log"):
        html=html.replace('function starFace()',"""if(firstTestVisit){
           trip.maps=[[[5,10]],[[10,5,1],[25,5,1]],[[10,10,10,5,5],[1,10,5,25,1]]];
           for(let i=0;i<3;i++){
             if(i)GMQRoutes.act(trip,'choose',trip.maps[i].findIndex(a=>a.reduce((x,y)=>x+y)<=40));
             for(const n of String(GMQRoutes.selected(trip).reduce((x,y)=>x+y)))GMQRoutes.act(trip,'digit',+n);
             GMQRoutes.act(trip,'fly');
             if(i<2)GMQRoutes.act(trip,'next');
           }
           """+("""GMQRoutes.act(trip,'next');GMQRoutes.act(trip,'digit',7);
           GMQRoutes.act(trip,'digit',1);GMQRoutes.act(trip,'fly');""" if stage=="log" else "")+"""
        }
        function starFace()""")
    return html.replace('})(card,save);kisBegin();','})(card,save);if(firstTestVisit){delete S.kisEngine.notice;S.cards.forEach(c=>delete c.unseen);save()}kisBegin();')
if __name__=='__main__':
    Path(sys.argv[1]).write_text(fixture(Path(sys.argv[2]) if len(sys.argv)>2 else here/"KIS-Cadet.html","complete"))

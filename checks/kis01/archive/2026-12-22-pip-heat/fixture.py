"""For isolated touch tests only. Start at the dock with a working plug panel."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
def fixture(path):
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
    return html.replace('})(card,save);kisBegin();','})(card,save);if(firstTestVisit){delete S.kisEngine.notice;S.cards.forEach(c=>delete c.unseen);save()}kisBegin();')
if __name__=='__main__':
    Path(sys.argv[1]).write_text(fixture(Path(sys.argv[2]) if len(sys.argv)>2 else here/"KIS-Cadet.html"))

"""For isolated touch tests only. Start at the dock with a fitted Shield."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
previous=here.parent/'2026-12-22-shield-play'/'KIS-Cadet.html'
def fixture(path):
    html=path.read_text()
    start='const rehearsal=(function(giveCard,storeShip){'
    assert html.count(start)==1
    html=html.replace(start,'''const firstTestVisit=S.kisOpening==="choose";
    if(firstTestVisit){
      S.kisOpening="done";S.cadet=1;S.ship="Skylark";
      Object.assign(S.done,{battle:true,calib:true,grid:true});
      S.kisShield={choice:{i:3,how:"draw"}};
      S.pvN=1;S.pv={Shield:{i:3,how:"draw",n:1}};
    }
    '''+start)
    return html.replace('})(card,save);kisBegin();','})(card,save);if(firstTestVisit){S.cards.forEach(c=>delete c.unseen);save()}kisBegin();')
if __name__=='__main__':
    Path(sys.argv[1]).write_text(fixture(Path(sys.argv[2]) if len(sys.argv)>2 else previous))

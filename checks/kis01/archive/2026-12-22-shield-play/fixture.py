"""Disposable offline play session, eligible for Rae, for a fresh reviewer."""
from pathlib import Path
import sys

def fixture(game):
    assert game.count('battle:AsteroidField.draw()')==1
    game=game.replace('battle:AsteroidField.draw()', 'battle:AsteroidField.restore({step:4,variant:2})')
    game=game.replace('const rehearsal=(function(giveCard,storeShip){','''if(S.kisOpening==="choose"){
    S.kisOpening="done";S.cadet=1;S.ship="Skylark";
    Object.assign(S.done,{battle:true,calib:true,grid:true});
    }
    const rehearsal=(function(giveCard,storeShip){''')
    return game.replace('})(card,save);kisBegin();','})(card,save);S.cards.forEach(c=>delete c.unseen);save();kisBegin();')

if __name__=='__main__':
    Path(sys.argv[1]).write_text(fixture(Path(__file__).with_name('KIS-Cadet.html').read_text()))

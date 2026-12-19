"""Rebuild the phone review. Needs ReportLab and Open Sans as in connected/maps.py."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics as fonts
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

archive=Path(__file__).resolve().parents[1]/'archive'
mat=archive/'2026-12-19-mat/evidence'
wire=archive/'2026-12-19-circuit'
rack=archive/'2026-12-19-racks'
for f in ['Regular','Bold','ExtraBold']:
    fonts.registerFont(TTFont(f,'/usr/share/fonts/truetype/open-sans/OpenSans-'+f+'.ttf'))
c=canvas.Canvas(str(rack/'KIS-Picture-Review.pdf'),pagesize=(420,736),invariant=True)
c.setTitle('KIS Station | What happens when I come back?')
c.setAuthor('Galaxy Math Quest')
navy='#0A192F'
mint='#79EFDB'
light='#F1F7FF'
gold='#FFDA7F'
grey='#ACCAE4'
def line(x,y,s,size=16,f='Regular',col=light):
    assert fonts.stringWidth(s,f,size)<=420-x-14,s
    c.setFillColor(HexColor(col));c.setFont(f,size);c.drawString(x,y,s)
def para(y,s,size=17,face='Regular',limit=4):
    lines=simpleSplit(s,face,size,372)
    assert len(lines)<=limit,lines
    for j,t in enumerate(lines):line(24,y-j*(size+6),t,size,face)
def page(i,room,title,pic,caption,prompt):
    c.setFillColor(HexColor(navy));c.rect(0,0,420,736,stroke=0,fill=1)
    line(22,705,'KIS    /    '+room.upper(),12,'Bold',mint)
    line(354,705,str(i)+'   /   5',12,'Bold',grey)
    line(21,662,title,26,'ExtraBold')
    c.drawImage(str(pic),14,346,width=392,height=294)
    c.setStrokeColor(HexColor('#396481'));c.rect(14,346,392,294)
    para(315,caption)
    line(24,202,'WATCH THE FIRST MOVE' if i>1 else 'NEXT PLAYTEST',12,'ExtraBold',gold)
    para(174,prompt,17,'Bold',3)
    c.setStrokeColor(HexColor('#28445D'));c.line(22,98,398,98)
    line(22,76,'Offline design study   /   19 December 2026',12,'Bold',grey)
    line(22,55,'The public games below use their existing builds.',12,'Regular',grey)
    for x,title,url in [(22,'Play KIS 07','kis-demo'),(224,'Play Tally Station','tally-demo')]:
        line(x,23,title,15,'Bold',mint)
        c.linkURL('https://christopherfi-dev.github.io/galaxy_math_quest/'+url+'/',(x-4,7,x+171,46),relative=0,thickness=0)
    c.showPage()

page(1,'Station walk','Can I come back later?',wire/'player/000.jpg',
     'Seven of the 15 maths jobs now work in the walk. Three used to forget unfinished work. Here is what a returning pilot can see.',
     'Let the child choose a first stop. Notice what catches their eye before offering a hint.')
page(2,'Arrival Dock','Keep my first idea',mat/'1024-reload.jpg',
     'The pilot entered 6, put one token on the shield and left. The 6, the token and the Add 1 tool are all still there after a reload.',
     'Can the child show whether five groups of six will use all 35 tokens?')
page(3,'Power Bay','The 9 moved',wire/'player/023.jpg',
     'An AI player wired 957, then 597. Two wires on 597 survived a reload. We fixed the old room message shown below the panel.',
     'Ask what changed for the 9. Which digit kept its job when the number changed?')
page(4,'Weapons Bay','Two spares, one mistake',rack/'evidence/1024-miss.jpg',
     'Each + marks a spare. One completes a pair. The other starts a row on its own. Both choices survive a trip away and a reload.',
     'Which spare would you take back? What would happen if you removed the other one?')
page(5,'Weapons Bay','Step back from the rack',rack/'evidence/1024-shelf.jpg',
     'The wall shows the same counters. The pilot stands far enough back to see all five racks. Nia walks near the model ship.',
     'Can a child find the same two spares on the wall? Watch where they tap to return.')
c.save()

"""A tap-through sample for phone viewers. Share the exact browser screenshots."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

out=Path(__file__).resolve().parents[1]/'archive/2026-12-20-stars'
c=Canvas(str(out/'Star-Map.pdf'),pagesize=(416,708),invariant=True)
c.setTitle('KIS Station | Fly the Star Map')
c.setAuthor('Galaxy Math Quest')
for face in ['Regular','Bold','ExtraBold']:
    pdfmetrics.registerFont(TTFont(face,'/usr/share/fonts/truetype/open-sans/OpenSans-'+face+'.ttf'))

def text(y,s,size=19,face='Regular',col='#F0F7FF',limit=3):
    lines=simpleSplit(s,face,size,368)
    assert len(lines)<=limit,lines
    c.setFont(face,size)
    c.setFillColor(HexColor(col))
    for j,line in enumerate(lines):
        c.drawString(24,y-j*(size+5),line)

def page(n,title,pic,top,story,math,ask,choices):
    c.bookmarkPage(str(n))
    c.addOutlineEntry(title,str(n))
    c.setFillColor(HexColor('#08192C'))
    c.rect(0,0,416,708,stroke=0,fill=1)
    text(677,'KIS STATION    /    STAR MAP',12,'ExtraBold','#91F2D7',1)
    c.drawRightString(390,677,str(n)+'   /   8')
    text(628,title,26,'ExtraBold',limit=1)
    c.saveState()
    view=c.beginPath()
    view.rect(13,412,390,192)
    c.clipPath(view,stroke=0)
    c.drawImage(str(out/'evidence/bench'/('390-'+pic+'.jpg')),13,604+top-844,390,844)
    c.restoreState()
    text(379,story)
    c.setFillColor(HexColor('#143352'))
    c.roundRect(24,245,368,61,12,stroke=0,fill=1)
    c.setFillColor(HexColor('#9DF5DF'))
    c.setFont('ExtraBold',22)
    assert c.stringWidth(math,'ExtraBold',22)<350
    c.drawCentredString(208,268,math)
    text(204,ask,19,'Bold','#FFE5A3')
    for j,(label,target) in enumerate(choices):
        width=178 if len(choices)>1 else 368
        x=24+j*190
        c.setFillColor(HexColor('#FFDA7B'))
        c.roundRect(x,53,width,60,12,stroke=0,fill=1)
        c.setFillColor(HexColor('#112940'))
        c.setFont('Bold',17)
        assert c.stringWidth(label,'Bold',17)<width-12
        c.drawCentredString(x+width/2,83,label)
        c.setFont('Regular',12)
        c.drawCentredString(x+width/2,64,'Page '+str(target))
        c.linkRect('',str(target),(x,53,x+width,113),relative=0,thickness=0)
    text(21,'Tap a yellow button or swipe to the page shown.',13,'Regular','#B0CCDD',1)
    c.showPage()

page(1,'Fly to the satellite','start',215,
     'Stars heat up your engine. You need 5 drops of water at the yellow star and 10 at the white star.',
     '5 + 10 = ?','How many drops will you take?',[('12 drops',2),('15 drops',3)])
page(2,'Can you reach it?','short',215,
     'You took 12 drops. The yellow star used 5. You have 7 drops left.',
     '12 − 5 = 7','The white star needs 10 drops. How many more do you need?',[('Go back and try again',1)])
page(3,'To the telescope','fork',235,
     'You used all 15 drops. Now you can choose your path to the telescope.',
     'A or B?','Trace one path. Add its three numbers. How much water will you take?',[('Path A',4),('Path B',5)])
page(4,'Choose a path home','homeward',235,
     'You used 10 + 1 + 5 = 16 drops to reach the telescope on path A. Here is your new map.',
     '40 drops left','Look at the new paths above. Which one can get you home?',[('Path A',6),('Path B',7)])
page(5,'Which way home?','homeward',235,
     'You used 5 + 25 + 1 = 31 drops to reach the telescope on path B. Here is your new map.',
     '40 drops left','Look at the new paths above. Which one can get you home?',[('Path A',6),('Path B',7)])
page(6,'Two drops short','over',186,
     'This path needs 42 drops. Your tank only holds 40. You can still choose a different path.',
     '25 + 1 + 5 + 10 + 1 = 42','How many drops does path B need?',[('Try path B',7)])
page(7,'Back at KIS Station','safe',261,
     'You used exactly 40 drops on the way home. Your engine stayed cool!',
     '10 + 5 + 10 + 5 + 10 = 40','One last puzzle. How much water did you use on all three flights?',[('Flight log',8),('Fly again',1)])
page(8,'Your flight log','fork',235,
     'You used 15 drops to reach the satellite and 40 to get home. Remember your middle flight?',
     '15 + ? + 40','Path A used 16 drops. Path B used 31. How much water would you save by taking A?',[('Compare paths',3),('Fly again',1)])
c.save()

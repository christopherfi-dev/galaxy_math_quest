"""Rebuild this phone review from the archived 1024 × 768 station walk."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
out=Path(__file__).resolve().parents[2]/'archive/2026-12-19-wall'
c=Canvas(str(out/'KIS-Model-Ship.pdf'),pagesize=(416,700),invariant=True)
c.setAuthor('Galaxy Math Quest')
c.setTitle('KIS Station | Can you keep the ship straight?')
for face in ['Regular','Bold','ExtraBold']:
    pdfmetrics.registerFont(TTFont(face,'/usr/share/fonts/truetype/open-sans/OpenSans-'+face+'.ttf'))
def text(y,s,size=18,face='Regular',colour='#F2F7FF',limit=3):
    lines=simpleSplit(s,face,size,368)
    assert len(lines)<=limit,lines
    c.setFillColor(HexColor(colour))
    c.setFont(face,size)
    for i,line in enumerate(lines):c.drawString(24,y-i*(size+6),line)
def page(i,title,frame,caption,prompt):
    c.setFillColor(HexColor('#071629'));c.rect(0,0,416,700,fill=1,stroke=0)
    text(665,'KIS STATION    /    WEAPONS BAY',12,'Bold','#87F5D8',1)
    c.drawRightString(390,665,str(i)+'   /   5')
    text(621,title,24,'ExtraBold',limit=1)
    c.drawImage(str(out/'evidence/target-1024'/('1024-'+frame+'.jpg')),12,304,width=392,height=294)
    text(272,caption)
    text(169,'YOUR TURN',13,'ExtraBold','#FFDA7E',1)
    text(137,prompt,18,'Bold')
    text(24,'Galaxy Math Quest     /     Offline walk     /     19 December 2026',11,'Regular','#A1BED5',1)
    c.showPage()

page(1,'Can you help Nia?','bay',
     'Nia is testing a little ship. Only one cannon has power. The wall beside the ship can charge both cannons.',
     'Where would you tap to start?')
page(2,'Six seconds to choose','part',
     'You hit 9. The lights have already changed once while you waited. This time you have to choose.',
     'Which light would you hit next? What would that make your score?')
page(3,'Time to stop?','stopped',
     'You hit 9, 9, 8 and 8. You tapped Stop & add. The clock has stopped. Take your time.',
     'Can you share the power equally between two cannons? How much would each get?')
page(4,'Try just one cannon','one',
     'Your hits add up to 34. Each cannon has 17 units of power. You fire one cannon. The ship turns.',
     'Look at the nose of the ship. What do you think will happen if both cannons fire together?')
page(5,'Now try both','both',
     'The two cannons fire at the same time. The ship stays straight. Nia can run the test again.',
     'Look back at page 3. If you hit 7 instead of the last 8, could the cannons still share the power equally?')
c.save()

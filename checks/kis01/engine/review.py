"""Build a phone guide with optional internal links from the archived phone captures."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

out=Path(__file__).resolve().parents[1]/'archive/2026-12-20-heat'
c=Canvas(str(out/'KIS-Heat-Scan.pdf'),pagesize=(416,824),invariant=True)
c.setTitle('KIS Station | How much water?')
c.setAuthor('Galaxy Math Quest')
for face in ['Regular','Bold','ExtraBold']:
    pdfmetrics.registerFont(TTFont(face,'/usr/share/fonts/truetype/open-sans/OpenSans-'+face+'.ttf'))

def text(y,s,size=18,face='Regular',col='#F0F7FF',limit=3):
    lines=simpleSplit(s,face,size,368)
    assert len(lines)<=limit,lines
    c.setFont(face,size)
    c.setFillColor(HexColor(col))
    for j,line in enumerate(lines):
        c.drawString(24,y-j*(size+6),line)

def page(n,title,frame,top,bottom,story,ask,links):
    c.bookmarkPage(str(n))
    c.addOutlineEntry(title,str(n))
    c.setFillColor(HexColor('#08192C'))
    c.rect(0,0,416,824,stroke=0,fill=1)
    text(794,'ENGINE BAY    /    HEAT SCAN',12,'ExtraBold','#91F2D7',1)
    c.drawRightString(390,794,str(n)+'   /   7')
    text(755,title,25,'ExtraBold',limit=1)
    # Use the original graph pixels. Leave the game controls out of the PDF.
    height=bottom-top
    c.saveState()
    framebox=c.beginPath()
    framebox.rect(13,736-height,390,height)
    c.clipPath(framebox,stroke=0)
    c.drawImage(str(out/'evidence/bench'/('390-'+frame+'.jpg')),13,736+top-844,390,844)
    c.restoreState()
    base=(714 if n==1 else 706)-height
    text(base,story,17,limit=2)
    text(base-60,ask,18,'Bold','#FFE5A3',3)
    for i,(label,target) in enumerate(links):
        width=178 if len(links)>1 else 368
        x=24+i*190
        c.setFillColor(HexColor('#FFDA7B' if i==len(links)-1 else '#B5E6F2'))
        c.roundRect(x,40,width,47,12,stroke=0,fill=1)
        c.setFillColor(HexColor('#112940'))
        c.setFont('Bold',15)
        label+='  ·  p. '+str(target)
        assert c.stringWidth(label,'Bold',15)<width-8
        c.drawCentredString(x+width/2,58,label)
        c.linkRect('',str(target),(x,40,x+width,87),relative=0,thickness=0)
    text(16,'Galaxy Math Quest    /    Tap a button or swipe to its page.',11,'Regular','#B0CCDD',1)
    c.showPage()

page(1,'Spot the mistake','short',138,663,
     'Pip needs your help. Each orange spot needs one drop of water.',
     'One bar is wrong. Which one? How high should it go?',
     [('Check the graph',2)])
page(2,'Who goes first?','choose',203,592,
     'Pump has seven hot spots. Its bar now reaches 7.',
     'Which pipe needs the most water? How can you tell?',
     [('Count again',1),('Check my idea',3)])
page(3,'An extra eight?','draft',128,519,
     'Jets goes first. A cadet wants to send it eight more drops than Core.',
     'Would that work? How many more drops does Jets need than Core?',
     [('Show a hint',4),('Check my idea',5)])
page(4,'Follow the dotted line','line',118,507,
     'Start at the top of the Core bar. Follow the line across to Jets.',
     'Count up to the top of the pink bar. How many steps did you take?',
     [('Try again',3),('Check my idea',5)])
page(5,'Water is flowing!','cool',159,620,
     'Jets needed eight drops in all. Core needed two. The gap was six drops.',
     'Pip has one more test. What if each hot spot needs two drops?',
     [('Try the extra test',6)])
page(6,'Look at the scale','extra',126,517,
     'Each hot spot needs two drops. Look at the numbers on the left.',
     'How many more drops for Jets than for Core this time?',
     [('First test',5),('Check my idea',7)])
page(7,'Two drops each','tested',168,631,
     'Six steps. Two drops per step. Jets needs twelve more drops than Core.',
     'Can you find the difference another way?',
     [('First test',1),('See the scale',6)])
c.save()

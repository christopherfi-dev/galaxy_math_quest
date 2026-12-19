"""A phone-size record of the three real screens captured by example.py."""
from pathlib import Path
import sys
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
out=Path(sys.argv[1])
c=Canvas(str(out/'Quick-Targets.pdf'),pagesize=(416,694),invariant=True)
c.setAuthor('Galaxy Math Quest')
c.setTitle('Target practice | When is it worth waiting?')
for f in ['Regular','Bold','ExtraBold']:
    pdfmetrics.registerFont(TTFont(f,'/usr/share/fonts/truetype/open-sans/OpenSans-'+f+'.ttf'))
def text(y,s,size=18,face='Regular',colour='#F2F7FF',limit=3):
    ls=simpleSplit(s,face,size,368)
    assert len(ls)<=limit,ls
    c.setFillColor(HexColor(colour))
    c.setFont(face,size)
    for i,line in enumerate(ls):c.drawString(24,y-i*(size+6),line)
def page(n,title,img,paragraph,tag,prompt):
    c.setFillColor(HexColor('#071629'));c.rect(0,0,416,694,fill=1,stroke=0)
    text(661,'KIS   /   TARGET PRACTICE                                 '+str(n)+'   /   3',12,'Bold','#87F5D8',1)
    text(616,title,25,'ExtraBold',limit=1)
    c.drawImage(str(out/(img+'.jpg')),12,300,width=392,height=294)
    text(268,paragraph)
    text(163,tag,13,'ExtraBold','#FFDA7E',1)
    text(133,prompt,17,'Bold')
    text(25,'Design trial   /   Six seconds per throw   /   One refresh',12,'Regular','#A1BED5',1)
    c.showPage()
page(1,'You have 30. Which light?','at-30',
     'You need an even total from 32 to 40. Four lights are on. Each one adds its number to your score.',
     'BEFORE YOU TURN THE PAGE','Which two choices let you stop right away? What would happen if you hit 9?')
page(2,'You chose 9. Now what?','at-39',
     'A 2 would have made 32. An 8 would have made 38. Instead you have 39. Every light here takes you past 40.',
     'ONE CHANCE LEFT','Will you wait for the lights to change? Only one number can save this round.')
page(3,'The 1 is here!','last-refresh',
     'This time the new lights include 1. There is no second refresh. Hit 1, then tap Stop & add before time runs out.',
     'AFTER THE CLOCK STOPS','You have 40. How much power goes to each cannon? Could you have finished sooner?')
c.save()

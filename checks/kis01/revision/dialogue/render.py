"""Render the adjacent dialogue review for a phone. Uses ReportLab and DejaVu Sans."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fonts
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

root = Path(__file__).resolve().parent
for name, suffix in [('body',''),('bold','-Bold')]:
    fonts.registerFont(TTFont(name, '/usr/share/fonts/truetype/dejavu/DejaVuSans'+suffix+'.ttf'))
groups=[]
for item in (root/'README.md').read_text().strip().split('\n\n'):
    if item.startswith('## '):
        groups.append((item[3:], []))
    elif groups:
        groups[-1][1].append(item)
W,H=420,790
c=Canvas(str(root/'Dialogue.pdf'),pagesize=(W,H))
c.setTitle('Galaxy Math Quest | F/G and private dialogue')
c.setAuthor('Galaxy Math Quest')
navy='#132B46'
teal='#006453'
grey='#40546B'
cols={'F/G':'#934225','Student':'#714287','Private':teal,'Retained':'#435A79'}

def text(x,y,s,sz,colour,font='body',right=False):
    c.setFillColor(HexColor(colour))
    c.setFont(font,sz)
    (c.drawRightString if right else c.drawString)(x,H-y,s)

def flow(items,size,paint=False):
    y=82
    current=None
    ref=None
    for item in items:
        if item.startswith('**') and item[2:-2] in cols:
            current=item[2:-2]
            continue
        if item.startswith('_'):
            ref=item[1:-1]
            continue
        if item.startswith('### '):
            x,sz,top,colour,face=23,size+1.1,8,navy,'bold'
            item=item[4:]
        elif item.startswith('**'):
            x,sz,top,colour,face=23,size,4,teal,'bold'
            item=item[2:-2]
        elif current:
            x,sz,top,colour,face=87,size,4.2,navy,'body'
            if paint:
                text(23,y+top+sz,current.upper(),9.3,cols[current],'bold')
        else:
            x,sz,top,colour,face=23,size-.9,6,grey,'body'
        y+=top
        for line in simpleSplit(item,face,sz,W-x-22):
            if paint:
                text(x,y+sz,line,sz,colour,face)
            y+=sz*1.30
        current=None
    assert ref
    if paint:
        for i,line in enumerate(simpleSplit(ref,'body',8.5,W-47)):
            text(23,762+i*11,line,8.5,grey)
    return y

for n,(title,items) in enumerate(groups,1):
    key='chapter'+str(n)
    c.bookmarkPage(key)
    c.addOutlineEntry(title,key,level=0)
    c.setFillColor(HexColor(navy))
    c.rect(0,H-32,W,32,fill=1,stroke=0)
    text(23,21,'GALAXY MATH QUEST    /    DIALOGUE REVIEW',9.3,'#F0F8FF','bold')
    text(W-22,21,f'{n:02}   /   {len(groups)}',10,'#99ECD7','bold',True)
    sz=min(22.8,373*20/fonts.stringWidth(title,'bold',20))
    text(22,65,title,sz,navy,'bold')
    c.setStrokeColor(HexColor('#AFBCCB'))
    c.line(23,H-77,W-23,H-77)
    c.line(23,H-745,W-23,H-745)
    size=15.7
    while flow(items,size)>735:
        size-=.15
    y=flow(items,size,True)
    print(n,round(size,1),round(y))
    c.showPage()
c.save()

from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor as C
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from pathlib import Path
import fitz,io
for n,f in [('R',''),('B','-Bold')]:fm.registerFont(TTFont(n,'/usr/share/fonts/truetype/dejavu/DejaVuSans'+f+'.ttf'))
W,H=660,742
d=Path('quest/checks/kis01/arrival')
file=io.BytesIO()
c=canvas.Canvas(file,pagesize=(W,H))
ink='#142F43';bg='#F3F5F3';light='#E0E9EC';shade='#CBDCE3';cream='#FFF9EC';sea='#00675E';m='#C6F1E6';orange='#AA4C1F';gold='#FFCE75';white='#FFFFFF';muted='#395869'
def box(x,y,w,h,col,r=0):
 c.setFillColor(C(col));c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=0)
def label(x,y,s,size=15,col=ink,align='center',f='B'):
 c.setFillColor(C(col));c.setFont(f,size);{'left':c.drawString,'center':c.drawCentredString,'right':c.drawRightString}[align](x,H-y,s)
def line(x,y,a,b,col,w=3,dash=[]):
 c.setStrokeColor(C(col));c.setLineWidth(w);c.setDash(dash);c.line(x,H-y,a,H-b);c.setDash([])
def tag(x,y,text):
 box(x-47,y-15,94,30,sea,7);label(x,y+5,text,14,white)
def person(x,y,text,color,w=24):
 c.setFillColor(C(color));c.circle(x,H-y,w,fill=1,stroke=0);label(x,y+5,text,14,white)
box(0,0,W,H,bg);box(0,0,W,90,ink)
label(22,25,'KIS    /    ROOM STUDY    01',13,gold,'left')
label(22,65,'Arrival Dock',30,white,'left')
label(634,61,'Proposed floor plan',15,m,'right')
box(26,140,608,400,ink,14);box(34,148,592,384,white,9)
box(34,316,592,78,m)
box(232,139,86,209,m)
for y in [338,372]:line(66,y,595,y,'#85C9B9',2,[6,8])
line(275,157,275,309,'#85C9B9',2,[6,8])
box(232,137,86,11,sea)
box(25,316,13,78,sea);box(622,316,13,78,sea)
tag(275,115,'Crew Mess');tag(58,355,'Shield')
box(521,340,133,30,sea,7);label(587,360,'Navigation',15,white)
box(48,169,107,73,shade,6);label(101,201,'Stacked',15);label(101,221,'boxes',15)
box(164,150,55,27,shade,4);label(191,169,'Vent',14)
box(344,173,173,95,'#FFE6BA',13);label(430,204,'Your ship',19);label(430,226,'on its cradle',14,ink,'center','R')
box(356,242,148,32,orange,6);label(430,263,'Small door',15,white)
box(537,167,77,77,shade,6);label(575,210,'Locker',15)
person(175,284,'Kit',muted,21)
line(202,283,249,283,muted,2,[4,4]);line(249,283,275,257,muted,2);line(275,257,275,212,muted,2)
line(275,212,268,222,muted,2);line(275,212,282,222,muted,2)
label(299,361,'Keep the main aisle clear',16,sea)
box(99,435,78,75,'#FFE6BA',5);label(138,465,'Loose',15);label(138,484,'box',15)
line(183,472,217,472,orange);line(217,472,208,465,orange);line(217,472,208,479,orange)
for a,b,u,v in [(224,435,302,435),(302,435,302,510),(302,510,224,510),(224,510,224,435)]:line(a,b,u,v,orange,2,[6,3])
label(263,466,'After',14,orange);label(263,485,'push',14,orange)
person(374,462,'You',ink)
person(465,464,'Jo',muted,21)
box(504,443,109,89,shade,6);label(558,483,'Shuttle',15);label(558,502,'steps',15)
box(526,419,64,38,cream,4);line(526,419,590,419,ink,3);label(558,443,'Note',15)
label(26,567,'Design labels only. The player sees the objects themselves.',15,muted,'left','R')
box(22,592,616,127,ink,12);label(43,619,'WHAT CHANGES AFTER THE PUSH',13,gold,'left')
label(43,651,'The box slides right. Steps lead down through the floor.',17,white,'left','R')
label(43,677,'The path to breakfast stays open. A classmate who has',17,white,'left','R')
label(43,701,'yet to move the box still sees it in its original place.',17,white,'left','R')
c.showPage();c.save()
doc=fitz.open(stream=file.getvalue(),filetype='pdf')
for scale,path in [(2,d/'floor.png'),(1,Path('dockview.png'))]:doc[0].get_pixmap(matrix=fitz.Matrix(scale,scale)).save(str(path))

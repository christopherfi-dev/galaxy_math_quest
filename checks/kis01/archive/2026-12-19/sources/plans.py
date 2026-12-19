from pathlib import Path
from collections import deque
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor as C
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
import fitz,math,io
out=Path("quest/checks/kis01/maps")
for f,variant in [('R',''),('B','-Bold')]:fm.registerFont(TTFont(f,'/usr/share/fonts/truetype/dejavu/DejaVuSans'+variant+'.ttf'))
names=dict(A='Arrival Dock',N='Navigation',S='Shield',E='Engine',W='Weapons',L='Launch',P='Power',M='Crew Mess',G='Gear Shop',T='Lookout',R='Lab',V='Survey Room')
base='SA AN SE SW NL NP'
mess=base+' EM MA ML'
plans={
'07':('Original routes','E.L/SAN/W.P',base),
'A':('Launch in the middle','SEM/ALN/WWP','SE EM SA EL MN AL LN AW LW NP'),
'B':('Four ways out','SNP/WAE/.ML','SN NP SW NA WA AE AM EL ML'),
'C':('A working hangar','EML/SAN/WGP',mess+' WG GA'),
'D':('The science wing','EMLT/SANR/W.P.',mess+' NR RT TL'),
'8':('One new room','EML/SAN/W.P',mess),
'9':('A school for explorers','EMVL/SANN/W..P',base+' EM MA MV VL')}
def test(k,grid,es):
 nodes=set(grid)-set('/.')
 edges=es.split()
 assert len(set(''.join(sorted(i)) for i in edges))==len(edges)
 def dist(start,remove='',gate=True):
  d={start:0};q=deque([start])
  while q:
   u=q.popleft()
   for pair in edges:
    if u not in pair or (pair=='NP' and not gate):continue
    v=pair.replace(u,'')
    if v!=remove and v not in d:d[v]=d[u]+1;q.append(v)
  return d
 d=dist('A');assert set(d)==nodes and set(dist('A',gate=False))==nodes-{'P'}
 print(k, 'rooms / doors / dock exits / original links / dock to launch / engine to launch without Dock / dock to weapons / dock to engine / dock to navigation',len(nodes),len(edges),es.count('A'),len([i for i in base.split() if i in edges or i[::-1] in edges]),d['L'],dist('E','A').get('L','-'),d['W'],d['E'],d['N'])
navy='#102E43'; green='#006D65'; sea='#C6EFE3'; ink='#15354A'; pale='#F1F6F6'; white='#FFFFFF';orange='#995018';gold='#FFD067'; blue='#8AB6CA'
def box(x,y,w,h,col,r=0):
 c.setFillColor(C(col));c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=0)
def txt(x,y,s,size=12,col=ink,align='center',font='B',maxw=900):
 z=min(size,maxw/fm.stringWidth(s,font,1));c.setFillColor(C(col));c.setFont(font,z)
 {'left':c.drawString,'center':c.drawCentredString,'right':c.drawRightString}[align](x,H-y,s)
def line(x,y,a,b,col,w=4):
 c.setStrokeColor(C(col));c.setLineWidth(w);c.line(x,H-y,a,H-b)
def page(k,title,grid,es):
 global c,H
 hero=k=='9'; W,H=(660,581) if hero else (600,374)
 buf=io.BytesIO();c=canvas.Canvas(buf,pagesize=(W,H));c.setTitle(title)
 box(0,0,W,H,pale);box(0,0,W,93 if hero else 69,navy)
 if hero:
  txt(21,27,'KIS    /    PROJECT SECOND HOME',13,gold,'left');txt(W-20,27,'MAP PROPOSAL',12,sea,'right')
  txt(20,69,title,30,white,'left')
 else:
  txt(19,27,'KIS '+k if k=='07' else 'PLAN '+k if k!='8' else 'ALTERNATIVE',13,gold,'left')
  txt(19,54,title,21,white,'left')
  txt(W-20,45,str(len(set(grid)-set('/.')))+' public rooms',15,sea,'right')
 rows=grid.split('/');n=len(rows[0]);pitch=(W-22)/n; gap=27 if not hero else 30
 centers={}
 for a in sorted(set(grid)-set('/.')):
  cells=[(i,j) for j,row in enumerate(rows) for i,letter in enumerate(row) if a==letter]
  x,j=cells[0];l=11+pitch*x+gap/2;w=len(cells)*pitch-gap
  y=(173 if hero else 124)+(117 if hero else 90)*j;h=76 if hero else 54
  centers[a]=(l,y-h/2,w,h)
 for edge in es.split():
  a,b=edge;i,j,w,h=centers[a];u,v,d,f=centers[b]
  if j==v:
   x,y=i+w/2,j+h/2;r,s=u+d/2,y
  else:
   x=r=max(i,u)+min(w,d)/2;y=j+h/2;s=v+f/2
   if not(max(i,u)<x<min(i+w,u+d)):x=r=(max(i,u)+min(i+w,u+d))/2
  col=orange if edge=='NP' else '#608493'
  line(x,y,r,s,col,5)
  if edge=='NP':
   x=(x+r)/2;y=(y+s)/2;box(x-11,y-10,22,20,orange,4);line(x-6,y-3,x+6,y-3,white,2);line(x-6,y+3,x+6,y+3,white,2)
 for a,(x,y,w,h) in centers.items():
  bg,fg=(navy,white) if a=='A' else (green,white) if a in 'MVGTR' else ('#D6E5EC',navy)
  box(x,y,w,h,bg,10)
  label=names[a]
  if k=='A' and a=='W':label='Weapons + practice floor'
  if hero:
   txt(x+w/2,y+32,label,18,fg,maxw=w-8)
   txt(x+w/2,y+55,dict(A='Your ship',N='Maps and cargo',S='Practice robot',E='Heat scanner',W='Gear counter',M='Your mug',V='Pond sample',L='Flight control',P='After cargo')[a],14,fg,font='R',maxw=w-10)
  else:txt(x+w/2,y+33,label,17,fg,maxw=w-13)
 if hero:
  box(200,375,233,64,white,8);txt(316,399,'Public deck only',16,navy);txt(316,422,'Secrets appear when found.',13,ink,font='R')
  box(0,479,W,102,navy)
  txt(22,508,'FOLLOW THE DOORS',12,gold,'left')
  txt(22,538,'Start at the ship. Breakfast is one door away.',19,white,'left')
  txt(22,563,'Green rooms are new. The orange gate opens after Cargo Load.',15,sea,'left','R')
 else:
  txt(20,359,'Dark blue  ·  Arrival       Green  ·  New space       Orange  ·  Cargo gate',14,ink,'left',maxw=565)
 c.showPage();c.save()
 pdf=fitz.open(stream=buf.getvalue(),filetype='pdf')
 pdf[0].get_pixmap(matrix=fitz.Matrix(2,2)).save(str(out/(k+'.png')))
for k,(title,grid,es) in plans.items():
 test(k,grid,es);page(k,title,grid,es)

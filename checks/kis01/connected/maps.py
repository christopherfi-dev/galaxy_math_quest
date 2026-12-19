from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics as m
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor as colour
from pathlib import Path
import math
for face in ['Regular','Bold','ExtraBold']:
 m.registerFont(TTFont(face,'/usr/share/fonts/truetype/open-sans/OpenSans-'+face+'.ttf'))
R,B,X='Regular','Bold','ExtraBold'
W,H=500,654
navy,white,sky,gold,teal,muted='#091A33','#F8FCFF','#86D5FF','#FFD779','#6BE8CE','#BED4EA'
out=Path(__file__).resolve().parent
def new(file,name):
 global c
 c=canvas.Canvas(str(out/file),pagesize=(W,H));c.setTitle(name);c.setAuthor('Galaxy Math Quest')
def rect(x,y,w,h,fill,r=10):
 c.setFillColor(colour(fill));c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=0)
def line(x,y,xx,yy,col=sky,w=2):
 c.setStrokeColor(colour(col));c.setLineWidth(w);c.line(x,H-y,xx,H-yy)
def text(x,y,t,size=14,col=white,font=R,center=False):
 c.setFillColor(colour(col));c.setFont(font,size)
 assert x+(0.5 if center else 1)*m.stringWidth(t,font,size)<=W-9,t
 (c.drawCentredString if center else c.drawString)(x,H-y,t)
def page(label,title,sub):
 rect(0,0,W,H,navy,0)
 c.setLineCap(1);c.setLineJoin(1)
 text(24,35,'GALAXY  MATH  QUEST     /     KIS',11,teal,X)
 text(471-m.stringWidth(label,B,11),35,label,11,sky,B)
 text(23,78,title,30,white,X)
 text(24,106,sub,14,muted)
def icon(x,y,n,col):
 c.saveState();c.translate(x,H-y);c.setStrokeColor(colour(col));c.setFillColor(colour(col));c.setLineWidth(2.3)
 L=c.line;O=c.circle
 def poly(*p):
  for a,b in zip(p,p[1:]):L(*a,*b)
 if n==0:
  O(0,0,11);O(0,0,4)
  for a in range(0,360,45):
   c.rotate(45);L(0,11,0,14)
 elif n==1:
  poly((-11,5),(6,5),(6,-5),(2,-9),(-7,-9),(-11,-5),(-11,5));poly((6,3),(12,3),(12,-2),(6,-4));L(-5,9,-5,12);L(1,9,1,12)
 elif n==2:
  poly((0,14),(4,4),(14,0),(4,-4),(0,-14),(-4,-4),(-14,0),(-4,4),(0,14))
 elif n==3:
  poly((-5,-6),(-5,6),(0,14),(5,6),(5,-6),(-5,-6));O(0,4,1.5);poly((-5,0),(-10,-9),(-5,-6));poly((5,0),(10,-9),(5,-6));L(0,-10,0,-14)
 elif n==4:
  poly((0,13),(11,9),(9,-4),(0,-13),(-9,-4),(-11,9),(0,13));poly((-5,1),(-1,-3),(5,5))
 elif n==5:
  O(0,3,10);O(0,3,3,fill=1);poly((-8,-3),(0,-14),(8,-3))
 elif n==6:
  O(0,0,14);poly((-6,-7),(-2,3),(7,8),(2,-3),(-6,-7))
 elif n==7:
  O(0,0,11);O(0,0,5)
  for k in range(4):c.rotate(90);L(0,9,0,14)
 else:poly((3,13),(-10,-2),(0,-2),(-3,-14),(10,3),(0,3),(3,13))
 c.restoreState()
new('Student-map.pdf','KIS Station • Cadet map')
page('CADET MAP','Find your way around','Start at the Arrival Dock. Each line shows a way through.')
for a,b in [((76,181),(424,181)),((76,181),(76,431)),((192,181),(192,306)),((76,306),(424,306)),((424,181),(424,306))]:
 line(*a,*b,sky,6)
for i in range(3):line(424,354+i*11,424,359+i*11,gold,5)
for i,(name,x,y) in enumerate([('Engine Bay',76,181),('Dining Hall',192,181),('Survey Room',308,181),('Launch Bay',424,181),('Shield Bay',76,306),('Arrival Dock',192,306),('Navigation Bay',366,306),('Weapons Bay',76,431),('Power Bay',424,431)]):
 w=216 if i==6 else 100
 bg,fg,ic=(gold,navy,navy) if i==5 else ('#173A59',white,teal)
 rect(x-w/2,y-46,w,92,bg)
 icon(x,y-10,i,ic)
 text(x,y+25,name,12.3,fg,B,True)
text(192,375,'START HERE',12,gold,X,True)
text(26,526,'Where will you go first?',20,white,X)
text(26,558,'You can visit the crew or look around on your own.',15)
line(28,590,34,590,gold,4);line(40,590,46,590,gold,4)
text(57,595,'The lift to Power Bay starts out locked.',14,gold,B)
line(24,618,475,618,'#264967',1);text(24,639,'KIS STATION     /     FLIGHT SCHOOL',10,muted,B)
c.showPage();c.save()
new('Station-guide.pdf','KIS Station • Connected walk • Teacher guide')
def shot(name,x,y,w,h):
 from reportlab.lib.utils import ImageReader
 im=ImageReader(str((out/'evidence' if name.startswith('1024-') else out.parent/'archive/2026-12-19/evidence')/(name+'.jpg')));iw,ih=im.getSize()
 c.saveState();p=c.beginPath();p.roundRect(x,H-y-h,w,h,8);c.clipPath(p,stroke=0)
 c.drawImage(im,x,H-y-ih*w/iw,w,ih*w/iw);c.restoreState()
def footer(n):
 line(24,608,476,608,'#264967',1);text(24,634,'KIS STATION     /     TEMPORARY ROOM ART',10,muted,B);text(439,634,f'0{n} / 03',10,sky,B)
 c.showPage()
page('TEACHER     /     SPOILERS','A way back worth finding','Try the walk first. Keep this sheet away from the cadets.')
shot('1024-handle',24,131,220,128);shot('1024-survey',256,131,220,128)
text(24,279,'Old Store   /   left wall',13,teal,B);text(256,279,'Survey Room   /   floor',13,teal,B)
text(24,318,'Four crossings become one climb',20,white,X)
text(24,346,'From the store, walk through the tunnel, the Dock and the',14,muted)
text(24,367,'Dining Hall to Survey. The ladder takes you straight there.',14,muted)
for i,(a,b) in enumerate([('Lift the poster in Shield Bay. Press the switch.','The light makes the hidden route safe to enter.'),('Push the loose crate at the Dock. Go down.','Follow the muddy prints through the tunnel to the store.'),('Look for the moving paper on the left.','Lift the yellow handle. Climb up. Try the floor grille to return.')]):
 y=409+62*i;rect(24,y-17,27,27,'#174664',8);text(37,y+2,str(i+1),14,teal,X,True);text(62,y,a,14,white,B);text(62,y+21,b,13,muted)
text(24,592,'The ladder never opens Power Bay or the Trophy Room.',14,gold,B)
footer(1)
page('TEACHER     /     JOBS','Where the maths lives','15 jobs across 8 rooms. Leave the Dining Hall free for lunch.')
text(24,142,'ROOM',11,teal,X);text(181,142,'EQUIPMENT AND JOBS',11,teal,X)
y=154
for room,lines in [('Arrival Dock',['Shield Calibration']),('Shield Bay',['Asteroid Field  ·  Energy Grid']),('Engine Bay',['Engine Plugs  ·  Heat Scan']),('Survey Room',['Star Map  ·  counts towards Engine']),('Weapons Bay',['Ammo Count  ·  Target Practice']),('Launch Bay',['Weapons Coding']),('Navigation Bay',['Coordinate Plotting  ·  Fuel Calculation','Cargo Load']),('Power Bay',['Circuit Connection  ·  Power Allocation','Emergency Power'])]:
 h=41+20*(len(lines)-1);rect(24,y,452,h,'#14324F',6)
 text(36,y+25,room,13.5,white,B)
 for j,t in enumerate(lines):
  live=t in ('Cargo Load','Weapons Coding')
  text(181,y+25+20*j,t,13.3,gold if live else muted,B if live else R)
 y+=h+4
text(24,563,'Gold jobs are playable in this walk.',15,gold,B)
text(24,587,'The other 13 let you inspect a task and read its question.',14,white)
footer(2)
page('TEACHER     /     OBSERVATION','Let the cadet lead','Try one question at a time. Give the child time to look around.')
shot('768-mess',24,128,220,128);shot('768-crew',256,128,220,128)
for i,(a,b,d) in enumerate([
('“What caught your eye?”','Watch the first tap. Can they ask a question, leave a jar in','the fridge or take it? Do they remember who might want it?'),
('“Can you show me another way back?”','Wait until they have found a route. Watch for a deliberate','return trip. A child who misses a secret can keep exploring.'),
('“How did you know the lift would work?”','Listen for the number of crates, the stars and the total weight.','An open lift alone does not tell us how they reasoned.')]):
 y=293+i*90;text(24,y,a,17,teal,B);text(24,y+25,b,14);text(24,y+45,d,14)
rect(24,543,452,52,'#173A59',7);text(35,565,'Record the child’s words, any missed taps and where they',13,muted,B);text(35,584,'needed help. Repeat on an iPad before choosing final art.',13,muted,B)
footer(3);c.save()

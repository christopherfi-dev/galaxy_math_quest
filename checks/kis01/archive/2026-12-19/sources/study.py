from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from PIL import Image
for n,s in [('R',''),('B','-Bold')]:fm.registerFont(TTFont(n,'/usr/share/fonts/truetype/dejavu/DejaVuSans'+s+'.ttf'))
c=Canvas('shared/downloads/KIS-three-designs.pdf',pagesize=(800,900))
c.setTitle('KIS Station | Three designs for flight school')
ink='#122D43';teal='#006B64';gold='#F7BD53';muted='#455F73';pale='#E7F4F1';white='#FFFFFF'
def box(x,y,w,h,color,r=0):
 c.setFillColor(HexColor(color));c.roundRect(x,900-y-h,w,h,r,fill=1,stroke=0)
def txt(x,y,s,size=12,b=False,col=ink,mid=False):
 c.setFont('B' if b else 'R',size);c.setFillColor(HexColor(col));(c.drawCentredString if mid else c.drawString)(x,900-y,s)
def para(x,y,w,s,size=12,col=ink,b=False):
 line=''
 for word in s.split():
  if fm.stringWidth((line+' '+word).strip(),'B' if b else 'R',size)>w:
   txt(x,y,line,size,b,col);y+=size*1.42;line=''
  line=(line+' '+word).strip()
 txt(x,y,line,size,b,col);return y
def start(i,title,subtitle):
 box(0,0,800,140,ink)
 txt(38,32,'GALAXY MATH QUEST    /    KIS STATION                                     DESIGN STUDY     '+str(i)+'  /  2',11,True,gold)
 txt(38,79,title,31,True,white)
 txt(40,110,subtitle,13,False,white)
 box(38,853,724,1,'#C4D6DB');txt(38,876,'PROJECT SECOND HOME     /     Proposals for discussion     •     KIS 07 remains unchanged',10,True,muted)
start(1,'Three ways to imagine KIS','Two independent designers and the Conductor answered the same three questions.')
X=[39,289,539]
for x,s,t in zip(X,['A   /   The ship at the centre','B   /   A place at breakfast','C   /   Explorers come home'],['Designer A','Designer B','Conductor']):
 txt(x,170,t.upper(),10,True,teal);txt(x,194,s,14,True)
def row(y,title,items):
 box(39,y-19,723,28,pale,4);txt(50,y,title,12,True,teal)
 for x,s in zip(X,items):print(para(x,y+32,219,s,11.8))
row(230,'01    Who works here?',[
'Jo teaches flight, Pip maintains the ships, Nia tests defences and Sol plots routes. Bea takes deliveries, grows lunch and knows the station’s old shortcuts.',
'Jo collects model ships. Pip lends tools. Mina builds moving targets. Sol grows vegetables by the galley window and reads reports from explorers.',
'Jo flies the shuttle. Min repairs engines and robots. Kit receives cargo. Rai runs safety drills. Sal studies samples. A fellow cadet started yesterday.'])
row(395,'02    What happened before the shuttle arrived?',[
'Bea picks lettuce while Nia goes flying. When Nia returns, her sandwich is gone. Crumbs lead to Pip’s bench. Ask him about it and he offers you half.',
'Four mugs are drying. A fifth is still wrapped in paper. Choose a picture for yours. Later, it hangs beside the others and Jo remembers which one you chose.',
'A returning pilot brings a photo and a jar of green pond water. At lunch the crew debate what the green patch in the picture could be. What can a photo alone tell us?'])
row(564,'03    How does the station fit together?',[
'Build around a Hangar where the ship visibly changes. Loop through the Map Room and Practice Range. A Workshop connects to Power and the Mess & Garden.',
'Walk through the Galley to reach the Hangar. Branch to a Workshop, Practice Range or Flight Deck. A hidden route leads to an old model of Jo’s first ship.',
'Keep the seven public rooms and two hidden locations. Add a Crew Mess, a Survey Lab and a Supply Store. Spread weapons training across the station.'])
box(38,714,724,121,ink,8)
txt(56,741,'What changed after the designers read each other’s drafts?',14,True,gold)
para(56,765,685,'A dropped the shortcut that bypassed cargo and borrowed B’s mug. B dropped the combined range and borrowed C’s fellow cadet. Both preferred keeping the bays and connecting Engine to Launch through a shared room. I would try that room first and see whether a separate lab and store earn their floor space.',12,white)
c.showPage()
start(2,'One new room to try first','The Crew Mess gives people a reason to meet and cadets another route across the station.')
box(38,158,724,338,'#EFF4F5',9)
def link(a,b,col='#809BA9',style=[]):
 c.setDash(style);c.setLineWidth(3);c.setStrokeColor(HexColor(col));c.line(a[0],900-a[1],b[0],900-b[1]);c.setDash([])
x=[157,400,643];y=[211,295,379,453]
for i in [0,1]:link((157,y[i]),(643,y[i]))
for i in x:link((i,211),(i,295))
link((157,295),(157,379));link((643,295),(643,379),'#B05B14',[4,3]);link((400,295),(400,453),teal,[2,5])
for i,j,n,d in [(0,0,'Engine Bay','Engines and repairs'),(1,0,'Crew Mess','New • meals and stories'),(2,0,'Launch Bay','Flights and field reports'),(0,1,'Shield Bay','Shield tests and robot'),(1,1,'Arrival Dock','Your ship and supplies'),(2,1,'Navigation Bay','Routes, fuel and cargo'),(0,2,'Weapons Bay','Practice cannons'),(1,2,'Crawl Tunnel','Hidden'),(2,2,'Power Bay','Cargo blocks this door'),(1,3,'Old Store','Hidden')]:
 a,b=x[i],y[j];bg=teal if n=='Crew Mess' else ink if n=='Arrival Dock' else '#D2E7E6' if d=='Hidden' else white
 box(a-98,b-26,196,52,bg,7);txt(a,b-3,n,13,True,white if bg in [teal,ink] else ink,True);txt(a,b+14,d,10,False,white if bg in [teal,ink] else muted,True)
txt(63,447,'Design view only',11,True,teal);para(63,464,190,'Hidden rooms appear on the player’s map after discovery.',10,muted)
txt(549,447,'A second way through',11,True,teal);para(549,464,190,'The loop keeps the cargo gate and all 15 activities intact.',10,muted)
txt(39,536,'What would the child notice?',20,True)
para(39,565,427,'A shuttle has just returned. A pilot left a photo on the lunch table. A green patch covers half the picture. Beside it sits a sealed jar of green water.',12.2)
para(39,639,427,'“I thought it was a forest,” says the other cadet.',12.5,teal,True)
para(39,666,427,'Ask about the jar, take a closer look at the photo or keep walking. The navigator knows where the sample came from. The child can decide what the evidence supports.',12.2)
im=Image.open('KIS-opening/02-Cadet-ship.webp');w=242;h=w*im.height/im.width;c.drawImage(ImageReader(im),502,900-620-h/2,w,h,mask='auto')
txt(622,716,'Existing KIS 07 cadet ship',10,False,muted,True)
box(38,743,724,93,pale,7)
txt(54,767,'What to watch during the first playtest',13,True,teal)
para(54,789,682,'After the first part is revealed, can the child decide whether to add it, choose where to go and get there without coaching? Ask what someone at KIS was doing before the shuttle arrived. Leave room for an unexpected answer.',11.7)
c.showPage();c.save()

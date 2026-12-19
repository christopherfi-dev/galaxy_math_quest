from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor as col
from reportlab.lib.utils import ImageReader
from pathlib import Path
from math import sin,cos,pi
from PIL import Image
for n,s in [('R',''),('B','-Bold')]:fm.registerFont(TTFont(n,'/usr/share/fonts/truetype/dejavu/DejaVuSans'+s+'.ttf'))
W,H=440,690
c=Canvas('shared/downloads/KIS-a-day-at-flight-school.pdf',pagesize=(W,H))
c.setTitle('A day at KIS • A flight school story in choices')
navy='#102C41';ink='#16354B';sea='#00665F';mint='#DCEFEB';gold='#FFD080';paper='#FFFCF5';grey='#465F70';white='#FFFFFF'
def box(x,y,w,h,colour,r=0):
 c.setFillColor(col(colour));c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=0)
def t(x,y,s,z=15,f='R',color=ink,align='left'):
 c.setFont(f,z);c.setFillColor(col(color))
 width=fm.stringWidth(s,f,z)
 if x+width>W-9 and align=='left':print('wide',i,s)
 (c.drawString if align=='left' else c.drawRightString)(x,H-y,s)
def para(y,s,z=16,f='R',color=ink):
 line=''
 for word in s.split():
  test=(line+' '+word).strip()
  if fm.stringWidth(test,f,z)>W-54:t(27,y,line,z,f,color);line=word;y+=1.35*z
  else:line=test
 t(27,y,line,z,f,color)
 return y+z*1.35
def dest(n,x,y,w,h): c.linkRect('',str(n),(x,H-y-h,x+w,H-y),relative=0,thickness=0)
def mugs(y,n=4):
 for k in range(n):
  x=29+k*78
  color=[sea,'#9A5137','#3E6899','#675582',grey][k]
  box(x+34,y+4,24,24,color,9);box(x+37,y+9,16,14,paper,5)
  box(x,y,44,36,color,6);box(x+1,y,42,3,navy,1)
  if k==0:t(x+12,y+25,'★',21,'R',white)
  if k==1:box(x+5,y+15,34,6,paper,2)
  if k==2:t(x+11,y+26,'☾',23,'R',white)
  if k==3:
   for dx,dy in ((12,16),(30,16),(21,26)):
    c.setFillColor(col(white));c.circle(x+dx,H-y-dy,3.1,stroke=0,fill=1)
def racks(y):
 for k,v in enumerate([5,8,6,7,3]):
  x=33+k*78
  box(x,y,59,85,navy,7)
  for j in range(v):
   c.setFillColor(col([gold,'#80D8C9','#F5AAA2','#C8BCF5','#BCE5FD'][k]));c.circle(x+20+19*(j%2),H-y-72+18*(j//2),7,stroke=0,fill=1)
  t(x+24,y+104,chr(65+k),14,'B',sea)
def page(n,place,title,body,links,note='Choose a line or turn to its page.'):
 global i
 i=n
 c.bookmarkPage(str(i));c.addOutlineEntry(str(i)+'   '+title,str(i))
 box(0,0,W,H,paper);box(0,0,W,109,navy)
 t(25,28,'GALAXY MATH QUEST     /     KIS',10,'B',gold);t(415,28,'%02d   /   16'%i,10,'B',gold,'right')
 t(25,55,place.upper(),11,'B','#9BDDD3')
 t(24,91,title,min(26,389/fm.stringWidth(title,'B',1)),'B',white)
 y=137
 for line in body:
  if line=='@mugs':mugs(y-9);y+=53
  elif line=='@racks':racks(y-10);y+=119
  elif line=='@ship':
   im=Image.open('KIS-opening/02-Cadet-ship.webp');w=186;h=w*im.height/im.width;c.drawImage(ImageReader(im),(W-w)/2,H-y-h+15,w,h,mask='auto');y+=h+15
  elif line[:1]=='*':y=para(y,line[1:],15.5,'B',sea)+8
  elif line[:1]=='~':y=para(y,line[1:],13,'R',grey)+9
  else:y=para(y,line,15.6)+8
 by=626-len(links)*48
 print(i,'space',int(by-y-9))
 t(27,by-10,note,11.2,'B',grey)
 for label,p in links:
  box(24,by,392,42,mint,7);t(37,by+26,label,min(14.3,329/fm.stringWidth(label,'B',1)),'B',sea);t(403,by+26,'%02d'%p,13,'B',sea,'right');dest(p,24,by,392,42);by+=48
 box(0,642,W,48,navy)
 for x,a,b in [(24,'START',1),(166,'DEPARTURE',11),(314,'CREW NOTES',16)]:
  t(x,671,a,10.5,'B',gold);dest(b,x-9,644,112,42)
 c.showPage()
page(1,'Arrival Dock  /  A story in choices','A day at KIS',[
'Jo turns off the shuttle engine. Through the window you see a small orange ship.',
'@ship',
'*“That’s yours,” says Jo. “What will you call it?”',
'As you paint the name on the side, a cadet passes with toast in one hand and a boot in the other.',
'Crash! Something fell next door. A scrap of paper flutters by a box.'],[('Follow the cadet with the toast.',2),('Go and see what fell.',3),('Stay and look around the dock.',4)],'Design draft   •   Tap a choice or turn to its page.')
page(2,'Crew Mess  /  Breakfast','The spare mug',[
'“I’m Kit. I started yesterday.” The cadet puts the boot on. “I got jam on my sock.”',
'Bea is washing four mugs. A fifth is still wrapped in paper.',
'@mugs','*“That one’s yours. Want a picture on it?”',
'Pick a rocket, a fish or a sun. Or leave it wrapped. Bea keeps your place on the shelf.',
'Kit points to a green patch in a photo on the table. “I bet they found a forest.”'],[('“Who took that picture?”',5),('Head over to Shield Bay.',3),('Go to practice through Shield Bay.',9)])
page(3,'Shield Bay  /  Morning practice','Something rolls past',[
'A metal lid spins to a stop at your feet. Pip is on the floor, picking up bolts.',
'*“That was my best tin,” says Pip.',
'A little robot stands by the workbench. Its wheels are rusty. One wheel has left a brown mark on the floor.',
'Pip tips the bolts back into the tin. “I tried to roll it over here. It won’t move.”',
'Across the room, a corner of a poster lifts and falls. The others stay still.'],[('Look behind the poster.',6),('Carry on to Weapons Bay.',9),('Walk back to your ship.',4)])
page(4,'Arrival Dock  /  By the ship','The scrap of paper',[
'The paper is caught under the corner of a box. You pull it free.',
'*“Count the boxes in the stack.”',
'Across the dock, a locker has a little number pad. If you try it, the screen says, “What’s the secret code?”',
'The loose box stands apart from the stack. You feel cold air on your fingers. Two long scratches run across the floor.',
'~If you push the box, it slides along the scratches. Steps lead down through the floor.'],[('Go to Shield Bay.',3),('If the lights are on, go down the steps.',7),('Leave it for later. Go to breakfast.',2)])
page(5,'Crew Mess  /  The photograph','Green from up here',[
'“I did,” says Sal, an explorer. “I took it from my ship.”',
'An island like a bent finger sticks out into the green. Beside the photo sits a sealed jar in a carrying case.',
'*“Did you land?”',
'“Yes. I got my boots wet.” Sal lifts one foot. There’s a line of dry mud above the toes.',
'Kit turns the picture round. “I still think those are trees.”',
'Sal points to a small mark on the back. “That’s where I took the picture.”'],[('Look for the mark on the map.',8),('“What’s in the jar?”',14),('Leave Kit and Sal to talk. Go train.',3)])
page(6,'Shield Bay  /  Behind the poster','Click',[
'There’s a dusty switch behind the poster. On it someone has drawn a tiny light bulb.',
'You press it. A soft hum starts under your boots. A thin line of light shines through a crack in the floor.',
'*“Oh!” says Pip. “So that still works.”',
'Pip gives the lid a little tap. This time it stays on.',
'You can put the poster back. The light stays on.'],[('Go back to the dock.',4),('Go to Weapons Bay.',9),('See what’s cooking.',2)])
page(7,'Crawl Tunnel  /  Old Store','A ship made of chairs',[
'Past a chest and a dusty curtain, two chairs face a drawing of Earth.',
'Someone made a wheel out of a plate. There’s a photo tucked behind it.',
'*Three kids. Two wear helmets. One has a cooking pot on her head.',
'On the table in front of them you can see these mugs.',
'@mugs','~Take a copy or leave it here. You can still open the chest.'],[('Tell Jo about the picture.',10),('Go back upstairs for a snack.',15),('Leave everything and go train.',9)])
page(8,'Navigation Bay  /  A closer look','The bent finger',[
'You spot the same island on the big map. The tip points to the left. On Sal’s photo it points up.',
'*You turn the photo. Now the shores line up.',
'There’s a second picture of the same place, taken from the shore. Little waves lap against Sal’s boots. There are trees up the hill, too.',
'Kit is waiting by the door. “Well? Was I right?”',
'~You could point to a spot on either picture. You can also say you’re still thinking.'],[('“Let’s ask Sal about the water.”',14),('Go to practice.',9),('Skip ahead to the flight.',11)])
page(9,'Weapons Bay  /  Practice','A sideways surprise',[
'Nia fires one practice cannon. The model ship spins. She fires both together. This time it flies straight.',
'*“They fire in pairs. Which racks need a spare?”',
'@racks',
'Point to the racks you would change. Would every shot have a partner now?',
'~In the game you can add a spare, undo and test.'],[('Take a break in the Crew Mess.',15),('Go back to the dock.',4),('Skip ahead past the rest of training.',11)])
page(10,'Arrival Dock  /  Talking to Jo','The pilot in the pot',[
'You find Jo putting the shuttle seats back up. You tell her about the picture behind the curtain.',
'*“Oh no. Can you see what I’ve got on my head?”',
'“A cooking pot!”',
'“We only had two helmets. I wanted to be the pilot.”',
'Jo sits in the pilot’s seat and spins round to face you.',
'“We used to fly that little ship all the way to the Moon and back before lunch.”'],[('“Who took the picture?”',12),('“I’m hungry. See you later.”',15),('“See you when I’m ready to fly.”',11)])
page(11,'Launch Bay  /  Later, after training','Your turn',[
'~Story jump. You’ve finished the 15 activities and added all five parts. In the game, you decide when to leave.',
'Voltara needs help. The lights along its river have gone out. Your first flight will take you through a belt of moving rocks.',
'You settle into the pilot’s seat. A voice comes over the radio.',
'*“KIS calling. Who’s flying that ship?”',
'It’s Jo. You tell her your ship’s name.',
'*“I know the ship,” she says. “I asked who’s flying.”',
'This time, you get to say it. “I am.”'],[('Stay a little longer. Visit the Crew Mess.',15),('Read what the crew were doing.',16),('Try a different day.',1)],'The actual launch still needs your go-ahead.')
page(12,'Arrival Dock  /  One more question','The fourth mug',[
'Jo draws four circles on the misty window.',
'“One for me. One for Pip. One for Nia.”',
'She taps the last circle.',
'*“Bea took the photo. She took all our photos.”',
'You think of the mugs on the table.',
'“Is Bea in any of the pictures?”',
'Jo thinks. “I don’t think she is.”',
'You can leave it there. Or you can go and find Bea.'],[('“Bea, can I take your picture?”',13),('Go back to the old chairs.',7),('Say goodbye to Jo.',11)])
page(13,'Crew Mess  /  Before you go','Everybody in',[
'Bea wipes her hands on her apron. “I’ve still got that pot.”',
'At break time she brings it to the old chairs. Pip and Nia bring the helmets.',
'*“Wait,” Bea says. “If you take the picture, where will you be?”',
'She sets the camera timer.',
'“Quick! Come and sit by me.”',
'In the new photo, Bea is right in the middle. You’re beside her. Jo is wearing the pot again.',
'~Possible card • Everybody In. Take it or leave it.'],[('Go to the launch scene.',11),('Look at the old photo again.',7),('Read the design notes.',16)])
page(14,'Crew Mess  /  Sal’s sample','A good question for Earth',[
'Sal tips the jar. Green specks swirl in the water. A few cling to the glass.',
'*“I took this from the pond beside the island.”',
'“Can we drink it?” asks Kit.',
'“I don’t know yet,” says Sal. “What should I tell Earth?”',
'You could draw the specks, point out where Sal filled the jar, or ask to see the water up close.',
'Sal saves a space for your question. Kit adds one too.',
'*“Do the specks move on their own?”'],[('Compare the two pictures on the map.',8),('Go to Shield Bay.',3),('Skip ahead to the flight.',11)])
page(15,'Crew Mess  /  The next break','A place for you',[
'It’s break time. Bea has a tray of warm rolls. Kit is at the window, drawing something on the glass.',
'*Look at the shelf.',
'If you chose a picture, there it is on your mug. Someone has turned it round so you can see it from the door.',
'If you haven’t picked one, it’s still there. Bea saved the stickers too.',
'Kit draws a crooked little ship. “I saw the name on your ship. How did you pick it?”',
'~You can tell Kit, draw your ship next to theirs or just take a roll.'],[('Visit the dock.',4),('Go to practice.',9),('Skip ahead to the flight.',11)])
page(16,'Design notes  /  Proposed routines','While you’re elsewhere',[
'*Before the shuttle arrives',
'Bea sets out a mug. Kit rushes through breakfast. Sal brings a sealed sample to the table. Jo is still flying you in.',
'*While you train',
'Pip works on the robot. Nia tests the model. Kit walks between the table and the map. Jo folds the shuttle seats, then checks the radio.',
'*On your return',
'Your mug is still yours. The switch stays on. Jo knows what you told her. A new photo only appears if you chose to take it.',
'~Each child can explore at their own pace. Real classmates choose where to walk. Only fictional cadets have scripted lines. No timer or missed lunch closes a story.'],[('Start in the dock.',1),('Try the training example.',9)],'Proposal only   •   The playable KIS 07 is unchanged.')
c.save()

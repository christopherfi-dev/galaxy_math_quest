"""Build the phone PDF and GitHub comparison from the recorded private playthrough."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fonts
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab import rl_config

rl_config.useA85 = False

root = Path(__file__).resolve().parent
for name, suffix in [('body',''),('bold','-Bold')]:
    fonts.registerFont(TTFont(name, '/usr/share/fonts/truetype/dejavu/DejaVuSans'+suffix+'.ttf'))

comparisons=[
 ('Star Map','starmap',
  'Which problem should the child solve? Pip wants to cool an engine while the classroom task asks for a radiation shield.',
  'Pip calls on the radio. “Each star adds heat to the engine. Let’s test the cooling pipes on three practice flights. Stay at 40 heat points or less.”',
  ['Your ship needs a shield against solar radiation. First, learn the kinds of star.',
   'Paint a star map on dark paper. Use every kind of star.',
   'Draw a path through at least 10 stars. Your teacher tells you what each colour is worth.',
   'Add up the radiation on your path. Show your teacher.']),
 ('Target Practice','target',
  'Should children split the total in class? The classroom task ends at an even total of 32 to 40, before Nia’s two cannons get equal power.',
  'Nia says, “My model turns if one cannon pushes harder. Can you hit the lights and share 32 to 40 power points equally?”',
  ['Stand behind the line.',
   'Throw at the wall of numbers, 1 to 9.',
   'Write down each number you hit. Keep a running total.',
   'Stop when your total is even, from 32 to 40. A total of 32 or 40 counts.']),
 ('Power Allocation','alloc',
  'Who needs the power? Children swap batteries for robots on screen and build four ship systems with blocks in class.',
  'The big batteries won’t fit these robots. Can you swap them for smaller ones with the same power?',
  ['Work with a partner. The ship has 4,460 units of power for four systems.',
   'Build each one from base-ten blocks: Engine Core 1,237. Navigation 1,193. Shield 1,097. Weapons 933.',
   'Use only these blocks: two 1000s, twenty-two 100s, twenty-four 10s and twenty 1s. No system gets more or less than it needs.',
   'Show your teacher.'])]
pending='Marc will supply the Firefly and little ship pilots’ words. Each pilot will speak after the rescue and before the task count and card. No lines have been drafted or added.'
dock='You dock at the KIS Station. Everything is as you left it.'
rae='Coach Rae says, “A shield stops rocks from hitting your ship.” The task count followed. The child tapped “Can I help?” to reach the stage line.'
scenes=[
 ('1   Energy Grid','mechanic-success','Shield held! Energy Grid complete.',
  '“The shield held! I can fix D now.”','Back to Shield Bay stays highlighted on the first successful backup.'),
 ('2   Jo at the Arrival Dock','classroom-jo','“You can fix the shield from my computer. You’ll need a shield too. Your ship will help us look for a new home.”',
  '“You can fix the shield from here using my computer. It’s part of your pilot training. One day you may need to fix your own shield.”','After “How can I help?”'),
 ('3   Practice battles','practice-crew','Play against the computer. It flies a practice ship.',
  "The station's training crew flies a practice ship against you.",'Checked from the Launch console and the training screen.'),
 ('4   Shield Calibration','classroom-call','The monitor opened the shield mat instructions immediately in classroom mode.',
  'The Firefly’s pilot calls on the radio. “We’re flying through a field of rocks. Can you fix our shield before the next rock hits?”','Tap OK to see the mat instructions.'),
 ('4   After the call','classroom-calib','The same mat instructions came first.',
  'The mat instructions follow the call. The number of tokens depends on the activity.','The classroom instructions and teacher check are unchanged.'),
 ('5   Secrets left','flight-returned','The private build returned to Launch Bay without a docking message.',
  dock+' Some secrets may still be hidden here.','This appears once on landing.'),
 ('5   All 18 found','complete-returned','The private build returned to Launch Bay without a docking message.',
  dock,'The last sentence disappears once all 18 KIS secrets have been found.'),
 ('6   Before either job','rae-first',rae,
  'Coach Rae says, “A little ship is in a shower of rocks! A mechanic needs help fixing a shield, too. Which crew will you help first?”',
  'The little ship · The mechanic · What are those pictures? · Leave'),
 ('6   Rocks only','rae-rocks',rae,
  'Coach Rae says, “You stopped the rocks! Now the mechanic needs to turn off part of a shield. Can you keep the rest of it working?”',
  'The mechanic · What are those pictures? · Leave'),
 ('6   Mechanic only','mechanic-grid',rae,
  'Coach Rae says, “The backup is running. Now look at those rocks! Can you protect the little ship before the next wave hits?”',
  'The little ship · What are those pictures? · Leave'),
 ('6   Both done, before Jo','rae-both',rae,
  'Coach Rae says, “You helped both crews here! A pilot just called Jo. Go through the door on the right and ask her about the Firefly.”',
  'What are those pictures? · Leave'),
 ('6   Both done, after Jo','rae-started',rae,
  'Coach Rae says, “Both ships here are safe. The Firefly still needs you! You can finish that repair on Jo’s monitor in the Arrival Dock.”',
  'What are those pictures? · Leave')]
def image(key):
    return f'[![{key}]({key}.jpg)]({key}.jpg)'
md=['# Private KIS dialogue review','## Decisions for Marc',
    'The three classroom activities are unchanged. [Phone PDF](KIS.pdf) · [All six approved changes](#all-six-approved-changes)']
for title,key,reason,story,steps in comparisons:
    md.append(f'**{title}** · {reason}')
md+=['**Rescue speeches** · '+pending,'## The three unchanged activities',
      'These are the opening stories and the numbered classroom instructions. Tap an image to enlarge it.']
for title,key,reason,story,steps in comparisons:
    instructions='<br>'.join(f'{i}. {s}' for i,s in enumerate(steps,1))
    md += ['### '+title, f'On screen | In class\n---|---\n{story} | {instructions}\n'+
           image('stories-'+key)+' | '+image('classroom-'+key)]
md+=['## All six approved changes',
     'Compared with the private build at 2c025b31. Rae’s stage lines are unchanged. Each now opens the conversation with the available choices.']
for title,key,old,new,note in scenes:
    md+=['### '+title,'Before | Now\n---|---\n'+old+' | '+new,
         ('**Choices** · ' if key.startswith('rae-') or key=='mechanic-grid' else '')+note,image(key)]
md+=['## What stayed in place',
     'The returning Firefly pilot remembers progress. The rusty drone gives no oil hint. Pip offers the earned engine before the key card errand. Cargo directions and word book entries stay as reviewed. The rest of the [earlier review](../dialogue/README.md) remains open unless Marc explicitly approved it.',
     '## How the screenshots were taken',
     'Chromium with touch input at 1024 × 768, in isolated local guest profiles. These are development checks, with no student accounts or physical iPad test. The two Shield Bay jobs were played through the controls. A second guest did the mechanic first. Both flight tests began with a prepared ship, one with all 18 station finds recorded. Each flew to Voltara and back and reloaded after landing. The classroom check used test confirmations and pre-opened the cargo lift for Power. See the [playthrough code](../verify.py), [results](checks.txt) and [export hashes](../evidence/build.txt).']
(root/'README.md').write_text('\n\n'.join(md)+'\n')

W,H=420,760
c=Canvas(str(root/'KIS.pdf'),pagesize=(W,H),invariant=1)
c.setTitle('Galaxy Math Quest | Private KIS dialogue and screenshots')
c.setAuthor('Galaxy Math Quest')
navy='#122C47'
teal='#07665F'
def text(x,y,s,size=15,font='body',color=navy):
    c.setFillColor(HexColor(color)); c.setFont(font,size); c.drawString(x,y,s)
def para(y,s,size=15,bold=False):
    face='bold' if bold else 'body'
    for line in simpleSplit(s,face,size,376):
        text(22,y,line,size,face)
        y-=size*1.32
    return y-8
def header(tag,title):
    page=c.getPageNumber()
    c.bookmarkPage(str(page));c.addOutlineEntry(title,str(page))
    c.setFillColor(HexColor(navy));c.rect(0,H-34,W,34,fill=1,stroke=0)
    text(22,H-22,'KIS    /    '+tag,11,'bold','#ABF2E1')
    text(360,H-22,f'{page:02d} / 16',11,'bold','#FFFFFF')
    text(22,H-70,title,23,'bold')
def label(y,s):
    text(22,y,s.upper(),12,'bold',teal)
    return y-22
def shot(key,x,y,w):
    c.drawImage(str(root/(key+'.jpg')),x,y,width=w,height=w*.75)
header('PRIVATE BUILD','Decisions for Marc')
y=650
for title,key,reason,story,steps in comparisons:
    y=para(label(y,title),reason,16)-15
y=para(label(y,'Rescue speeches'),pending,16)
assert y>80
text(22,46,'02–04    Unchanged classroom activities',14,'bold',teal)
text(22,23,'05–16    Approved changes and screenshots',14,'bold',teal)
c.showPage()
for title,key,reason,story,steps in comparisons:
    header('UNCHANGED',title)
    y=para(label(658,'On screen'),story,15)
    y=label(y-4,'In class')
    for i,step in enumerate(steps,1):
        y=para(y,f'{i}. {step}',14.5)
    assert y>176,(key,y)
    text(12,166,'ON SCREEN',11,'bold',teal);text(214,166,'IN CLASS',11,'bold',teal)
    shot('stories-'+key,12,11,194);shot('classroom-'+key,214,11,194)
    c.showPage()
for title,key,old,new,note in scenes:
    header('APPROVED',title)
    shot(key,12,374,396)
    y=para(label(348,'Before'),old,14)
    y=para(label(y-4,'Now'),new,15,True)
    y=para(label(y-4,'Choices' if title.startswith('6') else 'During play'),note,14)
    assert y>0,(key,y)
    c.showPage()
c.save()

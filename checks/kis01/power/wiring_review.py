"""Rebuild the phone guide from the archived bench and station playthrough."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

out = Path(__file__).resolve().parents[1] / 'archive/2026-12-19-wiring'
c = Canvas(str(out / 'KIS-Engineering.pdf'), pagesize=(416, 800), invariant=True)
c.setAuthor('Galaxy Math Quest')
c.setTitle('KIS Station | Which wire goes where?')
for face in ['Regular', 'Bold', 'ExtraBold']:
    pdfmetrics.registerFont(TTFont(face, '/usr/share/fonts/truetype/open-sans/OpenSans-'+face+'.ttf'))


def text(y, s, size=18, face='Regular', colour='#F2F7FF', limit=3):
    lines = simpleSplit(s, face, size, 368)
    assert len(lines) <= limit, lines
    c.setFillColor(HexColor(colour))
    c.setFont(face, size)
    for i, line in enumerate(lines):
        c.drawString(24, y-i*(size+6), line)


def page(i, title, frame, caption, prompt):
    c.setFillColor(HexColor('#071629'))
    c.rect(0, 0, 416, 800, fill=1, stroke=0)
    room = 'ENGINE BAY' if i > 5 else 'POWER BAY'
    text(768, 'KIS STATION    /    '+room, 12, 'Bold', '#87F5D8', 1)
    c.drawRightString(390, 768, str(i)+'   /   7')
    text(730, title, 24, 'ExtraBold', limit=1)
    if '/' not in frame:
        # Show just the board and the result at the original phone scale.
        c.saveState()
        view = c.beginPath()
        view.rect(13, 212, 390, 504)
        c.clipPath(view, stroke=0)
        c.drawImage(str(out / 'evidence/bench' / ('390-'+frame+'.jpg')), 13, 63 if frame.endswith('on') else 43, 390, 844)
        c.restoreState()
        y = 190
    else:
        c.drawImage(str(out / 'evidence' / (frame+'.jpg')), 8, 401, 400, 300)
        y = 361
    text(y, caption)
    text(y-88, 'YOUR TURN', 13, 'ExtraBold', '#FFDA7E', 1)
    text(y-118, prompt, 18, 'Bold')
    text(14, 'Galaxy Math Quest     /     Offline playtest     /     19 December 2026', 10, 'Regular', '#A1BED5', 1)
    c.showPage()


page(1, 'Which wire goes where?', 'blank',
     'The landing lights need power. Run a wire from each digit in 634 to a socket on the edge.',
     'Find the 6 in the middle. Would you wire it to 6, 60 or 600? Why?')
page(2, 'One wire works', 'swapped',
     'The lights are still off. You picked 600, 30 and 4. Follow each wire with your finger.',
     'Which wire would you leave alone? Which two would you unplug?')
page(3, 'Power on!', 'on',
     'The red wire stayed in place. The other two changed ends. Now the power is on.',
     'Two wires cross. Does that matter? Show where the wire from 3 ends.')
page(4, 'A place to land', 'circuit-1024/1024-lit',
     'In the station, each board lights one row. This pilot wired 276 and then 267. Both rows are on.',
     'Which digit kept its value? How did the value of the 7 change?')
page(5, 'One more wire', 'four-on',
     'Both rows are already on. You can try a harder board if you want. This one has four digits.',
     'The 4 was worth 4 in 634. Follow its wire here. How much is it worth now?')
page(6, 'A spare plug', 'plugs-1024/1024-mixed',
     'Over in Engine Bay, Pip has a spare round plug. The test light is off. Look for a socket with an empty middle.',
     'What shape is missing? What would you change in the order?')
page(7, 'Ready for a test', 'plugs-1024/1024-fit',
     'Six diamonds and seven circles fit. The triangles and squares were right the first time. The test light is on.',
     'Did the total number of plugs change? Why did the first order fail?')
c.save()

"""Draw clean perspective guides on the KIS room plane. No movable art or secrets."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
routes={'F1':'WNE','G1':'NES','G2':'NS','G3':'N','H1':'WE','H2':'WS','H3':'W','J1':'ES','J2':'N','K1':'WNS','K2':'N'}
# The blue door in Launch is an interactive overlay. The Dock wall stays continuous.
def guide(sides):
    shapes=[]
    def p(points,c):
        shapes.append(f'<polygon points="{points}" fill="{c}"/>')
    def r(x,y,w,h,c,rad=0):
        shapes.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" rx="{rad}"/>')
    def line(x,y,u,v,c,w):
        shapes.append(f'<path d="M{x} {y}L{u} {v}" stroke="{c}" stroke-width="{w}"/>')
    edge,navy,blue,cream,gold='#38516a','#172b43','#547595','#d7e4ea','#ffc15a'
    r(0,0,2000,1125,navy)
    p('0,0 380,0 380,414 0,1071','#8ca6b6')
    p('2000,0 1620,0 1620,414 2000,1071','#8099ae')
    r(380,0,1240,414,cream)
    r(380,0,1240,48,blue)
    r(380,48,1240,8,gold)
    r(380,382,1240,34,blue)
    for x in (380,1586):r(x,0,34,414,edge)
    p('380,414 1620,414 2000,1071 2000,1125 0,1125 0,1071','#aebfca')
    for y in (505,620,769,950):
        d=round((y-414)*380/657)
        line(380-d,y,1620+d,y,'#99aebd',3)
    for x in range(500,1501,250):line(x,414,1000+(x-1000)*1.6,1125,'#99aebd',3)
    if 'N' in sides:
        r(824,93,352,357,navy,27)
        r(838,107,324,340,gold,18)
        r(855,124,290,326,edge,9)
        r(855,124,290,226,'#22384c',9)
        p('855,350 1145,350 1145,447 855,447','#96acbb')
        r(855,437,290,13,gold)
    for side in ('W','E'):
        if side not in sides:continue
        if side=='E': shapes.append('<g transform="translate(2000,0) scale(-1,1)">')
        p('86,348 356,213 356,504 86,762',navy)
        p('105,360 340,240 340,505 105,730',gold)
        p('120,375 326,270 326,507 120,704','#21384e')
        p('120,515 326,445 326,507 120,704','#90a7b6')
        p('120,704 326,507 120,864','#aebfca')
        line(120,704,326,507,gold,11)
        if side=='E':shapes.append('</g>')
    for x,w in ([(0,808),(1192,808)] if 'S' in sides else [(0,2000)]):
        r(x,958,w,167,navy)
        r(x,958,w,41,blue)
        r(x,958,w,9,cream)
        r(x,1001,w,8,edge)
    if 'S' in sides:
        r(808,981,384,12,gold)
        r(808,995,384,130,'#a4b6c3')
    return '<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1125">'+''.join(shapes)+'</svg>'
if __name__=='__main__':
    out=root/'plans'
    out.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        page=b.new_page(viewport={'width':2000,'height':1125},offline=True)
        for code,sides in routes.items():
            page.set_content('<style>body{margin:0}svg{display:block}</style>'+guide(sides))
            page.screenshot(path=out/(code+'-floor.png'))
        b.close()

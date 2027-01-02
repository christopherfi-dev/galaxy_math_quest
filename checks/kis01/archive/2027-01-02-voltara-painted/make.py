"""Makes the game's pictures of painted Voltara out of the seven originals: python3 -B make.py WORK [--into docs/rooms/img]
WORK is an empty folder for the steps in between. Without --into, nothing in the game's picture folder changes."""
import argparse, base64, io, json, re, shutil, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

HERE=Path(__file__).resolve().parent; ROOT=HERE.parents[3]
ap=argparse.ArgumentParser(); ap.add_argument('work',type=Path); ap.add_argument('--into',type=Path); args=ap.parse_args()
work=args.work; work.mkdir(parents=True,exist_ok=True); out=work/'out'; out.mkdir(exist_ok=True)
for step in ([sys.executable,'-I',HERE/'cut.py',work],[sys.executable,'-I',HERE/'lights.py',out],['node',HERE/'props.js',work]): subprocess.run([str(s) for s in step],check=True)

subprocess.run([sys.executable,'-I',str(HERE/'fly.py'),str(out)],check=True)      # houses and trees for the flight down

def put(im,name,q=84,**k): im.save(out/f'voltara_{name}.webp',quality=q,method=6,**k)
# the four places, as wide as the station's rooms
for name,src in (('meadow','V3-Landing-Meadow'),('river','V4-Sparkling-River'),('plaza','V5-Power-Plaza'),('hall','V6-Energy-Council-Hall')):
    put(Image.open(HERE/f'originals/{src}.jpg').convert('RGB').resize((2360,1328),Image.LANCZOS),name,82)
# the people and the animals. The three councillors and every Lumi keep one scale, so they can't change size between two pictures.
def scaled(name,k,new=None):
    im=Image.open(work/f'{name}.png'); put(im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS),new or name,86,alpha_quality=95)
for name in ('green','blue','lumi','lumi_jump','lumi_lean','lumi_rest'): scaled(name,.84)
for name in ('gumble_calm','gumble_laugh'): scaled(name,.62)
for name in ('butterfly_open','butterfly_side'): scaled(name,.34)
# the things drawn to go with them
for name in ('stone1','stone2','stone3','stone4','rock','door','citysign','sos','opendoor','heap1','heap2','plate'):
    im=Image.open(work/f'p_{name}.png'); put(im,name,88,alpha_quality=95)
# the tower's log hangs on the empty wall to the right: the hall's own dark screen, seen from the other side
a=Image.open(HERE/'originals/V6-Energy-Council-Hall.jpg').convert('RGB').crop((590,560,895,920)).convert('RGBA'); m=Image.new('L',(a.width*4,a.height*4),0)
ImageDraw.Draw(m).polygon([(4*x,4*y) for x,y in ((8,13),(18,12),(282,46),(292,56),(291,325),(284,333),(20,346),(9,338))],fill=255); a.putalpha(m.resize(a.size,Image.LANCZOS))
put(a.transpose(Image.FLIP_LEFT_RIGHT).resize((232,300),Image.LANCZOS),'log',88,alpha_quality=95)
# three clouds out of the painted skies, for the flight down. Each outline is measured on a picture 1,500 wide.
CLOUD={1:('V4-Sparkling-River',[(118,152),(140,140),(158,102),(190,82),(225,76),(262,82),(300,88),(322,110),(336,130),(342,150),(335,175),(330,192),(352,196),(372,186),(395,183),(420,191),(440,212),(440,235),(430,248),(450,250),(480,248),(505,260),(540,278),(585,294),(580,301),(500,310),(420,318),(350,322),(314,317),(312,285),(301,256),(276,243),(251,233),(236,213),(215,200),(170,201),(140,193),(122,175)]),
       2:('V4-Sparkling-River',[(820,290),(850,275),(880,268),(890,255),(910,246),(930,254),(945,256),(958,240),(962,215),(975,198),(1000,188),(1030,185),(1050,195),(1075,203),(1085,193),(1082,170),(1090,140),(1105,110),(1130,95),(1155,80),(1190,72),(1220,82),(1250,95),(1268,125),(1271,144),(1300,143),(1316,160),(1312,188),(1282,196),(1258,222),(1222,246),(1201,262),(1199,298),(1186,316),(1120,320),(1040,312),(960,312),(900,308),(850,300)]),
       3:('V3-Landing-Meadow',[(750,172),(775,162),(800,145),(830,139),(850,118),(880,108),(905,111),(915,90),(940,70),(965,63),(990,74),(1015,80),(1026,100),(1032,110),(1060,103),(1082,109),(1096,121),(1092,133),(1068,139),(1046,148),(1032,162),(1026,180),(1012,189),(985,195),(950,199),(920,192),(905,181),(860,178),(800,180),(762,178)])}
for n,(src,edge) in CLOUD.items():
    im=Image.open(HERE/f'originals/{src}.jpg').convert('RGB'); s=im.width/1500; m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon([(x*s,y*s) for x,y in edge],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(9)); im.putalpha(m); im=im.crop(m.point(lambda a:255 if a>3 else 0).getbbox()); put(im.resize((720,round(720*im.height/im.width)),Image.LANCZOS),f'cloud{n}',80,alpha_quality=85)
# the crystal key is the one in the Bag, with the paintings' ink line round it
k=Image.open(ROOT/'docs/rooms/img/things/travel_ckey_400.webp').convert('RGBA'); k=k.crop(k.getbbox()); k=k.resize((270,round(270*k.height/k.width)),Image.LANCZOS)
key=Image.new('RGBA',(k.width+20,k.height+20)); key.alpha_composite(k,(10,10)); line=key.getchannel('A').point(lambda a:255 if a>90 else 0).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1.2))
ink=Image.new('RGBA',key.size,(58,46,92,0)); ink.putalpha(line); ink.alpha_composite(key); put(ink,'key',88,alpha_quality=95)
# the child's own ship and its four weapons: the station's own pictures, taken out of its page
page=(ROOT/'checks/kis01/revision/Station.html').read_text()
for name,new in [('dockShip','myship')]+[(f'Weapon_{i}{far}',f'myship_gun{i}{far}') for i in range(4) for far in ('','_far')]:
    data=re.search(r'"?'+name+r'"?\s*:\s*"data:image/webp;base64,([A-Za-z0-9+/=]+)"',page).group(1); (out/f'{new}.webp').write_bytes(base64.b64decode(data))
for name in ('lights.json','fly.json'): shutil.move(out/name,work/name)
# a tiny copy of each place, kept in the page: a soft picture to look at until the sharp one is here
def tiny(src):
    b=io.BytesIO(); Image.open(HERE/f'originals/{src}.jpg').convert('RGB').resize((64,36),Image.LANCZOS).save(b,'JPEG',quality=70); return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
(work/'small.json').write_text(json.dumps({name:tiny(src) for name,src in (('meadow','V3-Landing-Meadow'),('river','V4-Sparkling-River'),('plaza','V5-Power-Plaza'),('hall','V6-Energy-Council-Hall'))},separators=(',',':')))
total=sum(f.stat().st_size for f in out.iterdir()); print(len(list(out.iterdir())),'pictures,',round(total/1024),'KB')
if args.into:
    for f in sorted(out.iterdir()): shutil.copy(f,args.into/f.name)
    for name in ('lights.json','small.json','fly.json'): shutil.copy(work/name,HERE/name)

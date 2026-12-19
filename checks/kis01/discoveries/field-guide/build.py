"""Make the linked phone guide and inventory from the room decisions and HTML trial."""
import csv,hashlib,io,re,shutil,sys
from pathlib import Path
from subprocess import check_output
from playwright.sync_api import sync_playwright
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader,simpleSplit
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import fitz
from rooms import plan,observe
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parent))
from pack import pack

pin='048902c80877b107cdb98a1eea1c03495ba662db'
raw=Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else check_output(['git','show',pin+':docs/kis-demo/index.html'],cwd=here)
assert hashlib.sha1(b'blob %d\0'%len(raw)+raw).hexdigest()=='3e02d0579738851a03fb54b1d52c1561b3bbfcb8'
guest=raw.decode()
obj=dict(re.findall(r"^  (\w+):\s+\{ room: '(\w+)'",guest.split("const OBJ = {",1)[1].split("\n};",1)[0],re.M))
tasks=re.findall(r"\['(\w+)', '([^']+)', '([^']+)', (\d), '(\w+)'",guest.split('const TASKS = [',1)[1].split('];',1)[0])
html=pack()
pictures={}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport=dict(width=740,height=1040),device_scale_factor=1.5)
 p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8492/room-guide/')
 names,views,jobs,links=p.evaluate('''[names,views,jobs,Object.fromEntries(Object.entries(world.edges).map(([k,v])=>[k,Object.values(v).map(t=>t.exit.to)]))]''')
 assert set(plan)==names.keys()==views.keys()==links.keys()
 for id in plan:
  p.evaluate("""id=>{s.room=id;s.curtain=id==='store';show()}""",id)
  pictures[id]=ImageReader(io.BytesIO(p.locator('#scene').screenshot()))
 b.close()

code_to_room={}; byroom={k:[] for k in plan}
with open(here/'inventory.csv','w',encoding='utf-8-sig',newline='') as f:
 out=csv.writer(f,lineterminator='\n');out.writerow(['Proposed room','Interaction','Original OBJ keys','KIS 07 location','Action and state'])
 for id,r in plan.items():
  for ids,title,action in r['objects']:
   keys=[] if ids=='-' else ids.split()
   for item in keys:
    assert item not in code_to_room,item
    code_to_room[item]=id
   out.writerow([names[id],title,' '.join(keys),', '.join(sorted({names[obj[k]] for k in keys})),action])
assert code_to_room.keys()==obj.keys(),code_to_room.keys()^obj.keys()
assert len(tasks)==len(jobs)==15
moved=[]
for key,part,name,physical,source in tasks:
 assert jobs[key][:2]==[part,name],(key,name,jobs[key])
 room,=[r for r,v in views.items() if key in {item[0] for item in v}]
 if room!=obj[source]:moved.append(key)
 byroom[room].append((part,name,physical=='1'))
assert set(moved)=={'calib','starmap','drones'}
assert sum(t[2] for entries in byroom.values() for t in entries)==4
assert sum(len(v) for v in links.values())==26
print(len(obj),'original objects,',sum(len(x['objects']) for x in plan.values()),'interaction groups, moves',moved)
def quick(id):
 return '  ·  '.join(j[1] for j in byroom[id]) or 'Free exploration'
def status(id):
 return 'Hidden route' if id in ['tunnel','store'] else 'Optional room study' if id=='club' else 'Public deck'
md=['<a id="start"></a>','','# KIS Station • Room by room','',
'[Open the 13-page guide](KIS-rooms.pdf) · [Interaction inventory](inventory.csv) · [Phone pictures](../README.md) · [Art plan](../ART.md)','',
'**For design review.** Choose a room below. The live games are unchanged. In the PDF the room names are links. The drawings are cropped scenes from the interactive storyboard, with some objects omitted. The proposed layout and dialogue will need an actual pupil walk.','',
'The table covers all 15 jobs. A star marks an existing physical option. Keep the system credit and the child’s choice of order, including the standard part or draw, reveal and separate decision to add it. No story choice changes graduation.','',
'| Room | Equipment and activity |','|---|---|']
for id in plan:
 md.append(f'| [{names[id]}](#{id}) | '+(' · '.join(n+(' ★' if ph else '') for _,n,ph in byroom[id]) or status(id)+' · Explore')+' |')
md.extend(['','**What changed?** The mat moves to Arrival, the practice sky goes to Survey and the coding lock goes to Launch. The original cannon remains in Weapons for the demonstration. Its directions should point to that same coding record. Revisit these proposals if the pilot cannot find a job, or if the new location weakens what it means.','',
f'**Coverage.** Compared all {len(obj)} entries of the original KIS 07 OBJ table to the proposed inventory. The inventory includes fixed objects, new interactions and character ideas. A blank original ID means the row has no direct OBJ match. This is a design comparison, not a claim that every action has been implemented.'])
for id,r in plan.items():
 md.extend(['',f'<a id="{id}"></a>','',f'## {names[id]} · {r["hook"]}','',r['scene'],'','> '+r['speech'],'',r['try_it'],'',r['remember'],'',
  '**Art check** · '+r['paint'],'','**Observe** · '+observe[id],'','| What the child sees | What they can do |','|---|---|'])
 md.extend(f'| {title} | {action} |' for _,title,action in r['objects'])
 if byroom[id]:
  md+=['','**Ship credit** · '+' · '.join(f'{part} / {n}'+(' ★' if ph else '') for part,n,ph in byroom[id])]
 md+=['','**Connected rooms** · '+' · '.join(f'[{names[v]}](#{v})' for v in links[id])+' · [All rooms](#start)']
md+=['','## Rebuild and check','','Run `python3 -B build.py` from this directory with Python Playwright, Chromium, ReportLab, PyMuPDF and Liberation Sans. Supply the pinned KIS 07 guest file as an argument if Git lacks the object. The script compares room keys and job locations, takes storyboard pictures, writes the CSV and PDF and checks the PDF links. Run [breakfast.py](../breakfast.py) and [check.py](../check.py) for separate touch journeys.']
(here/'README.md').write_text('\n'.join(md)+'\n')
for k,w in [('B','Bold'),('R','Regular')]:
 pdfmetrics.registerFont(TTFont(k,'/usr/share/fonts/truetype/liberation/LiberationSans-'+w+'.ttf'))
W,H=420,786
file=here/'KIS-rooms.pdf'
c=canvas.Canvas(str(file),pagesize=(W,H))
c.setAuthor('Galaxy Math Quest');c.setTitle('KIS Station | Room by room')
ink='#102943';teal='#086764';gold='#FFD572';snow='#F5F8F8';white='#FFFFFF';muted='#486177'
def box(x,y,w,h,col,rad=0):
 c.setFillColor(HexColor(col));c.roundRect(x,H-y-h,w,h,rad,fill=1,stroke=0)
def txt(x,y,s,size=14,font='R',col=ink,width=None):
 c.setFont(font,size);c.setFillColor(HexColor(col));c.drawString(x,H-y,s)
 assert pdfmetrics.stringWidth(s,font,size)<(width or W-x),s
def para(y,s,size=14,color=ink,ft='R'):
 for line in simpleSplit(s,ft,size,372):
  txt(24,y,line,size,ft,color);y+=size*1.22
 return y
def link(x,y,w,h,k):c.linkRect('',k,(x,H-y-h,x+w,H-y),relative=0,thickness=0)
def start(k,title):
 c.bookmarkPage(k);c.addOutlineEntry(title,k)
 box(0,0,W,H,snow);box(0,0,W,96,ink)
start('index','Room index')
txt(22,29,'GALAXY MATH QUEST    /    FLIGHT SCHOOL',11,'B',gold)
txt(22,72,'KIS Station',32,'B',white)
txt(24,123,'Choose a room to visit',19,'B')
para(146,'A design guide for nine public rooms, two hidden places and one optional idea. Tap a room or a door.',14)
for i,id in enumerate(plan,1):
 y=178+46*(i-1)
 box(19,y,382,41,white,9);box(19,y,38,41,teal if i<10 else ink,9)
 txt(30,y+26,f'{i:02}',14,'B',white);txt(69,y+16,names[id],14,'B');txt(69,y+33,plan[id]['hook'],12,'R',muted);txt(380,y+26,'›',21,'B',teal)
 link(19,y,382,41,id)
txt(22,757,'DESIGN REVIEW    /    SKETCHES ONLY',10,'B',teal);c.showPage()
for i,(id,r) in enumerate(plan.items(),1):
 start(id,names[id]);txt(22,26,f'{i:02}   /   {status(id).upper()}',11,'B',gold)
 txt(22,57,names[id],25,'B',white);txt(23,81,r['hook'],14,'R',white)
 box(319,12,79,29,'#25455F',8);txt(331,31,'All rooms',13,'B',white);link(319,12,79,29,'index')
 c.drawImage(pictures[id],23,H-281,374,175)
 y=para(302,r['scene'])
 y=para(y+4,r['speech'],14,teal,'B')
 for h,key in [('A CHOICE TO TRY','try_it'),('ON RETURN','remember'),('BEFORE PAINTING','paint')]:
  txt(24,y+7,h,10,'B',teal);y=para(y+25,r[key],13.5)
 assert y<617,(id,y)
 box(21,616,377,35,'#DFF0EC',6)
 txt(30,638,observe[id],12,'B',teal,362)
 txt(24,669,quick(id),11,'B',muted)
 txt(24,697,'CONNECTED ROOMS    /    DESIGNER VIEW',10,'B',teal)
 for j,other in enumerate(links[id]):
  x=23+j%2*190;y=706+j//2*37
  box(x,y,184,32,ink,7);txt(x+12,y+21,names[other],13,'B',white);txt(x+165,y+21,'›',16,'B',gold)
  link(x,y,184,32,other)
 c.showPage()
c.save()
with fitz.open(file) as pdf:
 assert len(pdf)==13
 for i,page in enumerate(pdf):
  ids=list(plan)
  expected=ids if i==0 else ['index',*links[ids[i-1]]]
  # PyMuPDF may report a /Fit destination as a one-based numeric string.
  def destination(x):
   if x['kind']==fitz.LINK_GOTO:return x['page']
   assert x['view']=='Fit' and x['page'].isdigit()
   return int(x['page'])-1
  assert sorted(map(destination,page.get_links()))==sorted(['index',*ids].index(j) for j in expected)
print('Checked every PDF destination.')

"""Assemble a single Mac kit in five independent waves. Run after plans.py."""
from pathlib import Path
import hashlib,zipfile,shutil,json
from requests_kis import jobs,waves,style,routes
base=Path(__file__).resolve().parent
old=base.parent/'2026-12-21-gemini-batches'
ret=base.parent/'2026-12-21-gemini-returns'/'originals'
kit=base/'kit'
(kit/'Messages').mkdir(parents=True,exist_ok=True)
(kit/'Retry').mkdir(exist_ok=True)
def content(name):
    if name=='Dining.jpeg':return (old/'kit'/'01-Attach'/name).read_bytes()
    if name.endswith('.png'):return (base/'plans'/name).read_bytes()
    with zipfile.ZipFile(ret/('KIS-Batch-'+name[0]+'.zip')) as z:return z.read(name)
def intro(n):
    if n==1:return 'Return ONE original image for the request below. Write its code only in chat outside the picture.'
    return f'Return {n} SEPARATE original images in this one reply, in order, one downloadable image per code. Make all {n}. Never put two codes together on a page. Each six-object sheet is ONE image. Put each code in the chat before its picture, outside the artwork. If limited, stop after the last complete file.'
batches=[]
guide=['''KIS STATION   /   ROOMS AND DISCOVERIES   /   05

On your Mac, unzip this folder. Open START.html in Safari or Chrome.
The guide is offline. Send only the indicated pictures and copied text to Gemini.

1. Start with F. Attach ALL the images in F-Attach to ONE Gemini message.
2. Click Copy message F in the guide. Paste into Gemini and send.
3. Save each original with its code, like F1.png or F2.jpg. Preserve the
   extension, full resolution, pink background and margins. No screenshots.
4. Keep the same conversation. Continue G, H, J and K with the matching folders.
   Each wave stands alone. No need to wait for feedback between waves.
5. Zip each batch of new results, such as KIS-F.zip, and put it in the usual
   “updated images from GEMINI” folder in the Galaxy Math Quest KIS Gemini art kit.

If copying fails, open Messages/F.txt, select all and copy. If Gemini skips or
merges pictures, keep the good originals. Use the individual buttons or Retry/
files for only the missing codes. The short list below names their attachments.
No need to generate the Dining Hall or any previous character or ship again.
''']
for code,(short,title,tip) in waves.items():
    folder=code+'-Attach'
    (kit/folder).mkdir(exist_ok=True)
    items=[]
    for id,name,need,prompt,check in jobs:
        if not id.startswith(code): continue
        needs=['Dining.jpeg']+need
        block=id+' — '+name+'\nUse '+' and '.join(needs)+'.\n'+prompt
        single='\n\n'.join([intro(1),style,block])
        items.append(dict(id=id,title=name,needs=needs,block=block,single=single,check=check))
        (kit/'Retry'/(id+'.txt')).write_text(single+'\n')
    need=sorted(set(n for j in items for n in j['needs']))
    for n in need:(kit/folder/n).write_bytes(content(n))
    msg='\n\n'.join([intro(len(items)),style,*[j['block'] for j in items]])
    (kit/'Messages'/(code+'.txt')).write_text(msg+'\n')
    guide+=['',code+'   '+title,'Attach all images in '+folder+' and paste Messages/'+code+'.txt']
    for j in items:guide+=['  '+j['id']+'   '+j['title']+'   /   '+', '.join(j['needs'])]
    batches.append(dict(code=code,folder=folder,name=title,short=short,tip=tip,need=need,items=items,message=msg))
(kit/'00-READ-ME.txt').write_text('\n'.join(guide)+'\n')
shutil.copyfile(base/'Reuse.txt',kit/'Reuse.txt')
(kit/'START.html').write_text((base/'template.html').read_text().replace('/*PLAN*/',json.dumps(dict(batches=batches),ensure_ascii=False)))
dest=base/'KIS-Gemini-Rooms.zip'
with zipfile.ZipFile(dest,'w') as z:
    for p in sorted(kit.rglob('*')):
        if p.is_file():
            item=zipfile.ZipInfo('KIS-Gemini-Rooms/'+p.relative_to(kit).as_posix(),(2026,12,23,0,0,0))
            item.external_attr=0o100644<<16
            z.writestr(item,p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=7)
print(dest.name,dest.stat().st_size,hashlib.md5(dest.read_bytes()).hexdigest())
print(len(routes),'rooms,',(len(jobs)-len(routes))*6,'cutouts,',len(jobs),'outputs')
for b in batches:print(b['code'],len(b['items']),b['need'])

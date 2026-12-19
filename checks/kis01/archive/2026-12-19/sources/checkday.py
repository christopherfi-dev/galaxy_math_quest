import fitz
from PIL import Image
d=fitz.open('shared/downloads/KIS-a-day-at-flight-school.pdf')
s=Image.new("RGB",(4*225,4*350),'#BBBBBB')
refs={}
for i,p in enumerate(d):
 pix=p.get_pixmap(matrix=fitz.Matrix(.5,.5));im=Image.frombytes("RGB",(pix.width,pix.height),pix.samples);s.paste(im,((i%4)*225,(i//4)*350))
 links=p.get_links()
 for l in links:
  if isinstance(l['page'],str): l['page']=int(l['page'])-1
 assert all(l['page'] in range(len(d)) for l in links)
 refs[i+1]=[l['page']+1 for l in links[:-3]]
 for l in links[:-3]:
  assert int(p.get_textbox(l['from']).strip()[-2:])==l['page']+1
print(refs)
seen={1}
for i in range(15): seen|={x for n in seen for x in refs[n]}
assert len(seen)==16
s.save('daysheet.png')

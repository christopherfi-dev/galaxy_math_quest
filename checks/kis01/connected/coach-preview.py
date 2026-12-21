"""Pack a fresh, isolated practice at the moment a cadet meets Rae."""
from pathlib import Path
import argparse
import base64
import hashlib
import json
from pack import here, IMAGES, source
from draw import draw_script

def pack(client,images):
    html=source(client)
    def between(begin,end):
        i=html.index(begin)
        return html[i:html.index(end,i)]
    parts=between('const PVER = ','const pvPick = ')
    parts+=between('function pvArt(', 'function pvChoose(')
    parts+=between('let AC = null, soundOn = false;', 'const chime = ')+between('const chime = ', '\n\n')
    parts+=draw_script(html)
    icons= (here/'exhibit.js').read_text().split('function showExhibit')[0]
    script='\n'.join((here/file).read_text() for file in ['shield-award.js','chance-lesson.js','coach.js'])
    css='\n'.join((here/file).read_text() for file in ['coach.css','chance-lesson.css'])
    photo='data:image/webp;base64,'+base64.b64encode((images/'cadet_6_front.webp').read_bytes()).decode()
    return (here/'coach-preview.html').read_text().replace('/*css*/',css).replace('/*parts*/',parts+icons+script).replace('/*portrait*/',json.dumps(photo))

if __name__=='__main__':
    opt=argparse.ArgumentParser()
    opt.add_argument('--client',type=Path)
    opt.add_argument('--images',type=Path,default=IMAGES)
    opt.add_argument('out',type=Path)
    args=opt.parse_args()
    args.out.write_text(pack(args.client,args.images))
    print(hashlib.sha256(args.out.read_bytes()).hexdigest(),args.out.name)

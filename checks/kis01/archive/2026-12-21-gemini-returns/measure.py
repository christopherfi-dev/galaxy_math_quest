"""Read-only layout audit. Estimate bounds for game art. Does not make cutouts."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
import sys,subprocess,tempfile,csv
root=Path(__file__).resolve().parent
fields='source slot row column x y width height foot centre min_margin_px midline_crosses'.split()
with tempfile.TemporaryDirectory() as t:
    subprocess.run([sys.executable,'-B',str(root/'inspect_batch.py'),t],stdout=subprocess.DEVNULL,check=True)
    w=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
    w.writerow(fields)
    for name in sorted(Path(t).glob('*.jpg')):
        code=name.stem
        if code in ('A7','B2','B3','C3','C4'):continue
        n=4 if code in ('B1','B6','C1','C2') else 3
        im=np.asarray(Image.open(name))
        h,d,_=im.shape
        r,g,b=im.transpose(2,0,1)
        # Allow for JPEG chroma subsampling. Treat only vivid pink as key.
        fg=~((r>190)&(g<85)&(b>190))
        lab,count=ndimage.label(fg,structure=np.ones((3,3)))
        areas=np.bincount(lab.ravel())
        regions=[(s[1].start,s[0].start,s[1].stop,s[0].stop) for j,s in enumerate(ndimage.find_objects(lab),1) if areas[j]>5000]
        assert len(regions)==2*n,(code,len(regions),regions)
        regions.sort(key=lambda box:((box[1]+box[3])//h,box[0]))
        for i,(x,y,u,v) in enumerate(regions):
            row,col=divmod(i,n)
            margin=min(x-round(col*d/n),y-row*h//2,round((col+1)*d/n)-u,(row+1)*h//2-v)
            w.writerow([code,i+1,row+1,col+1,x,y,u-x,v-y,v,(x+u)/2,margin,'yes' if margin<0 else 'no'])

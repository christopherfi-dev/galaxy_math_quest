"""Measure, without altering, the five-ship sheet as a 3 x 2 grid."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import label,find_objects

root=Path(__file__).resolve().parent
rgb=np.asarray(Image.open(root/'five-ships.jpeg'))
r,g,b=rgb.transpose(2,0,1)
pink=(r>190)&(g<70)&(b>190)
print('Background sample at (2,2)',tuple(map(int,rgb[2,2])), 'pixels exactly FF00FF',np.sum((r==255)&(g==0)&(b==255)))
print('Per 832 px cell. Main shape bounding box. Clear left, top, right, bottom margins in percent.')
for k,name in enumerate(['Manta','Tug','Halo','Twin','Sailfin','Empty']):
    y,x=divmod(k,3)
    tile=pink[y*832:(y+1)*832,x*832:(x+1)*832]
    lab,n=label(~tile)
    if not n:
        print(name,'clear')
        continue
    main=np.argmax(np.bincount(lab.ravel())[1:])+1
    a,c=find_objects(lab)[main-1]
    print(name,(c.stop-c.start,a.stop-a.start),[round(t*100/832,1) for t in [c.start,a.start,832-c.stop,832-a.stop]])

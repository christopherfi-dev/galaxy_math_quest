"""Read the original JPEGs to compare shape, dimensions and state registration."""
from zipfile import ZipFile
from io import BytesIO
import numpy as np
from PIL import Image
from pathlib import Path
with ZipFile(Path(__file__).with_name('kis-dining-hall-assets.zip')) as z:
 assert not z.testzip()
 masks=[]
 for name in z.namelist():
  im=Image.open(BytesIO(z.read(name)))
  r,g,b=np.asarray(im,dtype=np.int16).transpose(2,0,1)
  pink=np.minimum(r,b)-g
  mask=pink<120
  yy=np.flatnonzero(mask.any(axis=1))
  xx=np.flatnonzero(mask.any(axis=0))
  h,w=yy[-1]-yy[0]+1,xx[-1]-xx[0]+1
  print('%-18s %4dx%4d   silhouette (%4d,%4d) %4dx%4d   aspect %.3f   edge margin %.1f%%' % (name,*im.size,xx[0],yy[0],w,h,w/h,100*min(xx[0]/im.width,yy[0]/im.height,(im.width-1-xx[-1])/im.width,(im.height-1-yy[-1])/im.height)))
  if name.startswith('Fridge'):masks.append(mask)
 print('Intersection / union of the fridge silhouettes, %.4f'%(np.logical_and(*masks).sum()/np.logical_or(*masks).sum()))

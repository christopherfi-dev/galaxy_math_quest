"""Cut Marc's KX8 sheet into the game's pieces (painted rooms thread, 30 November 2026).
Run from the repo root:  python3 -I checks/rooms_kx8_cut.py 238,512,278,555
(the numbers: the twisted tree's knothole, painted over with bark from just right of it). Writes docs/rooms/img/kx8_*.webp and .png."""
import sys, numpy as np
from PIL import Image, ImageFilter, ImageDraw
D='proposals/pictures_chronosia_painted_2026-11-29/'
im=Image.open(D+'KX8.webp').convert('RGB'); a=np.asarray(im).astype(int); r,g,b=a[...,0],a[...,1],a[...,2]
H,W=r.shape
k=max(4,min(W,H)//60); corners=np.concatenate([a[:k,:k].reshape(-1,3),a[:k,-k:].reshape(-1,3),a[-k:,:k].reshape(-1,3),a[-k:,-k:].reshape(-1,3)])
key=np.median(corners,0); print('key colour (from the corners):',tuple(int(v) for v in key))   # magenta, hot pink or any flat colour
fg=np.sqrt(((a-key)**2).sum(-1))>95
out={}
for names,(y0,y1) in [(['pine','birch','twisted','weeping','pinkbush'],(0,.6)),(['berry','reeds','flowers','boulder','rocks','log'],(.6,1))]:
    cols=fg[int(H*y0):int(H*y1)].sum(0)>6; runs=[]; x=0
    while x<W:
        if cols[x]:
            x0=x
            while x<W and cols[x]: x+=1
            runs.append((x0,x))
        else: x+=1
    runs=[q for q in runs if q[1]-q[0]>40]
    for n,(x0,x1) in zip(names,runs):
        sub=fg[int(H*y0):int(H*y1),x0:x1]; ys=np.where(sub.any(1))[0]; ya,yb=int(H*y0)+ys.min(),int(H*y0)+ys.max()+1
        if n in ('berry','log'): continue
        c=im.crop((x0-4,ya-4,x1+4,yb+4)).convert('RGBA'); m=Image.fromarray((fg[ya-4:yb+4,x0-4:x1+4]*255).astype('uint8'))
        m=m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7)); c.putalpha(m); out[n]=c
if len(sys.argv)>1 and sys.argv[1]=='show':
    out['twisted'].save(sys.argv[2]); sys.exit()
# the knothole on the twisted tree [found by eye: a dark hollow in the trunk]: fill with bark sampled just above it
KNOT=None if len(sys.argv)<2 else tuple(map(int,sys.argv[1].split(',')))
if KNOT:
    t=out['twisted']; x0,y0,x1,y1=KNOT; ta=np.asarray(t).copy()
    patch=ta[y0:y1, x0+(x1-x0):x1+(x1-x0)].copy()   # bark from just to the right of it
    ta[y0:y1,x0:x1,:3]=patch[:,:,:3]; out['twisted']=Image.fromarray(ta)
def despill(c):   # the magenta tint along a cut edge only (within 4 px of the clear part), so purple flowers keep their colour
    ca=np.asarray(c).astype(int).copy(); al=Image.fromarray(ca[...,3].astype('uint8'))
    edge=np.asarray(al.point(lambda v: 255 if v>250 else 0).filter(ImageFilter.MinFilter(9)))<128
    R,G,B=ca[...,0],ca[...,1],ca[...,2]; spill=edge&(R>G+40)&(B>G+40)   # the key's tint along the edge (pinkish keys)
    m=np.minimum(R,B); ca[...,0]=np.where(spill,np.minimum(R,G+30),R); ca[...,2]=np.where(spill,np.minimum(B,G+30),B)
    ca[...,3]=np.where(spill&(ca[...,3]<200),ca[...,3]//2,ca[...,3])
    return Image.fromarray(ca.astype('uint8'))
for n,c in out.items():
    c=despill(c)
    c.save(f'docs/rooms/img/kx8_{n}.webp',quality=86,method=6); c.save(f'docs/rooms/img/kx8_{n}.png',optimize=True)
    print(n,c.size,'ratio %.3f'%(c.size[0]/c.size[1]))
